import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseRing, formatRing, ringKey, portugueseRingText, localRingText } from '../src/rings.js';
import { readSex } from '../src/table-values.js';
import { guessColumns, findHeader, defaultRingCountry } from '../web/src/app/shared/tabel-coloane.ts';

/*
 * Portugheza din Portugalia (din 2026-12-08): inelele FPC (numărul de 7 cifre, anul, POR), sexul și culorile scrise de
 * columbofilii portughezi, titlurile coloanelor din Excel. Sursa: docs/cercetare/termeni-portughezi.md.
 */
const now = new Date('2026-12-08T12:00:00Z');
const show = (s) => formatRing(parseRing(s, { now }));
const key = (s) => ringKey(parseRing(s, { now }));

test('inelele portugheze, în toate formele văzute, dau același porumbel; afișarea se citește înapoi', () => {
  const forms = ['5332572/25 POR', 'POR 5332572/25', 'PT 25 5332572', 'PT-25-5332572', 'POR-25-5332572', '5332572-2025 POR', 'POR 2025 5332572'];
  for (const raw of forms) {
    assert.equal(show(raw), 'PT-25-5332572', raw);
    assert.equal(key(raw), 'PT|2025||5332572', raw);
  }
  assert.equal(show('9192168./19 POR'), 'PT-19-9192168');
  assert.equal(key(show('9192168./19 POR')), key('9192168./19 POR'));
});

test('inelele străine scrise ca în Portugalia: HOL, BEL, ESP', () => {
  assert.equal(show('HOL 1234567/21'), 'NL-21-1234567');
  assert.equal(show('BEL 2091885/25'), 'BE-25-2091885');
  assert.equal(show('ESP 123456/24'), 'ES-24-123456');
});

test('pe un cont portughez, inelul scris fără țară primește „POR ”; cu sexul după el, la fel', () => {
  assert.equal(portugueseRingText('6024376/16'), 'POR 6024376/16');
  assert.equal(show(localRingText('6024376/16', 'pt')), 'PT-16-6024376');
  assert.equal(show(localRingText('9192168./19', 'pt')), 'PT-19-9192168');
  const female = parseRing(localRingText('5332572/25 Fêmea', 'pt'), { now });
  assert.deepEqual([formatRing(female), female.sex], ['PT-25-5332572', 'F']);
  const male = parseRing(localRingText('5332572-2025 macho', 'pt'), { now });
  assert.deepEqual([formatRing(male), male.sex], ['PT-25-5332572', 'M']);
  // Cu țară, nerecunoscut sau pe alt cont: neschimbat.
  assert.equal(localRingText('5332572/25 POR', 'pt'), '5332572/25 POR');
  assert.equal(localRingText('BEL 2091885/25', 'pt'), 'BEL 2091885/25');
  assert.equal(localRingText('12345', 'pt'), '12345');
  assert.equal(localRingText('6024376/16', 'ro'), '6024376/16');
  assert.equal(show('6024376/16'), 'RO-16-6024376');
});

test('sexul scris de columbofilii portughezi', () => {
  assert.equal(readSex('Macho'), 'M');
  assert.equal(readSex('Fêmea'), 'F');
  assert.equal(readSex('femea'), 'F');
  assert.equal(parseRing('5332572/25 POR Macho', { now }).sex, 'M');
});

test('Excel pe un cont portughez: inelele fără țară sunt portugheze', () => {
  assert.equal(defaultRingCountry('pt'), 'PT');
});

test('Excel portughez: titlurile coloanelor se recunosc („Raça” e linia)', () => {
  const rows = [
    ['Nº Anilha', 'Ano', 'Sexo', 'Côr', 'Nome', 'Pai', 'Mãe', 'Criador', 'Raça', 'Data de nascimento', 'Observações'],
    ['5332572', '25', 'Macho', 'Azul Pedrado', 'Relâmpago', '6024376/16', '9192168/19', 'Silva', 'Janssen', '02/03/2025', ''],
    ['6079100', '26', 'Fêmea', 'Vermelho', 'Estrela', '6024376/16', '9192168/19', 'Silva', 'Van Loon', '10/02/2026', 'g.b.'],
  ];
  const h = findHeader(rows);
  assert.equal(h, 0);
  assert.deepEqual(guessColumns(rows, h), ['inel', 'inel_an', 'sex', 'culoare', 'nume', 'tata', 'mama', 'crescator', 'linii', 'eclozare', 'observatii']);
});

test('culorile scrise de columbofilii portughezi și penele albe (guias brancas)', async () => {
  const { matchColor } = await import('../src/catalog.js');
  const cases = {
    Azul: 'albastru', Pedrado: 'solzat', Pedrez: 'solzat', 'Pedrado escuro': 'solzat-inchis', 'Vermelho Pedrado': 'rosu-brocat',
    Vermelho: 'rosu', Preto: 'negru', Malhada: 'baltat', 'Pigarço': 'tarcat', 'Azul diluído': 'argintiu', Branco: 'alb',
  };
  for (const [text, code] of Object.entries(cases)) assert.equal(matchColor(text).code, code, text);
  assert.deepEqual(matchColor('Azul Pedrado g.b.'), { code: 'solzat', pa: true, rest: '' });
  assert.equal(matchColor('Pedrada guias brancas').pa, true);
  assert.equal(matchColor('Rodado').code, null);
});

