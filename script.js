// SF MUSIQUE 5.0 — petite amélioration progressive, sans dépendance.
(function () {
  document.documentElement.classList.add('js');

  var annee = document.getElementById('annee');
  if (annee) annee.textContent = String(new Date().getFullYear());

  // Apparition douce des blocs au défilement.
  var cibles = document.querySelectorAll('.feature, .step, .split-text, .split-visual, .contact-card, .tiktok-inner > *');
  var reduit = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduit || !('IntersectionObserver' in window)) return;

  var obs = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        obs.unobserve(e.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  cibles.forEach(function (el, i) {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 3) * 60 + 'ms';
    obs.observe(el);
  });
})();
