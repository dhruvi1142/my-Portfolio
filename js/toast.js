/* ================================================================
   toast.js
   Lightweight glass toast notification system.
   Usage: AppToast.show('Message', 'success' | 'error' | 'info')
   ================================================================ */
(function () {
  'use strict';

  const container = document.getElementById('toastContainer');

  function show(message, type) {
    if (!container) return;
    type = type || 'info';

    const toast = document.createElement('div');
    toast.className = 'toast toast--' + type;
    toast.setAttribute('role', 'status');

    const icon = type === 'success' ? '✓' : type === 'error' ? '!' : 'i';
    toast.innerHTML = '<strong aria-hidden="true">' + icon + '</strong><span>' + message + '</span>';

    container.appendChild(toast);

    // Matches the CSS animation duration (toastIn .5s + hold 3.2s + toastOut .5s)
    setTimeout(() => toast.remove(), 4200);
  }

  window.AppToast = { show };
})();
