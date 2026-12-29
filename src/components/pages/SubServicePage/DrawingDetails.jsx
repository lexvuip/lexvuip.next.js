import Image from 'next/image';
import Link from 'next/link';
import Button from '../../ui/Button';
import { drawingQuoteHref } from '../../../lib/drawingQuoteHandoff.mjs';
import UtilityCadSection from './UtilityCadSection';

function DesignViews() {
	return (
		<section className="utility-cad-section" aria-labelledby="design-views">
			<div className="utility-cad-container">
				<div className="utility-cad-copy">
					<div className="luxury-label-group">
						<span className="gold-line" aria-hidden="true" />
						<span className="luxury-label">Drawing example</span>
					</div>
					<h2 className="impact-title" id="design-views">One design, <em className="italic-serif">two views</em></h2>
					<p className="utility-cad-intro">Look at the opening in the sole. The flat view shows its outline. The angled view shows how the rim curves around it. Our illustrators check that these edges line up across the set.</p>
					<Link className="utility-quote-guide" href="/blog/uspto-patent-drawings-where-execution-breaks-down">Read about common USPTO drawing errors</Link>
				</div>
				<figure className="utility-cad-plate">
					<div className="utility-cad-frames">
						<Image
							src="/assets/workShowcase/footwear-sole-patent-drawing.png"
							alt="A footwear sole seen straight on and at an angle, with the same opening and curved rim in both views."
							width={1695}
							height={1385}
							sizes="(max-width: 900px) 88vw, (max-width: 1600px) 46vw, 680px"
						/>
					</div>
					<figcaption>Footwear sole in plan view (left) and perspective view (right).</figcaption>
				</figure>
				<div className="utility-cad-details">
					<dl className="utility-cad-specs">
						<div>
							<dt>What to send</dt>
							<dd>Product photos, sketches or a CAD model, plus your attorney’s notes on the views, surfaces and line styles to show.</dd>
						</div>
						<div>
							<dt>What you get</dt>
							<dd>A set of drawing sheets for review, with the agreed views, contours and shading. Choose PDF or JPEG when you request a quote.</dd>
						</div>
					</dl>
					<Link className="utility-quote-guide" href="/service/Patent-Drawings#samples">See more drawing samples</Link>
				</div>
			</div>
		</section>
	);
}

export default function DrawingDetails({ utility, sections }) {
	return (
		<>
			{utility ? <UtilityCadSection /> : <DesignViews />}
			<section className="drawing-delivery" aria-labelledby="drawing-delivery-heading">
				<div className="drawing-delivery-inner">
					<h2 className="impact-title" id="drawing-delivery-heading">
						{utility ? 'What your utility drawing set can include' : 'Product views, lines and shading'}
					</h2>
					<div className="drawing-features">
						{sections.map(({ title, body }) => (
							<div key={title}>
								<h3>{title}</h3>
								<p>{body}</p>
							</div>
						))}
					</div>
					<Link href="/service/Patent-Drawings#pd-services" className="utility-quote-guide">Compare utility and design patent drawings</Link>
				</div>
			</section>
			<section className="utility-quote-section" aria-labelledby="drawing-process-heading">
				<div className="utility-quote-content" id={utility ? 'utility-quote-heading' : undefined}>
					<h2 className="impact-title" id="drawing-process-heading">From your brief to the final sheets</h2>
					<ol className="drawing-process">
						<li><strong>Describe the project.</strong> Start with a non-confidential summary and your deadline. We’ll agree on how to share files before you send them.</li>
						<li><strong>Confirm the quote.</strong> We review {utility ? 'the figures and reference numbers' : 'the product views and shading'}, then confirm the sheet count, price and delivery date. The price per sheet depends on complexity.</li>
						<li><strong>Review the draft.</strong> {utility ? 'Check the part labels against your written description and mark any changes.' : 'Check the contours and line styles against your instructions and mark any changes.'} Revisions within the agreed scope are included. We discuss any extra work with you first.</li>
						<li><strong>Receive the drawings.</strong> We make the agreed changes and deliver the sheets in your chosen format.</li>
					</ol>
					<p>{utility
						? <Link href="/patent-drawing-cost" className="utility-quote-guide">See typical patent drawing costs</Link>
						: <Link href="/patent-drawing-cost#estimate" className="utility-quote-guide">Estimate your design drawing costs</Link>}
					</p>
					<Button href={drawingQuoteHref} arrow>Request a {utility ? 'utility' : 'design'} drawing quote</Button>
				</div>
			</section>
		</>
	);
}
