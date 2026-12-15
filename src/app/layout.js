import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import Script from "next/script";
import "./globals.css";
import NavBar from "../components/layout/NavBar";
import FloatingCallButton from "../components/ui/FloatingCallButton";
import DisclaimerPopup from "../components/ui/DisclaimerPopup";
import CustomCursor from "../components/ui/CustomCursor/CustomCursor";
import AnalyticsCtaTracker from "../components/ui/AnalyticsCtaTracker";

const playfair = localFont({
  src: [
    { path: "../fonts/playfair-display-latin.woff2", weight: "400 700", style: "normal" },
    { path: "../fonts/playfair-display-italic-latin.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-serif",
  display: "optional",
});

const manrope = localFont({
  src: "../fonts/manrope-latin.woff2",
  variable: "--font-sans",
  display: "optional",
  weight: "300 700",
  style: "normal",
});

const region = process.env.NEXT_PUBLIC_REGION || 'GLOBAL';
const baseUrl = region === 'IN' ? 'https://www.lexvuip.in' : 'https://www.lexvuip.com';

export const metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Intellectual Property & Paralegal Solutions',
    template: '%s'
  },
  description: 'Expert IP Solutions, Patent Design, and Paralegal services for legal professionals. Specializing in utility and design patent drawings, document management, and trial preparation.',
  manifest: '/manifest.json',
  icons: {
    icon: '/logo-mark.png',
    apple: '/logo-mark.png',
  },
  alternates: {
    canonical: '/',
    languages: {
      'en-US': 'https://www.lexvuip.com',
      'en-IN': 'https://www.lexvuip.in',
      'x-default': 'https://www.lexvuip.com',
    },
  },
}

export default function RootLayout({ children }) {

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="describedby" type="text/markdown" href="/llms.txt" />
      </head>
      <body className={`${playfair.variable} ${manrope.variable}`} suppressHydrationWarning>
        <CustomCursor />
        <DisclaimerPopup />
        <NavBar />
        {children}
        <FloatingCallButton />
        <Analytics />
        <AnalyticsCtaTracker />
      </body>
      <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
      {process.env.NEXT_PUBLIC_CLARITY_ID && (
        <Script
          id="microsoft-clarity"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${process.env.NEXT_PUBLIC_CLARITY_ID}");`,
          }}
        />
      )}
    </html>
  );
}