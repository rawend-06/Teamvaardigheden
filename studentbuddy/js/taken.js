// Takenlijst (US4) met deadline (US9)
// Taken worden bewaard in localStorage, zodat de lijst blijft staan na het herladen.

const OPSLAG_SLEUTEL = 'studentbuddy-taken';

// Elke taak ziet er zo uit: { id, tekst, klaar, deadline }
// deadline is een datum als tekst (bv. '2026-12-13') of '' als er geen is.
let taken = laadTaken();
let huidigeFilter = 'alle';    // 'alle', 'open' of 'klaar'
let huidigeSortering = 'id';   // 'id' (volgorde van toevoegen) of 'deadline'

const lijst = document.getElementById('lijst');
const taakInvoer = document.getElementById('nieuw');
const deadlineInvoer = document.getElementById('deadline');
const foutmelding = document.getElementById('err');
const teller = document.getElementById('teller');

// ---------- Opslag ----------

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
    // Opslaan lukt niet (bv. privévenster): de lijst werkt wel tot je de pagina sluit.
  }
}

// ---------- Datums ----------

// De datum van vandaag als 'JJJJ-MM-DD', in dezelfde vorm als het datumveld.
function vandaag() {
  const nu = new Date();
  const maand = String(nu.getMonth() + 1).padStart(2, '0');
  const dag = String(nu.getDate()).padStart(2, '0');
  return nu.getFullYear() + '-' + maand + '-' + dag;
}

// '2026-12-13' wordt '13 dec. 2026'
function leesbareDatum(isoDatum) {
  const [jaar, maand, dag] = isoDatum.split('-').map(Number);
  return new Date(jaar, maand - 1, dag).toLocaleDateString('nl-BE', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

// Een open taak waarvan de deadline voorbij is.
function isVerlopen(taak) {
  return !taak.klaar && Boolean(taak.deadline) && taak.deadline < vandaag();
}

// ---------- Filteren en sorteren ----------

function zichtbareTaken() {
  let resultaat = taken.filter(function (taak) {
    if (huidigeFilter === 'open') return !taak.klaar;
    if (huidigeFilter === 'klaar') return taak.klaar;
    return true;
  });

  if (huidigeSortering === 'deadline') {
    // Taken zonder deadline komen achteraan.
    const sleutel = function (taak) { return taak.deadline || '9999-99-99'; };
    resultaat = resultaat.slice().sort(function (a, b) {
      return sleutel(a).localeCompare(sleutel(b));
    });
  }
  return resultaat;
}

// ---------- Tonen ----------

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
  tekst.textContent = taak.tekst;

  item.append(vinkje, tekst);

  if (taak.deadline) {
    const deadline = document.createElement('span');
    deadline.className = 'deadline';
    const voorvoegsel = isVerlopen(taak) ? '⚠️ Verlopen: ' : '📅 ';
    deadline.textContent = voorvoegsel + leesbareDatum(taak.deadline);
    item.appendChild(deadline);
  }

  const verwijderKnop = document.createElement('button');
  verwijderKnop.type = 'button';
  verwijderKnop.className = 'icon-btn';
  verwijderKnop.textContent = '🗑';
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

// ---------- Toevoegen ----------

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

// ---------- Knoppen koppelen ----------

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
