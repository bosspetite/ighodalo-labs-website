import Image from 'next/image';
import Link from 'next/link';
import PageIntro from '../components/PageIntro';
import PageSection from '../components/PageSection';
import ClosingCTA from '../components/ClosingCTA';
import { pageMetadata } from '../../lib/site.mjs';
import { FOUNDERS_BUFFET } from '../../lib/studio-content.mjs';

export const metadata = pageMetadata({
  title: 'Events',
  description:
    'The Founders Buffet, Saturday 7 November 2026 in Ibadan. Ten founders pitch live to a room of partners, builders and operators. Real food. Honest feedback.',
  path: '/events'
});

const E = FOUNDERS_BUFFET;

export default function Events() {
  return (
    <main id="main" className="events-page">
      <PageIntro eyebrow="Events" title="Where the room matters as much as the room's agenda.">
        <p>
          Company building is a contact sport. We run events so founders, builders and partners are in the
          same place at the same time, which is the one thing the ecosystem is usually missing.
        </p>
      </PageIntro>

      {/* Hero Festival Stage (Dark Forest & Gold #102C2B) */}
      <section className="ev-hero-dark-stage" aria-label="The Founders Buffet Overview">
        <style>{`
          .ev-hero-dark-stage {
            background-color: #102C2B;
            color: #F5F4F1;
            padding: clamp(56px, 7vw, 92px) 0 clamp(64px, 8vw, 100px);
            position: relative;
            overflow: hidden;
            border-bottom: 1px solid rgba(184, 147, 63, 0.28);
          }

          /* Ambient Gold & Forest Glow */
          .ev-hero-dark-stage::before {
            content: '';
            position: absolute;
            top: -120px;
            right: -100px;
            width: clamp(340px, 45vw, 650px);
            height: clamp(340px, 45vw, 650px);
            background: radial-gradient(circle, rgba(184, 147, 63, 0.18) 0%, transparent 68%);
            pointer-events: none;
            z-index: 1;
          }

          .ev-hero-dark-stage::after {
            content: '';
            position: absolute;
            bottom: -140px;
            left: -100px;
            width: clamp(300px, 40vw, 550px);
            height: clamp(300px, 40vw, 550px);
            background: radial-gradient(circle, rgba(33, 73, 69, 0.4) 0%, transparent 70%);
            pointer-events: none;
            z-index: 1;
          }

          .ev-hero-shell {
            width: min(1280px, calc(100% - clamp(32px, 6vw, 80px)));
            margin: 0 auto;
            position: relative;
            z-index: 2;
          }

          .ev-top-indicators {
            display: flex;
            align-items: center;
            gap: 14px;
            flex-wrap: wrap;
            margin-bottom: 24px;
          }

          .ev-live-pill {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 7px 16px;
            background: rgba(184, 147, 63, 0.18);
            border: 1px solid rgba(184, 147, 63, 0.5);
            border-radius: 999px;
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.13em;
            text-transform: uppercase;
            color: #C9A54E;
          }

          .ev-pulse-dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: #B8933F;
            box-shadow: 0 0 10px #B8933F;
            animation: evPulse 2s infinite ease-in-out;
          }

          @keyframes evPulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.4; transform: scale(0.85); }
          }

          .ev-date-chip {
            font: 600 12.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.08em;
            color: rgba(245, 244, 241, 0.75);
            text-transform: uppercase;
          }

          /* Two-Column Split Layout */
          .ev-hero-grid {
            display: grid;
            grid-template-columns: minmax(0, 1.25fr) minmax(320px, 0.95fr);
            gap: clamp(36px, 5vw, 68px);
            align-items: center;
            margin-bottom: 48px;
          }

          @media (max-width: 960px) {
            .ev-hero-grid {
              grid-template-columns: 1fr;
              gap: 40px;
            }
          }

          .ev-hero-headline {
            margin: 0 0 8px;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(40px, 5.2vw, 68px);
            font-weight: 700;
            line-height: 1.05;
            letter-spacing: -0.035em;
            color: #FFFFFF;
          }

          .ev-hero-headline em {
            font-style: italic;
            color: #C9A54E;
            font-weight: 600;
          }

          .ev-hero-sub {
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(20px, 2.4vw, 28px);
            font-weight: 600;
            font-style: italic;
            color: #E5C378;
            margin: 0 0 20px;
            letter-spacing: -0.015em;
          }

          .ev-hero-summary {
            font-size: clamp(16px, 1.8vw, 18px);
            line-height: 1.6;
            color: rgba(245, 244, 241, 0.88);
            margin: 0 0 28px;
            max-width: 620px;
          }

          /* Dark Mode Logistics Strip */
          .ev-dark-meta-strip {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
            padding: 20px 24px;
            background: rgba(24, 58, 55, 0.6);
            border: 1px solid rgba(184, 147, 63, 0.28);
            border-left: 4px solid #B8933F;
            border-radius: 4px;
            margin-bottom: 30px;
            backdrop-filter: blur(8px);
          }

          @media (max-width: 540px) {
            .ev-dark-meta-strip {
              grid-template-columns: 1fr;
              gap: 14px;
            }
          }

          .ev-dark-meta-item {
            display: flex;
            flex-direction: column;
            gap: 4px;
          }

          .ev-dark-meta-label {
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: #C9A54E;
          }

          .ev-dark-meta-val {
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 16px;
            font-weight: 700;
            line-height: 1.25;
            color: #FFFFFF;
          }

          .ev-dark-meta-note {
            font-size: 12.5px;
            line-height: 1.4;
            color: rgba(245, 244, 241, 0.7);
          }

          /* Action Bar */
          .ev-action-bar {
            display: flex;
            align-items: center;
            gap: 22px;
            flex-wrap: wrap;
            margin-bottom: 24px;
          }

          .ev-hero-btn-primary {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            min-height: 54px;
            padding: 16px 40px;
            background: #B8933F;
            color: #102C2B;
            border: 1px solid #B8933F;
            border-radius: 2px;
            font: 700 14px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            text-decoration: none;
            box-shadow: 0 6px 20px rgba(184, 147, 63, 0.35);
            transition: all 260ms cubic-bezier(0.16, 1, 0.3, 1);
          }

          .ev-hero-btn-primary:hover {
            background: #FFFFFF;
            color: #102C2B;
            border-color: #FFFFFF;
            box-shadow: 0 8px 26px rgba(255, 255, 255, 0.3);
            transform: translateY(-2px);
          }

          .ev-hero-btn-primary .btn-arrow {
            font-size: 16px;
            transition: transform 200ms ease;
          }

          .ev-hero-btn-primary:hover .btn-arrow {
            transform: translate(3px, -3px);
          }

          .ev-hero-text-link {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font: 600 13px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.08em;
            color: rgba(245, 244, 241, 0.85);
            text-decoration: none;
            border-bottom: 1px solid rgba(184, 147, 63, 0.5);
            padding-bottom: 3px;
            transition: all 200ms ease;
          }

          .ev-hero-text-link:hover {
            color: #C9A54E;
            border-color: #C9A54E;
          }

          .ev-hero-pills {
            display: flex;
            align-items: center;
            gap: 18px;
            flex-wrap: wrap;
            font-size: 13px;
            color: rgba(245, 244, 241, 0.7);
          }

          .ev-pill-item {
            display: inline-flex;
            align-items: center;
            gap: 6px;
          }

          .ev-pill-item span {
            color: #C9A54E;
            font-weight: 700;
          }

          /* Hero Visual Showcase Card */
          .ev-hero-media-card {
            background: rgba(24, 58, 55, 0.85);
            border: 1px solid rgba(184, 147, 63, 0.35);
            border-radius: 6px;
            overflow: hidden;
            box-shadow: 0 16px 40px rgba(0, 0, 0, 0.35);
            display: flex;
            flex-direction: column;
          }

          .ev-media-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 13px 20px;
            background: #183A37;
            border-bottom: 1px solid rgba(184, 147, 63, 0.2);
          }

          .ev-media-badge {
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: #C9A54E;
          }

          .ev-media-cap {
            font: 600 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.08em;
            color: rgba(245, 244, 241, 0.7);
          }

          .ev-media-img-wrap {
            position: relative;
            width: 100%;
            aspect-ratio: 1 / 1;
            overflow: hidden;
            background: #0D2220;
          }

          .ev-media-img {
            object-fit: cover;
            width: 100%;
            height: 100%;
            transition: transform 400ms ease;
          }

          .ev-hero-media-card:hover .ev-media-img {
            transform: scale(1.02);
          }

          .ev-media-caption {
            padding: 18px 22px;
            background: rgba(24, 58, 55, 0.95);
            border-top: 1px solid rgba(184, 147, 63, 0.2);
          }

          .ev-media-caption p {
            margin: 0;
            font-size: 13.5px;
            line-height: 1.5;
            color: rgba(245, 244, 241, 0.82);
          }

          .ev-media-caption strong {
            color: #FFFFFF;
          }

          /* 4 Pillars Under Hero */
          .ev-hero-pillars-grid {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 20px;
            margin-top: 10px;
          }

          @media (max-width: 960px) {
            .ev-hero-pillars-grid {
              grid-template-columns: repeat(2, 1fr);
            }
          }

          @media (max-width: 580px) {
            .ev-hero-pillars-grid {
              grid-template-columns: 1fr;
            }
          }

          .ev-hero-pillar-box {
            background: rgba(24, 58, 55, 0.45);
            border: 1px solid rgba(184, 147, 63, 0.22);
            border-radius: 4px;
            padding: 24px 20px;
            display: flex;
            flex-direction: column;
            gap: 12px;
            backdrop-filter: blur(6px);
            transition: all 220ms ease;
          }

          .ev-hero-pillar-box:hover {
            border-color: #B8933F;
            transform: translateY(-2px);
            background: rgba(24, 58, 55, 0.7);
          }

          .ev-pillar-num {
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            color: #C9A54E;
            text-transform: uppercase;
          }

          .ev-hero-pillar-box h3 {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 19px;
            font-weight: 700;
            line-height: 1.25;
            color: #FFFFFF;
            letter-spacing: -0.01em;
          }

          .ev-hero-pillar-box p {
            margin: 0;
            font-size: 14px;
            line-height: 1.55;
            color: rgba(245, 244, 241, 0.76);
          }
        `}</style>

        <div className="ev-hero-shell">
          <div className="ev-top-indicators">
            <span className="ev-live-pill">
              <span className="ev-pulse-dot" aria-hidden="true" />
              <span>Registration Open</span>
            </span>
            <span className="ev-date-chip">Saturday 7 November 2026 · Ibadan, Nigeria</span>
          </div>

          <div className="ev-hero-grid">
            <div className="ev-hero-copy">
              <h1 className="ev-hero-headline">
                The Founders <em>Buffet</em>
              </h1>
              <p className="ev-hero-sub">{E.subtitle}</p>
              <p className="ev-hero-summary">{E.summary}</p>

              <div className="ev-dark-meta-strip">
                <div className="ev-dark-meta-item">
                  <span className="ev-dark-meta-label">Date & Time</span>
                  <span className="ev-dark-meta-val">{E.date}</span>
                  <span className="ev-dark-meta-note">{E.time}</span>
                </div>
                <div className="ev-dark-meta-item">
                  <span className="ev-dark-meta-label">Location</span>
                  <span className="ev-dark-meta-val">{E.city}</span>
                  <span className="ev-dark-meta-note">{E.venueNote}</span>
                </div>
                <div className="ev-dark-meta-item">
                  <span className="ev-dark-meta-label">Format</span>
                  <span className="ev-dark-meta-val">10 Live Pitches</span>
                  <span className="ev-dark-meta-note">5m demo + 7m unvarnished critique</span>
                </div>
                <div className="ev-dark-meta-item">
                  <span className="ev-dark-meta-label">Capacity</span>
                  <span className="ev-dark-meta-val">80 Seats Maximum</span>
                  <span className="ev-dark-meta-note">Strictly enforced for guest intimacy</span>
                </div>
              </div>

              <div className="ev-action-bar">
                <a
                  href={E.lumaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ev-hero-btn-primary"
                >
                  <span>Register</span>
                  <span className="btn-arrow" aria-hidden="true">↗</span>
                </a>
                <Link href="/contact?topic=partner" className="ev-hero-text-link">
                  <span>Partner or panellist enquiries</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>

              <div className="ev-hero-pills">
                <span className="ev-pill-item"><span>✓</span> 10 Live Pitches</span>
                <span className="ev-pill-item"><span>✓</span> 50 Peer Founders</span>
                <span className="ev-pill-item"><span>✓</span> Hot Buffet Dinner</span>
                <span className="ev-pill-item"><span>✓</span> Strictly 80 Capacity</span>
              </div>
            </div>

            <div className="ev-hero-media-card">
              <div className="ev-media-header">
                <span className="ev-media-badge">The Working Feast</span>
                <span className="ev-media-cap">Pass 01 of 80</span>
              </div>
              <div className="ev-media-img-wrap">
                <Image
                  src="/images/events/buffet-founders-serving.jpg"
                  alt="Founders serving hot meals at The Founders Buffet in Ibadan"
                  width={519}
                  height={530}
                  className="ev-media-img"
                  priority
                />
              </div>
              <div className="ev-media-caption">
                <p>
                  <strong>Real connections happen over food.</strong> A generous hot buffet dinner is served at circular banquet tables throughout the pitches so conversation flows naturally between founders and operators.
                </p>
              </div>
            </div>
          </div>

          <div className="ev-hero-pillars-grid">
            <div className="ev-hero-pillar-box">
              <span className="ev-pillar-num">01 · Pitching</span>
              <h3>Five Minutes of Proof</h3>
              <p>
                Ten founders show what they have actually built. No pitch-deck vanity; only running products and genuine unit economics.
              </p>
            </div>
            <div className="ev-hero-pillar-box">
              <span className="ev-pillar-num">02 · Hospitality</span>
              <h3>The Working Feast</h3>
              <p>
                Real conversation happens over food, not theatre rows. A hot buffet dinner is shared at circular tables throughout the pitches.
              </p>
            </div>
            <div className="ev-hero-pillar-box">
              <span className="ev-pillar-num">03 · Feedback</span>
              <h3>The Lions' Den Panel</h3>
              <p>
                Seven minutes of direct, constructive examination from seasoned African operators evaluating commercial distribution and tech.
              </p>
            </div>
            <div className="ev-hero-pillar-box">
              <span className="ev-pillar-num">04 · Community</span>
              <h3>50 Peer Founders</h3>
              <p>
                Fifty active African founders in the room asking questions, comparing notes, and forming coalitions without fundraising posturing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Arewa Tech Fest Style Sponsor & Partner Showcase Container */}
      <section className="ev-arewa-sponsor-section" aria-label="Ecosystem Partners and Sponsors">
        <style>{`
          .ev-arewa-sponsor-section {
            background-color: #F5F4F1;
            padding: clamp(64px, 8vw, 100px) 0;
            border-bottom: 1px solid var(--pg-rule);
          }

          .ev-arewa-shell {
            width: min(1280px, calc(100% - clamp(32px, 6vw, 80px)));
            margin: 0 auto;
          }

          /* Header Row Matching Arewa Tech Fest Layout */
          .ev-arewa-header-row {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 24px;
            margin-bottom: 36px;
            flex-wrap: wrap;
          }

          .ev-arewa-title-wrap {
            max-width: 760px;
          }

          .ev-arewa-headline {
            margin: 0 0 12px;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(32px, 4.2vw, 52px);
            font-weight: 800;
            line-height: 1.05;
            letter-spacing: -0.03em;
            color: #102C2B;
            text-transform: uppercase;
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 12px;
          }

          /* Tilted Green Sticker Badge */
          .ev-sponsor-sticker {
            display: inline-block;
            background: #183A37;
            color: #FFFFFF;
            font: 800 11.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.16em;
            padding: 7px 14px;
            border-radius: 3px;
            transform: rotate(-7deg);
            box-shadow: 0 4px 14px rgba(24, 58, 55, 0.28);
          }

          .ev-arewa-subcopy {
            margin: 0;
            font-size: 16px;
            line-height: 1.55;
            color: #4A5856;
          }

          /* Prominent Become a Sponsor Button */
          .ev-become-sponsor-btn {
            display: inline-flex;
            align-items: center;
            gap: 12px;
            min-height: 50px;
            padding: 14px 28px;
            background: #183A37;
            color: #FFFFFF;
            border-radius: 4px;
            font: 700 13px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.09em;
            text-transform: uppercase;
            text-decoration: none;
            transition: all 240ms ease;
            box-shadow: 0 4px 16px rgba(24, 58, 55, 0.2);
          }

          .ev-become-sponsor-btn:hover {
            background: #B8933F;
            color: #102C2B;
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(184, 147, 63, 0.3);
          }

          .ev-sponsor-arrow-box {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 24px;
            height: 24px;
            border-radius: 2px;
            background: rgba(255, 255, 255, 0.18);
            font-size: 14px;
          }

          .ev-become-sponsor-btn:hover .ev-sponsor-arrow-box {
            background: rgba(16, 44, 43, 0.15);
          }

          /* The Main Showcase Container with Marquee & Logo Grid */
          .ev-arewa-sponsor-container {
            background: #FFFFFF;
            border: 1px solid rgba(24, 58, 55, 0.16);
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.04);
          }

          /* Running Marquee Ticker */
          .ev-marquee-strip {
            background: #FFFFFF;
            border-bottom: 1px solid rgba(24, 58, 55, 0.12);
            padding: 16px 0;
            overflow: hidden;
            display: flex;
            user-select: none;
          }

          .ev-marquee-track {
            display: flex;
            align-items: center;
            white-space: nowrap;
            animation: evMarquee 30s linear infinite;
          }

          @keyframes evMarquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }

          .ev-marquee-track:hover {
            animation-play-state: paused;
          }

          .ev-marquee-text {
            font: 800 15px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: #183A37;
            display: inline-flex;
            align-items: center;
            gap: 22px;
            padding-right: 22px;
          }

          .ev-sparkle {
            color: #B8933F;
            font-size: 17px;
          }

          /* Official Partner Logos Banner */
          .ev-partner-strip-display {
            padding: 34px clamp(20px, 4vw, 44px);
            background: #FFFFFF;
            display: flex;
            justify-content: center;
            align-items: center;
            border-bottom: 1px solid rgba(24, 58, 55, 0.08);
          }

          .ev-partner-banner-img {
            max-width: 100%;
            height: auto;
            object-fit: contain;
          }

          /* Categorized Partner Tiers Inside the Box */
          .ev-arewa-tiers-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            border-top: 1px solid rgba(24, 58, 55, 0.08);
          }

          @media (max-width: 900px) {
            .ev-arewa-tiers-grid {
              grid-template-columns: 1fr;
            }
          }

          .ev-arewa-tier-col {
            padding: 26px 28px;
            display: flex;
            flex-direction: column;
            gap: 12px;
            border-right: 1px solid rgba(24, 58, 55, 0.08);
          }

          .ev-arewa-tier-col:last-child {
            border-right: none;
          }

          .ev-arewa-tier-col h4 {
            margin: 0;
            font: 700 12.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: #183A37;
          }

          .ev-arewa-tier-col p {
            margin: 0 0 6px;
            font-size: 13px;
            line-height: 1.45;
            color: #5A6966;
          }

          .ev-arewa-badges-wrap {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
          }

          .ev-partner-badge {
            display: inline-flex;
            align-items: center;
            padding: 6px 12px;
            background: #F5F4F1;
            border: 1px solid rgba(24, 58, 55, 0.14);
            border-radius: 3px;
            font: 600 12px/1 'Space Grotesk', monospace, sans-serif;
            color: #183A37;
            letter-spacing: 0.02em;
            transition: all 180ms ease;
          }

          .ev-partner-badge:hover {
            border-color: #B8933F;
            color: #7A5F1E;
            background: #FFFFFF;
            transform: translateY(-1px);
          }
        `}</style>

        <div className="ev-arewa-shell">
          <div className="ev-arewa-header-row">
            <div className="ev-arewa-title-wrap">
              <h2 className="ev-arewa-headline">
                Why Partner With The Founders Buffet
                <span className="ev-sponsor-sticker">SPONSOR</span>
              </h2>
              <p className="ev-arewa-subcopy">
                Position your organisation at the centre of African company creation, early-stage venture proof, and high-conviction dealflow shaping the future of Nigeria.
              </p>
            </div>
            <Link href="/contact?topic=partner" className="ev-become-sponsor-btn">
              <span>Become a Sponsor</span>
              <span className="ev-sponsor-arrow-box" aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="ev-arewa-sponsor-container">
            {/* Running Animated Marquee Ticker */}
            <div className="ev-marquee-strip" aria-hidden="true">
              <div className="ev-marquee-track">
                <span className="ev-marquee-text">
                  HEADLINE PARTNERS: VESTEDWORLD <span className="ev-sparkle">✦</span>
                  LAVA VENTURE NETWORK <span className="ev-sparkle">✦</span>
                  RESILIENCE17 <span className="ev-sparkle">✦</span>
                  ODU'A INVESTMENT COMPANY <span className="ev-sparkle">✦</span>
                  NESTA GLOBAL FOUNDATION <span className="ev-sparkle">✦</span>
                  IZILI INFRASTRUCTURE <span className="ev-sparkle">✦</span>
                  IBADAN TECH EXPO <span className="ev-sparkle">✦</span>
                  L.E.G.I.T INNOVATION HUB <span className="ev-sparkle">✦</span>
                  SHE LEADS AFRICA <span className="ev-sparkle">✦</span>
                  OYO TALENT TRIBE <span className="ev-sparkle">✦</span>
                </span>
                <span className="ev-marquee-text">
                  HEADLINE PARTNERS: VESTEDWORLD <span className="ev-sparkle">✦</span>
                  LAVA VENTURE NETWORK <span className="ev-sparkle">✦</span>
                  RESILIENCE17 <span className="ev-sparkle">✦</span>
                  ODU'A INVESTMENT COMPANY <span className="ev-sparkle">✦</span>
                  NESTA GLOBAL FOUNDATION <span className="ev-sparkle">✦</span>
                  IZILI INFRASTRUCTURE <span className="ev-sparkle">✦</span>
                  IBADAN TECH EXPO <span className="ev-sparkle">✦</span>
                  L.E.G.I.T INNOVATION HUB <span className="ev-sparkle">✦</span>
                  SHE LEADS AFRICA <span className="ev-sparkle">✦</span>
                  OYO TALENT TRIBE <span className="ev-sparkle">✦</span>
                </span>
              </div>
            </div>

            {/* Authentic Partner Logo Strip Banner */}
            <div className="ev-partner-strip-display">
              <Image
                src="/images/events/partners-strip.png"
                alt="Official Partner Organisations of The Founders Buffet"
                width={984}
                height={185}
                className="ev-partner-banner-img"
              />
            </div>

            {/* Categorized Partner Breakdown Columns */}
            <div className="ev-arewa-tiers-grid">
              <div className="ev-arewa-tier-col">
                <h4>Investment & Venture Partners</h4>
                <p>Institutional capital and accelerator networks backing African technology ventures.</p>
                <div className="ev-arewa-badges-wrap">
                  <span className="ev-partner-badge">VestedWorld</span>
                  <span className="ev-partner-badge">LAVA</span>
                  <span className="ev-partner-badge">Resilience17</span>
                  <span className="ev-partner-badge">Odu'a Investment Company</span>
                </div>
              </div>

              <div className="ev-arewa-tier-col">
                <h4>Innovation & Global Foundations</h4>
                <p>Global development platforms and enterprise infrastructure leaders supporting scale.</p>
                <div className="ev-arewa-badges-wrap">
                  <span className="ev-partner-badge">Nesta</span>
                  <span className="ev-partner-badge">Izili</span>
                  <span className="ev-partner-badge">SLA (She Leads Africa)</span>
                </div>
              </div>

              <div className="ev-arewa-tier-col">
                <h4>Ecosystem & Regional Tech Hubs</h4>
                <p>Incubators, regional conveners and talent networks anchoring Oyo State and South-West Nigeria.</p>
                <div className="ev-arewa-badges-wrap">
                  <span className="ev-partner-badge">Ibadan Tech Expo</span>
                  <span className="ev-partner-badge">L.E.G.I.T Innovation Hub</span>
                  <span className="ev-partner-badge">StepUp Summit</span>
                  <span className="ev-partner-badge">Innovation & Scale Forum 26</span>
                  <span className="ev-partner-badge">Oyo Talent Tribe</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Documentary Gallery / Inside The Room */}
      <PageSection
        ground="warm"
        eyebrow="Inside The Room"
        title="When founders and builders share a room, real answers replace assumptions."
        lead="The Founders Buffet is built around working proof, peer solidarity, and genuine candour. Here is how the evening unfolds on the floor."
      >
        <style>{`
          .ev-doc-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 28px;
            margin-top: 12px;
          }

          @media (max-width: 860px) {
            .ev-doc-grid {
              grid-template-columns: 1fr;
              gap: 24px;
            }
          }

          .ev-doc-card {
            background: #FFFFFF;
            border: 1px solid rgba(24, 58, 55, 0.12);
            border-radius: 4px;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);
            transition: transform 220ms ease, border-color 220ms ease;
          }

          .ev-doc-card:hover {
            border-color: #B8933F;
            transform: translateY(-2px);
          }

          .ev-doc-img-wrap {
            position: relative;
            width: 100%;
            aspect-ratio: 16 / 9;
            overflow: hidden;
            background: #EDEBE6;
          }

          .ev-doc-img {
            object-fit: cover;
            width: 100%;
            height: 100%;
            transition: transform 300ms ease;
          }

          .ev-doc-card:hover .ev-doc-img {
            transform: scale(1.03);
          }

          .ev-doc-content {
            padding: 24px 22px;
            display: flex;
            flex-direction: column;
            gap: 10px;
          }

          .ev-doc-tag {
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: var(--gold-text);
          }

          .ev-doc-content h3 {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 20px;
            font-weight: 700;
            line-height: 1.25;
            color: var(--pg-heading);
            letter-spacing: -0.01em;
          }

          .ev-doc-content p {
            margin: 0;
            font-size: 14.5px;
            line-height: 1.55;
            color: var(--pg-body);
          }
        `}</style>

        <div className="ev-doc-grid">
          <div className="ev-doc-card">
            <div className="ev-doc-img-wrap">
              <Image
                src="/images/events/african-founders-demo-night.jpg"
                alt="African founders debating code and venture architecture over food at Ibadan Demo Night"
                width={1376}
                height={768}
                className="ev-doc-img"
              />
            </div>
            <div className="ev-doc-content">
              <span className="ev-doc-tag">Table Debriefs & Dialogue</span>
              <h3>Shared Tables, Not Auditorium Rows</h3>
              <p>
                Founders sit at round tables with notebooks, laptops, and warm meals. Peers interrogate unit economics, share distribution playbooks across Nigeria, and build alliances without artificial pitch theatre.
              </p>
            </div>
          </div>

          <div className="ev-doc-card">
            <div className="ev-doc-img-wrap">
              <Image
                src="/images/lagos-team.jpg"
                alt="Operators examining live software and business distribution models"
                width={1800}
                height={1200}
                className="ev-doc-img"
              />
            </div>
            <div className="ev-doc-content">
              <span className="ev-doc-tag">The Lions' Den Examination</span>
              <h3>Direct, Unvarnished Operator Feedback</h3>
              <p>
                Seven minutes of rigorous, constructive inquiry following every five-minute demo. Operators and investors evaluate distribution resilience, technical architecture, and customer retention.
              </p>
            </div>
          </div>
        </div>
      </PageSection>

      {/* Run of Show & The Spirit of the Room (Dark Forest Stage for Richness) */}
      <section className="ev-run-show-dark" aria-label="Run of Show and Atmosphere">
        <style>{`
          .ev-run-show-dark {
            background-color: #183A37;
            color: #F5F4F1;
            padding: clamp(64px, 8vw, 100px) 0;
            border-bottom: 1px solid rgba(184, 147, 63, 0.25);
          }

          .ev-run-shell {
            width: min(1280px, calc(100% - clamp(32px, 6vw, 80px)));
            margin: 0 auto;
          }

          .ev-run-eyebrow {
            font: 700 12px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.16em;
            text-transform: uppercase;
            color: #C9A54E;
            margin-bottom: 12px;
          }

          .ev-run-headline {
            margin: 0 0 16px;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(30px, 3.8vw, 46px);
            font-weight: 700;
            line-height: 1.15;
            color: #FFFFFF;
            letter-spacing: -0.025em;
          }

          .ev-run-lead {
            font-size: 16.5px;
            line-height: 1.6;
            color: rgba(245, 244, 241, 0.85);
            margin: 0 0 44px;
            max-width: 680px;
          }

          .ev-program-layout {
            display: grid;
            grid-template-columns: minmax(0, 1.15fr) minmax(320px, 0.85fr);
            gap: clamp(36px, 5vw, 68px);
            align-items: start;
          }

          @media (max-width: 900px) {
            .ev-program-layout {
              grid-template-columns: 1fr;
              gap: 40px;
            }
          }

          /* Schedule Column */
          .ev-agenda-list {
            display: flex;
            flex-direction: column;
            gap: 14px;
          }

          .ev-agenda-row {
            display: grid;
            grid-template-columns: 130px 1fr;
            gap: 20px;
            padding: 20px 22px;
            background: rgba(16, 44, 43, 0.7);
            border: 1px solid rgba(184, 147, 63, 0.24);
            border-left: 3px solid #B8933F;
            border-radius: 4px;
            align-items: baseline;
            transition: all 200ms ease;
          }

          .ev-agenda-row:hover {
            border-left-color: #FFFFFF;
            transform: translateX(4px);
            background: rgba(16, 44, 43, 0.95);
          }

          @media (max-width: 550px) {
            .ev-agenda-row {
              grid-template-columns: 1fr;
              gap: 8px;
            }
          }

          .ev-agenda-time {
            font: 700 13.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.08em;
            color: #C9A54E;
            font-variant-numeric: tabular-nums;
          }

          .ev-agenda-details h3 {
            margin: 0 0 5px;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 17.5px;
            font-weight: 700;
            color: #FFFFFF;
            letter-spacing: -0.01em;
          }

          .ev-agenda-details p {
            margin: 0;
            font-size: 14px;
            line-height: 1.5;
            color: rgba(245, 244, 241, 0.8);
          }

          /* Spirit Column */
          .ev-spirit-box {
            display: flex;
            flex-direction: column;
            gap: 16px;
          }

          .ev-spirit-title {
            margin: 0 0 6px;
            font: 700 12px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: #C9A54E;
          }

          .ev-spirit-card {
            display: flex;
            align-items: flex-start;
            gap: 16px;
            padding: 16px 20px;
            background: rgba(16, 44, 43, 0.6);
            border: 1px solid rgba(184, 147, 63, 0.2);
            border-left: 3px solid #B8933F;
            border-radius: 0 4px 4px 0;
          }

          .ev-spirit-card-num {
            font: 700 12px/1 'Space Grotesk', monospace, sans-serif;
            color: #C9A54E;
            padding-top: 2px;
          }

          .ev-spirit-card-text {
            font-size: 14.5px;
            line-height: 1.5;
            font-weight: 500;
            color: #FFFFFF;
          }

          .ev-founder-notice {
            margin-top: 10px;
            padding: 18px 22px;
            background: rgba(16, 44, 43, 0.85);
            border: 1px solid rgba(184, 147, 63, 0.3);
            border-radius: 4px;
            font-size: 14px;
            line-height: 1.6;
            color: rgba(245, 244, 241, 0.85);
          }

          .ev-founder-notice strong {
            color: #C9A54E;
          }
        `}</style>

        <div className="ev-run-shell">
          <div className="ev-run-eyebrow">Run of Show & Atmosphere</div>
          <h2 className="ev-run-headline">An evening choreographed for maximum signal.</h2>
          <p className="ev-run-lead">Clear schedule, ground rules, and an environment built around founder dignity.</p>

          <div className="ev-program-layout">
            <div className="ev-agenda-list">
              {E.schedule.map((s) => (
                <div key={s.time} className="ev-agenda-row">
                  <span className="ev-agenda-time">{s.time}</span>
                  <div className="ev-agenda-details">
                    <h3>{s.what}</h3>
                    <p>{s.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="ev-spirit-box">
              <h3 className="ev-spirit-title">The Spirit of the Room</h3>
              {E.spirit.map((line, idx) => (
                <div key={line} className="ev-spirit-card">
                  <span className="ev-spirit-card-num">0{idx + 1}</span>
                  <span className="ev-spirit-card-text">{line}</span>
                </div>
              ))}

              <div className="ev-founder-notice">
                <strong>A note for founders:</strong> The Founders Buffet is not a route into the studio.
                Venture intake reopens in January 2027, and attending does not change that.
                Come for the room, the questions, the food, and the people.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Room Size & Seat Breakdown */}
      <PageSection
        ground="warm"
        eyebrow="Room Size & Composition"
        title="Eighty seats. Every seat counts."
      >
        <style>{`
          .ev-room-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 24px;
          }

          @media (max-width: 860px) {
            .ev-room-grid {
              grid-template-columns: 1fr;
              gap: 18px;
            }
          }

          .ev-room-card {
            background: #FFFFFF;
            border: 1px solid rgba(24, 58, 55, 0.12);
            border-top: 3px solid #B8933F;
            border-radius: 4px;
            padding: 28px 24px;
            display: flex;
            flex-direction: column;
            gap: 12px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
          }

          .ev-room-count {
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(38px, 4vw, 52px);
            font-weight: 700;
            line-height: 1;
            letter-spacing: -0.04em;
            color: #7A5F1E;
          }

          .ev-room-who {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 20px;
            font-weight: 700;
            color: var(--pg-heading);
          }

          .ev-room-detail {
            margin: 0;
            font-size: 15px;
            line-height: 1.55;
            color: var(--pg-body);
          }
        `}</style>

        <div className="ev-room-grid">
          {E.room.map((c) => (
            <article key={c.who} className="ev-room-card">
              <span className="ev-room-count">{c.count}</span>
              <h3 className="ev-room-who">{c.who}</h3>
              <p className="ev-room-detail">{c.detail}</p>
            </article>
          ))}
        </div>
      </PageSection>

      {/* Final Call to Action */}
      <ClosingCTA
        eyebrow="The Founders Buffet"
        title="Ready to be in the room?"
        body="Reserve your seat for Saturday 7 November 2026 in Ibadan. Attendance is capped strictly at 80 founders, partners and builders."
        primaryHref={E.lumaUrl}
        primaryLabel="Register"
        secondaryHref="/contact?topic=partner"
        secondaryLabel="Partner or sponsor enquiries"
      />
    </main>
  );
}
