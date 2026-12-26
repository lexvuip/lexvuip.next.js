// Run after a regional production build: node tests/verify-regional-build.mjs IN|GLOBAL
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadAppModule } from './helpers/render-module.mjs';

const region = process.argv[2];
assert.ok(['IN', 'GLOBAL'].includes(region), 'Pass the region used for the build');
process.env.NEXT_PUBLIC_REGION = region;
const india = region === 'IN';
const base = india ? 'https://www.lexvuip.in' : 'https://www.lexvuip.com';
const phone = india ? '+919110726310' : '+18562142512';
const slug = india ? 'trademark-registration' : 'trademark-support';
const app = '.next/server/app/';
const read = path => readFileSync(app + path, 'utf8');
const page = read('llm-info.html');
const main = page.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
const reference = read('llms.txt.body');
assert.ok(page.includes(`rel="canonical" href="${base}/llm-info"`));
if (india) {
  assert.ok(main.includes('startups, inventors, institutions, and attorneys'));
  assert.ok(!/exclusively|paralegal|verified|lexvuip\.com|guarantee/i.test(main));
  assert.ok(!/exclusively|paralegal|verified|lexvuip\.com/i.test(reference));
  assert.ok(page.includes('<title>LexVuIP India — Reference Information</title>'));
  assert.ok(page.includes('property="og:title" content="LexVuIP India — Reference Information"'));
  assert.ok(page.includes(`property="og:url" content="${base}/llm-info"`));
} else {
  assert.ok(main.includes('exclusively to law firms and attorneys'));
  assert.ok(main.includes('not to end clients'));
  assert.ok(reference.includes('## Paralegal Solutions'));
}
const { ipServices } = loadAppModule('src/data/services.js');
for (const service of ipServices) {
  assert.ok(reference.includes(`${base}/service/ipsolutions/${service.slug}`));
  read(`service/ipsolutions/${service.slug}.html`);
}
const privacy = read('privacy-policy.html');
assert.ok(!privacy.includes('555'));
assert.ok(privacy.includes(`href="tel:${phone}"`));
for (const match of privacy.matchAll(/href="(tel:[^"]+)"/g)) assert.equal(match[1], `tel:${phone}`);
assert.ok(page.includes(`href="tel:${phone}" class="floating-call-button"`));
const { blogs } = loadAppModule('src/data/blogs.js');
const linkedBlogs = blogs.filter(blog => blog.content.some(section => section.body?.includes(`](/service/ipsolutions/${slug})`)));
assert.equal(linkedBlogs.length, 3);
for (const blog of linkedBlogs) assert.ok(read(`blog/${blog.slug}.html`).includes(`href="/service/ipsolutions/${slug}"`));

const drawingArticle = read('blog/uspto-patent-drawings-where-execution-breaks-down.html')
  .match(/<article\b[^>]*>([\s\S]*?)<\/article>/)[1];
for (const type of ['utility', 'design']) {
  const service = `/service/ipsolutions/${type}-patent-drawings`;
  assert.equal(drawingArticle.includes(`href="${service}"`), !india, `USPTO article link to ${type}`);
  if (india) continue;
  const content = read(`${service.slice(1)}.html`).match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
  assert.ok(content.includes('href="/service/Patent-Drawings#pd-services"'), `${type} comparison link`);
  if (type === 'design') assert.ok(content.includes('href="/patent-drawing-cost#estimate"'), 'design estimate link');
}
if (!india) {
  assert.ok(read('service/Patent-Drawings.html').includes('id="pd-services"'), 'comparison target');
  assert.ok(read('patent-drawing-cost.html').includes('id="estimate"'), 'estimate target');
}

const routes = JSON.parse(readFileSync('.next/routes-manifest.json', 'utf8'));
const redirects = routes.redirects.filter(rule => rule.source === '/service/ipsolutions/trademark-support');
assert.equal(redirects.length, india ? 1 : 0);
if (india) {
  assert.equal(redirects[0].statusCode, 308);
  assert.equal(redirects[0].destination, '/service/ipsolutions/trademark-registration');
}
const dates = JSON.parse(readFileSync('src/data/sitemap-dates.json', 'utf8'));
const xml = read('sitemap.xml.body');
const entries = [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)];
const { default: sitemap } = loadAppModule('src/app/sitemap.js');
assert.deepEqual(entries.map(([, url]) => url), sitemap().map(entry => entry.url));
for (const [, url, date] of entries) {
  assert.ok(url.startsWith(base));
  const route = url.slice(base.length).replace(/\/$/, '');
  assert.equal(date, `${dates[route]}T00:00:00.000Z`, route);
}
console.log(JSON.stringify({ region, servicePages: ipServices.length, trademarkBlogs: linkedBlogs.length, redirectStatus: india ? 308 : 'none', sitemapEntries: entries.length, checks: 'passed' }));
