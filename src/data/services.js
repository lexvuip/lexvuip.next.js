const serviceImageAlts = {
	utilityPatentDrawing: 'Sketched layout and notes for a utility patent drawing on a drafting desk with pens and binder clips',
	designPatentDrawing: 'Designer sketching technical product drawings at a desk with a pencil and drafting tools',
	colorDesignSoftware: 'Computer monitor showing design software with color wheels and gradient sliders',
	clientMeeting: 'Legal professional taking notes on a tablet during a client meeting in an office',
	emptyCourtroom: 'Empty wood-panelled courtroom with a red curtain and wooden benches',
	officeColleagues: 'Two colleagues reviewing work together on a laptop in an office',
	blankNotebook: 'Blank spiral notebook beside a leather pen case and two pens on a dark wooden desk',
	attorneyPortrait: 'Attorney in a navy suit buttoning his jacket on an office staircase',
};

const globalIpServices = [
	{
		slug: 'utility-patent-drawings',
		image: '/assets/stockimages/utility-patent-drawing-sketches-1920.webp',
		imageAlt: serviceImageAlts.utilityPatentDrawing,
		title: 'Utility Patent Drawings',
		seoHeading: 'Utility Patent Drawing Services',
		metaDescription: 'Utility patent drawing services for U.S. law firms. Turn CAD files, photos or sketches into numbered figures your team can review. Request a quote.',
		description: 'Technical illustrations for utility patent applications, prepared from CAD files, sketches, or photos',
		content: {
			valueProp: 'We check drawings against applicable USPTO requirements before delivery.',
			primaryKeywords: ['Utility patent drawing services', 'USPTO compliant patent illustrations', 'formal patent drawings', 'technical patent drafting', 'PCT patent drawings'],
			intro: 'We turn sketches, photos and CAD files into numbered figures that show how an invention works, from the parts of an assembly to the steps in a process.',
			drawingSections: [
				{
					title: 'Assembly and section views',
					body: 'An exploded view shows how parts fit together. A section view cuts through the assembly to show details inside, such as a spring seated in a housing.'
				},
				{
					title: 'Flowcharts and diagrams',
					body: 'For a process, we can turn your outline into a flowchart. Mark each decision point and show where the steps branch or repeat.'
				},
				{
					title: 'Reference numbers',
					body: 'We check labels across the set. If the housing is part 12 in the assembly view, it stays 12 in the section view. We also check line weights and page layout against USPTO requirements.'
				}
			]
		}
	},
	{
		slug: 'design-patent-drawings',
		image: '/assets/stockimages/design-patent-drawing-sketches-1920.webp',
		imageAlt: serviceImageAlts.designPatentDrawing,
		title: 'Design Patent Drawings',
		metaDescription: 'Design patent drawing services for U.S. law firms. Get consistent product views with clear contours and surface shading. Request a quote.',
		description: 'Accurate, visually compelling design patent illustrations that highlight unique visual qualities and distinct features',
		content: {
			valueProp: 'Visual precision where the "drawing is the claim." Highlighting unique ornamental features with strategic shading and contouring.',
			primaryKeywords: ['Design patent drawings', 'ornamental design illustrations', 'surface shading for patents', '3D to 2D patent conversion', 'design patent drafting services'],
			intro: 'Our design patent drawing services include product views, surface shading and a check that contours line up across the full set.',
			drawingSections: [
				{
					title: 'Product views',
					body: 'A perspective view shows the overall shape. Front, rear, side, top and bottom views can show details hidden from that angle. We agree on the view list with your team.'
				},
				{
					title: 'Solid and broken lines',
					body: 'Your attorney identifies the features to claim. We follow those instructions across the set, using broken lines where needed to show surrounding features or boundaries.'
				},
				{
					title: 'Surface shading',
					body: 'Shading helps distinguish a rounded edge from a flat face. We check that the same curve appears in the right place as the product turns from one view to the next.'
				}
			]
		}
	},
	{
		slug: 'trademark-support',
		image: '/assets/stockimages/color-wheel-design-software-1920.webp',
		imageAlt: serviceImageAlts.colorDesignSoftware,
		title: 'Trademark Support',
		seoHeading: 'Trademark Support Services',
		description: 'Comprehensive search, filing, and drawing services that capture the essence of your brand identity while meeting legal requirements',
		content: {
			guide: { slug: 'trademark-strategy-for-attorneys', label: 'How attorneys plan a trademark strategy' },
			valueProp: 'Brand protection and administrative efficiency. Capturing brand identity while meeting rigorous legal requirements.',
			primaryKeywords: ['Trademark support services for law firms', 'trademark drawing services', 'USPTO trademark specimens', 'trademark search and clearance', 'trademark portfolio management'],
			pillars: [
				'Risk Mitigation: Comprehensive clearance and due diligence support to prevent infringement issues.',
				'Administrative Relief: Functioning as a seamless extension of the firm to handle time-consuming filing and monitoring tasks.',
				'Global Reach: Experience with WIPO and Madrid Protocol for international brand protection.'
			]
		}
	}
];

