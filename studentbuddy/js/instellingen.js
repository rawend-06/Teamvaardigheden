/* Instellingen: thema, taal, account en gegevens. */
function markeer(selector, attribuut, waarde) {
  document.querySelectorAll(selector).forEach(function (knop) {
    const aan = knop.getAttribute(attribuut) === waarde;
    knop.classList.toggle('active', aan);
    knop.setAttribute('aria-pressed', aan);
  });
}

// Thema
document.querySelectorAll('[data-thema]').forEach(function (knop) {
  knop.addEventListener('click', function () {
    StudentBuddy.zetThema(knop.dataset.thema);
    markeer('[data-thema]', 'data-thema', knop.dataset.thema);
  });
});
markeer('[data-thema]', 'data-thema', StudentBuddy.themaKeuze());

// Taal
document.querySelectorAll('[data-taal]').forEach(function (knop) {
  knop.addEventListener('click', function () {
    SBTaal.zet(knop.dataset.taal);
  });
});
markeer('[data-taal]', 'data-taal', SBTaal.huidige());

// Account
const accountForm = document.getElementById('accountForm');
const accMelding = document.getElementById('accMelding');
const accRegels = {
  naam: v => v.length < 2 ? 'Vul je naam in (minstens 2 tekens).' : '',
  email: v => !v ? 'Vul je e-mailadres in.' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? 'Dit is geen geldig e-mailadres.' : ''
};

function toonAccountKaart() {
  const a = StudentBuddy.account();
  document.getElementById('uitgelogd').hidden = Boolean(a);
  document.getElementById('ingelogd').hidden = !a;
  if (!a) return;
  document.getElementById('accAvatar').textContent = a.naam.charAt(0).toUpperCase();
  document.getElementById('accNaam').textContent = a.naam;
  document.getElementById('accEmail').textContent = a.email;
  accountForm.elements.naam.value = a.naam;
  accountForm.elements.email.value = a.email;
}

function controleerVeld(veld) {
  const invoer = accountForm.elements[veld];
  const fout = accRegels[veld](invoer.value.trim());
  document.getElementById(veld + 'Err').textContent = fout;
  invoer.setAttribute('aria-invalid', fout ? 'true' : 'false');
  return !fout;
}

accountForm.addEventListener('submit', function (e) {
  e.preventDefault();
  accMelding.textContent = '';
  if (!Object.keys(accRegels).map(controleerVeld).every(Boolean)) return;
  StudentBuddy.zetAccount({ naam: accountForm.elements.naam.value.trim(), email: accountForm.elements.email.value.trim() });
  toonAccountKaart();
  accMelding.textContent = 'Je gegevens zijn opgeslagen.';
});

document.getElementById('uitloggen').addEventListener('click', function () {
  StudentBuddy.zetAccount(null);
  toonAccountKaart();
});

toonAccountKaart();

// Gegevens wissen
const gegMelding = document.getElementById('gegMelding');
document.getElementById('wisTaken').addEventListener('click', function () {
  if (!confirm(SBVertaal('Weet je zeker dat je al je taken wilt wissen?'))) return;
  try { localStorage.removeItem('studentbuddy-taken'); } catch (e) {}
  gegMelding.textContent = 'Je taken zijn gewist.';
});
document.getElementById('wisPomodoro').addEventListener('click', function () {
  try {
    Object.keys(localStorage).forEach(function (k) {
      if (k.indexOf('studentbuddy-pomo') === 0) localStorage.removeItem(k);
    });
  } catch (e) {}
  gegMelding.textContent = 'Je pomodoro-instellingen zijn gewist.';
});
