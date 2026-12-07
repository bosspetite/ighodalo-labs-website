import { siteUrl } from '../lib/site.mjs';
import { INSIGHTS } from '../lib/studio-content.mjs';

/*
  Every public route, with a real last-changed date per entry.

  It used to send new Date() for every page on every request, which told
  Google the whole site changed the moment it was crawled. Dates below are the
  day the page's content last actually changed; update one when you change
  that page.
*/
const PAGES = [
  { path: '', changed: '2026-10-12' },
  { path: 'how-it-works', changed: '2026-10-12' },
  { path: 'about', changed: '2026-10-12' },
  { path: 'ventures', changed: '2026-10-12' },
  { path: 'team', changed: '2026-10-12' },
  { path: 'builders', changed: '2026-10-12' },
  { path: 'pods', changed: '2026-12-01' },
  { path: 'events', changed: '2026-12-01' },
  { path: 'insights', changed: '2026-10-12' },
  { path: 'apply', changed: '2026-10-12' },
  { path: 'contact', changed: '2026-09-24' },
  { path: 'privacy', changed: '2026-10-12' },
  { path: 'terms', changed: '2026-10-12' }
];

export default function sitemap() {
  const base = siteUrl();

  const pages = PAGES.map(({ path, changed }) => ({
    url: path ? `${base}/${path}` : base,
    lastModified: new Date(changed)
  }));

  const posts = INSIGHTS.map((post) => ({
    url: `${base}/insights/${post.slug}`,
    lastModified: new Date(post.date)
  }));

  return [...pages, ...posts];
}
