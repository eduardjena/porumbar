// Service worker: notificările pe telefon și folosirea fără semnal (doar citit).
//
// Fără semnal: aplicația (pagina și fișierele ei) și datele citite cu semnal (porumbeii, fișele, pedigree-urile) rămân
// pe telefon, ca să se vadă și în porumbar. Cu semnal totul vine ca înainte de pe server (întâi rețeaua); copia de pe
// telefon se folosește doar când rețeaua nu răspunde. Scrierile (POST, PATCH…) nu trec niciodată prin copie.
// Răspunsurile luate din copie au antetul X-Pigeonrama-Offline (ora la care au fost păstrate), după care aplicația
// arată banda „Fără semnal”. La ieșirea din cont aplicația șterge copia datelor (DATA).

const META = 'pr-meta'; // pagina (index.html), dicționarele și numele versiunii de acum
const DATA = 'pr-data'; // răspunsurile /api citite cu semnal (datele contului)
const ASSETS = 'pr-assets-'; // fișierele aplicației, câte o copie pe versiune (după numele main-*.js)
/** Cât așteptăm rețeaua înainte să arătăm copia (semnal slab în porumbar); rețeaua continuă și reîmprospătează copia. */
const WAIT_MS = 6000;
/** Date care nu se păstrează: consola vânzătorului, plăți, linkuri publice, căutări punctuale. */
const NO_COPY = /^\/api\/(admin|plata|polar|health|public|sheets|auth\/push|auth\/terms|pigeons\/lookup|ring-series\/next|import)(\/|\?|$)/;
/** Fișierele fixe fără amprentă: sigla, iconițele, stilul japonez, manifestul. */
const STATIC = /^\/(japoneza\.css|manifest\.webmanifest|[\w-]+\.(svg|png))$/;
const HASHED = /[-.][A-Za-z0-9_-]{8,}\.(js|css)$|-[A-Z0-9]{8}\.woff2?$/;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('message', (event) => {
  // Ieșirea din cont (sau alt cont): copia datelor pleacă de pe telefon.
  if (event.data?.type === 'clear-data') event.waitUntil(caches.delete(DATA));
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate' && !url.pathname.startsWith('/api/')) return event.respondWith(page(req));
  if (url.pathname.startsWith('/api/')) {
    if (NO_COPY.test(url.pathname)) return;
    return event.respondWith(fresh(req, DATA, url.pathname + url.search));
  }
  if (url.pathname.startsWith('/i18n/') || STATIC.test(url.pathname)) {
    return event.respondWith(fresh(req, META, url.pathname));
  }
  if (HASHED.test(url.pathname) || url.pathname.startsWith('/media/')) return event.respondWith(asset(req));
});

/** Întâi rețeaua (cel mult WAIT_MS dacă avem copie); un răspuns bun se păstrează; altfel copia, marcată. */
async function fresh(req, cacheName, key) {
  const cache = await caches.open(cacheName);
  const network = fetch(req).then(async (res) => {
    if (res.ok && res.status === 200) await cache.put(key, await stamped(res.clone()));
    // Sesiunea s-a închis (sau alt cont): datele vechi nu mai au ce căuta pe telefon.
    if (res.status === 401 && cacheName === DATA) await caches.delete(DATA);
    return res;
  });
  const copy = await cache.match(key, { ignoreVary: true });
  if (!copy) return network.catch(() => Response.error());
  const late = new Promise((done) => setTimeout(done, WAIT_MS, null));
  const first = await Promise.race([network.catch(() => null), late]);
  if (first) return first;
  network.catch(() => undefined); // continuă în fundal și reîmprospătează copia
  return offline(copy);
}

/** Pagina aplicației: întâi rețeaua; fără semnal, ultima pagină bună. Ține minte și versiunea (main-*.js). */
async function page(req) {
  const meta = await caches.open(META);
  const network = fetch(req).then(async (res) => {
    if (res.ok && (res.headers.get('content-type') || '').includes('text/html')) {
      const html = await res.clone().text();
      const build = /main-([A-Za-z0-9_-]{8,})\.js/.exec(html)?.[1];
      await meta.put('/__index', await stamped(new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
      if (build) await useBuild(build);
    }
    return res;
  });
  const copy = await meta.match('/__index');
  if (!copy) return network;
  const late = new Promise((done) => setTimeout(done, WAIT_MS, null));
  const first = await Promise.race([network.catch(() => null), late]);
  if (first) return first;
  network.catch(() => undefined);
  return copy;
}

/** Fișierele cu amprentă în nume nu se schimbă niciodată: din copie dacă există, altfel din rețea (și se păstrează). */
async function asset(req) {
  const hit = await caches.match(req, { ignoreVary: true, ignoreSearch: true });
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok && res.status === 200) {
    const build = (await (await caches.open(META)).match('/__build'))?.headers.get('X-Build') || 'x';
    (await caches.open(ASSETS + build)).put(req, res.clone()).catch(() => undefined);
  }
  return res;
}

/** O versiune nouă a aplicației: fișierele ei merg într-o copie nouă; rămân doar ea și cea de dinainte. */
async function useBuild(build) {
  const meta = await caches.open(META);
  const prev = (await meta.match('/__build'))?.headers.get('X-Build');
  if (prev === build) return;
  await meta.put('/__build', new Response('', { headers: { 'X-Build': build, 'X-Prev': prev || '' } }));
  const keep = new Set([ASSETS + build, ASSETS + (prev || '')]);
  for (const name of await caches.keys()) {
    if (name.startsWith(ASSETS) && !keep.has(name)) await caches.delete(name);
  }
}

/** Copia păstrată, cu ora la care a venit de pe server. */
async function stamped(res) {
  const headers = new Headers(res.headers);
  headers.set('X-Saved-At', new Date().toISOString());
  return new Response(await res.blob(), { status: res.status, statusText: res.statusText, headers });
}

/** Răspunsul din copie, marcat pentru aplicație (banda „Fără semnal”). */
function offline(copy) {
  const headers = new Headers(copy.headers);
  headers.set('X-Pigeonrama-Offline', copy.headers.get('X-Saved-At') || '');
  return new Response(copy.body, { status: copy.status, statusText: copy.statusText, headers });
}

self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = { title: 'Pigeonrama', body: event.data ? event.data.text() : '' };
  }
  event.waitUntil(
    self.registration.showNotification(data.title || 'Pigeonrama', {
      body: data.body || '',
      // PNG: telefoanele nu arată SVG în notificări. Semnul (badge) e doar forma albă, pentru bara de sus a telefonului.
      icon: '/icon-192.png',
      badge: '/badge-96.png',
      data: { url: data.url || '/porumbar' },
    }),
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = new URL(event.notification.data?.url || '/porumbar', self.location.origin).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windows) => {
      const open = windows.find((w) => new URL(w.url).origin === self.location.origin);
      if (open) {
        return open
          .focus()
          .then((w) => (w || open).navigate(url))
          .catch(() => self.clients.openWindow(url));
      }
      return self.clients.openWindow(url);
    }),
  );
});
