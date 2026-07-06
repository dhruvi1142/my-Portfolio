/* ================================================================
   footer.js
   Back-to-top button show/hide + click behaviour, and keeping the
   footer copyright year accurate without manual edits.
   ================================================================ */
(function () {
  'use strict';

  const backToTop = document.getElementById('backToTop');
  const yearEl = document.getElementById('footerYear');

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('is-visible', window.scrollY > 600);
    });

    backToTop.addEventListener('click', () => {
      if (window.AppScroll) {
        window.AppScroll.scrollToId('hero');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }
})();
