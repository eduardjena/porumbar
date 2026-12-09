import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { apiCaller } from './helpers/api.js';
import { startTestApp } from './helpers/db.js';
import { newAccount } from './helpers/accounts.js';
import { cleanJpeg } from '../src/photos.js';
import { EXCLUDED_TABLES } from '../src/backup.js';

/* Pozele porumbelului: porumbelul, ochiul, aripa (docs/superpowers/specs/2026-12-09-poze-porumbel-design.md). */

const seg = (marker, body) => {
  const b = Buffer.from(body);
  const head = Buffer.alloc(4);
  head.writeUInt16BE(0xff00 | marker, 0);
  head.writeUInt16BE(b.length + 2, 2);
  return Buffer.concat([head, b]);
};
/** Un JPEG mic, cu structura reală a markerilor: JFIF, EXIF cu „GPS”, comentariu, tabel, cadru (w × h), scanare. */
function jpeg(w = 640, h = 480, { exif = true } = {}) {
  const sof = Buffer.alloc(15);
  sof[0] = 8;
  sof.writeUInt16BE(h, 1);
  sof.writeUInt16BE(w, 3);
  sof[5] = 3;
  return Buffer.concat([
    Buffer.from([0xff, 0xd8]),
    seg(0xe0, Buffer.from('JFIF\0\x01\x01\0\0\x01\0\x01\0\0', 'latin1')),
    ...(exif ? [seg(0xe1, Buffer.from('Exif\0\0GPS 45.6427N 25.5887E', 'latin1')), seg(0xfe, 'porumbarul lui Ion')] : []),
    seg(0xdb, Buffer.alloc(65, 1)),
    seg(0xc0, sof),
    seg(0xc4, Buffer.alloc(20, 2)),
    seg(0xda, Buffer.from([1, 1, 0, 0, 63, 0])),
    Buffer.from([0x12, 0x34, 0xff, 0x00, 0x56, 0xff, 0xd9]),
  ]);
}
const b64 = (buf) => buf.toString('base64');

let server;
let base;
let a;
let b;
let readOnly;
let pigeon;
const call = apiCaller(() => ({ base }));
const put = (cookie, id, kind, data) => call(`/api/pigeons/${id}/photos/${kind}`, { method: 'PUT', cookie, body: { data } });

before(async () => {
  ({ server, base } = await startTestApp());
  a = await newAccount(call, 'Ion');
  b = await newAccount(call, 'Vasile');
  readOnly = await newAccount(call, 'Gheorghe', { active: false });
  pigeon = (await call('/api/pigeons', { method: 'POST', cookie: a, body: { kind: 'own', ring: 'RO-24-123456', sex: 'M', name: 'Fulger' } })).data.pigeon.id;
});
after(() => server?.close());

test('cleanJpeg: scoate EXIF-ul (GPS) și comentariul, păstrează imaginea, citește mărimea', () => {
  const raw = jpeg(1600, 1200);
  const { data, width, height } = cleanJpeg(raw);
  assert.equal(width, 1600);
  assert.equal(height, 1200);
  assert.ok(!data.toString('latin1').includes('GPS'));
  assert.ok(!data.toString('latin1').includes('porumbarul'));
  assert.ok(data.toString('latin1').includes('JFIF'));
  assert.deepEqual(data.subarray(-7), raw.subarray(-7)); // datele imaginii, neatinse
  assert.deepEqual(cleanJpeg(data).data, data); // a doua oară: la fel
});

test('cleanJpeg: refuză ce nu e JPEG sau e tăiat', () => {
  assert.throws(() => cleanJpeg(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>')), /poza_nu_e_jpeg/);
  assert.throws(() => cleanJpeg(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0, 0, 0, 0])), /poza_nu_e_jpeg/);
  assert.throws(() => cleanJpeg(jpeg().subarray(0, 40)), /poza_nu_e_jpeg/);
  assert.throws(() => cleanJpeg(Buffer.from([0xff, 0xd8, 0xff, 0xd9])), /poza_nu_e_jpeg/);
  assert.throws(() => cleanJpeg(jpeg(7000, 100)), /poza_prea_mare/);
});

