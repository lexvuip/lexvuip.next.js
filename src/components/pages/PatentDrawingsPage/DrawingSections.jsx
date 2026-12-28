import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '../../../lib/analytics';
import { drawingQuoteHref } from '../../../lib/drawingQuoteHandoff.mjs';
import './DrawingSections.css';

const SAMPLES = [
  {
    src: '/assets/workShowcase/exploded-cylinder-patent-drawing.png',
    width: 1499,
    height: 1506,
    alt: 'Exploded-view utility patent drawing of a cylindrical device with threaded components',
    caption: 'Exploded view showing how threaded parts fit together',
  },
  {
    src: '/assets/workShowcase/footwear-sole-patent-drawing.png',
    width: 1695,
    height: 1385,
    alt: 'Patent drawing of a footwear sole in plan and perspective views',
    caption: 'Footwear sole in plan and perspective views',
  },
  {
    src: '/assets/workShowcase/marine-craft-patent-drawing.png',
    width: 1290,
    height: 891,
    alt: 'Patent drawing of a marine craft with hull and outrigger supports',
    caption: 'Marine craft with hull form and support details',
  },
];

const QUALITY_CHECKS = [
  'Layout, margins and line weights meet applicable USPTO requirements.',
  'Utility reference numbers are complete and consistent.',
  'Design contours and shading match across every view.',
];

function SampleFigure({ sample, onEnlarge, index }) {
  return (
    <figure className="pd-us-sample">
      <button
        type="button"
        className="pd-us-enlarge"
        onClick={() => onEnlarge(index)}
        aria-haspopup="dialog"
        aria-label={`Open enlarged view: ${sample.caption}`}
      >
        <Image
          src={sample.src}
          width={sample.width}
          height={sample.height}
          alt={sample.alt}
          className="pd-us-sample-img"
        />
      </button>
      <figcaption className="pd-us-sample-cap">
        <span className="pd-us-sample-text">{sample.caption}</span>
        <button
          type="button"
          className="pd-us-sample-action"
          onClick={() => onEnlarge(index)}
          aria-haspopup="dialog"
          aria-label={`Enlarge: ${sample.caption}`}
        >
          Enlarge
        </button>
      </figcaption>
    </figure>
  );
}

