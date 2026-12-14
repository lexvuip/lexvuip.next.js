import Image from 'next/image';
import Link from 'next/link';

export default function UtilityCadSection() {
	return (
		<section className="utility-cad-section" aria-labelledby="utility-cad-heading">
			<div className="utility-cad-container">
				<h2 id="utility-cad-heading">Can you turn my CAD files into utility patent drawings?</h2>
				<p>Yes. LexVuIP converts CAD models, such as AutoCAD and SolidWorks files, into formal line drawings for U.S. utility patent applications. We can also work from sketches or photos if you don’t have CAD files.</p>
				<figure>
					<Image
						src="/assets/workShowcase/cad-to-utility-drawing-example.svg"
						alt="A shaded mounting bracket and the same bracket redrawn as black line art, with reference numerals pointing to its base and upright."
						width={720}
						height={285}
						sizes="(max-width: 800px) 88vw, 720px"
					/>
					<figcaption>Illustrative example, not client work or a filing-ready sheet. Left: a shaded model. Right: a line drawing with reference numerals added to identify parts.</figcaption>
				</figure>
				<ul>
					<li><strong>What to send:</strong> The latest model or marked-up sketches, the features you need to show, any existing reference numerals, and your filing deadline.</li>
					<li><strong>What you get:</strong> Formal drawing sheets for your attorney to review, delivered as PDF or JPEG. We confirm the scope, sheet count, and timing before work starts.</li>
				</ul>
				<Link href="/blog/hidden-costs-of-non-compliant-patent-drawings#what-to-send-your-illustrator-for-utility-patent-drawings">
					See the CAD file checklist for your illustrator
				</Link>
			</div>
		</section>
	);
}
