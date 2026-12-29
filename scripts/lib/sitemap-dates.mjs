// Builds the route -> last-modified-date manifest consumed by src/app/sitemap.js.
//
// The date for a route is the last git commit that touched any file backing
// that route. Articles share one file, so track their editorial content separately.
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { mkdtemp, readFile, readdir, stat, unlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

// Shared chrome: editing the footer must not re-date every page.
const SHARED_CHROME = [
  'src/components/layout/',
  'src/lib/',
  'src/components/ui/Breadcrumbs/',
];

const MODULE_EXTENSIONS = ['.js', '.jsx', '.mjs'];

export const STATIC_ROUTES = [
  '',
  '/about',
  '/services',
  '/contact',
  '/blog',
  '/security',
  '/founder',
  '/llm-info',
  '/privacy-policy',
  '/terms-of-service',
  '/cookie-policy',
  '/service/ipsolutions',
  '/service/Patent-Drawings',
  '/patent-drawing-cost',
  '/service/paralegalsolutions',
  '/service/customsolutions',
];

/** Normalise a date to a calendar day, or null when it is not a real date. */
export function toCalendarDay(value) {
  if (!value) return null;
  const raw = String(value).trim();

  const usFormat = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  const isoFormat = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);

  let year;
  let month;
  let day;
  if (usFormat) {
    [, month, day, year] = usFormat;
  } else if (isoFormat) {
    [, year, month, day] = isoFormat;
  } else {
    return null;
  }

  const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
  if (Number.isNaN(date.getTime())) return null;
  // Reject 31 Feb and friends instead of silently rolling them forward.
  if (date.getUTCMonth() !== Number(month) - 1 || date.getUTCDate() !== Number(day)) {
    return null;
  }
  return date.toISOString().slice(0, 10);
}

/** Latest calendar day from a list of candidate values. */
export function latestDay(values) {
  const days = values.map(toCalendarDay).filter(Boolean).sort();
  return days.length ? days[days.length - 1] : null;
}

