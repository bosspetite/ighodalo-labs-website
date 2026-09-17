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
    title: 'Founder & Venture Lead',
    summary: 'For founders, venture leads, and operating business owners building or scaling an African company.',
    highlight: 'A Pod shaped around your venture where there is a fit'
  },
  {
    num: '02',
    slug: 'builder',
    title: 'Hands-on Builder & Operator',
    summary: 'For engineers, interface designers, product architects, data leads, and commercial operators who want to join our Builder Pool and contribute to ventures.',
    highlight: 'Matched to venture Pods where your capability fits. Not an employment application.'
  },
  {
    num: '03',
    slug: 'community',
    title: 'Community & Ecosystem Partner',
    summary: 'For talent ecosystems, domain specialist networks, and distribution partners who want to strengthen ventures built with the Studio.',
    highlight: 'Practical collaboration with the Studio and its ventures'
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
            grid-template-columns: repeat(3, 1fr);
            gap: 24px;
          }
          @media (max-width: 900px) {
            .apply-paths-grid {
              grid-template-columns: 1fr;
              gap: 16px;
            }
          }
          .apply-path-card {
            background: #FFFFFF;
            border-radius: 4px;
            padding: 40px 32px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 24px;
            text-decoration: none;
            color: inherit;
            border: 1px solid var(--line, #E2E0DA);
            box-shadow: 0 4px 20px rgba(24, 58, 55, 0.04);
            transition: transform 0.2s ease, border-color 0.2s ease;
          }
          .apply-path-card:hover {
            transform: translateY(-2px);
            border-color: var(--forest, #183A37);
          }
          .apply-path-idx {
            font: 600 12px/1 'Space Grotesk', sans-serif;
            letter-spacing: 0.14em;
            color: var(--gold, #B8933F);
          }
          .apply-path-title {
            font: 700 24px/1.15 'Hanken Grotesk', sans-serif;
            color: var(--forest, #183A37);
            margin: 8px 0 12px;
          }
          .apply-path-summary {
            font-size: 14.5px;
            line-height: 1.6;
            color: var(--graphite, #3B3F46);
            margin: 0;
          }
          .apply-path-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding-top: 16px;
            border-top: 1px solid var(--line, #E2E0DA);
            font: 600 13px/1 'Space Grotesk', sans-serif;
            color: var(--forest, #183A37);
          }
        `}</style>
        <div className="apply-paths-grid">
          {applicationPaths.map((item) => (
            <Link
              key={item.slug}
              href={`/apply/start?path=${item.slug}`}
              className="apply-path-card"
            >
              <div>
                <span className="apply-path-idx">{item.num} / PATH</span>
                <h2 className="apply-path-title">{item.title}</h2>
                <p className="apply-path-summary">{item.summary}</p>
              </div>
              <div className="apply-path-footer">
                <span>Start application</span>
                <span>→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
