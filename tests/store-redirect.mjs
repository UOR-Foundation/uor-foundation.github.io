import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {runInNewContext} from 'node:vm';

const store = 'https://uor-foundation.github.io/prism-registry/store/';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('the legacy landing page opens the store and preserves a source link', () => {
  const page = read('prism-app-store/index.html');
  assert.equal(page.match(/http-equiv="refresh" content="0; url=([^"]+)"/)?.[1], store);
  assert.equal(page.match(/rel="canonical" href="([^"]+)"/)?.[1], store);
  assert.equal(page.match(/<a href="([^"]+)"/)?.[1], store);
  assert.ok(page.includes('href="https://github.com/The-UOR-Foundation-Archive/prism-app-store"'));
});

test('old store paths use the fixed Registry address and unrelated routes stay separate', () => {
  const script = read('404.html').match(/<script>([\s\S]+?)<\/script>/)[1];
  for (const [pathname, expected] of [
    ['/prism-app-store', [store]],
    ['/prism-app-store/index.html', [store]],
    ['/prism-app-store-extra/', []],
    ['/prism-registry/store/', []],
    ['/atlas-12288/', ['https://github.com/The-UOR-Foundation-Archive/atlas-12288']],
  ]) {
    const seen = [];
    runInNewContext(script, {location: {pathname, replace: url => seen.push(url)}});
    assert.deepEqual(seen, expected);
  }
});
