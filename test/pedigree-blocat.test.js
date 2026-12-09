import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { apiCaller } from './helpers/api.js';
import { startTestApp } from './helpers/db.js';
import { adminCookie, newAccount } from './helpers/accounts.js';

// Pedigree-ul venit din poză, cu QR / link sau prin vânzare nu se mai schimbă (să rămână ca fișa originală); cel scris
// de mână rămâne liber; vânzătorul deblochează contul 7 zile pentru o greșeală de citire.

let server;
let base;
const call = apiCaller(() => ({ base }));
before(async () => {
  ({ server, base } = await startTestApp());
});
after(() => server?.close());

/** Porumbelul, tatăl, bunicul pe linia tatălui; mama fără părinți (căsuțe goale pe fișă). */
const PED = {
  ring: 'RO-26-700001',
  sex: 'M',
  father: { ring: 'RO-24-700011', father: { ring: 'RO-22-700111' } },
  mother: { ring: 'RO-24-700012' },
};

const importIt = (cookie, body) => call('/api/pedigrees/import', { method: 'POST', cookie, body: { root: PED, ...body } });
const pigeon = async (cookie, id) => (await call(`/api/pigeons/${id}`, { cookie })).data.pigeon;
const setParents = (cookie, id, fatherId, motherId) => call(`/api/pigeons/${id}/parents`, { method: 'PUT', cookie, body: { fatherId, motherId } });
const meId = async (cookie) => (await call('/api/auth/me', { cookie })).data.account.id;

test('citit din poză: părinții (și căsuțele goale) și inelele strămoșilor nu se mai schimbă', async () => {
  const a = await newAccount(call, 'Poza');
  const r = await importIt(a, { source: 'poza' });
  assert.equal(r.status, 201, JSON.stringify(r.data));
  const root = await pigeon(a, r.data.pigeonId);
  assert.equal(root.pedigreeLock, 'poza');
  const father = await pigeon(a, root.fatherId);
  assert.equal(father.pedigreeLock, 'poza');

  // Scos din pedigree / schimbat / căsuța goală a mamei completată: toate refuzate.
  const rem = await setParents(a, root.id, null, root.motherId);
  assert.equal(rem.status, 409);
  assert.match(rem.data.error, /fișa originală/);
  assert.equal((await setParents(a, father.id, null, null)).status, 409);
  const other = (await call('/api/pigeons', { method: 'POST', cookie: a, body: { kind: 'external', ring: 'RO-21-700999', sex: 'M' } })).data.pigeon;
  assert.equal((await setParents(a, root.motherId, other.id, null)).status, 409);
  assert.equal((await pigeon(a, root.motherId)).fatherId, null);

  // Inelul: nu; restul fișei: da.
  const ring = await call(`/api/pigeons/${father.id}`, { method: 'PATCH', cookie: a, body: { ring: 'RO-24-700019' } });
  assert.equal(ring.status, 409);
  assert.match(ring.data.error, /Inelul/);
  assert.equal((await call(`/api/pigeons/${root.id}`, { method: 'PATCH', cookie: a, body: { name: 'Nume nou', status: 'reproducator' } })).status, 200);
  // Același inel, scris altfel, nu e o schimbare.
  assert.equal((await call(`/api/pigeons/${father.id}`, { method: 'PATCH', cookie: a, body: { ring: 'RO 24 700011' } })).status, 200);
});

test('scris de mână (fără citire din poză): rămâne liber', async () => {
  const a = await newAccount(call, 'Mana');
  const r = await importIt(a, {});
  const root = await pigeon(a, r.data.pigeonId);
  assert.equal(root.pedigreeLock, null);
  assert.equal((await setParents(a, root.id, null, root.motherId)).status, 200);
});

test('un import nou nu completează căsuța goală a unui porumbel blocat (apare la De verificat)', async () => {
  const a = await newAccount(call, 'Doi');
  const first = await importIt(a, { source: 'poza' });
  const mother = (await pigeon(a, first.data.pigeonId)).motherId;
  // Alt pedigree, scris de mână, în care mama de mai sus are un tată.
  const r = await call('/api/pedigrees/import', {
    method: 'POST',
    cookie: a,
    body: { root: { ring: 'RO-26-700002', mother: { ring: 'RO-24-700012', father: { ring: 'RO-22-700222' } } } },
  });
  assert.equal(r.status, 201, JSON.stringify(r.data));
  assert.equal((await pigeon(a, mother)).fatherId, null);
  assert.ok(r.data.conflicts.some((c) => /nu se mai schimbă/.test(c.message)), JSON.stringify(r.data.conflicts));
});

