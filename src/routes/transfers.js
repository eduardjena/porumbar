import express from 'express';
import { tr } from '../i18n.js';
import { all, insert, one, run, tx } from '../db.js';
import { HttpError, badRequest, notFound, oneOf } from '../http.js';
import { fold } from '../catalog.js';
import { requireAccount } from '../accounts.js';
import { getPigeonRow } from '../pigeons.js';
import { importPedigree } from '../pedigree-import.js';
import { assertCanSell } from '../trial-export.js';
import { pedigreeV1, toImportNode } from '../pedigree-format.js';
import { copyPhotos } from '../photos.js';

/*
 * Vânzarea prin copie (Planul 3, separare totală). Vânzătorul scrie emailul cumpărătorului; cumpărătorul vede în
 * contul lui doar inelul, numele și numele vânzătorului și acceptă. La acceptare: la cumpărător apare porumbelul
 * propriu cu pedigree-ul (strămoșii refolosiți după inel; dacă îl avea „din alt porumbar”, acel rând devine al lui),
 * plus notele și jurnalul dacă vânzătorul a bifat; la vânzător porumbelul rămâne, cu starea „Vândut”.
 */

/** Câte vânzări pe o pagină din Vânzări → Vândute. */
const OUT_PAGE = 20;
const STATUSES = ['pending', 'accepted', 'cancelled'];
/** Ordinea listei Vânduți (după ziua vânzării: a primirii sau, în așteptare / anulate, a trimiterii). */
const SOLD_DAY = 'coalesce(t.decided_at, t.created_at)';
const SORTS = {
  noi: `${SOLD_DAY} DESC`,
  vechi: `${SOLD_DAY} ASC`,
  inel: `p.ring_year DESC NULLS LAST, p.ring_country, length(p.ring_number), p.ring_number, ${SOLD_DAY} DESC`,
  // „Pui 2” înaintea lui „Pui 10”: întâi literele, apoi primul număr din nume, ca număr.
  nume: `lower(regexp_replace(p.name, '[0-9]+', '', 'g')) NULLS LAST, substring(p.name from '[0-9]{1,15}')::bigint NULLS FIRST, lower(p.name), ${SOLD_DAY} DESC`,
  cumparator: `lower(a.email), ${SOLD_DAY} DESC`,
};
/** Textul căutat, ca search_text-ul porumbelului, fără spații, liniuțe, puncte și bare. */
const squash = (s) => fold(s).replace(/[\s/.-]+/g, '');

