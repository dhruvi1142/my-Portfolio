/* ================================================================
   projects.js
   Category filtering for the projects grid + populating and
   opening the shared project-details modal from each card's
   data attributes.
   ================================================================ */
(function () {
  'use strict';

  const filterChips = document.querySelectorAll('.filter-chip');
  const projectCards = document.querySelectorAll('.project-card');
  const modal = document.getElementById('projectModal');

  // ---- Category filtering ----
  function applyFilter(category) {
    projectCards.forEach((card) => {
      const matches = category === 'all' || card.getAttribute('data-category') === category;
      card.classList.toggle('is-hidden-filter', !matches);
    });
  }

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      filterChips.forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      applyFilter(chip.getAttribute('data-filter'));
    });
  });

  // ---- Project details modal ----
  if (modal) {
    const tagEl = document.getElementById('projectModalTag');
    const titleEl = document.getElementById('projectModalTitle');
    const descEl = document.getElementById('projectModalDesc');
    const techEl = document.getElementById('projectModalTech');
    const outcomeEl = document.getElementById('projectModalOutcome');
    const previewBtn = document.getElementById('projectModalPreview');

    const categoryLabels = {
      ccc: 'CCC', excel: 'Excel', ppt: 'PowerPoint', word: 'Word', personal: 'Personal'
    };

    projectCards.forEach((card) => {
      const viewBtn = card.querySelector('.project-card__view');
      if (!viewBtn) return;

      viewBtn.addEventListener('click', () => {
        const category = card.getAttribute('data-category');
        if (tagEl) tagEl.textContent = categoryLabels[category] || category;
        if (titleEl) titleEl.textContent = card.getAttribute('data-title') || '';
        if (descEl) descEl.textContent = card.getAttribute('data-desc') || '';
        if (techEl) techEl.textContent = card.getAttribute('data-tech') || '';
        if (outcomeEl) outcomeEl.textContent = card.getAttribute('data-outcome') || '';
        if (previewBtn) previewBtn.setAttribute('href', '#projects');

        window.AppModal.open(modal);
      });
    });
  }
})();
