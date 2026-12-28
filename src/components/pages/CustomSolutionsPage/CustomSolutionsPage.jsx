'use client';

import dynamic from 'next/dynamic';
import './CustomSolutionsPage.css';
import Footer from '../../layout/Footer';
import AboutStats from '../../sections/AboutStats';
import AboutReveal from '../../ui/AboutReveal';
import ServiceCard from '../../ui/ServiceCard';
import Button from '../../ui/Button';
import ServicesHeroParallax from '../../ui/ServicesHeroParallax';
import Counter from '../../ui/Counter';
import { customServices } from '../../../data/services';

const TestimonialSection = dynamic(
	() => import('../../sections/TestimonialSection'),
	{
		loading: () => <div className="section-loading">Loading testimonials...</div>,
		ssr: false,
	}
);

const FAQSection = dynamic(
	() => import('../../sections/FAQSection'),
	{
		loading: () => <div className="section-loading">Loading FAQ...</div>,
		ssr: false,
	}
);

function CustomSolutionsPage() {
	return (
		<main className="services-page-luxury">
			{/* Hero Section */}
			<section className="services-hero-section">
				<div className="services-hero-content">
					<h1 className="services-hero-title">
						Custom Solutions for
						<br />
						Your <span className="italic">Firm</span>
					</h1>
					<p className="services-hero-description">
						Every firm has its own way of working. We adapt to yours, providing
						accurate, timely support that feels like a natural extension of
						your team.
					</p>
					<p className="services-hero-description">
						Based in Redmond, Washington, we deliver custom legal support to law
						firms and IP attorneys nationwide across the United States.
					</p>
					<div className="services-hero-actions">
						<Button href="/contact" arrow>Get In Touch</Button>
					</div>
				</div>
				<ServicesHeroParallax imageSrc="/assets/stockimages/blank-notebook-pen-case-1920.webp" alt="Blank spiral notebook beside a leather pen case and two pens on a dark wooden desk" />
			</section>

			{/* Impact Section */}
			<section className="services-impact-section">
				<AboutReveal>
					<div className="impact-container">
						<div className="impact-visual-column about-left-column">
							<div className="impact-visual-canvas">
								<div className="impact-grid-overlay"></div>
								<div className="blueprint-visual">
									<svg viewBox="0 0 400 400" className="blueprint-svg">
										<circle cx="200" cy="200" r="140" className="blueprint-circle" />
										<path d="M60,200 L340,200" className="blueprint-line" />
										<path d="M200,60 L200,340" className="blueprint-line" />
										<rect x="100" y="100" width="200" height="200" className="blueprint-rect" />
										<path d="M100,100 L300,300" className="blueprint-line-diagonal" />
										<path d="M300,100 L100,300" className="blueprint-line-diagonal" />
										<circle cx="200" cy="60" r="3" fill="var(--color-gold)" opacity="0.5" />
										<circle cx="200" cy="340" r="3" fill="var(--color-gold)" opacity="0.5" />
										<circle cx="60" cy="200" r="3" fill="var(--color-gold)" opacity="0.5" />
										<circle cx="340" cy="200" r="3" fill="var(--color-gold)" opacity="0.5" />
									</svg>
								</div>
								<div className="stat-card-primary">
									<div className="stat-card-glass">
										<div className="stat-header">
											<span className="gold-dot"></span>
											<span className="stat-label-tiny">TAILORED INTEGRATION</span>
										</div>
										<div className="stat-value-container">
											<Counter end={100} duration={3} className="stat-value" suffix="%" />
											<span className="stat-unit">ADAPTIVE</span>
										</div>
										<p className="stat-description-tiny">Bespoke workflows for premier law firms</p>
									</div>
								</div>
								<div className="stat-card-secondary top-right">
									<div className="stat-card-mini">
										<span className="mini-value">ACTIVE</span>
										<span className="mini-label">Collaboration</span>
									</div>
								</div>
								<div className="stat-card-secondary bottom-left">
									<div className="stat-card-mini">
										<span className="mini-value">FAST</span>
										<span className="mini-label">Turnaround</span>
									</div>
								</div>
								<div className="impact-glow"></div>
							</div>
						</div>
						<div className="impact-content-column about-content">
							<div className="luxury-label-group">
								<span className="gold-line"></span>
								<span className="luxury-label">TAILORED INTEGRATION</span>
							</div>
							<h2 className="impact-title">
								<span className="italic-serif">Seamlessly</span> Adapting to 
								Your Unique Legal Workflows.
							</h2>
							<div className="impact-description">
								<p>
									Whether it's a specific reporting method or a unique 
									communication style, we integrate directly into your process. 
									The result is support that keeps you ahead of schedule.
								</p>
								<p>
									Our goal is to remove bottlenecks and provide clarity, 
									allowing you to focus on the high-level strategy while we 
 handle the technical execution.
								</p>
							</div>
							<div className="impact-cta">
								<Button href="/contact" variant="secondary">Design your Solution</Button>
							</div>
						</div>
					</div>
				</AboutReveal>
			</section>

			{/* Stats Section */}
			<section className="services-stats-luxury-section">
				<AboutStats />
			</section>

			{/* Catalog Section */}
			<section className="services-catalog-section">
				<div className="catalog-container">
					<div className="catalog-header">
						<div className="luxury-label-group central">
							<span className="gold-line"></span>
							<span className="luxury-label">OUR CUSTOM SERVICES</span>
							<span className="gold-line"></span>
						</div>
						<h2 className="catalog-main-title">Bespoke Legal Support</h2>
					</div>

					<div className="service-category-group">
						<div className="services-grid-luxury">
							{customServices.map((service, idx) => (
								<ServiceCard 
									key={idx}
									image={service.image} alt={service.imageAlt}
									title={service.title}
									desc={service.description}
									href={`/service/customsolutions/${service.slug}`}
								/>
							))}
						</div>
					</div>
				</div>
			</section>

			<TestimonialSection />
			<FAQSection />
			<Footer />
		</main>
	);
}

export default CustomSolutionsPage;
