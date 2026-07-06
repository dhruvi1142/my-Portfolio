/* ================================================================
   certificate.js
   Opens the shared certificate-preview modal populated from each
   certificate card's data attributes (title, issuer, date, ID,
   skills learned).
   ================================================================ */
(function () {
  'use strict';

  const certCards = document.querySelectorAll('.certificate-card');
  const modal = document.getElementById('certificateModal');
  if (!modal || !certCards.length) return;

  const titleEl = document.getElementById('certModalTitle');
  const issuerEl = document.getElementById('certModalIssuer');
  const dateEl = document.getElementById('certModalDate');
  const idEl = document.getElementById('certModalId');
  const skillsEl = document.getElementById('certModalSkills');

  certCards.forEach((card) => {
    function open() {
      if (titleEl) titleEl.textContent = card.getAttribute('data-title') || '';
      if (issuerEl) issuerEl.textContent = card.getAttribute('data-issuer') || '';
      if (dateEl) dateEl.textContent = card.getAttribute('data-date') || '';
      if (idEl) idEl.textContent = card.getAttribute('data-id') || '';
      if (skillsEl) skillsEl.textContent = card.getAttribute('data-skills') || '';
      window.AppModal.open(modal);
    }

    card.addEventListener('click', open);
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', 'Preview certificate: ' + (card.getAttribute('data-title') || ''));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
})();
