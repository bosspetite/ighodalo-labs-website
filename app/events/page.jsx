import Image from 'next/image';
import Link from 'next/link';
import PageIntro from '../components/PageIntro';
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
        <p className="ev-intro-lead">
          Company building is a contact sport. We bring founders, builders and partners together in the same room.
        </p>
      </PageIntro>

      {/* Main Event Showcase: Exactly Matching the Graphic Flyer Design */}
      <section className="fb-showcase-section" aria-label="The Founders Buffet Showcase">
        <style>{`
          .events-page .page-lead p.ev-intro-lead,
          .events-page .ev-intro-lead {
            font-size: clamp(14px, 1.15vw, 16.5px) !important;
            line-height: 1.6;
            color: rgba(245, 244, 241, 0.75);
            max-width: 580px;
            margin-top: 20px;
          }

          .fb-showcase-section {
            background-color: #F5F4F1;
            padding: clamp(36px, 5vw, 84px) 0 clamp(54px, 7vw, 100px);
            border-bottom: 1px solid rgba(24, 58, 55, 0.1);
          }

          .fb-shell {
            width: min(1200px, calc(100% - clamp(24px, 5vw, 64px)));
            margin: 0 auto;
          }

          /* Clean Graphic Flyer Card: Exactly like original graphic, zero borders, zero green box */
          .fb-flyer-card-wrap {
            width: 100%;
            max-width: 1140px;
            margin: 0 auto clamp(36px, 4.5vw, 52px);
            border: 1px solid rgba(24, 58, 55, 0.14);
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 12px 36px rgba(24, 58, 55, 0.05);
            background: #FAF9F4;
            position: relative;
          }

          .fb-clean-flyer-img {
            width: 100%;
            height: auto;
            display: block;
            object-fit: cover;
          }

          /* Coming After: Unified Narrative & Logistics */
          .fb-after-section {
            display: flex;
            flex-direction: column;
            gap: 32px;
          }

          .fb-narrative-copy {
            margin: 0;
            font-size: clamp(16px, 1.8vw, 18.5px);
            line-height: 1.7;
            color: #183A37;
            font-weight: 500;
            max-width: 960px;
          }

          /* 4 Logistics Columns */
          .fb-logistics-strip {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 18px;
            background: #FFFFFF;
            border: 1px solid rgba(24, 58, 55, 0.12);
            border-left: 4px solid #183A37;
            border-radius: 4px;
            padding: 24px clamp(18px, 3vw, 30px);
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);
          }

          @media (max-width: 900px) {
            .fb-logistics-strip {
              grid-template-columns: repeat(2, 1fr);
              gap: 20px;
            }
          }

          @media (max-width: 520px) {
            .fb-logistics-strip {
              grid-template-columns: 1fr;
              gap: 16px;
            }
          }

          .fb-log-item {
            display: flex;
            flex-direction: column;
            gap: 5px;
          }

          .fb-log-label {
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: #7A5F1E;
          }

          .fb-log-val {
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 16px;
            font-weight: 700;
            line-height: 1.25;
            color: #183A37;
          }

          .fb-log-sub {
            font-size: 13px;
            line-height: 1.45;
            color: #5A6966;
          }

          /* Action Buttons */
          .fb-action-row {
            display: flex;
            align-items: center;
            gap: 20px;
            flex-wrap: wrap;
            margin-top: 4px;
          }

          .fb-btn-primary {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            min-height: 54px;
            padding: 16px 42px;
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

          @media (max-width: 480px) {
            .fb-btn-primary {
              width: 100%;
            }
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
        `}</style>

        <div className="fb-shell">
          {/* Main Flyer: Exactly Like The Original Graphic with Zero Borders and No Green Box */}
          <div className="fb-flyer-card-wrap">
            <Image
              src="/images/events/founders-buffet-clean-flyer.jpg"
              alt="The Founders Buffet: A Demo Night in the Lions' Den in Ibadan on Saturday 7 November 2026"
              width={1024}
              height={830}
              className="fb-clean-flyer-img"
              priority
              unoptimized
            />
          </div>

          {/* Section 2: Narrative & Logistics Coming Immediately After */}
          <div className="fb-after-section">
            <p className="fb-narrative-copy">
              A private demo night in Ibadan, hosted by Ighodalo Labs. Ten founders show what they have built. A panel gives honest, practical feedback in front of the room. Real connections happen over food, with a generous hot buffet dinner served at circular banquet tables throughout the pitches so conversation flows naturally between founders and operators. Everyone shares a good meal at the tables. The night belongs to the founders.
            </p>

            <div className="fb-logistics-strip">
              <div className="fb-log-item">
                <span className="fb-log-label">Date & Time</span>
                <span className="fb-log-val">{E.date}</span>
                <span className="fb-log-sub">{E.time}</span>
              </div>
              <div className="fb-log-item">
                <span className="fb-log-label">Location</span>
                <span className="fb-log-val">{E.city}</span>
                <span className="fb-log-sub">{E.venueNote}</span>
              </div>
              <div className="fb-log-item">
                <span className="fb-log-label">Format</span>
                <span className="fb-log-val">10 Live Pitches</span>
                <span className="fb-log-sub">5m demo + 7m unvarnished critique</span>
              </div>
              <div className="fb-log-item">
                <span className="fb-log-label">Capacity</span>
                <span className="fb-log-val">80 Seats Maximum</span>
                <span className="fb-log-sub">Strictly enforced for guest intimacy</span>
              </div>
            </div>

            <div className="fb-action-row">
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
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: clamp(20px, 2.5vw, 32px);
          }

          @media (max-width: 960px) {
            .fb-panellists-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
          }

          @media (max-width: 600px) {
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
            padding: clamp(20px, 2.5vw, 26px);
            display: flex;
            flex-direction: column;
            gap: 10px;
            flex-grow: 1;
          }

          .fb-panellist-badge {
            align-self: flex-start;
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            color: #7A5F1E;
            background: rgba(184, 147, 63, 0.12);
            padding: 5px 10px;
            border-radius: 3px;
          }

          .fb-panellist-name {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 20px;
            font-weight: 800;
            line-height: 1.2;
            color: #183A37;
          }

          .fb-panellist-org {
            font-family: 'Space Grotesk', monospace, sans-serif;
            font-size: 13px;
            font-weight: 600;
            color: #385E5A;
            line-height: 1.35;
          }

          .fb-panellist-bio {
            margin: 4px 0 0;
            font-size: 14px;
            line-height: 1.55;
            color: #5A6966;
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
                  <div className="fb-panellist-org">{p.organization}</div>
                  <p className="fb-panellist-bio">{p.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Official Partners & Media Section */}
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

          /* Featured Media Partner Banner */
          .fb-media-partner-banner {
            background: #FFFFFF;
            border: 1px solid rgba(24, 58, 55, 0.12);
            border-left: 4px solid #B8933F;
            border-radius: 6px;
            padding: clamp(24px, 3.5vw, 36px);
            margin-bottom: clamp(36px, 5vw, 56px);
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 28px;
            flex-wrap: wrap;
          }

          .fb-media-text {
            max-width: 620px;
          }

          .fb-media-label {
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: #7A5F1E;
            display: block;
            margin-bottom: 8px;
          }

          .fb-media-title {
            margin: 0 0 6px;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(20px, 2.2vw, 26px);
            font-weight: 800;
            color: #183A37;
          }

          .fb-media-desc {
            margin: 0;
            font-size: 14.5px;
            line-height: 1.55;
            color: #5A6966;
          }

          .fb-media-logo-wrap {
            height: clamp(38px, 5vw, 52px);
            display: flex;
            align-items: center;
          }

          .fb-media-logo {
            height: 100%;
            width: auto;
            object-fit: contain;
          }

          /* Partner Logos Grid */
          .fb-logos-wall {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: clamp(14px, 2vw, 22px);
            margin-bottom: clamp(36px, 4vw, 52px);
          }

          @media (max-width: 960px) {
            .fb-logos-wall {
              grid-template-columns: repeat(3, minmax(0, 1fr));
            }
          }

          @media (max-width: 640px) {
            .fb-logos-wall {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
          }

          .fb-logo-tile {
            background: #FFFFFF;
            border: 1px solid rgba(24, 58, 55, 0.08);
            border-radius: 6px;
            padding: clamp(18px, 2.5vw, 28px);
            min-height: 110px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: transform 200ms ease, border-color 200ms ease, box-shadow 200ms ease;
          }

          .fb-logo-tile:hover {
            transform: translateY(-2px);
            border-color: rgba(24, 58, 55, 0.22);
            box-shadow: 0 6px 18px rgba(0, 0, 0, 0.04);
          }

          .fb-partner-logo-img {
            max-width: 85%;
            max-height: 52px;
            width: auto;
            height: auto;
            object-fit: contain;
          }

          .fb-seal-strip-wrap {
            margin-top: 36px;
            padding-top: 36px;
            border-top: 1px solid rgba(24, 58, 55, 0.1);
            text-align: center;
          }

          .fb-seal-label {
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: #5A6966;
            margin-bottom: 20px;
            display: block;
          }

          .fb-seal-img {
            width: 100%;
            max-width: 1160px;
            height: auto;
            object-fit: contain;
            margin: 0 auto;
          }
        `}</style>

        <div className="fb-partners-showcase-shell">
          <div className="fb-sec-header">
            <p className="fb-sec-eyebrow">Official Partners</p>
            <h2 className="fb-sec-title">Backing the room.</h2>
            <p className="fb-sec-lead">
              Pan-African venture capital funds, investment syndicates, global innovation foundations and tech media backing the builders in Ibadan.
            </p>
          </div>

          {/* Featured Technology Media Partner: Technext */}
          <div className="fb-media-partner-banner">
            <div className="fb-media-text">
              <span className="fb-media-label">Exclusive Technology Media Partner</span>
              <h3 className="fb-media-title">Technext</h3>
              <p className="fb-media-desc">
                Covering African innovation, startup stories and ecosystem intelligence across the continent.
              </p>
            </div>
            <div className="fb-media-logo-wrap">
              <Image
                src="/images/events/partners/technext.png"
                alt="Technext, Exclusive Technology Media Partner"
                width={240}
                height={56}
                className="fb-media-logo"
              />
            </div>
          </div>

          {/* Transparent Partner Logos Wall */}
          <div className="fb-logos-wall">
            <div className="fb-logo-tile" title="VestedWorld">
              <Image src="/images/events/partners/vestedworld_logo_dark.png" alt="VestedWorld" width={180} height={50} className="fb-partner-logo-img" />
            </div>
            <div className="fb-logo-tile" title="Lagos Angel Venture Associates (LAVA)">
              <Image src="/images/events/partners/lava.png" alt="LAVA" width={150} height={50} className="fb-partner-logo-img" />
            </div>
            <div className="fb-logo-tile" title="Resilience17">
              <Image src="/images/events/partners/resilience17.png" alt="Resilience17" width={180} height={46} className="fb-partner-logo-img" />
            </div>
            <div className="fb-logo-tile" title="Odu'a Investment Company">
              <Image src="/images/events/partners/odua-investment.png" alt="Odu'a Investment Company" width={180} height={48} className="fb-partner-logo-img" />
            </div>
            <div className="fb-logo-tile" title="SWIT">
              <Image src="/images/events/partners/swit_logo.png" alt="SWIT" width={80} height={50} className="fb-partner-logo-img" />
            </div>
            <div className="fb-logo-tile" title="Nesta Workspace">
              <Image src="/images/events/partners/nesta.png" alt="Nesta" width={150} height={48} className="fb-partner-logo-img" />
            </div>
            <div className="fb-logo-tile" title="Izili Group">
              <Image src="/images/events/partners/izili.png" alt="Izili" width={140} height={48} className="fb-partner-logo-img" />
            </div>
            <div className="fb-logo-tile" title="She Leads Africa (SLA)">
              <Image src="/images/events/partners/she-leads-africa-x-official.png" alt="She Leads Africa" width={150} height={50} className="fb-partner-logo-img" />
            </div>
            <div className="fb-logo-tile" title="The ISF Forum">
              <Image src="/images/events/partners/isf-logo6.png" alt="The ISF Forum" width={160} height={48} className="fb-partner-logo-img" />
            </div>
            <div className="fb-logo-tile" title="Ibadan Tech Expo (IBTE)">
              <Image src="/images/events/partners/ibadan-tech-expo.png" alt="Ibadan Tech Expo" width={160} height={50} className="fb-partner-logo-img" />
            </div>
            <div className="fb-logo-tile" title="L.E.G.I.T Innovation Hub">
              <Image src="/images/events/partners/legit-innovation-hub-transparent.png" alt="L.E.G.I.T Innovation Hub" width={80} height={50} className="fb-partner-logo-img" />
            </div>
            <div className="fb-logo-tile" title="Step-Up Summit">
              <Image src="/images/events/partners/step-up-summit.png" alt="Step-Up Summit" width={130} height={48} className="fb-partner-logo-img" />
            </div>
            <div className="fb-logo-tile" title="Oyo Talent Tribe">
              <Image src="/images/events/partners/oyo-talent-tribe.png" alt="Oyo Talent Tribe" width={150} height={50} className="fb-partner-logo-img" />
            </div>
          </div>

          {/* Unified Seal Strip */}
          <div className="fb-seal-strip-wrap">
            <span className="fb-seal-label">Ecosystem Coalition & Partner Strip</span>
            <Image
              src="/images/events/partners-strip.png"
              alt="Official Partners of The Founders Buffet"
              width={2400}
              height={440}
              className="fb-seal-img"
              priority
              unoptimized
            />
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
