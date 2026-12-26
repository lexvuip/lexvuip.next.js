export const ipFaqs = [
	{
		question: 'What type of patent drawings do you provide?',
		answer:
			'We provide Utility, Design, Provisional, and Trademark patent drawings, fully compliant with USPTO and WIPO guidelines. From simple flowcharts to complex mechanical illustrations — we’ve got it covered.',
	},
	{
		question: 'How do I start a project with LexVuIP?',
		answer:
			'Simply share your idea in any format — sketch, CAD file, PDF, or even a photo. We’ll review and provide a timeline and quote. Once approved, we start illustrating.',
	},
	{
		question: 'How long does it take to complete a drawing?',
		answer:
			'A typical U.S. patent drawing project of up to 15 drawings takes 1–3 business days, with no rush surcharge for that turnaround. We confirm the timeline when we review your project.',
	},
	{
		question: 'What file formats do you accept and deliver?',
		answer:
			'We accept sketches, hand-drawn scans, CAD, PPT, or even rough diagrams. Final files are delivered in PDF or JPEG, formats ready for direct patent office submission.',
	},
	{
		question: 'Do you sign NDAs or keep client data confidential?',
		answer:
			'Absolutely. Confidentiality is our top priority. We’re happy to sign NDAs and ensure your innovation remains secure throughout the process.',
	},
	{
		question: 'How do you price your services?',
		answer:
			"Our pricing depends on the type and complexity of the drawings. We offer transparent and competitive rates, with no hidden costs. You’ll always know what you're paying for.",
	},
];

export const paralegalFaqs = [
	{
		question: 'What type of paralegal support do you provide?',
		answer: 'We help with document management, trial preparation, deposition coordination, compliance support, and custom workflows.',
	},
	{
		question: 'How do I start working with you?',
		answer:
			'Just send over the task or case details, documents, deadlines, or a quick note. We will review everything, confirm the next steps, and get started right away. There`s no onboarding hassle or lengthy setup.',
	},
	{
		question: 'How quickly can you turn things around?',
		answer:
			'Most tasks are completed within 24 to 48 hours. For last-minute trial prep, we can move on the same day. The goal is to ensure you don`t wait and nothing falls through the cracks.',
	},
	{
		question: 'What case types do you support?',
		answer:
			'We assist with civil litigation, eviction cases, intellectual property matters, and more. Our role is to lighten your load, whether that means organizing discovery, preparing exhibits, or organizing witness information.',
	},
	{
		question: 'How do you handle confidentiality and compliance?',
		answer:
			'Your cases remain protected. We work under strict confidentiality rules, follow court guidelines closely, and are happy to sign NDAs. Every detail is treated as if it were our own case.',
	},
	{
		question: 'How do you price your services?',
		answer:
			'We offer clear hourly or project-based rates, depending on your needs. There are no long contracts or hidden fees. You get straightforward pricing, with the flexibility to adjust support as needed.',
	},
];

export const indiaFaqs = [
	{
		question: 'Do you handle patent filing and prosecution, or only patent drawings, in India?',
		answer:
			'Our India practice offers full-service patent filing and prosecution before the Indian Patent Office, in addition to our core patent drawing services — so your application, drawings, and prosecution strategy are handled under one roof.',
	},
	{
		question: 'Can you help with international filings if I only need protection in India, or vice versa?',
		answer:
			'Yes. We support cross-border IP protection including PCT national phase entry into India and outbound filing strategy for Indian innovators seeking protection abroad.',
	},
	{
		question: 'Do you work with startups and individual inventors, or only law firms?',
		answer:
			'Both. Alongside our attorney and law-firm clients, LexVuIP India works directly with startups, individual inventors, and educational institutions on patents, designs, trademarks, and copyrights.',
	},
	{
		question: 'What is the difference between LexVuIP.com and LexVuIP.in?',
		answer:
			'LexVuIP.com serves attorneys globally with patent drawings and paralegal support. LexVuIP.in is our India branch, offering full-service patent filing, prosecution, trademark and copyright registration, IP litigation, and business advisory directly for Indian startups, inventors, and institutions, alongside our continued drawing and paralegal support.',
	},
];

const region = process.env.NEXT_PUBLIC_REGION || 'GLOBAL';

export const defaultFaqs = region === 'IN' ? indiaFaqs : ipFaqs;

