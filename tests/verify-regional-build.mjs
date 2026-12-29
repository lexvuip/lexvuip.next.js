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

// Every page alternates to the matching path on the other domain only when that
// regional page exists. Region-exclusive routes must never point at a 404.
const sharedRoutes = new Set([
  '', '/about', '/services', '/contact', '/blog', '/security', '/founder', '/llm-info',
  '/privacy-policy', '/terms-of-service', '/cookie-policy', '/service/ipsolutions',
  '/service/Patent-Drawings', ...blogs.map(blog => `/blog/${blog.slug}`),
]);

// Compare JSON-LD with the HTML a crawler gets without running JavaScript.
function checkDrawingPage(route, expectedQuestions) {
  const html = read(route.slice(1) + '.html');
  const nodes = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap(([, json]) => {
      const data = JSON.parse(json);
      return data['@graph'] || [data];
    });
  const services = nodes.filter(node => node['@type'] === 'Service');
  assert.deepEqual(services.map(service => service.url), [base + route], route);
  const faqs = nodes.filter(node => node['@type'] === 'FAQPage');
  assert.equal(faqs.length, 1, route);
  assert.equal(faqs[0].mainEntity.length, expectedQuestions, route);
  const body = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1]
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
  assert.equal([...body.matchAll(/<h1\b/g)].length, 1, route);
  const text = body.replace(/<[^>]+>/g, '').replaceAll('&#x27;', "'").replaceAll('&amp;', '&');
  for (const { name, acceptedAnswer } of faqs[0].mainEntity) {
    assert.ok(text.includes(name) && text.includes(acceptedAnswer.text), route + ' missing ' + name);
  }
  if (route !== '/patent-drawing-cost') {
    assert.ok(text.includes('Frequently Asked Questions'), route);
    assert.ok(text.includes('01 ' + faqs[0].mainEntity[0].name), route);
  }
  return body;
}

const guidePath = '/blog/uspto-patent-drawings-where-execution-breaks-down';
const guideHtml = read(guidePath.slice(1) + '.html');
const drawingArticle = guideHtml.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)[1];
assert.ok(guideHtml.includes(`rel="canonical" href="${base}${guidePath}"`));
assert.equal(drawingArticle.includes('href="/patent-drawing-cost#estimate"'), !india);
const guideSchemas = [...guideHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .map(([, json]) => JSON.parse(json));
const guide = guideSchemas.find(node => node['@type'] === 'BlogPosting');
assert.equal(guide.datePublished.slice(0, 10), '2026-07-02');
const guideFaqs = guideSchemas.filter(node => node['@type'] === 'FAQPage');
assert.equal(guideFaqs.length, 1);
assert.equal(guideFaqs[0].mainEntity.length, 5);
for (const { name, acceptedAnswer } of guideFaqs[0].mainEntity) {
  assert.ok(drawingArticle.includes(name) && drawingArticle.includes(acceptedAnswer.text), name);
}
for (const type of ['utility', 'design']) {
  const service = `/service/ipsolutions/${type}-patent-drawings`;
  assert.equal(drawingArticle.includes(`href="${service}"`), !india, `USPTO article link to ${type}`);
  if (india) continue;
  const content = checkDrawingPage(service, 4);
  const html = read(service.slice(1) + '.html');
  const description = html.match(/<meta name="description" content="([^"]+)"/)[1];
  assert.ok(description.toLowerCase().startsWith(type + ' patent drawing services'));
  assert.ok(description.length <= 160 && description.includes('Request a quote'));
  assert.ok(content.includes('id="drawing-process-heading"') && content.includes('class="drawing-features"'));
  assert.ok(content.includes('href="/service/Patent-Drawings#pd-services"'), `${type} comparison link`);
  if (type === 'design') assert.ok(content.includes('href="/patent-drawing-cost#estimate"'), 'design estimate link');
}
if (!india) {
  const overview = checkDrawingPage('/service/Patent-Drawings', 6);
  assert.ok(overview.includes('patent illustration services'));
  assert.ok(overview.includes('id="pd-services"') && overview.includes('id="samples"'));
  assert.ok(checkDrawingPage('/patent-drawing-cost', 4).includes('id="estimate"'), 'estimate target');
}

const cadHtml = read('blog/hidden-costs-of-non-compliant-patent-drawings.html');
const cadNodes = [...cadHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .flatMap(([, json]) => {
    const data = JSON.parse(json);
    return data['@graph'] || [data];
  });
const cadFaqs = cadNodes.filter(node => node['@type'] === 'FAQPage');
assert.equal(cadFaqs.length, 1, 'CAD article FAQ schema');
assert.equal(cadFaqs[0].mainEntity.length, 4, 'CAD article FAQ count');
const cadArticle = cadHtml.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)[1]
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
const cadText = cadArticle.replace(/<[^>]+>/g, '').replaceAll('&#x27;', "'").replaceAll('&amp;', '&');
for (const { name, acceptedAnswer } of cadFaqs[0].mainEntity) {
  assert.ok(cadText.includes(name) && cadText.includes(acceptedAnswer.text), 'CAD article visible FAQ: ' + name);
}
for (const href of [
  'https://www.ecfr.gov/current/title-37/section-1.84',
  'https://www.epo.org/en/legal/epc/2020/r46.html',
  'https://www.wipo.int/en/web/pct-system/texts/rules/r11',
  'https://www.uspto.gov/web/offices/pac/mpep/s2163.html',
  'https://www.uspto.gov/patents/basics/apply/design-patent',
  'https://www.uspto.gov/web/offices/pac/mpep/s710.html',
  'https://www.law.cornell.edu/uscode/text/35/132',
]) assert.ok(cadArticle.includes(`href="${href}"`), 'CAD article source ' + href);

