import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="footer-container has-pattern has-pattern-dark-soft" id="site-footer" aria-label="Site footer">
      <style>{`
        .footer-container {
          background-color: #102D2A;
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
          grid-template-columns: 1.5fr 1fr 1fr 1.1fr;
          gap: clamp(36px, 5vw, 64px);
          align-items: start;
        }

        @media (max-width: 960px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 40px;
          }
        }

        @media (max-width: 560px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 36px;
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
          color: #B8933F;
          text-decoration: none;
          display: inline-flex;
          min-height: 44px;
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
          color: #B8933F;
          margin: 0 0 6px;
        }

        .footer-nav-link {
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: 14px;
          color: rgba(245, 244, 241, 0.78);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          /* a comfortable target for a thumb, without changing the rhythm */
          min-height: 44px;
          transition: color 200ms ease, transform 260ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        @media (hover: hover) {
          .footer-nav-link:hover { transform: translateX(3px); }
        }

        .footer-nav-link:hover {
          color: #FFFFFF;
        }

        /* Legal & Registration Block (Integrated into hierarchy) */
        .footer-legal-col {
          display: flex;
          flex-direction: column;
          gap: 12px;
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
                style={{ height: 'auto' }}
              />
            </Link>
            <p className="footer-positioning">
              An AI-native, builders-first venture studio.
            </p>
            <a href="mailto:hello@ighodalolabs.com" className="footer-email-link">
              hello@ighodalolabs.com <span>↗</span>
            </a>
          </div>

          {/* Column 2: Studio Navigation */}
          <nav className="footer-nav-col" aria-label="Studio links">
            <span className="footer-nav-heading">Studio</span>
            <Link className="footer-nav-link" href="/how-it-works">How it works</Link>
            <Link className="footer-nav-link" href="/about">About</Link>
            <Link className="footer-nav-link" href="/contact">Contact</Link>
          </nav>

          {/* Column 3: Apply Navigation */}
          <nav className="footer-nav-col" aria-label="Application links">
            <span className="footer-nav-heading">Apply</span>
            <Link className="footer-nav-link" href="/apply/start?path=founder">Founders</Link>
            <Link className="footer-nav-link" href="/apply/start?path=builder">Builders Network</Link>
            <Link className="footer-nav-link" href="/contact?topic=partner">Partner with us</Link>
          </nav>

          {/* Column 4: Legal & Entity Registration */}
          <div className="footer-legal-col">
            <span className="footer-nav-heading">Legal</span>
            <Link className="footer-nav-link" href="/privacy">Privacy</Link>
            <Link className="footer-nav-link" href="/terms">Terms</Link>
            <p className="footer-legal-copy">
              © 2026 Ighodalo Labs Ltd.<br />
              RC 9713283. Nigeria.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
