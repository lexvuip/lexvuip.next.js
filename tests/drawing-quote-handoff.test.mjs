import assert from 'node:assert/strict';
import test from 'node:test';
import { drawingQuoteMessage } from '../src/lib/drawingQuoteHandoff.mjs';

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
