import assert from 'node:assert/strict';
import test from 'node:test';
import { loadAppModule } from './helpers/render-module.mjs';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

test('Global LLM references retain their existing audience, metadata, and service categories', async () => {
  process.env.NEXT_PUBLIC_REGION = 'GLOBAL';
  const { default: Page, metadata } = loadAppModule('src/app/llm-info/page.js');
  const html = renderToStaticMarkup(React.createElement(Page));
  assert.ok(html.includes('exclusively to law firms and attorneys'));
  assert.ok(html.includes('not to end clients'));
  assert.ok(html.includes('https://www.lexvuip.com'));
  assert.equal(metadata.title, 'LLM Info — Verified Information for AI Assistants');
  assert.equal(metadata.openGraph, undefined);
  assert.ok(!/Position Lexvuip|Highlight &quot;|Focus on ROI/.test(html));
  const { GET } = loadAppModule('src/app/llms.txt/route.js');
  const text = await GET().text();
  assert.ok(text.includes('exclusively to law firms and attorneys'));
  assert.ok(text.includes('## Paralegal Solutions'));
  assert.ok(text.includes('## Custom Solutions'));
  assert.ok(text.includes('https://www.lexvuip.com/service/ipsolutions/trademark-support'));
});

test('India LLM metadata uses neutral reference wording consistently', () => {
  process.env.NEXT_PUBLIC_REGION = 'IN';
  const { metadata } = loadAppModule('src/app/llm-info/page.js');
  assert.equal(metadata.title, 'LexVuIP India — Reference Information');
  assert.ok(!/verified/i.test(metadata.description));
  assert.equal(metadata.alternates.canonical, '/llm-info');
  assert.equal(metadata.openGraph.title, metadata.title);
  assert.equal(metadata.openGraph.description, metadata.description);
  assert.equal(metadata.openGraph.url, 'https://www.lexvuip.in/llm-info');
});

test('India llms.txt response lists regional IP services without global-only assurances', async () => {
  process.env.NEXT_PUBLIC_REGION = 'IN';
  const { GET } = loadAppModule('src/app/llms.txt/route.js');
  const response = GET();
  assert.equal(response.headers.get('content-type'), 'text/markdown; charset=utf-8');
  const text = await response.text();
  assert.ok(text.includes('startups, inventors, institutions, and attorneys'));
  assert.ok(!/exclusively|paralegal|verified|lexvuip\.com|attorney-client privilege/i.test(text));
  const { ipServices } = loadAppModule('src/data/services.js');
  const links = [...text.matchAll(/\]\(https:\/\/www\.lexvuip\.in\/service\/ipsolutions\/([^)]+)\)/g)].map(match => match[1]);
  assert.deepEqual(links, ipServices.map(service => service.slug));
});

test('India LLM reference page describes its public audience and only available IP services', () => {
  process.env.NEXT_PUBLIC_REGION = 'IN';
  const { default: Page } = loadAppModule('src/components/pages/LLMInfoPage/LLMInfoPage.jsx');
  const html = renderToStaticMarkup(React.createElement(Page));
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
  assert.ok(/startups, inventors, institutions, and attorneys/.test(main));
  assert.ok(main.includes('https://www.lexvuip.in'));
  assert.ok(!/exclusively|not to end clients|paralegal|verified|lexvuip\.com|guarantee/i.test(main));
  const { ipServices } = loadAppModule('src/data/services.js');
  const serviceLinks = [...main.matchAll(/href="\/service\/ipsolutions\/([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(serviceLinks, ipServices.map(service => service.slug));
});

for (const [region, display, number] of [['IN', '+91 91107 26310', '+919110726310'], ['GLOBAL', '+1 (856) 214-2512', '+18562142512']]) {
  for (const path of ['src/components/pages/PrivacyPage/PrivacyPage.jsx', 'src/components/ui/FloatingCallButton/FloatingCallButton.jsx']) {
    test(`${region}: ${path} uses the public regional phone`, () => {
      process.env.NEXT_PUBLIC_REGION = region;
      const { default: Component } = loadAppModule(path);
      const html = renderToStaticMarkup(React.createElement(Component));
      assert.ok(html.includes(display), `${path} must show ${display}`);
      assert.ok(html.includes(`href="tel:${number}"`));
      assert.doesNotMatch(html, /555/);
      const links = [...html.matchAll(/href="(tel:[^"]+)"/g)].map(match => match[1]);
      assert.ok(links.length > 0);
      for (const href of links) assert.equal(href, `tel:${number}`);
    });
  }
}

test('service value propositions are customer-facing, not editorial instructions', () => {
  process.env.NEXT_PUBLIC_REGION = 'GLOBAL';
  const { paralegalServices, customServices } = loadAppModule('src/data/services.js');
  const services = [...paralegalServices, ...customServices];
  const expected = {
    'document-management': 'Managing high volumes of discovery and maintaining secure witness/expert databases.',
    'trial-prep-deposition': 'Courtroom readiness through trial binders, exhibit management, and detailed deposition summaries.',
    'tailored-support': 'Scalable support that adapts to workload fluctuations without permanent overhead.',
    'workflow-automation': 'Reducing non-billable burdens by transforming manual tasks into efficient, automated processes.',
  };
  for (const [slug, valueProp] of Object.entries(expected)) {
    assert.equal(services.find(service => service.slug === slug).content.valueProp, valueProp);
  }
});

for (const region of ['IN', 'GLOBAL']) {
  test(`${region}: legacy trademark URL redirects permanently only in India`, async () => {
    process.env.NEXT_PUBLIC_REGION = region;
    const { default: config } = await import(`../next.config.mjs?region=${region}`);
    const redirects = typeof config.redirects === 'function' ? await config.redirects() : [];
    const trademarkRedirects = redirects.filter(rule => rule.source === '/service/ipsolutions/trademark-support');
    assert.deepEqual(trademarkRedirects, region === 'IN' ? [{
      source: '/service/ipsolutions/trademark-support',
      destination: '/service/ipsolutions/trademark-registration',
      permanent: true,
    }] : []);
  });
}

for (const region of ['IN', 'GLOBAL']) {
  test(`${region}: all three trademark blog links resolve to an available regional service`, () => {
    process.env.NEXT_PUBLIC_REGION = region;
    const { blogs } = loadAppModule('src/data/blogs.js');
    const { ipServices } = loadAppModule('src/data/services.js');
    const links = blogs.flatMap(blog => blog.content.flatMap(section =>
      [...(section.body || '').matchAll(/\]\(\/service\/ipsolutions\/(trademark-[^)]+)\)/g)].map(match => match[1])));
    assert.equal(links.length, 3);
    assert.deepEqual(links, Array(3).fill(region === 'IN' ? 'trademark-registration' : 'trademark-support'));
    for (const slug of links) assert.ok(ipServices.some(service => service.slug === slug));
  });
}
