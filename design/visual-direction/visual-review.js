/* ==========================================================================
   IGHODALO LABS · IDENTITY HERO LABORATORY INTERACTION ENGINE
   Document: IL-HERO-FINAL-2026-V1
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Navigation Active State
  const navBtns = document.querySelectorAll('.nav-btn');
  const sections = document.querySelectorAll('.review-section');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 140;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navBtns.forEach(btn => {
      btn.classList.remove('active');
      if (btn.getAttribute('href') === `#${current}`) {
        btn.classList.add('active');
      }
    });
  });

  // 2. IDENTITY HERO LABORATORY SWITCHER
  const heroSwitchBtns = document.querySelectorAll('.hero-switch-btn');
  const heroDisplays = document.querySelectorAll('.hero-instance-display');
  const replayMotionBtn = document.getElementById('replay-hero-motion');
  const staticLockBtn = document.getElementById('toggle-hero-static');

  let isStaticLocked = false;

  function triggerHeroSequence(targetHeroEl) {
    if (!targetHeroEl) return;

    if (isStaticLocked || document.body.classList.contains('reduced-motion')) {
      targetHeroEl.classList.remove('animate-state');
      targetHeroEl.classList.add('resolved-state');
      return;
    }

    targetHeroEl.classList.remove('resolved-state');
    targetHeroEl.classList.add('animate-state');

    // Force layout reflow
    void targetHeroEl.offsetWidth;

    setTimeout(() => {
      targetHeroEl.classList.remove('animate-state');
      targetHeroEl.classList.add('resolved-state');
    }, 60);
  }

  heroSwitchBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      heroSwitchBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const targetId = btn.getAttribute('data-hero');
      heroDisplays.forEach(display => {
        display.classList.remove('active');
        if (display.getAttribute('id') === `hero-display-${targetId}`) {
          display.classList.add('active');
          const heroInner = display.querySelector('.hero-stage-screen');
          triggerHeroSequence(heroInner);
        }
      });
    });
  });

  // Replay Motion Action
  if (replayMotionBtn) {
    replayMotionBtn.addEventListener('click', () => {
      const activeHero = document.querySelector('.hero-instance-display.active .hero-stage-screen');
      triggerHeroSequence(activeHero);
    });
  }

  // Static State Lock Action
  if (staticLockBtn) {
    staticLockBtn.addEventListener('click', () => {
      isStaticLocked = !isStaticLocked;
      heroDisplays.forEach(display => {
        const heroInner = display.querySelector('.hero-stage-screen');
        if (heroInner) {
          if (isStaticLocked) {
            heroInner.classList.remove('animate-state');
            heroInner.classList.add('resolved-state');
          }
        }
      });
      staticLockBtn.textContent = `Static View: ${isStaticLocked ? 'LOCKED' : 'OFF'}`;
      staticLockBtn.style.background = isStaticLocked ? 'rgba(184, 147, 63, 0.25)' : '';
    });
  }

  // Initial trigger on load
  const initialHero = document.querySelector('.hero-instance-display.active .hero-stage-screen');
  if (initialHero) {
    triggerHeroSequence(initialHero);
  }

  // 3. Toggle Confirmation Flags
  const toggleFlagBtn = document.getElementById('toggle-flag');
  let flagsVisible = true;
  if (toggleFlagBtn) {
    toggleFlagBtn.addEventListener('click', () => {
      flagsVisible = !flagsVisible;
      document.querySelectorAll('.review-flag').forEach(flag => {
        flag.style.display = flagsVisible ? 'inline-block' : 'none';
      });
      toggleFlagBtn.textContent = `Flags: ${flagsVisible ? 'ON' : 'OFF'}`;
    });
  }

  // 4. Toggle Reduced Motion Globally
  const toggleMotionBtn = document.getElementById('toggle-motion');
  let isMotionEnabled = true;
  if (toggleMotionBtn) {
    toggleMotionBtn.addEventListener('click', () => {
      isMotionEnabled = !isMotionEnabled;
      document.body.classList.toggle('reduced-motion', !isMotionEnabled);
      toggleMotionBtn.textContent = `Motion: ${isMotionEnabled ? 'Normal' : 'Disabled'}`;

      if (!isMotionEnabled) {
        document.querySelectorAll('.hero-stage-screen').forEach(el => {
          el.classList.remove('animate-state');
          el.classList.add('resolved-state');
        });
      }
    });
  }

});
