import { Component, effect, inject, input, signal, untracked } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api, errorMessage } from '../../core/api';
import { ConfirmService } from '../../core/confirm';
import { TPipe, t } from '../../core/i18n';
import { PHOTO_KINDS, PhotoKind, PigeonPhoto, photoUrl, shrinkPhoto } from '../../core/photos';
import { Icon } from '../../shared/icon';

/*
 * Secțiunea „Poze” din fila Fișa: porumbelul, ochiul și aripa (toate fără obligație), fiecare cu un sfat scurt, și bifa
 * „Pozele apar pe pedigree”. Poza se micșorează în telefon (core/photos.ts) și pleacă fără metadate; atingerea pozei
 * o deschide mare. Fără prelucrare: ce urcă omul, aia apare.
 */
@Component({
  selector: 'app-poze-porumbel',
  imports: [FormsModule, Icon, TPipe],
  template: `
    <section class="card stack poze">
      <h3>{{ 'poze.titlu' | t }}</h3>
      <div class="slots">
        @for (k of kinds; track k) {
          @let p = photo(k);
          <div class="slot" [class]="'slot ' + k">
            <strong>{{ 'poze.' + k | t }}</strong>
            @if (p) {
              <a class="pic" [href]="url(p)" target="_blank" rel="noopener" [attr.aria-label]="'poze.mareste' | t: { care: ('poze.' + k | t) }">
                <img [src]="url(p)" [alt]="'poze.' + k | t" [width]="p.width" [height]="p.height" />
              </a>
            } @else {
              <div class="pic empty"><app-icon [name]="k === 'bird' ? 'porumbel' : 'poze'" [size]="34" /><span>{{ 'poze.fara' | t }}</span></div>
            }
            <p class="muted tip">{{ 'poze.sfat_' + k | t }}</p>
            <label class="btn" [class.primary]="!p" [class.disabled]="busy() !== null">
              <input type="file" accept="image/*" [disabled]="busy() !== null" (change)="pick(k, $event)" />
              <app-icon [name]="p ? 'rotire' : 'plus'" [size]="18" />{{ (busy() === k ? 'poze.se_pregateste' : p ? 'poze.schimba' : 'poze.pune') | t }}
            </label>
            @if (p) {
              <button type="button" class="link danger-link" [disabled]="busy() !== null" (click)="remove(k)">{{ 'poze.sterge' | t }}</button>
            }
          </div>
        }
      </div>
      @if (error()) { <div class="error" role="alert">{{ error() }}</div> }
      @if (photos().length) {
        <label class="check"><input type="checkbox" name="onPedigree" [ngModel]="onPedigree()" (ngModelChange)="setOnPedigree($event)" [disabled]="busy() !== null" />{{ 'poze.pe_pedigree' | t }}</label>
      }
    </section>
  `,
  styles: `
    .poze h3 { margin: 0; }
    .slots { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 16px; }
    .slot { display: flex; flex-direction: column; gap: 8px; align-items: stretch; min-width: 0; }
    .pic { display: grid; place-items: center; aspect-ratio: 4 / 3; border-radius: 12px; overflow: hidden; background: var(--surface-2, #eef0ea); border: 1px solid var(--border); }
    .pic img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .eye .pic { aspect-ratio: 1; border-radius: 50%; width: min(100%, 200px); justify-self: center; align-self: center; }
    .pic.empty { color: var(--muted); gap: 4px; align-content: center; font-weight: 600; }
    .tip { margin: 0; font-size: 0.95rem; }
    .btn { position: relative; display: inline-flex; justify-content: center; align-items: center; gap: 8px; cursor: pointer; }
    .btn.disabled { opacity: 0.6; cursor: default; }
    .btn:focus-within { outline: 3px solid var(--accent); outline-offset: 3px; }
    .btn input { position: absolute; inset: 0; opacity: 0; cursor: pointer; width: 100%; }
    .danger-link { color: var(--danger); align-self: center; min-height: 44px; }
  `,
})
export class PozePorumbel {
  private readonly api = inject(Api);
  private readonly confirm = inject(ConfirmService);
  readonly pigeonId = input.required<number>();
  protected readonly kinds = PHOTO_KINDS;
  readonly photos = signal<PigeonPhoto[]>([]);
  readonly onPedigree = signal(true);
  /** Felul de poză care se pune / șterge acum (un singur lucru odată). */
  readonly busy = signal<PhotoKind | 'pedigree' | null>(null);
  readonly error = signal('');

  constructor() {
    effect(() => {
      const id = this.pigeonId();
      untracked(() => this.load(id));
    });
  }

  protected photo(kind: PhotoKind) {
    return this.photos().find((p) => p.kind === kind) ?? null;
  }

  protected url(p: PigeonPhoto) {
    return photoUrl(this.pigeonId(), p);
  }

  private async load(id: number) {
    try {
      const r = await this.api.get<{ onPedigree: boolean; photos: PigeonPhoto[] }>(`/pigeons/${id}/photos`);
      if (id !== this.pigeonId()) return;
      this.photos.set(r.photos);
      this.onPedigree.set(r.onPedigree);
    } catch (e) {
      this.error.set(errorMessage(e));
    }
  }

  async pick(kind: PhotoKind, event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = ''; // aceeași poză aleasă din nou pornește din nou
    if (!file) return;
    this.error.set('');
    this.busy.set(kind);
    try {
      let shrunk: { data: string };
      try {
        shrunk = await shrinkPhoto(file);
      } catch {
        this.error.set(t('poze.nu_se_deschide'));
        return;
      }
      const r = await this.api.put<{ photo: PigeonPhoto }>(`/pigeons/${this.pigeonId()}/photos/${kind}`, { data: shrunk.data });
      this.photos.update((list) => [...list.filter((p) => p.kind !== kind), r.photo].sort((a, b) => PHOTO_KINDS.indexOf(a.kind) - PHOTO_KINDS.indexOf(b.kind)));
    } catch (e) {
      this.error.set(errorMessage(e));
    } finally {
      this.busy.set(null);
    }
  }

  async remove(kind: PhotoKind) {
    const ok = await this.confirm.ask({
      title: t('poze.sterge_titlu'),
      lines: [t(`poze.${kind}`), t('text.nu_se_poate_da_inapoi')],
      confirmLabel: t('poze.sterge'),
      danger: true,
    });
    if (!ok) return;
    this.error.set('');
    this.busy.set(kind);
    try {
      await this.api.delete(`/pigeons/${this.pigeonId()}/photos/${kind}`);
      this.photos.update((list) => list.filter((p) => p.kind !== kind));
    } catch (e) {
      this.error.set(errorMessage(e));
    } finally {
      this.busy.set(null);
    }
  }

  async setOnPedigree(value: boolean) {
    this.error.set('');
    this.busy.set('pedigree');
    const before = this.onPedigree();
    this.onPedigree.set(value);
    try {
      await this.api.put(`/pigeons/${this.pigeonId()}/photos-on-pedigree`, { onPedigree: value });
    } catch (e) {
      this.onPedigree.set(before);
      this.error.set(errorMessage(e));
    } finally {
      this.busy.set(null);
    }
  }
}
