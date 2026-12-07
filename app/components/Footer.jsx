import Link from 'next/link';
import { liveSocial } from '../../lib/studio-content.mjs';
import Image from 'next/image';

export default function Footer() {
  const social = liveSocial();
  return (
    <footer className="footer-container" id="site-footer" aria-label="Site footer">
      <style>{`
        .footer-container {
          background-color: #102D2A;
          --gold-text: #C9A54E;
          color: #F5F4F1;
          padding: clamp(72px, 8vw, 100px) 0 48px;
          border-top: 1px solid rgba(184, 147, 63, 0.25);
          position: relative;
        }

        .footer-shell {
          max-width: var(--shell, 1280px);
          margin: 0 auto;
          padding: 0 clamp(24px, 4vw, 48px);
          box-sizing: border-box;
        }

        /* Unified 4-Column Composition */
        .footer-grid {
          display: grid;
          grid-template-columns: 1.6fr 1fr 1.1fr 0.8fr 1.1fr;
          gap: clamp(28px, 3.4vw, 48px);
          align-items: start;
        }

        @media (max-width: 1100px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr 1fr;
            gap: 40px;
          }
        }

        @media (max-width: 960px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 40px;
          }

          /* On touch, each nav link becomes its own 44px row. The gap
             moves into the links so the column grows as little as possible. */
          .footer-nav-col { gap: 0; }

          .footer-nav-link {
            display: block;
            padding-block: 11px;
          }
        }

        @media (max-width: 560px) {
          /* One full width column made the footer a very long scroll.
             The link columns now sit two up, with the brand block
             spanning the full width above them. */
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 30px 24px;
          }

          .footer-brand-col {
            grid-column: 1 / -1;
          }
        }

        /* Identity Column (Left) */
        .footer-brand-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 16px;
          max-width: 360px;
        }

        .footer-logo-img {
          width: 190px;
          height: auto;
          display: block;
        }

        .footer-positioning {
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: 14.5px;
          line-height: 1.6;
          color: rgba(245, 244, 241, 0.78);
          margin: 0;
        }

        .footer-email-link {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 13.5px;
          font-weight: 600;
          padding-block: 12px;
          margin-block: -12px;
          color: var(--gold-text, #7A5F1E);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: color 250ms ease;
        }

        .footer-email-link:hover {
          color: #D4AB53;
        }

        /* Navigation Columns */
        .footer-nav-col {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .footer-nav-heading {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold-text, #7A5F1E);
          margin: 0 0 6px;
        }

        .footer-nav-link {
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: 14px;
          color: rgba(245, 244, 241, 0.78);
          text-decoration: none;
          transition: color 200ms ease;
        }

        .footer-nav-link:hover {
          color: var(--gold-text, #7A5F1E);
        }

        /* Legal & Registration Block (Integrated into hierarchy) */
        .footer-legal-col {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .footer-social {
          display: flex;
          flex-wrap: wrap;
          gap: 18px;
          margin-top: 4px;
        }

        .footer-social-link {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          /* 23x13 was too small to tap. The padding builds a 44px
             target and the negative margin keeps the text where it was. */
          min-height: 44px;
          padding-inline: 11px;
          margin-inline: -11px;
          margin-block: -15px;
          font: 600 13px/1 'Space Grotesk', monospace, sans-serif;
          letter-spacing: 0.06em;
          color: rgba(245, 244, 241, 0.74);
          text-decoration: none;
          transition: color 200ms ease;
        }

        .footer-social-link:hover,
        .footer-social-link:focus-visible {
          color: #C9A54E;
        }

        .footer-legal-copy {
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: 13px;
          line-height: 1.55;
          color: rgba(245, 244, 241, 0.55);
          margin: 6px 0 0;
        }
      `}</style>

      <div className="footer-shell">
        <div className="footer-grid">
          {/* Column 1: Identity & Contact */}
          <div className="footer-brand-col">
            <Link href="/" aria-label="Ighodalo Labs Home">
              <Image 
                src="/logo-warmwhite.png" 
                alt="Ighodalo Labs" 
                width={190} 
                height={60} 
                priority
                className="footer-logo-img"
              />
            </Link>
            <p className="footer-positioning">
              An AI-native, builders-first venture studio.
            </p>
            <a href="mailto:hello@ighodalolabs.com" className="footer-email-link">
              hello@ighodalolabs.com <span>↗</span>
            </a>
            <a
              href="https://wa.me/2347062023568"
              className="footer-email-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              +234 706 202 3568 <span>↗</span>
            </a>

            {/* Only profiles marked live in lib/studio-content.mjs appear here. */}
            {social.length > 0 && (
              <div className="footer-social">
                {social.map((s) => (
                  <a
                    key={s.id}
                    className="footer-social-link"
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer me"
                  >
                    {s.name} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Studio Navigation */}
          <nav className="footer-nav-col" aria-label="Studio links">
            <span className="footer-nav-heading">Studio</span>
            <Link className="footer-nav-link" href="/how-it-works">How it works</Link>
            <Link className="footer-nav-link" href="/about">About</Link>
            <Link className="footer-nav-link" href="/ventures">Ventures</Link>
            <Link className="footer-nav-link" href="/team">Team</Link>
            <Link className="footer-nav-link" href="/contact">Contact</Link>
          </nav>

          {/* Column 3: Apply & Network Navigation */}
          <nav className="footer-nav-col" aria-label="Network and application links">
            <span className="footer-nav-heading">Network</span>
            <Link className="footer-nav-link" href="/apply/start?path=founder">Founders</Link>
            <Link className="footer-nav-link" href="/builders">Builders Network</Link>
            <Link className="footer-nav-link" href="/pods">Builder Pods</Link>
            <Link className="footer-nav-link" href="/contact?topic=partner">Partner with us</Link>
            <Link className="footer-nav-link" href="/how-it-works#faq">FAQ</Link>
          </nav>

          {/* Column 4: What the studio publishes */}
          <nav className="footer-nav-col" aria-label="Studio publishing links">
            <span className="footer-nav-heading">More</span>
            <Link className="footer-nav-link" href="/events">Events</Link>
            <Link className="footer-nav-link" href="/insights">Insights</Link>
          </nav>

          {/* Column 5: Legal & Entity Registration */}
          <div className="footer-legal-col">
            <span className="footer-nav-heading">Legal</span>
            <Link className="footer-nav-link" href="/privacy">Privacy</Link>
            <Link className="footer-nav-link" href="/terms">Terms</Link>
            <p className="footer-legal-copy">
              © 2026 Ighodalo Labs Ltd.<br />
              RC 9713283. Ibadan, Nigeria.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
