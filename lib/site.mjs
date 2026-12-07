export const SITE_NAME = 'Ighodalo Labs';
export const SITE_DESCRIPTION = 'Ighodalo Labs is an AI-native, builders-first venture studio and company-building infrastructure. It works with founders to build and strengthen companies across Africa.';

export const CANONICAL_ORIGIN = 'https://ighodalolabs.com';

// Read an env var dynamically at server request time so Next.js / Turbopack
// does not inline NEXT_PUBLIC_* values as empty strings during Docker builds.
export function getRuntimeEnv(name) {
  return (process.env[name] || '').trim();
}

/*
  The canonical origin.

  NEXT_PUBLIC_SITE_URL can override it, but never with a deployment host:
  a canonical, og:url or sitemap entry pointing at *.vercel.app splits the
  site's search identity between the preview domain and the real one, which
  is what was live before this. Anything that is not a real, non-preview
  https origin falls back to the canonical domain.
*/
export function siteUrl() {
  const configured = (process.env.NEXT_PUBLIC_SITE_URL || '').trim();
  if (!configured) return CANONICAL_ORIGIN;
  try {
    const { protocol, hostname } = new URL(configured);
    const isPreviewHost = /(^|\.)vercel\.app$/i.test(hostname) || /(^|\.)netlify\.app$/i.test(hostname);
    if (protocol !== 'https:' || isPreviewHost) return CANONICAL_ORIGIN;
  } catch {
    return CANONICAL_ORIGIN;
  }
  return configured.replace(/\/$/, '');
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

