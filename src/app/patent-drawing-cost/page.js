import Link from 'next/link';
import { notFound } from 'next/navigation';
import Button from '../../components/ui/Button';
import Footer from '../../components/layout/Footer';
import styles from './page.module.css';
import { faqSchema } from '../../lib/faqSchema';
import DrawingEstimate from './DrawingEstimate';
import { drawingRates, formatRange } from './drawingRates.mjs';
import { regionalAlternates } from '../../lib/seoAlternates';

export const metadata = {
  title: 'How Much Do Patent Drawings Cost? | LexVuIP',
  description: 'See typical U.S. utility, design, and trademark drawing prices per sheet, what revisions include, and how to get a custom quote.',
  alternates: regionalAlternates('/patent-drawing-cost', { india: false }),
};

const pricingFaqs = [
  {
    id: 'per-sheet',
    question: 'Do you charge per sheet or per figure?',
    answer: 'We charge by the sheet. If five figures fit on one sheet, they don’t incur five separate fees. At a hypothetical $25 per figure, five figures would cost $125. At LexVuIP, a utility sheet like this might cost $20–$55, depending on complexity. This example isn’t a fixed quote or a cap on the general utility range. A figure copied from another with only minor changes isn’t counted as a new sheet.',
  },
  {
    id: 'turnaround',
    question: 'How quickly can you prepare the drawings?',
    answer: 'A typical project of up to 15 drawings takes 1–3 business days, with no rush surcharge for that turnaround. We’ll confirm timing when we review your project.',
  },
  {
    id: 'revisions',
    question: 'Are revisions included?',
    answer: 'Yes, revisions within the agreed scope are included. If a change significantly expands the work, we’ll discuss the added scope and cost before proceeding.',
  },
  {
    id: 'exact-quote',
    question: 'How do I get an exact quote?',
    answer: 'Share your drawings or source material so we can review the project. If you’d rather start without files, tell us the drawing type, estimated sheet count, and filing deadline. We’ll let you know what else we need to confirm a quote.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Patent drawing services',
      serviceType: 'Utility, design and trademark drawings',
      provider: { '@id': 'https://www.lexvuip.com/#localbusiness' },
      areaServed: { '@type': 'Country', name: 'United States' },
      url: 'https://www.lexvuip.com/patent-drawing-cost',
      description: metadata.description,
    },
    faqSchema(pricingFaqs),
  ],
};

export default function PatentDrawingCostPage() {
  if (process.env.NEXT_PUBLIC_REGION === 'IN') notFound();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className={styles.page}>
        <div className={styles.container}>
          <header className={styles.header}>
            <p className={styles.kicker}>U.S. drawing services · Pricing guide</p>
            <h1>How much do patent drawings cost?</h1>
            <p>Utility patent drawings typically cost <strong>$20–$68 per sheet</strong> and design patent drawings <strong>$78–$98 per sheet</strong>. We review your materials and confirm a custom quote before work begins.</p>
            <p><a className={styles.estimateJump} href="#estimate">Get an instant budget estimate</a></p>
          </header>

          <section aria-labelledby="typical-rates">
            <h2 id="typical-rates">Typical drawing rates</h2>
            <p>All amounts are in U.S. dollars. The final quote depends on the type, number of sheets, and complexity of the drawings.</p>
            <dl className={styles.rates}>
              {drawingRates.map(({ id, name, href, min, max }) => (
                <div key={id}>
                  <dt><Link href={href}>{name}</Link></dt>
                  <dd>{formatRange(min, max)} per sheet</dd>
                </div>
              ))}
              <div><dt>Hourly work</dt><dd>$36 per hour</dd></div>
            </dl>
          </section>

          <DrawingEstimate />

          {pricingFaqs.map(({ id, question, answer }) => (
            <section key={id} className={id === 'exact-quote' ? styles.quote : undefined} aria-labelledby={id}>
              <h2 id={id}>{question}</h2>
              <p>{answer}</p>
              {id === 'exact-quote' && (
                <>
                  <p><strong>New to LexVuIP?</strong> A typical first project of up to 15 drawings is complimentary. Contact us to confirm that your project qualifies.</p>
                  <Button href="/contact?service=patent-drawings" arrow>Request a quote</Button>
                </>
              )}
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
