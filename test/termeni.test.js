// Termenii la înscriere: în fereastră pe aceeași pagină (textul de pe sit, adus prin server) și dovada acceptării
// (versiunea, limba, textul exact, momentul, IP-ul și browserul), văzută de vânzător în consolă.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { apiCaller } from './helpers/api.js';
import { startTestApp } from './helpers/db.js';
import { adminCookie, newAccount } from './helpers/accounts.js';

let server;
let base;
const call = apiCaller(() => ({ base }));
let terms;
const fetched = [];
const PAGE = (lang) => `<!doctype html><html><head><script>alert(1)</script></head><body>
<nav><a href="index.html">Acasă</a></nav>
<main class="legal"><h1>Termeni ${lang}</h1><p class="meta">Versiunea 5</p>
<p onclick="alert(2)">Vezi <a href="confidentialitate.html">confidențialitatea</a>, <a href="#plata">plata</a> și <a href="https://polar.sh/">Polar</a>.</p>
<script>alert(3)</script><h2 id="plata">Plata</h2></main><footer>subsol</footer></body></html>`;

before(async () => {
  ({ server, base } = await startTestApp());
  terms = await import('../src/terms.js');
  terms.setTermsFetcher(async (url) => {
    fetched.push(url);
    return PAGE(url.includes('terms.html') ? 'en' : 'ro');
  });
});
after(() => server?.close());

test('extractTerms: doar <main>, fără scripturi și on*, linkurile relative duc pe sit', () => {
  const html = terms.extractTerms(PAGE('ro'));
  assert.match(html, /^<h1>Termeni ro<\/h1>/);
  assert.doesNotMatch(html, /script|alert|onclick|<nav|subsol/);
  assert.match(html, /href="https:\/\/www\.pigeonrama\.com\/confidentialitate\.html"/);
  assert.match(html, /href="#plata"/);
  // Id-urile (scoase de aplicație din textul inserat) devin clase: capitolul #plata se găsește după „ancora-plata”.
  assert.match(html, /<h2 class="ancora-plata">Plata<\/h2>/);
  assert.doesNotMatch(html, /\sid=/);
  assert.match(terms.extractTerms('<main><section class="x" id="a-b" title="t">s</section></main>'), /<section class="x ancora-a-b" title="t">/);
  assert.match(html, /href="https:\/\/polar\.sh\/"/);
  assert.equal(terms.extractTerms('<html><body>fără main</body></html>'), null);
});

test('GET /api/auth/terms: textul în limba cerută, cu hash, păstrat o singură dată', async () => {
  const r = await call('/api/auth/terms?lang=en', { auth: 'none' });
  assert.equal(r.status, 200);
  assert.equal(r.data.lang, 'en');
  assert.equal(r.data.url, 'https://www.pigeonrama.com/terms.html');
  assert.match(r.data.html, /Termeni en/);
  assert.equal(r.data.hash, terms.hashOf(r.data.html));
  const again = await call('/api/auth/terms?lang=en', { auth: 'none' });
  assert.equal(again.data.hash, r.data.hash);
  assert.equal(fetched.filter((u) => u.endsWith('terms.html')).length, 1, 'a doua oară din memorie');
  const { one } = await import('../src/db.js');
  assert.equal((await one('SELECT count(*)::int AS n FROM terms_texts WHERE hash = ?', r.data.hash)).n, 1);
  // Limbă necunoscută: româna.
  const x = await call('/api/auth/terms?lang=xx', { auth: 'none' });
  assert.equal(x.data.lang, 'ro');
});

test('situl nu răspunde: 503 cu adresa termenilor (se deschid pe sit)', async () => {
  terms.setTermsFetcher(async () => { throw new Error('jos'); });
  try {
    const r = await call('/api/auth/terms?lang=hu', { auth: 'none' });
    assert.equal(r.status, 503);
    assert.equal(r.data.url, 'https://www.pigeonrama.com/feltetelek.html');
  } finally {
    terms.setTermsFetcher(async (url) => PAGE(url.includes('terms.html') ? 'en' : 'ro'));
  }
});

