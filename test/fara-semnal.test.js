// Fără semnal (doar citit): service worker-ul păstrează aplicația și datele citite cu semnal și le dă din copie când
// rețeaua nu răspunde; aplicația arată banda „Fără semnal”, iar la ieșirea din cont copia se șterge.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const SW = read('web/public/sw.js');
const ORIGIN = 'https://app.test';

/** Cache-urile browserului, în memorie (cheia = adresa întreagă). */
function fakeCaches() {
  const stores = new Map();
  const keyOf = (k) => new URL(typeof k === 'string' ? k : k.url, ORIGIN).href;
  const strip = (href, ignoreSearch) => (ignoreSearch ? href.split('?')[0] : href);
  const open = async (name) => {
    if (!stores.has(name)) stores.set(name, new Map());
    const m = stores.get(name);
    return {
      put: async (k, res) => void m.set(keyOf(k), res),
      match: async (k, o = {}) => {
        const want = strip(keyOf(k), o.ignoreSearch);
        for (const [href, res] of m) if (strip(href, o.ignoreSearch) === want) return res.clone();
        return undefined;
      },
      keys: async () => [...m.keys()],
    };
  };
  return {
    stores,
    open,
    keys: async () => [...stores.keys()],
    delete: async (name) => stores.delete(name),
    match: async (k, o) => {
      for (const name of stores.keys()) {
        const hit = await (await open(name)).match(k, o);
        if (hit) return hit;
      }
      return undefined;
    },
  };
}

/** Încarcă sw.js cu rețeaua dată (fetch) și întoarce o funcție care trimite o cerere prin el. */
function loadSw({ fetch, fastTimers = false } = {}) {
  const listeners = {};
  const caches = fakeCaches();
  const self = {
    location: { origin: ORIGIN },
    addEventListener: (type, fn) => (listeners[type] = fn),
    skipWaiting: () => undefined,
    clients: { claim: async () => undefined, matchAll: async () => [] },
    registration: {},
  };
  vm.runInNewContext(SW, {
    self, caches, fetch, Response, Headers, URL, Promise, console,
    setTimeout: fastTimers ? (fn, ms, arg) => setTimeout(fn, 0, arg) : setTimeout,
  });
  /** undefined = cererea nu trece prin service worker (merge direct la rețea). */
  const send = async (path, { method = 'GET', mode = 'cors' } = {}) => {
    let responded;
    listeners.fetch({ request: { url: ORIGIN + path, method, mode }, respondWith: (p) => (responded = p) });
    return responded === undefined ? undefined : await responded;
  };
  const message = async (data) => {
    let wait;
    listeners.message({ data, waitUntil: (p) => (wait = p) });
    await wait;
  };
  return { send, message, caches };
}

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
const down = async () => {
  throw new TypeError('Failed to fetch');
};

test('cu semnal: datele vin de pe server și se păstrează; fără semnal: din copie, cu ora copiei', async () => {
  let online = true;
  const sw = loadSw({ fetch: async () => (online ? json({ pigeons: [{ id: 7 }] }) : down()) });
  const live = await sw.send('/api/board');
  assert.equal(live.headers.get('X-Pigeonrama-Offline'), null);
  assert.deepEqual(await live.json(), { pigeons: [{ id: 7 }] });
  assert.ok(sw.caches.stores.get('pr-data').has(`${ORIGIN}/api/board`));

  online = false;
  const copy = await sw.send('/api/board');
  assert.equal(copy.status, 200);
  assert.deepEqual(await copy.json(), { pigeons: [{ id: 7 }] });
  const at = copy.headers.get('X-Pigeonrama-Offline');
  assert.ok(at && !Number.isNaN(Date.parse(at)), 'ora copiei');
});

test('fără semnal și fără copie: eroare de rețea (aplicația spune „Fără semnal”)', async () => {
  const sw = loadSw({ fetch: down });
  const res = await sw.send('/api/pigeons/99');
  assert.equal(res.type, 'error');
});

test('semnal slab: dacă serverul nu răspunde în câteva secunde, se arată copia', async () => {
  let slow = false;
  const sw = loadSw({ fastTimers: true, fetch: () => (slow ? new Promise(() => undefined) : Promise.resolve(json({ ok: 1 }))) });
  await sw.send('/api/pigeons/5');
  slow = true;
  const res = await sw.send('/api/pigeons/5');
  assert.ok(res.headers.get('X-Pigeonrama-Offline') !== null);
  assert.deepEqual(await res.json(), { ok: 1 });
});

test('nu trec prin copie: scrierile, consola vânzătorului, plățile, linkurile publice, alte site-uri', async () => {
  const sw = loadSw({ fetch: async () => json({}) });
  assert.equal(await sw.send('/api/pigeons/5', { method: 'POST' }), undefined);
  assert.equal(await sw.send('/api/pigeons/5', { method: 'PATCH' }), undefined);
  for (const p of ['/api/admin/accounts', '/api/plata', '/api/public/abc', '/api/sheets?ids=1', '/api/auth/push/config', '/api/pigeons/lookup?ring=x']) {
    assert.equal(await sw.send(p), undefined, p);
  }
  assert.equal(sw.caches.stores.get('pr-data'), undefined);
});

