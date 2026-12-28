import assert from 'node:assert/strict';
import test from 'node:test';
import { loadAppModule } from './helpers/render-module.mjs';

const slug = 'hidden-costs-of-non-compliant-patent-drawings';

for (const region of ['GLOBAL', 'IN']) {
  test(`${region}: CAD article uses short paragraph blocks and shares its visible FAQs with schema`, () => {
    process.env.NEXT_PUBLIC_REGION = region;
    const { blogs } = loadAppModule('src/data/blogs.js');
    const post = blogs.find(entry => entry.slug === slug);
    assert.ok(post, 'article exists');
    assert.ok(post.title.length <= 60, 'title within 60 characters');
    assert.ok(post.excerpt.length <= 160, 'description within 160 characters');
    assert.ok(Array.isArray(post.faqs) && post.faqs.length === 4, 'four FAQs');
    for (const section of post.content) {
      assert.ok(!section.body, `${section.heading} uses paragraph blocks`);
      const paragraphs = (section.blocks || []).filter(block => block.type === 'paragraph');
      assert.ok(paragraphs.length > 0, `${section.heading} has paragraph blocks`);
    }
    const faqSection = post.content.find(section => section.heading === 'Frequently Asked Questions');
    const visibleFaqText = faqSection.blocks.map(block => block.text.replaceAll('**', '')).join(' ');
    for (const { question, answer } of post.faqs) {
      assert.ok(visibleFaqText.includes(question) && visibleFaqText.includes(answer), question);
      assert.ok(!/\[.+\]\(.+\)/.test(answer), 'FAQ answer is plain text for schema: ' + question);
    }
  });
}
