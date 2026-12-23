import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {runInNewContext} from 'node:vm';

const origin = 'https://uor-foundation.github.io/';
const archive = 'https://the-uor-foundation-archive.github.io/';
const archived = name => 'https://github.com/The-UOR-Foundation-Archive/' + name;
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const script = read('404.html').match(/<script>([\s\S]+?)<\/script>/)[1];

// What a browser does with the fallback page at this address.
function fallback(address) {
  const url = new URL(address, origin);
  const seen = [];
  runInNewContext(script, {location: {pathname: url.pathname, search: url.search, hash: url.hash, replace: to => seen.push(to)}});
  return seen;
}

// Every former project site: where its landing page goes, and whether the
// archive still serves its last build for links below the landing page.
const former = {
  'UORust': {to: origin + 'Lifters/'},
  '5-levels-of-uor': {to: archived('5-levels-of-uor')},
  'The-Foundry': {to: archived('The-Foundry')},
  'atlas-12288': {to: archived('atlas-12288')},
  'atlas-embeddings': {to: archive + 'atlas-embeddings/', kept: true},
  'calculator-example': {to: 'https://github.com/UOR-Foundation/prismpm/tree/main/examples/calculator-example', kept: true},
  'compression': {to: archive + 'compression/', kept: true},
  'foundry-web': {to: archive + 'foundry-web/', kept: true},
  'grimoirelab-discord': {to: 'https://github.com/UOR-Foundation/community/tree/main/grimoirelab-discord'},
  'holo-search': {to: archive + 'holo-search/', kept: true},
  'ooo': {to: 'https://github.com/UOR-Foundation/uor-framework/tree/main/research/ooo'},
  'prism-app-store': {to: origin + 'prism-registry/store/'},
  'prism-code': {to: 'https://github.com/UOR-Foundation/prismpm/tree/main/examples/dataflow-policy', kept: true},
  'prism-devrel': {to: 'https://github.com/UOR-Foundation/prismpm/tree/main/devrel', kept: true},
  'q': {to: 'https://github.com/UOR-Foundation/community/tree/main/q', kept: true},
  'research': {to: archived('research')},
  'uor-addr': {to: 'https://github.com/UOR-Foundation/prism/tree/main/uor-addr', kept: true},
  'uor-comms': {to: archived('uor-comms'), kept: true},
};

for (const [name, {to, kept}] of Object.entries(former)) {
  test(`/${name}/ has a landing page and a fallback that agree`, () => {
    const page = read(name + '/index.html');
    assert.equal(page.match(/http-equiv="refresh" content="0; url=([^"]+)"/)?.[1], to);
    assert.equal(page.match(/rel="canonical" href="([^"]+)"/)?.[1], to);
    assert.ok(page.includes(`<a href="${to}">`));
    assert.ok(page.includes('<meta name="robots" content="noindex">'));
    // Without the trailing slash GitHub Pages redirects to the directory; if
    // the directory is ever removed, the fallback still answers.
    for (const pathname of ['/' + name, '/' + name + '/', '/' + name + '/index.html']) {
      assert.deepEqual(fallback(pathname), [to], pathname);
    }
  });

  test(`/${name}/ is found however the name is capitalised`, () => {
    for (const spelling of new Set([name.toLowerCase(), name.toUpperCase()])) {
      if (spelling !== name) assert.deepEqual(fallback('/' + spelling + '/'), [to], spelling);
    }
  });

  test(`a link below /${name}/ ${kept ? 'keeps its path in the archived build' : 'opens the new home'}`, () => {
    const expected = kept ? archive + name + '/docs/page.html?x=1#top' : to;
    assert.deepEqual(fallback('/' + name + '/docs/page.html?x=1#top'), [expected]);
    assert.deepEqual(fallback('/' + name.toUpperCase() + '/docs/page.html?x=1#top'), [expected]);
  });
}

// Directory names as Git records them: the working tree may not tell case apart.
const tracked = execFileSync('git', ['ls-files', '--', '*/index.html'], {cwd: new URL('..', import.meta.url), encoding: 'utf8'});
const pages = tracked.split('\n').filter(path => /^[^/]+\/index\.html$/.test(path)).map(path => path.split('/')[0]);

test('every landing page in the repository is covered by this table', () => {
  assert.deepEqual([...pages].sort(), [...Object.keys(former), 'UOR-Framework', 'forge'].sort());
});

test('no landing page collides with another or with a live project site', () => {
  const names = pages.map(name => name.toLowerCase());
  assert.equal(new Set(names).size, names.length);
  // A directory named exactly like a live project site is shadowed by that site.
  for (const live of ['Lifters', 'community', 'foundry', 'prism', 'prism-registry', 'prismpm', 'template', 'uor-framework', 'uor-r4']) {
    assert.equal(pages.includes(live), false, live);
  }
});

test('the 5-levels-of-uor address its archived repository advertises still resolves', () => {
  assert.deepEqual(fallback('/5-Levels-of-UOR/'), [archived('5-levels-of-uor')]);
});

test('the atlas-embeddings documentation keeps deep links', () => {
  assert.deepEqual(fallback('/atlas-embeddings/atlas_embeddings/index.html'), [archive + 'atlas-embeddings/atlas_embeddings/index.html']);
});

