import { afterNextRender, Component, computed, effect, ElementRef, inject, Injector, input, signal, untracked } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Api, errorMessage } from '../../core/api';
import { ConfirmService } from '../../core/confirm';
import { formatDate, t, TPipe, GluePipe } from '../../core/i18n';
import { IncomingService } from '../../core/incoming';
import { Icon } from '../../shared/icon';
import { PayButton } from '../../shared/pay-button';
import { AuthService } from '../../core/auth';
import { PlataService } from '../../core/plata';
import { Pigeon, PigeonSummary } from '../../core/models';
import { Vanzare } from '../porumbel/vanzare';

interface Incoming {
  id: number;
  ring: string | null;
  name: string | null;
  sellerName: string;
  includePrivate: boolean;
  createdAt: string;
}
interface Outgoing {
  id: number;
  pigeonId: number;
  ring: string | null;
  name: string | null;
  status: 'pending' | 'accepted' | 'cancelled';
  buyerEmail: string;
  includePrivate: boolean;
  createdAt: string;
  decidedAt: string | null;
}

/** Porumbeii primiți (de acceptat) și cei vânduți de tine (cei mai noi sus, pe pagini), cu „Vinde un porumbel”. */
@Component({
  selector: 'app-vanzari',
  imports: [RouterLink, FormsModule, Icon, PayButton, Vanzare, TPipe, GluePipe],
  template: `
    <h1>{{ 'vanzari.titlu' | t }}</h1>
    @if (error()) { <div class="error" role="alert"><app-icon name="alerta" />{{ error() }}</div> }
    @if (received(); as r) {
      <section class="card stack in" role="status">
        <strong><app-icon name="bifa" />{{ 'vanzari.e_in_porumbar' | t }}</strong>
        <div class="warning stack">
          <strong>{{ 'text.de_verificat' | t: { n: r.conflicts.length } }}</strong>
          @for (c of r.conflicts; track $index) { <span>{{ c.message }}</span> }
        </div>
        <div class="row"><a class="btn primary" [routerLink]="['/porumbei', r.pigeonId]"><app-icon name="fisa" />{{ 'actiune.deschide_fisa' | t }}</a></div>
      </section>
    }

    <!-- Submeniurile (Vin la tine / Vândute de tine) stau în banda de sus (app.ts), după ?sec=. -->
    @if (sec() !== 'vandute') {
    <h2>{{ 'vanzari.vin_la_tine' | t }}</h2>
    @for (tr of incoming(); track tr.id) {
      <section class="card stack in">
        <div><strong class="mono">{{ tr.ring ?? ('text.fara_inel' | t) }}</strong>@if (tr.name) {<ng-container>{{ ' „' | glue }}{{ tr.name }}{{ '”' | glue }} </ng-container>} · {{ 'vanzari.de_la' | t }}{{ ' ' | glue }}<strong>{{ tr.sellerName }}</strong></div>
        <p class="muted">{{ (tr.includePrivate ? 'vanzari.primesti_tot' : 'vanzari.primesti_pedigree') | t }}</p>
        <div class="row">
          <button type="button" class="primary" (click)="accept(tr)"><app-icon name="bifa" />{{ 'vanzari.primesc' | t }}</button>
          <button type="button" (click)="refuse(tr)">{{ 'vanzari.nu_primesc' | t }}</button>
        </div>
      </section>
    } @empty {
      <p class="muted">{{ 'vanzari.niciunul' | t }}</p>
    }
    } @else {
    <div class="sold-head">
      <h2>{{ 'vanzari.vandute' | t }}</h2>
      @if (!inTrial() && !selling()) {
        <button type="button" class="primary" (click)="openSell()"><app-icon name="vinde" />{{ 'vanzari.vinde_unul' | t }}</button>
      }
    </div>

    <!-- În probă vânzarea e oprită: spunem de ce și cum se pornește (în locul butonului). -->
    @if (inTrial()) {
      <section class="card stack trial" role="note">
        <strong><app-icon name="vinde" />{{ 'vanzari.proba_titlu' | t }}</strong>
        <p class="muted">{{ 'vanzari.proba_dupa' | t }}</p>
        @if (canPay()) { <div class="row"><app-pay-button [primary]="true" /></div> }
      </section>
    }

    <!-- „Vinde un porumbel”: alegi porumbelul (inel sau nume), apoi aceeași vânzare ca în fișa lui, fila QR. -->
    @if (selling()) {
      <section class="card stack sell" tabindex="-1">
        <div class="sell-head">
          <strong>{{ 'vanzari.alege_porumbel' | t }}</strong>
          <button type="button" class="close" (click)="closeSell()" [attr.aria-label]="'actiune.inchide' | t" [title]="'actiune.inchide' | t"><app-icon name="inchide" /></button>
        </div>
        @if (chosen(); as c) {
          <div class="row chosen">
            <span><strong class="mono">{{ c.ring?.display ?? ('text.fara_inel' | t) }}</strong>@if (c.name) {<ng-container>{{ ' „' | glue }}{{ c.name }}{{ '”' | glue }}</ng-container>}</span>
            <button type="button" class="link" (click)="chosen.set(null)">{{ 'vanzari.alt_porumbel' | t }}</button>
          </div>
          <app-vanzare [pigeon]="c" [inSales]="true" (changed)="reloadSold()" />
        } @else {
          <label class="search">
            <app-icon name="cautare" />
            <input type="search" [placeholder]="'vanzari.cauta' | t" [attr.aria-label]="'vanzari.cauta' | t" [(ngModel)]="q" (ngModelChange)="search()" />
          </label>
          <div class="pick-grid">
            @for (s of found(); track s.id) {
              <button type="button" class="pick" (click)="choose(s)">
                <span class="mono">{{ s.ring?.display ?? ('text.fara_inel_mare' | t) }}</span>
                @if (s.name) { <span class="nm">{{ '„' | glue }}{{ s.name }}{{ '”' | glue }}</span> }
              </button>
            } @empty {
              <p class="muted">{{ 'arbore.niciun_gasit' | t }}</p>
            }
          </div>
        }
      </section>
    }

    <!-- Vânduți: căutare (inel, nume, cumpărător), starea și ordinea; se văd de cum există o vânzare. -->
    @if (total() || filtered()) {
      <div class="sold-tools">
        <label class="search">
          <app-icon name="cautare" />
          <input type="search" [placeholder]="'vanzari.cauta_vandute' | t" [attr.aria-label]="'vanzari.cauta_vandute' | t" [ngModel]="soldQ()" (ngModelChange)="setSoldQ($event)" />
        </label>
        <label class="sel">{{ 'vanzari.stare' | t }}
          <select [ngModel]="soldStatus()" (ngModelChange)="setSold('status', $event)">
            <option value="">{{ 'vanzari.toate' | t }}</option>
            @for (s of statuses; track s) { <option [value]="s">{{ label(s) }}</option> }
          </select>
        </label>
        <label class="sel">{{ 'panou.ordoneaza' | t }}
          <select [ngModel]="soldSort()" (ngModelChange)="setSold('sort', $event)">
            @for (o of sorts; track o) { <option [value]="o">{{ 'vanzari.ord_' + o | t }}</option> }
          </select>
        </label>
      </div>
    }

    <!-- Vânzările unui singur porumbel (venit din fișa lui): cu „Toate vânzările” înapoi la listă. -->
    @if (porumbel()) {
      <div class="only row">
        <span>{{ 'vanzari.doar_porumbel' | t: { inel: outgoing()[0]?.ring ?? '' } }}</span>
        <a class="btn" [routerLink]="['/vanzari']" [queryParams]="{ sec: 'vandute' }">{{ 'vanzari.toate_vanzarile' | t }}</a>
      </div>
    }

    <!-- Fiecare vânzare e un rând care se desface pe loc: mesajul, „Anulează vânzarea” (în așteptare), „Deschide fișa”. -->
    @for (o of outgoing(); track o.id) {
      <div class="card sold" [class.open]="open() === o.id" [attr.data-sale]="o.id" tabindex="-1">
        <button type="button" class="out" [attr.aria-expanded]="open() === o.id" (click)="toggle(o.id)">
          <span class="who"><strong class="mono">{{ o.ring ?? ('text.fara_inel' | t) }}</strong>@if (o.name) {<ng-container>{{ ' „' | glue }}{{ o.name }}{{ '”' | glue }}</ng-container>}</span>
          <span class="muted buyer">{{ o.buyerEmail }}</span>
          <span class="st" [class]="'st ' + o.status">{{ label(o.status) }}</span>
          <span class="muted when">{{ date(o.decidedAt ?? o.createdAt) }}<app-icon name="jos" [size]="18" class="chev" /></span>
        </button>
        @if (open() === o.id) {
          <div class="detail stack">
            @switch (o.status) {
              @case ('pending') {
                <p>{{ 'vanzare.asteapta' | t }}{{ ' ' | glue }}<strong>{{ o.buyerEmail }}</strong>{{ ' ' | glue }}{{ 'vanzare.trimis_pe' | t: { data: date(o.createdAt) } }}{{ o.includePrivate ? ('vanzare.cu_notele' | t) : '' }}{{ '.' | glue }}</p>
              }
              @case ('accepted') { <p class="ok">{{ 'vanzare.vandut' | t: { email: o.buyerEmail, data: date(o.decidedAt ?? o.createdAt) } }}</p> }
              @default { <p>{{ 'vanzari.anulata' | t: { email: o.buyerEmail, data: date(o.decidedAt ?? o.createdAt) } }}</p> }
            }
            <div class="row">
              @if (o.status === 'pending') { <button type="button" class="danger" (click)="cancelSale(o)">{{ 'vanzare.anuleaza' | t }}</button> }
              @if (o.status === 'cancelled' && !inTrial()) { <button type="button" (click)="sellPigeon(o.pigeonId)"><app-icon name="vinde" />{{ 'vanzari.vinde_din_nou' | t }}</button> }
              <a class="btn" [routerLink]="['/porumbei', o.pigeonId]"><app-icon name="fisa" />{{ 'actiune.deschide_fisa' | t }}</a>
            </div>
          </div>
        }
      </div>
    } @empty {
      <p class="muted">{{ (filtered() ? 'vanzari.nimic_gasit' : inTrial() ? 'vanzari.nimic_proba' : 'vanzari.nimic') | t }}</p>
    }
    @if (pages() > 1) {
      <nav class="pager" [attr.aria-label]="'vanzari.pagini' | t">
        <button type="button" [disabled]="page() <= 1" (click)="goPage(page() - 1)"><app-icon name="inapoi" />{{ 'vanzari.mai_noi' | t }}</button>
        <span class="muted">{{ 'vanzari.pagina' | t: { pagina: page(), din: pages() } }}</span>
        <button type="button" [disabled]="page() >= pages()" (click)="goPage(page() + 1)">{{ 'vanzari.mai_vechi' | t }}<app-icon name="inainte" /></button>
      </nav>
    }
    }
  `,
  styles: `
    .in { margin-bottom: 12px; }
    .in p { margin: 0; }
    .sold-head { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between; margin: 8px 0 12px; }
    .sold-head h2 { margin: 0; }
    .trial, .sell { margin-bottom: 16px; }
    .trial p { margin: 0; }
    .trial strong { display: flex; align-items: center; gap: 8px; }
    .sell-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .sell-head .close { padding: 6px; min-height: 0; }
    .chosen { justify-content: space-between; }
    .search { display: flex; align-items: center; gap: 8px; border: 1px solid var(--line); border-radius: 12px; padding: 0 12px; background: var(--surface); }
    .search input { border: 0; flex: 1; background: transparent; }
    .pick-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 8px; max-height: 340px; overflow: auto; }
    .pick { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; text-align: left; }
    .pick .nm { color: var(--muted); font-weight: 600; }
    .sold-tools { display: flex; flex-wrap: wrap; gap: 8px 12px; align-items: flex-end; margin-bottom: 12px; }
    .sold-tools .search { flex: 1 1 100%; min-height: 48px; }
    .sel { display: flex; flex-direction: column; gap: 2px; font-size: 0.85rem; font-weight: 600; color: var(--muted); flex: 1 1 0; min-width: 0; }
    .sel select { min-height: 48px; width: 100%; }
    @media (min-width: 768px) { .sold-tools .search { flex: 1 1 18em; } .sel { flex: 0 1 13em; } }
    .sold:focus, .sell:focus { outline: none; }
    .flash { animation: flash 1.6s ease-out; }
    @keyframes flash { 0%, 40% { box-shadow: 0 0 0 3px var(--accent); } 100% { box-shadow: 0 0 0 3px transparent; } }
    @media (prefers-reduced-motion: reduce) { .flash { animation: none; } }
    .only { justify-content: space-between; margin: 0 0 12px; font-weight: 700; }
    .sold { padding: 0; margin-bottom: 8px; overflow: hidden; }
    .out { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) 9em 8em; gap: 6px 16px; align-items: center; width: 100%;
           min-height: 56px; padding: 14px 16px; border: 0; border-radius: 0; background: transparent; box-shadow: none; color: var(--text);
           font: inherit; font-weight: 500; text-align: left; cursor: pointer; }
    .out:hover { background: var(--accent-soft); }
    .out > span { min-width: 0; overflow-wrap: anywhere; }
    .when { display: inline-flex; align-items: center; justify-content: flex-end; gap: 6px; }
    .chev { flex: none; transition: transform 0.15s; }
    .open .chev { transform: rotate(180deg); }
    .detail { padding: 4px 16px 16px; border-top: 1px solid var(--border); padding-top: 12px; }
    .detail p { margin: 0; }
    .ok { color: var(--ok); font-weight: 700; }
    @media (max-width: 640px) { .out { grid-template-columns: minmax(0, 1fr) auto; gap: 2px 12px; } .out .st { grid-row: 1; grid-column: 2; } .out .buyer, .out .when { grid-column: 1 / -1; } .when { justify-content: space-between; } }
    .pager { display: flex; align-items: center; justify-content: center; gap: 12px; margin-top: 16px; flex-wrap: wrap; }
    .st { font-weight: 800; }
    .out .st { text-align: right; }
    .st.accepted { color: var(--ok); }
    .st.pending { color: var(--accent-strong); }
    .st.cancelled { color: var(--muted); }
  `,
})
export default class Vanzari {
  private readonly api = inject(Api);
  private readonly router = inject(Router);
  private readonly confirm = inject(ConfirmService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);
  /** Anunțul de sus („Cineva ți-a trimis un porumbel”) se ține la zi de aici. */
  private readonly waiting = inject(IncomingService);
  /** Submeniul din banda de sus: ?sec=vandute; altfel cei care vin la tine. */
  readonly sec = input<string>();
  /** ?porumbel=: doar vânzările acestui porumbel (din fișa lui), cu cea în așteptare deschisă. */
  readonly porumbel = input<string>();
  /** ?vinde=: „Vinde un porumbel” deschis direct cu acest porumbel (din fișa lui, fila QR). */
  readonly vinde = input<string>();
  /** Rândul desfăcut din Vânduți. */
  readonly open = signal<number | null>(null);
  readonly incoming = signal<Incoming[]>([]);
  readonly outgoing = signal<Outgoing[]>([]);
  readonly error = signal('');
  /** Primit, dar cu diferențe față de ce aveai deja (le arătăm înainte de a deschide fișa). */
  readonly received = signal<{ pigeonId: number; conflicts: { message: string }[] } | null>(null);
  private readonly auth = inject(AuthService);
  private readonly plata = inject(PlataService);
  /** În proba de 30 de zile vânzarea e oprită (merge cu abonamentul plătit). */
  protected readonly inTrial = computed(() => this.auth.account()?.subscription?.status === 'trial' && !this.auth.account()?.isAdmin);
  protected readonly canPay = computed(() => !!this.plata.state()?.canPay);
  /** Vândute: pagina curentă și câte sunt în total. */
  readonly page = signal(1);
  readonly total = signal(0);
  readonly pageSize = signal(20);
  protected readonly pages = computed(() => Math.max(1, Math.ceil(this.total() / this.pageSize())));
  /** „Vinde un porumbel”: panoul deschis, căutarea și porumbelul ales (fișa întreagă, pentru vânzare). */
  readonly selling = signal(false);
  readonly found = signal<PigeonSummary[]>([]);
  readonly chosen = signal<Pigeon | null>(null);
  q = '';
  private searchSeq = 0;
  /** Vânduți: căutarea, starea și ordinea listei (pe server, cu paginile). */
  readonly soldQ = signal('');
  readonly soldStatus = signal('');
  readonly soldSort = signal('noi');
  protected readonly statuses = ['accepted', 'pending', 'cancelled'] as const;
  protected readonly sorts = ['noi', 'vechi', 'inel', 'nume', 'cumparator'] as const;
  protected readonly filtered = computed(() => !!this.soldQ().trim() || !!this.soldStatus());
  private soldTimer: ReturnType<typeof setTimeout> | undefined;
  private loadSeq = 0;
  protected readonly date = (iso: string) => formatDate(iso);
  protected readonly label = (s: Outgoing['status']) => t(`vanzari.st_${s}`);

