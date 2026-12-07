import Image from 'next/image';
import Link from 'next/link';
import { pageMetadata } from '../../lib/site.mjs';
import { FOUNDERS_BUFFET } from '../../lib/studio-content.mjs';

export const metadata = pageMetadata({
  title: 'Events — The Founders Buffet Recap',
  description:
    'First edition held Saturday 7 November 2026, Ibadan. Nine early-stage founders pitched live to institutional investors and 60+ leaders at Grand Maridos Hotel.',
  path: '/events'
});

const E = FOUNDERS_BUFFET;

export default function Events() {
  return (
    <main id="main" className="events-page">
      {/* New Hero Section: Writing on Left, Full-Height Documentary Photo on Right */}
      <section className="fb-hero-section" aria-label="The Founders Buffet Showcase">
        <style>{`
          body:has(.events-page) .site-header {
            display: none !important;
          }

          .fb-hero-section {
            background-color: #F5F4F1;
            min-height: 100vh;
            display: grid;
            grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
            border-bottom: 1px solid rgba(24, 58, 55, 0.12);
            position: relative;
            overflow: hidden;
          }

          .fb-hero-left {
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding: clamp(72px, 8.5vw, 116px) clamp(28px, 4.5vw, 72px) clamp(44px, 5.5vw, 76px);
            max-width: 820px;
            margin-left: auto;
            width: 100%;
            position: relative;
          }

          .fb-hero-brand {
            position: absolute;
            top: clamp(28px, 3.8vw, 46px);
            left: clamp(28px, 4.5vw, 72px);
            z-index: 10;
            display: inline-flex;
            align-items: center;
            text-decoration: none;
            width: fit-content;
            transition: opacity 200ms ease, transform 200ms ease;
            animation: fbFadeDown 0.75s cubic-bezier(0.16, 1, 0.3, 1) both;
            animation-delay: 0.1s;
          }

          .fb-hero-brand:hover {
            opacity: 0.82;
            transform: translateY(-1px);
          }

          .fb-hero-brand-logo {
            height: clamp(20px, 1.8vw, 25px);
            width: auto;
            display: block;
          }

          /* Text Animations */
          @keyframes fbFadeDown {
            0% {
              opacity: 0;
              transform: translateY(-20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes fbSlideUp {
            0% {
              opacity: 0;
              transform: translateY(36px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes fbSwooshIn {
            0% {
              opacity: 0;
              transform: scaleX(0);
              transform-origin: left;
            }
            100% {
              opacity: 1;
              transform: scaleX(1);
              transform-origin: left;
            }
          }

          .fb-hero-title {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(52px, 6.8vw, 102px);
            font-weight: 800;
            line-height: 0.93;
            letter-spacing: -0.04em;
            color: #183A37;
          }

          .fb-hero-line1 {
            display: inline-block;
            white-space: nowrap;
            animation: fbSlideUp 0.85s cubic-bezier(0.16, 1, 0.3, 1) both;
            animation-delay: 0.22s;
          }

          .fb-hero-gold {
            display: inline-block;
            color: #B8933F;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-weight: 800;
            animation: fbSlideUp 0.85s cubic-bezier(0.16, 1, 0.3, 1) both;
            animation-delay: 0.35s;
          }

          .fb-hero-sub-wrap {
            margin: clamp(14px, 1.8vw, 24px) 0 clamp(36px, 4.5vw, 54px);
          }

          .fb-hero-sub {
            margin: 0 0 8px;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(19px, 2.2vw, 28px);
            font-weight: 600;
            color: #7A5F1E;
            letter-spacing: -0.02em;
            line-height: 1.3;
            animation: fbSlideUp 0.85s cubic-bezier(0.16, 1, 0.3, 1) both;
            animation-delay: 0.48s;
          }

          .fb-hero-squiggle {
            display: block;
            width: clamp(120px, 15vw, 160px);
            height: auto;
            animation: fbSwooshIn 0.85s cubic-bezier(0.16, 1, 0.3, 1) both;
            animation-delay: 0.62s;
          }

          /* Action Buttons with Enlarged, High-Impact CTA Text */
          .fb-hero-actions {
            display: flex;
            align-items: center;
            gap: 26px;
            flex-wrap: wrap;
            animation: fbSlideUp 0.85s cubic-bezier(0.16, 1, 0.3, 1) both;
            animation-delay: 0.74s;
          }

          .fb-actions-mobile {
            display: none !important;
          }

          .fb-btn-primary {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
            min-height: 58px;
            padding: 18px 46px;
            background: #B8933F;
            color: #102C2B;
            border: 2px solid #C9A54E;
            border-radius: 4px;
            font: 800 clamp(16px, 1.25vw, 19px)/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            text-decoration: none;
            transition: all 260ms cubic-bezier(0.16, 1, 0.3, 1);
          }

          .fb-btn-primary:hover {
            background: #183A37;
            color: #F5F4F1;
            border-color: #183A37;
            transform: translateY(-2px);
          }

          .fb-btn-primary .btn-arrow {
            font-size: 22px;
            line-height: 1;
            transition: transform 200ms ease;
          }

          .fb-btn-primary:hover .btn-arrow {
            transform: translate(3px, -3px);
          }

          .fb-link-partner {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            font: 700 clamp(15.5px, 1.2vw, 18px)/1.2 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.05em;
            color: #183A37;
            text-decoration: none;
            border-bottom: 1.5px solid rgba(24, 58, 55, 0.4);
            padding-bottom: 4px;
            transition: all 200ms ease;
          }

          .fb-link-partner .partner-arrow {
            font-size: 20px;
            line-height: 1;
            transition: transform 200ms ease;
          }

          .fb-link-partner:hover {
            color: #7A5F1E;
            border-color: #7A5F1E;
          }

          .fb-link-partner:hover .partner-arrow {
            transform: translateX(3px);
          }

          /* Right Column: Full-Height Image from top of hero to bottom */
          .fb-hero-right {
            position: relative;
            width: 100%;
            height: 100%;
            min-height: 100vh;
            background: #EDE8DE;
          }

          .fb-hero-photo {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: center 18%;
            display: block;
          }

          /* Responsive Breakpoint for Mobile & Tablet: Image before buttons */
          @media (max-width: 960px) {
            .fb-hero-section {
              display: flex;
              flex-direction: column;
              min-height: auto;
            }

            .fb-hero-left {
              padding: clamp(36px, 6vw, 56px) clamp(20px, 5vw, 36px) 0;
              min-height: auto;
              max-width: 100%;
              margin: 0;
            }

            .fb-hero-brand {
              position: static;
              margin-bottom: clamp(22px, 4.5vw, 32px);
            }

            .fb-hero-brand-logo {
              height: clamp(19px, 4.5vw, 24px);
            }

            .fb-hero-title {
              font-size: clamp(52px, 11vw, 82px);
              line-height: 0.92;
            }

            .fb-hero-sub-wrap {
              margin: clamp(14px, 1.8vw, 24px) 0 0;
            }

            .fb-actions-desktop {
              display: none !important;
            }

            .fb-hero-right {
              width: calc(100% - clamp(24px, 5vw, 64px));
              margin: clamp(24px, 5vw, 36px) auto clamp(24px, 4vw, 32px);
              height: clamp(380px, 85vw, 580px);
              min-height: auto;
              border-radius: 8px;
              overflow: hidden;
              box-shadow: 0 12px 36px rgba(24, 58, 55, 0.08);
            }

            .fb-actions-mobile {
              display: flex !important;
              flex-direction: column;
              align-items: center;
              gap: 16px;
              width: calc(100% - clamp(24px, 5vw, 64px));
              margin: 0 auto clamp(40px, 7vw, 60px);
            }

            .fb-actions-mobile .fb-btn-primary {
              width: 100%;
            }
          }

          @media (max-width: 520px) {
            .fb-hero-title {
              font-size: clamp(48px, 13vw, 66px);
              line-height: 0.92;
            }
          }

          @media (max-width: 360px) {
            .fb-hero-title {
              font-size: 43px;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .fb-hero-brand,
            .fb-hero-line1,
            .fb-hero-gold,
            .fb-hero-sub,
            .fb-hero-squiggle,
            .fb-hero-actions {
              animation: none !important;
              opacity: 1 !important;
              transform: none !important;
            }
          }
        `}</style>

        <div className="fb-hero-left">
          <Link href="/" className="fb-hero-brand" aria-label="Ighodalo Labs home">
            <Image
              src="/logo-forest.png"
              alt="Ighodalo Labs logo"
              width={160}
              height={28}
              priority
              className="fb-hero-brand-logo"
            />
          </Link>

          <div className="fb-edition-pill" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '18px',
            padding: '8px 14px',
            background: 'rgba(24, 58, 55, 0.08)',
            border: '1px solid rgba(184, 147, 63, 0.45)',
            borderRadius: '3px',
            fontFamily: "'Space Grotesk', monospace, sans-serif",
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#183A37',
            width: 'fit-content'
          }}>
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#B8933F', display: 'inline-block' }} aria-hidden="true" />
            <span>{E.editionLabel}</span>
          </div>

          <h1 className="fb-hero-title">
            <span className="fb-hero-line1">The Founders&apos;</span>
            <br />
            <span className="fb-hero-gold">Buffet</span>
          </h1>

          <div className="fb-hero-sub-wrap">
            <p className="fb-hero-sub">{E.subtitle}</p>
            <svg className="fb-hero-squiggle" viewBox="0 0 160 12" fill="none" aria-hidden="true">
              <path d="M2 7c24-5 44 4 68-2s40-4 68 1c7 1 14 1 20-1" stroke="#B8933F" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>

          <div className="fb-hero-actions fb-actions-desktop">
            <a href="#recap" className="fb-btn-primary">
              <span>Read the Recap</span>
              <span className="btn-arrow" aria-hidden="true">↓</span>
            </a>
            <Link href="/contact?topic=partner" className="fb-link-partner">
              <span>Partner for Edition 2</span>
              <span className="partner-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="fb-hero-right">
          <Image
            src="/images/events/founders-buffet-hero-photo.jpg"
            alt="Founders serving hot meals at The Founders Buffet demo night in Ibadan"
            fill
            priority
            unoptimized
            className="fb-hero-photo"
            sizes="(min-width: 961px) 45vw, 100vw"
          />
        </div>

        {/* Mobile Actions: Placed below the photo on mobile screens */}
        <div className="fb-hero-actions fb-actions-mobile">
          <a href="#recap" className="fb-btn-primary">
            <span>Read the Recap</span>
            <span className="btn-arrow" aria-hidden="true">↓</span>
          </a>
          <Link href="/contact?topic=partner" className="fb-link-partner">
            <span>Partner for Edition 2</span>
            <span className="partner-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* Post-Event Editorial Recap & 9 Pitching Startups (Technext Feature Package) */}
      <section className="fb-recap-section" id="recap" aria-label="First Edition Post-Event Recap">
        <style>{`
          .fb-recap-section {
            background-color: #183A37;
            color: #F5F4F1;
            padding: clamp(64px, 8vw, 112px) 0;
            border-bottom: 1px solid rgba(184, 147, 63, 0.25);
          }

          .fb-recap-shell {
            width: min(1200px, calc(100% - clamp(24px, 5vw, 64px)));
            margin: 0 auto;
          }

          .fb-recap-header {
            max-width: 780px;
            margin-bottom: clamp(32px, 4.5vw, 48px);
          }

          .fb-recap-eyebrow {
            margin: 0 0 12px;
            font: 700 12px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.16em;
            text-transform: uppercase;
            color: #C9A54E;
          }

          .fb-recap-title {
            margin: 0 0 16px;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(28px, 3.6vw, 46px);
            font-weight: 800;
            line-height: 1.12;
            letter-spacing: -0.025em;
            color: #F5F4F1;
          }

          .fb-recap-lead {
            margin: 0 0 16px;
            font-size: clamp(16px, 1.25vw, 18px);
            line-height: 1.65;
            color: rgba(245, 244, 241, 0.88);
          }

          .fb-recap-note {
            margin: 0;
            font-size: 14.5px;
            line-height: 1.65;
            color: rgba(245, 244, 241, 0.74);
            border-left: 3px solid #B8933F;
            padding-left: 16px;
          }

          .fb-metrics-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: clamp(16px, 2.2vw, 24px);
            margin-bottom: clamp(44px, 6vw, 68px);
          }

          @media (max-width: 768px) {
            .fb-metrics-grid {
              grid-template-columns: 1fr;
            }
          }

          .fb-metric-card {
            background: rgba(255, 255, 255, 0.04);
            border: 1px solid rgba(184, 147, 63, 0.28);
            border-radius: 4px;
            padding: 24px;
          }

          .fb-metric-value {
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(34px, 3.8vw, 48px);
            font-weight: 800;
            line-height: 1;
            color: #C9A54E;
            margin: 0 0 8px;
          }

          .fb-metric-label {
            font: 700 13px/1.2 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            color: #F5F4F1;
            margin: 0 0 8px;
          }

          .fb-metric-detail {
            margin: 0;
            font-size: 14px;
            line-height: 1.55;
            color: rgba(245, 244, 241, 0.76);
          }

          .fb-startups-heading {
            margin: 0 0 8px;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(22px, 2.4vw, 30px);
            font-weight: 700;
            color: #F5F4F1;
          }

          .fb-startups-sub {
            margin: 0 0 24px;
            font-size: 14.5px;
            color: rgba(245, 244, 241, 0.74);
          }

          .fb-startups-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 16px;
          }

          @media (max-width: 960px) {
            .fb-startups-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
          }

          @media (max-width: 600px) {
            .fb-startups-grid {
              grid-template-columns: 1fr;
            }
          }

          .fb-startup-card {
            background: rgba(16, 44, 43, 0.72);
            border: 1px solid rgba(245, 244, 241, 0.14);
            border-radius: 4px;
            padding: 20px;
            display: flex;
            flex-direction: column;
            gap: 6px;
          }

          .fb-startup-top {
            display: flex;
            align-items: baseline;
            justify-content: space-between;
            gap: 10px;
            flex-wrap: wrap;
          }

          .fb-startup-name {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 18px;
            font-weight: 700;
            color: #F5F4F1;
          }

          .fb-startup-format {
            font: 700 10.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: #C9A54E;
            padding: 4px 8px;
            border: 1px solid rgba(201, 165, 78, 0.35);
            border-radius: 2px;
          }

          .fb-startup-founder {
            margin: 0;
            font: 600 13px/1.3 'Space Grotesk', monospace, sans-serif;
            color: rgba(245, 244, 241, 0.78);
          }

          .fb-startup-sector {
            margin: 2px 0 0;
            font-size: 14px;
            line-height: 1.5;
            color: rgba(245, 244, 241, 0.72);
          }

          .fb-recap-credit {
            margin: 28px 0 0;
            font: 500 12.5px/1.5 'Space Grotesk', monospace, sans-serif;
            color: rgba(245, 244, 241, 0.58);
          }
        `}</style>

        <div className="fb-recap-shell">
          <div className="fb-recap-header">
            <p className="fb-recap-eyebrow">Post-Event Showcase · Technext Editorial Recap</p>
            <h2 className="fb-recap-title">{E.editionLabel}.</h2>
            <p className="fb-recap-lead">{E.summary}</p>
            <p className="fb-recap-note">{E.recapHighlight}</p>
          </div>

          <div className="fb-metrics-grid">
            {(E.recapMetrics || []).map((metric) => (
              <div key={metric.label} className="fb-metric-card">
                <p className="fb-metric-value">{metric.value}</p>
                <p className="fb-metric-label">{metric.label}</p>
                <p className="fb-metric-detail">{metric.detail}</p>
              </div>
            ))}
          </div>

          <h3 className="fb-startups-heading">The 9 Startups That Pitched Live on Stage</h3>
          <p className="fb-startups-sub">
            Live software demonstrations and slide decks evaluated directly by institutional investors at {E.venue}.
          </p>

          <div className="fb-startups-grid">
            {(E.pitchingStartups || []).map((startup) => (
              <article key={startup.name} className="fb-startup-card">
                <div className="fb-startup-top">
                  <h4 className="fb-startup-name">{startup.name}</h4>
                  <span className="fb-startup-format">{startup.format}</span>
                </div>
                <p className="fb-startup-founder">{startup.founder}</p>
                <p className="fb-startup-sector">{startup.sector}</p>
              </article>
            ))}
          </div>

          <p className="fb-recap-credit">
            Visual documentation: {E.photoCredit} · Exclusive Technology Media Partner: Technext.
          </p>
        </div>
      </section>

      {/* Confirmed Panellists & Delegates: The Lions' Den */}
      <section className="fb-panellists-section" aria-label="Confirmed Panellists">
        <style>{`
          .fb-panellists-section {
            background-color: #FFFFFF;
            padding: clamp(60px, 8vw, 110px) 0;
            border-bottom: 1px solid rgba(24, 58, 55, 0.08);
          }

          .fb-panellists-shell {
            width: min(1200px, calc(100% - clamp(24px, 5vw, 64px)));
            margin: 0 auto;
          }

          .fb-sec-header {
            max-width: 680px;
            margin-bottom: clamp(36px, 5vw, 60px);
          }

          .fb-sec-eyebrow {
            margin: 0 0 12px;
            font: 700 12px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.16em;
            text-transform: uppercase;
            color: #7A5F1E;
          }

          .fb-sec-title {
            margin: 0 0 16px;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(28px, 3.6vw, 44px);
            font-weight: 800;
            line-height: 1.15;
            color: #183A37;
            letter-spacing: -0.02em;
          }

          .fb-sec-lead {
            margin: 0;
            font-size: clamp(15px, 1.25vw, 17.5px);
            line-height: 1.65;
            color: #5A6966;
          }

          .fb-panellists-grid {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: clamp(18px, 2.2vw, 28px);
          }

          @media (max-width: 1024px) {
            .fb-panellists-grid {
              grid-template-columns: repeat(3, minmax(0, 1fr));
            }
          }

          @media (max-width: 768px) {
            .fb-panellists-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
          }

          @media (max-width: 480px) {
            .fb-panellists-grid {
              grid-template-columns: 1fr;
            }
          }

          .fb-panellist-card {
            background: #FAF9F4;
            border: 1px solid rgba(24, 58, 55, 0.12);
            border-radius: 6px;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            transition: transform 220ms ease, box-shadow 220ms ease, border-color 220ms ease;
          }

          .fb-panellist-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 12px 28px rgba(24, 58, 55, 0.08);
            border-color: rgba(184, 147, 63, 0.4);
          }

          .fb-panellist-photo-wrap {
            position: relative;
            width: 100%;
            aspect-ratio: 4 / 5;
            background: #E8E6DF;
            overflow: hidden;
          }

          .fb-panellist-photo {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: center top;
            display: block;
            transition: transform 300ms ease;
          }

          .fb-panellist-card:hover .fb-panellist-photo {
            transform: scale(1.03);
          }

          .fb-panellist-body {
            padding: clamp(16px, 2vw, 22px);
            display: flex;
            flex-direction: column;
            gap: 8px;
            flex-grow: 1;
          }

          .fb-panellist-badge {
            align-self: flex-start;
            font: 700 10.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: #7A5F1E;
            background: rgba(184, 147, 63, 0.12);
            padding: 5px 9px;
            border-radius: 3px;
          }

          .fb-panellist-name {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 18px;
            font-weight: 800;
            line-height: 1.25;
            color: #183A37;
          }

          .fb-panellist-org-wrap {
            margin-top: 4px;
            min-height: 38px;
            display: flex;
            align-items: center;
          }

          .fb-panellist-org-logo {
            max-height: 34px;
            max-width: 150px;
            width: auto;
            height: auto;
            object-fit: contain;
            object-position: left center;
            display: block;
          }

          .fb-panellist-org-fallback {
            font-family: 'Space Grotesk', monospace, sans-serif;
            font-size: 13px;
            font-weight: 600;
            color: #385E5A;
            line-height: 1.35;
          }

          /* Section B: Other Confirmed Panellists & Ecosystem Leaders (Text List Only) */
          .fb-other-speakers-wrap {
            margin-top: clamp(48px, 6vw, 72px);
            padding-top: clamp(36px, 5vw, 56px);
            border-top: 1px solid rgba(24, 58, 55, 0.1);
          }

          .fb-other-header {
            max-width: 680px;
            margin-bottom: clamp(24px, 3.5vw, 36px);
          }

          .fb-other-eyebrow {
            margin: 0 0 8px;
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: #7A5F1E;
          }

          .fb-other-title {
            margin: 0 0 8px;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(22px, 2.6vw, 30px);
            font-weight: 800;
            color: #183A37;
            letter-spacing: -0.02em;
          }

          .fb-other-lead {
            margin: 0;
            font-size: 14.5px;
            line-height: 1.55;
            color: #5A6966;
          }

          .fb-other-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 16px;
          }

          .fb-other-card {
            background: #FAF9F4;
            border: 1px solid rgba(24, 58, 55, 0.1);
            border-left: 3px solid #B8933F;
            border-radius: 4px;
            padding: 18px 20px;
            display: flex;
            flex-direction: column;
            gap: 6px;
            transition: transform 180ms ease, border-color 180ms ease;
          }

          .fb-other-card:hover {
            transform: translateY(-2px);
            border-color: rgba(24, 58, 55, 0.25);
          }

          .fb-other-name {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 16px;
            font-weight: 800;
            color: #183A37;
          }

          .fb-other-role {
            font-family: 'Space Grotesk', monospace, sans-serif;
            font-size: 12.5px;
            font-weight: 600;
            color: #7A5F1E;
            line-height: 1.35;
          }

          .fb-other-org-row {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-top: 2px;
          }

          .fb-other-org-logo {
            max-height: 26px;
            max-width: 75px;
            width: auto;
            height: auto;
            object-fit: contain;
            object-position: left center;
            display: block;
            flex-shrink: 0;
          }

          .fb-other-org-text {
            font-size: 13px;
            color: #5A6966;
            line-height: 1.35;
          }
        `}</style>

        <div className="fb-panellists-shell">
          <div className="fb-sec-header">
            <p className="fb-sec-eyebrow">The Lions&rsquo; Den</p>
            <h2 className="fb-sec-title">The panel in the room.</h2>
            <p className="fb-sec-lead">
              Ten founders pitch live to an active room of institutional capital allocators, venture operators and ecosystem builders. Direct, practical and unvarnished feedback.
            </p>
          </div>

          <div className="fb-panellists-grid">
            {(E.panellists || []).map((p) => (
              <article key={p.name} className="fb-panellist-card">
                <div className="fb-panellist-photo-wrap">
                  <Image
                    src={p.photo}
                    alt={p.name}
                    width={600}
                    height={750}
                    className="fb-panellist-photo"
                  />
                </div>
                <div className="fb-panellist-body">
                  <span className="fb-panellist-badge">{p.role}</span>
                  <h3 className="fb-panellist-name">{p.name}</h3>
                  <div className="fb-panellist-org-wrap" title={p.organization}>
                    {p.orgLogo ? (
                      <Image
                        src={p.orgLogo}
                        alt={p.organization}
                        width={200}
                        height={80}
                        className="fb-panellist-org-logo"
                        unoptimized
                      />
                    ) : (
                      <span className="fb-panellist-org-fallback">{p.organization}</span>
                    )}
                    <span className="sr-only">{p.organization}</span>
                  </div>
                  <p className="fb-panellist-bio">{p.bio}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Section B: Other Confirmed Panellists & Ecosystem Leaders (Text List Only) */}
          {E.otherSpeakers && E.otherSpeakers.length > 0 && (
            <div className="fb-other-speakers-wrap">
              <div className="fb-other-header">
                <p className="fb-other-eyebrow">Also Attending &amp; Ecosystem Leaders</p>
                <h3 className="fb-other-title">Other confirmed panellists and delegates.</h3>
                <p className="fb-other-lead">
                  Institutional leaders and ecosystem operators joining the session room.
                </p>
              </div>
              <div className="fb-other-grid">
                {E.otherSpeakers.map((s) => (
                  <div key={s.name} className="fb-other-card">
                    <h4 className="fb-other-name">{s.name}</h4>
                    <span className="fb-other-role">{s.role}</span>
                    <div className="fb-other-org-row" title={s.organization}>
                      {s.orgLogo && (
                        <Image
                          src={s.orgLogo}
                          alt={s.organization}
                          width={120}
                          height={48}
                          className="fb-other-org-logo"
                          unoptimized
                        />
                      )}
                      <span className="fb-other-org-text">{s.organization}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Official Partners & Media Section: Single White Ecosystem Strip */}
      <section className="fb-partners-showcase-section" aria-label="Official Ecosystem Partners">
        <style>{`
          .fb-partners-showcase-section {
            background-color: #FAF9F4;
            padding: clamp(60px, 8vw, 100px) 0;
            border-bottom: 1px solid rgba(24, 58, 55, 0.08);
          }

          .fb-partners-showcase-shell {
            width: min(1200px, calc(100% - clamp(24px, 5vw, 64px)));
            margin: 0 auto;
          }

          .fb-strip-top-eyebrow {
            text-align: center;
            font: 700 11.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.18em;
            text-transform: uppercase;
            color: #7A5F1E;
            margin: 0 0 clamp(24px, 3.5vw, 36px);
          }

          /* The Clean White Partner Strip (Container) */
          .fb-partner-strip-box {
            background: #FFFFFF;
            border: 1px solid rgba(24, 58, 55, 0.12);
            border-radius: 6px;
            padding: clamp(24px, 3.5vw, 40px) clamp(24px, 4vw, 48px);
            box-shadow: 0 4px 24px rgba(24, 58, 55, 0.04);
          }

          .fb-partner-strip-nav {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding-bottom: clamp(14px, 2vw, 20px);
            margin-bottom: clamp(24px, 3vw, 36px);
            border-bottom: 1px solid rgba(24, 58, 55, 0.08);
          }

          .fb-partner-strip-nav-left {
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.18em;
            text-transform: uppercase;
            color: #5A6966;
          }

          .fb-partner-strip-nav-right {
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.18em;
            text-transform: uppercase;
            color: #B8933F;
          }

          .fb-partner-strip-grid {
            display: grid;
            grid-template-columns: repeat(6, minmax(0, 1fr));
            gap: clamp(28px, 3.5vw, 40px) clamp(16px, 2.5vw, 28px);
            align-items: center;
            justify-items: center;
          }

          @media (max-width: 1024px) {
            .fb-partner-strip-grid {
              grid-template-columns: repeat(3, minmax(0, 1fr));
              gap: clamp(24px, 3vw, 36px) clamp(16px, 2vw, 24px);
            }
          }

          @media (max-width: 640px) {
            .fb-partner-strip-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 24px 16px;
            }
          }

          .fb-partner-strip-item {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 8px 12px;
            min-height: 84px;
            transition: transform 180ms ease, opacity 180ms ease;
          }

          .fb-partner-strip-item:hover {
            transform: translateY(-2px);
          }

          .fb-partner-strip-item img {
            width: auto;
            height: auto;
            max-width: 100%;
            max-height: clamp(52px, 6vw, 72px);
            object-fit: contain;
            display: block;
          }
        `}</style>

        <div className="fb-partners-showcase-shell">
          <p className="fb-strip-top-eyebrow">ECOSYSTEM COALITION &amp; PARTNER STRIP</p>

          <div className="fb-partner-strip-box">
            <div className="fb-partner-strip-nav">
              <span className="fb-partner-strip-nav-left">PARTNERS</span>
              <span className="fb-partner-strip-nav-right">HOSTED BY IGHODALO LABS</span>
            </div>

            <div className="fb-partner-strip-grid">
              <div className="fb-partner-strip-item" title="VestedWorld">
                <Image src="/images/events/partners/trimmed/vestedworld.png" alt="VestedWorld" width={586} height={260} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="Microtraction">
                <Image src="/images/events/partners/trimmed/microtraction.png" alt="Microtraction" width={482} height={300} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="LAVA">
                <Image src="/images/events/partners/trimmed/lava.png" alt="LAVA" width={480} height={480} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="Odu'a Investment Company Limited">
                <Image src="/images/events/partners/trimmed/odua.png" alt="Odu'a Investment Company Limited" width={600} height={141} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="SWIT">
                <Image src="/images/events/partners/trimmed/swit.png" alt="SWIT" width={380} height={380} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="Technext, Exclusive Technology Media Partner">
                <Image src="/images/events/partners/trimmed/technext.png" alt="Technext" width={700} height={148} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="The ISF Forum (Ibadan Startup Fest)">
                <Image src="/images/events/partners/trimmed/isf.png" alt="The ISF Forum" width={650} height={198} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="Nesta Co-Workspace">
                <Image src="/images/events/partners/trimmed/nesta.png" alt="Nesta Co-Workspace" width={650} height={165} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="Izili">
                <Image src="/images/events/partners/trimmed/izili.png" alt="Izili" width={550} height={260} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="Blaaiz">
                <Image src="/images/events/partners/trimmed/blaaiz.png" alt="Blaaiz" width={650} height={141} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="Resilience17">
                <Image src="/images/events/partners/trimmed/resilience17.png" alt="Resilience17" width={650} height={128} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="PletePeers">
                <Image src="/images/events/partners/trimmed/pletepeers.png" alt="PletePeers" width={650} height={149} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="Ibadan Tech Expo (IBTE)">
                <Image src="/images/events/partners/trimmed/ibte.png" alt="Ibadan Tech Expo" width={614} height={260} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="L.E.G.I.T Innovation Hub">
                <Image src="/images/events/partners/trimmed/legit.png" alt="L.E.G.I.T Innovation Hub" width={382} height={400} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="She Leads Africa (SLA)">
                <Image src="/images/events/partners/trimmed/sla.png" alt="She Leads Africa" width={523} height={280} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="Step-Up Summit">
                <Image src="/images/events/partners/trimmed/stepup.png" alt="Step-Up Summit" width={498} height={450} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="ATC Africa">
                <Image src="/images/events/partners/trimmed/atc-africa.png" alt="ATC Africa" width={600} height={235} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="Oyo Talent Tribe">
                <Image src="/images/events/partners/trimmed/oyo.png" alt="Oyo Talent Tribe" width={500} height={264} unoptimized />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Centered Closing CTA: Post-Event Edition 2 & Studio Intake */}
      <section className="ev-centered-closing-section" aria-label="Next Edition and Studio Enquiries">
        <style>{`
          .ev-centered-closing-section {
            background-color: #102C2B;
            color: #F5F4F1;
            padding: clamp(64px, 8vw, 120px) 0;
            text-align: center;
            position: relative;
            border-top: 1px solid rgba(184, 147, 63, 0.25);
          }

          .ev-closing-content {
            width: min(840px, calc(100% - clamp(24px, 5vw, 64px)));
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 20px;
          }

          .ev-closing-eyebrow {
            margin: 0;
            font: 700 12px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.18em;
            text-transform: uppercase;
            color: #C9A54E;
          }

          .ev-closing-title {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(32px, 4.4vw, 56px);
            font-weight: 700;
            line-height: 1.1;
            color: #FFFFFF;
            letter-spacing: -0.03em;
            text-wrap: balance;
          }

          .ev-closing-body {
            margin: 0 0 12px;
            font-size: clamp(16px, 1.3vw, 18.5px);
            line-height: 1.6;
            color: rgba(245, 244, 241, 0.88);
            max-width: 620px;
          }

          .ev-closing-actions {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 20px;
            flex-wrap: wrap;
            margin-top: 10px;
          }

          /* Clean, High-Contrast Popping Register Button */
          .ev-pop-register-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            min-height: 56px;
            padding: 18px 50px;
            background: #B8933F;
            color: #102C2B;
            border: 2px solid #C9A54E;
            border-radius: 4px;
            font: 800 15px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            text-decoration: none;
            transition: all 260ms cubic-bezier(0.16, 1, 0.3, 1);
          }

          @media (max-width: 480px) {
            .ev-pop-register-btn {
              width: 100%;
            }
          }

          .ev-pop-register-btn:hover {
            background: #FFFFFF;
            color: #102C2B;
            border-color: #FFFFFF;
            transform: translateY(-2px);
          }

          .ev-pop-register-btn .pop-arrow {
            font-size: 17px;
            transition: transform 200ms ease;
          }

          .ev-pop-register-btn:hover .pop-arrow {
            transform: translate(3px, -3px);
          }

          .ev-closing-secondary-link {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font: 600 14px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.08em;
            color: rgba(245, 244, 241, 0.85);
            text-decoration: none;
            border-bottom: 1px solid rgba(184, 147, 63, 0.5);
            padding-bottom: 4px;
            transition: all 200ms ease;
          }

          .ev-closing-secondary-link:hover {
            color: #C9A54E;
            border-color: #C9A54E;
          }
        `}</style>

        <div className="ev-closing-content">
          <p className="ev-closing-eyebrow">The Founders Buffet · Edition 1 Complete</p>
          <h2 className="ev-closing-title">Building for the next room?</h2>
          <p className="ev-closing-body">
            The inaugural edition held on Saturday 7 November 2026 in Ibadan. Register your venture with Ighodalo Labs or reach out to partner on Edition 2.
          </p>

          <div className="ev-closing-actions">
            <Link href="/apply/start?path=founder" className="ev-pop-register-btn">
              <span>Bring Your Venture</span>
              <span className="pop-arrow" aria-hidden="true">→</span>
            </Link>
            <Link href="/contact?topic=partner" className="ev-closing-secondary-link">
              <span>Partner for Edition 2</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
