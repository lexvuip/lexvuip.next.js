'use client'
import React, { useEffect, useState } from 'react';
import './ContactForm.css';
import { trackEvent } from '../../../lib/analytics';
import { drawingQuoteMessage, quoteDraftKey, quoteLeadSource } from '../../../lib/drawingQuoteHandoff.mjs';

const INITIAL_FORM = { firstname: '', lastname: '', email: '', phone: '', message: '' };
const isUS = process.env.NEXT_PUBLIC_REGION !== 'IN';

function ContactForm() {
	const [form, setForm] = useState(INITIAL_FORM);
	const [honeypot, setHoneypot] = useState('');
	const [fromEstimator, setFromEstimator] = useState(false);
	const [deadline, setDeadline] = useState('');

	useEffect(() => {
		if (!isUS || new URLSearchParams(window.location.search).get('source') !== quoteLeadSource) return;
		setFromEstimator(true);
		try {
			const raw = sessionStorage.getItem(quoteDraftKey);
			sessionStorage.removeItem(quoteDraftKey);
			const message = drawingQuoteMessage(JSON.parse(raw));
			if (message) setForm(prev => prev.message ? prev : { ...prev, message });
		} catch {
			// The form remains usable without the browser-only draft.
		}
	}, []);
	const [submitting, setSubmitting] = useState(false);
	const [submitError, setSubmitError] = useState(null);
	const [submitted, setSubmitted] = useState(false);

	function handleFieldChange(field, value) {
		setForm(prev => ({ ...prev, [field]: value }));
	}

	async function handleSubmit(event) {
		event.preventDefault();
		if (submitting) return;
		setSubmitting(true);
		setSubmitError(null);
		try {
			const res = await fetch('/api/contact/submit', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					...form,
					message: fromEstimator && /^\d{4}-\d{2}-\d{2}$/.test(deadline)
						? `Filing deadline: ${deadline}

${form.message}`
						: form.message,
					companyUrl: honeypot
				})
			});
			const body = await res.json().catch(() => ({}));
			if (res.ok && body.status === 'success') {
				if (!honeypot.trim()) {
					trackEvent('contact_form_submit', {
						page_path: window.location.pathname,
						...(fromEstimator ? { lead_source: quoteLeadSource } : {}),
					});
				}
				setSubmitted(true);
			} else {
				trackEvent('contact_form_error', { page_path: window.location.pathname, error_type: body.error || 'unknown' });
				setSubmitError(body.error || 'Could not send your message. Please try again.');
			}
		} catch {
			trackEvent('contact_form_error', { page_path: window.location.pathname, error_type: 'network' });
			setSubmitError('Could not send your message. Please check your connection and try again.');
		} finally {
			setSubmitting(false);
		}
	}

	function resetForm() {
		setForm(INITIAL_FORM);
		setFromEstimator(false);
		setDeadline('');
		setSubmitted(false);
		setSubmitError(null);
	}

	if (submitted) {
		return (
			<div id="contact-form" className="contact-form-panel contact-form-success" role="status">
				<div className="contact-form-success-icon">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
						<polyline points="20 6 9 17 4 12" />
					</svg>
				</div>
				<p className="contact-form-success-heading">Message <span className="italic-serif">Received</span></p>
				<p className="contact-form-success-note">
					Thank you for reaching out. Our team will review your message and get back to you shortly.
				</p>
				<button type="button" className="contact-form-reset" onClick={resetForm}>
					Send Another Message
				</button>
			</div>
		);
	}

	return (
		<div id="contact-form" className="contact-form-panel">
			<form onSubmit={handleSubmit} noValidate>
				<div className="contact-form-grid">
					<div className="contact-form-field">
						<label htmlFor="contact-firstname">First Name *</label>
						<input
							id="contact-firstname"
							type="text"
							required
							maxLength={100}
							value={form.firstname}
							onChange={e => handleFieldChange('firstname', e.target.value)}
						/>
					</div>
					<div className="contact-form-field">
						<label htmlFor="contact-lastname">Last Name *</label>
						<input
							id="contact-lastname"
							type="text"
							required
							maxLength={100}
							value={form.lastname}
							onChange={e => handleFieldChange('lastname', e.target.value)}
						/>
					</div>
					<div className="contact-form-field">
						<label htmlFor="contact-email">Email *</label>
						<input
							id="contact-email"
							type="email"
							required
							maxLength={254}
							value={form.email}
							onChange={e => handleFieldChange('email', e.target.value)}
						/>
					</div>
					<div className="contact-form-field">
						<label htmlFor="contact-phone">Phone *</label>
						<input
							id="contact-phone"
							type="tel"
							required
							maxLength={20}
							value={form.phone}
							onChange={e => handleFieldChange('phone', e.target.value)}
						/>
					</div>
					<div className="contact-form-field contact-form-field-full">
						<label htmlFor="contact-message">{fromEstimator ? 'Drawing details (editable)' : 'Message'}</label>
						<textarea
							id="contact-message"
							rows={5}
							maxLength={fromEstimator ? 1460 : 1500}
							value={form.message}
							onChange={e => handleFieldChange('message', e.target.value)}
						/>
					</div>
					{fromEstimator && (
						<div className="contact-form-field">
							<label htmlFor="contact-deadline">Filing deadline (optional)</label>
							<input id="contact-deadline" type="date" value={deadline}
								onChange={event => setDeadline(event.target.value)} />
						</div>
					)}
				</div>
				<div className="contact-form-honeypot" aria-hidden="true">
					<label htmlFor="contact-company-url">Company URL</label>
					<input
						id="contact-company-url"
						type="text"
						tabIndex={-1}
						autoComplete="off"
						value={honeypot}
						onChange={e => setHoneypot(e.target.value)}
					/>
				</div>
				<button type="submit" className="contact-form-submit" disabled={submitting}>
					{submitting ? 'Sending…' : 'Send Message'}
				</button>
				{submitError && <p className="contact-form-error" role="alert">{submitError}</p>}
			</form>
		</div>
	);
}

export default ContactForm;