function EnlargeDialog({ sample, onClose }) {
  const dialogRef = useRef(null);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (!dialog.open) dialog.showModal();
    dialog.querySelector('.pd-us-dialog-close')?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    trackEvent('drawing_sample_open', { sample: sample.alt });

    const onKeyDown = (event) => {
      if (event.key === 'Escape' && dialog.open) {
        event.preventDefault();
        onClose();
      }
      if (event.key === 'z' || event.key === 'Z') {
        setZoomed((value) => !value);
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
        <header className="pd-us-dialog-head">
          <div>
            <span className="pd-eye eyebrow">Sample work</span>
            <h3 className="pd-us-dialog-title">{sample.caption}</h3>
          </div>
          <div className="pd-us-dialog-controls">
            <button
              type="button"
              className="pd-us-dialog-zoom"
              onClick={() => setZoomed((value) => !value)}
              aria-pressed={zoomed}
            >
              {zoomed ? 'Fit to screen' : 'Toggle zoom'}
            </button>
            <button
              type="button"
              className="pd-us-dialog-close"
              onClick={onClose}
              aria-label="Close enlarged drawing"
            >
              Close
            </button>
          </div>
        </header>
        <div className="pd-us-dialog-pan">
          <div className={`pd-us-dialog-paper${zoomed ? ' pd-us-zoomed' : ''}`}>
            <Image
              src={sample.src}
              width={sample.width}
              height={sample.height}
              alt={sample.alt}
              className={`pd-us-dialog-img${zoomed ? ' pd-us-zoom' : ''}`}
            />
          </div>
        </div>
      </div>
    </dialog>
  );
}

function DrawingOverview() {
  const [enlarged, setEnlarged] = useState(null);
  const needRef = useRef(null);

  useEffect(() => {
    const grid = needRef.current;
    if (!grid) return undefined;
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rm || !('IntersectionObserver' in window)) {
      grid.classList.add('pd-need-in');
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            grid.classList.add('pd-need-in');
            io.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    io.observe(grid);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <section className="pd-sc pd-lt" id="pd-services">
        <div className="pd-c pd-need">
          <span className="pd-eye eyebrow">Patent drawings</span>
          <h2>
            What do you need to <em>show?</em>
          </h2>
          <div className="pd-need-grid" ref={needRef}>
            <Link
              className="pd-need-card"
              href="/service/ipsolutions/utility-patent-drawings"
            >
              <div className="pd-need-plate">
                <svg
                  className="pd-need-fig"
                  viewBox="0 0 320 220"
                  fill="none"
                  strokeWidth="1"
                  strokeLinejoin="round"
                  role="img"
                  aria-label="Exploded assembly with numbered parts beside a three-step process flow"
                >
                  <line
                    x1="84"
                    y1="6"
                    x2="84"
                    y2="202"
                    strokeDasharray="2 6"
                    strokeOpacity=".7"
                  />
                  <g className="pd-need-x1">
                    <g transform="translate(84,44)">
                      <path className="pd-need-d" pathLength="1" d="M0-20L44 0 0 20-44 0Z" />
                      <path
                        className="pd-need-d"
                        pathLength="1"
                        style={{ '--i': 1 }}
                        d="M-44 0v6L0 26 44 6V0M0 20v6"
                      />
                      <ellipse
                        className="pd-need-d"
                        pathLength="1"
                        style={{ '--i': 1 }}
                        rx="13"
                        ry="6.5"
                      />
                    </g>
                    <g className="pd-need-t">
                      <path d="M128 44L140 36H152" />
                      <text x="157" y="40">
                        10
                      </text>
                    </g>
                  </g>
                  <g>
                    <g transform="translate(84,108)">
                      <path
                        className="pd-need-d"
                        pathLength="1"
                        style={{ '--i': 2 }}
                        d="M0-20L44 0 0 20-44 0Z"
                      />
                      <path
                        className="pd-need-d"
                        pathLength="1"
                        style={{ '--i': 3 }}
                        d="M-44 0v6L0 26 44 6V0M0 20v6"
                      />
                      <path
                        className="pd-need-d"
                        pathLength="1"
                        style={{ '--i': 3 }}
                        d="M0-10L22 0 0 10-22 0Z"
                      />
                    </g>
                    <g className="pd-need-t">
                      <path d="M128 108L140 100H152" />
                      <text x="157" y="104">
                        12
                      </text>
                    </g>
                  </g>
                  <g className="pd-need-x3">
                    <g transform="translate(84,172)">
                      <path
                        className="pd-need-d"
                        pathLength="1"
                        style={{ '--i': 4 }}
                        d="M0-20L44 0 0 20-44 0Z"
                      />
                      <path
                        className="pd-need-d"
                        pathLength="1"
                        style={{ '--i': 5 }}
                        d="M-44 0v6L0 26 44 6V0M0 20v6"
                      />
                      <path
                        className="pd-need-d"
                        pathLength="1"
                        style={{ '--i': 5 }}
                        d="M-22-10L22 10M22-10L-22 10"
                      />
                    </g>
                    <g className="pd-need-t">
                      <path d="M128 172L140 164H152" />
                      <text x="157" y="168">
                        14
                      </text>
                    </g>
                  </g>
                  <g className="pd-need-t">
                    <path d="M84 73v11M80.5 80.5L84 84l3.5-3.5M84 137v11M80.5 144.5L84 148l3.5-3.5" />
                  </g>
                  <rect
                    className="pd-need-d"
                    pathLength="1"
                    style={{ '--i': 3 }}
                    x="200"
                    y="30"
                    width="100"
                    height="28"
                    rx="3"
                  />
                  <rect
                    className="pd-need-d"
                    pathLength="1"
                    style={{ '--i': 4 }}
                    x="200"
                    y="90"
                    width="100"
                    height="28"
                    rx="3"
                  />
                  <rect
                    className="pd-need-d"
                    pathLength="1"
                    style={{ '--i': 5 }}
                    x="200"
                    y="150"
                    width="100"
                    height="28"
                    rx="3"
                  />
                  <g className="pd-need-t">
                    <path d="M250 58V88M246.5 84.5L250 88l3.5-3.5M250 118V148M246.5 144.5L250 148l3.5-3.5" />
                    <text x="250" y="48" textAnchor="middle">
                      Input
                    </text>
                    <text x="250" y="108" textAnchor="middle">
                      Process
                    </text>
                    <text x="250" y="168" textAnchor="middle">
                      Output
                    </text>
                    <text x="84" y="216" textAnchor="middle">
                      FIG. 1
                    </text>
                    <text x="250" y="216" textAnchor="middle">
                      FIG. 2
                    </text>
                  </g>
                </svg>
              </div>
              <div className="pd-need-body">
                <h3>Utility patent drawings</h3>
                <p className="pd-need-kind">Protects how it works</p>
                <p className="pd-need-desc">
                  How parts fit together or how a process works, step by step.
                </p>
                <span className="pd-need-go">View utility drawings</span>
              </div>
            </Link>

            <Link
              className="pd-need-card"
              href="/service/ipsolutions/design-patent-drawings"
            >
              <div className="pd-need-plate">
                <svg
                  className="pd-need-fig"
                  viewBox="0 0 320 220"
                  fill="none"
                  strokeWidth="1"
                  strokeLinejoin="round"
                  role="img"
                  aria-label="A shaded bottle shown in perspective and from above, with dashed lines for the parts not claimed"
                >
                  <g className="pd-need-t">
                    <path
                      d="M78 26V8h24v18M54 172A36 8 0 0 1 126 172"
                      strokeDasharray="3 4"
                      strokeOpacity=".7"
                    />
                  </g>
                  <path
                    className="pd-need-d"
                    pathLength="1"
                    d="M76 26V52C76 76 40 84 40 118C40 146 48 164 54 172A36 8 0 0 0 126 172C132 164 140 146 140 118C140 84 104 76 104 52V26"
                  />
                  <ellipse
                    className="pd-need-d"
                    pathLength="1"
                    style={{ '--i': 1 }}
                    cx="90"
                    cy="26"
                    rx="14"
                    ry="5"
                  />
                  <path
                    className="pd-need-d pd-need-sh"
                    pathLength="1"
                    style={{ '--i': 2 }}
                    d="M48 96A42 7 0 0 0 132 96M42 118A48 8 0 0 0 138 118M45 142A45 7 0 0 0 135 142"
                  />
                  <path
                    className="pd-need-d pd-need-sh"
                    pathLength="1"
                    style={{ '--i': 3 }}
                    d="M124 106V144M130 108V142M135 112V138"
                  />
                  <circle
                    className="pd-need-d"
                    pathLength="1"
                    style={{ '--i': 3 }}
                    cx="250"
                    cy="100"
                    r="50"
                  />
                  <circle
                    className="pd-need-d"
                    pathLength="1"
                    style={{ '--i': 4 }}
                    cx="250"
                    cy="100"
                    r="14"
                  />
                  <g className="pd-need-t">
                    <text x="90" y="216" textAnchor="middle">
                      FIG. 1
                    </text>
                    <text x="250" y="216" textAnchor="middle">
                      FIG. 2
                    </text>
                  </g>
                </svg>
              </div>
              <div className="pd-need-body">
                <h3>Design patent drawings</h3>
                <p className="pd-need-kind">Protects how it looks</p>
                <p className="pd-need-desc">
                  Shape and surface details across every view of the product.
                </p>
                <span className="pd-need-go">View design drawings</span>
              </div>
            </Link>
          </div>

          <div className="pd-need-est">
            <p>Not sure which you need?</p>
            <Link
              className="pd-need-btn"
              href="/patent-drawing-cost#estimate"
              data-cta="drawing-estimate-overview"
            >
              Estimate drawing costs
            </Link>
          </div>

          <div className="pd-need-also">
            <p>We also draft</p>
            <ul>
              <li>Provisional figures</li>
              <li>Process diagrams</li>
              <li>Technical illustrations</li>
              <li>Amendments</li>
            </ul>
          </div>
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
        <div className="pd-c pd-check">
          <div className="pd-check-split">
            <div className="pd-check-intro">
              <span className="pd-eye eyebrow">Quality checks</span>
              <h2>What we check before delivery</h2>
              <p className="pd-us-final-note">
                Clients receive drawing sheets for review. Confirm PDF or JPEG format when quoting.
              </p>
              <Link className="pd-check-guide" href="/blog/hidden-costs-of-non-compliant-patent-drawings">
                How drawing errors add to filing costs
              </Link>
            </div>
            <div className="pd-check-detail">
              <ul className="pd-check-list">
                {QUALITY_CHECKS.map((check, index) => (
                  <li className="pd-check-row" key={check}>
                    <span className="pd-check-no" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p className="pd-check-text">{check}</p>
                    <svg
                      className="pd-check-mark"
                      viewBox="0 0 40 40"
                      fill="none"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <circle
                        cx="20"
                        cy="20"
                        r="15"
                        strokeDasharray="2 4"
                        strokeOpacity=".55"
                      />
                      <path d="M13 20.5l5 5 9.5-11" strokeWidth="1.6" />
                    </svg>
                  </li>
                ))}
              </ul>
              <div className="pd-us-strip">
                <span>
                  <strong>25+</strong> years of founder experience
                </span>
                <span>
                  <strong>1–3</strong> business days for typical projects of up to 15 drawings
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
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

export { DrawingOverview, DrawingClosing };