/* ================================================================
   navbar.js
   Sticky navbar behaviour, scroll progress bar, active-link
   highlighting (scroll-spy) and the mobile menu toggle.
   ================================================================ */
(function () {
  'use strict';

  const navbar = document.getElementById('navbar');
  const progressBar = document.getElementById('scrollProgress');
  const hamburger = document.getElementById('hamburger');
  const navLinksWrap = document.getElementById('navLinks');
  const navLinks = document.querySelectorAll('.navbar__link');

  if (!navbar) return;

  function updateOnScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

    navbar.classList.toggle('is-scrolled', scrollY > 40);
    if (progressBar) progressBar.style.width = scrollPercent + '%';

    updateActiveLink();
  }

  function updateActiveLink() {
    let currentId = '';
    const sections = document.querySelectorAll('main section[id]');
    const offset = 140;

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= offset && rect.bottom > offset) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === '#' + currentId;
      link.classList.toggle('is-active', isActive);
    });
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateOnScroll();
        ticking = false;
      });
      ticking = true;
    }
  });

  // Mobile menu toggle
  if (hamburger && navLinksWrap) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinksWrap.classList.toggle('is-open');
      hamburger.classList.toggle('is-active', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      hamburger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navLinksWrap.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinksWrap.classList.remove('is-open');
        hamburger.classList.remove('is-active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  updateOnScroll();
})();
