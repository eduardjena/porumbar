import express from 'express';
import { one, run } from '../db.js';
import { badRequest, notFound, rateLimit } from '../http.js';
import { requireAccount } from '../accounts.js';
import { getPigeonRow } from '../pigeons.js';
import { deletePhoto, kindOf, listPhotos, readPhoto, savePhoto } from '../photos.js';

/*
 * Pozele porumbelului (src/photos.js): în cont (lista, poza, pune / schimbă, șterge, bifa „apar pe pedigree”) și fără
 * cont, prin linkul public (doar cu bifa pornită). Corpul mare (poza în base64) se citește doar după ce se știe cine
 * e omul (app.js).
 */

/** Pozele din cont se pot ține în cache: adresa are `?v=` și se schimbă cu poza. */
function sendJpeg(res, { data, version }, { publicCache }) {
  res.set({
    'Content-Type': 'image/jpeg',
    'Content-Length': String(data.length),
    // Pe link: o oră (omul poate opri linkul sau bifa); în cont: un an (adresa se schimbă cu poza).
    'Cache-Control': publicCache ? 'public, max-age=3600' : 'private, max-age=31536000, immutable',
    ETag: `"${version}"`,
    'Content-Disposition': 'inline',
  });
  res.end(data);
}

export function photosRouter() {
  const r = express.Router();
  // 120 de poze puse pe oră pe cont: destul pentru un porumbar întreg pozat într-o seară.
  const uploads = rateLimit({ windowMs: 3600_000, max: 120, key: (req) => `p${req.account.id}` });
  const publicLimit = rateLimit({ windowMs: 60_000, max: 120 });

  r.get('/pigeons/:id/photos', requireAccount, async (req, res) => {
    const row = await getPigeonRow(req.account.id, req.params.id);
    res.json({ onPedigree: row.photos_on_pedigree, photos: await listPhotos(row.id) });
  });

  r.get('/pigeons/:id/photos/:kind', requireAccount, async (req, res) => {
    const row = await getPigeonRow(req.account.id, req.params.id);
    sendJpeg(res, await readPhoto(row.id, kindOf(req.params.kind)), { publicCache: false });
  });

  r.put('/pigeons/:id/photos/:kind', requireAccount, uploads, async (req, res) => {
    const row = await getPigeonRow(req.account.id, req.params.id);
    const photo = await savePhoto(req.account.id, row.id, kindOf(req.params.kind), req.body?.data);
    res.json({ photo });
  });

  r.delete('/pigeons/:id/photos/:kind', requireAccount, async (req, res) => {
    const row = await getPigeonRow(req.account.id, req.params.id);
    await deletePhoto(row.id, kindOf(req.params.kind));
    res.status(204).end();
  });

  r.put('/pigeons/:id/photos-on-pedigree', requireAccount, async (req, res) => {
    const row = await getPigeonRow(req.account.id, req.params.id);
    if (typeof req.body?.onPedigree !== 'boolean') throw badRequest('eroare.camp_obligatoriu', { camp: 'onPedigree' });
    await run('UPDATE pigeons SET photos_on_pedigree = ? WHERE id = ?', req.body.onPedigree, row.id);
    res.json({ onPedigree: req.body.onPedigree });
  });

  // Fără cont: poza porumbelului de pe linkul public, doar dacă omul a lăsat bifa „apar pe pedigree”.
  r.get('/public/:token/photos/:kind', publicLimit, async (req, res) => {
    const token = String(req.params.token);
    const row = /^[A-Za-z0-9_-]{16,64}$/.test(token) ? await one('SELECT id, photos_on_pedigree FROM pigeons WHERE public_token = ?', token) : null;
    if (!row || !row.photos_on_pedigree) throw notFound('eroare.negasit');
    sendJpeg(res, await readPhoto(row.id, kindOf(req.params.kind)), { publicCache: true });
  });

  return r;
}
