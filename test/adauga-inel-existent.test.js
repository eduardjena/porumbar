// „Adaugă” cu un inel pe care îl ai deja: strămoșul devine al tău fără să-și piardă datele; porumbelul propriu nu se dublează.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { apiCaller } from './helpers/api.js';
import { startTestApp } from './helpers/db.js';
import { newAccount } from './helpers/accounts.js';

let server;
let base;
let a;
const call = apiCaller(() => ({ base }));
before(async () => {
  ({ server, base } = await startTestApp());
  a = await newAccount(call, 'A');
});
after(() => server?.close());

const post = (body) => call('/api/pigeons', { method: 'POST', cookie: a, body });
// Ce trimite formularul „Adaugă” cu doar inelul și starea completate (draftBody: câmpurile goale ca null).
const formBody = (ring, extra = {}) => ({
  kind: 'own', ring, sex: null, name: null, breed: 'voiajor', lines: [], color: null, colorPa: false, colorText: null,
  eyeColor: null, status: null, hatchedOn: null, breederText: null, pedigreeText: null,
  evaluation: { scores: {}, calitati: null, deDorit: null, defecte: null }, ...extra,
});

test('strămoș făcut al tău din „Adaugă”: câmpurile goale din formular nu-i șterg datele', async () => {
  const ext = (await post({
    kind: 'external', ring: 'RO-21-303030', sex: 'M', name: 'Bunicul', color: 'albastru', colorPa: true,
    breederText: 'Janssen', pedigreeText: 'As 1. Național', evaluation: { scores: { aripa: 4 }, calitati: 'Bun la zbor' },
  })).data.pigeon;
  const r = await post(formBody('RO-21-303030', { status: 'reproducator', lines: ['Janssen'] }));
  assert.equal(r.status, 201, JSON.stringify(r.data));
  const p = r.data.pigeon;
  assert.equal(p.id, ext.id, 'același porumbel, nu unul nou');
  assert.equal(p.kind, 'own');
  assert.equal(p.status, 'reproducator', 'ce s-a completat acum se scrie');
  assert.deepEqual(p.lines, ['Janssen']);
  assert.equal(p.name, 'Bunicul');
  assert.equal(p.sex, 'M');
  assert.equal(p.color, 'albastru');
  assert.equal(p.colorPa, true);
  assert.equal(p.breederText, 'Janssen');
  assert.equal(p.pedigreeText, 'As 1. Național');
  assert.equal(p.evaluation.scores.aripa, 4);
  assert.equal(p.evaluation.calitati, 'Bun la zbor');
});

test('porumbel propriu cu același inel: căutarea îl găsește, iar salvarea nu face o dublură', async () => {
  const own = (await post(formBody('RO-22-404040', { name: 'Primul' }))).data.pigeon;
  const look = await call('/api/pigeons/lookup?ring=404040%2F22%20RO', { cookie: a });
  assert.equal(look.status, 200);
  assert.deepEqual(look.data.matches.map((m) => [m.pigeon.id, m.pigeon.kind]), [[own.id, 'own']]);
  const again = await post(formBody('RO-22-404040'));
  assert.equal(again.status, 409);
  assert.equal(again.data.key, 'eroare.inel_deja_la_tine');
});

test('formularul „Adaugă” arată porumbelul pe care îl ai deja, cu legătura spre fișa lui', () => {
  const src = readFileSync(new URL('../web/src/app/pages/porumbel-form/porumbel-form.ts', import.meta.url), 'utf8');
  assert.match(src, /\(valueChange\)="f\.ring = \$event; ringTyped\(\$event\)"/);
  assert.match(src, /\/pigeons\/lookup\?ring=/);
  assert.match(src, /\[routerLink\]="\['\/porumbei', e\.id\]"/);
  assert.match(src, /matches\.find\(\(x\) => x\.pigeon\.kind === 'own'\)/, 'porumbelul propriu înaintea strămoșului');
});
