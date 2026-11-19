import { Component, computed, inject, input, signal, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Api, errorMessage } from '../../core/api';
import { CatalogService, ringText, sexLabel } from '../../core/catalog';
import { TPipe, t } from '../../core/i18n';
import { Family, JournalEntry, Pigeon, lockedNow } from '../../core/models';
import { AuthService } from '../../core/auth';
import { PigeonChip } from '../../shared/pigeon-chip';
import { ParentsEditor } from '../../shared/parents-editor';
import { Arbore } from './arbore';
import { Partajare } from './partajare';
import { Rezultate } from './rezultate';
import { Breadcrumbs, Crumb } from '../../shared/breadcrumbs';
import { ConfirmService } from '../../core/confirm';
import { Icon, IconName } from '../../shared/icon';

type Tab = 'fisa' | 'rezultate' | 'rude' | 'arbore' | 'jurnal' | 'qr';
const TABS: { id: Tab; label: string; icon: IconName }[] = [
  { id: 'fisa', label: 'porumbel.fila_fisa', icon: 'porumbel' },
  { id: 'rezultate', label: 'porumbel.fila_rezultate', icon: 'cupa' },
  { id: 'rude', label: 'porumbel.fila_rude', icon: 'rude' },
  { id: 'arbore', label: 'porumbel.fila_arbore', icon: 'fisa' },
  { id: 'jurnal', label: 'porumbel.fila_jurnal', icon: 'jurnal' },
  { id: 'qr', label: 'porumbel.fila_qr', icon: 'qr' },
];

