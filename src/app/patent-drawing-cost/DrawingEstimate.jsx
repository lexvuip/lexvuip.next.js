'use client';

import { useState } from 'react';
import Button from '../../components/ui/Button';
import { drawingRates, estimateDrawingCost, formatRange } from './drawingRates.mjs';
import { trackEvent } from '../../lib/analytics';
import { quoteDraftKey } from '../../lib/drawingQuoteHandoff.mjs';
import styles from './page.module.css';

export default function DrawingEstimate() {
  const [type, setType] = useState('');
  const [sheetCount, setSheetCount] = useState('');
  const [unknownCount, setUnknownCount] = useState(false);
  const [result, setResult] = useState(null);

  function handleEstimate(event) {
    event.preventDefault();
    const rate = drawingRates.find(({ id }) => id === type);
    if (!rate) return;
    if (unknownCount) {
      setResult({ rate, count: null });
      trackEvent('drawing_estimate_shown', { estimate_kind: 'per_sheet' });
      return;
    }
    const total = estimateDrawingCost(type, Number(sheetCount));
    setResult({ rate, total, count: Number(sheetCount) });
    if (total) trackEvent('drawing_estimate_shown', { estimate_kind: 'total' });
  }

  function handleQuoteClick() {
    try {
      sessionStorage.removeItem(quoteDraftKey);
      if (result.count === null || result.total) {
        sessionStorage.setItem(quoteDraftKey, JSON.stringify({
          type: result.rate.id,
          count: result.count,
          createdAt: Date.now(),
        }));
      }
    } catch {
      // Visitors can still request a quote if browser storage is blocked.
    }
    trackEvent('drawing_estimate_quote_click');
  }

  return (
    <section id="estimate" aria-labelledby="estimate-heading" className={styles.estimator}>
      <p className={styles.kicker}>No files or email required</p>
      <h2 id="estimate-heading">Estimate your drawing cost</h2>
      <p>Choose a drawing type and tell us roughly how many sheets you expect to need.</p>

      <form onSubmit={handleEstimate}>
        <div className={styles.estimateFields}>
          <label htmlFor="estimate-type">Drawing type
            <select id="estimate-type" required value={type} onChange={(event) => { setType(event.target.value); setResult(null); }}>
              <option value="">Choose one</option>
              {drawingRates.map((rate) => <option key={rate.id} value={rate.id}>{rate.name}</option>)}
            </select>
          </label>

          <label htmlFor="estimate-sheets">Estimated number of sheets
            <input id="estimate-sheets" type="number" inputMode="numeric" min="1" step="1" required={!unknownCount}
              value={sheetCount} aria-describedby="estimate-sheet-help"
              onChange={(event) => {
                setSheetCount(event.target.value);
                setUnknownCount(false);
                setResult(null);
              }} />
          </label>
        </div>
        <p className={styles.fieldHelp} id="estimate-sheet-help">A sheet is one page and can contain more than one figure. Enter an approximate count to see a project total.</p>
        <label className={styles.unknownCount}>
          <input type="checkbox" checked={unknownCount} onChange={(event) => {
            setUnknownCount(event.target.checked);
            if (event.target.checked) setSheetCount('');
            setResult(null);
          }} />
          I’m not sure how many sheets I need. Show the per-sheet rate.
        </label>
        <Button type="submit">Show estimate</Button>
      </form>

      <div role="status" aria-live="polite" aria-atomic="true">
        {result && (
          <div className={styles.estimateResult}>
            {result.count === null ? (
              <>
                <h3>Typical rate: {formatRange(result.rate.min, result.rate.max)} per sheet</h3>
                <p>No project total yet. Enter a sheet count above for an estimate, or ask us to help work out how many sheets you need.</p>
              </>
            ) : result.total ? (
              <h3>Estimated total: {formatRange(result.total.min, result.total.max)} USD for {result.count} {result.count === 1 ? 'sheet' : 'sheets'}</h3>
            ) : (
              <p>Enter a valid whole number of sheets or contact us for help pricing a larger project.</p>
            )}
            <p>This is a budget range, not a final quote. We confirm complexity, timing, and any first-project offer separately.</p>
            <Button href="/contact?service=patent-drawings&amp;source=drawing_estimator#contact-form" onClick={handleQuoteClick} variant="secondary" arrow>Request a firm quote</Button>
          </div>
        )}
      </div>
    </section>
  );
}
