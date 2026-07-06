/* ================================================================
   loader.js
   Premium page loader: animated progress ring + percentage counter.
   Fades out once the page has finished loading (or a minimum
   perceived-loading time has elapsed, whichever is longer).
   ================================================================ */
(function () {
  'use strict';

  const loaderEl = document.getElementById('loader');
  const percentEl = document.getElementById('loaderPercent');
  const ringProgress = document.querySelector('.loader__ring-progress');

  if (!loaderEl) return;

  const RING_CIRCUMFERENCE = 2 * Math.PI * 52; // matches r=52 in the SVG
  const MIN_DISPLAY_TIME = 1200; // ms — avoid an unpleasant flash
  const startTime = Date.now();

  let progress = 0;
  let pageLoaded = false;

  function setProgress(value) {
    progress = Math.min(value, 100);
    if (percentEl) percentEl.textContent = Math.round(progress) + '%';
    if (ringProgress) {
      const offset = RING_CIRCUMFERENCE - (progress / 100) * RING_CIRCUMFERENCE;
      ringProgress.style.strokeDasharray = String(RING_CIRCUMFERENCE);
      ringProgress.style.strokeDashoffset = String(offset);
    }
  }

  // Simulate smooth progress while real assets load in the background.
  const tick = setInterval(() => {
    const target = pageLoaded ? 100 : Math.min(90, progress + Math.random() * 12);
    setProgress(target);
    if (progress >= 100) {
      clearInterval(tick);
      finishLoading();
    }
  }, 180);

  function finishLoading() {
    const elapsed = Date.now() - startTime;
    const wait = Math.max(0, MIN_DISPLAY_TIME - elapsed);
    setTimeout(() => {
      loaderEl.classList.add('is-hidden');
      document.body.classList.remove('is-loading');
      loaderEl.setAttribute('aria-hidden', 'true');
      // Let the rest of the app know the loader is gone so intro
      // animations (hero, welcome screen) can begin.
      document.dispatchEvent(new CustomEvent('app:loaded'));
      setTimeout(() => loaderEl.remove(), 800);
    }, wait);
  }

  window.addEventListener('load', () => {
    pageLoaded = true;
  });

  // Safety net: never let the loader hang indefinitely.
  setTimeout(() => { pageLoaded = true; }, 4000);
})();
