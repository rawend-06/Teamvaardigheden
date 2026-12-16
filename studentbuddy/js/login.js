/* Inloggen: er is geen backend, het account wordt alleen in deze browser bewaard (geen wachtwoord). */
const loginForm = document.getElementById('loginForm');
const okMelding = document.getElementById('ok');

const loginRegels = {
  naam: v => v.length < 2 ? 'Vul je naam in (minstens 2 tekens).' : '',
  email: v => !v ? 'Vul je e-mailadres in.' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? 'Dit is geen geldig e-mailadres.' : ''
};

function controleer(veld) {
  const invoer = loginForm.elements[veld];
  const fout = loginRegels[veld](invoer.value.trim());
  document.getElementById(veld + 'Err').textContent = fout;
  invoer.setAttribute('aria-invalid', fout ? 'true' : 'false');
  return !fout;
}

const bestaand = StudentBuddy.account();
if (bestaand) {
  loginForm.elements.naam.value = bestaand.naam;
  loginForm.elements.email.value = bestaand.email;
}

loginForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const geldig = Object.keys(loginRegels).map(controleer).every(Boolean);
  if (!geldig) {
    loginForm.querySelector('[aria-invalid="true"]').focus();
    return;
  }
  const naam = loginForm.elements.naam.value.trim();
  StudentBuddy.zetAccount({ naam: naam, email: loginForm.elements.email.value.trim() });
  okMelding.textContent = 'Welkom, ' + naam + '! Je bent ingelogd.';
  okMelding.hidden = false;
  setTimeout(function () { window.location.href = 'index.html'; }, 1200);
});
