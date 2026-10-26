import './globals.css';
import '@fontsource/hanken-grotesk/400.css';
import '@fontsource/hanken-grotesk/500.css';
import '@fontsource/hanken-grotesk/600.css';
import '@fontsource/hanken-grotesk/700.css';
import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import { Analytics } from '@vercel/analytics/next';
import Header from './components/Header';
import Footer from './components/Footer';
import { SITE_DESCRIPTION, siteUrl } from '../lib/site.mjs';
import { liveSocial } from '../lib/studio-content.mjs';

export const metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: 'Ighodalo Labs | We build companies', template: '%s | Ighodalo Labs' },
  description: SITE_DESCRIPTION,
  alternates: { canonical: siteUrl() },
  icons: { icon: [{ url: '/favicon.ico' }, { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' }], apple: '/favicon-192.png' },
  manifest: '/site.webmanifest',
  openGraph: {
    title: 'Ighodalo Labs | We build companies',
    description: 'We build companies.',
    images: ['/og.png']
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined
  }
};

export default function RootLayout({ children }) {
  const sameAs = liveSocial().map((s) => s.url);
  /*
    Organization data for search and AI answers. founder, address, foundingDate
    and contactPoint were missing, which left the company looking thin to
    anything that reads structured data.

    sameAs is built from SOCIAL in lib/studio-content.mjs. It is left out
    entirely while no profile is live, because pointing search engines at a
    profile that does not exist is worse than listing none. Setting a profile
    live there adds it here and to the footer in the same edit.
  */
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Ighodalo Labs',
    legalName: 'Ighodalo Labs Ltd',
    url: siteUrl(),
    description: SITE_DESCRIPTION,
    logo: `${siteUrl()}/logo-forest.png`,
    image: `${siteUrl()}/og.png`,
    foundingDate: '2026',
    founder: {
      '@type': 'Person',
      name: 'Desmond Aghughu',
      jobTitle: 'Studio Lead'
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '10 Ferrari Close, Alpha Grace Estate, Ibadan-Dugbe',
      addressLocality: 'Ibadan',
      addressRegion: 'Oyo State',
      postalCode: '200285',
      addressCountry: 'NG'
    },
    areaServed: { '@type': 'Place', name: 'Africa' },
    contactPoint: [{
      '@type': 'ContactPoint',
      contactType: 'enquiries',
      email: 'hello@ighodalolabs.com',
      availableLanguage: ['en']
    }],
    knowsAbout: [
      'Venture studio',
      'Company building',
      'Startup incubation',
      'AI-native operations'
    ],
    ...(sameAs.length ? { sameAs } : {})
  };
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, '\\u003c') }} />
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        {children}
        <Footer />
        {/*
          Cookieless, so it needs no consent banner and no change to the
          Privacy page. The package, the CSP entry for va.vercel-scripts.com
          and the service list entry were all added earlier; this is the part
          that actually collects anything.
        */}
        <Analytics />
      </body>
    </html>
  );
}
