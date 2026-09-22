export const SITE_NAME = 'Ighodalo Labs';
export const SITE_DESCRIPTION = 'Ighodalo Labs is a founder-led, AI-native, builders-first Venture Studio that builds and strengthens companies.';

export function siteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) return configured.replace(/\/$/, '');
  return 'https://www.ighodalolabs.com';
}

export function pageMetadata({ title, description, path = '/', noIndex = false }) {
  const url = `${siteUrl()}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: { type: 'website', siteName: SITE_NAME, title: `${title} | ${SITE_NAME}`, description, url, images: [{ url: `${siteUrl()}/og.png`, width: 1200, height: 630, alt: 'Ighodalo Labs. We build companies.' }] },
    twitter: { card: 'summary_large_image', title: `${title} | ${SITE_NAME}`, description, images: [`${siteUrl()}/og.png`] }
  };
}
