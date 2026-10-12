import Link from 'next/link';
import PageIntro from '../components/PageIntro';
import { pageMetadata } from '../../lib/site.mjs';
import { getIntakeMode, INTAKE_MODE_COPY } from '../../lib/intake-mode.mjs';

export const metadata = pageMetadata({
  title: 'Apply',
  description: 'Register as a founder, join the Builders Network, or partner with Ighodalo Labs.',
  path: '/apply'
});

export default function Apply() {
  const intakeMode = getIntakeMode();
  const modeCopy = INTAKE_MODE_COPY[intakeMode];

  const applicationPaths = [
    {
      num: '01',
      eyebrow: '01 / FOR FOUNDERS',
      title: 'Founder',
      summary: 'For founders and operating business owners building or scaling an African company.',
      highlight: 'A Pod shaped around your venture where there is a fit.',
      status: modeCopy?.founderStatusLabel || 'Opens January 2027',
      action: modeCopy?.founderCTA || 'Register as a founder',
      href: '/apply/start?path=founder'
    },
    {
      num: '02',
      eyebrow: '02 / FOR BUILDERS',
      title: 'Join the Builders Network.',
      summary: 'Bring hands-on capability in product, engineering, design, AI, data, growth, operations, finance, legal, research or sales. When a venture needs what you bring, we may invite you into its Venture Pod. Experienced builders may be invited to serve as Venture Architects. Builders who make a meaningful contribution can earn equity in the ventures they help build.',
      highlight: 'Contribute to Venture Pods where your capability fits. Experienced builders may be invited to serve as Venture Architects. Builders who make a meaningful contribution can earn equity in the ventures they help build. Not an employment application.',
      status: 'Rolling Intake',
      action: 'Join the Builders Network',
      href: '/apply/start?path=builder'
    },
    {
      num: '03',
      eyebrow: '03 / FOR INSTITUTIONS',
      title: 'Partner with Ighodalo Labs.',
      summary: 'Banks, companies, foundations and ecosystem organisations can partner with us through an annual sponsorship of the Studio. It strengthens our capacity to build companies. It is not an equity investment and does not buy venture outcomes.',
      highlight: 'Tell us about your organisation and we will share how partnering with us works.',
      status: 'Annual Sponsorship',
      action: 'Partner with us',
      href: '/contact?topic=partner'
    }
  ];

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
            color: var(--gold-text, #7A5F1E);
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
            margin: 0 0 12px;
          }
          .apply-path-highlight {
            font-size: 13px;
            line-height: 1.5;
            color: var(--forest, #183A37);
            background: #FFFFFF;
            border-left: 2px solid var(--gold, #B8933F);
            padding: 8px 12px;
            margin: 0;
          }
          .apply-path-status {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            margin-top: 18px;
            font: 600 11px/1 'Space Grotesk', sans-serif;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: var(--gold-text, #7A5F1E);
          }

          .apply-path-status::before {
            content: '';
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: var(--gold, #B8933F);
            flex-shrink: 0;
          }

          .apply-path-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding-top: 16px;
            margin-top: 18px;
            border-top: 1px solid var(--line, #E2E0DA);
            font: 600 13px/1 'Space Grotesk', sans-serif;
            color: var(--forest, #183A37);
          }
        `}</style>
        <div className="apply-paths-grid">
          {applicationPaths.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="apply-path-card"
            >
              <div>
                <span className="apply-path-idx">{item.eyebrow}</span>
                <h2 className="apply-path-title">{item.title}</h2>
                <p className="apply-path-summary">{item.summary}</p>
                <p className="apply-path-highlight">{item.highlight}</p>
                <span className="apply-path-status">{item.status}</span>
              </div>
              <div className="apply-path-footer">
                <span>{item.action}</span>
                <span>→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
