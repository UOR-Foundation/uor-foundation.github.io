import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {runInNewContext} from 'node:vm';

const target = 'https://uor-foundation.github.io/Lifters/';
const read = path => readFileSync(new URL('../' + path, import.meta.url));

test('UORust landing page and fallback point to Lifters without a loop', () => {
  const page = read('UORust/index.html').toString();
  assert.equal(page.match(/http-equiv="refresh" content="0; url=([^"]+)"/)?.[1], target);
  assert.equal(page.match(/rel="canonical" href="([^"]+)"/)?.[1], target);
  assert.equal(page.match(/<a href="([^"]+)"/)?.[1], target);
  const script = read('404.html').toString().match(/<script>([\s\S]+?)<\/script>/)[1];
  for (const pathname of ['/UORust', '/UORust/docs/', '/UORust-other/', '/Lifters/']) {
    const seen = [];
    runInNewContext(script, {location: {pathname, replace: url => seen.push(url)}});
    assert.deepEqual(seen, pathname.split('/')[1] === 'UORust' ? [target] : []);
  }
});

// Raw installer URLs must serve scripts. Pin the files to UOR-Foundation/Lifters
// 949748ce931f8fa1304b799cdaa2697160cdb702, including its MIT license.
test('legacy downloads match the merged Lifters sources byte for byte', () => {
  for (const [file, digest] of Object.entries({
    'install.sh': '59987e911c8e81dead53355021786b4d514685f6b9de9007a3cc0429e2139a94',
    'install.ps1': '23001040d39af2da16d92960ff7c63048931872dd16b5f3a5f28a238cc88dfb5',
    'LICENSE-MIT': 'b65b82603a4875244eaecc241d1666217ae7d9f8bf4ad3e7b1ac88d8888126ee',
  })) {
    assert.equal(createHash('sha256').update(read('UORust/' + file)).digest('hex'), digest, file);
  }
});
