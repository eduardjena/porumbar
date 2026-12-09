import { all, lockAccount, one, run, tx } from './db.js';
import { HttpError, badRequest, notFound } from './http.js';

/*
 * Pozele porumbelului: porumbelul, ochiul și aripa (spec docs/superpowers/specs/2026-12-09-poze-porumbel-design.md).
 * Poza vine din telefon deja micșorată (JPEG, fără metadate); aici se verifică din nou, se scot oricum metadatele
 * (locul GPS al porumbarului) și se păstrează în PostgreSQL (`pigeon_photos`). Tot ce ține de unde stau pozele e în
 * acest fișier: mutarea pe un bucket înseamnă schimbarea lui `save` / `read` / `copy`.
 */

/** Felurile de poze, în ordinea de pe ecran. */
export const KINDS = ['bird', 'eye', 'wing'];
/** Poza, după ce e decodată: cel mult 2 MB (din telefon vine pe la 200–400 KB). */
export const MAX_BYTES = 2 * 1024 * 1024;
/** Cel mult 6000 px pe latură (telefonul trimite cel mult 1600). */
export const MAX_SIDE = 6000;
/** Cel mult atâtea poze pe cont (1000 de porumbei cu toate trei). */
export const MAX_PER_ACCOUNT = 3000;

export const isKind = (k) => KINDS.includes(k);

export function kindOf(value) {
  if (!isKind(value)) throw notFound('eroare.negasit');
  return value;
}

/**
 * JPEG-ul fără metadate și cu mărimea lui. Păstrează doar ce trebuie desenului (tabele, cadru, scanare); scoate
 * APP1–APP15 (EXIF / GPS, XMP, ICC…) și comentariile. Aruncă 400 dacă nu e un JPEG întreg.
 */
export function cleanJpeg(buf) {
  const bad = () => badRequest('eroare.poza_nu_e_jpeg');
  if (!Buffer.isBuffer(buf) || buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) throw bad();
  const parts = [buf.subarray(0, 2)];
  let width = 0;
  let height = 0;
  let i = 2;
  for (;;) {
    if (i + 4 > buf.length || buf[i] !== 0xff) throw bad();
    // Octeți 0xFF de umplutură înaintea markerului.
    while (buf[i + 1] === 0xff && i + 5 < buf.length) i++;
    const marker = buf[i + 1];
    if (marker === 0xd9 || i + 4 > buf.length) throw bad(); // sfârșit fără imagine
    const len = buf.readUInt16BE(i + 2);
    if (len < 2 || i + 2 + len > buf.length) throw bad();
    const seg = buf.subarray(i, i + 2 + len);
    // SOF0–SOF15 (fără DHT C4, JPG C8, DAC CC): înălțimea și lățimea.
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      if (len < 7) throw bad();
      height = buf.readUInt16BE(i + 5);
      width = buf.readUInt16BE(i + 7);
    }
    const meta = (marker >= 0xe1 && marker <= 0xef) || marker === 0xfe;
    if (!meta) parts.push(seg);
    i += 2 + len;
    if (marker === 0xda) {
      // Începutul imaginii: restul (datele și sfârșitul) se păstrează cum e.
      parts.push(buf.subarray(i));
      break;
    }
  }
  if (!width || !height) throw bad();
  if (width > MAX_SIDE || height > MAX_SIDE) throw badRequest('eroare.poza_prea_mare');
  return { data: Buffer.concat(parts), width, height };
}

/** Base64 (cu sau fără prefixul „data:image/jpeg;base64,”) → Buffer; prea mare = 413. */
export function decodePhoto(value) {
  const text = typeof value === 'string' ? value.replace(/^data:image\/jpeg;base64,/, '') : '';
  if (!text || !/^[A-Za-z0-9+/]+={0,2}$/.test(text)) throw badRequest('eroare.poza_nu_e_jpeg');
  if (text.length * 0.75 > MAX_BYTES + 3) throw new HttpError(413, 'eroare.poza_prea_mare');
  return Buffer.from(text, 'base64');
}

/** Versiunea pozei (pentru `?v=`, ca browserul s-o țină în cache până se schimbă). */
const versionOf = (row) => Date.parse(row.created_at).toString(36);