export const patentDrawingFaqs =
	region === 'IN'
		? [
				{
					question: 'Do your drawings meet current USPTO formal requirements?',
					answer:
						'Yes. All utility and design patent drawings are prepared to meet 37 C.F.R. § 1.84 and current USPTO drawing standards, reducing the risk of drawing-related office actions.',
				},
				{
					question: 'Can you work directly from a CAD file or 3D model?',
					answer:
						'Yes. We accept CAD files, STEP/STL models, sketches, photos, and prototypes as source material.',
				},
				{
					question: 'What if the examiner objects to a drawing after filing?',
					answer:
						'We provide corrected and amended drawing sheets to respond to drawing objections quickly, so your prosecution timeline stays on track.',
				},
				{
					question: 'Do you sign NDAs?',
					answer:
						'Yes. Confidentiality is standard practice. We’re happy to execute an NDA before reviewing any invention material.',
				},
				{
					question: 'How do you price drawing projects?',
					answer:
						'We quote by drawing sheet, not by individual figure. The price depends on the drawing type, sheet count, and complexity. We confirm your custom quote before work begins.',
				},
				{
					question: 'Can you support recurring patent drawing projects?',
					answer:
						'Yes. We prepare drawings for one-off matters and for law firms with recurring patent drawing needs.',
				},
		  ]
		: [
				{
					question: 'What do your patent illustration services include?',
					answer:
						'We prepare utility drawings that show how an invention works and design drawings that show how a product looks. We also draw process diagrams, prepare provisional figures and revise existing drawing sheets.',
				},
				{
					question: 'How do you price your patent drawing services?',
					answer:
						'We price by sheet, not per figure, and multiple figures can fit on one sheet. The price depends on the drawing type and complexity, and we confirm a custom quote before work begins.',
				},
				{
					question: 'How long does a typical drawing project take?',
					answer:
						'A typical project of up to 15 drawings takes 1–3 business days. We confirm the exact timing when we review your project.',
				},
				{
					question: 'Can you work from sketches or photos without CAD files?',
					answer:
						'Yes. We can prepare patent drawings starting from hand sketches or photos, even without CAD files.',
				},
				{
					question: 'How do I get started with a drawing project?',
					answer:
						'Start by sending a non-confidential brief describing your invention, and we will confirm the file transfer method you prefer before you share any files.',
				},
				{
					question: 'Are revisions included in the price?',
					answer:
						'Revisions within the agreed scope are included. If extra work goes beyond that scope, we will agree on it separately before proceeding.',
				},
		  ];

export const utilityDrawingFaqs = [
	{
		question: 'Can you start from a sketch without a CAD model?',
		answer: 'Yes. A marked-up sketch or a set of photos can work. If one part hides another, include a second angle or a sketch showing what sits behind it.',
	},
	{
		question: 'Can you use the reference numbers from our draft?',
		answer: 'Yes. Share your current part list and any figures you already have. We use the same number for each part wherever it appears and flag any conflicting labels for review.',
	},
	{
		question: 'How should I specify a section view?',
		answer: 'Mark the cut line and viewing direction on a copy of the figure. Tell us which internal feature you want the section to show, such as the contact between two parts.',
	},
	{
		question: 'Can several figures go on one drawing sheet?',
		answer: 'Yes, when the figures and their labels remain legible. We estimate the sheet count after reviewing the views and the amount of detail in each one.',
	},
];

export const designDrawingFaqs = [
	{
		question: 'Does every design need seven views?',
		answer: 'No. The views depend on the appearance of the design. A product with different details on each side may need both side views. Your attorney confirms which views to include and how to describe any omitted views.',
	},
	{
		question: 'Can you prepare drawings from product photos?',
		answer: 'Yes. Use the same version of the product in every photo. Include straight-on views and an angled photo so we can see how the surfaces meet.',
	},
	{
		question: 'How do I show which details belong in broken lines?',
		answer: 'Mark one view to identify the features your attorney wants shown in broken lines. Include another angle if the boundary continues around a corner or onto a different surface.',
	},
	{
		question: 'What should I check when I review the draft?',
		answer: 'Follow a distinctive feature, such as a seam or a recess, around the product. Check its position, line style and shading in each view where it appears. Mark any changes by figure number.',
	},
];
