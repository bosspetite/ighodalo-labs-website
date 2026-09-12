import Link from 'next/link';
import Image from 'next/image';
import { pageMetadata } from '../lib/site.mjs';
import VentureStateShowcase from './components/VentureStateShowcase';
import VenturePodImmersive from './components/VenturePodImmersive';
import RealWorkShowcase from './components/RealWorkShowcase';
import WhatHappensNext from './components/WhatHappensNext';

export const metadata = pageMetadata({
  title: 'We build companies',
  description: 'Ighodalo Labs brings founders, builders, and AI-enabled execution together to build and strengthen African companies.',
  path: '/'
});

const stages = [
  {
    num: '01',
    name: 'Build',
    desc: 'Assemble the team and create what is needed.'
  },
  {
    num: '02',
    name: 'Ship',
    desc: 'Put the work into the real world.'
  },
  {
    num: '03',
    name: 'Scale',
    desc: 'Use evidence to determine the right next move.'
  }
];

export default function Home() {
  return (
    <main id="main">
      <style>{`
        /* 03 How We Build (Explore · Build · Ship · Scale) */
        /* 02 Below-Hero Image Bridge */
        .hero-bridge-section {
          background-color: #FAF9F6;
          padding: 0 0 70px;
        }

        .hero-bridge-shell {
          max-width: var(--shell, 1200px);
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        .hero-bridge-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 8;
          max-height: 520px;
          border-radius: 4px;
          overflow: hidden;
          background: #183A37;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.06);
        }

        .hero-bridge-img {
          object-fit: cover;
          object-position: center 25%;
          width: 100%;
          height: 100%;
        }

        @media (max-width: 768px) {
          .hero-bridge-section {
            padding: 0;
            background-color: transparent;
          }

          .hero-bridge-shell {
            padding: 0;
            max-width: 100%;
          }

          .hero-bridge-frame {
            width: 100%;
            aspect-ratio: 3 / 2;
            height: auto;
            min-height: unset;
            max-height: none;
            border-radius: 0;
            box-shadow: none;
          }

          .hero-bridge-img {
            object-fit: cover;
            object-position: center;
            width: 100%;
            height: 100%;
          }
        }


        /* 03 How We Build (Build · Ship · Scale) */
        .home-progression-block {
          background-color: #FFFFFF;
          padding: 110px 0 120px;
          border-top: 1px solid var(--line, #E2E0DA);
        }

        .home-prog-shell {
          max-width: var(--shell, 1200px);
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        .home-prog-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 56px;
          gap: 32px;
        }

        @media (max-width: 768px) {
          .home-prog-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
            margin-bottom: 36px;
          }
        }

        .home-prog-eyebrow {
          font: 500 12px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0 0 12px;
        }

        .home-prog-title {
          font: 700 clamp(32px, 3.8vw, 44px)/1.1 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.02em;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .home-prog-link {
          font: 600 14px/1.2 'Space Grotesk', sans-serif;
          color: var(--forest, #183A37);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding-bottom: 4px;
          border-bottom: 1.5px solid var(--gold, #B8933F);
          transition: transform 0.2s ease, color 0.2s ease;
          flex-shrink: 0;
        }

        .home-prog-link:hover {
          color: var(--gold, #B8933F);
          transform: translateX(2px);
        }

        .home-prog-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 40px;
        }

        @media (max-width: 860px) {
          .home-prog-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
        }

        .home-prog-item {
          border-top: 2px solid var(--line, #E2E0DA);
          padding-top: 28px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .home-prog-num {
          font: 700 12px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.12em;
          color: var(--gold, #B8933F);
        }

        .home-prog-name {
          font: 700 clamp(22px, 2.4vw, 28px)/1.2 'Hanken Grotesk', sans-serif;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .home-prog-desc {
          font-size: 15px;
          line-height: 1.6;
          color: var(--graphite, #3B3F46);
          margin: 0;
        }

        /* 06 Why We Build (Worldview & Credo Moment) */
        .home-why-section {
          background-color: var(--warm, #F5F4F1);
          padding: 120px 0 130px;
          border-top: 1px solid var(--line, #E2E0DA);
        }

        .home-why-shell {
          max-width: var(--shell, 1200px);
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        .home-why-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 64px;
          align-items: center;
          margin-bottom: 64px;
        }

        @media (max-width: 900px) {
          .home-why-grid {
            grid-template-columns: 1fr;
            gap: 32px;
            margin-bottom: 40px;
          }
        }

        .home-why-eyebrow {
          font: 500 12px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0 0 16px;
        }

        .home-why-title {
          font: 700 clamp(36px, 4.4vw, 54px)/1.08 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.03em;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .home-why-desc {
          font-size: clamp(17px, 1.8vw, 19px);
          line-height: 1.7;
          color: var(--graphite, #3B3F46);
          margin: 0 0 24px;
        }

        .home-why-link {
          font: 600 14px/1.2 'Space Grotesk', sans-serif;
          color: var(--forest, #183A37);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding-bottom: 4px;
          border-bottom: 1.5px solid var(--gold, #B8933F);
          transition: transform 0.2s ease, color 0.2s ease;
        }

        .home-why-link:hover {
          color: var(--gold, #B8933F);
          transform: translateX(2px);
        }

        .home-why-photo {
          position: relative;
          width: 100%;
          height: clamp(340px, 40vw, 480px);
          background: #183A37;
          border-radius: 4px;
          overflow: hidden;
          margin: 0;
        }

        .home-why-img {
          object-fit: cover;
          width: 100%;
          height: 100%;
        }

        /* 07 Closing Invitation */
        .home-closing-section {
          background-color: #FFFFFF;
          padding: 130px 0 140px;
          border-top: 1px solid var(--line, #E2E0DA);
          text-align: center;
        }

        .home-closing-shell {
          max-width: 800px;
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        .home-closing-eyebrow {
          font: 500 12px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0 0 20px;
        }

        .home-closing-title {
          font: 700 clamp(36px, 4.8vw, 60px)/1.08 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.03em;
          color: var(--forest, #183A37);
          margin: 0 0 20px;
        }

        .home-closing-lead {
          font-size: clamp(17px, 1.8vw, 20px);
          line-height: 1.6;
          color: var(--graphite, #3B3F46);
          margin: 0 auto 44px;
          max-width: 600px;
        }

        .home-closing-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 24px;
          flex-wrap: wrap;
        }

        .home-closing-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 18px 38px;
          background: var(--forest, #183A37);
          color: #FFFFFF;
          font: 600 14px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-decoration: none;
          border-radius: 3px;
          transition: background 0.2s ease, transform 0.15s ease;
        }

        .home-closing-btn:hover {
          background: #244d48;
          transform: translateY(-1px);
        }

        .home-closing-link {
          font: 600 14px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.04em;
          color: var(--forest, #183A37);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 16px 8px;
          transition: color 0.2s ease, transform 0.15s ease;
        }

        .home-closing-link:hover {
          color: var(--gold, #B8933F);
          transform: translateX(2px);
        }
      `}</style>

      {/* 01 HERO */}
      <section className="hero">
        <div className="hero-architecture" aria-hidden="true">
          <div className="plane plane-a" />
          <div className="plane plane-b" />
          <div className="plane plane-c" />
          <div className="plane plane-d" />
          <div className="gold-seam" />
        </div>
        <div className="shell hero-inner">
          <div className="hero-copy">
            <p className="eyebrow on-dark"><span /> Open for applications</p>
            <h1><span>We build</span><span>companies.</span></h1>
            <p className="hero-lead">
              An AI-native, builders-first Venture Studio bringing founders, builders, and execution together to build practical African companies.
            </p>
            <p className="hero-line">
              Companies create opportunities. Opportunities create meaningful economic choice.
            </p>
            <div className="actions">
              <Link className="button button-light" href="/apply/start?path=founder">
                Apply as a founder
              </Link>
              <Link className="text-link on-dark-link" href="/how-it-works">
                See how it works <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BELOW-HERO CINEMATIC MOMENT */}
      <section className="hero-bridge-section" aria-label="African software engineers and builders in studio workspace">
        <div className="hero-bridge-shell">
          <div className="hero-bridge-frame">
            <Image
              src="/images/studio-builders-workspace.jpg"
              alt="African software engineers and technical operators collaborating on product architecture in a studio workspace"
              fill
              priority
              unoptimized
              className="hero-bridge-img"
              sizes="(max-width: 1200px) 100vw, 1200px"
            />
          </div>
        </div>
      </section>

      {/* 02 WHERE IS YOUR VENTURE TODAY? (Signature Recovered Interaction) */}
      <VentureStateShowcase />

      {/* 03 HOW WE BUILD (Build · Ship · Scale) */}
      <section className="home-progression-block" aria-label="Studio Progression">
        <div className="home-prog-shell">
          <div className="home-prog-header">
            <div>
              <p className="home-prog-eyebrow">How We Build</p>
              <h2 className="home-prog-title">Build. Ship. Scale.</h2>
            </div>
            <Link className="home-prog-link" href="/how-it-works">
              Explore the complete process <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="home-prog-grid">
            {stages.map((stage) => (
              <article key={stage.num} className="home-prog-item">
                <span className="home-prog-num">{stage.num} Stage</span>
                <h3 className="home-prog-name">{stage.name}</h3>
                <p className="home-prog-desc">{stage.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 04 WHAT THE POD BRINGS TO THE WORK (Dynamic Venture Pod Assembly) */}
      <VenturePodImmersive />

      {/* 05 REAL WORK / PROOF (High Alpha Style Anonymous Editorial Showcase) */}
      <RealWorkShowcase />

      {/* 06 THE HORIZON: Evidence opens the right path */}
      <WhatHappensNext />

      {/* 07 WHY IGHODALO LABS EXISTS (Worldview & Credo) */}
      <section className="home-why-section" aria-label="Why Ighodalo Labs exists">
        <div className="home-why-shell">
          <div className="home-why-grid">
            <div>
              <p className="home-why-eyebrow">Why We Build</p>
              <h2 className="home-why-title">Great ideas are everywhere. Execution is rare.</h2>
            </div>
            <div>
              <p className="home-why-desc">
                We build companies because companies create opportunities. We create opportunities because opportunities create choices. And people deserve the dignity of choice.
              </p>
              <Link className="home-why-link" href="/about">
                Read our ethos and origin <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <figure className="home-why-photo">
            <Image
              src="/images/lagos-strategy-final.jpg"
              alt="Founders and operators in collaborative venture strategy session in Lagos"
              fill
              priority
              unoptimized
              className="home-why-img"
              sizes="(max-width: 1200px) 100vw, 1200px"
            />
          </figure>
        </div>
      </section>

      {/* 07 CLOSING INVITATION */}
      <section className="home-closing-section" id="closing" aria-label="Founder invitation">
        <div className="home-closing-shell">
          <p className="home-closing-eyebrow">The Next Company</p>
          <h2 className="home-closing-title">Have something worth building?</h2>
          <p className="home-closing-lead">
            We bring the team, operational structure, and execution alongside you.
          </p>
          <div className="home-closing-actions">
            <Link className="home-closing-btn" href="/apply/start?path=founder">
              Apply as a founder
            </Link>
            <Link className="home-closing-link" href="/contact">
              Talk to us <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
