import Image from 'next/image';
import Link from 'next/link';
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
      {/* New Hero Section: Writing on Left, Full-Height Documentary Photo on Right */}
      <section className="fb-hero-section" aria-label="The Founders Buffet Showcase">
        <style>{`
          .fb-hero-section {
            background-color: #F5F4F1;
            min-height: calc(100vh - 76px);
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
            padding: clamp(44px, 5vw, 76px) clamp(28px, 4vw, 64px);
            max-width: 760px;
            margin-left: auto;
            width: 100%;
          }

          .fb-hero-brand {
            margin-bottom: clamp(16px, 2vw, 22px);
          }

          .fb-hero-brand-logo {
            height: clamp(22px, 2.2vw, 28px);
            width: auto;
            display: block;
          }

          .fb-hero-title {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(44px, 5.2vw, 80px);
            font-weight: 800;
            line-height: 0.92;
            letter-spacing: -0.04em;
            color: #183A37;
          }

          .fb-hero-gold {
            color: #B8933F;
            font-style: italic;
            font-family: 'Playfair Display', Georgia, serif;
            font-weight: 700;
          }

          .fb-hero-sub-wrap {
            margin: clamp(10px, 1.4vw, 16px) 0 clamp(18px, 2.2vw, 26px);
          }

          .fb-hero-sub {
            margin: 0 0 6px;
            font-family: 'Playfair Display', Georgia, serif;
            font-size: clamp(19px, 2.2vw, 28px);
            font-weight: 600;
            font-style: italic;
            color: #7A5F1E;
            letter-spacing: -0.015em;
            line-height: 1.25;
          }

          .fb-hero-squiggle {
            display: block;
            width: clamp(110px, 14vw, 150px);
            height: auto;
          }

          .fb-hero-narrative {
            margin: 0 0 clamp(20px, 2.5vw, 28px);
            font-size: clamp(15px, 1.15vw, 17px);
            line-height: 1.65;
            color: #24413E;
            font-weight: 500;
            max-width: 600px;
          }

          /* 4 Logistics Columns inside Hero */
          .fb-hero-logistics {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 14px;
            background: #FFFFFF;
            border: 1px solid rgba(24, 58, 55, 0.12);
            border-left: 4px solid #183A37;
            border-radius: 4px;
            padding: 18px clamp(14px, 2vw, 20px);
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);
            margin-bottom: clamp(22px, 2.6vw, 30px);
          }

          @media (max-width: 1240px) and (min-width: 961px) {
            .fb-hero-logistics {
              grid-template-columns: repeat(2, 1fr);
              gap: 14px;
            }
          }

          .fb-hero-log-item {
            display: flex;
            flex-direction: column;
            gap: 4px;
          }

          .fb-hero-log-label {
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: #7A5F1E;
          }

          .fb-hero-log-val {
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 15px;
            font-weight: 700;
            line-height: 1.25;
            color: #183A37;
          }

          .fb-hero-log-sub {
            font-size: 12px;
            line-height: 1.4;
            color: #5A6966;
          }

          /* Action Buttons */
          .fb-hero-actions {
            display: flex;
            align-items: center;
            gap: 20px;
            flex-wrap: wrap;
          }

          .fb-btn-primary {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            min-height: 52px;
            padding: 15px 40px;
            background: #B8933F;
            color: #102C2B;
            border: 2px solid #C9A54E;
            border-radius: 4px;
            font: 800 14px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.1em;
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
            font-size: 16px;
            transition: transform 200ms ease;
          }

          .fb-btn-primary:hover .btn-arrow {
            transform: translate(3px, -3px);
          }

          .fb-link-partner {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font: 600 13.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.08em;
            color: #183A37;
            text-decoration: none;
            border-bottom: 1px solid rgba(24, 58, 55, 0.35);
            padding-bottom: 3px;
            transition: all 200ms ease;
          }

          .fb-link-partner:hover {
            color: #7A5F1E;
            border-color: #7A5F1E;
          }

          /* Right Column: Full-Height Image from top of hero to bottom */
          .fb-hero-right {
            position: relative;
            width: 100%;
            height: 100%;
            min-height: calc(100vh - 76px);
            background: #EDE8DE;
          }

          .fb-hero-photo {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: center 20%;
            display: block;
          }

          /* Responsive Breakpoint for Mobile & Tablet */
          @media (max-width: 960px) {
            .fb-hero-section {
              display: flex;
              flex-direction: column;
              min-height: auto;
            }

            .fb-hero-left {
              padding: clamp(36px, 6vw, 56px) clamp(20px, 5vw, 36px) clamp(28px, 4vw, 40px);
              max-width: 100%;
              margin: 0;
            }

            .fb-hero-logistics {
              grid-template-columns: repeat(2, 1fr);
              gap: 16px;
            }

            .fb-hero-right {
              width: calc(100% - clamp(24px, 5vw, 64px));
              margin: 0 auto clamp(36px, 6vw, 60px);
              height: clamp(380px, 85vw, 580px);
              min-height: auto;
              border-radius: 8px;
              overflow: hidden;
              box-shadow: 0 12px 36px rgba(24, 58, 55, 0.08);
            }
          }

          @media (max-width: 520px) {
            .fb-hero-logistics {
              grid-template-columns: 1fr;
              gap: 14px;
            }

            .fb-btn-primary {
              width: 100%;
            }
          }
        `}</style>

        <div className="fb-hero-left">
          <div className="fb-hero-brand">
            <Image
              src="/logo-forest.png"
              alt="Ighodalo Labs logo"
              width={140}
              height={28}
              className="fb-hero-brand-logo"
              priority
            />
          </div>

          <h1 className="fb-hero-title">
            The<br />
            Founders<br />
            <span className="fb-hero-gold">Buffet</span>
          </h1>

          <div className="fb-hero-sub-wrap">
            <p className="fb-hero-sub">{E.subtitle}</p>
            <svg className="fb-hero-squiggle" viewBox="0 0 160 12" fill="none" aria-hidden="true">
              <path d="M2 7c24-5 44 4 68-2s40-4 68 1c7 1 14 1 20-1" stroke="#B8933F" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>

          <p className="fb-hero-narrative">
            A private demo night in Ibadan, hosted by Ighodalo Labs. Ten founders show what they have built. A panel gives honest, practical feedback in front of the room. Real connections happen over food, with a generous hot buffet dinner served at circular banquet tables throughout the pitches so conversation flows naturally between founders and operators. Everyone shares a good meal at the tables. The night belongs to the founders.
          </p>

          <div className="fb-hero-logistics">
            <div className="fb-hero-log-item">
              <span className="fb-hero-log-label">Date & Time</span>
              <span className="fb-hero-log-val">{E.date}</span>
              <span className="fb-hero-log-sub">{E.time}</span>
            </div>
            <div className="fb-hero-log-item">
              <span className="fb-hero-log-label">Location</span>
              <span className="fb-hero-log-val">{E.city}</span>
              <span className="fb-hero-log-sub">{E.venueNote}</span>
            </div>
            <div className="fb-hero-log-item">
              <span className="fb-hero-log-label">Format</span>
              <span className="fb-hero-log-val">10 Live Pitches</span>
              <span className="fb-hero-log-sub">5m demo + 7m unvarnished critique</span>
            </div>
            <div className="fb-hero-log-item">
              <span className="fb-hero-log-label">Capacity</span>
              <span className="fb-hero-log-val">80 Seats Maximum</span>
              <span className="fb-hero-log-sub">Strictly enforced for guest intimacy</span>
            </div>
          </div>

          <div className="fb-hero-actions">
            <a
              href={E.lumaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="fb-btn-primary"
            >
              <span>Register</span>
              <span className="btn-arrow" aria-hidden="true">↗</span>
            </a>
            <Link href="/contact?topic=partner" className="fb-link-partner">
              <span>Partner or panellist enquiries</span>
              <span aria-hidden="true">→</span>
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
            grid-template-columns: repeat(5, minmax(0, 1fr));
            gap: clamp(24px, 3.5vw, 40px) clamp(16px, 2.5vw, 28px);
            align-items: center;
            justify-items: center;
          }

          @media (max-width: 960px) {
            .fb-partner-strip-grid {
              grid-template-columns: repeat(3, minmax(0, 1fr));
            }
          }

          @media (max-width: 580px) {
            .fb-partner-strip-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
          }

          .fb-partner-strip-item {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 8px 12px;
            min-height: 72px;
            transition: transform 180ms ease, opacity 180ms ease;
          }

          .fb-partner-strip-item:hover {
            transform: translateY(-2px);
          }

          .fb-partner-strip-item img {
            width: auto;
            height: auto;
            max-width: 190px;
            max-height: clamp(42px, 5vw, 58px);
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
                <Image src="/images/events/partners/trimmed/vestedworld.png" alt="VestedWorld" width={226} height={100} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="LAVA">
                <Image src="/images/events/partners/trimmed/lava.png" alt="LAVA" width={199} height={80} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="Resilience17">
                <Image src="/images/events/partners/trimmed/resilience17.png" alt="Resilience17" width={340} height={67} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="Odu'a Investment Company Limited">
                <Image src="/images/events/partners/trimmed/odua.png" alt="Odu'a Investment Company Limited" width={332} height={78} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="Nesta Co-Workspace">
                <Image src="/images/events/partners/trimmed/nesta.png" alt="Nesta Co-Workspace" width={296} height={75} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="Izili">
                <Image src="/images/events/partners/trimmed/izili.png" alt="Izili" width={201} height={95} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="Microtraction">
                <Image src="/images/events/partners/trimmed/microtraction.png" alt="Microtraction" width={132} height={82} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="Blaaiz">
                <Image src="/images/events/partners/trimmed/blaaiz.png" alt="Blaaiz" width={280} height={61} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="Technext, Exclusive Technology Media Partner">
                <Image src="/images/events/partners/trimmed/technext.png" alt="Technext" width={340} height={62} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="The ISF Forum (Ibadan Startup Fest)">
                <Image src="/images/events/partners/trimmed/isf.png" alt="The ISF Forum" width={262} height={80} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="Ibadan Tech Expo (IBTE)">
                <Image src="/images/events/partners/trimmed/ibte.png" alt="Ibadan Tech Expo" width={214} height={90} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="L.E.G.I.T Innovation Hub">
                <Image src="/images/events/partners/trimmed/legit.png" alt="L.E.G.I.T Innovation Hub" width={100} height={105} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="She Leads Africa (SLA)">
                <Image src="/images/events/partners/trimmed/sla.png" alt="She Leads Africa" width={168} height={90} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="Step-Up Summit">
                <Image src="/images/events/partners/trimmed/stepup.png" alt="Step-Up Summit" width={119} height={105} unoptimized />
              </div>
              <div className="fb-partner-strip-item" title="Oyo Talent Tribe">
                <Image src="/images/events/partners/trimmed/oyo.png" alt="Oyo Talent Tribe" width={180} height={95} unoptimized />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Centered Closing CTA: Clean & Popping without Radial Blur Shadows */}
      <section className="ev-centered-closing-section" aria-label="Register for The Founders Buffet">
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
          <p className="ev-closing-eyebrow">The Founders Buffet</p>
          <h2 className="ev-closing-title">Ready to be in the room?</h2>
          <p className="ev-closing-body">
            Reserve your seat for Saturday 7 November 2026 in Ibadan. Attendance is capped strictly at 80 founders, partners and builders.
          </p>

          <div className="ev-closing-actions">
            <a
              href={E.lumaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ev-pop-register-btn"
            >
              <span>Register</span>
              <span className="pop-arrow" aria-hidden="true">↗</span>
            </a>
            <Link href="/contact?topic=partner" className="ev-closing-secondary-link">
              <span>Partner or sponsor enquiries</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
