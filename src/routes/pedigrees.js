import express from 'express';
import { requireAccount } from '../accounts.js';
import { importPedigree } from '../pedigree-import.js';
import { readPedigree } from '../pedigree-reader.js';
import { createDraft, deleteDraft, finishDraft, getDraft, listDrafts, updateDraft } from '../pedigree-drafts.js';
import { rateLimit } from '../http.js';

/* Pedigree-uri întregi: importul dintr-un pas (din ecranul „Importă pedigree” sau după citirea unei poze). */
export function pedigreesRouter() {
  const r = express.Router();
  r.post('/pedigrees/import', requireAccount, async (req, res) => {
    const result = await importPedigree(req.account.id, req.body?.root, req.body?.rootKind ?? 'own', {
      lang: req.account.lang,
      // Citit din poză / PDF (și din ciorna „Nefinalizat”, care e tot o citire): după salvare nu se mai schimbă, ca
      // fișa originală. Scris de mână: rămâne liber.
      lock: req.body?.source === 'poza' || req.body?.draftId != null ? 'poza' : null,
    });
    // Pedigree-ul venit dintr-o ciornă („Nefinalizat”) e acum în cont: ciorna nu mai trebuie.
    if (req.body?.draftId != null) await finishDraft(req.account.id, req.body.draftId);
    res.status(201).json(result);
  });
  // Citirea dintr-o poză / PDF: întoarce căsuțele, omul le verifică și salvează cu /import. Citirea se păstrează singură
  // ca ciornă („Nefinalizat”), ca să nu se piardă dacă omul pleacă fără să salveze.
  r.post('/pedigrees/read', requireAccount, rateLimit({ windowMs: 60_000, max: 6, key: (req) => `read:${req.account.id}` }), async (req, res) => {
    const out = await readPedigree(req.account.id, req.body);
    const draftId = await createDraft(req.account.id, out.root);
    res.json({ ...out, draftId });
  });

  r.get('/pedigrees/drafts', requireAccount, async (req, res) => {
    res.json({ drafts: await listDrafts(req.account.id) });
  });
  r.get('/pedigrees/drafts/:id', requireAccount, async (req, res) => {
    res.json({ draft: await getDraft(req.account.id, req.params.id) });
  });
  r.put('/pedigrees/drafts/:id', requireAccount, async (req, res) => {
    await updateDraft(req.account.id, req.params.id, req.body?.root, req.body?.kind);
    res.json({ ok: true });
  });
  r.delete('/pedigrees/drafts/:id', requireAccount, async (req, res) => {
    await deleteDraft(req.account.id, req.params.id);
    res.json({ ok: true });
  });
  return r;
}
