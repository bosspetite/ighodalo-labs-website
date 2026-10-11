'use client';

import { useEffect, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/*
  One motion layer for the whole page.

  The stylesheet hides an animated element only while <html> carries
  "js-motion". This component adds that class before the browser paints
  the hydrated tree and removes it again if anything throws, so a failed
  bundle or a reduced-motion preference leaves the page complete and still.

  Markup drives everything through data attributes:
    data-anim="split"     headline, revealed word by word behind a mask
    data-anim="rise"      fade and lift when it enters the viewport
    data-anim="wipe"      photograph, revealed by a clip path
    data-anim="draw"      an SVG illustration that draws itself
    data-stagger          direct children animate one after another
    data-parallax="n"     drifts by n across its scroll pass
*/

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

function splitWords(el) {
  if (el.dataset.splitDone) return;
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 3) {
        if (!child.textContent.trim()) return;
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) {
            frag.appendChild(document.createTextNode(' '));
            return;
          }
          const outer = document.createElement('span');
          outer.className = 'sp-w';
          const inner = document.createElement('span');
          inner.className = 'sp-i';
          inner.textContent = tok;
          outer.appendChild(inner);
          frag.appendChild(outer);
        });
        node.replaceChild(frag, child);
      } else if (child.nodeType === 1 && !child.classList.contains('sp-w')) {
        walk(child);
      }
    });
  };
  walk(el);
  el.dataset.splitDone = '1';
}

