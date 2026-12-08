/* Pomodoro-timer (US10): 25 min studeren, 5 min pauze, teller van afgewerkte pomodoro's (per dag bewaard) */
const STUDEER = 25 * 60, PAUZE = 5 * 60, KEY = 'studentbuddy-pomodoro', BASIS = document.title;
let modus = 'studeer', rest = STUDEER, eind = 0, id = null, aantal = 0;
const $ = i => document.getElementById(i);
function vandaag() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.datum === vandaag()) aantal = o.aantal | 0; } catch (e) {}
function bewaar() { try { localStorage.setItem(KEY, JSON.stringify({ datum: vandaag(), aantal })); } catch (e) {} }
function toon() {
  $('tijd').textContent = fmt(rest);
  $('modus').textContent = modus === 'studeer' ? 'Studeren' : 'Pauze';
  $('modus').className = 'mode-badge ' + (modus === 'studeer' ? '' : 'pauze');
  $('teller').textContent = 'Afgewerkte pomodoro\u2019s vandaag: ' + aantal;
  document.title = id ? fmt(rest) + ' · ' + $('modus').textContent : BASIS;
}
function piep() {
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)(), o = c.createOscillator(), g = c.createGain();
    o.connect(g); g.connect(c.destination); g.gain.value = 0.1; o.frequency.value = 880;
    o.start(); o.stop(c.currentTime + 0.4);
  } catch (e) {}
}
function volgende() {
  if (modus === 'studeer') { aantal++; bewaar(); modus = 'pauze'; rest = PAUZE; $('melding').textContent = '🎉 Studeerblok klaar! Neem nu 5 minuten pauze.'; }
  else { modus = 'studeer'; rest = STUDEER; $('melding').textContent = '💪 Pauze voorbij! Tijd om opnieuw te focussen.'; }
  piep(); eind = Date.now() + rest * 1000; toon();
}
function tick() { rest = Math.max(0, Math.ceil((eind - Date.now()) / 1000)); if (rest <= 0) volgende(); else toon(); }
function stop() { clearInterval(id); id = null; }
$('start').onclick = () => { if (id) return; $('melding').textContent = ''; eind = Date.now() + rest * 1000; id = setInterval(tick, 250); toon(); };
$('pauze').onclick = () => { stop(); toon(); };
$('reset').onclick = () => { stop(); modus = 'studeer'; rest = STUDEER; $('melding').textContent = ''; toon(); };
toon();
