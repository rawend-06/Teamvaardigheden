/* Thema (US7), instellingen- en accountknop in de header, menu op smartphone (US1) en scroll-reveal.
   Wordt in de <head> geladen zodat er geen flits is. */
(function () {
  var THEMA_KEY = 'studentbuddy-thema', ACCOUNT_KEY = 'studentbuddy-account', root = document.documentElement;
  root.classList.add('js');

  function lees(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function schrijf(key, waarde) { try { if (waarde === null) localStorage.removeItem(key); else localStorage.setItem(key, waarde); } catch (e) {} }

  // keuze: 'light', 'dark' of 'system' (volgt het toestel)
  function themaKeuze() {
    var s = lees(THEMA_KEY);
    return s === 'dark' || s === 'light' ? s : 'system';
  }
  function pasThemaToe() {
    var keuze = themaKeuze(), thema = keuze;
    if (keuze === 'system') thema = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    root.setAttribute('data-theme', thema);
  }
  pasThemaToe();
  if (window.matchMedia) {
    var mq = matchMedia('(prefers-color-scheme: dark)');
    if (mq.addEventListener) mq.addEventListener('change', function () { if (themaKeuze() === 'system') pasThemaToe(); });
  }

  function account() {
    try { return JSON.parse(lees(ACCOUNT_KEY)); } catch (e) { return null; }
  }

  // gedeeld met instellingen.js en login.js
  window.StudentBuddy = {
    themaKeuze: themaKeuze,
    zetThema: function (keuze) {
      schrijf(THEMA_KEY, keuze === 'system' ? null : keuze);
      if (document.startViewTransition) document.startViewTransition(pasThemaToe); else pasThemaToe();
    },
    account: account,
    zetAccount: function (a) { schrijf(ACCOUNT_KEY, a ? JSON.stringify(a) : null); toonAccount(); }
  };

  function icoon(p) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>'; }
  var TANDWIEL = icoon('<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>');
  var PERSOON = icoon('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>');
  var MENU = icoon('<path d="M4 8h16M4 16h16"/>');
  var SLUIT = icoon('<path d="M18 6 6 18M6 6l12 12"/>');

  function vertaal(t) { return window.SBVertaal ? window.SBVertaal(t) : t; }

  function toonAccount() {
    var link = document.getElementById('accountLink');
    if (!link) return;
    var a = account();
    if (a && a.naam) {
      link.innerHTML = '<span class="avatar" aria-hidden="true"></span>';
      link.firstChild.textContent = a.naam.trim().charAt(0).toUpperCase();
      link.href = 'instellingen.html#account';
      link.setAttribute('aria-label', vertaal('Mijn account'));
      link.setAttribute('title', a.naam);
    } else {
      link.innerHTML = PERSOON;
      link.href = 'login.html';
      link.setAttribute('aria-label', vertaal('Inloggen'));
      link.setAttribute('title', vertaal('Inloggen'));
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var instellingen = document.getElementById('settingsLink');
    if (instellingen) instellingen.innerHTML = TANDWIEL;
    toonAccount();

    var welkom = document.getElementById('welkom'), a = account();
    if (welkom && a && a.naam) welkom.textContent = 'Welkom terug, ' + a.naam;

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
