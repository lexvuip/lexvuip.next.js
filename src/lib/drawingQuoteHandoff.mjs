import { drawingRates, estimateDrawingCost, utilityComplexities } from '../app/patent-drawing-cost/drawingRates.mjs';

export const quoteDraftKey = 'lexvuip.drawing-quote';
export const quoteLeadSource = 'drawing_estimator';
export const drawingQuoteHref = '/contact?service=patent-drawings&source=drawing_direct';

export function drawingLeadSource(params, region) {
  if (region === 'IN') return '';
  if (params.get('source') === quoteLeadSource) return quoteLeadSource;
  if (params.get('service') === 'patent-drawings') return 'drawing_direct';
  return '';
}

export function drawingQuoteMessage(draft, now = Date.now()) {
  if (!draft || !Number.isFinite(draft.createdAt) || draft.createdAt > now || now - draft.createdAt > 30 * 60 * 1000) return '';
  const rate = drawingRates.find(({ id }) => id === draft.type);
  if (!rate) return '';
  if (draft.count !== null && !estimateDrawingCost(draft.type, draft.count)) return '';
  const message = `Drawing type: ${rate.name}\nEstimated sheet count: ${draft.count ?? 'Not sure yet'}`;
  const complexity = draft.type === 'utility' && utilityComplexities.find(({ id }) => id === draft.complexity);
  return complexity ? `${message}\nDrawing complexity: ${complexity.label}` : message;
}
