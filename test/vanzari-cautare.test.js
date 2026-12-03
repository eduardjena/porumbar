// Vânzări → Vânduți: căutare (inel, nume fără spații, cumpărător), starea și ordinea; căutarea porumbeilor fără spații.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { apiCaller } from './helpers/api.js';
import { startTestApp } from './helpers/db.js';
import { newAccount } from './helpers/accounts.js';

let server;
let base;
let s;
let b2Email;
const call = apiCaller(() => ({ base }));
const emailOf = async (cookie) => (await call('/api/auth/me', { cookie })).data.account.email;
const add = async (ring, name) => (await call('/api/pigeons', { method: 'POST', cookie: s, body: { kind: 'own', ring, name } })).data.pigeon.id;
const sell = async (id, buyer) => (await call(`/api/pigeons/${id}/transfers`, { method: 'POST', cookie: s, body: { email: await emailOf(buyer) } })).data.transfer.id;
const sold = async (qs) => (await call(`/api/transfers?${qs}`, { cookie: s })).data;

before(async () => {
  ({ server, base } = await startTestApp());
  s = await newAccount(call, 'Vânzător');
  const [b1, b2, b3] = [await newAccount(call, 'Ana'), await newAccount(call, 'Bogdan'), await newAccount(call, 'Cristi')];
  const t1 = await sell(await add('RO-26-800546', 'DE 546'), b1);
  assert.equal((await call(`/api/transfers/${t1}/accept`, { method: 'POST', cookie: b1 })).status, 200);
  b2Email = await emailOf(b2);
  await sell(await add('RO-24-100001', 'Alfa'), b2);
  await sell(await add('RO-23-300010', 'Alfa 10'), b2);
  await sell(await add('RO-23-300002', 'Alfa 2'), b2);
  const t3 = await sell(await add('RO-25-200002', 'Beta'), b3);
  assert.equal((await call(`/api/transfers/${t3}/cancel`, { method: 'POST', cookie: b3 })).status, 200);
});
after(() => server?.close());

test('căutarea în Vânduți: numele fără spații, inelul în orice scriere, emailul cumpărătorului', async () => {
  for (const q of ['DE546', 'de 546', '800546', 'RO26800546', 'ro-26-800546']) {
    const r = await sold(`q=${encodeURIComponent(q)}`);
    assert.deepEqual(r.outgoing.map((o) => o.name), ['DE 546'], q);
    assert.equal(r.outgoingTotal, 1, q);
  }
  const bog = await sold(`q=${encodeURIComponent(b2Email.split('@')[0].toUpperCase())}`);
  assert.deepEqual(bog.outgoing.map((o) => o.name).sort(), ['Alfa', 'Alfa 10', 'Alfa 2'], 'după emailul cumpărătorului');
  assert.equal((await sold('q=nimic-asa')).outgoingTotal, 0);
  assert.equal((await sold('q=%25')).outgoingTotal, 0, '% nu e caracter special');
});

test('starea și ordinea', async () => {
  assert.deepEqual((await sold('status=accepted')).outgoing.map((o) => o.name), ['DE 546']);
  assert.deepEqual((await sold('status=pending')).outgoing.map((o) => o.name).sort(), ['Alfa', 'Alfa 10', 'Alfa 2']);
  assert.deepEqual((await sold('status=cancelled')).outgoing.map((o) => o.name), ['Beta']);
  assert.equal((await call('/api/transfers?status=altceva', { cookie: s })).status, 400);
  assert.deepEqual((await sold('sort=nume')).outgoing.map((o) => o.name), ['Alfa', 'Alfa 2', 'Alfa 10', 'Beta', 'DE 546'], 'numerele din nume ca numere');
  assert.deepEqual((await sold('sort=inel')).outgoing.map((o) => o.name), ['DE 546', 'Beta', 'Alfa', 'Alfa 2', 'Alfa 10'], 'anul cel mai nou întâi, apoi numărul');
  const noi = (await sold('sort=noi')).outgoing.map((o) => o.id);
  assert.deepEqual((await sold('sort=vechi')).outgoing.map((o) => o.id), [...noi].reverse());
  assert.equal((await sold('sort=necunoscut')).outgoing.length, 5, 'ordinea necunoscută: cele mai noi');
});

test('lista porumbeilor găsește numele și fără spații', async () => {
  const r = await call('/api/pigeons?q=DE546', { cookie: s });
  assert.deepEqual(r.data.pigeons.map((p) => p.name), ['DE 546']);
});

test('Panou: „În vânzare” doar la porumbeii trimiși și încă neprimiți', async () => {
  const board = (await call('/api/board', { cookie: s })).data.pigeons;
  const forSale = Object.fromEntries(board.map((p) => [p.name, p.facts.forSale]));
  assert.equal(forSale['Alfa'], true, 'în așteptare');
  assert.equal(forSale['DE 546'], false, 'primit de cumpărător');
  assert.equal(forSale['Beta'], false, 'anulat');
});

test('vânzarea stă la Vânzări: fila QR doar trimite acolo, Vânduți are rândurile care se desfac', () => {
  const src = (f) => readFileSync(new URL(`../web/src/app/pages/${f}`, import.meta.url), 'utf8');
  const qr = src('porumbel/partajare.ts');
  assert.doesNotMatch(qr, /<app-vanzare/, 'fila QR nu mai vinde');
  assert.match(qr, /queryParams\]="\{ sec: 'vandute', vinde: pigeon\(\)\.id \}"/);
  assert.match(qr, /queryParams\]="\{ sec: 'vandute', porumbel: pigeon\(\)\.id \}"/);
  const v = src('vanzari/vanzari.ts');
  assert.match(v, /\[attr\.aria-expanded\]="open\(\) === o\.id" \(click\)="toggle\(o\.id\)"/);
  assert.match(v, /\(click\)="cancelSale\(o\)"/);
  assert.match(v, /qs\.set\('pigeon'/);
});
