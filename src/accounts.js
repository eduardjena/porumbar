import crypto from 'node:crypto';
import { isLang, setCurrentLang } from './i18n.js';
import bcrypt from 'bcryptjs';
import { config } from './config.js';
import { one, run, nowIso } from './db.js';
import { HttpError, badRequest } from './http.js';
import { isAdminEmail, readOnlyError, subscriptionOf } from './subscriptions.js';

export const SESSION_COOKIE = 'porumbar_session';
const SESSION_DAYS = 90;

export const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');
export const randomToken = () => crypto.randomBytes(32).toString('base64url');
export const hashPassword = (password) => bcrypt.hash(password, 12);
export const checkPassword = (hash, password) => bcrypt.compare(String(password ?? ''), hash);

export function validatePassword(password) {
  if (typeof password !== 'string' || [...password].length < 10) throw badRequest('eroare.parola_scurta');
  if (password.length > 200) throw badRequest('eroare.parola_lunga');
  return password;
}

/** Vederile Arborelui; prima e cea implicită. */
// „retea” a fost scoasă (2026-12): un cont care o avea ca vedere de pornire primește Carduri.
export const TREE_VIEWS = ['carduri', 'evantai', 'sange'];

export const publicAccount = (a) => ({
  id: a.id,
  email: a.email,
  name: a.name,
  // Numele scris jos pe fișă, telefonul și adresa: le pune vânzătorul (omul doar le vede). CNP-ul / datele firmei nu
  // ajung aici niciodată.
  pedigreeName: a.pedigree_name ?? null,
  phone: a.phone ?? null,
  address: a.address ?? null,
  treeView: TREE_VIEWS.includes(a.tree_view) ? a.tree_view : TREE_VIEWS[0],
  // Ce apare pe linkul public / codul QR, pe lângă nume (implicit nimic).
  showPhone: !!a.show_phone,
  showAddress: !!a.show_address,
  showEmail: !!a.show_email,
  // Ce apare pe foaia tipărită și în PDF, pe lângă nume (implicit tot).
  printPhone: a.print_phone !== false,
  printAddress: a.print_address !== false,
  printEmail: a.print_email !== false,
  // Limba în care vede aplicația (o pune vânzătorul).
  lang: isLang(a.lang) ? a.lang : 'ro',
  // Codul de crescător de pe clasamente (de ex. VL9001); îl scrie omul, pentru lipirea clasamentului.
  breederCode: a.breeder_code ?? null,
  // Țara de la înscriere (cod ISO, de ex. RO).
  country: a.country ?? null,
  // Amintirile de la tratamente vin și pe email (implicit da).
  reminderEmail: a.reminder_email !== false,
  // Emailul de seară există pe acest server? (oprit implicit; atunci bifa din Cont nu se arată)
  reminderEmailsOn: config.reminderEmails,
  isAdmin: isAdminEmail(a.email),
  sellerContact: config.sellerContact,
  subscription: subscriptionOf(a),
  // În probă: porumbelul ales, singurul a cărui fișă / QR iese din aplicație (src/trial-export.js).
  trialPigeonId: a.trial_pigeon_id ?? null,
  trialPigeonRing: a.trial_pigeon_ring ?? null,
  // Până când a deblocat vânzătorul pedigree-urile importate (pentru o greșeală de citire); altfel null.
  pedigreesUnlockedUntil: a.pedigrees_unlocked_until ?? null,
});

export function parseCookies(header = '') {
  const out = {};
  for (const part of header.split(';')) {
    const i = part.indexOf('=');
    if (i <= 0) continue;
    // Alte aplicații de pe același domeniu pot avea cookie-uri cu „%” invalid: le ignorăm, nu cădem.
    try {
      out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
    } catch {
      /* cookie străin, ignorat */
    }
  }
  return out;
}

