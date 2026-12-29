function FrontView({ corrected = false }) {
	const upright = corrected ? 20 : 10;
	return (
		<svg viewBox="0 0 300 210" role="img" aria-label={`Front view. The upright is labeled ${upright} and the base is labeled 10.`}>
			<g stroke="currentColor" strokeWidth="2" fill="white">
				<path d="M37 148h190v23H37zM62 148V39h140v109" />
				<circle cx="132" cy="93" r="26" />
				<path d="M202 69l33-19h12M227 159l11 10h9" fill="none" strokeWidth="1.5" />
			</g>
			<text x="252" y="57" fill={corrected ? '#146443' : '#a53927'}>{upright}</text>
			<text x="252" y="176">10</text>
		</svg>
	);
}

export default function DrawingReferenceCheck() {
	return (
		<figure className="drawing-check">
			<figcaption>Practice example · Fictional mounting bracket</figcaption>
			<div className="drawing-check-views">
				<div>
					<svg viewBox="0 0 300 210" role="img" aria-label="Perspective view. The upright is labeled 20 and the base is labeled 10.">
						<g fill="white" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
							<path d="M24 122l103-52 103 52v13l-103 52-103-52z" />
							<path d="M24 122l103 52 103-52M127 174v13" fill="none" />
							<path d="M49 121V62l76-39 11 6v59l-76 39z" />
							<path d="M49 62l11 6 76-39M60 68v59" fill="none" />
							<circle r="14" transform="matrix(1 -.5 0 1 98 78)" />
							<path d="M136 55l79-26h22M196 152l26 21h15" fill="none" strokeWidth="1.5" />
						</g>
						<text x="242" y="36">20</text>
						<text x="242" y="180">10</text>
					</svg>
					FIG. 1 · Perspective
				</div>
				<div>
					<FrontView />
					FIG. 2 · Draft
				</div>
			</div>
			<details>
				<summary>Show the correction</summary>
				<div className="drawing-check-views">
					<div>
						<FrontView corrected />
						FIG. 2 · Corrected
					</div>
					<p>Change the upper 10 in Figure 2 to <strong>20</strong>. The upright now has the same number in both views. The base keeps <strong>10</strong>.</p>
				</div>
			</details>
		</figure>
	);
}
