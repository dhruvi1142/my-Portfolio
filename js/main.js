/* ================================================================
   main.js
   App entry point. Wires up the welcome screen (first visit only)
   and anything else that needs to run once, after every other
   module has registered itself. Loaded last, deliberately.
   ================================================================ */
(function () {
  'use strict';

  const welcomeScreen = document.getElementById('welcomeScreen');
  const welcomeContinue = document.getElementById('welcomeContinue');
  const VISITED_KEY = 'visited';

  function showWelcomeIfFirstVisit() {
    const hasVisited = window.AppStorage.get(VISITED_KEY, false);
    if (!hasVisited && welcomeScreen) {
      welcomeScreen.hidden = false;
      document.body.style.overflow = 'hidden';
    }
  }

  function hideWelcome() {
    if (!welcomeScreen) return;
    welcomeScreen.classList.add('is-hiding');
    document.body.style.overflow = '';
    window.AppStorage.set(VISITED_KEY, true);
    setTimeout(() => { welcomeScreen.hidden = true; }, 850);
  }

  if (welcomeContinue) {
    welcomeContinue.addEventListener('click', hideWelcome);
  }

  // Show the welcome screen only after the loader has finished,
  // so the two intro moments never fight for attention.
  document.addEventListener('app:loaded', showWelcomeIfFirstVisit);

  // Safety net in case the loader event never fires for some reason.
  window.addEventListener('load', () => {
    setTimeout(showWelcomeIfFirstVisit, 2000);
  });
})();
