'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import './ParalegalSolutionsPage.css';
import Footer from '../../layout/Footer';
import AboutStats from '../../sections/AboutStats';
import AboutReveal from '../../ui/AboutReveal';
import ServiceCard from '../../ui/ServiceCard';
import Button from '../../ui/Button';
import ServicesHeroParallax from '../../ui/ServicesHeroParallax';
import Counter from '../../ui/Counter';
import { paralegalFaqs } from '../../../data/faqs';
import { paralegalServices } from '../../../data/services';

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

function ParalegalSolutionsPage() {
	return (
		<main className="services-page-luxury">
			{/* Hero Section */}
			<section className="services-hero-section">
				<div className="services-hero-content">
					<h1 className="services-hero-title">
						Paralegal Solutions for
						<br />
						<span className="italic">Advocacy</span>
					</h1>
					<p className="services-hero-description">
						For over two decades, we've provided attorneys with the technical
						foundation needed to win cases—clearing the overload and keeping
						every detail under control.
					</p>
					<p className="services-hero-description">
						Based in Redmond, Washington, our paralegal team supports law firms and
						IP attorneys nationwide across the United States.
					</p>
					<div className="services-hero-actions">
						<Button href="/contact" arrow>Get In Touch</Button>
					</div>
				</div>
				<ServicesHeroParallax imageSrc="/assets/stockimages/attorney-suit-office-stairs-1920.webp" alt="Attorney in a navy suit buttoning his jacket on an office staircase" />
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
											<span className="stat-label-tiny">OPERATIONAL EXCELLENCE</span>
										</div>
										<div className="stat-value-container">
											<Counter end={121} duration={3} className="stat-value" suffix="K+" />
											<span className="stat-unit">PROJECTS</span>
										</div>
										<p className="stat-description-tiny">Seamless legal support delivered globally</p>
									</div>
								</div>
								<div className="stat-card-secondary top-right">
									<div className="stat-card-mini">
										<span className="mini-value">25+</span>
										<span className="mini-label">Years</span>
									</div>
								</div>
								<div className="stat-card-secondary bottom-left">
									<div className="stat-card-mini">
										<span className="mini-value">GLOBAL</span>
										<span className="mini-label">Support</span>
									</div>
								</div>
								<div className="impact-glow"></div>
							</div>
						</div>
						<div className="impact-content-column about-content">
							<div className="luxury-label-group">
								<span className="gold-line"></span>
								<span className="luxury-label">STRATEGIC SUPPORT</span>
							</div>
							<h2 className="impact-title">
								<span className="italic-serif">Strengthening</span> Cases with 
								Proven Precision and Experience.
							</h2>
							<div className="impact-description">
								<p>
									We help attorneys win more cases by clearing the overload and 
									keeping the details under control. We help with filings,{' '}
									<Link href="/service/paralegalsolutions/document-management">document management</Link> and{' '}
									<Link href="/service/paralegalsolutions/trial-prep-deposition">trial preparation</Link>.
								</p>
								<p>
									This means your time goes where it counts: building stronger 
									arguments and serving your clients, while we ensure nothing 
									important goes unnoticed.
								</p>
							</div>
							<div className="impact-cta">
								<Button href="/contact" variant="secondary">Connect with Us</Button>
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
							<span className="luxury-label">OUR PARALEGAL SERVICES</span>
							<span className="gold-line"></span>
						</div>
						<h2 className="catalog-main-title">Comprehensive Legal Support</h2>
					</div>

					<div className="service-category-group">
						<div className="services-grid-luxury">
							{paralegalServices.map((service, idx) => (
								<ServiceCard
									key={idx}
									image={service.image} alt={service.imageAlt}
									title={service.title}
									desc={service.description}
									href={`/service/paralegalsolutions/${service.slug}`}
								/>
							))}
						</div>
					</div>
				</div>
			</section>

			<TestimonialSection />
			<FAQSection faqs={paralegalFaqs} />
			<Footer />
		</main>
	);
}

export default ParalegalSolutionsPage;
