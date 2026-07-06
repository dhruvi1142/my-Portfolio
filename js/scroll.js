/* ================================================================
   scroll.js
   Scroll-reveal engine using IntersectionObserver.
   Reveals `.reveal` elements and triggers botanical `.draw-path`
   line animations as they enter the viewport. Also powers the
   "back to top" behaviour used later by the footer (Part 3).
   ================================================================ */
(function () {
  'use strict';

  const revealEls = document.querySelectorAll('.reveal');
  const drawEls = document.querySelectorAll('.draw-path');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    drawEls.forEach((el) => el.classList.add('is-drawn'));
  } else if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const drawObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-drawn');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    drawEls.forEach((el) => drawObserver.observe(el));
  } else {
    // Fallback for very old browsers without IntersectionObserver.
    revealEls.forEach((el) => el.classList.add('is-visible'));
    drawEls.forEach((el) => el.classList.add('is-drawn'));
  }

  window.AppScroll = {
    scrollToId(id) {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };
})();
