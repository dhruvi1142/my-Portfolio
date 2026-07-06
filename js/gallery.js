/* ================================================================
   gallery.js
   Masonry category filtering + lightbox preview with keyboard and
   button navigation between images. "Lazy loading" here means
   images only render/animate in once scrolled into view (handled
   by scroll.js's .reveal system); this module adds the click-to-
   preview lightbox behaviour on top.
   ================================================================ */
(function () {
  'use strict';

  const filterChips = document.querySelectorAll('[data-gallery-filter]');
  const items = document.querySelectorAll('.masonry__item');
  const lightbox = document.getElementById('lightbox');
  const lightboxMedia = document.getElementById('lightboxMedia');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  let visibleItems = Array.from(items);
  let currentIndex = 0;

  // ---- Category filtering ----
  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      filterChips.forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');

      const category = chip.getAttribute('data-gallery-filter');
      items.forEach((item) => {
        const matches = category === 'all' || item.getAttribute('data-gallery-category') === category;
        item.classList.toggle('is-hidden-filter', !matches);
      });

      visibleItems = Array.from(items).filter((item) => !item.classList.contains('is-hidden-filter'));
    });
  });

  // ---- Lightbox ----
  function openLightbox(item) {
    visibleItems = Array.from(items).filter((el) => !el.classList.contains('is-hidden-filter'));
    currentIndex = visibleItems.indexOf(item);
    renderLightbox();
    if (lightbox) window.AppModal.open(lightbox);
  }

  function renderLightbox() {
    const item = visibleItems[currentIndex];
    if (!item) return;
    const caption = item.querySelector('figcaption');
    const mediaText = item.querySelector('.masonry__media span');

    if (lightboxMedia) lightboxMedia.textContent = mediaText ? mediaText.textContent : 'Preview';
    if (lightboxCaption) lightboxCaption.textContent = caption ? caption.textContent : '';
  }

  function showNext() {
    if (!visibleItems.length) return;
    currentIndex = (currentIndex + 1) % visibleItems.length;
    renderLightbox();
  }

  function showPrev() {
    if (!visibleItems.length) return;
    currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    renderLightbox();
  }

  items.forEach((item) => {
    item.addEventListener('click', () => openLightbox(item));
  });

  if (nextBtn) nextBtn.addEventListener('click', showNext);
  if (prevBtn) prevBtn.addEventListener('click', showPrev);

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
  });
})();
