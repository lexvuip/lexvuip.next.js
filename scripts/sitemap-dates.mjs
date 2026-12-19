#!/usr/bin/env node
// Regenerate src/data/sitemap-dates.json from git history.
//
//   node scripts/sitemap-dates.mjs            write the manifest
//   node scripts/sitemap-dates.mjs --check    fail if the committed file is stale
//   node scripts/sitemap-dates.mjs --dry-run  print, write nothing
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildManifest,
  serialiseManifest,
  validateManifest,
} from './lib/sitemap-dates.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const target = path.join(root, 'src/data/sitemap-dates.json');
const args = new Set(process.argv.slice(2));

const manifest = await buildManifest(root);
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

let previous = '';
try {
  previous = await readFile(target, 'utf8');
} catch {
  previous = '';
}

if (args.has('--check')) {
  if (previous !== next) {
    console.error(
      `sitemap-dates: src/data/sitemap-dates.json is out of date (${routes} routes).\n` +
        'Run `npm run sitemap:dates` and commit the result.',
    );
    process.exit(1);
  }
  console.log(`sitemap-dates: up to date (${routes} routes)`);
  process.exit(0);
}

if (previous === next) {
  console.log(`sitemap-dates: unchanged (${routes} routes)`);
  process.exit(0);
}

await writeFile(target, next);
console.log(`sitemap-dates: wrote ${routes} routes to src/data/sitemap-dates.json`);
