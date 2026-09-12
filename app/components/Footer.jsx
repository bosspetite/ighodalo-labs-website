import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="footer-container" id="site-footer" aria-label="Site footer">
      <style>{`
        .footer-container {
          background-color: var(--forest, #183A37);
          color: var(--warm, #F5F4F1);
          padding: 80px 0 36px;
          border-top: 1px solid rgba(226, 224, 218, 0.12);
        }

        .footer-shell {
          max-width: var(--shell, 1200px);
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        /* 3-Column Top Grid */
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 64px;
          padding-bottom: 64px;
          border-bottom: 1px solid rgba(226, 224, 218, 0.1);
        }

        @media (max-width: 800px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 40px;
            padding-bottom: 48px;
          }
        }

        /* Brand Column (Left) */
        .footer-brand-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 18px;
          max-width: 380px;
        }

        .footer-logo-img {
          width: 200px;
          height: auto;
          display: block;
        }

        .footer-positioning {
          font-size: 14.5px;
          line-height: 1.6;
          color: rgba(245, 244, 241, 0.7);
          margin: 0;
        }

        .footer-email-link {
          font: 600 14px/1.2 'Space Grotesk', sans-serif;
          color: var(--gold, #B8933F);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: color 0.2s ease, transform 0.15s ease;
        }

        .footer-email-link:hover {
          color: #d4ab53;
          transform: translateX(2px);
        }

        /* Navigation Columns (Middle & Right) */
        .footer-nav-col {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .footer-nav-heading {
          font: 600 11px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0 0 4px;
        }

        .footer-nav-link {
          font-size: 14px;
          color: rgba(245, 244, 241, 0.75);
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .footer-nav-link:hover {
          color: #FFFFFF;
        }

        /* Bottom Row */
        .footer-bottom-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 28px;
          gap: 20px;
          flex-wrap: wrap;
        }

        @media (max-width: 600px) {
          .footer-bottom-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
        }

        .footer-legal-copy {
          font-size: 12px;
          line-height: 1.5;
          color: rgba(245, 244, 241, 0.45);
          margin: 0;
        }

        .footer-legal-links {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .footer-legal-item {
          font-size: 12px;
          color: rgba(245, 244, 241, 0.55);
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .footer-legal-item:hover {
          color: var(--warm, #F5F4F1);
        }
      `}</style>

      <div className="footer-shell">
        <div className="footer-grid">
          {/* LEFT: Brand & Contact */}
          <div className="footer-brand-col">
            <Link href="/" aria-label="Ighodalo Labs Home">
              <Image 
                src="/logo-warmwhite.png" 
                alt="Ighodalo Labs" 
                width={200} 
                height={63} 
                priority
                unoptimized
                className="footer-logo-img"
              />
            </Link>
            <p className="footer-positioning">
              An AI-native, builders-first Venture Studio bringing founders, builders, and execution together.
            </p>
            <a href="mailto:hello@ighodalolabs.com" className="footer-email-link">
              hello@ighodalolabs.com
            </a>
          </div>

          {/* MIDDLE: Studio Links */}
          <nav className="footer-nav-col" aria-label="Studio links">
            <span className="footer-nav-heading">Studio</span>
            <Link className="footer-nav-link" href="/how-it-works">How it works</Link>
            <Link className="footer-nav-link" href="/about">About</Link>
            <Link className="footer-nav-link" href="/contact">Contact</Link>
          </nav>

          {/* RIGHT: Apply Links */}
          <nav className="footer-nav-col" aria-label="Application links">
            <span className="footer-nav-heading">Apply</span>
            <Link className="footer-nav-link" href="/apply/start?path=founder">Founder</Link>
            <Link className="footer-nav-link" href="/apply/start?path=builder">Builder</Link>
            <Link className="footer-nav-link" href="/apply/start?path=community">Community & Partners</Link>
          </nav>
        </div>

        {/* BOTTOM ROW: Legal & Jurisdiction */}
        <div className="footer-bottom-row">
          <p className="footer-legal-copy">
            © 2026 Ighodalo Labs Ltd. RC 9713283. Nigeria.
          </p>
          <div className="footer-legal-links">
            <Link className="footer-legal-item" href="/privacy">Privacy</Link>
            <Link className="footer-legal-item" href="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
