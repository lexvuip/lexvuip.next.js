import Image from 'next/image';
import Button from '../../ui/Button';

export default function UtilityCadSection() {
	return (
		<section className="utility-cad-section" aria-labelledby="utility-cad-heading">
			<div className="utility-cad-container">
				<div className="utility-cad-copy">
					<div className="luxury-label-group">
						<span className="gold-line" aria-hidden="true" />
						<span className="luxury-label">From Model to Drawing</span>
					</div>
					<h2 className="impact-title" id="utility-cad-heading">
						Can you turn my CAD files into <em className="italic-serif">utility patent drawings?</em>
					</h2>
					<p className="utility-cad-intro">Yes. LexVuIP converts CAD models, such as AutoCAD and SolidWorks files, into formal line drawings for U.S. utility patent applications. We can also work from sketches or photos if you don’t have CAD files.</p>
				</div>

				<figure className="utility-cad-plate">
					<div className="utility-cad-plate-header">
						<span>Illustrative example</span><span>FIG. 01</span>
					</div>
					<div className="utility-cad-frames">
						<Image
							src="/assets/workShowcase/cad-to-utility-drawing-example.svg"
							alt="A shaded mounting bracket and the same bracket redrawn as black line art, with reference numerals pointing to its base and upright."
							width={720}
							height={254}
							sizes="(max-width: 900px) 88vw, (max-width: 1600px) 46vw, 680px"
						/>
						<div className="utility-cad-frame-labels">
							<span><b>01</b> Shaded CAD model</span>
							<span><b>02</b> Patent-style line drawing</span>
						</div>
					</div>
					<figcaption>Reference numerals identify parts in the line drawing. This is not client work or a filing-ready sheet.</figcaption>
				</figure>

				<div className="utility-cad-details">
					<dl className="utility-cad-specs">
						<div>
							<dt>What to send</dt>
							<dd>The latest model or marked-up sketches, the features you need to show, any existing reference numerals, and your filing deadline.</dd>
						</div>
						<div>
							<dt>What you get</dt>
							<dd>Formal drawing sheets for your attorney to review, delivered as PDF or JPEG. We confirm the scope, sheet count, and timing before work starts.</dd>
						</div>
					</dl>
					<Button variant="secondary" arrow href="/blog/hidden-costs-of-non-compliant-patent-drawings#what-to-send-your-illustrator-for-utility-patent-drawings">
						See the CAD file checklist for your illustrator
					</Button>
				</div>
			</div>
		</section>
	);
}
