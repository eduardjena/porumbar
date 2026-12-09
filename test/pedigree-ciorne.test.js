// Ciornele „Nefinalizat”: fiecare citire reușită din poză se păstrează singură, fără să atingă porumbeii din cont,
// până când omul apasă „Adaugă pedigree-ul” (import cu draftId) sau o șterge. Fiecare cont își vede doar ciornele lui.
import { test, before, after, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { apiCaller } from './helpers/api.js';
import { startTestApp } from './helpers/db.js';
import { newAccount } from './helpers/accounts.js';

let server;
let base;
let a;
let b;
let c;
let d;
let reader;
const call = apiCaller(() => ({ base }));
before(async () => {
  process.env.PEDIGREE_READS_PER_DAY = '20';
  ({ server, base } = await startTestApp());
  reader = await import('../src/pedigree-reader.js');
  a = await newAccount(call, 'A');
  b = await newAccount(call, 'B');
  // În primele zile de abonament sunt câteva citiri; fiecare cont face cel mult trei aici.
  c = await newAccount(call, 'C');
  d = await newAccount(call, 'D');
});
afterEach(() => reader.setPedigreeModel(null));
after(() => server?.close());

const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
const photo = { mime: 'image/png', data: PNG.toString('base64') };
const readAs = async (cookie, slots) => {
  reader.setPedigreeModel(async () => ({ rootSex: 'M', notes: '', slots }));
  return call('/api/pedigrees/read', { method: 'POST', cookie, body: photo });
};
const SLOTS = [
  { slot: 1, ring: 'RO-25-700001', name: 'CIORNA', color: null, text: null, breeder: null },
  { slot: 2, ring: 'RO-20-700002', name: null, color: 'Solzat', text: 'Loc 1', breeder: null },
  { slot: 3, ring: 'RO-21-700003', name: null, color: null, text: null, breeder: 'Van Heteren' },
];
const pigeonCount = async (cookie) => (await call('/api/pigeons', { cookie })).data.pigeons?.length ?? 0;

test('citirea se păstrează singură ca ciornă, fără porumbei noi în cont', async () => {
  const before = await pigeonCount(a);
  const r = await readAs(a, SLOTS);
  assert.equal(r.status, 200, JSON.stringify(r.data));
  assert.ok(Number.isInteger(r.data.draftId), 'draftId');
  assert.equal(await pigeonCount(a), before, 'ciorna nu creează porumbei');

  const list = await call('/api/pedigrees/drafts', { cookie: a });
  const row = list.data.drafts.find((d) => d.id === r.data.draftId);
  assert.ok(row);
  assert.equal(row.ring, 'RO-25-700001');
  assert.equal(row.name, 'CIORNA');
  assert.equal(row.filled, 3);

  const one = await call(`/api/pedigrees/drafts/${r.data.draftId}`, { cookie: a });
  assert.equal(one.status, 200);
  assert.equal(one.data.draft.root.father.color, 'Solzat');
  assert.equal(one.data.draft.root.mother.breeder, 'Van Heteren');
  assert.equal(one.data.draft.kind, 'own');
});

test('corecturile se păstrează în ciornă (doar câmpurile știute, cel mult 5 generații)', async () => {
  const { data } = await readAs(a, SLOTS);
  const id = data.draftId;
  const deep = (n) => (n ? { ring: `RO-10-${700100 + n}`, father: deep(n - 1) } : null);
  const put = await call(`/api/pedigrees/drafts/${id}`, {
    method: 'PUT',
    cookie: a,
    body: { kind: 'external', root: { ring: 'RO-25-700009', name: 'CORECTAT', hacker: '<script>', sex: 'X', father: deep(8) } },
  });
  assert.equal(put.status, 200, JSON.stringify(put.data));
  const { draft } = (await call(`/api/pedigrees/drafts/${id}`, { cookie: a })).data;
  assert.equal(draft.root.ring, 'RO-25-700009');
  assert.equal(draft.root.name, 'CORECTAT');
  assert.equal(draft.root.hacker, undefined);
  assert.equal(draft.root.sex, null);
  assert.equal(draft.kind, 'external');
  let depth = 0;
  for (let n = draft.root; n; n = n.father) depth++;
  assert.equal(depth, 5);

  const empty = await call(`/api/pedigrees/drafts/${id}`, { method: 'PUT', cookie: a, body: { root: {} } });
  assert.equal(empty.status, 400);
});

test('„Adaugă pedigree-ul” din ciornă: porumbeii intră în cont și ciorna dispare', async () => {
  const { data } = await readAs(a, [{ slot: 1, ring: 'RO-25-700011', name: 'DIN CIORNA', color: null, text: null, breeder: null }]);
  const imp = await call('/api/pedigrees/import', { method: 'POST', cookie: a, body: { root: { ring: 'RO-25-700011', name: 'DIN CIORNA' }, rootKind: 'own', draftId: data.draftId } });
  assert.equal(imp.status, 201, JSON.stringify(imp.data));
  // Ciorna e o citire din poză: pedigree-ul salvat din ea nu se mai schimbă (ca fișa originală).
  assert.equal((await call(`/api/pigeons/${imp.data.pigeonId}`, { cookie: a })).data.pigeon.pedigreeLock, 'poza');
  assert.equal((await call(`/api/pedigrees/drafts/${data.draftId}`, { cookie: a })).status, 404);
  assert.ok(!(await call('/api/pedigrees/drafts', { cookie: a })).data.drafts.some((d) => d.id === data.draftId));
});

test('ștergerea ciornei', async () => {
  const { data } = await readAs(c, SLOTS);
  const del = await call(`/api/pedigrees/drafts/${data.draftId}`, { method: 'DELETE', cookie: c });
  assert.equal(del.status, 200);
  assert.equal((await call(`/api/pedigrees/drafts/${data.draftId}`, { cookie: c })).status, 404);
});

test('ciornele altui cont: nu se văd, nu se schimbă, nu se șterg (nici prin import)', async () => {
  const { data } = await readAs(d, SLOTS);
  const id = data.draftId;
  assert.ok(!(await call('/api/pedigrees/drafts', { cookie: b })).data.drafts.some((d) => d.id === id));
  assert.equal((await call(`/api/pedigrees/drafts/${id}`, { cookie: b })).status, 404);
  assert.equal((await call(`/api/pedigrees/drafts/${id}`, { method: 'PUT', cookie: b, body: { root: { ring: 'RO-25-700099' } } })).status, 404);
  assert.equal((await call(`/api/pedigrees/drafts/${id}`, { method: 'DELETE', cookie: b })).status, 404);
  const imp = await call('/api/pedigrees/import', { method: 'POST', cookie: b, body: { root: { ring: 'RO-25-700098' }, draftId: id } });
  assert.equal(imp.status, 201);
  const still = await call(`/api/pedigrees/drafts/${id}`, { cookie: d });
  assert.equal(still.status, 200);
  assert.equal(still.data.draft.root.ring, 'RO-25-700001');
  assert.equal((await call('/api/pedigrees/drafts', {})).status, 401);
});
