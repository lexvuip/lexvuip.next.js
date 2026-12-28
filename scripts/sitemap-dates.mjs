#!/usr/bin/env node
// Regenerate src/data/sitemap-dates.json from git history and per-article revisions.
//
//   node scripts/sitemap-dates.mjs            write the manifest
//   node scripts/sitemap-dates.mjs --check    fail if the committed file is stale
//   node scripts/sitemap-dates.mjs --dry-run  print, write nothing
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildManifest,
  revisionsFile,
  serialiseManifest,
  validateManifest,
} from './lib/sitemap-dates.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const target = path.join(root, 'src/data/sitemap-dates.json');
const args = new Set(process.argv.slice(2));

const { manifest, revisions } = await buildManifest(root);
const errors = validateManifest(manifest);
if (errors.length) {
  console.error('sitemap-dates: refusing to write an invalid manifest');
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

const next = serialiseManifest(manifest);
const routes = Object.keys(manifest).length;

if (args.has('--dry-run')) {
  process.stdout.write(next);
  process.exit(0);
}

const files = [
  [target, next],
  [path.join(root, revisionsFile), serialiseManifest(revisions)],
];

let stale = false;
for (const [file, contents] of files) {
  const previous = await readFile(file, 'utf8').catch(error => {
    if (error.code !== 'ENOENT') throw error;
    return '';
  });
  if (contents === previous) continue;
  stale = true;
  if (args.has('--check')) {
    console.error(`sitemap-dates: ${path.relative(root, file)} is out of date. Run npm run sitemap:dates and commit both files.`);
  } else {
    await writeFile(file, contents);
  }
}
if (stale && args.has('--check')) process.exit(1);
console.log(`sitemap-dates: ${stale ? 'updated' : 'up to date'} (${routes} routes)`);
