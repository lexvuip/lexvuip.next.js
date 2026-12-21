import Image from 'next/image';
import { publicPhone } from '../../../data/publicPhone.mjs';
import './Footer.css';
import { ipServices, paralegalServices, customServices } from '../../../data/services';

const NAP = {
	GLOBAL: {
		address: '6260 139th Ave NE 66, Redmond, WA 98052',
		phoneDisplay: '856-214-2512',
		phoneHref: publicPhone('GLOBAL').href
	},
	IN: {
		address: '6-4-455/16/a/1, Krishna Nagar Colony, Balaji Residency, Bholakpur, Bhoiguda, Hyderabad, Telangana 500080',
		phoneDisplay: '+91 91107 26310',
		phoneHref: publicPhone('IN').href
	},
};

function Footer() {
	const region = process.env.NEXT_PUBLIC_REGION || 'GLOBAL';
	const isIndia = region === 'IN';
	const nap = isIndia ? NAP.IN : NAP.GLOBAL;

	return (
		<footer className="footer-section">
			<div className="footer-container">
				<div className="footer-main-row">
					<div className="footer-col footer-brand">
						<div className="footer-logo">
							<Image src="/logo.png" alt="LexVuIP Logo" width={1890} height={304} className="footer-logo-img" />
						</div>
						<div className="footer-tagline">
							Precision in Every Filing<br />
							Clarity in Every Design.
						</div>
						<div className="footer-social">
							<a href="https://www.linkedin.com/company/lexvuip/?viewAsMember=true" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
								<svg className="social-icon" viewBox="0 0 24 24" fill="currentColor">
									<path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
								</svg>
							</a>
							<a href="https://x.com/LEXVUIP" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="X (Twitter)">
								<svg className="social-icon" viewBox="0 0 24 24" fill="currentColor">
									<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644z"/>
								</svg>
							</a>
							<a href="https://www.facebook.com/share/1G3j5Jxpet/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook">
								<svg className="social-icon" viewBox="0 0 24 24" fill="currentColor">
									<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
								</svg>
							</a>
							<a href="https://www.instagram.com/lexvu_lexvuip?igsh=MXNpMnYxbWI4cWZ3NQ==" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
								<svg className="social-icon" viewBox="0 0 24 24" fill="currentColor">
									<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
								</svg>
							</a>
						</div>
						<address className="footer-nap">
							<a href={nap.phoneHref}>{nap.phoneDisplay}</a>
							<span>{nap.address}</span>
							<a href="mailto:inbox@lexvuip.com">inbox@lexvuip.com</a>
						</address>
					</div>

					<div className="footer-col footer-links">
						<div className="footer-links-group">
							<h2 className="footer-links-title">Company</h2>
							<ul className="footer-links-list">
								<li><a href="/">Home</a></li>
								<li><a href="/about">About</a></li>
								<li><a href="/services">Services</a></li>
								<li><a href="/founder">Founder</a></li>
								<li><a href="/contact">Contact</a></li>
							</ul>
						</div>

						{ipServices.length > 0 && (
							<div className="footer-links-group">
								<h2 className="footer-links-title">{isIndia ? 'Services' : 'IP Solutions'}</h2>
								<ul className="footer-links-list">
									{ipServices.map((service, idx) => (
										<li key={idx}><a href={`/service/ipsolutions/${service.slug}`}>{service.title}</a></li>
									))}
								</ul>
							</div>
						)}

						{paralegalServices.length > 0 && (
							<div className="footer-links-group">
								<h2 className="footer-links-title">Paralegal Solutions</h2>
								<ul className="footer-links-list">
									{paralegalServices.map((service, idx) => (
										<li key={idx}><a href={`/service/paralegalsolutions/${service.slug}`}>{service.title}</a></li>
									))}
								</ul>
							</div>
						)}

						{customServices.length > 0 && (
							<div className="footer-links-group">
								<h2 className="footer-links-title">Custom Solutions</h2>
								<ul className="footer-links-list">
									{customServices.map((service, idx) => (
										<li key={idx}><a href={`/service/customsolutions/${service.slug}`}>{service.title}</a></li>
									))}
								</ul>
							</div>
						)}

						<div className="footer-links-group">
							<h2 className="footer-links-title">Resources</h2>
							<ul className="footer-links-list">
								<li><a href="/blog">Blog</a></li>
							</ul>
						</div>
					</div>
				</div>

				<div className="footer-divider"></div>

				<div className="footer-bottom-row">
					<div className="footer-copyright">
						© {new Date().getFullYear()} LexVuIP, Inc. All rights reserved.
					</div>
					<div className="footer-policies">
						<a href="/privacy-policy">Privacy Policy</a>
						<a href="/terms-of-service">Terms of Service</a>
						<a href="/cookie-policy">Cookie Policy</a>
					<a href="/llm-info">LLM Info</a>
					</div>
				</div>
			</div>
		</footer>
	);
}

export default Footer;
