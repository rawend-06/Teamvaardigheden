/* Motiverende quote (US6): minstens 10 quotes, nooit twee keer dezelfde na elkaar */
const QUOTES = [
  'Elke stap telt, ook de kleine.',
  'Begin gewoon. Perfect hoeft niet.',
  'Vandaag een beetje studeren is beter dan morgen veel.',
  'Fouten maken hoort bij leren.',
  'Je hoeft niet alles te weten, je moet gewoon blijven proberen.',
  'Rust nemen is ook vooruitgang.',
  'Een goed plan van vandaag verslaat de stress van morgen.',
  'Geloof in jezelf: je bent al zo ver gekomen.',
  'Wie vraagt om hulp, groeit sneller.',
  'Focus op de volgende stap, niet op de hele trap.',
  'Het zwaarste deel is vaak het beginnen.',
  'Jouw inzet van vandaag is het examenresultaat van straks.'
];
let laatste = -1;
function nieuweQuote() {
  let i;
  do { i = Math.floor(Math.random() * QUOTES.length); } while (i === laatste);
  laatste = i;
  document.getElementById('quoteTekst').textContent = '“' + QUOTES[i] + '”';
}
document.getElementById('quoteKnop').addEventListener('click', nieuweQuote);
nieuweQuote();
