/* Motiverende quote (US6): minstens 10 quotes met auteur, nooit twee keer dezelfde na elkaar */
const QUOTES = [
  { tekst: 'Een reis van duizend mijl begint met één stap.', auteur: 'Lao Tzu' },
  { tekst: 'Grote dingen worden niet in een opwelling gedaan, maar door een reeks kleine dingen bij elkaar.', auteur: 'Vincent van Gogh' },
  { tekst: "Elk nadeel heb z'n voordeel.", auteur: 'Johan Cruijff' },
  { tekst: 'Onderwijs is het krachtigste wapen om de wereld te veranderen.', auteur: 'Nelson Mandela' },
  { tekst: 'Het is niet omdat de dingen moeilijk zijn dat we niet durven; het is omdat we niet durven dat ze moeilijk zijn.', auteur: 'Seneca' },
  { tekst: 'Genialiteit is één procent inspiratie en negenennegentig procent transpiratie.', auteur: 'Thomas Edison' },
  { tekst: 'Het leven is als fietsen: om je evenwicht te bewaren, moet je blijven bewegen.', auteur: 'Albert Einstein' },
  { tekst: 'Plannen zijn waardeloos, maar plannen maken is alles.', auteur: 'Dwight D. Eisenhower' },
  { tekst: 'Je mist 100% van de schoten die je niet neemt.', auteur: 'Wayne Gretzky' },
  { tekst: 'Ik ben keer op keer mislukt in mijn leven. En daarom slaag ik.', auteur: 'Michael Jordan' },
  { tekst: 'De beste manier om de toekomst te voorspellen, is haar uit te vinden.', auteur: 'Alan Kay' }
];
let laatste = -1;
function nieuweQuote(eerste) {
  let i;
  do { i = Math.floor(Math.random() * QUOTES.length); } while (i === laatste);
  laatste = i;
  const kaart = document.getElementById('quoteCard');
  const zet = () => {
    document.getElementById('quoteTekst').textContent = '“' + QUOTES[i].tekst + '”';
    document.getElementById('quoteAuteur').textContent = QUOTES[i].auteur;
  };
  if (eerste || !kaart) { zet(); return; }
  kaart.classList.add('is-swapping');
  setTimeout(() => { zet(); kaart.classList.remove('is-swapping'); }, 150);
}
document.getElementById('quoteKnop').addEventListener('click', () => nieuweQuote(false));
nieuweQuote(true);
