import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseRing, formatRing, ringKey, polishRingText, localRingText } from '../src/rings.js';
import { matchColor, fold } from '../src/catalog.js';
import { readSex } from '../src/table-values.js';
import { guessColumns, findHeader, defaultRingCountry } from '../web/src/app/shared/tabel-coloane.ts';

/*
 * Poloneza (din 2026-12-08): inelele PZHGP (unitatea înaintea anului), sexul și culorile scrise de crescătorii
 * polonezi, titlurile coloanelor din Excel. Sursa: docs/cercetare/termeni-polonezi.md.
 */
const now = new Date('2026-12-08T12:00:00Z');
const show = (s) => formatRing(parseRing(s, { now }));
const key = (s) => ringKey(parseRing(s, { now }));

test('inelele poloneze se afișează ca pe inel: oddziałul pe 4 cifre, okręgul vechi pe 2, Derby; afișarea se citește înapoi', () => {
  const cases = {
    'PL-0424-18-1062': 'PL-0424-18-1062',
    'PL-043-06-6344': 'PL-0043-06-6344',
    'PL 0105 06 9752': 'PL-0105-06-9752',
    'PL123-01-12345': 'PL-0123-01-12345',
    'PL 0264 / 17 - 11501': 'PL-0264-17-11501',
    'PL O45-11-4829': 'PL-0045-11-4829',
    'PL-485-2020-1340': 'PL-0485-20-1340',
    'pl 21-0381-6799': 'PL-0381-21-6799',
    'PL-01-96-123456': 'PL-01-96-123456',
    'RP-01-96-123456': 'PL-01-96-123456',
    'PL-DE-19-612962': 'PL-DE-19-612962',
    'PL-11-1234567': 'PL-11-1234567',
  };
  for (const [raw, shown] of Object.entries(cases)) {
    assert.equal(show(raw), shown, raw);
    assert.equal(key(shown), key(raw), `${raw}: afișarea dă aceeași cheie`);
  }
});

test('inelul polonez cu două grupe de 2 cifre: prima e unitatea (okręg / oddział), a doua anul', () => {
  const r = parseRing('PL-01-96-123456', { now });
  assert.deepEqual([r.year, r.club, r.number], [1996, '1', '123456']);
  assert.equal(parseRing('PL-01-12-4712', { now }).year, 2012);
  assert.equal(key('PL-025-23-1668'), key('PL-0025-23-1668'));
});

test('sexul scris după inelul polonez: samiec / samica', () => {
  assert.equal(parseRing('PL-0123-11-1234 samiec', { now }).sex, 'M');
  assert.equal(parseRing('PL-0123-11-1234 Samica', { now }).sex, 'F');
  assert.equal(parseRing('PL-0123-11-1234 samiczka', { now }).sex, 'F');
});

test('la conturile poloneze, inelul scris fără „PL” îl primește; la celelalte nu', () => {
  assert.equal(polishRingText('0229 20 9310'), 'PL 0229 20 9310');
  assert.equal(show(polishRingText('0216.14.9089')), 'PL-0216-14-9089');
  assert.equal(show(polishRingText('0183-16-5586')), 'PL-0183-16-5586');
  assert.equal(polishRingText('0229 20 9310 samiec'), 'PL 0229 20 9310 samiec');
  assert.equal(parseRing(polishRingText('0229-20-9310 Samica'), { now }).sex, 'F');
  for (const s of ['PL-0424-18-1062', 'RO-25-276971', '412084/15', '25-AB-01234', '8514,0240,15', 'PL020219458', '']) assert.equal(polishRingText(s), s, s);
  assert.equal(localRingText('0229 20 9310', 'pl'), 'PL 0229 20 9310');
  assert.equal(localRingText('0229 20 9310', 'ro'), '0229 20 9310');
  assert.equal(localRingText('25-AB-01234', 'ja'), 'JPN 25-AB-01234');
  assert.equal(defaultRingCountry('pl'), 'PL');
});

test('culorile scrise de crescătorii polonezi (și „ł”)', () => {
  assert.equal(fold('Płowa BIAŁA'), 'plowa biala');
  const c = (s) => matchColor(s, { lang: 'pl' })?.code ?? null;
  assert.equal(c('niebieska'), 'albastru');
  assert.equal(c('nieb.'), 'albastru');
  assert.equal(c('niebieska nakrapiana'), 'solzat');
  assert.equal(c('nakr.'), 'solzat');
  assert.equal(c('c.nakr.'), 'solzat-inchis');
  assert.equal(c('ciemna nakrapiana'), 'solzat-inchis');
  assert.equal(c('ciemna'), 'gut');
  assert.equal(c('czarna'), 'negru');
  assert.equal(c('niebieska pstra'), 'baltat');
  assert.equal(c('czerwona'), 'rosu');
  assert.equal(c('płowa'), 'rosu');
  assert.equal(c('czerwona nakrapiana'), 'rosu-brocat');
  assert.equal(c('szpakowata'), 'tarcat');
  assert.equal(c('biała'), 'alb');
  assert.equal(c('mazana'), null, 'necunoscută: rămâne textul scris');
  assert.equal(c('7'), null, 'codul de culoare singur nu se ghicește (diferă de la un okręg la altul)');
});

test('sexul din coloana Excel: cuvintele poloneze peste tot, 1 / 0 doar la conturile poloneze', () => {
  assert.equal(readSex('Samiec'), 'M');
  assert.equal(readSex('samica'), 'F');
  assert.equal(readSex('1:0'), 'M');
  assert.equal(readSex('0:1'), 'F');
  assert.equal(readSex('1', 'pl'), 'M');
  assert.equal(readSex('0', 'pl'), 'F');
  assert.equal(readSex('1', 'ro'), null);
  assert.equal(readSex('0'), null);
});

test('Excel polonez: titlurile coloanelor se recunosc', () => {
  const rows = [
    ['Lp.', 'Nr obrączki rodowej', 'Płeć', 'Barwa', 'Nazwa', 'Ojciec', 'Matka', 'Hodowca', 'Data wyklucia', 'Uwagi'],
    ['1', 'PL-0424-18-1062', '1', 'nieb.', 'As', 'PL-0424-15-100', 'PL-0424-16-200', 'Kowalski', '12.04.2018', 'super'],
  ];
  const h = findHeader(rows);
  assert.equal(h, 0);
  assert.deepEqual(guessColumns(rows, h).slice(1), ['inel', 'sex', 'culoare', 'nume', 'tata', 'mama', 'crescator', 'eclozare', 'observatii']);
});
