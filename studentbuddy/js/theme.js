/* Dark mode (US7) + menu op smartphone (US1) + subtiele scroll-reveal. Wordt in de <head> geladen zodat er geen flits is. */
(function () {
  var KEY = 'studentbuddy-thema', root = document.documentElement, thema = 'light';
  root.classList.add('js');
  try {
    var s = localStorage.getItem(KEY);
    if (s === 'dark' || s === 'light') thema = s;
    else if (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) thema = 'dark';
  } catch (e) {}
  root.setAttribute('data-theme', thema);

  function icoon(p) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>'; }
  var ZON = icoon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>');
  var MAAN = icoon('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>');
  var MENU = icoon('<path d="M4 8h16M4 16h16"/>');
  var SLUIT = icoon('<path d="M18 6 6 18M6 6l12 12"/>');

  document.addEventListener('DOMContentLoaded', function () {
    var knop = document.getElementById('themeToggle');
    function toon() {
      if (!knop) return;
      var donker = root.getAttribute('data-theme') === 'dark';
      knop.innerHTML = donker ? ZON : MAAN;
      knop.setAttribute('aria-pressed', donker);
      knop.setAttribute('aria-label', donker ? 'Schakel naar licht thema' : 'Schakel naar donker thema');
    }
    function wisselThema() {
      var nieuw = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', nieuw);
      try { localStorage.setItem(KEY, nieuw); } catch (e) {}
      toon();
    }
    if (knop) knop.addEventListener('click', function () {
      if (document.startViewTransition) {
        document.startViewTransition(wisselThema);
      } else {
        wisselThema();
      }
    });
    toon();

    var toggle = document.getElementById('navToggle'), menu = document.getElementById('menu');
    if (toggle && menu) {
      toggle.innerHTML = MENU;
      function zet(open) {
        menu.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', open);
        toggle.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
        toggle.innerHTML = open ? SLUIT : MENU;
      }
      toggle.addEventListener('click', function () { zet(!menu.classList.contains('open')); });
      menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') zet(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') zet(false); });
    }

    // Progressieve scroll-reveal voor secties met [data-reveal]
    var items = document.querySelectorAll('[data-reveal]');
    if (items.length && 'IntersectionObserver' in window) {
      root.classList.add('reveal-ready');
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
      items.forEach(function (el) { observer.observe(el); });
    }
  });
})();
