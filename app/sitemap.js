import { siteUrl } from '../lib/site.mjs';
export default function sitemap() {
  const base = siteUrl();
  return ['', 'how-it-works', 'apply', 'about', 'contact', 'privacy', 'terms'].map(path => ({
    url: path ? `${base}/${path}` : base,
    lastModified: new Date()
  }));
}
