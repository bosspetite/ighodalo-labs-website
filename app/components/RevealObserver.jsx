'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Reveals [data-reveal] elements once as they enter the viewport. Content is
// only hidden when the root carries the `js-reveal` class (set before paint in
// the layout), so it stays visible without JavaScript. Only opacity and
// transform change, so there is no layout shift. Reduced motion is handled in CSS.
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    window.__ilReveal = true;
    const pending = () => document.querySelectorAll('[data-reveal]:not(.is-revealed)');
    if (!('IntersectionObserver' in window)) {
      pending().forEach((el) => el.classList.add('is-revealed'));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    const observeAll = () => pending().forEach((el) => observer.observe(el));
    observeAll();
    // Client navigations can render new sections after this effect runs.
    const late = window.setTimeout(observeAll, 400);
    return () => {
      window.clearTimeout(late);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