@Component({
  selector: 'app-porumbel',
  imports: [FormsModule, RouterLink, PigeonChip, ParentsEditor, Arbore, Icon, Breadcrumbs, Partajare, Rezultate, TPipe],
  template: `
    @if (error()) { <div class="error" role="alert">{{ error() }}</div> }
    @if (p(); as p) {
      <app-breadcrumbs [items]="[origin(), { label: ring(p) }]" />
      <div class="title">
        <div>
          <h1><span class="mono">{{ ring(p) }}</span>@if (p.name) { <span class="name"> „{{ p.name }}”</span> }</h1>
          <p class="row sub">
            <span [class]="'sex-' + (p.sex ?? '')">{{ sexLabel(p.sex) }}</span>
            @if (p.status) { <span class="badge">{{ catalog.label('statuses', p.status) }}</span> }
            @if (p.kind === 'external') { <span class="badge">{{ 'porumbel.nu_e_al_meu_mic' | t }}</span> }
          </p>
        </div>
        <div class="row">
          <a class="btn" [routerLink]="['/arbore']" [queryParams]="{ porumbel: p.id }"><app-icon name="copac" />{{ 'porumbel.vezi_in_arbore' | t }}</a>
          <a class="btn" [routerLink]="['/porumbei', p.id, 'editeaza']"><app-icon name="editeaza" />{{ 'actiune.editeaza' | t }}</a>
        </div>
      </div>

      <nav class="tabs" role="tablist">
        @for (tb of tabs; track tb.id) {
          <button type="button" role="tab" [attr.aria-selected]="tab() === tb.id" [class.on]="tab() === tb.id" (click)="tab.set(tb.id)">
            <app-icon [name]="tb.icon" [size]="26" /><span>{{ tb.label | t }}</span>
          </button>
        }
      </nav>

      @switch (tab()) {
        @case ('fisa') {
          <section class="card stack">
            <dl class="facts">
              <dt>{{ 'porumbel.rasa' | t }}</dt><dd>{{ catalog.label('breeds', p.breed) }}</dd>
              @if (p.lines.length) { <dt>{{ 'porumbel.linii' | t }}</dt><dd>{{ p.lines.join(', ') }}</dd> }
              <dt>{{ 'porumbel.culoare' | t }}</dt>
              <dd>{{ catalog.label('colors', p.color) || '—' }}@if (p.colorPa) {, {{ 'porumbel.pene_albe' | t }}}@if (p.colorText) { <span class="muted">({{ p.colorText }})</span>}</dd>
              @if (p.eyeColor) { <dt>{{ 'porumbel.ochi' | t }}</dt><dd>{{ catalog.label('eyeColors', p.eyeColor) }}</dd> }
              @if (p.hatchedOn) { <dt>{{ 'porumbel.eclozat' | t }}</dt><dd>{{ p.hatchedOn }}</dd> }
              @if (p.breederText) { <dt>{{ 'porumbel.crescator' | t }}</dt><dd>{{ p.breederText }}</dd> }
              @if (p.ring && p.ring.raw !== p.ring.display) { <dt>{{ 'porumbel.inel_scris' | t }}</dt><dd class="mono">{{ p.ring.raw }}</dd> }
            </dl>
            @if (p.pedigreeText) { <h3>{{ 'porumbel.pe_pedigree' | t }}</h3><p class="pre">{{ p.pedigreeText }}</p> }
            @if (hasEvaluation()) {
              <h3>{{ 'porumbel.evaluare' | t }}</h3>
              <dl class="facts">
                @for (c of catalog.catalog()?.evalCriteria ?? []; track c.code) {
                  @if (p.evaluation.scores?.[c.code]; as s) { <dt>{{ c.label }}</dt><dd>{{ '★'.repeat(s) }}{{ '☆'.repeat(5 - s) }} <span class="muted">{{ s }}/5</span></dd> }
                }
              </dl>
              @if (p.evaluation.calitati) { <p><strong>{{ 'porumbel.calitati' | t }}:</strong> {{ p.evaluation.calitati }}</p> }
              @if (p.evaluation.deDorit) { <p><strong>{{ 'porumbel.de_dorit' | t }}:</strong> {{ p.evaluation.deDorit }}</p> }
              @if (p.evaluation.defecte) { <p><strong>{{ 'porumbel.defecte' | t }}:</strong> {{ p.evaluation.defecte }}</p> }
            }
          </section>
          <h2>{{ 'porumbel.parintii' | t }}</h2>
          @if (locked()) {
            <section class="card stack">
              <p class="notice" role="note">{{ 'blocat.banner_' + p.pedigreeLock | t }}</p>
              <h3>{{ 'porumbel.tatal' | t }}</h3><app-pigeon-chip [pigeon]="family()?.father ?? null" />
              <h3>{{ 'porumbel.mama' | t }}</h3><app-pigeon-chip [pigeon]="family()?.mother ?? null" />
            </section>
          } @else {
          <app-parents-editor [pigeonId]="p.id" [initialFather]="family()?.father ?? null" [initialMother]="family()?.mother ?? null"
                              (saved)="parentsSaved($event)" />
          }

          <!-- Ștergerea: doar acest porumbel, cu confirmare; departe de restul butoanelor, ca să nu fie apăsată din greșeală. -->
          <section class="card stack delete-zone">
            <h3>{{ 'porumbel.stergerea' | t }}</h3>
            <p class="muted">{{ 'porumbel.stergerea_text' | t }}</p>
            @if (deleteError()) { <div class="error" role="alert">{{ deleteError() }}</div> }
            <div><button type="button" class="danger" (click)="removePigeon(p)">{{ 'porumbel.sterge_buton' | t: { inel: p.ring?.display ?? '' } }}</button></div>
          </section>
        }
        @case ('rude') {
          @if (family(); as f) {
            <section class="card stack">
              <h3>{{ 'porumbel.tatal' | t }}</h3><app-pigeon-chip [pigeon]="f.father" />
              <h3>{{ 'porumbel.mama' | t }}</h3><app-pigeon-chip [pigeon]="f.mother" />
              <h3>{{ 'porumbel.frati' | t: { numar: f.fullSiblings.length } }}</h3>
              @for (x of f.fullSiblings; track x.id) { <app-pigeon-chip [pigeon]="x" /> } @empty { <p class="muted">{{ 'porumbel.niciunul' | t }}</p> }
              <h3>{{ 'porumbel.frati_vitregi' | t: { numar: f.halfSiblings.length } }}</h3>
              @for (x of f.halfSiblings; track x.id) { <app-pigeon-chip [pigeon]="x" /> } @empty { <p class="muted">{{ 'porumbel.niciunul' | t }}</p> }
              <h3>{{ 'porumbel.pui' | t: { numar: f.offspring.length } }}</h3>
              @for (x of f.offspring; track x.id) { <app-pigeon-chip [pigeon]="x" /> } @empty { <p class="muted">{{ 'porumbel.niciunul' | t }}</p> }
            </section>
          }
        }
        @case ('arbore') {
          <app-arbore [pigeonId]="p.id" [version]="version()" (changed)="ancestorAdded()" />
        }
        @case ('rezultate') {
          <app-rezultate [pigeonId]="p.id" />
        }
        @case ('qr') {
          <app-partajare [pigeon]="p" />
        }
        @case ('jurnal') {
          <form class="card stack" (ngSubmit)="addEntry()">
            <div class="row">
              <label class="field grow">{{ 'camp.data' | t }} <input type="date" name="jdate" [(ngModel)]="jDate" required /></label>
              <label class="field grow">{{ 'porumbel.jurnal_tip' | t }}
                <select name="jtype" [(ngModel)]="jType">
                  @for (jt of catalog.catalog()?.journalTypes ?? []; track jt.code) { <option [value]="jt.code">{{ jt.label }}</option> }
                </select>
              </label>
            </div>
            <label class="field">{{ 'camp.nota' | t }} <textarea name="jtext" [(ngModel)]="jText" required></textarea></label>
            @if (jError()) { <div class="error" role="alert">{{ jError() }}</div> }
            <button class="primary" type="submit" [disabled]="!jText.trim()">{{ 'porumbel.adauga_in_jurnal' | t }}</button>
          </form>
          <ul class="entries">
            @for (e of journal(); track e.id) {
              <li class="card">
                <div class="row between"><strong>{{ e.date }} · {{ catalog.label('journalTypes', e.type) }}</strong>
                  <button type="button" class="link" (click)="removeEntry(e)">{{ 'actiune.sterge' | t }}</button></div>
                <p class="pre">{{ e.text }}</p>
              </li>
            } @empty { <p class="muted">{{ 'porumbel.nicio_nota' | t }}</p> }
          </ul>
        }
      }
    }
  `,
  styles: `
    .delete-zone { margin-top: 28px; border-color: #e7b4ae; }
    .delete-zone h3 { margin: 0; }
    .delete-zone p { margin: 0; }
    .title { display: flex; justify-content: space-between; gap: 12px; align-items: flex-start; flex-wrap: wrap; }
    .title h1 { margin-bottom: 4px; }
    .name { font-weight: 400; }
    .sub { margin: 0 0 12px; }
    .tabs { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; margin: 12px 0 18px; padding: 6px; background: var(--surface-2); border-radius: 20px; }
    .tabs button {
      border: 0; border-radius: 14px; background: none; color: var(--muted); flex-direction: column; gap: 2px;
      min-height: 64px; padding: 6px 4px; font-size: 0.85rem;
    }
    /* Pe telefon, cele 6 file pe două rânduri, ca etichetele să rămână întregi și mari. */
    @media (max-width: 600px) { .tabs { grid-template-columns: repeat(3, 1fr); } }
    .tabs button.on { background: var(--surface); color: var(--accent-strong); box-shadow: var(--shadow); }
    .facts { display: grid; grid-template-columns: max-content 1fr; gap: 6px 16px; margin: 0; }
    .facts dt { font-weight: 600; color: var(--muted); }
    .facts dd { margin: 0; }
    .pre { white-space: pre-wrap; }
    .grow { flex: 1 1 160px; }
    .between { justify-content: space-between; }
    .entries { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 8px; }
  `,
})
export default class Porumbel {
  private readonly api = inject(Api);
  private readonly router = inject(Router);
  private readonly confirm = inject(ConfirmService);
  protected readonly catalog = inject(CatalogService);
  private readonly auth = inject(AuthService);
  readonly id = input.required<string>();
  /** De unde a venit omul (?din=arbore|lista; arbore3d = linkuri vechi), ca firimiturile să-l întoarcă acolo. */
  readonly din = input<string>();
  readonly radacina = input<string>();
  readonly tot = input<string>();
  readonly vedere = input<string>();
  /** Fila deschisă la intrare (?fila=qr, de ex. din Vânzări). */
  readonly fila = input<string>();
  protected readonly origin = computed<Crumb>(() => {
    const q = { porumbel: this.radacina() || undefined, tot: this.tot() || undefined, vedere: this.vedere() || undefined };
    switch (this.din()) {
      case 'arbore': return { label: t('meniu.arbore'), link: ['/arbore'], query: q };
      case 'arbore3d': return { label: t('meniu.arbore'), link: ['/arbore'], query: { ...q, vedere: undefined } };
      case 'lista': return { label: t('porumbel.firimitura_lista'), link: ['/porumbar'] };
      default: return { label: t('meniu.panou'), link: ['/panou'] };
    }
  });
  protected readonly tabs = TABS;
  protected readonly sexLabel = sexLabel;
  protected readonly ring = ringText;