export function tomorrow(day) {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

/** Today, taking whichever of local and UTC is later.
 *  A commit made at 00:30 in UTC+5:30 carries the next calendar day in UTC
 *  terms, so a UTC-only comparison would call a real commit "future". */
export function referenceToday() {
  const utc = new Date().toISOString().slice(0, 10);
  const local = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
  return local > utc ? local : utc;
}

/** One day of slack absorbs timezone and clock skew between the committer
 *  and CI. Two days out is still a real error. */
export function isFutureDay(day, today = referenceToday()) {
  if (!day) return false;
  return day > tomorrow(today);
}

async function exists(target) {
  try {
    await stat(target);
    return true;
  } catch {
    return false;
  }
}

/**
 * Import a data module (plain ESM in a .js file) without adding
 * "type": "module" to package.json. The copy is byte-identical and is
 * removed immediately; nothing is written inside the repo.
 */
async function importDataModule(root, relativePath, region) {
  const source = await readFile(path.join(root, relativePath), 'utf8');
  const dir = await mkdtemp(path.join(tmpdir(), 'lexvuip-sitemap-dates-'));
  const file = path.join(dir, `${region}-${path.basename(relativePath, '.js')}.mjs`);
  await writeFile(file, source);

  const previous = process.env.NEXT_PUBLIC_REGION;
  if (region) process.env.NEXT_PUBLIC_REGION = region;
  try {
    return await import(pathToFileURL(file).href);
  } finally {
    if (previous === undefined) delete process.env.NEXT_PUBLIC_REGION;
    else process.env.NEXT_PUBLIC_REGION = previous;
    await unlink(file).catch(() => {});
  }
}

/** Every service/page route the sitemap can emit, for both regions. */
export async function collectRoutes(root) {
  const routes = new Map();

  for (const route of STATIC_ROUTES) {
    routes.set(route, { kind: 'page', pageFile: pageFileFor(route) });
  }

  const groups = [
    { key: 'ipServices', base: '/service/ipsolutions', pageFile: 'src/app/service/ipsolutions/[slug]/page.js' },
    { key: 'paralegalServices', base: '/service/paralegalsolutions', pageFile: 'src/app/service/paralegalsolutions/[slug]/page.js' },
    { key: 'customServices', base: '/service/customsolutions', pageFile: 'src/app/service/customsolutions/[slug]/page.js' },
  ];

  for (const region of ['GLOBAL', 'IN']) {
    const services = await importDataModule(root, 'src/data/services.js', region);
    for (const group of groups) {
      for (const service of services[group.key] || []) {
        if (!service?.slug) continue;
        routes.set(`${group.base}/${service.slug}`, {
          kind: 'service',
          pageFile: group.pageFile,
          updated: service.updated,
        });
      }
    }
  }

  for (const region of ['GLOBAL', 'IN']) {
    const { blogs } = await importDataModule(root, 'src/data/blogs.js', region);
    for (const post of blogs) {
      const route = `/blog/${post.slug}`;
      if (!routes.has(route)) routes.set(route, { kind: 'post', variants: [] });
      routes.get(route).variants.push(post);
    }
  }

  return routes;
}

export function pageFileFor(route) {
  if (route === '') return 'src/app/page.js';
  return `src/app${route}/page.js`;
}

/** Resolve a relative import to a real file or directory entry file. */
async function resolveImport(root, fromFile, request) {
  if (!request.startsWith('.')) return null;
  if (/\.(css|scss|svg|png|jpe?g|webp|woff2?)$/.test(request)) return null;

  const base = path.resolve(root, path.dirname(fromFile), request);
  const candidates = [];

  if (MODULE_EXTENSIONS.includes(path.extname(base))) candidates.push(base);
  for (const extension of MODULE_EXTENSIONS) candidates.push(`${base}${extension}`);
  for (const extension of MODULE_EXTENSIONS) candidates.push(path.join(base, `index${extension}`));

  for (const candidate of candidates) {
    if (await exists(candidate)) return candidate;
  }
  return null;
}

/**
 * Files that back one route: its page, the page-specific components and data
 * modules it imports, recursively. Shared chrome is skipped on purpose.
 */
export async function dependenciesFor(root, routeInfo) {
  if (routeInfo.kind === 'post') return [];

  const start = path.join(root, routeInfo.pageFile);
  if (!(await exists(start))) return [];

  const seen = new Set();
  const queue = [start];

  while (queue.length) {
    const current = queue.shift();
    const relative = path.relative(root, current).split(path.sep).join('/');
    if (seen.has(relative)) continue;
    if (SHARED_CHROME.some((prefix) => relative.startsWith(prefix))) continue;
    if (!MODULE_EXTENSIONS.includes(path.extname(relative))) continue;

    seen.add(relative);

    const source = await readFile(current, 'utf8');
    const imports = [...source.matchAll(/from\s+['"](\.[^'"]+)['"]/g)].map((match) => match[1]);
    for (const request of imports) {
      const resolved = await resolveImport(root, current, request);
      if (!resolved) continue;
      // A directory import pulls in its whole folder (a page component kit).
      const relativeResolved = path.relative(root, resolved).split(path.sep).join('/');
      if (path.basename(resolved).startsWith('index.')) {
        const dir = path.dirname(resolved);
        for (const entry of await readdir(dir, { withFileTypes: true })) {
          if (entry.isFile() && MODULE_EXTENSIONS.includes(path.extname(entry.name))) {
            queue.push(path.join(dir, entry.name));
          }
        }
      } else {
        queue.push(resolved);
      }
      void relativeResolved;
    }
  }

  return [...seen].sort();
}

/** Last commit date touching any of the given files, as YYYY-MM-DD. */
export async function gitDateFor(root, files) {
  if (!files.length) return null;
  try {
    const { stdout } = await execFileAsync(
      'git',
      ['log', '-1', '--format=%cI', '--', ...files],
      { cwd: root },
    );
    return toCalendarDay(stdout.trim());
  } catch {
    return null;
  }
}

// Only the generator records a new day, and only for an actual content change.
// Shared navigation, recommendations and asset renames are deliberately excluded.
export function blogRevision(variants, previous, today = referenceToday()) {
  const { date, updated, slug } = variants[0];
  const published = toCalendarDay(date);
  const recorded = updated ? toCalendarDay(updated) : published;
  if (!published || !recorded || recorded < published) {
    throw new Error(`Invalid publication or update date for ${slug}`);
  }
  const content = variants.map(({ title, excerpt, content, faqs }) => [title, excerpt, content, faqs]);
  const hash = createHash('sha256').update(JSON.stringify(content)).digest('hex');
  const changed = previous && previous.hash !== hash;
  const day = latestDay([recorded, previous?.day, changed ? today : null]);
  return { day, hash };
}

export const revisionsFile = 'scripts/blog-revisions.json';

export async function buildManifest(root, { gitDate = gitDateFor } = {}) {
  const routes = await collectRoutes(root);
  const file = path.join(root, revisionsFile);
  const previous = await exists(file) ? JSON.parse(await readFile(file, 'utf8')) : {};
  const revisions = {};
  const manifest = {};

  for (const [route, info] of routes) {
    if (info.kind === 'post') {
      revisions[route] = blogRevision(info.variants, previous[route]);
      manifest[route] = revisions[route].day;
      continue;
    }

    const override = toCalendarDay(info.updated);
    const files = await dependenciesFor(root, info);
    const fromGit = await gitDate(root, files);
    const day = latestDay([override, fromGit]);
    if (day) manifest[route] = day;
  }

  const sorted = Object.fromEntries(Object.keys(manifest).sort().map((key) => [key, manifest[key]]));
  return { manifest: sorted, revisions };
}

/** Problems that make a manifest unsafe to publish. */
export function validateManifest(manifest, today = referenceToday()) {
  const errors = [];
  for (const [route, value] of Object.entries(manifest)) {
    if (!route.startsWith('/') && route !== '') errors.push(`route "${route}" is not a path`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value))) {
      errors.push(`${route}: "${value}" is not YYYY-MM-DD`);
      continue;
    }
    if (toCalendarDay(value) !== value) errors.push(`${route}: "${value}" is not a real date`);
    if (isFutureDay(value, today)) errors.push(`${route}: "${value}" is in the future`);
  }
  return errors;
}

export function serialiseManifest(manifest) {
  return `${JSON.stringify(manifest, null, 2)}\n`;
}
