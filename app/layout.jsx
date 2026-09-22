import './globals.css';
import './studio.css';
import '@fontsource/hanken-grotesk/400.css';
import '@fontsource/hanken-grotesk/500.css';
import '@fontsource/hanken-grotesk/600.css';
import '@fontsource/hanken-grotesk/700.css';
import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import Header from './components/Header';
import Footer from './components/Footer';
import RevealObserver from './components/RevealObserver';
import { SITE_DESCRIPTION, siteUrl } from '../lib/site.mjs';

export const metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: 'Ighodalo Labs | We build companies', template: '%s | Ighodalo Labs' },
  description: SITE_DESCRIPTION,
  alternates: { canonical: siteUrl() },
  icons: { icon: [{ url: '/favicon-32.png', sizes: '32x32', type: 'image/png' }], apple: '/favicon-192.png' },
  manifest: '/site.webmanifest',
  openGraph: {
    title: 'Ighodalo Labs | We build companies',
    description: 'Founders. Builders. Infrastructure. Execution.',
    images: ['/og.png']
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] }
};

export default function RootLayout({ children }) {
  const organization = { '@context': 'https://schema.org', '@type': 'Organization', name: 'Ighodalo Labs', url: siteUrl(), description: SITE_DESCRIPTION, logo: `${siteUrl()}/logo-forest.png` };
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js-reveal');setTimeout(function(){if(!window.__ilReveal)document.documentElement.classList.remove('js-reveal')},3000)" }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, '\\u003c') }} />
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        {children}
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
