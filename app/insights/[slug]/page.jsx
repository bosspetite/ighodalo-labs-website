import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageIntro from '../../components/PageIntro';
import PageSection from '../../components/PageSection';
import ClosingCTA from '../../components/ClosingCTA';
import { pageMetadata } from '../../../lib/site.mjs';
import { INSIGHTS } from '../../../lib/studio-content.mjs';

export function generateStaticParams() {
  return INSIGHTS.map((p) => ({ slug: p.slug }));
}

/* Next 16 passes params as a promise to both of these. */
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = INSIGHTS.find((p) => p.slug === slug);
  if (!post) return pageMetadata({ title: 'Insights', description: 'Notes from inside the studio.', path: '/insights' });
  return pageMetadata({ title: post.title, description: post.summary, path: `/insights/${post.slug}` });
}

export default async function InsightPost({ params }) {
  const { slug } = await params;
  const post = INSIGHTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    author: { '@type': 'Organization', name: 'Ighodalo Labs' },
    publisher: { '@type': 'Organization', name: 'Ighodalo Labs' }
  };

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <PageIntro eyebrow={`Insights · ${post.dateLabel}`} title={post.title}>
        <p>{post.summary}</p>
      </PageIntro>

      <PageSection ground="milk">
        <style>{`
          .ip-body {
            max-width: 720px;
          }

          .ip-body p {
            margin: 0 0 22px;
            font-family: 'Hanken Grotesk', Arial, sans-serif;
            font-size: clamp(16.5px, 1.2vw, 18.5px);
            line-height: 1.72;
            color: var(--pg-body);
          }

          .ip-body p:first-child {
            font-size: clamp(18px, 1.4vw, 21px);
            line-height: 1.62;
            color: var(--pg-heading);
          }

          .ip-foot {
            margin-top: clamp(36px, 4.5vw, 52px);
            padding-top: 24px;
            border-top: 1px solid var(--pg-hair);
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 18px;
            flex-wrap: wrap;
          }

          .ip-reading {
            font: 500 12.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.06em;
            color: var(--pg-body);
          }

          .ip-back {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            min-height: 44px;
            font: 600 12.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: var(--pg-heading);
            text-decoration: none;
            border-bottom: 1px solid rgba(24, 58, 55, 0.3);
            transition: color 220ms ease, border-color 220ms ease;
          }

          .ip-back:hover {
            color: var(--gold-text);
            border-color: var(--gold-text);
          }
        `}</style>

        <div className="ip-body">
          {post.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="ip-foot">
          <span className="ip-reading">{post.readingTime}</span>
          <Link className="ip-back" href="/insights">
            <span aria-hidden="true">←</span>
            <span>All insights</span>
          </Link>
        </div>
      </PageSection>

      <ClosingCTA
        eyebrow="Build with us"
        title="Building something in Africa?"
        body="Founder intake reopens in January 2027. The Builders Network and partnering are open today."
      />
    </main>
  );
}
