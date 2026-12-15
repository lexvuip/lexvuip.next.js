import Link from 'next/link';
import { notFound } from 'next/navigation';
import Button from '../../components/ui/Button';
import Footer from '../../components/layout/Footer';
import styles from './page.module.css';

export const metadata = {
  title: 'How Much Do Patent Drawings Cost? | LexVuIP',
  description: 'See typical U.S. utility, design, and trademark drawing prices per sheet, what revisions include, and how to get a custom quote.',
  alternates: { canonical: '/patent-drawing-cost' },
};

const rates = [
  { name: 'Utility patent drawings', href: '/service/ipsolutions/utility-patent-drawings', price: '$20–$68 per sheet' },
  { name: 'Design patent drawings', href: '/service/ipsolutions/design-patent-drawings', price: '$78–$98 per sheet' },
  { name: 'Trademark drawings', href: '/service/ipsolutions/trademark-support', price: '$27–$45 per sheet' },
  { name: 'Hourly work', price: '$36 per hour' },
];

export default function PatentDrawingCostPage() {
  if (process.env.NEXT_PUBLIC_REGION === 'IN') notFound();

  return (
    <>
      <main className={styles.page}>
        <div className={styles.container}>
          <header className={styles.header}>
            <p className={styles.kicker}>U.S. drawing services · Pricing guide</p>
            <h1>How much do patent drawings cost?</h1>
            <p>Utility patent drawings typically cost <strong>$20–$68 per sheet</strong> and design patent drawings <strong>$78–$98 per sheet</strong>. We review your materials and confirm a custom quote before work begins.</p>
          </header>

          <section aria-labelledby="typical-rates">
            <h2 id="typical-rates">Typical drawing rates</h2>
            <p>All amounts are in U.S. dollars. The final quote depends on the type, number of sheets, and complexity of the drawings.</p>
            <dl className={styles.rates}>
              {rates.map(({ name, href, price }) => (
                <div key={name}>
                  <dt>{href ? <Link href={href}>{name}</Link> : name}</dt>
                  <dd>{price}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="per-sheet">
            <h2 id="per-sheet">Do you charge per sheet or per figure?</h2>
            <p>We charge by the sheet. If five figures fit on one sheet, they don’t incur five separate fees. At a hypothetical $25 per figure, five figures would cost $125. At LexVuIP, a utility sheet like this might cost $20–$55, depending on complexity. This example isn’t a fixed quote or a cap on the general utility range. A figure copied from another with only minor changes isn’t counted as a new sheet.</p>
          </section>

          <section aria-labelledby="turnaround">
            <h2 id="turnaround">How quickly can you prepare the drawings?</h2>
            <p>A typical project of up to 15 drawings takes 1–3 business days, with no rush surcharge for that turnaround. We’ll confirm timing when we review your project.</p>
          </section>

          <section aria-labelledby="revisions">
            <h2 id="revisions">Are revisions included?</h2>
            <p>Yes, revisions within the agreed scope are included. If a change significantly expands the work, we’ll discuss the added scope and cost before proceeding.</p>
          </section>

          <section className={styles.quote} aria-labelledby="exact-quote">
            <h2 id="exact-quote">How do I get an exact quote?</h2>
            <p>Share your drawings or source material so we can review the project. If you’d rather start without files, tell us the drawing type, estimated sheet count, and filing deadline. We’ll let you know what else we need to confirm a quote.</p>
            <p><strong>New to LexVuIP?</strong> A typical first project of up to 15 drawings is complimentary. Contact us to confirm that your project qualifies.</p>
            <Button href="/contact?service=patent-drawings" arrow>Request a quote</Button>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