  readonly tab = signal<Tab>('fisa');
  /** Pedigree importat (din poză, cu QR / link, cumpărat): părinții rămân ca pe fișa originală. */
  protected readonly locked = computed(() => lockedNow(this.p(), this.auth.account()));
  readonly p = signal<Pigeon | null>(null);
  readonly family = signal<Family | null>(null);
  readonly journal = signal<JournalEntry[]>([]);
  readonly version = signal(0);
  readonly error = signal('');
  readonly jError = signal('');
  jDate = new Date().toISOString().slice(0, 10);
  jType = 'nota';
  jText = '';
  protected readonly hasEvaluation = computed(() => {
    const e = this.p()?.evaluation;
    return !!e && (Object.keys(e.scores ?? {}).length > 0 || !!e.calitati || !!e.deDorit || !!e.defecte);
  });

  constructor() {
    effect(() => {
      const id = this.id();
      const fila = this.fila();
      this.tab.set(TABS.some((t) => t.id === fila) ? (fila as Tab) : 'fisa');
      this.load(id);
    });
  }

  private async load(id: string) {
    try {
      const [p, f, j] = await Promise.all([
        this.api.get<{ pigeon: Pigeon }>(`/pigeons/${id}`),
        this.api.get<Family>(`/pigeons/${id}/family`),
        this.api.get<{ entries: JournalEntry[] }>(`/pigeons/${id}/journal`),
      ]);
      this.p.set(p.pigeon);
      this.family.set(f);
      this.journal.set(j.entries);
      this.error.set('');
    } catch (e) {
      this.error.set(errorMessage(e));
    }
  }