/** Pozele unui porumbel: [{ kind, version, width, height }] în ordinea KINDS. */
export async function listPhotos(pigeonId) {
  const rows = await all('SELECT kind, width, height, created_at FROM pigeon_photos WHERE pigeon_id = ?', pigeonId);
  return KINDS.map((k) => rows.find((r) => r.kind === k)).filter(Boolean).map((r) => ({ kind: r.kind, version: versionOf(r), width: r.width, height: r.height }));
}

/** Adresele pozelor pentru formatul „porumbar-pedigree” (rădăcina): `base` + `/<kind>?v=…`; nimic dacă nu are. */
export async function photoLinks(pigeonId, base) {
  const list = await listPhotos(pigeonId);
  if (!list.length) return undefined;
  return Object.fromEntries(list.map((p) => [p.kind, `${base}/${p.kind}?v=${p.version}`]));
}

/** Pune (sau înlocuiește) poza; porumbelul e deja verificat ca al contului. */
export async function savePhoto(accountId, pigeonId, kind, raw) {
  const { data, width, height } = cleanJpeg(decodePhoto(raw));
  if (data.length > MAX_BYTES) throw new HttpError(413, 'eroare.poza_prea_mare');
  return tx(async () => {
    await lockAccount(accountId);
    const has = await one('SELECT 1 FROM pigeon_photos WHERE pigeon_id = ? AND kind = ?', pigeonId, kind);
    if (!has) {
      const { n } = await one('SELECT count(*)::int AS n FROM pigeon_photos WHERE account_id = ?', accountId);
      if (n >= MAX_PER_ACCOUNT) throw new HttpError(409, 'eroare.prea_multe_poze', { max: MAX_PER_ACCOUNT });
    }
    const row = await one(
      `INSERT INTO pigeon_photos (pigeon_id, account_id, kind, data, bytes, width, height, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, clock_timestamp())
       ON CONFLICT (pigeon_id, kind) DO UPDATE SET data = EXCLUDED.data, bytes = EXCLUDED.bytes, width = EXCLUDED.width,
         height = EXCLUDED.height, created_at = EXCLUDED.created_at
       RETURNING kind, width, height, created_at`,
      pigeonId, accountId, kind, data, data.length, width, height,
    );
    return { kind: row.kind, version: versionOf(row), width: row.width, height: row.height };
  });
}

export async function deletePhoto(pigeonId, kind) {
  await run('DELETE FROM pigeon_photos WHERE pigeon_id = ? AND kind = ?', pigeonId, kind);
}

/** Octeții pozei, sau 404. */
export async function readPhoto(pigeonId, kind) {
  const row = await one('SELECT data, created_at FROM pigeon_photos WHERE pigeon_id = ? AND kind = ?', pigeonId, kind);
  if (!row) throw notFound('eroare.negasit');
  return { data: row.data, version: versionOf(row) };
}

/**
 * Copia pozelor la alt porumbel (vânzare, „Preia”): doar felurile pe care ținta nu le are încă (nu se scrie peste
 * poza omului). Peste limita contului țintă nu se mai copiază nimic (porumbelul ajunge oricum, fără poze).
 */
export async function copyPhotos(fromPigeonId, toAccountId, toPigeonId) {
  const { n } = await one('SELECT count(*)::int AS n FROM pigeon_photos WHERE account_id = ?', toAccountId);
  const room = Math.max(0, MAX_PER_ACCOUNT - n);
  if (!room) return 0;
  const done = await all(
    `INSERT INTO pigeon_photos (pigeon_id, account_id, kind, data, bytes, width, height, created_at)
     SELECT ?, ?, kind, data, bytes, width, height, clock_timestamp() FROM pigeon_photos
      WHERE pigeon_id = ? ORDER BY array_position(?::text[], kind) LIMIT ?
     ON CONFLICT (pigeon_id, kind) DO NOTHING RETURNING kind`,
    toPigeonId, toAccountId, fromPigeonId, KINDS, room,
  );
  return done.length;
}

/**
 * Pune adresele pozelor pe rădăcina pedigree-ului (formatul „porumbar-pedigree” v1, câmp opțional `photos`), doar dacă
 * porumbelul are bifa „Pozele apar pe pedigree”. `base` = unde se citesc (în cont sau pe linkul public).
 */
export async function withPhotos(pedigree, row, base) {
  if (!row?.photos_on_pedigree || !pedigree?.root) return pedigree;
  const links = await photoLinks(row.id, base);
  if (links) pedigree.root.photos = links;
  return pedigree;
}
