import Link from 'next/link';
import Image from 'next/image';
import PageIntro from '../components/PageIntro';
import { pageMetadata } from '../../lib/site.mjs';
import { isPrelaunch } from '../../lib/intake-mode.mjs';
import { POD_SKILLS } from '../../lib/studio-content.mjs';

export const metadata = pageMetadata({
  title: 'About',
  description: 'Learn why Ighodalo Labs exists and how its AI-native, builders-first Venture Studio model strengthens companies.',
  path: '/about'
});

/*
  This page used to list six disciplines of its own invention: "Product and
  design", "Engineering and AI" and so on. Company Profile page 10 says a Pod
  draws from twelve named skills, and /ventures and /builders both show those
  twelve. Three pages, two different answers. It now reads the same list the
  rest of the site reads.
*/

export default function About() {
  const isPre = isPrelaunch();

  return (
    <main id="main">
      <style>{`
        .about-editorial-page {
          background-color: #F5F4F1;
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
          color: var(--gold-text, #7A5F1E);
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
          color: var(--gold-text, #7A5F1E);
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
        /*
          The band used to be a fixed height, which made it 1440 by 450 on a
          desktop, a ratio of 3.2 to 1. The photograph is 1.5 to 1, so cover
          threw away 53 per cent of its height and left a letterbox slice
          with the scene cut out of it.

          The band now takes a ratio instead of a height, so it is shaped
          around the picture rather than the other way round. 2 to 1 on
          desktop shows three quarters of the photograph and still fits on a
          laptop screen in one go. Showing all of it would mean a 960px band
          at 1440 wide, taller than most screens, so you would have to scroll
          through the picture to see it, which is not an improvement.
        */
        .about-photo-spread {
          position: relative;
          width: 100%;
          margin: 0;
          padding: 0;
          height: auto;
          aspect-ratio: 2 / 1;
          max-height: 760px;
          background: #183A37;
          --gold-text: #C9A54E;
          overflow: hidden;
        }

        /*
          The photograph is 2.29 to 1, very wide. The fixed height made the
          window roughly square on a phone, 390 by 450, so cover had to
          enlarge the picture and show a narrow slice down the middle. Almost
          none of the scene survived. Letting the box take the shape of the
          picture keeps it readable: the crop drops from most of the width to
          23 per cent, and nothing is lost vertically.
        */
        /*
          On a phone the band is narrow, so height is cheap. 3 to 2 is the
          photograph's own ratio, which means nothing at all is cropped here.
        */
        @media (max-width: 760px) {
          .about-photo-spread {
            aspect-ratio: 3 / 2;
            max-height: none;
            max-width: 100%;
          }
        }

        .about-photo-img {
          object-fit: cover;
          width: 100%;
          height: 100%;
        }

        /* Builders First Section */
        .about-builders-section {
          padding: 120px 0 130px;
          background-color: #EDEBE6;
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
          color: var(--gold-text, #7A5F1E);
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
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .about-builder-item {
          border: 1px solid rgba(245, 244, 241, 0.26);
          border-radius: 3px;
          padding: 9px 13px;
          font: 600 13px/1.3 'Space Grotesk', monospace, sans-serif;
          letter-spacing: 0.02em;
          color: rgba(245, 244, 241, 0.92);
        }

        /* Operating Principles (Unboxed Editorial Columns) */
        .about-system-section {
          background-color: #183A37;
          --gold-text: #C9A54E;
          color: #F5F4F1;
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
          border-top: 2px solid rgba(245, 244, 241, 0.32);
          padding-top: 28px;
        }

        .about-pillar-kicker {
          font: 600 11px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold-text, #7A5F1E);
        }

        .about-pillar-title {
          font: 700 22px/1.2 'Hanken Grotesk', sans-serif;
          color: #F5F4F1;
          margin: 0;
        }

        .about-pillar-text {
          font-size: 15px;
          line-height: 1.65;
          color: rgba(245, 244, 241, 0.80);
          margin: 0;
        }

        /* What This Means in Practice (Editorial Close) */
        /*
          This was a warm white card sitting on the green ground, 48px of
          padding and a two column split that collapsed to a cramped box on a
          phone. It read as something pasted onto the page. The statement now
          sits directly on the ground under a rule, like every other block.
        */
        .about-practice-box {
          display: grid;
          grid-template-columns: 240px 1fr;
          gap: clamp(20px, 3vw, 48px);
          border-top: 2px solid rgba(245, 244, 241, 0.32);
          padding-top: 24px;
          margin-bottom: 56px;
        }

        @media (max-width: 768px) {
          .about-practice-box {
            grid-template-columns: 1fr;
            gap: 12px;
          }
        }

        .about-pillar-link {
          align-self: flex-start;
          margin-top: 4px;
          font: 700 11px/1.3 'Space Grotesk', monospace, sans-serif;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #C9A54E;
          text-decoration: none;
          border-bottom: 1px solid rgba(201, 165, 78, 0.45);
          padding-block: 15px;
          margin-block: -15px 4px;
        }

        .about-pillar-link:hover,
        .about-pillar-link:focus-visible {
          border-bottom-color: #C9A54E;
        }

        .about-practice-label {
          font: 700 11px/1.3 'Space Grotesk', monospace, sans-serif;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #C9A54E;
        }

        .about-practice-text {
          font-size: 16px;
          line-height: 1.62;
          color: rgba(245, 244, 241, 0.88);
          margin: 0;
        }

        /*
          From the Company Profile: the long-term north star and how the studio
          is funded. Both were missing from the site entirely, which left the
          About page describing how the studio works but not where it is going
          or who pays for it.
        */
        .about-horizon {
          display: grid;
          grid-template-columns: minmax(0, 320px) minmax(0, 1fr);
          gap: clamp(28px, 4vw, 56px);
          align-items: start;
          padding-top: 36px;
          margin-bottom: 48px;
          border-top: 2px solid rgba(245, 244, 241, 0.28);
        }

        @media (max-width: 860px) {
          .about-horizon { grid-template-columns: 1fr; gap: 24px; }
        }

        .about-horizon-kicker {
          display: block;
          margin-bottom: 14px;
          font: 700 11.5px/1 'Space Grotesk', monospace, sans-serif;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #C9A54E;
        }

        .about-horizon-figure {
          font-family: 'Hanken Grotesk', -apple-system, sans-serif;
          font-size: clamp(52px, 6vw, 76px);
          font-weight: 700;
          line-height: 0.95;
          letter-spacing: -0.045em;
          color: #C9A54E;
          font-variant-numeric: tabular-nums;
        }

        .about-horizon-lead {
          margin: 14px 0 0;
          font-size: clamp(17px, 1.5vw, 21px);
          line-height: 1.45;
          font-weight: 600;
          letter-spacing: -0.015em;
          color: #F5F4F1;
        }

        .about-horizon-caveat {
          margin: 12px 0 0;
          font-size: 15px;
          line-height: 1.6;
          color: rgba(245, 244, 241, 0.74);
        }

        /* Six statements, ruled like a ledger rather than caged in cells. */
        .about-horizon-list {
          margin: 0;
          padding: 0;
          list-style: none;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          column-gap: clamp(24px, 3.2vw, 52px);
        }

        @media (max-width: 620px) {
          .about-horizon-list { grid-template-columns: 1fr; }
        }

        .about-horizon-list li {
          padding: 14px 0 15px;
          border-top: 1px solid rgba(245, 244, 241, 0.16);
          font-size: 14.5px;
          line-height: 1.5;
          color: rgba(245, 244, 241, 0.88);
          min-width: 0;
        }

        .about-funding {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: clamp(22px, 3vw, 44px);
          border-top: 2px solid rgba(245, 244, 241, 0.32);
          padding-top: 26px;
          margin-bottom: 56px;
        }

        .about-funding-cell {
          display: flex;
          flex-direction: column;
          gap: 9px;
          min-width: 0;
          padding-left: clamp(16px, 2vw, 30px);
          border-left: 1px solid rgba(245, 244, 241, 0.16);
        }

        .about-funding-cell:first-child {
          padding-left: 0;
          border-left: none;
        }

        @media (max-width: 860px) {
          .about-funding { grid-template-columns: 1fr; gap: 0; }
          .about-funding-cell {
            padding: 22px 0 0;
            border-left: none;
            border-top: 1px solid rgba(245, 244, 241, 0.16);
          }
          .about-funding-cell:first-child { border-top: none; padding-top: 4px; }
        }

        .about-funding-label {
          font: 700 10.5px/1 'Space Grotesk', monospace, sans-serif;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #C9A54E;
        }

        .about-funding-head {
          font-family: 'Hanken Grotesk', -apple-system, sans-serif;
          font-size: 18px;
          font-weight: 700;
          line-height: 1.3;
          letter-spacing: -0.02em;
          color: #F5F4F1;
        }

        .about-funding-text {
          margin: 0;
          font-size: 14.5px;
          line-height: 1.6;
          color: rgba(245, 244, 241, 0.82);
        }

        .about-cta-row {
          text-align: center;
        }

        .about-cta-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 18px 36px;
          background: #B8933F;
          color: #102C2B;
          border: 1px solid #B8933F;
          font: 600 14px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-decoration: none;
          border-radius: 3px;
          transition: background 0.2s ease, color 0.2s ease,
                      border-color 0.2s ease, transform 0.15s ease;
        }

        .about-cta-btn:hover {
          background: #F5F4F1;
          color: #183A37;
          border-color: #F5F4F1;
          transform: translateY(-1px);
        }
      `}</style>

      <div className="about-editorial-page">
        <PageIntro
          eyebrow="About Ighodalo Labs"
          title="We build and strengthen companies."
        >
          <p>
            Ighodalo Labs is an AI-native, builders-first venture studio based in Ibadan, Nigeria. It works with
            founders to build and strengthen real companies, bringing builders, expertise, shared infrastructure
            and execution around whatever a particular company needs. Capital is one pathway where the evidence
            supports it, not a promise to every venture.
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
            src="/images/nigeria-carousel-04.jpg"
            alt="A working session in progress, operators and founders around the table"
            fill
            priority
            sizes="100vw"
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
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <p className="about-builders-desc">
                  A Builder is anyone who materially contributes hands-on to a venture. Wider than software development, and paid in ownership rather than only in fees.
                </p>
                <Link className="about-pillar-link" href="/builders">
                  How the Builders Network works
                </Link>
              </div>
            </div>

            <div className="about-builders-grid">
              {POD_SKILLS.map((item) => (
                <span key={item} className="about-builder-item">{item}</span>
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
                  AI carries the work. Judgment stays with people, at both ends.
                </p>
                <Link className="about-pillar-link" href="/">
                  See how that works
                </Link>
              </article>

              <article className="about-pillar">
                <span className="about-pillar-kicker">Venture Pods</span>
                <h3 className="about-pillar-title">Capability shaped around the company.</h3>
                <p className="about-pillar-text">
                  A Pod brings only what a company is short of, and that is not always more people.
                </p>
                <Link className="about-pillar-link" href="/ventures">
                  See a Pod assembled
                </Link>
              </article>

              <article className="about-pillar">
                <span className="about-pillar-kicker">How Ventures Progress</span>
                <h3 className="about-pillar-title">Prospect. Explore. Build. Scale.</h3>
                <p className="about-pillar-text">
                  Evidence decides, at least every 90 days. Independence is the good outcome.
                </p>
                <Link className="about-pillar-link" href="/how-it-works">
                  The four stages
                </Link>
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

            <div className="about-horizon">
              <div>
                <span className="about-horizon-kicker">The long term north star</span>
                <span className="about-horizon-figure">100,000</span>
                <p className="about-horizon-lead">
                  Infrastructure capable of giving 100,000 African ventures a fair chance to prove themselves
                  at the same time.
                </p>
                <p className="about-horizon-caveat">
                  Not 100,000 full time consulting engagements. That number is only reachable as infrastructure.
                </p>
              </div>

              <ul className="about-horizon-list">
                <li>Shared infrastructure is reused</li>
                <li>Early venture assessment becomes repeatable</li>
                <li>Builders move through real companies</li>
                <li>Partners expand capacity</li>
                <li>Human support goes where judgment matters most</li>
                <li>Learning compounds across ventures</li>
              </ul>
            </div>

            <div className="about-funding">
              <div className="about-funding-cell">
                <span className="about-funding-label">How the studio is funded</span>
                <span className="about-funding-head">Bootstrapped so far.</span>
                <p className="about-funding-text">
                  Self funded to this point. Funding partners are the intended main source as the studio grows:
                  governments, foundations, corporates and private capital partners.
                </p>
              </div>

              <div className="about-funding-cell">
                <span className="about-funding-label">How we are paid</span>
                <span className="about-funding-head">We only win when the companies win.</span>
                <p className="about-funding-text">
                  No traditional consultant fees. Equity participation on selected engagements instead, with terms
                  depending on the venture stage and the level of support.
                </p>
              </div>

              <div className="about-funding-cell">
                <span className="about-funding-label">What partners do not receive</span>
                <span className="about-funding-head">The ventures stay independent.</span>
                <p className="about-funding-text">
                  No automatic ownership, no automatic investment rights, and no control over whether a venture
                  ships, iterates or stops. Those decisions stay with the founder and the studio.
                </p>
              </div>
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
