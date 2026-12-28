import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtemp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import test from 'node:test';
import { loadAppModule } from './helpers/render-module.mjs';

import {
  blogRevision,
  buildManifest,
  collectRoutes,
  dependenciesFor,
  isFutureDay,
  serialiseManifest,
  toCalendarDay,
  validateManifest,
} from '../scripts/lib/sitemap-dates.mjs';

const execFileAsync = promisify(execFile);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifestPath = path.join(root, 'src/data/sitemap-dates.json');
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
const sitemapSource = await readFile(path.join(root, 'src/app/sitemap.js'), 'utf8');

const today = new Date().toISOString().slice(0, 10);

test('committed manifest is valid and safe to publish', () => {
  assert.ok(Object.keys(manifest).length > 40, 'manifest covers the site');
  assert.deepEqual(validateManifest(manifest, today), []);
  assert.deepEqual(
    Object.keys(manifest),
    [...Object.keys(manifest)].sort(),
    'keys are sorted so diffs stay readable',
  );
  for (const [route, day] of Object.entries(manifest)) {
    assert.match(day, /^\d{4}-\d{2}-\d{2}$/, `${route} uses YYYY-MM-DD`);
    assert.equal(toCalendarDay(day), day, `${route} is a real calendar day`);
    assert.equal(isFutureDay(day, today), false, `${route} is not future-dated`);
    assert.ok(day >= '2020-01-01', `${route} is not a placeholder`);
  }
});

test('every route the sitemap can emit has a date, and nothing extra is stored', async () => {
  const routes = await collectRoutes(root);
  assert.deepEqual(
    Object.keys(manifest).sort(),
    [...routes.keys()].sort(),
    'manifest keys match the route set exactly',
  );
});

test('article dates match the tracked content and respect earlier editorial updates', async () => {
  const { revisions } = await buildManifest(root);
  for (const [route, revision] of Object.entries(revisions)) {
    assert.equal(manifest[route], revision.day, route);
  }
  assert.ok(manifest['/blog/hidden-costs-of-non-compliant-patent-drawings'] >= '2026-12-26');
  assert.ok(manifest['/blog/uspto-patent-drawings-where-execution-breaks-down'] >= '2026-12-26');
});

test('article revisions track body, FAQ and regional edits, ignoring navigation and file renames', () => {
  const post = { date: '01/02/2026', title: 'Guide', content: [{ body: 'Text' }] };
  const original = blogRevision([post, post], null, '2026-02-01');
  assert.equal(original.day, '2026-01-02');
  const renamed = { ...post, heroImage: 'new.jpg', relatedSlugs: ['another'] };
  assert.deepEqual(blogRevision([renamed, post], original, '2026-03-01'), original);
  for (const edit of [{ content: [] }, { faqs: ['Question'] }, { title: 'Revised guide' }]) {
    const variants = [post, { ...post, ...edit }];
    const revised = blogRevision(variants, original, '2026-04-03');
    assert.equal(revised.day, '2026-04-03');
    assert.deepEqual(blogRevision(variants, revised, '2026-06-01'), revised);
  }
  assert.throws(() => blogRevision([{ ...post, updated: '2025-12-31' }]), /Invalid/);
});

test('article metadata keeps the publication day and uses the sitemap update day', async () => {
  const { generateMetadata } = loadAppModule('src/app/blog/[slug]/page.js');
  const { blogs } = loadAppModule('src/data/blogs.js');
  for (const { slug, date } of blogs) {
    const { openGraph } = await generateMetadata({ params: { slug } });
    assert.equal(openGraph.publishedTime, toCalendarDay(date) + 'T00:00:00.000Z', slug);
    assert.equal(openGraph.modifiedTime, manifest['/blog/' + slug] + 'T00:00:00.000Z', slug);
  }
});

test('recommendations include every article without repeating the adjacent series links', () => {
  const { blogs } = loadAppModule('src/data/blogs.js');
  const parts = blogs.filter(post => post.seriesPart).map(post => post.seriesPart).sort((a, b) => a - b);
  assert.ok(parts.length >= 12);
  assert.deepEqual(parts, parts.map((_, index) => index + 1));
  const incoming = new Set();
  for (const post of blogs) {
    assert.equal(post.relatedSlugs.length, 3, post.slug);
    assert.equal(new Set(post.relatedSlugs).size, 3, post.slug);
    for (const slug of post.relatedSlugs) {
      const target = blogs.find(blog => blog.slug === slug);
      assert.ok(target && target !== post, post.slug + ' links to ' + slug);
      assert.notEqual(Math.abs(target.seriesPart - post.seriesPart), 1, slug);
      incoming.add(slug);
    }
  }
  assert.equal(incoming.size, blogs.length);
});

test('dates are scoped to the files backing each route', async () => {
  const about = await dependenciesFor(root, { kind: 'page', pageFile: 'src/app/about/page.js' });
  const utility = await dependenciesFor(root, {
    kind: 'service',
    pageFile: 'src/app/service/ipsolutions/[slug]/page.js',
  });

  assert.ok(!about.includes('src/data/services.js'), '/about does not depend on services.js');
  assert.ok(utility.includes('src/data/services.js'), 'service pages do depend on services.js');
  assert.ok(
    ![...about, ...utility].some((file) => file.startsWith('src/components/layout/')),
    'shared chrome is excluded so a footer edit does not re-date the site',
  );
});