export default function Motion() {
  useIsomorphicLayoutEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    /*
      A background tab throttles requestAnimationFrame, so a timeline started
      there crawls and the viewer arrives at a half revealed page. Wait for the
      tab to be looked at before hiding anything.
    */
    let cleanup;
    let onVisible;

    const start = () => {
      cleanup = run();
    };

    if (document.visibilityState === 'visible') {
      start();
    } else {
      onVisible = () => {
        if (document.visibilityState !== 'visible') return;
        document.removeEventListener('visibilitychange', onVisible);
        onVisible = undefined;
        start();
      };
      document.addEventListener('visibilitychange', onVisible);
    }

    return () => {
      if (onVisible) document.removeEventListener('visibilitychange', onVisible);
      if (cleanup) cleanup();
    };

    function run() {
    let ctx;
    try {
      gsap.registerPlugin(ScrollTrigger);
      root.classList.add('js-motion');

      ctx = gsap.context(() => {
        /* ------------------------------------------- headline splits */
        gsap.utils.toArray('[data-anim="split"]').forEach((el) => {
          splitWords(el);
          if (el.hasAttribute('data-hero-line')) return; // the hero runs on its own timeline
          gsap.fromTo(
            el.querySelectorAll('.sp-i'),
            { yPercent: 125, y: 0, opacity: 0 },
            {
              yPercent: 0,
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: 'power3.out',
              stagger: 0.04,
              scrollTrigger: { trigger: el, start: 'top 88%', once: true }
            }
          );
        });

        /* ---------------------------------------------------- rise */
        gsap.utils.toArray('[data-anim="rise"]').forEach((el) => {
          gsap.to(el, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 92%', once: true }
          });
        });

        /* ------------------------------------------ staggered groups */
        gsap.utils.toArray('[data-stagger]').forEach((group) => {
          gsap.to(group.querySelectorAll(':scope > *'), {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power2.out',
            stagger: 0.09,
            scrollTrigger: { trigger: group, start: 'top 90%', once: true }
          });
        });

        /*
          Photographs settle rather than snap. The frame fades and lifts, and
          the picture inside eases back from a slight overscale, so the image
          arrives the way a slow pan does instead of flicking into place.
        */
        gsap.utils.toArray('[data-anim="wipe"]').forEach((el) => {
          const trigger = { trigger: el, start: 'top 92%', once: true };
          gsap.to(el, { opacity: 1, y: 0, duration: 1.1, ease: 'power2.out', scrollTrigger: trigger });
          const inner = el.querySelector('img') || el.firstElementChild;
          if (inner) {
            gsap.fromTo(
              inner,
              { scale: 1.1 },
              { scale: 1, duration: 1.9, ease: 'power2.out', scrollTrigger: trigger }
            );
          }
        });

        /* ----------------------------------------- illustrations draw */
        gsap.utils.toArray('[data-anim="draw"]').forEach((el) => {
          el.querySelectorAll('.il-draw, .il-arc, .il-track, .il-loop').forEach((line) => {
            const len = typeof line.getTotalLength === 'function' ? line.getTotalLength() : 0;
            if (!len) return;
            gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
            gsap.to(line, {
              strokeDashoffset: 0,
              duration: 1.5,
              ease: 'power2.inOut',
              scrollTrigger: { trigger: el, start: 'top 85%', once: true }
            });
          });
          gsap.fromTo(
            el.querySelectorAll('.il-node, .il-core, .il-orbit'),
            { scale: 0, transformOrigin: '50% 50%' },
            {
              scale: 1,
              duration: 0.5,
              ease: 'back.out(2)',
              stagger: 0.055,
              delay: 0.4,
              scrollTrigger: { trigger: el, start: 'top 85%', once: true }
            }
          );
        });

        /* --------------------------------------------------- parallax */
        gsap.utils.toArray('[data-parallax]').forEach((el) => {
          const d = parseFloat(el.dataset.parallax) || 6;
          gsap.fromTo(
            el,
            { yPercent: -d },
            {
              yPercent: d,
              ease: 'none',
              scrollTrigger: {
                trigger: el.closest('section') || el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
              }
            }
          );
        });

        /* --------------------------------------------- the gold spine */
        const spine = document.querySelector('[data-spine]');
        if (spine) {
          gsap.to(spine, {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.4 }
          });
        }

        /* -------------------------------- the hero, straight in on load */
        const hero = document.querySelector('[data-hero]');
        if (hero) {
          /*
            Inner pages carry a smaller hero with no photograph and sometimes
            no button, so every step is addressed through a lookup that skips
            anything the page does not have. GSAP warns on an empty target.
          */
          const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.08 });
          const step = (sel, vars, at) => {
            const targets = hero.querySelectorAll(sel);
            if (targets.length) tl.to(targets, vars, at);
          };
          const stepFrom = (sel, from, to, at) => {
            const targets = hero.querySelectorAll(sel);
            if (targets.length) tl.fromTo(targets, from, to, at);
          };

          step('[data-hero-media]', { opacity: 1, y: 0, duration: 1.3, ease: 'power2.out' }, 0);
          stepFrom('[data-hero-media] img', { scale: 1.12 }, { scale: 1, duration: 2.2, ease: 'power2.out' }, 0);
          step('[data-hero-eyebrow]', { y: 0, opacity: 1, duration: 0.6 }, 0.15);
          step('[data-hero-rule]', { scaleX: 1, duration: 0.9 }, 0.3);
          stepFrom(
            '[data-hero-line] .sp-i',
            { yPercent: 125, y: 0, opacity: 0 },
            { yPercent: 0, y: 0, opacity: 1, duration: 0.95, stagger: 0.055 },
            0.4
          );
          step('[data-hero-sub]', { y: 0, opacity: 1, duration: 0.7 }, 0.85);
          step('[data-hero-cta] > *', { y: 0, opacity: 1, duration: 0.6, stagger: 0.09 }, 1.0);
          step('[data-hero-tag]', { y: 0, opacity: 1, duration: 0.6 }, 1.15);
        }
      });

      ScrollTrigger.refresh();
    } catch (err) {
      root.classList.remove('js-motion');
      if (ctx) ctx.revert();
      return undefined;
    }

    return () => {
      ctx.revert();
      root.classList.remove('js-motion');
    };
    }
  }, []);

  return null;
}
