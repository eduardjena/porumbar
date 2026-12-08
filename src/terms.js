import { createHash } from 'node:crypto';
import { all, one, run } from './db.js';
import { TERMS_VERSION } from './subscriptions.js';

/*
 * Termenii și condițiile: textul stă pe sit (pigeonrama.com), în limba omului. La înscriere aplicația îl aduce de acolo și
 * îl arată într-o fereastră pe aceeași pagină (fără tab nou). Fiecare variantă a textului se păstrează o dată
 * (terms_texts, după SHA-256), iar la înscriere se notează ce text a acceptat omul (terms_acceptances): dovada pentru
 * mai târziu, văzută de vânzător în consolă.
 */

const SITE = 'https://www.pigeonrama.com/';
export const TERMS_PAGES = { ro: 'termeni.html', hu: 'feltetelek.html', en: 'terms.html', pl: 'regulamin.html', pt: 'termos.html', ja: 'ja-kiyaku.html' };
const CACHE_MS = 30 * 60_000;
const cache = new Map();

export const termsUrl = (lang) => SITE + (TERMS_PAGES[lang] ?? TERMS_PAGES.ro);

/** Doar conținutul paginii (<main>), fără scripturi; linkurile relative duc pe sit, cele din afară se deschid separat. */
export function extractTerms(page) {
  const m = /<main\b[^>]*>([\s\S]*?)<\/main>/i.exec(page);
  if (!m) return null;
  return m[1]
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/\son\w+="[^"]*"/gi, '')
    .replace(/href="(?!#|https?:|mailto:|tel:)([^"]*)"/gi, (_, h) => `href="${SITE}${h.replace(/^\.?\//, '')}"`)
    // Aplicația scoate id-urile din textul inserat: capitolele (#plata) devin clasa „ancora-plata”, căutată de fereastră.
    .replace(/<(\w+)([^>]*?)\sid="([\w-]+)"([^>]*)>/g, (_, tag, a, id, b) => {
      const rest = `${a}${b}`;
      const cls = /\sclass="([^"]*)"/.exec(rest);
      return cls
        ? `<${tag}${rest.replace(cls[0], ` class="${cls[1]} ancora-${id}"`)}>`
        : `<${tag}${rest} class="ancora-${id}">`;
    })
    .trim();
}

export const hashOf = (html) => createHash('sha256').update(html).digest('hex');

/** Pentru teste: altă sursă decât situl. */
let fetchPage = async (url) => {
  const res = await fetch(url, { signal: AbortSignal.timeout(6000), headers: { 'user-agent': 'Pigeonrama' } });
  if (!res.ok) throw new Error(`terms ${res.status}`);
  return res.text();
};
export function setTermsFetcher(fn) {
  fetchPage = fn;
  cache.clear();
}

/** Textul în vigoare, în limba dată: { version, lang, url, html, hash }, sau null dacă situl nu răspunde. */
export async function currentTerms(lang) {
  const l = TERMS_PAGES[lang] ? lang : 'ro';
  const hit = cache.get(l);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.terms;
  try {
    const url = termsUrl(l);
    const html = extractTerms(await fetchPage(url));
    if (!html) throw new Error('terms: no <main>');
    const terms = { version: TERMS_VERSION, lang: l, url, html, hash: hashOf(html) };
    await run(
      'INSERT INTO terms_texts (hash, version, lang, url, html) VALUES (?, ?, ?, ?, ?) ON CONFLICT (hash) DO NOTHING',
      terms.hash, terms.version, terms.lang, terms.url, terms.html,
    );
    cache.set(l, { at: Date.now(), terms });
    return terms;
  } catch (err) {
    console.error('[porumbar] Termenii nu s-au putut aduce de pe sit:', err.message); // i18n: ro
    return hit?.terms ?? null;
  }
}

/**
 * Notează acceptarea la înscriere: textul văzut de om (hash-ul primit, dacă e unul păstrat) sau, altfel, cel în vigoare
 * acum în limba lui; plus IP-ul și browserul.
 */
export async function recordAcceptance(accountId, { lang, hash, ip, userAgent }) {
  let text = hash ? await one('SELECT hash, lang FROM terms_texts WHERE hash = ?', String(hash)) : null;
  if (!text) text = await currentTerms(lang);
  await run(
    'INSERT INTO terms_acceptances (account_id, version, lang, text_hash, ip, user_agent) VALUES (?, ?, ?, ?, ?, ?)',
    accountId, TERMS_VERSION, text?.lang ?? lang ?? null, text?.hash ?? null, ip ? String(ip).replace(/^::ffff:/, '') : null, String(userAgent ?? '').slice(0, 400) || null,
  );
}

/** Acceptările unui cont, cele mai noi întâi (pentru consolă). */
export async function acceptancesOf(accountId) {
  const rows = await all('SELECT version, lang, text_hash, accepted_at, ip, user_agent FROM terms_acceptances WHERE account_id = ? ORDER BY accepted_at DESC, id DESC', accountId);
  return rows.map((r) => ({ version: r.version, lang: r.lang, textHash: r.text_hash, acceptedAt: r.accepted_at, ip: r.ip, userAgent: r.user_agent }));
}

export async function termsText(hash) {
  const r = await one('SELECT hash, version, lang, url, html, first_seen_at FROM terms_texts WHERE hash = ?', String(hash));
  return r ? { hash: r.hash, version: r.version, lang: r.lang, url: r.url, html: r.html, firstSeenAt: r.first_seen_at } : null;
}
