/* ================================================================
   skills.js
   Animates circular skill-ring percentages and horizontal skill
   bars once they scroll into view. Each element animates once.
   ================================================================ */
(function () {
  'use strict';

  const RING_CIRCUMFERENCE = 2 * Math.PI * 38; // matches r=38 in the skill ring SVG
  const skillCards = document.querySelectorAll('.skill-card');
  const skillBars = document.querySelectorAll('.skill-bar__fill');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animateRing(card) {
    const target = parseInt(card.getAttribute('data-skill'), 10) || 0;
    const ringFill = card.querySelector('.skill-ring-fill');
    const percentLabel = card.querySelector('.skill-card__percent');

    if (ringFill) {
      ringFill.style.strokeDasharray = String(RING_CIRCUMFERENCE);
      const offset = RING_CIRCUMFERENCE - (target / 100) * RING_CIRCUMFERENCE;
      // Force layout so the transition actually plays.
      requestAnimationFrame(() => { ringFill.style.strokeDashoffset = String(offset); });
    }

    if (percentLabel) {
      if (prefersReducedMotion) {
        percentLabel.textContent = target + '%';
        return;
      }
      const duration = 1400;
      const start = performance.now();
      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        percentLabel.textContent = Math.round(eased * target) + '%';
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
  }

  function animateBar(fillEl) {
    const target = parseInt(fillEl.getAttribute('data-fill'), 10) || 0;
    const numEl = fillEl.closest('.skill-bar').querySelector('.skill-bar__num');

    fillEl.style.width = target + '%';

    if (numEl) {
      if (prefersReducedMotion) {
        numEl.textContent = target + '%';
        return;
      }
      const duration = 1400;
      const start = performance.now();
      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        numEl.textContent = Math.round(eased * target) + '%';
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.classList.contains('skill-card')) {
              animateRing(entry.target);
            } else {
              animateBar(entry.target);
            }
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    skillCards.forEach((card) => observer.observe(card));
    skillBars.forEach((bar) => observer.observe(bar));
  } else {
    skillCards.forEach(animateRing);
    skillBars.forEach(animateBar);
  }
})();