test('înscrierea păstrează dovada: textul văzut (hash), versiunea, limba, IP-ul și browserul', async () => {
  const shown = (await call('/api/auth/terms?lang=en', { auth: 'none' })).data;
  const email = `dovada-${process.pid}@exemplu.test`;
  const r = await call('/api/auth/register', {
    method: 'POST', auth: 'none', headers: { 'user-agent': 'Browser de test/1.0' },
    body: { email, password: 'parola-de-test-123', name: 'Ion Dovadă', country: 'RO', phone: '0700 000 000', city: 'Brașov', acceptTerms: true, termsHash: shown.hash, lang: 'en' },
  });
  assert.equal(r.status, 201);
  const { one, all } = await import('../src/db.js');
  const { TERMS_VERSION } = await import('../src/subscriptions.js');
  const rows = await all('SELECT * FROM terms_acceptances WHERE account_id = ?', r.data.account.id);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].version, TERMS_VERSION);
  assert.equal(rows[0].text_hash, shown.hash);
  assert.equal(rows[0].lang, 'en');
  assert.equal(rows[0].user_agent, 'Browser de test/1.0');
  assert.ok(rows[0].ip, 'IP-ul');
  assert.doesNotMatch(rows[0].ip, /^::ffff:/, 'IP-ul fără prefixul IPv6 al adreselor IPv4');
  assert.ok(await one('SELECT 1 FROM terms_texts WHERE hash = ?', shown.hash));
});

test('fără hash (a bifat fără să deschidă) sau cu hash necunoscut: textul în vigoare în limba lui', async () => {
  const { all } = await import('../src/db.js');
  for (const termsHash of [undefined, 'nu-exista']) {
    const email = `fara-hash-${termsHash ?? 'nimic'}-${process.pid}@exemplu.test`;
    const r = await call('/api/auth/register', {
      method: 'POST', auth: 'none',
      body: { email, password: 'parola-de-test-123', name: 'Ion', country: 'RO', phone: '0700 000 000', city: 'Brașov', acceptTerms: true, termsHash },
    });
    assert.equal(r.status, 201);
    const [row] = await all('SELECT text_hash, lang FROM terms_acceptances WHERE account_id = ?', r.data.account.id);
    assert.equal(row.text_hash, terms.hashOf(terms.extractTerms(PAGE('ro'))));
    assert.equal(row.lang, 'ro');
  }
});

test('consola: fișa contului are acceptările, iar textul acceptat îl vede doar vânzătorul', async () => {
  const cookie = await newAccount(call, 'Termeni');
  const me = (await call('/api/auth/me', { cookie })).data.account;
  const admin = await adminCookie(call);
  const d = await call(`/api/admin/accounts/${me.id}`, { cookie: admin });
  assert.equal(d.status, 200);
  assert.equal(d.data.terms.length, 1);
  const t = d.data.terms[0];
  assert.ok(t.version && t.acceptedAt && t.textHash);
  const text = await call(`/api/admin/terms-texts/${t.textHash}`, { cookie: admin });
  assert.equal(text.status, 200);
  assert.equal(text.data.text.hash, t.textHash);
  assert.match(text.data.text.html, /Termeni/);
  // Crescătorul nu are acces la consolă.
  assert.equal((await call(`/api/admin/terms-texts/${t.textHash}`, { cookie })).status, 403);
  assert.equal((await call('/api/admin/terms-texts/nu-exista', { cookie: admin })).status, 404);
});

test('web: termenii se deschid în fereastră la Cont nou; consola arată „Termeni acceptați”', () => {
  const contNou = fs.readFileSync(new URL('../web/src/app/pages/auth/cont-nou.ts', import.meta.url), 'utf8');
  assert.match(contNou, /<app-termeni-dialog \[acceptable\]="true" \(accepted\)="termsAccepted\(\$event\)"/);
  assert.match(contNou, /\(click\)="openTerms\(\$event\)"/);
  assert.match(contNou, /termsHash: this\.termsHash/);
  const consola = fs.readFileSync(new URL('../web/src/app/pages/admin/consola.ts', import.meta.url), 'utf8');
  assert.match(consola, /Termeni acceptați/);
  assert.match(consola, /\/admin\/terms-texts\//);
});

test('migrarea: acceptările vechi (din accounts) se copiază ca dovadă', async () => {
  const src = fs.readFileSync(new URL('../src/db.js', import.meta.url), 'utf8');
  assert.match(src, /INSERT INTO terms_acceptances \(account_id, version, lang, accepted_at\)\s*SELECT id, terms_version, lang, terms_accepted_at FROM accounts WHERE terms_version IS NOT NULL/);
  const { one } = await import('../src/db.js');
  assert.ok(await one("SELECT 1 FROM information_schema.tables WHERE table_name = 'terms_acceptances'"));
});
