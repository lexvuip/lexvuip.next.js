import PatentDrawingsPage from '../../../components/pages/PatentDrawingsPage';
import { patentDrawingFaqs } from '../../../data/faqs';

const region = process.env.NEXT_PUBLIC_REGION || 'GLOBAL';
const isIndia = region === 'IN';
const baseUrl = isIndia ? 'https://www.lexvuip.in' : 'https://www.lexvuip.com';

const globalMeta = {
  title: 'Patent Drawing Services for U.S. Law Firms | LexVuIP',
  description:
    'Compare utility and design patent drawings, see sample work and estimate costs per sheet. Request a quote for your firm’s next filing.',
};

export const metadata = isIndia
  ? {
      title: 'Patent Drawing Services for US Attorneys & Agents | USPTO, IPO & EPO-Compliant',
      description:
        'Examiner-ready utility and design patent drawings formatted to 37 C.F.R. § 1.84. USPTO, IPO and EPO-compliant drawings for attorneys and agents. Get a quote within one business day.',
      alternates: {
        canonical: '/service/Patent-Drawings',
      },
    }
  : {
      title: globalMeta.title,
      description: globalMeta.description,
      alternates: {
        canonical: '/service/Patent-Drawings',
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-image-preview': 'large',
        },
      },
      openGraph: {
        title: globalMeta.title,
        description: globalMeta.description,
        url: `${baseUrl}/service/Patent-Drawings`,
        siteName: 'LexVuIP',
        images: [
          {
            url: '/og-services.png',
            width: 1200,
            height: 630,
            alt: 'LexVuIP Patent Drawing Services',
          },
        ],
        locale: 'en_US',
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: globalMeta.title,
        description: globalMeta.description,
        images: ['/og-services.png'],
      },
    };

const serviceDescription = isIndia
  ? 'Examiner-ready utility and design patent drawings formatted to 37 C.F.R. § 1.84 and USPTO drawing standards, also prepared for IPO, EPO and PCT filings.'
  : 'Utility and design patent drawings for U.S. law firms, priced per sheet with samples and cost estimates. Request a quote for your next filing.';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Patent Drawing Services',
      serviceType: 'Utility and design patent drawings',
      url: `${baseUrl}/service/Patent-Drawings`,
      image: `${baseUrl}/og-services.png`,
      provider: {
        '@type': 'Organization',
        name: 'LexVuIP',
        url: baseUrl,
        logo: `${baseUrl}/logo-mark.png`,
      },
      description: serviceDescription,
    },
    {
      '@type': 'FAQPage',
      mainEntity: patentDrawingFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PatentDrawingsPage />
    </>
  );
}
