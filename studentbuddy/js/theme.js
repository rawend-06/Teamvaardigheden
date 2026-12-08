/* Dark mode (US7) + menu op smartphone (US1). Wordt in de <head> geladen zodat er geen flits is. */
(function () {
  var KEY = 'studentbuddy-thema', root = document.documentElement, thema = 'light';
  root.classList.add('js');
  try {
    var s = localStorage.getItem(KEY);
    if (s === 'dark' || s === 'light') thema = s;
    else if (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) thema = 'dark';
  } catch (e) {}
  root.setAttribute('data-theme', thema);

  document.addEventListener('DOMContentLoaded', function () {
    var knop = document.getElementById('themeToggle');
    function toon() {
      if (!knop) return;
      var donker = root.getAttribute('data-theme') === 'dark';
      knop.textContent = donker ? '☀️' : '🌙';
      knop.setAttribute('aria-pressed', donker);
      knop.setAttribute('aria-label', donker ? 'Schakel naar licht thema' : 'Schakel naar donker thema');
    }
    if (knop) knop.addEventListener('click', function () {
      var nieuw = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', nieuw);
      try { localStorage.setItem(KEY, nieuw); } catch (e) {}
      toon();
    });
    toon();

    var toggle = document.getElementById('navToggle'), menu = document.getElementById('menu');
    if (!toggle || !menu) return;
    function zet(open) {
      menu.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
      toggle.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
      toggle.textContent = open ? '✕' : '☰';
    }
    toggle.addEventListener('click', function () { zet(!menu.classList.contains('open')); });
    menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') zet(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') zet(false); });
  });
})();
