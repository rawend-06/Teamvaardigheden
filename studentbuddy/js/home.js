/* Interactieve studieruimte in de hero van de homepage. Werkt volledig offline. */
(function () {
  var tabs = document.querySelectorAll('[data-studio-tab]');
  var panels = document.querySelectorAll('[data-studio-panel]');
  if (!tabs.length) return;

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var doel = tab.getAttribute('data-studio-tab');
      tabs.forEach(function (t) {
        var actief = t === tab;
        t.classList.toggle('is-active', actief);
        t.setAttribute('aria-selected', actief ? 'true' : 'false');
      });
      panels.forEach(function (p) {
        p.hidden = p.getAttribute('data-studio-panel') !== doel;
      });
    });
  });

  // Mini live focustimer in het hero-voorbeeld (apart van pomodoro.js)
  var TOTAAL = 25 * 60;
  var OMTREK = 2 * Math.PI * 78;
  var rest = TOTAAL;
  var loopt = null;
  var klok = document.getElementById('heroClock');
  var status = document.getElementById('heroClockState');
  var boog = document.getElementById('heroDialArc');
  var playBtn = document.getElementById('heroPlayBtn');
  var resetBtn = document.getElementById('heroResetBtn');

  function format(s) {
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }

  function teken() {
    if (klok) klok.textContent = format(rest);
    if (boog) {
      var ratio = rest / TOTAAL;
      boog.style.strokeDasharray = OMTREK;
      boog.style.strokeDashoffset = OMTREK * (1 - ratio);
    }
  }

  if (playBtn) {
    playBtn.addEventListener('click', function () {
      if (loopt) {
        clearInterval(loopt);
        loopt = null;
        playBtn.textContent = 'Hervat voorbeeld';
        if (status) status.textContent = 'Gepauzeerd';
        return;
      }
      if (rest <= 0) rest = TOTAAL;
      playBtn.textContent = 'Pauzeer';
      if (status) status.textContent = 'In focus';
      loopt = setInterval(function () {
        rest = Math.max(0, rest - 1);
        teken();
        if (rest <= 0) {
          clearInterval(loopt);
          loopt = null;
          playBtn.textContent = 'Start voorbeeld';
          if (status) status.textContent = 'Blok afgerond';
        }
      }, 1000);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      if (loopt) { clearInterval(loopt); loopt = null; }
      rest = TOTAAL;
      if (playBtn) playBtn.textContent = 'Start voorbeeld';
      if (status) status.textContent = 'Klaar voor een blok';
      teken();
    });
  }

  // Lees echte gegevens uit localStorage als de student al taken of pomodoro's heeft
  var openEl = document.getElementById('heroOpenTasks');
  var pomoEl = document.getElementById('heroPomoCount');
  try {
    var opgeslagenTaken = JSON.parse(localStorage.getItem('studentbuddy-taken'));
    if (openEl) {
      // Echte teller: zonder taken toont hij 0, geen verzonnen voorbeeldgetal
      var openAantal = (Array.isArray(opgeslagenTaken) ? opgeslagenTaken : []).filter(function (t) { return !t.klaar; }).length;
      openEl.textContent = String(openAantal);
    }
    var nu = new Date();
    var vandaag = nu.getFullYear() + '-' + String(nu.getMonth() + 1).padStart(2, '0') + '-' + String(nu.getDate()).padStart(2, '0');
    var opgeslagenPomo = JSON.parse(localStorage.getItem('studentbuddy-pomodoro'));
    if (opgeslagenPomo && opgeslagenPomo.datum === vandaag && pomoEl) {
      pomoEl.textContent = String(opgeslagenPomo.aantal | 0);
    }
  } catch (e) {}

  // Interactieve demotaken op tab 2
  var vinkSvg = '<svg class="i" style="width:12px;height:12px" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  document.querySelectorAll('[data-demo-task]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var klaar = btn.classList.toggle('is-done');
      var vak = btn.querySelector('.studio-check');
      if (vak) vak.innerHTML = klaar ? vinkSvg : '';
    });
  });

  teken();
})();
