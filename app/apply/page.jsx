import Link from 'next/link';
import PageIntro from '../components/PageIntro';
import { pageMetadata } from '../../lib/site.mjs';

export const metadata = pageMetadata({
  title: 'Apply',
  description: 'Choose the Founder, Builder, or Community path to build with Ighodalo Labs.',
  path: '/apply'
});

const applicationPaths = [
  {
    num: '01',
    slug: 'founder',
    audience: 'For founders',
    title: 'Founder & Venture Lead',
    summary: 'For founders, venture leads, and operating business owners building or scaling an African company.',
    bring: 'A venture, idea, product or operating business, and the commitment to lead it.',
    get: 'Work with Labs to assemble the Builders, expertise and shared infrastructure your venture needs, where there is a fit.',
    next: 'We review your venture and contact you if there may be a fit.',
    cta: 'Start founder application',
    featured: true
  },
  {
    num: '02',
    slug: 'builder',
    audience: 'For builders',
    title: 'Hands-on Builder & Operator',
    summary: 'For engineers, interface designers, product architects, data leads, and commercial operators who want to join our Builder Pool and contribute to ventures.',
    bring: 'Hands-on capability, experience and the time you can commit.',
    get: 'Matching to venture Pods where your capability fits. Not an employment application.',
    next: 'We review capability and availability for relevant opportunities. Joining does not guarantee placement.',
    cta: 'Join the Builder Pool'
  },
  {
    num: '03',
    slug: 'community',
    audience: 'For partners',
    title: 'Community & Ecosystem Partner',
    summary: 'For talent ecosystems, domain specialist networks, and distribution partners who want to strengthen ventures built with the Studio.',
    bring: 'A network, organisation, sector expertise or market access.',
    get: 'Practical collaboration with the Studio and the ventures it supports.',
    next: 'We review what you bring and contact you where there is a practical way to collaborate.',
    cta: 'Start partner application'
  }
];

export default function Apply() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="Apply"
        title="Choose how you want to build with us."
      >
        <p>
          We review the venture, capability, or strategic connection you bring. You do not need to fit a single starting point.
        </p>
      </PageIntro>

      <section className="apply-path-section">
        <style>{`
          .apply-path-section {
            background-color: var(--warm, #F5F4F1);
            padding: 80px 0 120px;
          }
          .apply-paths-grid {
            max-width: var(--shell, 1200px);
            margin: 0 auto;
            padding: 0 24px;
            display: grid;
            grid-template-columns: 1.15fr 1fr 1fr;
            gap: 24px;
            align-items: stretch;
          }
          @media (max-width: 1000px) {
            .apply-paths-grid {
              grid-template-columns: 1fr;
              gap: 16px;
            }
          }
          .apply-path-card {
            position: relative;
            background: #FFFFFF;
            border-radius: 4px;
            padding: 36px 32px 28px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 28px;
            text-decoration: none;
            color: inherit;
            border: 1px solid rgba(24, 58, 55, 0.14);
            box-shadow: 0 4px 20px rgba(24, 58, 55, 0.04);
            transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
            overflow: hidden;
          }
          .apply-path-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 3px;
            background: var(--accent, var(--gold, #B8933F));
          }
          .apply-path-card:hover {
            transform: translateY(-3px);
            border-color: var(--forest, #183A37);
            box-shadow: 0 16px 36px rgba(24, 58, 55, 0.1);
          }
          .apply-path-card.is-featured {
            background: var(--forest, #183A37);
            color: var(--warm, #F5F4F1);
            border-color: var(--forest, #183A37);
          }
          .apply-path-idx {
            font: 600 12px/1 'Space Grotesk', sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: var(--gold-ink, #8A6A22);
          }
          .is-featured .apply-path-idx {
            color: var(--gold-soft, #D8C89C);
          }
          .apply-path-title {
            font: 700 clamp(22px, 2.2vw, 26px)/1.15 'Hanken Grotesk', sans-serif;
            color: var(--forest, #183A37);
            margin: 10px 0 12px;
          }
          .is-featured .apply-path-title {
            color: var(--warm, #F5F4F1);
          }
          .apply-path-summary {
            font-size: 14.5px;
            line-height: 1.6;
            color: var(--graphite, #3B3F46);
            margin: 0;
          }
          .is-featured .apply-path-summary {
            color: rgba(245, 244, 241, 0.8);
          }
          .apply-path-exchange {
            margin: 22px 0 0;
            display: grid;
            gap: 14px;
          }
          .apply-path-exchange dt {
            font: 600 11px/1.2 'Space Grotesk', sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: var(--gold-ink, #8A6A22);
            margin: 0 0 4px;
          }
          .is-featured .apply-path-exchange dt {
            color: var(--gold-soft, #D8C89C);
          }
          .apply-path-exchange dd {
            margin: 0;
            font-size: 14.5px;
            line-height: 1.5;
            color: var(--forest, #183A37);
            font-weight: 600;
          }
          .is-featured .apply-path-exchange dd {
            color: var(--warm, #F5F4F1);
          }
          .apply-path-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding-top: 18px;
            border-top: 1px solid rgba(24, 58, 55, 0.14);
            font: 600 14px/1 'Space Grotesk', sans-serif;
            color: var(--forest, #183A37);
          }
          .is-featured .apply-path-footer {
            border-top-color: rgba(245, 244, 241, 0.2);
            color: var(--warm, #F5F4F1);
          }
          .apply-path-arrow {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 34px;
            height: 34px;
            border-radius: 3px;
            border: 1px solid currentColor;
            font-size: 16px;
            transition: transform 0.25s ease, background 0.25s ease, color 0.25s ease;
          }
          .apply-path-card:hover .apply-path-arrow {
            transform: translateX(3px);
            background: var(--forest, #183A37);
            color: var(--warm, #F5F4F1);
          }
          .is-featured:hover .apply-path-arrow {
            background: var(--warm, #F5F4F1);
            color: var(--forest, #183A37);
          }
        `}</style>
        <div className="apply-paths-grid">
          {applicationPaths.map((item, index) => (
            <Link
              key={item.slug}
              href={`/apply/start?path=${item.slug}`}
              className={`apply-path-card ${item.featured ? 'is-featured' : ''}`}
              style={{ '--accent': item.slug === 'builder' ? '#B8933F' : item.slug === 'community' ? '#3B3F46' : '#B8933F', '--reveal-delay': `${index * 90}ms` }}
              data-reveal
            >
              <div>
                <span className="apply-path-idx">{item.num} / {item.audience}</span>
                <h2 className="apply-path-title">{item.title}</h2>
                <p className="apply-path-summary">{item.summary}</p>
                <dl className="apply-path-exchange">
                  <div>
                    <dt>You bring</dt>
                    <dd>{item.bring}</dd>
                  </div>
                  <div>
                    <dt>How you participate</dt>
                    <dd>{item.get}</dd>
                  </div>
                  <div><dt>What happens next</dt><dd>{item.next}</dd></div>
                </dl>
              </div>
              <div className="apply-path-footer">
                <span>{item.cta}</span>
                <span className="apply-path-arrow" aria-hidden="true">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
