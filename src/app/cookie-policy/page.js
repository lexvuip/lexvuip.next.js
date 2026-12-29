import CookiePolicyPage from '../../components/pages/CookiePage/CookiePage';
import { regionalAlternates } from '../../lib/seoAlternates';

export const metadata = {
	title: 'Cookie Policy - LexVuIP | How We Use Cookies',
	description: 'Understand how LexVuIP uses cookies and similar technologies to improve your browsing experience on our website.',
	keywords: ['cookie policy', 'cookies', 'tracking', 'LexVuIP cookies'],
	alternates: regionalAlternates('/cookie-policy'),
};

export default function CookiePolicy() {
	return <CookiePolicyPage />;
}