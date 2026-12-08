/* Contactformulier (US8): validatie + bevestiging. Er is geen backend, dus er wordt niets echt verstuurd. */
const form = document.getElementById('form'), ok = document.getElementById('ok');
const regels = {
  naam: v => v.length < 2 ? 'Vul je naam in (minstens 2 tekens).' : '',
  email: v => !v ? 'Vul je e-mailadres in.' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? 'Dit is geen geldig e-mailadres.' : '',
  bericht: v => v.length < 10 ? 'Schrijf een bericht van minstens 10 tekens.' : ''
};
function check(n) {
  const i = form.elements[n], m = regels[n](i.value.trim());
  document.getElementById(n + 'Err').textContent = m;
  i.setAttribute('aria-invalid', m ? 'true' : 'false');
  return !m;
}
Object.keys(regels).forEach(n => {
  form.elements[n].addEventListener('blur', () => check(n));
  form.elements[n].addEventListener('input', () => { if (form.elements[n].getAttribute('aria-invalid') === 'true') check(n); });
});
form.addEventListener('submit', e => {
  e.preventDefault();
  ok.hidden = true;
  const geldig = Object.keys(regels).map(check).every(Boolean);
  if (!geldig) { form.querySelector('[aria-invalid="true"]').focus(); return; }
  ok.textContent = '✅ Bedankt, ' + form.elements.naam.value.trim() + '! Je bericht is verzonden naar Team Big-5.';
  ok.hidden = false;
  form.reset();
  ok.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