  async parentsSaved(p: Pigeon) {
    this.p.set(p);
    this.family.set(await this.api.get<Family>(`/pigeons/${p.id}/family`));
    this.version.update((v) => v + 1);
  }

  /** Un strămoș adăugat din fila Pedigree: fișa (părinții) și arborele se reîncarcă. */
  async ancestorAdded() {
    await this.load(this.id());
    this.version.update((v) => v + 1);
  }

  async addEntry() {
    this.jError.set('');
    try {
      await this.api.post(`/pigeons/${this.id()}/journal`, { date: this.jDate, type: this.jType, text: this.jText });
      this.jText = '';
      this.journal.set((await this.api.get<{ entries: JournalEntry[] }>(`/pigeons/${this.id()}/journal`)).entries);
    } catch (e) {
      this.jError.set(errorMessage(e));
    }
  }

  readonly deleteError = signal('');

  /** Șterge porumbelul deschis (unul singur), după o confirmare care spune exact ce se pierde. */
  async removePigeon(p: Pigeon) {
    this.deleteError.set('');
    const who = [p.ring?.display ?? t('text.fara_inel'), p.name ? `„${p.name}”` : ''].filter(Boolean).join(' ');
    const ok = await this.confirm.ask({
      title: t('porumbel.sterge_titlu', { cine: who }),
      lines: [t('porumbel.sterge_rand1'), t('porumbel.sterge_rand2'), t('text.nu_se_poate_da_inapoi')],
      confirmLabel: t('porumbel.sterge_da'),
      danger: true,
    });
    if (!ok) return;
    try {
      await this.api.delete(`/pigeons/${p.id}`);
      this.router.navigate(['/panou']);
    } catch (e) {
      this.deleteError.set(errorMessage(e));
    }
  }

  async removeEntry(e: JournalEntry) {
    const ok = await this.confirm.ask({
      title: t('porumbel.sterge_nota_titlu'),
      lines: [`${e.date} · ${this.catalog.label('journalTypes', e.type)}: ${e.text.slice(0, 80)}`, t('text.nu_se_poate_da_inapoi')],
      confirmLabel: t('actiune.da_sterge'),
      danger: true,
    });
    if (!ok) return;
    await this.api.delete(`/journal/${e.id}`);
    this.journal.update((list) => list.filter((x) => x.id !== e.id));
  }

}
