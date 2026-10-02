export const SITE_NAME = 'Ighodalo Labs';
export const SITE_DESCRIPTION = 'Ighodalo Labs is an AI-native, builders-first venture studio and company-building infrastructure. It works with founders and venture leads to build and strengthen companies across Africa.';

export function siteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) return configured.replace(/\/$/, '');
  return 'https://ighodalolabs.com';
}

export function pageMetadata({ title, description, path = '/', noIndex = false }) {
  const url = `${siteUrl()}${path === '/' ? '' : path}`;
  return {
    title,
    description,
    alternates: { canonical: url || siteUrl() },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: { type: 'website', siteName: SITE_NAME, title: `${title} | ${SITE_NAME}`, description, url: url || siteUrl(), images: [{ url: `${siteUrl()}/og.png`, width: 1200, height: 630, alt: 'Ighodalo Labs. We build companies.' }] },
    twitter: { card: 'summary_large_image', title: `${title} | ${SITE_NAME}`, description, images: [`${siteUrl()}/og.png`] }
  };
}

