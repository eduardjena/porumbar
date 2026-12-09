import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../core/api';
import { formatDate, GluePipe, TPipe } from '../core/i18n';
import { Icon } from './icon';

interface DraftRow {
  id: number;
  ring: string | null;
  name: string | null;
  filled: number;
  createdAt: string;
}

/**
 * Pedigree-urile citite din poze și încă nesalvate („Nefinalizat”), sus în Panou și în Listă: fiecare se deschide cu
 * căsuțele cum s-au citit, ca omul să verifice inelele și să apese „Adaugă pedigree-ul”. Fără ciorne nu apare nimic.
 */
@Component({
  selector: 'app-ciorne-nefinalizate',
  imports: [RouterLink, Icon, TPipe, GluePipe],
  template: `
    @if (drafts().length) {
      <section class="warning ciorne" role="status">
        <app-icon name="alerta" />
        <div class="body">
          <strong>{{ 'ciorne.titlu' | t: { count: drafts().length } }}</strong>
          <p>{{ 'ciorne.text' | t }}</p>
          <ul>
            @for (c of drafts(); track c.id) {
              <li>
                <a [routerLink]="['/porumbei/pedigree/poza']" [queryParams]="{ ciorna: c.id }">
                  <span class="badge">{{ 'ciorne.nefinalizat' | t }}</span>
                  <span class="what">
                    <span class="mono ring">{{ c.ring || ('ciorne.fara_inel' | t) }}</span>
                    @if (c.name) { {{ ' „' | glue }}{{ c.name }}{{ '”' | glue }} }
                    <span class="when">{{ 'ciorne.citit_pe' | t: { data: day(c.createdAt) } }}</span>
                  </span>
                  <span class="go">{{ 'ciorne.verifica' | t }}<app-icon name="inainte" /></span>
                </a>
              </li>
            }
          </ul>
        </div>
      </section>
    }
  `,
  styles: `
    .ciorne { margin: 0 0 16px; }
    .body { flex: 1; min-width: 0; }
    .body p { margin: 4px 0 10px; font-weight: 500; }
    ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
    a { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; padding: 10px 12px; border-radius: 12px; background: var(--surface);
        border: 1px solid var(--border); color: var(--text); text-decoration: none; min-height: 48px; }
    .badge { flex: none; padding: 2px 10px; border-radius: 999px; background: var(--warn); color: #fff; font-size: 0.78rem; font-weight: 800; }
    .what { flex: 1 1 12em; min-width: 0; font-weight: 600; overflow-wrap: anywhere; }
    .ring { font-weight: 800; }
    .when { display: block; color: var(--muted); font-size: 0.85rem; font-weight: 500; }
    .go { flex: none; display: inline-flex; align-items: center; gap: 4px; color: var(--accent-strong); font-weight: 800; margin-left: auto; }
  `,
})
export class CiorneNefinalizate {
  private readonly api = inject(Api);
  readonly drafts = signal<DraftRow[]>([]);
  protected readonly day = (d: string) => formatDate(d);

  constructor() {
    this.api
      .get<{ drafts: DraftRow[] }>('/pedigrees/drafts')
      .then((r) => this.drafts.set(r.drafts))
      .catch(() => undefined); // fără rețea: doar nu arătăm caseta
  }
}