test('preluat cu link și cumpărat: blocate la fel', async () => {
  const s = await newAccount(call, 'Sursa');
  const id = (await importIt(s, {})).data.pigeonId;
  const on = await call(`/api/pigeons/${id}/public`, { method: 'POST', cookie: s });
  const token = on.data.url.split('/p/')[1];

  const b = await newAccount(call, 'Preia');
  const taken = await call(`/api/public/${token}/import`, { method: 'POST', cookie: b });
  assert.equal(taken.status, 201, JSON.stringify(taken.data));
  assert.equal((await pigeon(b, taken.data.pigeonId)).pedigreeLock, 'link');
  assert.equal((await setParents(b, taken.data.pigeonId, null, null)).status, 409);

  const buyer = await newAccount(call, 'Cumparator');
  const email = (await call('/api/auth/me', { cookie: buyer })).data.account.email;
  const t = await call(`/api/pigeons/${id}/transfers`, { method: 'POST', cookie: s, body: { email } });
  assert.equal(t.status, 201, JSON.stringify(t.data));
  const ok = await call(`/api/transfers/${t.data.transfer.id}/accept`, { method: 'POST', cookie: buyer });
  assert.equal(ok.status, 200, JSON.stringify(ok.data));
  assert.equal((await pigeon(buyer, ok.data.pigeonId)).pedigreeLock, 'vanzare');
  assert.equal((await setParents(buyer, ok.data.pigeonId, null, null)).status, 409);
});

test('vânzătorul deblochează contul 7 zile; apoi se blochează singur la loc', async () => {
  const a = await newAccount(call, 'Greseala');
  const root = await pigeon(a, (await importIt(a, { source: 'poza' })).data.pigeonId);
  const id = await meId(a);
  const admin = await adminCookie(call);
  // Doar vânzătorul poate debloca.
  assert.equal((await call(`/api/admin/accounts/${id}/unlock-pedigrees`, { method: 'POST', cookie: a })).status, 403);
  const u = await call(`/api/admin/accounts/${id}/unlock-pedigrees`, { method: 'POST', cookie: admin });
  assert.equal(u.status, 200, JSON.stringify(u.data));
  const until = new Date(u.data.account.pedigreesUnlockedUntil);
  assert.ok(until - Date.now() > 6.9 * 864e5 && until - Date.now() < 7.1 * 864e5);
  assert.ok((await call('/api/auth/me', { cookie: a })).data.account.pedigreesUnlockedUntil);

  // Cât e deblocat, omul corectează.
  assert.equal((await setParents(a, root.id, null, root.motherId)).status, 200);
  assert.equal((await setParents(a, root.id, root.fatherId, root.motherId)).status, 200);

  // După cele 7 zile (aici: data pusă în trecut), blocat din nou.
  const { run } = await import('../src/db.js');
  await run(`UPDATE accounts SET pedigrees_unlocked_until = now() - interval '1 minute' WHERE id = ?`, id);
  assert.equal((await setParents(a, root.id, null, root.motherId)).status, 409);
});

test('importul din Excel nu completează părinții unui porumbel blocat (apare la nepotriviri)', async () => {
  const a = await newAccount(call, 'Excel');
  const r = await importIt(a, { source: 'poza' });
  assert.equal(r.status, 201, JSON.stringify(r.data));
  const root = await pigeon(a, r.data.pigeonId);
  // Mama nu avea părinți pe fișa originală; Excelul îi dă un tată.
  const x = await call('/api/import/excel', {
    method: 'POST', cookie: a,
    body: { rows: [{ line: 2, ring: 'RO-24-700012', father: 'RO-20-700555' }, { line: 3, ring: 'RO-26-700002', father: 'RO-24-700011' }] },
  });
  assert.equal(x.status, 201, JSON.stringify(x.data));
  assert.equal((await pigeon(a, root.motherId)).fatherId, null, 'mama blocată rămâne fără tată');
  assert.ok(x.data.problems.some((p) => /importat/.test(p.message ?? '')), JSON.stringify(x.data.problems));
  // Un porumbel nou din Excel primește părintele, chiar dacă părintele e blocat.
  const nou = (await call('/api/pigeons', { cookie: a })).data.pigeons.find((p) => p.ring?.display === 'RO-26-700002');
  assert.equal((await pigeon(a, nou.id)).fatherId, root.fatherId);
});
