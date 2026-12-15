import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (file) => readFileSync(join(root, file), 'utf8');
const walk = (dir) =>
  readdirSync(join(root, dir), { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(`${dir}/${entry.name}`) : [`${dir}/${entry.name}`],
  );
const precache = () => [...new Set([...read('sw.js').matchAll(/'\.\/([^']*)'/g)].map((m) => m[1]).filter(Boolean))];

test('every app file is precached, so the app opens without internet', () => {
  const cached = new Set(precache());
  const needed = ['index.html', 'manifest.webmanifest', ...walk('css'), ...walk('js'), ...walk('icons'), ...walk('ebooks'), ...walk('downloads')];
  assert.deepEqual(needed.filter((file) => !cached.has(file)), []);
});

test('every precached file exists (one missing file aborts the whole offline install)', () => {
  assert.deepEqual(precache().filter((file) => !existsSync(join(root, file))), []);
});

test('the manifest has what Android needs to install the app, with icons of the declared size', () => {
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.equal(manifest.display, 'standalone');
  assert.ok(manifest.name && manifest.short_name && manifest.start_url);
  for (const [sizes, purpose] of [['192x192', 'any'], ['512x512', 'any'], ['512x512', 'maskable']]) {
    const icon = manifest.icons.find((i) => i.sizes === sizes && i.purpose === purpose);
    assert.ok(icon, `missing ${purpose} icon ${sizes}`);
    const png = readFileSync(join(root, icon.src));
    assert.equal(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`, sizes);
  }
});

test('sharing and home screen shortcuts use parameters the app actually reads', () => {
  const manifest = JSON.parse(read('manifest.webmanifest'));
  const main = read('js/main.js');
  for (const name of Object.values(manifest.share_target.params)) assert.ok(main.includes(`'${name}'`), name);
  for (const { url } of manifest.shortcuts) {
    const action = new URL(url, 'http://app/').searchParams.get('acao');
    if (action) assert.ok(main.includes("'acao'"), url);
  }
});