const routes = JSON.parse(readFileSync('.next/routes-manifest.json', 'utf8'));
const redirects = routes.redirects.filter(rule => rule.source === '/service/ipsolutions/trademark-support');
assert.equal(redirects.length, india ? 1 : 0);
if (india) {
  assert.equal(redirects[0].statusCode, 308);
  assert.equal(redirects[0].destination, '/service/ipsolutions/trademark-registration');
}
const dates = JSON.parse(readFileSync('src/data/sitemap-dates.json', 'utf8'));
assert.equal(guide.dateModified.slice(0, 10), dates[guidePath]);
const xml = read('sitemap.xml.body');
const entries = [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)];
const { default: sitemap } = loadAppModule('src/app/sitemap.js');
assert.deepEqual(entries.map(([, url]) => url), sitemap().map(entry => entry.url));
for (const [, url, date] of entries) {
  assert.ok(url.startsWith(base));
  const route = url.slice(base.length).replace(/\/$/, '');
  assert.equal(date, `${dates[route]}T00:00:00.000Z`, route);
}

// Check the HTML as delivered, before client navigation or hydration.
const paths = new Set(entries.map(([, url]) => new URL(url).pathname));
const recommended = new Set();
const series = blogs.filter(post => post.seriesPart).sort((a, b) => a.seriesPart - b.seriesPart);
assert.ok(series.length >= 12);
for (const path of paths) {
  const html = read((path.slice(1) || 'index') + '.html');
  const route = path === '/' ? '' : path;
  const canonical = `${base}${route}`;
  assert.ok(html.includes(`rel="canonical" href="${canonical}"`), `${path} canonical`);
  const alternates = [...html.matchAll(/<link rel="alternate"[^>]*>/g)].map(match => match[0]);
  const hreflang = language => alternates.find(tag => new RegExp(`hrefLang="${language}"`, 'i').test(tag));
  assert.ok(hreflang(india ? 'en-IN' : 'en-US')?.includes(`href="${canonical}"`), `${path} self hreflang`);
  if (sharedRoutes.has(route)) {
    for (const [language, origin] of [['en-US', 'https://www.lexvuip.com'], ['en-IN', 'https://www.lexvuip.in'], ['x-default', 'https://www.lexvuip.com']]) {
      assert.ok(hreflang(language)?.includes(`href="${origin}${route}"`), `${path} ${language} hreflang`);
    }
  } else if (india) {
    assert.equal(hreflang('en-US'), undefined, `${path} must not advertise the global domain`);
    assert.equal(hreflang('x-default'), undefined, `${path} must not advertise the global domain`);
  } else {
    assert.ok(hreflang('en-US')?.includes(`href="${canonical}"`), `${path} en-US hreflang`);
    assert.ok(hreflang('x-default')?.includes(`href="${canonical}"`), `${path} x-default hreflang`);
    assert.equal(hreflang('en-IN'), undefined, `${path} must not advertise the India domain`);
  }
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="(\/[^"]*)"/g)) {
    const target = new URL(href, base);
    assert.ok(target.origin === base && paths.has(target.pathname), `${path} links outside the regional sitemap: ${href}`);
  }
  if (!path.startsWith('/blog/')) continue;
  const post = blogs.find(blog => path === '/blog/' + blog.slug);
  const article = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(([, json]) => JSON.parse(json)).find(node => node['@type'] === 'BlogPosting');
  const [month, day, year] = post.date.split('/').map(Number);
  assert.equal(article.datePublished, new Date(Date.UTC(year, month - 1, day)).toISOString(), path);
  assert.equal(article.dateModified, dates[path] + 'T00:00:00.000Z', path);
  assert.ok(html.includes(`property="article:modified_time" content="${article.dateModified}"`), path);

  const nav = html.match(/<nav class="blog-series"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert.equal(Boolean(nav), Boolean(post.seriesPart), path);
  const neighbors = [];
  if (nav) {
    const index = series.indexOf(post);
    assert.equal(index + 1, post.seriesPart, path);
    for (const [rel, neighbor] of [['prev', series[index - 1]], ['next', series[index + 1]]]) {
      const link = nav.match(new RegExp(`<a rel="${rel}" href="([^"]+)"`))?.[1];
      assert.equal(link, neighbor && '/blog/' + neighbor.slug, path + ' ' + rel);
      if (link) neighbors.push(link);
    }
  }
  const cards = [...html.matchAll(/<h3 class="blog-card-heading"><a href="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(cards).size, 3, path);
  for (const card of cards) {
    assert.ok(card !== path && !neighbors.includes(card), path + ' repeats ' + card);
    recommended.add(card);
  }
}
for (const post of blogs) assert.ok(recommended.has('/blog/' + post.slug), 'Missing inbound recommendation for ' + post.slug);
console.log(JSON.stringify({ region, articles: recommended.size, seriesParts: series.length, servicePages: ipServices.length, trademarkBlogs: linkedBlogs.length, redirectStatus: india ? 308 : 'none', sitemapEntries: entries.length, checks: 'passed' }));