const today = () => new Date().toLocaleDateString('ro-RO', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Europe/Bucharest' });

/** Vânzarea în așteptare, blocată până la sfârșitul tranzacției (două apăsări pe „Primesc” nu fac două copii). */
async function pendingFor(id, accountId, side) {
  const t = await one(`SELECT * FROM transfers WHERE id = ? AND ${side} = ? FOR UPDATE`, Number(id) || 0, accountId);
  if (!t) throw notFound('eroare.vanzare_negasita');
  if (t.status !== 'pending') throw new HttpError(409, t.status === 'accepted' ? 'eroare.vanzare_primita' : 'eroare.vanzare_anulata');
  return t;
}

export function transfersRouter() {
  const r = express.Router();

  r.post('/pigeons/:id/transfers', requireAccount, async (req, res) => {
    const pigeon = await getPigeonRow(req.account.id, req.params.id);
    if (pigeon.kind !== 'own') throw badRequest('eroare.vinde_doar_proprii');
    assertCanSell(req.account);
    const email = String(req.body?.email ?? '').trim();
    if (!email) throw badRequest('eroare.email_cumparator');
    const buyer = await one('SELECT id FROM accounts WHERE lower(email) = lower(?)', email);
    if (!buyer) throw notFound('eroare.cumparator_fara_cont');
    if (buyer.id === req.account.id) throw badRequest('eroare.emailul_tau');
    if (await one(`SELECT 1 FROM transfers WHERE pigeon_id = ? AND status = 'accepted'`, pigeon.id)) {
      throw new HttpError(409, 'eroare.deja_vandut');
    }
    if (await one(`SELECT 1 FROM transfers WHERE pigeon_id = ? AND status = 'pending'`, pigeon.id)) {
      throw new HttpError(409, 'eroare.vanzare_in_asteptare');
    }
    const id = await insert(
      `INSERT INTO transfers (pigeon_id, from_account, to_account, include_private, status, created_at) VALUES (?, ?, ?, ?, 'pending', now())`,
      pigeon.id, req.account.id, buyer.id, req.body?.includePrivate === true,
    );
    res.status(201).json({ transfer: { id, status: 'pending' } });
  });

  r.get('/transfers', requireAccount, async (req, res) => {
    const me = req.account.id;
    // Cumpărătorul: doar inelul, numele și vânzătorul (nimic altceva din contul vânzătorului).
    const incoming = await all(
      `SELECT t.id, t.include_private, t.created_at, p.ring_raw, p.name, a.name AS seller
         FROM transfers t JOIN pigeons p ON p.id = t.pigeon_id JOIN accounts a ON a.id = t.from_account
        WHERE t.to_account = ? AND t.status = 'pending' ORDER BY t.created_at DESC`, me,
    );
    // Vânzările tale: cele mai noi sus (după ziua primirii sau, în așteptare / anulate, a trimiterii), câte o pagină
    // de OUT_PAGE (Vânzări → Vândute); pentru un singur porumbel (fila QR) toate ale lui.
    const pigeonId = Number(req.query.pigeon) || null;
    const page = Math.max(1, Math.floor(Number(req.query.page)) || 1);
    // Vânzări → Vânduți: căutare (inel, nume, emailul cumpărătorului; fără spații, liniuțe, diacritice: „DE546” = „DE 546”),
    // starea și ordinea.
    const where = ['t.from_account = ?'];
    const params = [me];
    if (pigeonId) where.push('t.pigeon_id = ?') && params.push(pigeonId);
    const q = squash(String(req.query.q ?? '').slice(0, 80));
    if (q) {
      const like = `%${q.replace(/[%_\\]/g, (c) => `\\${c}`)}%`;
      where.push(`(regexp_replace(coalesce(p.search_text, ''), '[\\s/.-]+', '', 'g') LIKE ? OR regexp_replace(lower(a.email), '[\\s/.-]+', '', 'g') LIKE ?)`);
      params.push(like, like);
    }
    if (req.query.status) where.push('t.status = ?') && params.push(oneOf(req.query.status, STATUSES, 'camp.stare'));
    const order = SORTS[req.query.sort] ?? SORTS.noi;
    const from = 'transfers t JOIN accounts a ON a.id = t.to_account LEFT JOIN pigeons p ON p.id = t.pigeon_id';
    const { n: outgoingTotal } = await one(`SELECT count(*)::int AS n FROM ${from} WHERE ${where.join(' AND ')}`, ...params);
    const outgoing = await all(
      `SELECT t.id, t.pigeon_id, t.status, t.include_private, t.created_at, t.decided_at, a.email AS buyer, p.ring_raw, p.name
         FROM ${from} WHERE ${where.join(' AND ')}
        ORDER BY ${order}, t.id DESC LIMIT ? OFFSET ?`,
      ...params, pigeonId ? 1000 : OUT_PAGE, pigeonId ? 0 : (page - 1) * OUT_PAGE,
    );
    const { parseRing, formatRing } = await import('../rings.js');
    const ring = (raw) => {
      const p = raw ? parseRing(raw) : null;
      return p?.ok && !p.unringed ? formatRing(p) : raw;
    };
    res.json({
      incoming: incoming.map((t) => ({ id: t.id, ring: ring(t.ring_raw), name: t.name, sellerName: t.seller, includePrivate: t.include_private, createdAt: t.created_at })),
      outgoing: outgoing.map((t) => ({ id: t.id, pigeonId: t.pigeon_id, ring: ring(t.ring_raw), name: t.name, status: t.status, buyerEmail: t.buyer, includePrivate: t.include_private, createdAt: t.created_at, decidedAt: t.decided_at })),
      outgoingTotal,
      page,
      pageSize: OUT_PAGE,
    });
  });

  r.post('/transfers/:id/accept', requireAccount, async (req, res) => {
    const buyer = req.account.id;
    const result = await tx(async () => {
      const t = await pendingFor(req.params.id, buyer, 'to_account');
      const seller = await one('SELECT name FROM accounts WHERE id = ?', t.from_account);
      const ped = await pedigreeV1(t.from_account, t.pigeon_id);
      const imported = await importPedigree(buyer, toImportNode(ped.root), 'own', { lock: 'vanzare' });
      // Notele și jurnalul vânzătorului intră doar într-un porumbel nou la cumpărător (sau un fost strămoș „din alt
      // porumbar”), niciodată peste notele lui (de ex. când își cumpără înapoi un porumbel vândut).
      const copyPrivate = t.include_private && imported.rootWas !== 'existing';
      const src = await one('SELECT * FROM pigeons WHERE id = ?', t.pigeon_id);
      await run(
        `UPDATE pigeons SET source_note = ?, breed = COALESCE(breed, ?), lines = CASE WHEN cardinality(lines) = 0 THEN ? ELSE lines END,
                eye_color = COALESCE(eye_color, ?), hatched_on = COALESCE(hatched_on, ?),
                status = CASE WHEN status = 'vandut' THEN NULL ELSE status END
                ${copyPrivate ? ', evaluation = ?' : ''}
          WHERE id = ? AND account_id = ?`,
        tr('text.cumparat_de_la', { vanzator: seller.name, data: today() }), src.breed, src.lines, src.eye_color, src.hatched_on,
        ...(copyPrivate ? [JSON.stringify(src.evaluation ?? {})] : []), imported.pigeonId, buyer,
      );
      if (copyPrivate) {
        await run(
          `INSERT INTO journal_entries (pigeon_id, account_id, entry_date, type, text, created_at)
           SELECT ?, ?, entry_date, type, text, now() FROM journal_entries WHERE pigeon_id = ? ORDER BY entry_date, id`,
          imported.pigeonId, buyer, t.pigeon_id,
        );
      }
      // Pozele porumbelului merg cu el (nu peste pozele pe care cumpărătorul le are deja).
      await copyPhotos(t.pigeon_id, buyer, imported.pigeonId);
      await run(`UPDATE pigeons SET status = 'vandut', updated_at = now() WHERE id = ?`, t.pigeon_id);
      await run(`UPDATE transfers SET status = 'accepted', decided_at = now() WHERE id = ?`, t.id);
      return imported;
    });
    res.json({ pigeonId: result.pigeonId, conflicts: result.conflicts });
  });

  r.post('/transfers/:id/cancel', requireAccount, async (req, res) => {
    const me = req.account.id;
    await tx(async () => {
      // Blocat ca la acceptare: dacă cumpărătorul tocmai a primit porumbelul, anularea vede „primit” și se oprește.
      const t = await one('SELECT * FROM transfers WHERE id = ? AND (from_account = ? OR to_account = ?) FOR UPDATE', Number(req.params.id) || 0, me, me);
      if (!t) throw notFound('eroare.vanzare_negasita');
      if (t.status !== 'pending') throw new HttpError(409, t.status === 'accepted' ? 'eroare.vanzare_nu_se_anuleaza' : 'eroare.vanzare_nu_asteapta');
      await run(`UPDATE transfers SET status = 'cancelled', decided_at = now() WHERE id = ? AND status = 'pending'`, t.id);
    });
    res.json({ ok: true });
  });

  return r;
}
