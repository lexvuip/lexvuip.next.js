export const drawingRates = [
  { id: 'utility', name: 'Utility patent drawings', href: '/service/ipsolutions/utility-patent-drawings', min: 20, max: 68 },
  { id: 'design', name: 'Design patent drawings', href: '/service/ipsolutions/design-patent-drawings', min: 78, max: 98 },
  { id: 'trademark', name: 'Trademark drawings', href: '/service/ipsolutions/trademark-support', min: 27, max: 45 },
];

export const utilityComplexities = [
  { id: 'simple', label: 'Simple', example: 'A flow diagram, a flowchart, or a mechanical drawing with very few parts.', sketch: 'M9 13h20v14H9z M29 20h20m-5-4 5 4-5 4 M49 13h22v14H49z' },
  { id: 'moderate', label: 'Moderate', example: 'Several components or views, but not a detailed assembly.', image: '/assets/workShowcase/exploded-cylinder-patent-drawing.png', imageAlt: 'Exploded-view utility patent drawing of a cylindrical device with threaded components' },
  { id: 'complex', label: 'Complex', example: 'A detailed assembly with many parts.', image: '/assets/workShowcase/cutaway-dual-chamber-patent-drawing.png', imageAlt: 'Cutaway patent drawing of a dual-chamber device showing its internal components' },
  { id: 'unsure', label: 'Mixed or not sure', example: 'The sheets vary, or you’d like help deciding.' },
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
