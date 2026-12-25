import assert from 'node:assert/strict';
import test from 'node:test';
import { drawingQuoteMessage, drawingLeadSource, quoteLeadSource, drawingQuoteHref } from '../src/lib/drawingQuoteHandoff.mjs';

test('drawingLeadSource maps params and region to a lead source', () => {
  const US = 'US';
  const IN = 'IN';

  const generic = new URLSearchParams();
  assert.equal(drawingLeadSource(generic, US), '');
  assert.equal(drawingLeadSource(generic, IN), '');

  const direct = new URLSearchParams({ service: 'patent-drawings' });
  assert.equal(drawingLeadSource(direct, US), 'drawing_direct');
  assert.equal(drawingLeadSource(direct, IN), '');

  const estimator = new URLSearchParams({ source: quoteLeadSource });
  assert.equal(drawingLeadSource(estimator, US), quoteLeadSource);
  assert.equal(drawingLeadSource(estimator, IN), '');

  const unrelated = new URLSearchParams({ source: 'other', service: 'something' });
  assert.equal(drawingLeadSource(unrelated, US), '');
  assert.equal(drawingLeadSource(unrelated, IN), '');
});

test('direct quote link maps to the drawing lead source for US visitors', () => {
  const params = new URL(drawingQuoteHref, 'https://www.lexvuip.com').searchParams;
  assert.equal(drawingLeadSource(params, 'US'), 'drawing_direct');
  assert.equal(drawingLeadSource(params, 'IN'), '');
});

const now = 2_000_000;
test('formats an editable quote draft with a known or unknown sheet count', () => {
  assert.equal(drawingQuoteMessage({ type: 'utility', count: 5, createdAt: now }, now),
    'Drawing type: Utility patent drawings\nEstimated sheet count: 5');
  assert.equal(drawingQuoteMessage({ type: 'design', count: null, createdAt: now }, now),
    'Drawing type: Design patent drawings\nEstimated sheet count: Not sure yet');
});

test('ignores stale, invalid, and unrecognized drafts', () => {
  for (const draft of [null, {}, { type: 'utility', count: 5, createdAt: 1 },
    { type: 'utility', count: -5, createdAt: now }, { type: 'other', count: 5, createdAt: now },
    { type: 'design', count: 2, createdAt: now + 1 }]) {
    assert.equal(drawingQuoteMessage(draft, now), '');
  }
});

test('prefills only recognized Utility complexity selections, even with no sheet count', () => {
  const draft = { type: 'utility', count: 5, createdAt: now };
  assert.match(drawingQuoteMessage({ ...draft, complexity: 'complex' }, now), /Drawing complexity: Complex$/);
  assert.match(drawingQuoteMessage({ ...draft, count: null, complexity: 'unsure' }, now), /Drawing complexity: Mixed or not sure$/);
  assert.equal(drawingQuoteMessage({ ...draft, complexity: 'unrecognized' }, now), drawingQuoteMessage(draft, now));
  assert.equal(drawingQuoteMessage({ ...draft, type: 'design', complexity: 'simple' }, now), drawingQuoteMessage({ ...draft, type: 'design' }, now));
});
