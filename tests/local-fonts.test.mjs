import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const layoutPath = path.join(root, 'src/app/layout.js');

test('both site fonts are bundled locally with the existing CSS variables', () => {
  const layout = readFileSync(layoutPath, 'utf8');
  assert.doesNotMatch(layout, /next\/font\/google/);
  assert.match(layout, /next\/font\/local/);
  assert.match(layout, /--font-sans/);
  assert.match(layout, /--font-serif/);

  const sources = [...layout.matchAll(/['"](\.\.\/fonts\/[^'"]+\.woff2)['"]/g)];
  assert.equal(sources.length, 3, 'Manrope plus normal and italic Playfair Display');
  for (const [, source] of sources) {
    const bytes = readFileSync(path.resolve(path.dirname(layoutPath), source));
    assert.equal(bytes.toString('ascii', 0, 4), 'wOF2', `${source} is a WOFF2 font`);
  }
});
