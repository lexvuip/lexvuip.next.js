'use client';
import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import './OurSection.css';
import Button from '../../ui/Button';

const region = process.env.NEXT_PUBLIC_REGION || 'GLOBAL';

const globalServices = [
	{
		number: 1,
		title: (
			<>
				<em>Paralegal Support</em> That Keeps Your Practice Moving
			</>
		),
		description:
			'Our remote paralegal team helps manage contact records and documents, prepare for trial, coordinate depositions, and support compliance so you can focus on advocacy.',
		image: '/assets/stockimages/attorney-suit-office-stairs-1920.webp',
		alt: 'Attorney in a navy suit buttoning his jacket on an office staircase',
		href: '/service/paralegalsolutions',
	},
	{
		number: 2,
		title: (
			<>
				Comprehensive <em>IP Solutions</em> for Global Attorneys
			</>
		),
		description:
			'From intricate Utility Patent Drawings to visually precise Design Patent Illustrations and globally compliant Trademark Support, we deliver intellectual property assets that meet USPTO, EPO, and WIPO standards—ensuring your filings are clear, compliant, and strategically positioned for success.',
		image: '/assets/stockimages/utility-patent-drawing-sketches-1920.webp',
		alt: 'Sketched layout and notes for a utility patent drawing on a drafting desk with pens and binder clips',
		href: '/service/ipsolutions',
	},
	{
		number: 3,
		title: (
			<>
				Tailored <em>Support for Unique Legal</em> Workflows
			</>
		),
		description:
			'Whether you need a dedicated resource for high-volume filings, specialized illustration styles, or firm-specific compliance tasks, we integrate seamlessly into your processes—delivering accurate, on-time support that aligns perfectly with your team\'s standards and client expectations.',
		image: '/assets/stockimages/design-patent-drawing-sketches-1920.webp',
		alt: 'Designer sketching technical product drawings at a desk with a pencil and drafting tools',
		href: '/service/customsolutions',
	},
];

const indianServices = [
	{
		number: 1,
		title: (
			<>
				<em>Patent Filing</em> & Prosecution
			</>
		),
		description:
			'Complete drafting, filing, and prosecution support before the Indian Patent Office, from provisional specification through grant.',
		image: '/assets/stockimages/utility-patent-drawing-sketches-1920.webp',
		alt: 'Sketched layout and notes for a utility patent drawing on a drafting desk with pens and binder clips',
		href: '/service/ipsolutions',
	},
	{
		number: 2,
		title: (
			<>
				<em>Trademark</em> & Copyright Protection
			</>
		),
		description:
			'Registration and enforcement support for brand names, logos, and creative works across India.',
		image: '/assets/stockimages/color-wheel-design-software-1920.webp',
		alt: 'Computer monitor showing design software with color wheels and gradient sliders',
		href: '/service/ipsolutions',
	},
	{
		number: 3,
		title: (
			<>
				<em>Design Application</em> Filing
			</>
		),
		description:
			'Preparation and filing of industrial design applications before the Design Office, Kolkata, with drawing sheets that meet classification and novelty requirements.',
		image: '/assets/stockimages/design-patent-drawing-sketches-1920.webp',
		alt: 'Designer sketching technical product drawings at a desk with a pencil and drafting tools',
		href: '/service/ipsolutions',
	},
	{
		number: 4,
		title: (
			<>
				<em>IP Litigation</em> & Business Advisory
			</>
		),
		description:
			'Enforcement, opposition, and infringement support paired with practical legal and business counsel for growing ventures.',
		image: '/assets/stockimages/empty-courtroom-1920.webp',
		alt: 'Empty wood-panelled courtroom with a red curtain and wooden benches',
		href: '/service/ipsolutions',
	},
];

const services = region === 'IN' ? indianServices : globalServices;

function OurSection() {
	const listRef = useRef(null);

	useEffect(() => {
		const container = listRef.current;
		if (!container) return;

		const cards = Array.from(container.querySelectorAll('.our-service-card'));

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add('revealed');
						observer.unobserve(entry.target);
					}
				});
			},
			{ root: null, rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
		);

		cards.forEach((card, index) => {
			card.classList.add('reveal-on-scroll');
			card.style.setProperty('--reveal-delay', `${index * 0.12}s`);
			observer.observe(card);
		});

		return () => observer.disconnect();
	}, []);

	// In-view animation for label and title
	useEffect(() => {
		const section = document.getElementById('services');
		if (!section) return;
		const targets = section.querySelectorAll('.our-label, .our-title');
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add('in-view');
						observer.unobserve(entry.target);
					}
				});
			},
			{ threshold: 0.2 }
		);
		targets.forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		const prefersReduced = window.matchMedia(
			'(prefers-reduced-motion: reduce)'
		).matches;
		if (prefersReduced) return;

		const container = listRef.current;
		if (!container) return;

		const wrappers = Array.from(
			container.querySelectorAll('.our-service-image-wrapper')
		);
		let rafId = null;

		const updateParallax = () => {
			wrappers.forEach((wrapper) => {
				const img = wrapper.querySelector('.our-service-image');
				if (!img) return;
				const rect = wrapper.getBoundingClientRect();
				const viewportHeight =
					window.innerHeight || document.documentElement.clientHeight;
				// Only compute when visible to avoid jank
				if (rect.bottom < 0 || rect.top > viewportHeight) return;

				const start = viewportHeight; // top at bottom of viewport
				const end = -rect.height; // bottom above viewport
				const progress = Math.min(
					1,
					Math.max(0, (start - rect.top) / (start - end))
				);
				const maxShift = 24; // px for subtle movement
				const translateY = (progress - 0.5) * 2 * maxShift;
				img.style.setProperty('--parallax-y', `${translateY.toFixed(2)}px`);
			});
			rafId = null;
		};

		const onScroll = () => {
			if (rafId) return;
			rafId = requestAnimationFrame(updateParallax);
		};

		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll);
		// Initial run
		onScroll();

		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
			if (rafId) cancelAnimationFrame(rafId);
		};
	}, []);

	return (
		<section id="services" className="our-section">
			<div className="our-container">
				<div className="our-label">Our Services</div>
				<h2 className="our-title">
					{region === 'IN' ? '"Full-Spectrum IP Protection Built Around Your Success, From Drawing to Filing to Enforcement"' : '"Paralegal Support and Practical IP across the spectrum – built around your success"'}
				</h2>
				<div className="our-services-list" ref={listRef}>
					{services.map((service, idx) => (
						<Link href={service.href} key={idx} className="our-service-card">
							<div className="our-service-number">{service.number}.</div>
							<div className="our-service-content">
								<div className="our-service-title">{service.title}</div>
								<div className="our-service-description">
									{service.description}
								</div>
							</div>
							<div className="our-service-image-wrapper">
								<Image
									className="our-service-image"
									src={service.image}
									alt={service.alt}
									fill
									sizes="(max-width: 768px) 100vw, 33vw"
									style={{ objectFit: 'cover' }}
								/>
							</div>
						</Link>
					))}
				</div>
				<div className="our-learnmore-row">
					<Button href="/services" variant="secondary">Explore Our Services</Button>
				</div>
			</div>
		</section>
	);
}

export default OurSection;
