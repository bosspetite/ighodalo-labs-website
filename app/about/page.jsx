import Link from 'next/link';
import Image from 'next/image';
import PageIntro from '../components/PageIntro';
import { pageMetadata } from '../../lib/site.mjs';
import { isPrelaunch } from '../../lib/intake-mode.mjs';

export const metadata = pageMetadata({
  title: 'About',
  description: 'Learn why Ighodalo Labs exists and how its AI-native, builders-first Venture Studio model strengthens companies.',
  path: '/about'
});

const builderDisciplines = [
  'Product and design',
  'Engineering and AI',
  'Operations and finance',
  'Legal and governance',
  'Sales and growth',
  'Research and sector expertise'
];

export default function About() {
  const isPre = isPrelaunch();

  return (
    <main id="main">
      <style>{`
        .about-editorial-page {
          background-color: #FFFFFF;
          color: var(--black, #1C1C1C);
          width: 100%;
          overflow-x: hidden;
        }

        /* Mission Heroic Moment */
        .about-credo-section {
          background-color: var(--warm, #F5F4F1);
          padding: 120px 0 130px;
          border-top: 1px solid var(--line, #E2E0DA);
          position: relative;
        }

        .about-credo-shell {
          max-width: var(--shell, 1200px);
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        .about-credo-eyebrow {
          font: 500 12px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0 0 32px;
        }

        .about-credo-triptych {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 72px;
          max-width: 960px;
        }

        .about-credo-line {
          font: 700 clamp(32px, 4.4vw, 56px)/1.15 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.03em;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .about-credo-line.accent {
          color: var(--gold, #B8933F);
        }

        /* Economic Dignity Detail */
        .about-dignity-block {
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: 64px;
          padding-top: 64px;
          border-top: 1px solid var(--line, #E2E0DA);
          align-items: start;
        }

        @media (max-width: 900px) {
          .about-dignity-block {
            grid-template-columns: 1fr;
            gap: 28px;
          }
        }

        .about-dignity-title {
          font: 700 clamp(24px, 2.8vw, 36px)/1.2 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.02em;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .about-dignity-text {
          font-size: clamp(16px, 1.8vw, 18px);
          line-height: 1.7;
          color: var(--graphite, #3B3F46);
          margin: 0;
        }

        /* Full Width Photographic Spread */
        .about-photo-spread {
          position: relative;
          width: 100%;
          margin: 0;
          padding: 0;
          height: clamp(360px, 50vh, 580px);
          background: #183A37;
          overflow: hidden;
        }

        .about-photo-img {
          object-fit: cover;
          width: 100%;
          height: 100%;
        }

        /* Builders First Section */
        .about-builders-section {
          padding: 120px 0 130px;
          background-color: #FFFFFF;
          border-bottom: 1px solid var(--line, #E2E0DA);
        }

        .about-builders-header {
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: 64px;
          align-items: flex-start;
          margin-bottom: 64px;
        }

        @media (max-width: 900px) {
          .about-builders-header {
            grid-template-columns: 1fr;
            gap: 24px;
          }
        }

        .about-builders-eyebrow {
          font: 500 12px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0 0 14px;
        }

        .about-builders-title {
          font: 700 clamp(32px, 3.8vw, 48px)/1.1 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.02em;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .about-builders-desc {
          font-size: clamp(16px, 1.8vw, 18px);
          line-height: 1.65;
          color: var(--graphite, #3B3F46);
          margin: 0;
        }

        .about-builders-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        @media (max-width: 768px) {
          .about-builders-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }
        }

        .about-builder-item {
          background: #FAF9F6;
          border-left: 3px solid var(--gold, #B8933F);
          padding: 20px 24px;
          display: flex;
          align-items: baseline;
          gap: 14px;
        }

        .about-builder-idx {
          font: 700 13px/1 'Space Grotesk', sans-serif;
          color: var(--gold, #B8933F);
        }

        .about-builder-label {
          font: 600 15px/1.3 'Space Grotesk', sans-serif;
          color: var(--forest, #183A37);
        }

        /* Operating Principles (Unboxed Editorial Columns) */
        .about-system-section {
          background-color: var(--warm, #F5F4F1);
          padding: 130px 0 140px;
        }

        .about-pillars-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 48px;
          margin-bottom: 72px;
        }

        @media (max-width: 900px) {
          .about-pillars-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        .about-pillar {
          display: flex;
          flex-direction: column;
          gap: 16px;
          border-top: 2px solid var(--line, #E2E0DA);
          padding-top: 28px;
        }

        .about-pillar-kicker {
          font: 600 11px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
        }

        .about-pillar-title {
          font: 700 22px/1.2 'Hanken Grotesk', sans-serif;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .about-pillar-text {
          font-size: 15px;
          line-height: 1.65;
          color: var(--graphite, #3B3F46);
          margin: 0;
        }

        /* What This Means in Practice (Editorial Close) */
        .about-practice-box {
          background: #FFFFFF;
          border-radius: 4px;
          padding: 48px;
          box-shadow: 0 4px 24px rgba(24, 58, 55, 0.04);
          display: grid;
          grid-template-columns: 240px 1fr;
          gap: 48px;
          align-items: center;
          margin-bottom: 56px;
        }

        @media (max-width: 768px) {
          .about-practice-box {
            grid-template-columns: 1fr;
            gap: 20px;
            padding: 32px 24px;
          }
        }

        .about-practice-label {
          font: 700 18px/1.2 'Space Grotesk', sans-serif;
          color: var(--forest, #183A37);
        }

        .about-practice-text {
          font-size: 15.5px;
          line-height: 1.65;
          color: var(--graphite, #3B3F46);
          margin: 0;
        }

        .about-cta-row {
          text-align: center;
        }

        .about-cta-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 18px 36px;
          background: var(--forest, #183A37);
          color: #FFFFFF;
          font: 600 14px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-decoration: none;
          border-radius: 3px;
          transition: background 0.2s ease, transform 0.15s ease;
        }

        .about-cta-btn:hover {
          background: #244d48;
          transform: translateY(-1px);
        }
      `}</style>

      <div className="about-editorial-page">
        <PageIntro
          eyebrow="About Ighodalo Labs"
          title="We build and strengthen companies."
        >
          <p>
            Ighodalo Labs is an AI-native, builders-first venture studio. We work with founders and venture leads; we do not replace them. We bring founders, builders, infrastructure, specialists, and execution together around what a particular company needs. Capital can be one pathway for a venture where the evidence supports it, not something every venture is promised.
          </p>
        </PageIntro>

        {/* Mission / Credo Section */}
        <section className="about-credo-section" aria-label="Our mission and ethos">
          <div className="about-credo-shell">
            <p className="about-credo-eyebrow">Our Mission</p>
            
            <div className="about-credo-triptych">
              <h2 className="about-credo-line">We build companies because companies create opportunities.</h2>
              <h2 className="about-credo-line">We create opportunities because opportunities create choices.</h2>
              <h2 className="about-credo-line accent">And people deserve the dignity of choice.</h2>
            </div>

            <div className="about-dignity-block">
              <div>
                <h3 className="about-dignity-title">Economic dignity means meaningful economic choice.</h3>
              </div>
              <div>
                <p className="about-dignity-text">
                  Productive companies can create places to work, learn, and build. They can create supplier demand, careers, ownership pathways, future founders, investment opportunities, and meaningful economic alternatives. No single institution creates all of that alone, but stronger companies can widen what is possible.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Photographic Spread */}
        <figure className="about-photo-spread">
          <Image
            src="/images/nigeria-carousel-03.jpg"
            alt="Collaborative session of African business operators and founders working in Lagos"
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1200px"
            className="about-photo-img"
          />
        </figure>

        {/* Builders First Section */}
        <section className="about-builders-section" aria-label="Builders-first philosophy">
          <div className="about-credo-shell">
            <div className="about-builders-header">
              <div>
                <p className="about-builders-eyebrow">Builders-First</p>
                <h2 className="about-builders-title">Builders stay close to the work.</h2>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <p className="about-builders-desc">
                  A Builder is anyone who materially contributes hands-on to creating, strengthening, operating, advancing, or commercialising a venture. The term is wider than software development.
                </p>
                <p className="about-builders-desc">
                  Value creators share in the value they help create. Ventures built with Ighodalo Labs are encouraged to keep a builder equity pool, much like an employee share option pool. Builders who make a meaningful contribution to a venture can earn equity from it. When we build a company together, we all have a reason to make it more valuable.
                </p>
              </div>
            </div>

            <div className="about-builders-grid">
              {builderDisciplines.map((item, i) => (
                <div key={item} className="about-builder-item">
                  <span className="about-builder-idx">0{i + 1}</span>
                  <span className="about-builder-label">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Operating Pillars (Unboxed Editorial Columns) */}
        <section className="about-system-section" aria-label="Studio Operating Principles">
          <div className="about-credo-shell">
            <div className="about-pillars-grid">
              <article className="about-pillar">
                <span className="about-pillar-kicker">AI-Native</span>
                <h3 className="about-pillar-title">An operating layer, not an eligibility test.</h3>
                <p className="about-pillar-text">
                  AI increases leverage across research, diagnosis, strategy, company design, product and service work, operations, finance, data, sales, marketing, documentation, governance support, monitoring, decisions, and institutional learning. Human judgment and accountability remain essential.
                </p>
              </article>

              <article className="about-pillar">
                <span className="about-pillar-kicker">Venture Pods</span>
                <h3 className="about-pillar-title">Capability shaped around the company.</h3>
                <p className="about-pillar-text">
                  Venture Pods are multidisciplinary execution units. Their composition changes with the work, bringing together only the capabilities a company needs at that time.
                </p>
              </article>

              <article className="about-pillar">
                <span className="about-pillar-kicker">How Ventures Progress</span>
                <h3 className="about-pillar-title">Prospect. Explore. Build. Scale.</h3>
                <p className="about-pillar-text">
                  We explore whether a venture deserves a bounded experiment, build the evidence, and review every active venture at least every 90 days. When the evidence is strong, the venture graduates to Scale and more capability moves into its own team. Independence is a positive outcome.
                </p>
              </article>
            </div>

            {/* What This Means in Practice */}
            <div className="about-practice-box">
              <div className="about-practice-label">
                What this means in practice
              </div>
              <p className="about-practice-text">
                We are not a generic software agency, a charity programme, or an advisory-only incubator. We do not require every venture to be an AI company, and we do not promise that every venture succeeds. We bring structure and hands-on execution to the serious work of company building.
              </p>
            </div>

            <div className="about-cta-row">
              <Link className="about-cta-btn" href="/apply/start?path=founder">
                {isPre ? 'Register interest →' : 'Apply →'}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
