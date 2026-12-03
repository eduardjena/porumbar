import { HttpResponse } from '@angular/common/http';
import { Injectable, computed, signal } from '@angular/core';

/*
 * Fără semnal (doar citit). Service worker-ul (public/sw.js) păstrează pe telefon aplicația și datele citite cu semnal;
 * fără semnal le dă din copie, cu antetul X-Pigeonrama-Offline (ora la care au venit de pe server). Aici se ține minte
 * dacă ce se vede acum vine din copie, pentru banda „Fără semnal”. La ieșirea din cont copia datelor se șterge.
 */

/** Cache-ul cu datele contului (același nume ca în sw.js). */
const DATA_CACHE = 'pr-data';
/** Când s-au pus ultima oară toți porumbeii pe telefon (Cont → Fără semnal). */
export const WARM_KEY = 'porumbar.fara-semnal';

@Injectable({ providedIn: 'root' })
export class OfflineService {
  /** Browserul spune că nu are rețea deloc. */
  readonly online = signal(typeof navigator === 'undefined' || navigator.onLine !== false);
  /** Ce se vede acum vine din copia de pe telefon: ora copiei ('' = necunoscută), altfel null. */
  readonly savedAt = signal<string | null>(null);
  readonly active = computed(() => !this.online() || this.savedAt() !== null);

  constructor() {
    if (typeof window === 'undefined') return;
    window.addEventListener('online', () => this.online.set(true));
    window.addEventListener('offline', () => this.online.set(false));
  }

  /** Un răspuns de la /api: din copie (antetul pus de service worker) sau proaspăt de pe server. */
  seen(res: HttpResponse<unknown>) {
    const at = res.headers.get('X-Pigeonrama-Offline');
    this.savedAt.set(at === null ? null : at);
  }
}

/** Service worker-ul: pentru notificări și pentru folosirea fără semnal (doar pe https sau pe calculatorul local). */
export function registerServiceWorker() {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
  navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => undefined);
}

/** Ieșirea din cont (sau intrarea altui cont): datele contului nu mai rămân pe telefon. */
export async function clearOfflineData() {
  try {
    localStorage.removeItem(WARM_KEY);
  } catch {
    /* fără stocare locală */
  }
  try {
    navigator.serviceWorker?.controller?.postMessage({ type: 'clear-data' });
    if (typeof caches !== 'undefined') await caches.delete(DATA_CACHE);
  } catch {
    /* fără cache: nimic de șters */
  }
}

/** Service worker-ul controlează pagina (altfel nimic nu se păstrează); așteaptă puțin după prima înregistrare. */
export async function offlineReady(): Promise<boolean> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator) || typeof caches === 'undefined') return false;
  if (navigator.serviceWorker.controller) return true;
  registerServiceWorker();
  await Promise.race([
    new Promise<void>((done) => navigator.serviceWorker.addEventListener('controllerchange', () => done(), { once: true })),
    new Promise<void>((done) => setTimeout(done, 4000)),
  ]);
  return !!navigator.serviceWorker.controller;
}

/** Adresele citite de fișa unui porumbel (fila Fișa și fila Pedigree), exact cum le cere aplicația. */
export const pigeonUrls = (id: number) => [
  `/api/pigeons/${id}`,
  `/api/pigeons/${id}/family`,
  `/api/pigeons/${id}/journal`,
  `/api/pigeons/${id}/tree?generations=4`,
  `/api/pigeons/${id}/coi`,
];

/**
 * Pune pe telefon toți porumbeii proprii (fișa și pedigree-ul), câte 3 porumbei deodată; cererile trec prin service worker, care
 * le păstrează. progress(gata, total) după fiecare porumbel. Întoarce câți au intrat întregi.
 */
export async function warmAll(ids: number[], progress: (done: number, total: number) => void): Promise<number> {
  let next = 0;
  let done = 0;
  let ok = 0;
  const one = async (id: number) => {
    const results = await Promise.all(pigeonUrls(id).map((u) => fetch(u, { credentials: 'same-origin', headers: { Accept: 'application/json' } }).then((r) => r.ok, () => false)));
    if (results.every(Boolean)) ok++;
    progress(++done, ids.length);
  };
  const worker = async () => {
    while (next < ids.length) await one(ids[next++]);
  };
  await Promise.all([worker(), worker(), worker()]);
  return ok;
}
