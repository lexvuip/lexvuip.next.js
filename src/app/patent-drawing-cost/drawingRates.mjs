export const drawingRates = [
  { id: 'utility', name: 'Utility patent drawings', href: '/service/ipsolutions/utility-patent-drawings', min: 20, max: 68 },
  { id: 'design', name: 'Design patent drawings', href: '/service/ipsolutions/design-patent-drawings', min: 78, max: 98 },
  { id: 'trademark', name: 'Trademark drawings', href: '/service/ipsolutions/trademark-support', min: 27, max: 45 },
];

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export function formatRange(min, max) {
  return `${usd.format(min)}–${usd.format(max)}`;
}

export function estimateDrawingCost(type, count) {
  const rate = drawingRates.find(({ id }) => id === type);
  if (!rate || !Number.isSafeInteger(count) || count < 1 || !Number.isSafeInteger(count * rate.max)) return null;
  return { min: count * rate.min, max: count * rate.max };
}