const globalParalegalServices = [
	{
		slug: 'document-management',
		image: '/assets/stockimages/client-meeting-tablet-notes-1920.webp',
		imageAlt: serviceImageAlts.clientMeeting,
		title: 'Contact & Document Management',
		seoHeading: 'Legal Document Management Services',
		description: 'Organized and secure management of client and witness information for rapid access during case prep.',
		content: {
			guide: { slug: 'trademark-strategy-for-attorneys', label: 'Read about recordkeeping in trademark enforcement' },
			valueProp: 'Managing high volumes of discovery and maintaining secure witness/expert databases.',
			primaryKeywords: ['Legal document management', 'contact management for lawyers', 'e-discovery support', 'secure legal file storage'],
			pillars: [
				'E-Discovery Support: High-volume document organization and management.',
				'Secure Data: Maintenance of witness and expert databases with maximum security.',
				'Rapid Access: Streamlined information retrieval for critical case moments.'
			]
		}
	},
	{
		slug: 'trial-prep-deposition',
		image: '/assets/stockimages/empty-courtroom-1920.webp',
		imageAlt: serviceImageAlts.emptyCourtroom,
		title: 'Trial Preparation & Deposition Coordination',
		description: 'Comprehensive support for trial binders, exhibits, and witness lists to ensure you walk into court fully prepared.',
		content: {
			guide: { slug: 'trademark-strategy-for-attorneys', label: 'Read about trademark monitoring and enforcement' },
			valueProp: 'Courtroom readiness through trial binders, exhibit management, and detailed deposition summaries.',
			primaryKeywords: ['Trial preparation paralegal', 'deposition coordination', 'litigation support services', 'trial exhibit management'],
			pillars: [
				'Courtroom Readiness: Meticulous preparation of trial binders and exhibits.',
				'Deposition Summaries: Detailed indexing for rapid reference.',
				'Logistical Support: Seamless coordination of witness travel and logistics.'
			]
		}
	},
	{
		slug: 'compliance-support',
		image: '/assets/stockimages/colleagues-reviewing-laptop-1920.webp',
		imageAlt: serviceImageAlts.officeColleagues,
		title: 'Compliance Support',
		seoHeading: 'Legal Regulatory Compliance Support',
		description: 'Continuous monitoring of court procedures and filing standards to protect your clients and keep cases moving.',
		content: {
			valueProp: 'Continuous monitoring of court standards and filing regulations to protect clients and ensure cases move smoothly.',
			primaryKeywords: ['Legal regulatory compliance', 'law firm audit support', 'court procedure monitoring'],
			pillars: [
				'Proactive Monitoring: Staying ahead of changing court rules and regulations.',
				'Risk Protection: Ensuring every filing meets the highest standards of compliance.',
				'Process Flow: Removing bottlenecks to keep cases moving efficiently.'
			]
		}
	}
];

