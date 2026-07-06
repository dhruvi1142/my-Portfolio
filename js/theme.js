/* ================================================================
   theme.js
   Handles light/dark theme: system detection, toggle, persistence.
   ================================================================ */
(function () {
  'use strict';

  const root = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  const STORAGE_KEY = 'theme';

  function systemPrefersDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#101615' : '#4F7A65');
    }
  }

  function getInitialTheme() {
    const saved = window.AppStorage.get(STORAGE_KEY, null);
    if (saved === 'light' || saved === 'dark') return saved;
    return systemPrefersDark() ? 'dark' : 'light';
  }

  let currentTheme = getInitialTheme();
  applyTheme(currentTheme);

  function toggleTheme() {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(currentTheme);
    window.AppStorage.set(STORAGE_KEY, currentTheme);

    if (window.AppToast && typeof window.AppToast.show === 'function') {
      window.AppToast.show(
        currentTheme === 'dark' ? 'Dark mode enabled' : 'Light mode enabled',
        'info'
      );
    }
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleTheme);
  }

  // Follow system changes only if the user has not made an explicit choice.
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      const saved = window.AppStorage.get(STORAGE_KEY, null);
      if (saved === null) {
        currentTheme = e.matches ? 'dark' : 'light';
        applyTheme(currentTheme);
      }
    });
  }

  window.AppTheme = { toggleTheme, getTheme: () => currentTheme };
})();