  constructor() {
    // Lista se reîncarcă și când adresa schimbă porumbelul (aceeași pagină, alt ?porumbel=).
    effect(() => {
      const one = this.porumbel();
      untracked(() => {
        this.open.set(null);
        this.page.set(1);
        this.load(!!one);
      });
    });
    effect(() => {
      const id = Number(this.vinde());
      if (id) untracked(() => this.sellPigeon(id));
    });
  }

  private async load(openOne = false) {
    const seq = ++this.loadSeq;
    const qs = new URLSearchParams({ page: String(this.page()), sort: this.soldSort() });
    if (Number(this.porumbel())) qs.set('pigeon', String(Number(this.porumbel())));
    if (this.soldQ().trim()) qs.set('q', this.soldQ().trim());
    if (this.soldStatus()) qs.set('status', this.soldStatus());
    try {
      const r = await this.api.get<{ incoming: Incoming[]; outgoing: Outgoing[]; outgoingTotal: number; page: number; pageSize: number }>(`/transfers?${qs}`);
      if (seq !== this.loadSeq) return; // între timp s-a cerut altă căutare
      this.incoming.set(r.incoming);
      this.waiting.set(r.incoming.length);
      this.outgoing.set(r.outgoing);
      // Venit din fișa porumbelului: vânzarea în așteptare (sau cea mai nouă) e deja desfăcută.
      if (openOne) {
        const id = (r.outgoing.find((o) => o.status === 'pending') ?? r.outgoing[0])?.id ?? null;
        this.open.set(id);
        if (id) this.focusBox(`[data-sale="${id}"]`);
      }
      this.total.set(r.outgoingTotal);
      this.pageSize.set(r.pageSize);
      // O pagină care nu mai există (de ex. după anulări): ultima.
      if (!r.outgoing.length && this.page() > 1 && r.outgoingTotal) {
        this.page.set(Math.ceil(r.outgoingTotal / r.pageSize));
        await this.load();
      }
    } catch (e) {
      this.error.set(errorMessage(e));
    }
  }