const globalCustomServices = [
	{
		slug: 'tailored-support',
		image: '/assets/stockimages/design-patent-drawing-sketches-1920.webp',
		imageAlt: serviceImageAlts.designPatentDrawing,
		title: 'Tailored Support',
		seoHeading: 'Bespoke Legal Support Services',
		description: 'Custom solutions for unique IP and paralegal needs, adapting to your firm\'s specific workflow and reporting style.',
		content: {
			valueProp: 'Scalable support that adapts to workload fluctuations without permanent overhead.',
			primaryKeywords: ['Bespoke legal support', 'outsourced legal services', 'on-demand paralegal', 'flexible legal staffing'],
			pillars: [
				'Seamless Integration: Adapting to your firm\'s specific workflow and style.',
				'Scalability on Demand: Easily ramp up or down based on current project needs.',
				'Niche Expertise: Specialized support for unique or complex legal requirements.'
			]
		}
	},
	{
		slug: 'workflow-automation',
		image: '/assets/stockimages/utility-patent-drawing-sketches-1920.webp',
		imageAlt: serviceImageAlts.utilityPatentDrawing,
		title: 'Workflow Automation',
		seoHeading: 'Legal Workflow Automation Services',
		description: 'Efficiency-driven automation for legal processes, helping your team stay ahead of schedules and filings.',
		content: {
			valueProp: 'Reducing non-billable burdens by transforming manual tasks into efficient, automated processes.',
			primaryKeywords: ['Legal workflow automation', 'law firm process optimization', 'automated client intake', 'legal document automation'],
			pillars: [
				'Efficiency ROI: Drastically reducing hours spent on non-billable tasks.',
				'Process Optimization: Auditing and improving existing legal workflows.',
				'Tool Implementation: Leveraging Clio, Zapier, and other legal-tech leaders.'
			]
		}
	},
	{
		slug: 'special-consulting',
		image: '/assets/stockimages/blank-notebook-pen-case-1920.webp',
		imageAlt: serviceImageAlts.blankNotebook,
		title: 'Special Consulting',
		seoHeading: 'Law Firm Management Consulting',
		description: 'Expert consulting for complex legal projects that require specialized technical or procedural knowledge.',
		content: {
			valueProp: 'Strategic growth and "LegalOps" optimization. Providing high-level advisory on tech implementation.',
			primaryKeywords: ['Law firm management consulting', 'legal operations consulting', 'LegalOps advisory', 'AI adoption for law firms'],
			pillars: [
				'LegalOps Strategy: Professionalizing your firm\'s operational backbone.',
				'AI Readiness: Expert guidance on navigating the AI-driven shift in legal services.',
				'Growth Planning: Strategic advisory for firm scale and market positioning.'
			]
		}
	}
];