/** Deschide o sesiune nouă pentru cont și pune cookie-ul. */
export async function createSession(res, accountId, userAgent) {
  const token = randomToken();
  const now = nowIso();
  await run(
    'INSERT INTO sessions (token_hash, account_id, created_at, last_seen_at, user_agent) VALUES (?, ?, ?, ?, ?)',
    sha256(token), accountId, now, now, String(userAgent ?? '').slice(0, 300) || null,
  );
  // Ultima intrare în cont (o vede vânzătorul în consolă).
  await run('UPDATE accounts SET last_login_at = ?, last_seen_at = ? WHERE id = ?', now, now, accountId);
  res.cookie(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: config.secureCookies,
    maxAge: SESSION_DAYS * 24 * 3600 * 1000,
    path: '/',
  });
}

export async function endSession(req, res) {
  const token = parseCookies(req.headers.cookie)[SESSION_COOKIE];
  if (token) await run('DELETE FROM sessions WHERE token_hash = ?', sha256(token));
  res.clearCookie(SESSION_COOKIE, { path: '/' });
}

/** Cererea trebuie să vină dintr-un cont intrat: pune `req.account` și `req.sessionHash`. */
export async function requireAccount(req, res, next) {
  try {
    const token = parseCookies(req.headers.cookie)[SESSION_COOKIE];
    if (!token) throw new HttpError(401, 'eroare.trebuie_cont');
    const hash = sha256(token);
    const row = await one(
      `SELECT a.id, a.email, a.name, a.pedigree_name, a.phone, a.address, a.tree_view, a.show_phone, a.show_address, a.show_email,
              a.print_phone, a.print_address, a.print_email, a.lang, a.breeder_code, a.reminder_email, a.pedigrees_unlocked_until,
              a.subscription_start, a.subscription_end, a.email_confirmed_at, a.trial_end, a.country, a.trial_pigeon_id, a.trial_pigeon_ring, s.last_seen_at
         FROM sessions s JOIN accounts a ON a.id = s.account_id
        WHERE s.token_hash = ? AND s.last_seen_at > now() - make_interval(days => ?)`,
      hash, SESSION_DAYS,
    );
    if (!row) throw new HttpError(401, 'eroare.trebuie_cont');
    // Până confirmă emailul, contul nu intră nicăieri (și sesiunile vechi, de dinainte de regulă, sunt oprite).
    if (!row.email_confirmed_at && !isAdminEmail(row.email)) throw new HttpError(401, 'eroare.email_neconfirmat');
    // Actualizat cel mult o dată pe oră, ca sesiunea să nu expire cât e folosită.
    if (Date.now() - Date.parse(row.last_seen_at) > 3600_000) {
      const now = nowIso();
      await run('UPDATE sessions SET last_seen_at = ? WHERE token_hash = ?', now, hash);
      await run('UPDATE accounts SET last_seen_at = ? WHERE id = (SELECT account_id FROM sessions WHERE token_hash = ?)', now, hash);
    }
    req.account = publicAccount(row);
    req.lang = req.account.lang;
    setCurrentLang(req.lang);
    req.sessionHash = hash;
    // Fără abonament activ: doar citire. Setările contului (/api/auth), consola (/api/admin) și plata (/api/plata:
    // tocmai contul fără abonament trebuie să poată plăti) merg oricum.
    const writes = !['GET', 'HEAD', 'OPTIONS'].includes(req.method);
    const exempt = /^\/api\/(auth|admin|plata)(\/|$)/.test(req.originalUrl);
    if (writes && !exempt && !req.account.subscription.active) throw readOnlyError(req.account.subscription.status);
    next();
  } catch (err) {
    next(err);
  }
}

/** Ca requireAccount, dar fără cont merge mai departe (de ex. catalogul: în limba contului, dacă e cineva intrat). */
export function optionalAccount(req, res, next) {
  if (!parseCookies(req.headers.cookie)[SESSION_COOKIE]) return next();
  return requireAccount(req, res, () => next());
}
