import ServicesPage from '../../components/pages/ServicesPage';
import { regionalAlternates } from '../../lib/seoAlternates';

export const metadata = {
  title: 'Legal & IP Services - Patent Drawings & Paralegal Support',
  description: 'IP solutions and paralegal support for law firms: patent drawings, trademarks, document management, and trial preparation. Expert support for attorneys.',
  alternates: regionalAlternates('/services'),
  openGraph: {
    title: 'Legal & IP Services - LexVuIP',
    description: 'Comprehensive IP solutions and paralegal support for law firms.',
    url: '/services',
    siteName: 'LexVuIP',
    images: [
      {
        url: '/og-services.png',
        width: 1200,
        height: 630,
        alt: 'LexVuIP Services - IP Solutions and Paralegal Support',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function Services() {
  return <ServicesPage />;
}