test('lista FPC lipită (copiată de pe portal): antetul, rândurile, inelele străine, ora lansării dedusă, distanța', async () => {
  const { readPasted, ownRows, ringKeyOf } = await import('../web/src/app/shared/clasament.ts');
  // Ca la Ctrl+A pe portal (2026-12-08): meniul și listele de alegere, antetul cu spații, rândurile cu tab-uri, subsolul.
  // Numele sunt inventate; inelele, orele și vitezele sunt cele reale (Lisabona, proba 123).
  const text = [
    'Portal de Classificações Distritais 2026', 'Início', 'Classificações', 'Lisboa :: Classificações de Pombos nas Provas', '    Prova: ', 'Escolha uma Prova', '121 - Sabugal (V)', '123 - Salamanca (M)',
    'Prova: 123 - Salamanca     Data: 2026/03/07 12:40     Especialidade: Meio-Fundo     Enviados: 5659',
    'Progresso: 14 de 16 Colectividades ', 'Página: 12345678910...', 'Pesquisar:',
    'Class.\tAnilha\tSócio\tNome\tChegada\tMédia',
    '1º\t4400016/24 POR\t59464\tJoão Silva & Filhos\t14:00:46\t1698.269',
    '2º\t3272173/23 POR\t60765\tManuel Costa\t14:00:58\t1697.861',
    '6º\t4400169/24 POR\t59464\tJoão Silva & Filhos\t14:02:29\t1683.871',
    '44º\t8609379/25 ALE\t59888\tRui "Tintim" Lopes\t14:27:54\t1657.172',
    '82º\t2110005/22 POR\t59464\tJoão Silva & Filhos\t14:08:35\t1634.626',
    '1415º\t0114349/20 POR\t70001\t(sem nome)\t8 08:00:00\t900.5\t52',
    'Página: 12345678910...', 'Mostrar: ', '10', 'Tudo', ' Itens por Página',
    'Portal de Classificações Distritais :: © 2016-2022 Federação Portuguesa de Columbofilia',
  ].join('\n');
  const { race, rows } = readPasted(text);
  // Ora din antet (12:40) e cu 2 ore mai mare decât lansarea reală; porumbeii lui 59464 dau 10:40.
  assert.deepEqual(race, { number: 123, organizer: 'ACD Lisboa', category: 'semifond', date: '2026-03-07', releasePlace: 'Salamanca', releaseTime: '10:40:00', entered: 5659, level: 'filiala' });
  assert.deepEqual(rows.map((r) => r.ring), ['PT-24-4400016', 'PT-23-3272173', 'PT-24-4400169', 'DV-25-8609379', 'PT-22-2110005', 'PT-20-114349']);
  assert.deepEqual([rows[0].place, rows[0].code, rows[0].time, rows[0].day, rows[0].speed], [1, '59464', '14:00:46', 1, 1698.269]);
  // Același porumbar, aceeași distanță (Salamanca – Lisabona, ~341 km).
  assert.deepEqual([rows[0], rows[2], rows[4]].map((r) => r.distanceKm), [340.956, 340.956, 340.956]);
  assert.ok(!('fpc' in rows[0]));
  // „8 08:00:00” = a doua zi după 7 martie.
  assert.equal(rows[5].day, 2);
  // Doar rândurile omului: după numărul de sócio sau după inelele lui.
  assert.equal(ownRows({ race, rows }, '59464', new Set()).length, 3);
  assert.equal(ownRows({ race, rows }, null, new Set([ringKeyOf('PT', 2023, '3272173')])).length, 1);
});

test('lista FPC cu un singur rând: ora lansării = ora din antet minus 2 ore', async () => {
  const { readPasted } = await import('../web/src/app/shared/clasament.ts');
  const { race, rows } = readPasted('Prova: 121 - Sabugal     Data: 2026/02/21 10:50     Especialidade: Velocidade     Enviados: 6146\n1º\t4400016/24 POR\t59464\tJoão Silva\t10:30:00\t1500.000');
  assert.equal(race.releaseTime, '08:50:00');
  assert.equal(race.category, 'viteza');
  assert.equal(rows[0].distanceKm, 150);
});

test('lista de pe portalul național FPC: ora din antet e chiar lansarea, organizatorul FPC, clasament național', async () => {
  const { readPasted } = await import('../web/src/app/shared/clasament.ts');
  // Copiată pe 2026-12-08 (nacionais2026, Fundo Nacional, proba 1, Lisabona); numele sunt inventate.
  const text = [
    'Portal de Classificações Nacionais 2026', 'Campeonato Nacional de Fundo - Resultados da 1ª Prova', 'Campeonato do Pombo Ás',
    'Resultados por Distrito: Lisboa',
    'Prova: 1 - Llíria - Valência     Data: 2026-05-16 06:15     Enviados: 2725',
    'Página: 1234567', 'Pesquisar:',
    'Class.\tAnilha\tSócio\tNome\tChegada\tMédia\tPontos',
    '1º\t4436561/24 POR\t48668\tAntónio & Filho\t16:16:30\t1252.042\t859',
  ].join('\n');
  const { race, rows } = readPasted(text);
  assert.deepEqual(race, { number: 1, organizer: 'FPC', category: 'fond', date: '2026-05-16', releasePlace: 'Llíria - Valência', releaseTime: '06:15:00', entered: 2725, level: 'national' });
  assert.deepEqual([rows[0].ring, rows[0].code, rows[0].speed], ['PT-24-4436561', '48668', 1252.042]);
  // 1252,042 m/min × 601,5 min ≈ 753,1 km.
  assert.equal(rows[0].distanceKm, 753.103);
});