test('răspunsurile proaste nu se păstrează; 401 (sesiune închisă) șterge copia datelor', async () => {
  let res = () => json({ a: 1 });
  const sw = loadSw({ fetch: async () => res() });
  await sw.send('/api/board');
  res = () => json({ error: 'x' }, 500);
  await sw.send('/api/pigeons/1');
  assert.ok(!sw.caches.stores.get('pr-data').has(`${ORIGIN}/api/pigeons/1`));
  res = () => json({ error: 'cont' }, 401);
  await sw.send('/api/auth/me');
  assert.equal(sw.caches.stores.has('pr-data'), false);
});

test('ieșirea din cont (mesajul clear-data) șterge copia datelor, nu și aplicația', async () => {
  const sw = loadSw({ fetch: async () => json({ a: 1 }) });
  await sw.send('/api/board');
  await sw.send('/i18n/hu.json');
  await sw.message({ type: 'clear-data' });
  assert.equal(sw.caches.stores.has('pr-data'), false);
  assert.ok(sw.caches.stores.get('pr-meta').has(`${ORIGIN}/i18n/hu.json`));
});

test('pagina: cu semnal se păstrează (cu versiunea main-*.js); fără semnal se deschide ultima pagină bună', async () => {
  let online = true;
  const html = '<!doctype html><html><body><app-root></app-root><script src="main-ABCDEFGH.js" type="module"></script></body></html>';
  const sw = loadSw({
    fetch: async (req) => {
      if (!online) throw new TypeError('offline');
      if (req.url.endsWith('.js')) return new Response('console.log(1)', { headers: { 'Content-Type': 'text/javascript' } });
      return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    },
  });
  await sw.send('/panou', { mode: 'navigate' });
  await sw.send('/chunk-ZYXWVUTS.js');
  online = false;
  const page = await sw.send('/porumbei/5', { mode: 'navigate' });
  assert.equal(await page.text(), html);
  const js = await sw.send('/chunk-ZYXWVUTS.js');
  assert.equal(await js.text(), 'console.log(1)');
  assert.ok(sw.caches.stores.has('pr-assets-ABCDEFGH'), 'fișierele stau în copia versiunii');
});

test('sigla și iconițele (fără amprentă în nume) se văd și fără semnal', async () => {
  let online = true;
  const sw = loadSw({ fetch: async () => (online ? new Response('<svg/>', { headers: { 'Content-Type': 'image/svg+xml' } }) : down()) });
  await sw.send('/icon.svg');
  online = false;
  assert.equal(await (await sw.send('/icon.svg')).text(), '<svg/>');
  assert.equal(await sw.send('/sw.js'), undefined);
});

test('versiune nouă a aplicației: rămân doar copia ei și cea de dinainte', async () => {
  let build = 'AAAAAAAA';
  const sw = loadSw({
    fetch: async (req) =>
      req.url.endsWith('.js')
        ? new Response('x')
        : new Response(`<script src="main-${build}.js"></script>`, { headers: { 'Content-Type': 'text/html' } }),
  });
  for (const b of ['AAAAAAAA', 'BBBBBBBB', 'CCCCCCCC']) {
    build = b;
    await sw.send('/panou', { mode: 'navigate' });
    await sw.send(`/chunk-${b}.js`);
  }
  const assets = [...sw.caches.stores.keys()].filter((k) => k.startsWith('pr-assets-')).sort();
  assert.deepEqual(assets, ['pr-assets-BBBBBBBB', 'pr-assets-CCCCCCCC']);
});

test('aplicația: banda „Fără semnal”, mesajul la scris, ieșirea șterge copia, Cont → Fără semnal', () => {
  const api = read('web/src/app/core/api.ts');
  assert.match(api, /offline\.seen\(event\)/);
  assert.match(api, /navigator\.onLine === false\) return t\('eroare\.fara_semnal'\)/);
  assert.match(api, /status === 401[\s\S]*clearOfflineData\(\)/);
  const auth = read('web/src/app/core/auth.ts');
  assert.match(auth, /async logout\(\)[\s\S]*?await clearOfflineData\(\);[\s\S]*?\n  }/);
  assert.match(auth, /async login\([\s\S]*?await clearOfflineData\(\);/);
  assert.match(read('web/src/main.ts'), /registerServiceWorker\(\);/);
  const app = read('web/src/app/app.ts');
  assert.match(app, /offline\.active\(\)/);
  assert.match(app, /\['semnal', 'cont\.sub_semnal', 'semnal'\]/);
  const cont = read('web/src/app/pages/auth/cont.ts');
  assert.match(cont, /section\(\) === 'semnal'/);
  assert.match(cont, /warmAll\(ids/);
  // Ce pune „Pune toți porumbeii pe telefon” e exact ce cere fișa porumbelului (altfel copia n-ar fi găsită).
  const offline = read('web/src/app/core/offline.ts');
  const porumbel = read('web/src/app/pages/porumbel/porumbel.ts');
  const arbore = read('web/src/app/pages/porumbel/arbore.ts');
  for (const u of ['/pigeons/${id}`', '/pigeons/${id}/family`', '/pigeons/${id}/journal`']) {
    assert.ok(porumbel.includes(u), u);
    assert.ok(offline.includes('/api' + u), u);
  }
  assert.ok(arbore.includes('/pigeons/${id}/tree?generations=${gen}`') && /readonly gen = signal\(4\)/.test(arbore));
  assert.ok(offline.includes('/api/pigeons/${id}/tree?generations=4`') && offline.includes('/api/pigeons/${id}/coi`'));
});