const indianIpServices = [
	{
		slug: 'patent-filing',
		image: '/assets/stockimages/utility-patent-drawing-sketches-1920.webp',
		imageAlt: serviceImageAlts.utilityPatentDrawing,
		title: 'Patent Filing',
		seoHeading: 'Patent Filing in India',
		description: 'End-to-end patent application drafting and filing before the Indian Patent Office — provisional and complete specifications, claims drafting, and Form filings, backed by our in-house patent drawing expertise for a seamless drawing-to-filing workflow.',
		content: {
			guide: { slug: 'common-patent-filing-mistakes-startups-can-avoid', label: 'Patent filing mistakes startups can avoid' },
			valueProp: 'Securing your inventions with robust patent protection in India.',
			primaryKeywords: ['Indian patent filing', 'patent drafting India', 'Indian Patent Office'],
			pillars: [
				'Drafting provisional and complete specifications.',
				'Filing applications with the Indian Patent Office.',
				'Responding to First Examination Reports (FERs).'
			]
		}
	},
	{
		slug: 'industrial-design-protection',
		image: '/assets/stockimages/design-patent-drawing-sketches-1920.webp',
		imageAlt: serviceImageAlts.designPatentDrawing,
		title: 'Industrial Design Protection',
		seoHeading: 'Industrial Design Registration in India',
		description: 'Registration of industrial designs before the Design Office, Kolkata, including novelty assessment, representation sheets, and classification — with the same precision drawing standards we\'ve applied for USPTO filings for 25+ years.',
		content: {
			guide: { slug: 'key-considerations-ip-filing', label: 'Compare utility and design filings' },
			valueProp: 'Ensuring your unique product designs are protected from infringement.',
			primaryKeywords: ['Industrial design registration India', 'design protection', 'design patent India'],
			pillars: [
				'Design novelty searches.',
				'Preparing design representations.',
				'Filing and prosecuting design applications.'
			]
		}
	},
	{
		slug: 'intellectual-property-prosecution',
		image: '/assets/stockimages/utility-patent-drawing-sketches-1920.webp',
		imageAlt: serviceImageAlts.utilityPatentDrawing,
		title: 'IP Prosecution',
		seoHeading: 'IP Prosecution Services in India',
		description: 'Responding to examination reports, hearings, and office actions across patent, design, and trademark matters — keeping applications moving toward grant with strategic, timely responses.',
		content: {
			guide: { slug: 'ip-fundamentals-part-8-what-happens-after-you-file-a-patent-application', label: 'What happens after you file a patent application?' },
			valueProp: 'Expert handling of the entire IP lifecycle from filing to grant.',
			primaryKeywords: ['IP prosecution India', 'patent prosecution', 'trademark prosecution'],
			pillars: [
				'Attending hearings at the IP office.',
				'Filing responses to office actions.',
				'Maintaining and renewing IP portfolios.'
			]
		}
	},
	{
		slug: 'trademark-registration',
		image: '/assets/stockimages/color-wheel-design-software-1920.webp',
		imageAlt: serviceImageAlts.colorDesignSoftware,
		title: 'Trademark Registration',
		seoHeading: 'Trademark Registration in India',
		description: 'Search, clearance, application, and prosecution support for word marks, logos, and device marks before the Trade Marks Registry — protecting your brand identity from day one.',
		content: {
			guide: { slug: 'why-trademark-search-matters-before-filing', label: 'Why search for similar trademarks before filing?' },
			valueProp: 'Protecting your brand name, logo, and identity.',
			primaryKeywords: ['Trademark registration India', 'brand protection', 'trademark filing'],
			pillars: [
				'Comprehensive trademark clearance searches.',
				'Filing trademark applications in India.',
				'Handling trademark objections and oppositions.'
			]
		}
	},
	{
		slug: 'copyrights-filing',
		image: '/assets/stockimages/colleagues-reviewing-laptop-1920.webp',
		imageAlt: serviceImageAlts.officeColleagues,
		title: 'Copyrights Filing',
		seoHeading: 'Copyright Registration in India',
		description: 'Registration support for literary, artistic, software, and creative works before the Copyright Office, New Delhi — securing authorship and ownership rights.',
		content: {
			valueProp: 'Securing legal rights for your creative content.',
			primaryKeywords: ['Copyright registration India', 'software copyright', 'creative work protection'],
			pillars: [
				'Filing copyright applications for software, books, and art.',
				'Responding to discrepancy notices.',
				'Advising on copyright infringement.'
			]
		}
	},
	{
		slug: 'ip-litigation',
		image: '/assets/stockimages/empty-courtroom-1920.webp',
		imageAlt: serviceImageAlts.emptyCourtroom,
		title: 'IP Litigation',
		seoHeading: 'IP Litigation Services in India',
		description: 'Support for opposition, cancellation, and infringement proceedings — protecting your rights when they\'re challenged, and asserting them when others infringe.',
		content: {
			guide: { slug: 'trademark-strategy-for-attorneys', label: 'Read about trademark monitoring and enforcement' },
			valueProp: 'Robust legal representation in IP disputes.',
			primaryKeywords: ['IP litigation India', 'patent infringement India', 'trademark dispute'],
			pillars: [
				'Drafting cease and desist letters.',
				'Filing infringement suits and seeking injunctions.',
				'Representing clients in high courts and tribunals.'
			]
		}
	},
	{
		slug: 'international-ip-protection',
		image: '/assets/stockimages/color-wheel-design-software-1920.webp',
		imageAlt: serviceImageAlts.colorDesignSoftware,
		title: 'International IP Protection',
		description: 'Cross-border filing strategy for Indian innovators seeking protection abroad, and for international clients filing in India — including PCT national phase entry and coordination with our global patent drawing practice.',
		content: {
			guide: { slug: 'prior-art-crosses-borders-us-india', label: 'How prior art crosses borders between the US and India' },
			valueProp: 'Taking your IP global with strategic international filings.',
			primaryKeywords: ['PCT filing India', 'Madrid protocol India', 'international patent'],
			pillars: [
				'Filing international patent applications under PCT.',
				'Filing international trademarks under the Madrid Protocol.',
				'Coordinating with foreign associates for national phase entries.'
			]
		}
	},
	{
		slug: 'startup-business-advisory',
		image: '/assets/stockimages/blank-notebook-pen-case-1920.webp',
		imageAlt: serviceImageAlts.blankNotebook,
		title: 'Startup & Business Advisory',
		seoHeading: 'Startup IP Strategy & Business Advisory',
		description: 'Practical IP strategy for early-stage companies — portfolio planning, freedom-to-operate considerations, and guidance on building IP into your business and fundraising strategy.',
		content: {
			valueProp: 'Aligning IP strategy with business goals for startups.',
			primaryKeywords: ['Startup IP strategy', 'IP valuation', 'IP advisory India'],
			pillars: [
				'IP audits and portfolio management.',
				'Advising on open-source compliance.',
				'Drafting IP assignment and licensing agreements.'
			]
		}
	},
	{
		slug: 'legal-consultant',
		image: '/assets/stockimages/attorney-suit-office-stairs-1920.webp',
		imageAlt: serviceImageAlts.attorneyPortrait,
		title: 'Legal Consultant',
		seoHeading: 'IP Legal Consultant in India',
		description: 'General legal consultation for founders, inventors, and institutions navigating IP and business decisions — a single point of contact for the questions that don\'t fit neatly into one filing type.',
		content: {
			valueProp: 'Expert legal guidance for complex IP challenges.',
			primaryKeywords: ['IP legal consultant', 'technology law India', 'IP strategy'],
			pillars: [
				'Drafting and reviewing NDAs and commercial contracts.',
				'Advising on data privacy and technology transfer.',
				'Providing freedom-to-operate (FTO) opinions.'
			]
		}
	}
];

