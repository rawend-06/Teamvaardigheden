const OPSLAG_SLEUTEL = 'studentbuddy-taken';

let taken = laadTaken();
let huidigeFilter = 'alle';
let huidigeSortering = 'id';

const lijst = document.getElementById('lijst');
const taakInvoer = document.getElementById('nieuw');
const deadlineInvoer = document.getElementById('deadline');
const foutmelding = document.getElementById('err');
const teller = document.getElementById('teller');

function laadTaken() {
  try {
    return JSON.parse(localStorage.getItem(OPSLAG_SLEUTEL)) || [];
  } catch (e) {
    return [];
  }
}

function bewaarTaken() {
  try {
    localStorage.setItem(OPSLAG_SLEUTEL, JSON.stringify(taken));
  } catch (e) {
    // opslaan lukt niet, bv. in een privévenster
  }
}

// zelfde vorm als het datumveld: JJJJ-MM-DD
function vandaag() {
  const nu = new Date();
  const maand = String(nu.getMonth() + 1).padStart(2, '0');
  const dag = String(nu.getDate()).padStart(2, '0');
  return nu.getFullYear() + '-' + maand + '-' + dag;
}

function leesbareDatum(isoDatum) {
  const [jaar, maand, dag] = isoDatum.split('-').map(Number);
  return new Date(jaar, maand - 1, dag).toLocaleDateString({ en: 'en-GB', fr: 'fr-BE' }[document.documentElement.lang] || 'nl-BE', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

function isVerlopen(taak) {
  return !taak.klaar && Boolean(taak.deadline) && taak.deadline < vandaag();
}

function zichtbareTaken() {
  let resultaat = taken.filter(function (taak) {
    if (huidigeFilter === 'open') return !taak.klaar;
    if (huidigeFilter === 'klaar') return taak.klaar;
    return true;
  });

  if (huidigeSortering === 'deadline') {
    // taken zonder deadline achteraan
    const sleutel = function (taak) { return taak.deadline || '9999-99-99'; };
    resultaat = resultaat.slice().sort(function (a, b) {
      return sleutel(a).localeCompare(sleutel(b));
    });
  }
  return resultaat;
}

function maakTaakElement(taak) {
  const item = document.createElement('li');
  if (taak.klaar) item.classList.add('done');
  if (isVerlopen(taak)) item.classList.add('overdue');

  const vinkje = document.createElement('input');
  vinkje.type = 'checkbox';
  vinkje.checked = taak.klaar;
  vinkje.setAttribute('aria-label', 'Afvinken: ' + taak.tekst);
  vinkje.addEventListener('change', function () {
    taak.klaar = vinkje.checked;
    bewaarTaken();
    toonTaken();
  });

  const tekst = document.createElement('span');
  tekst.setAttribute('translate', 'no');
  tekst.textContent = taak.tekst;

  item.append(vinkje, tekst);

  if (taak.deadline) {
    const deadline = document.createElement('span');
    deadline.className = 'deadline';
    const verlopen = isVerlopen(taak);
    deadline.innerHTML = verlopen
      ? '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>'
      : '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>';
    deadline.append((verlopen ? 'Verlopen: ' : '') + leesbareDatum(taak.deadline));
    item.appendChild(deadline);
  }

  const verwijderKnop = document.createElement('button');
  verwijderKnop.type = 'button';
  verwijderKnop.className = 'icon-btn';
  verwijderKnop.innerHTML = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>';
  verwijderKnop.setAttribute('aria-label', 'Verwijderen: ' + taak.tekst);
  verwijderKnop.addEventListener('click', function () {
    taken = taken.filter(function (andere) { return andere.id !== taak.id; });
    bewaarTaken();
    toonTaken();
  });
  item.appendChild(verwijderKnop);

  return item;
}

function maakLegeMelding() {
  const item = document.createElement('li');
  item.className = 'empty';
  item.style.border = '0';
  item.style.background = 'none';
  item.textContent = taken.length > 0
    ? 'Geen taken in deze weergave.'
    : 'Nog geen taken. Voeg je eerste taak toe!';
  return item;
}

function toonTeller() {
  const aantalOpen = taken.filter(function (taak) { return !taak.klaar; }).length;
  const woord = aantalOpen === 1 ? ' open taak' : ' open taken';
  teller.textContent = aantalOpen + woord + ' van ' + taken.length;
}

function markeerActieveKnoppen() {
  document.querySelectorAll('[data-f]').forEach(function (knop) {
    knop.classList.toggle('active', knop.dataset.f === huidigeFilter);
  });
  document.querySelectorAll('[data-s]').forEach(function (knop) {
    knop.classList.toggle('active', knop.dataset.s === huidigeSortering);
  });
}

function toonTaken() {
  lijst.innerHTML = '';
  const zichtbaar = zichtbareTaken();

  if (zichtbaar.length === 0) {
    lijst.appendChild(maakLegeMelding());
  } else {
    zichtbaar.forEach(function (taak) {
      lijst.appendChild(maakTaakElement(taak));
    });
  }

  toonTeller();
  markeerActieveKnoppen();
}

function voegTaakToe() {
  const tekst = taakInvoer.value.trim();
  if (tekst === '') {
    foutmelding.textContent = 'Vul eerst een taak in.';
    taakInvoer.focus();
    return;
  }

  foutmelding.textContent = '';
  taken.push({
    id: Date.now(),
    tekst: tekst,
    klaar: false,
    deadline: deadlineInvoer.value || ''
  });
  taakInvoer.value = '';
  deadlineInvoer.value = '';
  bewaarTaken();
  toonTaken();
  taakInvoer.focus();
}

document.getElementById('add').addEventListener('click', voegTaakToe);

taakInvoer.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') voegTaakToe();
});

document.querySelectorAll('[data-f]').forEach(function (knop) {
  knop.addEventListener('click', function () {
    huidigeFilter = knop.dataset.f;
    toonTaken();
  });
});

document.querySelectorAll('[data-s]').forEach(function (knop) {
  knop.addEventListener('click', function () {
    huidigeSortering = knop.dataset.s;
    toonTaken();
  });
});

toonTaken();
