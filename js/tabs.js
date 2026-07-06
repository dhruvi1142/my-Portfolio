/* ================================================================
   tabs.js
   Accessible tab interface for the Advanced CCC module deep-dive
   (Word / Excel / PowerPoint / Access / Internet). Moves a sliding
   glass indicator behind the active tab.
   ================================================================ */
(function () {
  'use strict';

  const tabButtons = document.querySelectorAll('.ccc-tabs__btn');
  const panels = document.querySelectorAll('.ccc-tabs__panel');
  const indicator = document.getElementById('tabsIndicator');

  if (!tabButtons.length) return;

  function moveIndicator(btn) {
    if (!indicator) return;
    indicator.style.width = btn.offsetWidth + 'px';
    indicator.style.transform = 'translateX(' + btn.offsetLeft + 'px)';
  }

  function activateTab(targetBtn) {
    tabButtons.forEach((btn) => {
      const isActive = btn === targetBtn;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    const targetId = 'panel-' + targetBtn.getAttribute('data-tab');
    panels.forEach((panel) => {
      const isActive = panel.id === targetId;
      panel.classList.toggle('is-active', isActive);
      panel.hidden = !isActive;
    });

    moveIndicator(targetBtn);

    // Re-trigger reveal-dependent animations (mini charts, progress bars)
    // inside the newly shown panel, since they may not have been visible
    // when the page first scrolled past this section.
    const activePanel = document.getElementById(targetId);
    if (activePanel) activePanel.classList.add('is-visible');
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => activateTab(btn));
  });

  // Keyboard navigation between tabs (left/right arrows)
  const tabList = document.querySelector('.ccc-tabs__nav');
  if (tabList) {
    tabList.addEventListener('keydown', (e) => {
      const currentIndex = Array.from(tabButtons).findIndex((b) => b.classList.contains('is-active'));
      let nextIndex = null;
      if (e.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabButtons.length;
      if (e.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabButtons.length) % tabButtons.length;
      if (nextIndex !== null) {
        tabButtons[nextIndex].focus();
        activateTab(tabButtons[nextIndex]);
      }
    });
  }

  // Initialize indicator position once layout is ready.
  window.addEventListener('load', () => {
    const activeBtn = document.querySelector('.ccc-tabs__btn.is-active');
    if (activeBtn) moveIndicator(activeBtn);
  });
  window.addEventListener('resize', () => {
    const activeBtn = document.querySelector('.ccc-tabs__btn.is-active');
    if (activeBtn) moveIndicator(activeBtn);
  });
})();
