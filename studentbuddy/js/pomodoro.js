/* Pomodoro-timer (US10): studeren en pauze, teller van afgewerkte pomodoro's (per dag bewaard)
   #29: zelf gekozen tijden (standaard 25/5), bewaard in localStorage
   #30: geluid en melding als een blok voorbij is */
const KEY = 'studentbuddy-pomodoro', TIJDEN_KEY = 'studentbuddy-pomodoro-tijden', BASIS = document.title;
const $ = i => document.getElementById(i);
let tijden = { studeer: 25, pauze: 5 };
try { const t = JSON.parse(localStorage.getItem(TIJDEN_KEY)); if (t && geldig(t.studeer) && geldig(t.pauze)) tijden = t; } catch (e) {}
let modus = 'studeer', rest = tijden.studeer * 60, eind = 0, id = null, aantal = 0, audio = null;
function geldig(m) { return Number.isInteger(m) && m >= 1 && m <= 180; }
function vandaag() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.datum === vandaag()) aantal = o.aantal | 0; } catch (e) {}
function bewaar() { try { localStorage.setItem(KEY, JSON.stringify({ datum: vandaag(), aantal })); } catch (e) {} }
function toon() {
  $('tijd').textContent = fmt(rest);
  $('modus').textContent = modus === 'studeer' ? 'Studeren' : 'Pauze';
  $('modus').className = 'mode-badge ' + (modus === 'studeer' ? '' : 'pauze');
  $('teller').textContent = 'Afgewerkte pomodoro’s vandaag: ' + aantal;
  document.title = id ? fmt(rest) + ' · ' + $('modus').textContent : BASIS;
  const ring = $('pomoRing');
  if (ring) {
    const totaal = (modus === 'studeer' ? tijden.studeer : tijden.pauze) * 60;
    const omtrek = 2 * Math.PI * 116;
    const voortgang = totaal > 0 ? Math.max(0, Math.min(1, rest / totaal)) : 0;
    ring.style.strokeDasharray = omtrek;
    ring.style.strokeDashoffset = omtrek * (1 - voortgang);
    ring.classList.toggle('is-pause', modus !== 'studeer');
  }
}
// Drie korte piepjes. De AudioContext wordt bij "Start" gemaakt, anders blokkeert de browser het geluid in een ander tabblad.
function piep() {
  try {
    for (let i = 0; i < 3; i++) {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * 0.5;
      o.connect(g); g.connect(audio.destination); g.gain.value = 0.2; o.frequency.value = 880;
      o.start(t); o.stop(t + 0.3);
    }
  } catch (e) {}
}
function meld(tekst) {
  $('melding').textContent = tekst;
  piep();
  if ('Notification' in window && Notification.permission === 'granted') {
    try { new Notification('StudentBuddy', { body: window.SBVertaal ? SBVertaal(tekst) : tekst }); } catch (e) {}
  }
}
function volgende() {
  if (modus === 'studeer') { aantal++; bewaar(); modus = 'pauze'; rest = tijden.pauze * 60; meld('Studeerblok voorbij. Neem nu ' + tijden.pauze + ' minuten pauze.'); }
  else { modus = 'studeer'; rest = tijden.studeer * 60; meld('Pauze voorbij. Tijd om opnieuw te focussen.'); }
  eind = Date.now() + rest * 1000; toon();
}
function tick() { rest = Math.max(0, Math.ceil((eind - Date.now()) / 1000)); if (rest <= 0) volgende(); else toon(); }
function stop() { clearInterval(id); id = null; }
function reset() { stop(); modus = 'studeer'; rest = tijden.studeer * 60; $('melding').textContent = ''; toon(); }
$('start').onclick = () => {
  if (id) return;
  try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch (e) {}
  // Zegt de gebruiker nee, dan werkt de timer gewoon verder met alleen het geluid.
  if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission();
  $('melding').textContent = ''; eind = Date.now() + rest * 1000; id = setInterval(tick, 250); toon();
};
$('pauze').onclick = () => { stop(); toon(); };
$('reset').onclick = reset;

$('studeerMin').value = tijden.studeer;
$('pauzeMin').value = tijden.pauze;
$('instellingen').onsubmit = e => {
  e.preventDefault();
  const s = Number($('studeerMin').value || NaN), p = Number($('pauzeMin').value || NaN);
  $('studeerMin').setAttribute('aria-invalid', !geldig(s));
  $('pauzeMin').setAttribute('aria-invalid', !geldig(p));
  if (!geldig(s) || !geldig(p)) { $('fout').textContent = 'Vul voor allebei een heel aantal minuten in, van 1 tot 180.'; return; }
  $('fout').textContent = '';
  tijden = { studeer: s, pauze: p };
  try { localStorage.setItem(TIJDEN_KEY, JSON.stringify(tijden)); } catch (e) {}
  reset();
  $('melding').textContent = 'Opgeslagen: ' + s + ' minuten studeren en ' + p + ' minuten pauze.';
};
toon();
