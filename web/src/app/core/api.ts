import { HttpClient, HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, firstValueFrom, tap, throwError } from 'rxjs';
import { AuthService } from './auth';
import { currentLang, t } from './i18n';
import { OfflineService, clearOfflineData } from './offline';

/** Mesajul de eroare trimis de server (`{ error }`) sau unul pe înțelesul omului. */
export function errorMessage(err: unknown): string {
  if (err instanceof HttpErrorResponse) {
    const msg = (err.error as { error?: string } | null)?.error;
    if (msg) return msg;
    // Fără semnal: se vede doar ce e deja pe telefon și nu se poate salva nimic.
    if (err.status === 0 && typeof navigator !== 'undefined' && navigator.onLine === false) return t('eroare.fara_semnal');
    return err.status === 0 ? t('eroare.fara_server') : t('eroare.cod', { cod: err.status });
  }
  return err instanceof Error ? err.message : t('eroare.oarecare');
}

@Injectable({ providedIn: 'root' })
export class Api {
  private readonly http = inject(HttpClient);

  get<T>(path: string): Promise<T> {
    return firstValueFrom(this.http.get<T>(`/api${path}`));
  }

  // Corpul e mereu JSON: serverul refuză cererile care modifică date fără application/json.
  post<T>(path: string, body: object = {}): Promise<T> {
    return firstValueFrom(this.http.post<T>(`/api${path}`, body));
  }

  patch<T>(path: string, body: object): Promise<T> {
    return firstValueFrom(this.http.patch<T>(`/api${path}`, body));
  }

  put<T>(path: string, body: object): Promise<T> {
    return firstValueFrom(this.http.put<T>(`/api${path}`, body));
  }

  delete<T>(path: string, body: object = {}): Promise<T> {
    return firstValueFrom(this.http.delete<T>(`/api${path}`, { body }));
  }

}

/** La sesiune expirată, omul ajunge la pagina de intrare. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const auth = inject(AuthService);
  const offline = inject(OfflineService);
  // Limba ecranului (serverul o folosește doar pentru limbile publice; cu cont contează limba contului).
  if (req.url.startsWith('/api/')) req = req.clone({ setHeaders: { 'Accept-Language': currentLang() } });
  return next(req).pipe(
    // Răspunsul vine din copia de pe telefon (fără semnal) sau de pe server: pentru banda „Fără semnal”.
    tap((event) => {
      if (event instanceof HttpResponse && req.url.startsWith('/api/')) offline.seen(event);
    }),
    catchError((err: unknown) => {
      const authCall = req.url.startsWith('/api/auth/');
      if (err instanceof HttpErrorResponse && err.status === 401 && !authCall) {
        // Sesiunea a expirat (sau parola s-a schimbat pe alt dispozitiv): fără cont în memorie, altfel pagina de
        // intrare ne-ar trimite înapoi în porumbar și omul ar rămâne blocat pe eroare.
        auth.account.set(null);
        void clearOfflineData();
        router.navigateByUrl('/intra');
      }
      return throwError(() => err);
    }),
  );
};
