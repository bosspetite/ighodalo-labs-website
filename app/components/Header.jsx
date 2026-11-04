'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { getIntakeMode, isPrelaunch, INTAKE_MODE_COPY } from '../../lib/intake-mode.mjs';

/*
  Both menus are deliberately short. The drawer went to four destinations at
  Desmond's request on 26 Oct, and the bar followed on 30 Oct at Bassey's.

  This needs a note, because the shape looks like a fault that was fixed here
  once already. Before the nav work the menus offered four destinations while
  the site had thirteen pages, and Ventures, Team, Builders Network, Events
  and Insights could be reached only from the footer. Nobody had decided
  that; the pages were built and never added.

  What is different now is that it is a decision. The bar keeps Ventures,
  because that is the page proving the studio builds real companies, and the
  footer carries every page on every device as a complete index. Team,
  Builders Network, Events and Insights live there.

  Both lists sit here together so they cannot drift apart again.
*/
const NAV_BAR = [
  ['/how-it-works', 'How it works'],
  ['/ventures', 'Ventures'],
  ['/about', 'About'],
  ['/contact', 'Contact']
];

/* Home is the first drawer link, so this list holds the other destinations. */
const NAV_DRAWER = [
  ['/events', 'Founders Buffet'],
  ['/how-it-works', 'How it works'],
  ['/about', 'About']
];

