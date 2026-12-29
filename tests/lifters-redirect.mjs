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
// 76d6b3863bfe53e0bfb86b46b869c302c57f8714, including its MIT license.
test('legacy downloads match the merged Lifters sources byte for byte', () => {
  for (const [file, digest] of Object.entries({
    'install.sh': 'b11a086222113d55bfebe3df20a3dfcb564625ff5493111656a88e6f3ac69629',
    'install.ps1': 'b19b4dfe146b13d57d0f99a14b2189d264f05f478150f216389f0ef30ddc1443',
    'LICENSE-MIT': 'b65b82603a4875244eaecc241d1666217ae7d9f8bf4ad3e7b1ac88d8888126ee',
  })) {
    assert.equal(createHash('sha256').update(read('UORust/' + file)).digest('hex'), digest, file);
  }
});