test('a change to one content file only re-dates the routes that use it', async () => {
  const fixture = await mkdtemp(path.join(tmpdir(), 'lexvuip-dates-fixture-'));
  const git = (args, date) =>
    execFileAsync('git', args, {
      cwd: fixture,
      env: {
        ...process.env,
        GIT_AUTHOR_NAME: 'Test',
        GIT_AUTHOR_EMAIL: 'test@example.com',
        GIT_COMMITTER_NAME: 'Test',
        GIT_COMMITTER_EMAIL: 'test@example.com',
        ...(date ? { GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date } : {}),
      },
    });

  const write = async (relative, contents) => {
    const full = path.join(fixture, relative);
    await mkdir(path.dirname(full), { recursive: true });
    await writeFile(full, contents);
  };

  await write('src/data/services.js', `
const globalIpServices = [{ slug: 'utility-patent-drawings', title: 'Utility', description: 'x' }];
const indianIpServices = [{ slug: 'patent-filing', title: 'Filing', description: 'y' }];
export const ipServices = process.env.NEXT_PUBLIC_REGION === 'IN' ? indianIpServices : globalIpServices;
export const paralegalServices = [];
export const customServices = [];
`);
  await write('src/data/blogs.js', `export const blogs = [{ slug: 'one-post', date: '01/02/2026' }];`);
  await write('src/app/page.js', `export default function Page() { return null; }`);
  await write('src/app/about/page.js', `import About from '../../components/pages/About';\nexport default About;`);
  await write('src/components/pages/About/index.js', `export default function About() { return null; }`);
  await write(
    'src/app/service/ipsolutions/[slug]/page.js',
    `import { ipServices } from '../../../../data/services';\nexport default function Page() { return null; }`,
  );
  await write('src/components/layout/Footer/index.jsx', `export default function Footer() { return null; }`);

  await git(['init', '-q']);
  await git(['add', '.'], '2026-01-05T10:00:00+00:00');
  await git(['commit', '-qm', 'initial'], '2026-01-05T10:00:00+00:00');

  const { manifest: first } = await buildManifest(fixture);
  assert.equal(first['/about'], '2026-01-05');
  assert.equal(first['/service/ipsolutions/utility-patent-drawings'], '2026-01-05');
  assert.equal(first['/blog/one-post'], '2026-01-02');

  // Only the drawing copy changes, months later.
  await write('src/data/services.js', `
const globalIpServices = [{ slug: 'utility-patent-drawings', title: 'Utility v2', description: 'x' }];
const indianIpServices = [{ slug: 'patent-filing', title: 'Filing', description: 'y' }];
export const ipServices = process.env.NEXT_PUBLIC_REGION === 'IN' ? indianIpServices : globalIpServices;
export const paralegalServices = [];
export const customServices = [];
`);
  await git(['add', '.'], '2026-03-09T10:00:00+00:00');
  await git(['commit', '-qm', 'copy edit'], '2026-03-09T10:00:00+00:00');

  const { manifest: second } = await buildManifest(fixture);
  assert.equal(
    second['/service/ipsolutions/utility-patent-drawings'],
    '2026-03-09',
    'the edited service page moves forward',
  );
  assert.equal(second['/about'], '2026-01-05', '/about stays put');
  assert.equal(second['/blog/one-post'], '2026-01-02', 'posts keep their own date');
});

test('rebuilding twice produces byte-identical output', async () => {
  const a = serialiseManifest(await buildManifest(root));
  const b = serialiseManifest(await buildManifest(root));
  assert.equal(a, b, 'no build timestamps leak into the manifest');
});

test('sitemap.js publishes only real dates', () => {
  assert.doesNotMatch(sitemapSource, /new Date\(\)\.toISOString\(\)/, 'no build-time stamps');
  assert.match(sitemapSource, /import sitemapDates from '\.\.\/data\/sitemap-dates\.json'/, 'reads the manifest');
  assert.match(sitemapSource, /\.\.\.\(day \? \{ lastModified:/, 'lastmod is emitted only when a date exists');
});

test('invalid dates are rejected instead of silently rolling over', () => {
  assert.deepEqual(validateManifest({ '/x': '2026-02-31' }, '2026-12-19'), ['/x: "2026-02-31" is not a real date']);
  assert.deepEqual(validateManifest({ '/x': '2027-01-01' }, '2026-12-19'), ['/x: "2027-01-01" is in the future']);
  assert.deepEqual(validateManifest({ '/x': '2026-12-01' }, '2026-12-19'), []);
  assert.equal(toCalendarDay('12/25/2026'), '2026-12-25');
  assert.equal(toCalendarDay('not a date'), null);
});

test('one day of clock or timezone skew is tolerated, two is not', () => {
  // A commit at 00:30 in UTC+5:30 carries the next day; CI runs in UTC.
  assert.deepEqual(validateManifest({ '/x': '2026-12-20' }, '2026-12-19'), []);
  assert.deepEqual(validateManifest({ '/x': '2026-12-21' }, '2026-12-19'), ['/x: "2026-12-21" is in the future']);
  assert.equal(isFutureDay('2026-12-20', '2026-12-19'), false);
  assert.equal(isFutureDay('2026-12-21', '2026-12-19'), true);
});