  /** Căutarea din Vânduți: după o scurtă pauză, de la prima pagină. */
  setSoldQ(v: string) {
    this.soldQ.set(v);
    clearTimeout(this.soldTimer);
    this.soldTimer = setTimeout(() => this.reloadSold(), 300);
  }

  setSold(what: 'status' | 'sort', v: string) {
    (what === 'status' ? this.soldStatus : this.soldSort).set(v);
    this.reloadSold();
  }

  async goPage(n: number) {
    this.page.set(Math.min(Math.max(1, n), this.pages()));
    await this.load();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /** După o vânzare trimisă sau anulată din panou: lista de la început (cea nouă e sus). */
  async reloadSold() {
    this.page.set(1);
    await this.load();
  }

  toggle(id: number) {
    this.open.set(this.open() === id ? null : id);
  }

  /** „Vinde un porumbel” deschis cu porumbelul dat (din fișa lui sau „Vinde din nou”). */
  async sellPigeon(id: number) {
    this.selling.set(true);
    this.q = '';
    await this.choose({ id } as PigeonSummary);
    this.focusBox('.sell');
  }

  /**
   * Caseta deschisă (vânzarea venită din fișă sau „Vinde porumbelul”): adusă în mijlocul ecranului, cu focus și o clipire
   * scurtă, ca omul să vadă imediat unde e.
   */
  private focusBox(selector: string) {
    afterNextRender(
      () => {
        const el = this.host.nativeElement.querySelector<HTMLElement>(selector);
        if (!el) return;
        // Între banda de sus (lipită) și meniul de jos de pe telefon: centrată dacă încape, altfel cu marginea de sus la vedere.
        const top = (document.querySelector('header.top')?.getBoundingClientRect().bottom ?? 0) + 12;
        const nav = document.querySelector('.bottom-nav')?.getBoundingClientRect();
        const bottom = (nav && nav.height ? nav.top : window.innerHeight) - 12;
        const r = el.getBoundingClientRect();
        const at = r.height < bottom - top ? top + (bottom - top - r.height) / 2 : top;
        window.scrollTo({ top: window.scrollY + r.top - at, behavior: 'smooth' });
        el.focus({ preventScroll: true });
        el.classList.remove('flash');
        void el.offsetWidth; // repornește clipirea
        el.classList.add('flash');
      },
      { injector: this.injector },
    );
  }

  async cancelSale(o: Outgoing) {
    const ok = await this.confirm.ask({ title: t('vanzare.anuleaza_titlu'), lines: [t('vanzare.anuleaza_rand', { email: o.buyerEmail })], confirmLabel: t('vanzare.anuleaza_da'), danger: true });
    if (!ok) return;
    try {
      await this.api.post(`/transfers/${o.id}/cancel`);
      await this.load();
    } catch (e) {
      this.error.set(errorMessage(e));
    }
  }

  openSell() {
    this.selling.set(true);
    this.chosen.set(null);
    this.q = '';
    this.search();
  }

  closeSell() {
    this.selling.set(false);
    this.chosen.set(null);
  }

  /** Porumbeii tăi (nu strămoșii, nu cei vânduți deja), după inel sau nume. */
  async search() {
    const seq = ++this.searchSeq;
    const q = this.q.trim();
    try {
      const r = await this.api.get<{ pigeons: PigeonSummary[] }>(`/pigeons?kind=own${q ? `&q=${encodeURIComponent(q)}` : ''}`);
      if (seq === this.searchSeq) this.found.set(r.pigeons.filter((p) => p.status !== 'vandut').slice(0, 30));
    } catch (e) {
      this.error.set(errorMessage(e));
    }
  }

  async choose(s: PigeonSummary) {
    try {
      this.chosen.set((await this.api.get<{ pigeon: Pigeon }>(`/pigeons/${s.id}`)).pigeon);
    } catch (e) {
      this.error.set(errorMessage(e));
    }
  }

  async accept(tr: Incoming) {
    const ok = await this.confirm.ask({
      title: t('vanzari.primesti_titlu', { inel: tr.ring ?? '' }),
      lines: [t('vanzari.primesti_text', { vanzator: tr.sellerName })],
      confirmLabel: t('vanzari.da_primesc'),
    });
    if (!ok) return;
    try {
      const r = await this.api.post<{ pigeonId: number; conflicts: { message: string }[] }>(`/transfers/${tr.id}/accept`);
      await this.waiting.refresh(true);
      if (r.conflicts?.length) {
        this.received.set(r);
        await this.load();
      } else {
        this.router.navigate(['/porumbei', r.pigeonId]);
      }
    } catch (e) {
      this.error.set(errorMessage(e));
    }
  }

  async refuse(tr: Incoming) {
    const ok = await this.confirm.ask({ title: t('vanzari.refuzi_titlu'), lines: [t('vanzari.refuzi_text', { vanzator: tr.sellerName })], confirmLabel: t('vanzari.da_refuz'), danger: true });
    if (!ok) return;
    try {
      await this.api.post(`/transfers/${tr.id}/cancel`);
      await this.load();
    } catch (e) {
      this.error.set(errorMessage(e));
    }
  }
}