export default function Header() {
  const pathname = usePathname();
  const onHome = pathname === '/';
  const intakeMode = getIntakeMode();
  const isPre = isPrelaunch();
  const headerBtnText = INTAKE_MODE_COPY[intakeMode]?.headerButton || 'Register interest';

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const firstLinkRef = useRef(null);

  /*
    The drawer closes on navigation. This used to be an effect, which React 19
    flags: setState in an effect body causes a second render pass every time
    the route changes. Comparing the route during render is React's documented
    way to adjust state when an input changes, and it closes the drawer in the
    same render rather than one render later. Code Review #24.
  */
  const [drawerRoute, setDrawerRoute] = useState(pathname);
  if (pathname !== drawerRoute) {
    setDrawerRoute(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (open) firstLinkRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onClickOutside = (event) => {
      if (open && headerRef.current && !headerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onClickOutside);
    };
  }, [open]);

  const isActive = (href) => pathname === href || (href !== '/' && pathname.startsWith(href));
  const isLightNav = !onHome || scrolled;

  return (
    <header
      ref={headerRef}
      className={`site-header ${scrolled ? 'is-scrolled' : ''}`}
    >
      <style>{`
        .site-header {
          position: sticky;
          top: 0;
          z-index: 1000;
          width: 100%;
          background-color: #F5F4F1;
          border-bottom: 1px solid rgba(24, 58, 55, 0.08);
          transition: height 320ms cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 320ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .site-header.is-scrolled {
          box-shadow: 0 2px 16px rgba(24, 58, 55, 0.05);
        }

        .nav-wrap {
          max-width: var(--shell, 1280px);
          margin: 0 auto;
          padding: 0 clamp(20px, 4vw, 40px);
          height: 76px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: height 320ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .site-header.is-scrolled .nav-wrap {
          height: 64px;
        }

        .brand-link {
          display: inline-flex;
          align-items: center;
          text-decoration: none;
          padding-block: 11px;
          margin-block: -11px;
        }

        .brand-logo {
          height: 28px;
          width: auto;
          display: block;
        }

        .nav-center-group {
          display: flex;
          align-items: center;
          gap: 32px;
        }

        .nav-links-desktop {
          display: flex;
          align-items: center;
          gap: 24px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        /* the bar now carries eight destinations, so it steps down
           before it reaches the drawer breakpoint at 900px */
        @media (max-width: 1280px) {
          .nav-links-desktop { gap: 17px; }
          .nav-links-desktop a { font-size: 12px; letter-spacing: 0.05em; }
        }



        .nav-links-desktop a {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-decoration: none;
          color: #183A37;
          transition: color 200ms ease;
          position: relative;
          padding: 6px 0;
        }

        .nav-links-desktop a:hover,
        .nav-links-desktop a.active {
          color: var(--gold-text, #7A5F1E) !important;
        }

        .mobile-nav-list a.mobile-apply-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-top: 10px;
          padding: 14px 24px;
          background: #B8933F;
          color: #102C2B !important;
          border: 1px solid #B8933F;
          border-radius: 2px;
          border-bottom-color: #B8933F !important;
        }

        /* Events / Founders Buffet navigation button */
        .nav-links-desktop a.nav-events-btn {
          display: inline-flex;
          align-items: center;
          padding: 8px 16px;
          background: rgba(184, 147, 63, 0.12);
          border: 1px solid rgba(184, 147, 63, 0.45);
          color: #7A5F1E;
          border-radius: 2px;
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 12.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          transition: all 220ms ease;
        }

        .nav-links-desktop a.nav-events-btn:hover,
        .nav-links-desktop a.nav-events-btn.active {
          background: #B8933F;
          color: #102C2B !important;
          border-color: #B8933F;
        }

        /* Apply: the one thing the site is for, so it is a button, not a link */
        .nav-links-desktop a.nav-apply-btn {
          display: inline-flex;
          align-items: center;
          padding: 10px 20px;
          margin-left: 4px;
          background: #B8933F;
          color: #102C2B;
          border: 1px solid #B8933F;
          border-radius: 2px;
          transition: background-color 250ms cubic-bezier(0.16, 1, 0.3, 1),
                      color 250ms cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 250ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .nav-links-desktop a.nav-apply-btn:hover,
        .nav-links-desktop a.nav-apply-btn.active {
          background: #183A37;
          --gold-text: #C9A54E;
          color: #F5F4F1 !important;
          border-color: #183A37;
        }

        .nav-links-desktop a.nav-apply-btn:focus-visible {
          outline: 2px solid #183A37;
          outline-offset: 3px;
        }

        /* Mobile Hamburger - Always Visible & High Contrast on Warm White */
        .header-toggle-btn {
          display: none;
          background: transparent;
          border: 1px solid rgba(24, 58, 55, 0.22);
          border-radius: 4px;
          padding: 8px;
          cursor: pointer;
          color: #183A37;
          flex-direction: column;
          gap: 5px;
          justify-content: center;
          align-items: center;
          width: 42px;
          height: 42px;
          transition: border-color 200ms ease, background-color 200ms ease;
        }

        .header-toggle-btn:hover,
        .header-toggle-btn:focus-visible {
          border-color: var(--gold-text, #7A5F1E);
          background-color: rgba(184, 147, 63, 0.08);
          outline: none;
        }

        .header-toggle-btn span {
          display: block;
          width: 22px;
          height: 2px;
          background-color: #183A37;
          --gold-text: #C9A54E;
          border-radius: 1px;
          transition: transform 0.22s ease, opacity 0.2s ease, background-color 200ms ease;
        }

        .header-toggle-btn:hover span {
          background-color: var(--gold-text, #7A5F1E);
        }

        .header-toggle-btn.is-open span:first-child {
          transform: translateY(3.5px) rotate(45deg);
        }

        .header-toggle-btn.is-open span:last-child {
          transform: translateY(-3.5px) rotate(-45deg);
        }

        /* Mobile Navigation Drawer */
        .mobile-nav-drawer {
          display: none;
        }

        /*
          Measured on the deployed preview: the bar fits at 1440, 1280 and
          1100, then runs into the logo at 1024 with no gap at all. Eight
          destinations need the width, so the drawer takes over at 1080
          rather than squeezing the bar until it collides.
        */
        @media (max-width: 1080px) {
          .nav-links-desktop {
            display: none;
          }

          .header-status-pill {
            display: none;
          }

          .header-toggle-btn {
            display: flex;
          }

          .mobile-nav-drawer {
            display: block;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: #F5F4F1;
            border-bottom: 1px solid rgba(24, 58, 55, 0.12);
            box-shadow: 0 16px 36px rgba(24, 58, 55, 0.08);
            padding: 20px clamp(20px, 4vw, 40px) 28px;
            box-sizing: border-box;
            transform: translateY(-8px);
            opacity: 0;
            pointer-events: none;
            transition: transform 0.24s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease;
            z-index: 1001;
          }

          .mobile-nav-drawer.is-open {
            transform: translateY(0);
            opacity: 1;
            pointer-events: auto;
          }

          .mobile-nav-list {
            list-style: none;
            margin: 0;
            padding: 0;
            display: flex;
            flex-direction: column;
            /* the hairline under each link carries the rhythm now, so the
               gap moves into the links themselves and each one reaches 44px */
            gap: 0;
          }

          .mnav-heading {
            margin: 18px 0 2px;
            font: 700 10px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.16em;
            text-transform: uppercase;
            color: #B8933F;
          }

          .mnav-contact {
            margin-top: 18px;
          }

          .mobile-nav-list a {
            font-family: 'Space Grotesk', monospace, sans-serif;
            font-size: 15px;
            font-weight: 600;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: #183A37;
            text-decoration: none;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 13px 0;
            border-bottom: 1px solid rgba(24, 58, 55, 0.08);
            transition: color 180ms ease, border-bottom-color 180ms ease, padding-left 180ms ease;
          }

          .mobile-nav-list a:hover,
          .mobile-nav-list a.active {
            color: var(--gold-text, #7A5F1E);
            border-bottom-color: var(--gold-text, #7A5F1E);
            padding-left: 6px;
          }
        }

        @media (max-width: 600px) {
          .nav-wrap {
            padding: 0 16px;
            height: 64px;
          }

          .brand-logo {
            height: 23px;
          }

          .header-actions {
            gap: 8px;
          }

          .header-cta-btn {
            padding: 8px 12px;
            font-size: 11px;
            letter-spacing: 0.05em;
          }

          .header-toggle-btn {
            width: 44px;
            height: 44px;
            padding: 8px;
          }
        }

        @media (max-width: 360px) {
          .nav-wrap {
            padding: 0 12px;
          }

          .brand-logo {
            height: 21px;
          }

          .header-actions {
            gap: 6px;
          }

          .header-cta-btn {
            padding: 7px 9px;
            font-size: 10.5px;
            letter-spacing: 0.04em;
          }
        }
      `}</style>

      <div className="nav-wrap">
        <Link className="brand-link" href="/" aria-label="Ighodalo Labs home" onClick={() => setOpen(false)}>
          <img
            src="/logo-forest.png"
            alt="Ighodalo Labs"
            className="brand-logo"
            width="168"
            height="28"
          />
        </Link>

        <nav className="nav-center-group" aria-label="Primary navigation">
          <ul className="nav-links-desktop">
            {NAV_BAR.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className={isActive(href) ? 'active' : ''}>
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/events"
                className={`nav-events-btn ${isActive('/events') ? 'active' : ''}`}
              >
                Founders Buffet
              </Link>
            </li>
            <li>
              <Link href="/apply" className="nav-apply-btn">
                {headerBtnText}
              </Link>
            </li>
          </ul>
        </nav>

        <button
          ref={toggleRef}
          className={`header-toggle-btn ${open ? 'is-open' : ''}`}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>

      <div
        /* inert, not just aria-hidden: the drawer stays in the DOM when closed
           because it only fades out, so its links were still reachable by Tab.
           inert removes them from the tab order and the accessibility tree. */
        id="mobile-nav-drawer"
        className={`mobile-nav-drawer ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        inert={!open}
      >
        {/*
          Four destinations plus Apply, at Desmond's request on 26 Oct. See
          NAV_DRAWER above for what that means for the pages left out.
        */}
        <nav className="mobile-nav-list">
          <Link
            ref={firstLinkRef}
            href="/"
            className={`mnav-link ${pathname === '/' ? 'active' : ''}`}
            onClick={() => setOpen(false)}
          >
            Home
          </Link>

          {NAV_DRAWER.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className={`mnav-link ${isActive(href) ? 'active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}

          <Link
            href="/contact"
            className={`mnav-link mnav-contact ${isActive('/contact') ? 'active' : ''}`}
            onClick={() => setOpen(false)}
          >
            Contact
          </Link>

          <Link
            href="/apply"
            className="mobile-apply-btn"
            onClick={() => setOpen(false)}
          >
            {headerBtnText}
          </Link>
        </nav>
      </div>
    </header>
  );
}