// India service categories (A/B/C/D)
const indianPatentProtection = indianIpServices.filter(s =>
	['patent-filing', 'industrial-design-protection', 'intellectual-property-prosecution'].includes(s.slug)
);
const indianBrandCreativeProtection = indianIpServices.filter(s =>
	['trademark-registration', 'copyrights-filing'].includes(s.slug)
);
const indianEnforcementStrategy = indianIpServices.filter(s =>
	['ip-litigation', 'international-ip-protection'].includes(s.slug)
);
const indianAdvisoryServices = indianIpServices.filter(s =>
	['startup-business-advisory', 'legal-consultant'].includes(s.slug)
);

// Determine region at runtime or build time
const region = process.env.NEXT_PUBLIC_REGION || 'GLOBAL';

export const ipServices = region === 'IN' ? indianIpServices : globalIpServices;
export const paralegalServices = region === 'IN' ? [] : globalParalegalServices;
export const customServices = region === 'IN' ? [] : globalCustomServices;

// India-specific category exports
export const patentProtectionServices = region === 'IN' ? indianPatentProtection : [];
export const brandCreativeProtectionServices = region === 'IN' ? indianBrandCreativeProtection : [];
export const enforcementStrategyServices = region === 'IN' ? indianEnforcementStrategy : [];
export const advisoryServicesData = region === 'IN' ? indianAdvisoryServices : [];
