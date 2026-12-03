import { all, insert, one, run } from './db.js';
import { badRequest, notFound } from './http.js';
import { MAX_GENERATIONS } from './pedigree-import.js';

/*
 * Ciornele pedigree-urilor citite din poze („Nefinalizat”). La fiecare citire reușită serverul păstrează singur
 * arborele citit, ca să nu se piardă dacă omul pleacă din pagină fără „Adaugă pedigree-ul” (s-a întâmplat: 3 citiri,
 * nimic salvat). Ciorna nu atinge porumbeii din cont: abia „Adaugă pedigree-ul” (/pedigrees/import cu draftId) îi
 * creează și îi leagă, după ce omul a verificat inelele; atunci ciorna se șterge.
 */

const LIMITS = { ring: 80, name: 80, color: 120, text: 2000, breeder: 200 };

/** Arborele curățat: doar câmpurile știute, texte tăiate, cel mult MAX_GENERATIONS generații. */
export function cleanTree(raw, depth = 0) {
  if (raw == null || depth >= MAX_GENERATIONS) return null;
  if (typeof raw !== 'object' || Array.isArray(raw)) throw badRequest('eroare.pedigree_forma');
  const node = {};
  for (const [k, max] of Object.entries(LIMITS)) {
    const v = typeof raw[k] === 'string' ? raw[k].trim().slice(0, max) : '';
    node[k] = v || null;
  }
  node.sex = raw.sex === 'M' || raw.sex === 'F' ? raw.sex : null;
  node.father = cleanTree(raw.father, depth + 1);
  node.mother = cleanTree(raw.mother, depth + 1);
  const empty = Object.keys(LIMITS).every((k) => !node[k]) && !node.father && !node.mother;
  return empty ? null : node;
}

const count = (n) => (n ? 1 + count(n.father) + count(n.mother) : 0);
const kindOf = (k) => (k === 'external' ? 'external' : 'own');

export async function createDraft(accountId, root) {
  const tree = cleanTree(root);
  if (!tree) return null;
  return Number(await insert('INSERT INTO pedigree_drafts (account_id, root) VALUES (?, ?::jsonb)', accountId, JSON.stringify(tree)));
}

export async function listDrafts(accountId) {
  const rows = await all('SELECT id, root, kind, created_at, updated_at FROM pedigree_drafts WHERE account_id = ? ORDER BY created_at DESC, id DESC', accountId);
  return rows.map((r) => ({
    id: Number(r.id),
    ring: r.root?.ring ?? null,
    name: r.root?.name ?? null,
    filled: count(r.root),
    kind: r.kind,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  }));
}

async function own(accountId, id) {
  const row = await one('SELECT * FROM pedigree_drafts WHERE id = ? AND account_id = ?', Number(id) || 0, accountId);
  if (!row) throw notFound('eroare.ciorna_negasita');
  return row;
}

export async function getDraft(accountId, id) {
  const r = await own(accountId, id);
  return { id: Number(r.id), root: r.root, kind: r.kind, createdAt: r.created_at, updatedAt: r.updated_at };
}

/** Ce a corectat omul până acum (salvat singur cât lucrează). Un arbore gol nu șterge ciorna (o șterge „Renunță”). */
export async function updateDraft(accountId, id, root, kind) {
  await own(accountId, id);
  const tree = cleanTree(root);
  if (!tree) throw badRequest('eroare.scrie_inelul');
  await run('UPDATE pedigree_drafts SET root = ?::jsonb, kind = ?, updated_at = now() WHERE id = ? AND account_id = ?', JSON.stringify(tree), kindOf(kind), Number(id), accountId);
}

export async function deleteDraft(accountId, id) {
  await own(accountId, id);
  await run('DELETE FROM pedigree_drafts WHERE id = ? AND account_id = ?', Number(id), accountId);
}

/** După „Adaugă pedigree-ul”: ciorna din care a venit dispare (fără eroare dacă nu mai era). */
export const finishDraft = (accountId, id) => run('DELETE FROM pedigree_drafts WHERE id = ? AND account_id = ?', Number(id) || 0, accountId);
