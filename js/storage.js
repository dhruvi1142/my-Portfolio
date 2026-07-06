/* ================================================================
   storage.js
   Small wrapper around LocalStorage used by every other module.
   Exposes a single global: window.AppStorage
   ================================================================ */
(function () {
  'use strict';

  const PREFIX = 'dbPortfolio:';

  function isAvailable() {
    try {
      const testKey = PREFIX + '__test__';
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      return true;
    } catch (err) {
      return false;
    }
  }

  const available = isAvailable();

  function get(key, fallback) {
    if (!available) return fallback;
    try {
      const raw = window.localStorage.getItem(PREFIX + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (err) {
      return fallback;
    }
  }

  function set(key, value) {
    if (!available) return false;
    try {
      window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
      return true;
    } catch (err) {
      return false;
    }
  }

  function remove(key) {
    if (!available) return;
    try { window.localStorage.removeItem(PREFIX + key); } catch (err) { /* noop */ }
  }

  window.AppStorage = { get, set, remove, available };
})();
