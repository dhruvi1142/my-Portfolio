/* ================================================================
   cursor.js
   Custom cursor (dot + trailing ring) for desktop, fine-pointer
   devices only. Automatically disabled on touch devices and when
   the user prefers reduced motion.
   ================================================================ */
(function () {
  'use strict';

  const cursor = document.getElementById('customCursor');
  if (!cursor) return;

  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!isFinePointer || prefersReducedMotion) return;

  const dot = cursor.querySelector('.custom-cursor__dot');
  const ring = cursor.querySelector('.custom-cursor__ring');

  let ringX = 0, ringY = 0, targetX = 0, targetY = 0;

  document.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    cursor.classList.add('is-active');
    if (dot) {
      dot.style.left = targetX + 'px';
      dot.style.top = targetY + 'px';
    }
  });

  document.addEventListener('mouseleave', () => cursor.classList.remove('is-active'));

  // Smooth trailing motion for the ring using a simple lerp loop.
  function animateRing() {
    ringX += (targetX - ringX) * 0.18;
    ringY += (targetY - ringY) * 0.18;
    if (ring) {
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
    }
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Enlarge the ring over interactive elements.
  const interactiveSelector = 'a, button, input, textarea, .project-card, .certificate-card, .masonry__item, .skill-card, .ccc-tabs__btn';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveSelector)) cursor.classList.add('is-hover');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveSelector)) cursor.classList.remove('is-hover');
  });
})();
