import Link from 'next/link';
import PageIntro from '../components/PageIntro';
import PageSection from '../components/PageSection';
import ClosingCTA from '../components/ClosingCTA';
import { pageMetadata } from '../../lib/site.mjs';
import { INSIGHTS } from '../../lib/studio-content.mjs';

export const metadata = pageMetadata({
  title: 'Insights',
  description:
    'Notes from inside the studio on company creation, evidence based venture reviews and what AI changes about the cost of proof.',
  path: '/insights'
});

export default function Insights() {
  return (
    <main id="main">
      <PageIntro eyebrow="Insights" title="Notes from inside the studio.">
        <p>
          What we are learning as we build, written plainly. No predictions about the future of anything, just
          what the work is actually teaching us.
        </p>
      </PageIntro>

      <PageSection
        ground="milk"
        eyebrow="Writing"
        title="Three to start with."
        lead="Short pieces on the ideas the studio is built on."
      >
        <style>{`
          .in-list {
            border-top: 1px solid var(--pg-hair);
          }

          .in-item {
            display: grid;
            grid-template-columns: 180px 1fr;
            gap: clamp(20px, 3vw, 40px);
            padding: 32px 0;
            border-bottom: 1px solid var(--pg-hair);
            align-items: start;
          }

          @media (max-width: 760px) {
            .in-item { grid-template-columns: 1fr; gap: 12px; padding: 26px 0; }
          }

          .in-meta {
            display: flex;
            flex-direction: column;
            gap: 6px;
          }

          .in-date {
            font: 700 11px/1.4 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: var(--gold-text);
          }

          .in-reading {
            font: 500 12.5px/1.4 'Space Grotesk', monospace, sans-serif;
            color: var(--pg-body);
          }

          .in-title {
            margin: 0 0 10px;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(21px, 2.1vw, 28px);
            font-weight: 700;
            line-height: 1.24;
            letter-spacing: -0.03em;
            color: var(--pg-heading);
            text-wrap: balance;
          }

          .in-summary {
            margin: 0 0 16px;
            max-width: 740px;
            font-size: 16px;
            line-height: 1.64;
            color: var(--pg-body);
          }

          .in-link {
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
            align-self: flex-start;
            transition: color 220ms ease, border-color 220ms ease;
          }

          .in-link:hover {
            color: var(--gold-text);
            border-color: var(--gold-text);
          }
        `}</style>

        <div className="in-list">
          {INSIGHTS.map((post) => (
            <article key={post.slug} className="in-item">
              <div className="in-meta">
                <span className="in-date">{post.dateLabel}</span>
                <span className="in-reading">{post.readingTime}</span>
              </div>
              <div>
                <h3 className="in-title">{post.title}</h3>
                <p className="in-summary">{post.summary}</p>
                <Link className="in-link" href={`/insights/${post.slug}`}>
                  <span>Read it</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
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
