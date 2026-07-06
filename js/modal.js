/* ================================================================
   modal.js
   Generic, accessible modal helper shared by the Project Details
   modal and the Certificate Preview modal. Handles open/close,
   Escape key, backdrop click, and focus return.
   ================================================================ */
(function () {
  'use strict';

  let lastFocusedEl = null;

  function openModal(modalEl) {
    if (!modalEl) return;
    lastFocusedEl = document.activeElement;
    modalEl.classList.add('is-open');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const closeBtn = modalEl.querySelector('.modal__close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove('is-open');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  function closeAllModals() {
    document.querySelectorAll('.modal.is-open').forEach(closeModal);
  }

  // Close buttons / backdrop (delegated — works for any modal on the page)
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-modal-close]')) {
      const modalEl = e.target.closest('.modal');
      closeModal(modalEl);
    }
  });

  // Escape key closes any open modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  window.AppModal = { open: openModal, close: closeModal, closeAll: closeAllModals };
})();