test('the published q kernel address opens the archived copy', () => {
  assert.deepEqual(fallback('/q/app.holo'), [archive + 'q/app.holo']);
  assert.ok(read('q/index.html').includes(`href="${archive}q/app.holo"`));
});

test('Holo Search keeps the address a frame sends it', () => {
  const page = read('holo-search/index.html');
  const inline = page.match(/<script>([\s\S]+?)<\/script>/)[1];
  for (const [search, hash] of [['', ''], ['?r=holo%3A%2F%2Fcalculator', ''], ['?r=blake3:8408e089', '#open']]) {
    const seen = [];
    runInNewContext(inline, {location: {search, hash, replace: to => seen.push(to)}});
    assert.deepEqual(seen, [archive + 'holo-search/' + search + hash]);
    // The same address reaches the same place if only the fallback answers.
    assert.deepEqual(fallback('/holo-search/' + search + hash), [archive + 'holo-search/' + search + hash]);
    assert.deepEqual(fallback('/Holo-Search/index.html' + search + hash), [archive + 'holo-search/' + search + hash]);
  }
  // Without scripting the landing page still opens the application.
  assert.match(page, /<noscript><meta http-equiv="refresh" content="0; url=https:\/\/the-uor-foundation-archive\.github\.io\/holo-search\/"><\/noscript>/);
  assert.ok(page.includes('href="https://github.com/UOR-Foundation/prism-registry/tree/main/holo-search"'));
});

test('a project site spelled with its former capitalisation opens the same page', () => {
  const page = read('UOR-Framework/index.html');
  assert.equal(page.match(/http-equiv="refresh" content="0; url=([^"]+)"/)?.[1], origin + 'uor-framework/');
  assert.equal(page.match(/rel="canonical" href="([^"]+)"/)?.[1], origin + 'uor-framework/');
  for (const [address, expected] of [
    ['/UOR-Framework/', origin + 'uor-framework/'],
    ['/UOR-Framework', origin + 'uor-framework/'],
    ['/UOR-Framework/docs/concepts.html?v=2#identity', origin + 'uor-framework/docs/concepts.html?v=2#identity'],
    ['/PrismPM/audit/', origin + 'prismpm/audit/'],
    ['/Prism/prism/index.html', origin + 'prism/prism/index.html'],
    ['/lifters/install.sh', origin + 'Lifters/install.sh'],
    ['/LIFTERS/', origin + 'Lifters/'],
    ['/Prism-Registry/store/', origin + 'prism-registry/store/'],
    ['/Community/views/health.md', origin + 'community/views/health.md'],
    ['/Template/', origin + 'template/'],
    ['/UOR-R4/studio/', origin + 'uor-r4/studio/'],
  ]) {
    assert.deepEqual(fallback(address), [expected], address);
  }
});

test('the forge project site opens foundry and keeps the path', () => {
  for (const [path, to] of [['forge/index.html', origin + 'foundry/'], ['forge/app/index.html', origin + 'foundry/app/']]) {
    const page = read(path);
    assert.equal(page.match(/http-equiv="refresh" content="0; url=([^"]+)"/)?.[1], to);
    assert.equal(page.match(/rel="canonical" href="([^"]+)"/)?.[1], to);
    assert.ok(page.includes(`<a href="${to}">`));
    assert.ok(page.includes('<meta name="robots" content="noindex">'));
  }
  for (const [address, expected] of [
    ['/forge', origin + 'foundry/'],
    ['/forge/', origin + 'foundry/'],
    ['/forge/app/', origin + 'foundry/app/'],
    ['/Forge/app/index.html', origin + 'foundry/app/index.html'],
    ['/FORGE/app/app.holo?v=3#open', origin + 'foundry/app/app.holo?v=3#open'],
  ]) {
    assert.deepEqual(fallback(address), [expected], address);
  }
  for (const address of ['/forge-2/', '/forged/', '/foundry/missing']) assert.deepEqual(fallback(address), [], address);
});

test('a missing page inside a live project site never redirects to itself', () => {
  for (const address of ['/Lifters/', '/Lifters/missing', '/uor-framework/missing.html', '/prismpm/', '/prism-registry/store/', '/template/frame/']) {
    assert.deepEqual(fallback(address), [], address);
  }
});

test('unknown and merely similar names stay on the fallback page', () => {
  for (const address of ['/', '/nothing-here/', '/q-extra/', '/quantum/', '/holo-search-2/', '/UORust-other/', '/prism-app-store-extra/', '/atlas/', '/website/']) {
    assert.deepEqual(fallback(address), [], address);
  }
});

test('the organization root opens the Foundation website', () => {
  const page = read('index.html');
  assert.equal(page.match(/http-equiv="refresh" content="0; url=([^"]+)"/)?.[1], 'https://uor.foundation/');
  assert.equal(page.match(/rel="canonical" href="([^"]+)"/)?.[1], 'https://uor.foundation/');
  assert.ok(page.includes('<a href="https://uor.foundation/">'));
  assert.deepEqual(fallback('/'), []);
});
