import Link from 'next/link';
import { connection } from 'next/server';
import { pageMetadata, getRuntimeEnv } from '../../lib/site.mjs';
import { BUILDER_PODS, BUILDERS_TELEGRAM_URL } from '../../lib/studio-content.mjs';
import PodsClientForm from './PodsClientForm';

export const metadata = pageMetadata({
  title: 'Builder Pods',
  description:
    'AI-Native Builder Pods for high-stakes technical execution. Fixed-scope 2 to 4 week sprints led by dedicated Senior Project Leads.',
  path: '/pods'
});

const P = BUILDER_PODS;

export default async function BuilderPodsPage() {
  await connection();
  const turnstileSiteKey = getRuntimeEnv('NEXT_PUBLIC_TURNSTILE_SITE_KEY') || getRuntimeEnv('TURNSTILE_SITE_KEY');

  return (
    <main id="main" className="pods-page">
      <style>{`
        .pods-page {
          background: #F5F4F1;
          color: #1C1C1C;
        }

        .pods-shell {
          width: min(1200px, calc(100% - clamp(28px, 6vw, 80px)));
          margin: 0 auto;
        }

        /* Section 1: Hero */
        .pods-hero {
          background: #183A37;
          color: #F5F4F1;
          padding: clamp(110px, 12vw, 156px) 0 clamp(72px, 8vw, 108px);
          border-bottom: 1px solid rgba(184, 147, 63, 0.25);
        }

        .pods-eyebrow {
          margin: 0 0 18px;
          font: 700 12px/1 'Space Grotesk', monospace, sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #C9A54E;
        }

        .pods-headline {
          margin: 0 0 22px;
          font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(36px, 5vw, 64px);
          font-weight: 800;
          line-height: 1.06;
          letter-spacing: -0.03em;
          color: #F5F4F1;
          max-width: 880px;
          text-wrap: balance;
        }

        .pods-lead {
          margin: 0 0 38px;
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: clamp(17px, 1.35vw, 20px);
          line-height: 1.65;
          color: rgba(245, 244, 241, 0.86);
          max-width: 720px;
        }

        .pods-hero-actions {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .pods-btn-gold {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 52px;
          padding: 15px 30px;
          background: #B8933F;
          color: #102C2B;
          border: 1px solid #B8933F;
          border-radius: 3px;
          font: 700 13px/1 'Space Grotesk', monospace, sans-serif;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-decoration: none;
          transition: background 240ms ease, color 240ms ease, border-color 240ms ease, transform 200ms ease;
        }

        .pods-btn-gold:hover {
          background: #F5F4F1;
          color: #183A37;
          border-color: #F5F4F1;
          transform: translateY(-1px);
        }

        .pods-btn-outline {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 52px;
          padding: 15px 28px;
          background: transparent;
          color: #F5F4F1;
          border: 1px solid rgba(245, 244, 241, 0.42);
          border-radius: 3px;
          font: 700 13px/1 'Space Grotesk', monospace, sans-serif;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-decoration: none;
          transition: border-color 240ms ease, color 240ms ease, transform 200ms ease;
        }

        .pods-btn-outline:hover {
          border-color: #C9A54E;
          color: #C9A54E;
          transform: translateY(-1px);
        }

        /* Section 2: The 5 Specialized Offerings */
        .pods-section {
          padding: clamp(68px, 8vw, 112px) 0;
          border-bottom: 1px solid rgba(24, 58, 55, 0.1);
        }

        .pods-section-white {
          background: #FFFFFF;
        }

        .pods-section-header {
          max-width: 720px;
          margin-bottom: clamp(36px, 5vw, 56px);
        }

        .pods-section-eyebrow {
          margin: 0 0 12px;
          font: 700 12px/1 'Space Grotesk', monospace, sans-serif;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #7A5F1E;
        }

        .pods-section-title {
          margin: 0 0 14px;
          font-family: 'Hanken Grotesk', -apple-system, sans-serif;
          font-size: clamp(28px, 3.4vw, 44px);
          font-weight: 800;
          line-height: 1.12;
          letter-spacing: -0.025em;
          color: #183A37;
        }

        .pods-section-lead {
          margin: 0;
          font-size: clamp(15.5px, 1.2vw, 17.5px);
          line-height: 1.65;
          color: #3B3F46;
        }

        .pods-solutions-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: clamp(18px, 2.2vw, 26px);
        }

        @media (max-width: 960px) {
          .pods-solutions-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .pods-solutions-grid {
            grid-template-columns: 1fr;
          }
        }

        .pods-solution-card {
          background: #FFFFFF;
          border: 1px solid rgba(24, 58, 55, 0.12);
          border-top: 3px solid #B8933F;
          border-radius: 4px;
          padding: clamp(24px, 2.8vw, 32px);
          display: flex;
          flex-direction: column;
          gap: 12px;
          transition: transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease;
        }

        .pods-solution-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 28px rgba(24, 58, 55, 0.06);
          border-color: rgba(24, 58, 55, 0.24);
        }

        .pods-solution-num {
          font: 700 12px/1 'Space Grotesk', monospace, sans-serif;
          letter-spacing: 0.12em;
          color: #7A5F1E;
        }

        .pods-solution-title {
          margin: 0;
          font-family: 'Hanken Grotesk', -apple-system, sans-serif;
          font-size: 21px;
          font-weight: 700;
          line-height: 1.25;
          color: #183A37;
        }

        .pods-solution-desc {
          margin: 0;
          font-size: 15px;
          line-height: 1.6;
          color: #3B3F46;
        }

        /* Section 3: Pod Delivery Model */
        .pods-model-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: clamp(24px, 3vw, 40px);
        }

        @media (max-width: 860px) {
          .pods-model-grid {
            grid-template-columns: 1fr;
          }
        }

        .pods-model-item {
          padding-top: 22px;
          border-top: 2px solid rgba(24, 58, 55, 0.18);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .pods-model-step {
          font: 700 11.5px/1 'Space Grotesk', monospace, sans-serif;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #7A5F1E;
        }

        .pods-model-title {
          margin: 0;
          font-family: 'Hanken Grotesk', -apple-system, sans-serif;
          font-size: 20px;
          font-weight: 700;
          line-height: 1.3;
          color: #183A37;
        }

        .pods-model-detail {
          margin: 0;
          font-size: 15px;
          line-height: 1.6;
          color: #3B3F46;
        }

        /* Section 4: Dual Intake */
        .pods-intake-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.85fr);
          gap: clamp(28px, 4vw, 48px);
          align-items: start;
        }

        @media (max-width: 960px) {
          .pods-intake-grid {
            grid-template-columns: 1fr;
          }
        }

        .pods-client-box {
          background: #FFFFFF;
          border: 1px solid rgba(24, 58, 55, 0.12);
          border-radius: 4px;
          padding: clamp(24px, 3.5vw, 40px);
          box-shadow: 0 4px 24px rgba(24, 58, 55, 0.04);
        }

        .pods-builder-box {
          background: #183A37;
          color: #F5F4F1;
          border-radius: 4px;
          padding: clamp(28px, 3.5vw, 40px);
          display: flex;
          flex-direction: column;
          gap: 18px;
          border-top: 3px solid #B8933F;
        }

        .pods-builder-eyebrow {
          margin: 0;
          font: 700 11.5px/1 'Space Grotesk', monospace, sans-serif;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #C9A54E;
        }

        .pods-builder-title {
          margin: 0;
          font-family: 'Hanken Grotesk', -apple-system, sans-serif;
          font-size: clamp(24px, 2.4vw, 30px);
          font-weight: 700;
          line-height: 1.2;
          color: #F5F4F1;
        }

        .pods-builder-copy {
          margin: 0;
          font-size: 15px;
          line-height: 1.65;
          color: rgba(245, 244, 241, 0.86);
        }

        .pods-builder-list {
          margin: 4px 0 8px;
          padding-left: 18px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-size: 14px;
          line-height: 1.55;
          color: rgba(245, 244, 241, 0.82);
        }

        .pods-builder-channel {
          font: 600 13px/1.4 'Space Grotesk', monospace, sans-serif;
          color: #C9A54E;
          text-decoration: none;
          border-bottom: 1px solid rgba(201, 165, 78, 0.45);
          padding-bottom: 3px;
          width: fit-content;
          transition: color 200ms ease, border-color 200ms ease;
        }

        .pods-builder-channel:hover {
          color: #F5F4F1;
          border-color: #F5F4F1;
        }
      `}</style>

      {/* Section 1: Hero */}
      <section className="pods-hero" aria-label="Builder Pods overview">
        <div className="pods-shell">
          <p className="pods-eyebrow">{P.eyebrow}</p>
          <h1 className="pods-headline">{P.headline}</h1>
          <p className="pods-lead">{P.lead}</p>
          <div className="pods-hero-actions">
            <a href="#request-pod" className="pods-btn-gold">
              <span>Request a Builder Pod</span>
              <span aria-hidden="true">→</span>
            </a>
            <a href="#builder-track" className="pods-btn-outline">
              <span>Apply as a Builder</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Section 2: The 5 Specialized Offerings */}
      <section className="pods-section" aria-label="Specialized technical solutions">
        <div className="pods-shell">
          <div className="pods-section-header">
            <p className="pods-section-eyebrow">Core Solutions</p>
            <h2 className="pods-section-title">Five high-conviction technical engagements.</h2>
            <p className="pods-section-lead">
              We do not operate as a generic agency. Builder Pods deploy exclusively on complex engineering work where studio velocity and production discipline matter.
            </p>
          </div>

          <div className="pods-solutions-grid">
            {P.solutions.map((item) => (
              <article key={item.number} className="pods-solution-card">
                <span className="pods-solution-num">{item.number}</span>
                <h3 className="pods-solution-title">{item.title}</h3>
                <p className="pods-solution-desc">{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: The Pod Delivery Model */}
      <section className="pods-section pods-section-white" aria-label="The Pod Delivery Model">
        <div className="pods-shell">
          <div className="pods-section-header">
            <p className="pods-section-eyebrow">Delivery Model</p>
            <h2 className="pods-section-title">Autonomous units. Single point of accountability.</h2>
            <p className="pods-section-lead">
              Every Builder Pod runs on the same operating discipline we use inside Ighodalo Labs ventures: small senior-led teams, AI-accelerated execution, and fixed-scope milestones.
            </p>
          </div>

          <div className="pods-model-grid">
            {P.deliveryModel.map((item) => (
              <div key={item.step} className="pods-model-item">
                <span className="pods-model-step">{item.step}</span>
                <h3 className="pods-model-title">{item.title}</h3>
                <p className="pods-model-detail">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Dual Intake Forms */}
      <section className="pods-section" id="request-pod" aria-label="Request a Builder Pod or apply as a builder">
        <div className="pods-shell">
          <div className="pods-intake-grid">
            {/* Track A: Clients */}
            <div className="pods-client-box">
              <p className="pods-section-eyebrow">Track A / Enterprise &amp; Corporate Clients</p>
              <h2 className="pods-section-title" style={{ fontSize: 'clamp(24px, 2.6vw, 34px)' }}>
                Request a Builder Pod.
              </h2>
              <p className="pods-section-lead" style={{ marginBottom: '26px' }}>
                Share your technical scope and timeline. Submissions go directly to our Senior Project Leads at{' '}
                <strong>hello@ighodalolabs.com</strong>.
              </p>
              <PodsClientForm turnstileSiteKey={turnstileSiteKey} />
            </div>

            {/* Track B: Builders */}
            <aside className="pods-builder-box" id="builder-track" aria-label="Apply for paid builder sprints">
              <p className="pods-builder-eyebrow">Track B / Builders</p>
              <h2 className="pods-builder-title">Take on paid milestone sprints.</h2>
              <p className="pods-builder-copy">
                Builders in the Ighodalo Labs network can deploy on paid, fixed-scope enterprise sprints alongside equity venture building.
              </p>
              <ul className="pods-builder-list">
                <li>Milestone-based cash compensation on 2 to 4 week sprints</li>
                <li>Work under a Senior Project Lead on production AI, data and trading systems</li>
                <li>Open to vetted engineers, designers and data specialists in our network</li>
              </ul>
              <Link href="/apply/start?path=builder&sprints=1" className="pods-btn-gold">
                <span>Apply for Paid Sprints</span>
                <span aria-hidden="true">→</span>
              </Link>
              {BUILDERS_TELEGRAM_URL ? (
                <a
                  href={BUILDERS_TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pods-builder-channel"
                >
                  Join the Builders Network Telegram Channel ↗
                </a>
              ) : null}
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
