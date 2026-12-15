import assert from 'node:assert/strict';
import test from 'node:test';
import { estimateDrawingCost, formatRange } from '../src/app/patent-drawing-cost/drawingRates.mjs';

test('estimates stay within the public rates for each drawing type', () => {
  assert.deepEqual(estimateDrawingCost('utility', 5), { min: 100, max: 340 });
  assert.deepEqual(estimateDrawingCost('design', 3), { min: 234, max: 294 });
  assert.deepEqual(estimateDrawingCost('trademark', 1), { min: 27, max: 45 });
  assert.equal(formatRange(1000, 3400), '$1,000–$3,400');
});

test('rejects invalid sheet counts and unknown drawing types', () => {
  for (const count of [0, -1, 1.5, NaN, Infinity, Number.MAX_SAFE_INTEGER]) {
    assert.equal(estimateDrawingCost('utility', count), null);
  }
  assert.equal(estimateDrawingCost('unknown', 3), null);
});
