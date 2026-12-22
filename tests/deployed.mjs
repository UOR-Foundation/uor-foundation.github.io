// Checks the published site against this revision. It reads the network, so it
// only runs when asked: LIVE=1 node --test tests/deployed.mjs
// It compares committed bytes (git show HEAD:<path>), never the working tree.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import test from 'node:test';

const live = process.env.LIVE === '1';
const origin = process.env.PAGES_ORIGIN ?? 'https://uor-foundation.github.io';
const root = new URL('..', import.meta.url);
const git = (...args) => execFileSync('git', args, {cwd: root, maxBuffer: 1 << 26});
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const committed = path => git('show', 'HEAD:' + path);
const get = async (path, options = {}) => {
  const response = await fetch(new URL(path, origin), {redirect: 'manual', ...options});
  return {response, bytes: Buffer.from(await response.arrayBuffer())};
};
const pages = git('ls-files', '--', '*/index.html').toString().split('\n').filter(path => /^[^/]+\/index\.html$/.test(path));

for (const path of pages) {
  const directory = '/' + path.split('/')[0];
  test(`${directory}/ serves the committed landing page`, {skip: !live}, async () => {
    for (const address of [directory + '/', '/' + path]) {
      const {response, bytes} = await get(address);
      assert.equal(response.status, 200, address);
      assert.match(response.headers.get('content-type'), /^text\/html/);
      assert.equal(sha256(bytes), sha256(committed(path)), address);
    }
    const bare = await get(directory);
    assert.equal(bare.response.status, 301);
    assert.equal(bare.response.headers.get('location'), origin + directory + '/');
  });

  test(`${directory}/ sends visitors to an address that answers`, {skip: !live}, async () => {
    const to = committed(path).toString().match(/http-equiv="refresh" content="0; url=([^"]+)"/)[1];
    const response = await fetch(to, {redirect: 'follow'});
    await response.arrayBuffer();
    assert.equal(response.status, 200, to);
  });
}

for (const file of ['install.sh', 'install.ps1', 'LICENSE-MIT']) {
  test(`/UORust/${file} serves the committed bytes`, {skip: !live}, async () => {
    const {response, bytes} = await get('/UORust/' + file);
    assert.equal(response.status, 200);
    assert.doesNotMatch(response.headers.get('content-type'), /^text\/html/);
    assert.equal(sha256(bytes), sha256(committed('UORust/' + file)));
  });
}

test('/forge/app/ serves the committed page and its target answers', {skip: !live}, async () => {
  const {response, bytes} = await get('/forge/app/');
  assert.equal(response.status, 200);
  assert.equal(sha256(bytes), sha256(committed('forge/app/index.html')));
  const to = committed('forge/app/index.html').toString().match(/http-equiv="refresh" content="0; url=([^"]+)"/)[1];
  const target = await fetch(to, {redirect: 'follow'});
  await target.arrayBuffer();
  assert.equal(target.status, 200, to);
});

test('an unknown address gets the committed fallback page with status 404', {skip: !live}, async () => {
  for (const address of ['/no-such-former-site/', '/q/app.holo', '/5-Levels-of-UOR/', '/PrismPM/audit/']) {
    const {response, bytes} = await get(address);
    assert.equal(response.status, 404, address);
    assert.equal(sha256(bytes), sha256(committed('404.html')), address);
  }
});

test('live project sites still answer at their exact names', {skip: !live}, async () => {
  for (const address of ['/Lifters/', '/community/', '/compression/', '/foundry/', '/prism/', '/prism-registry/store/', '/prismpm/', '/template/', '/uor-framework/', '/uor-r4/']) {
    const {response} = await get(address);
    assert.equal(response.status, 200, address);
  }
});

test('every archived build the fallback sends links to still answers', {skip: !live}, async () => {
  const kept = JSON.parse(committed('404.html').toString().match(/var kept = (\[[^\]]+\]);/)[1]);
  const known = {q: 'app.holo'}; // q published a kernel and no index page
  for (const name of kept) {
    const address = `https://the-uor-foundation-archive.github.io/${name}/${known[name] ?? ''}`;
    const response = await fetch(address);
    await response.arrayBuffer();
    assert.equal(response.status, 200, address);
  }
});

test('the organization root serves the committed page', {skip: !live}, async () => {
  const {response, bytes} = await get('/');
  assert.equal(response.status, 200);
  assert.equal(sha256(bytes), sha256(committed('index.html')));
});
