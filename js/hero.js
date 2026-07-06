/* ================================================================
   hero.js
   Hero section behaviour: role typing effect + gentle mouse
   parallax on the floating decorative elements.
   ================================================================ */
(function () {
  'use strict';

  const roleEl = document.getElementById('typedRole');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const roles = [
    'Computer Applications Learner',
    'Advanced Excel Practitioner',
    'PowerPoint & Presentation Designer',
    'Aspiring AI & Cloud Enthusiast'
  ];

  // ---- Typing effect ----
  if (roleEl && !prefersReducedMotion) {
    let roleIndex = 0;
    let charIndex = roles[0].length; // start "typed out" since it's the initial HTML text
    let isDeleting = false;

    function typeLoop() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        charIndex--;
      } else {
        charIndex++;
      }

      roleEl.textContent = currentRole.substring(0, charIndex);

      let delay = isDeleting ? 45 : 75;

      if (!isDeleting && charIndex === currentRole.length) {
        delay = 1800;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 400;
      }

      setTimeout(typeLoop, delay);
    }

    setTimeout(typeLoop, 2200);
  }

  // ---- Mouse parallax on hero visual ----
  const heroSection = document.getElementById('hero');
  const ringWrap = document.querySelector('.hero__ring-wrap');
  const badges = document.querySelectorAll('.hero__badge, .hero__stat-card');

  if (heroSection && ringWrap && !prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      ringWrap.style.transform = `translate(${x * 14}px, ${y * 14}px)`;
      badges.forEach((badge, i) => {
        const factor = (i % 2 === 0) ? 10 : -10;
        badge.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
      });
    });

    heroSection.addEventListener('mouseleave', () => {
      ringWrap.style.transform = 'translate(0, 0)';
      badges.forEach((badge) => { badge.style.transform = ''; });
    });
  }
})();
