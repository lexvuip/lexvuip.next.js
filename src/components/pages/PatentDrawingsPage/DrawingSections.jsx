import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '../../../lib/analytics';
import { patentDrawingFaqs } from '../../../data/faqs';
import { drawingQuoteHref } from '../../../lib/drawingQuoteHandoff.mjs';
import './DrawingSections.css';

const SAMPLES = [
  {
    src: '/assets/workShowcase/7.png',
    width: 1499,
    height: 1506,
    alt: 'Exploded view patent drawing of threaded parts',
    caption: 'Exploded view showing how threaded parts fit together',
  },
  {
    src: '/assets/workShowcase/1.png',
    width: 1695,
    height: 1385,
    alt: 'Patent drawing of a footwear sole in side and plan views',
    caption: 'Footwear sole drawn in side view and top angle',
  },
  {
    src: '/assets/workShowcase/4.png',
    width: 1290,
    height: 891,
    alt: 'Patent drawing of a marine craft with hull and supports',
    caption: 'Marine craft with hull form and support details',
  },
];

function SampleFigure({ sample, onEnlarge, index }) {
  return (
    <figure className="pd-us-sample">
      <button
        type="button"
        className="pd-us-enlarge"
        onClick={() => onEnlarge(index)}
        aria-haspopup="dialog"
        aria-label={`Enlarge: ${sample.caption}`}
      >
        <Image
          src={sample.src}
          width={sample.width}
          height={sample.height}
          alt={sample.alt}
          className="pd-us-sample-img"
        />
        <span>Enlarge</span>
      </button>
      <figcaption className="pd-us-sample-cap">{sample.caption}</figcaption>
    </figure>
  );
}

function EnlargeDialog({ sample, onClose }) {
  const dialogRef = useRef(null);
  const zoomRef = useRef(false);

  const toggleZoom = () => {
    zoomRef.current = !zoomRef.current;
    dialogRef.current?.querySelector('.pd-us-dialog-img')?.classList.toggle('pd-us-zoom', zoomRef.current);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (!dialog.open) dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    trackEvent('drawing_sample_open', { sample: sample.alt });

    const onKeyDown = (event) => {
      if (event.key === 'Escape' && dialog.open) {
        event.preventDefault();
        onClose();
      }
      if (event.key === 'z' || event.key === 'Z') {
        zoomRef.current = !zoomRef.current;
        dialog.querySelector('.pd-us-dialog-img')?.classList.toggle('pd-us-zoom', zoomRef.current);
      }
    };

    dialog.addEventListener('keydown', onKeyDown);
    return () => {
      dialog.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, sample.alt]);

  return (
    <dialog
      ref={dialogRef}
      className="pd-us-dialog"
      aria-label={`${sample.alt} enlarged`}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className="pd-us-dialog-card">
        <div className="pd-us-dialog-controls">
          <button
            type="button"
            className="pd-us-dialog-close"
            onClick={onClose}
            aria-label="Close enlarged drawing"
          >
            Close
          </button>
          <button type="button" className="pd-us-dialog-zoom" onClick={toggleZoom}>
            Toggle zoom
          </button>
        </div>
        <div className="pd-us-dialog-pan">
          <Image
            src={sample.src}
            width={sample.width}
            height={sample.height}
            alt={sample.alt}
            className="pd-us-dialog-img"
          />
        </div>
      </div>
    </dialog>
  );
}

function DrawingOverview() {
  const [enlarged, setEnlarged] = useState(null);

  return (
    <>
      <section className="pd-sc pd-lt" id="pd-services">
        <div className="pd-c">
          <span className="pd-eye eyebrow">Patent drawings</span>
          <h2>
            What do you need to <em>show?</em>
          </h2>
          <div className="pd-us-options">
            <article className="pd-us-option">
              <span className="pd-us-num">01</span>
              <h3>Utility patent drawings</h3>
              <p className="pd-t">
                How parts fit together or how a process works, step by step.
              </p>
              <Link href="/service/ipsolutions/utility-patent-drawings">View utility drawings</Link>
            </article>
            <article className="pd-us-option">
              <span className="pd-us-num">02</span>
              <h3>Design patent drawings</h3>
              <p className="pd-t">
                Shape and surface details across every view of the product.
              </p>
              <Link href="/service/ipsolutions/design-patent-drawings">View design drawings</Link>
            </article>
          </div>
          <p className="pd-us-early-link">
            Not sure which you need?{' '}
            <Link className="pd-lk" href="/patent-drawing-cost#estimate" data-cta="drawing-estimate-overview">
              Estimate drawing costs
            </Link>
          </p>
          <p className="pd-us-other">
            We also draft provisional figures, process diagrams, technical illustrations and amendments.
          </p>
        </div>
      </section>

      <section className="pd-sc pd-dk" id="samples">
        <div className="pd-c">
          <span className="pd-eye eyebrow">Sample work</span>
          <h2>Sample drawings</h2>
          <div className="pd-us-gallery">
            {SAMPLES.map((sample, index) => (
              <SampleFigure
                key={sample.src}
                sample={sample}
                index={index}
                onEnlarge={(i) => setEnlarged(i)}
              />
            ))}
          </div>
          {enlarged !== null && (
            <EnlargeDialog
              sample={SAMPLES[enlarged]}
              onClose={() => setEnlarged(null)}
            />
          )}
        </div>
      </section>

      <section className="pd-sc pd-lt">
        <div className="pd-c">
          <span className="pd-eye eyebrow">Quality checks</span>
          <h2>What we check before delivery</h2>
          <p className="pd-t">
            Layout, margins and line weights meet applicable USPTO requirements.
          </p>
          <p className="pd-t">Utility reference numbers are complete and consistent.</p>
          <p className="pd-t">Design contours and shading match across every view.</p>
          <p className="pd-us-final-note">
            Clients receive drawing sheets for review. Confirm PDF or JPEG format when quoting.
          </p>
          <div className="pd-us-strip">
            <span>25+ years of founder experience</span>
            <span>1–3 business days for typical projects of up to 15 drawings</span>
          </div>
        </div>
      </section>
    </>
  );
}

function DrawingFaqs() {
  return (
    <section className="pd-sc pd-lt" aria-labelledby="pd-us-faqs-title">
      <div className="pd-c">
        <span className="pd-eye eyebrow">Questions answered</span>
        <h2 id="pd-us-faqs-title">Patent drawing FAQs</h2>
        <div className="pd-us-faqs">
          {patentDrawingFaqs.map((faq, index) => (
            <details className="pd-us-faq" key={index}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function DrawingClosing() {
  return (
    <section className="pd-sc pd-dk pd-fin" aria-labelledby="pd-us-close-title">
      <div className="pd-c">
        <span className="pd-eye eyebrow">Get started</span>
        <h2 id="pd-us-close-title">Ready to request a quote?</h2>
        <p className="pd-t">
          Send your invention material and we will reply with a quote within one business day.
        </p>
        <div className="pd-cta">
          <Link className="pd-btn p" href={drawingQuoteHref} data-cta="drawing-quote-final">
            Request a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}

export { DrawingOverview, DrawingFaqs, DrawingClosing };