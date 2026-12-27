import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { loadAppModule } from './helpers/render-module.mjs';

test('USPTO guide links the checklist and example to real headings and sources the drawing rules', () => {
  const { blogs } = loadAppModule('src/data/blogs.js');
  const guide = blogs.find(post => post.slug === 'uspto-patent-drawings-where-execution-breaks-down');
  for (const slug of guide.relatedSlugs) assert.ok(blogs.some(post => post.slug === slug), slug);
  const headings = guide.content.map(section => section.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, ''));
  for (const [, anchor] of guide.intro.matchAll(/\]\(#([^)]+)\)/g)) assert.ok(headings.includes(anchor), anchor);
  const blocks = guide.content.flatMap(section => section.blocks);
  assert.equal(blocks.find(block => block.type === 'list' && block.ordered).items.length, 6);
  assert.equal(blocks.filter(block => block.type === 'drawing-check').length, 1);
  for (const heading of ['Margins', 'Line Quality', 'Color', 'Utility Patents', 'Design Patents']) {
    const section = guide.content.find(section => section.heading === heading);
    assert.ok(section.blocks.some(block => block.text.includes('https://www.uspto.gov/')), heading);
  }
});

test('bracket exercise explains the part numbers in the draft and the expandable correction', () => {
  const { default: DrawingReferenceCheck } = loadAppModule('src/components/ui/BlogPost/DrawingReferenceCheck.jsx');
  const html = renderToStaticMarkup(createElement(DrawingReferenceCheck));
  const [draft, correction] = html.split('<details>');
  assert.match(draft, /Perspective view. The upright is labeled 20 and the base is labeled 10/);
  assert.match(draft, /Front view. The upright is labeled 10 and the base is labeled 10/);
  assert.match(correction, /<summary>.+<\/summary>/);
  assert.match(correction, /Front view. The upright is labeled 20 and the base is labeled 10/);
});