test('pune, vede, schimbă și șterge pozele; fără metadate la ieșire', async () => {
  let list = await call(`/api/pigeons/${pigeon}/photos`, { cookie: a });
  assert.deepEqual(list.data, { onPedigree: true, photos: [] });

  const r = await put(a, pigeon, 'eye', b64(jpeg(800, 800)));
  assert.equal(r.status, 200, JSON.stringify(r.data));
  assert.equal(r.data.photo.kind, 'eye');
  await put(a, pigeon, 'bird', `data:image/jpeg;base64,${b64(jpeg(1600, 1200))}`);
  list = await call(`/api/pigeons/${pigeon}/photos`, { cookie: a });
  assert.deepEqual(list.data.photos.map((p) => [p.kind, p.width, p.height]), [['bird', 1600, 1200], ['eye', 800, 800]]);

  const img = await call(`/api/pigeons/${pigeon}/photos/eye`, { cookie: a });
  assert.equal(img.status, 200);
  assert.equal(img.res.headers.get('content-type'), 'image/jpeg');
  assert.match(img.res.headers.get('cache-control'), /^private/);
  assert.ok(!img.buf.toString('latin1').includes('GPS'));

  // Schimbată: altă versiune (adresa cu ?v= se schimbă, deci browserul n-o mai ia din cache).
  const v1 = list.data.photos.find((p) => p.kind === 'eye').version;
  await new Promise((res) => setTimeout(res, 5));
  const again = await put(a, pigeon, 'eye', b64(jpeg(900, 900)));
  assert.notEqual(again.data.photo.version, v1);
  assert.equal(again.data.photo.width, 900);

  assert.equal((await call(`/api/pigeons/${pigeon}/photos/eye`, { method: 'DELETE', cookie: a })).status, 204);
  assert.equal((await call(`/api/pigeons/${pigeon}/photos/eye`, { cookie: a })).status, 404);
  list = await call(`/api/pigeons/${pigeon}/photos`, { cookie: a });
  assert.deepEqual(list.data.photos.map((p) => p.kind), ['bird']);
});

test('alt fel de poză, alt fișier sau prea mare: refuzat', async () => {
  assert.equal((await put(a, pigeon, 'cap', b64(jpeg()))).status, 404);
  const png = await put(a, pigeon, 'wing', Buffer.from('\x89PNG\r\n\x1a\nxxxx', 'latin1').toString('base64'));
  assert.equal(png.status, 400);
  assert.equal((await put(a, pigeon, 'wing', 'nu e base64 !!!')).status, 400);
  const big = await put(a, pigeon, 'wing', b64(Buffer.concat([jpeg(), Buffer.alloc(2.3 * 1024 * 1024)])));
  assert.equal(big.status, 413);
  assert.equal((await call(`/api/pigeons/${pigeon}/photos/wing`, { cookie: a })).status, 404);
});

test('separare: altcineva nu vede, nu pune și nu șterge pozele mele', async () => {
  assert.equal((await call(`/api/pigeons/${pigeon}/photos`, { cookie: b })).status, 404);
  assert.equal((await call(`/api/pigeons/${pigeon}/photos/bird`, { cookie: b })).status, 404);
  assert.equal((await put(b, pigeon, 'wing', b64(jpeg()))).status, 404);
  assert.equal((await call(`/api/pigeons/${pigeon}/photos/bird`, { method: 'DELETE', cookie: b })).status, 404);
  assert.equal((await call(`/api/pigeons/${pigeon}/photos/bird`, { auth: 'none' })).status, 401);
  assert.equal((await call(`/api/pigeons/${pigeon}/photos/bird`, { cookie: a })).status, 200);
});

test('contul doar citire: nu pune poze (402)', async () => {
  const mine = (await call('/api/pigeons', { cookie: readOnly })).data.pigeons;
  assert.equal(mine.length, 0);
  const r = await put(readOnly, pigeon, 'bird', b64(jpeg()));
  assert.equal(r.status, 402);
});

