'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function Header() {
  const pathname = usePathname();
  const onHome = pathname === '/';
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const firstLinkRef = useRef(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('nav-open', open);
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
      document.body.classList.remove('nav-open');
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onClickOutside);
    };
  }, [open]);

  const isActive = (href) => pathname === href || (href !== '/' && pathname.startsWith(href));

  return (
    <header ref={headerRef} className={onHome ? 'site-header site-header-dark' : 'site-header'}>
      <div className="nav-wrap">
        <Link className="brand" href="/" aria-label="Ighodalo Labs home" onClick={() => setOpen(false)}>
          <img src={onHome ? '/logo-warmwhite.png' : '/logo-forest.png'} alt="Ighodalo Labs" />
        </Link>
        <button
          ref={toggleRef}
          className={open ? 'menu-button is-open' : 'menu-button'}
          type="button"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen((current) => !current)}
        >
          <span className="sr-only">Toggle navigation</span>
          <span />
          <span />
        </button>
        <nav
          id="primary-nav"
          className={open ? 'nav-links is-open' : 'nav-links'}
          aria-label="Primary navigation"
        >
          <Link
            ref={firstLinkRef}
            href="/"
            className={pathname === '/' ? 'active' : ''}
            onClick={() => setOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/how-it-works"
            className={isActive('/how-it-works') ? 'active' : ''}
            onClick={() => setOpen(false)}
          >
            How it works
          </Link>
          <Link
            href="/about"
            className={isActive('/about') ? 'active' : ''}
            onClick={() => setOpen(false)}
          >
            About
          </Link>
          <Link
            href="/contact"
            className={isActive('/contact') ? 'active' : ''}
            onClick={() => setOpen(false)}
          >
            Contact
          </Link>
          <Link
            className="button button-small"
            href="/apply/start?path=founder"
            onClick={() => setOpen(false)}
          >
            Apply
          </Link>
        </nav>
      </div>
    </header>
  );
}