test('pe fișa tipărită și pe linkul public, doar cu bifa „apar pe pedigree”', async () => {
  let ped = await call(`/api/pigeons/${pigeon}/pedigree`, { cookie: a });
  assert.match(ped.data.root.photos.bird, new RegExp(`^/api/pigeons/${pigeon}/photos/bird\\?v=`));
  assert.equal(ped.data.root.photos.eye, undefined);
  assert.equal(ped.data.root.father ?? null, null);

  const url = (await call(`/api/pigeons/${pigeon}/public`, { method: 'POST', cookie: a })).data.url;
  const token = url.split('/p/')[1];
  let pub = await call(`/api/public/${token}`, { auth: 'none' });
  assert.match(pub.data.root.photos.bird, new RegExp(`^/api/public/${token}/photos/bird\\?v=`));
  const img = await call(pub.data.root.photos.bird, { auth: 'none' });
  assert.equal(img.status, 200);
  assert.match(img.res.headers.get('cache-control'), /^public, max-age=3600/);

  const off = await call(`/api/pigeons/${pigeon}/photos-on-pedigree`, { method: 'PUT', cookie: a, body: { onPedigree: false } });
  assert.deepEqual(off.data, { onPedigree: false });
  ped = await call(`/api/pigeons/${pigeon}/pedigree`, { cookie: a });
  assert.equal(ped.data.root.photos, undefined);
  pub = await call(`/api/public/${token}`, { auth: 'none' });
  assert.equal(pub.data.root.photos, undefined);
  assert.equal((await call(`/api/public/${token}/photos/bird`, { auth: 'none' })).status, 404);
  // Oprită bifa, poza rămâne în cont.
  assert.equal((await call(`/api/pigeons/${pigeon}/photos/bird`, { cookie: a })).status, 200);
  assert.equal((await call(`/api/pigeons/${pigeon}/photos-on-pedigree`, { method: 'PUT', cookie: a, body: { onPedigree: 'da' } })).status, 400);
  await call(`/api/pigeons/${pigeon}/photos-on-pedigree`, { method: 'PUT', cookie: a, body: { onPedigree: true } });

  // Linkul oprit: nici poza nu mai iese.
  await call(`/api/pigeons/${pigeon}/public`, { method: 'DELETE', cookie: a });
  assert.equal((await call(`/api/public/${token}/photos/bird`, { auth: 'none' })).status, 404);
});

test('tipărirea mai multor fișe: fiecare cu pozele ei', async () => {
  const other = (await call('/api/pigeons', { method: 'POST', cookie: a, body: { kind: 'own', ring: 'RO-24-123457', sex: 'F' } })).data.pigeon.id;
  const r = await call(`/api/sheets?ids=${pigeon},${other}`, { cookie: a });
  assert.equal(r.status, 200);
  assert.ok(r.data.sheets[0].pedigree.root.photos.bird);
  assert.equal(r.data.sheets[1].pedigree.root.photos, undefined);
});

test('„Preia” de pe link: pozele vin doar dacă se văd pe link', async () => {
  const url = (await call(`/api/pigeons/${pigeon}/public`, { method: 'POST', cookie: a })).data.url;
  const token = url.split('/p/')[1];
  const taken = await call(`/api/public/${token}/import`, { method: 'POST', cookie: b, body: {} });
  assert.equal(taken.status, 201, JSON.stringify(taken.data));
  const list = await call(`/api/pigeons/${taken.data.pigeonId}/photos`, { cookie: b });
  assert.deepEqual(list.data.photos.map((p) => p.kind), ['bird']);
});

test('vânzarea: pozele merg la cumpărător; ștergerea porumbelului le ia cu el', async () => {
  const c = await newAccount(call, 'Cumpărător');
  const sold = (await call('/api/pigeons', { method: 'POST', cookie: a, body: { kind: 'own', ring: 'RO-24-555555', sex: 'F' } })).data.pigeon.id;
  await put(a, sold, 'bird', b64(jpeg(1000, 800)));
  await put(a, sold, 'wing', b64(jpeg(1000, 700)));
  await call(`/api/pigeons/${sold}/photos-on-pedigree`, { method: 'PUT', cookie: a, body: { onPedigree: false } });
  const email = (await call('/api/auth/me', { cookie: c })).data.account.email;
  const t = await call(`/api/pigeons/${sold}/transfers`, { method: 'POST', cookie: a, body: { email } });
  assert.equal(t.status, 201, JSON.stringify(t.data));
  const ok = await call(`/api/transfers/${t.data.transfer.id}/accept`, { method: 'POST', cookie: c });
  assert.equal(ok.status, 200, JSON.stringify(ok.data));
  const got = await call(`/api/pigeons/${ok.data.pigeonId}/photos`, { cookie: c });
  assert.deepEqual(got.data.photos.map((p) => [p.kind, p.width]), [['bird', 1000], ['wing', 1000]]);

  // Cumpărătorul își șterge porumbelul: pozele lui pleacă, ale vânzătorului rămân.
  assert.equal((await call(`/api/pigeons/${ok.data.pigeonId}`, { method: 'DELETE', cookie: c })).status, 204);
  const { one } = await import('../src/db.js');
  assert.equal((await one('SELECT count(*)::int AS n FROM pigeon_photos WHERE pigeon_id = ?', ok.data.pigeonId)).n, 0);
  assert.equal((await call(`/api/pigeons/${sold}/photos`, { cookie: a })).data.photos.length, 2);
});

test('copia de siguranță nu cuprinde pozele (s-ar face prea mare în memorie)', () => {
  assert.ok(EXCLUDED_TABLES.has('pigeon_photos'));
});
