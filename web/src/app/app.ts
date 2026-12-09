import { Component, ElementRef, HostListener, afterRenderEffect, computed, effect, inject, signal, untracked, viewChild } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { IncomingService } from './core/incoming';
import { AuthService } from './core/auth';
import { Api } from './core/api';
import { Icon, IconName } from './shared/icon';
import { ConfirmDialog } from './core/confirm';
import { PlataService } from './core/plata';
import { PayButton } from './shared/pay-button';
import { TPipe, currentLang, formatDay, formatDateTime, t, GluePipe } from './core/i18n';
import { OfflineService } from './core/offline';

interface NavItem {
  path: string;
  /** Cheia din dicționar. */
  label: string;
  icon: IconName;
  exact?: boolean;
  /** Alte pagini din aceeași parte a aplicației: butonul rămâne aprins și pe ele. */
  also?: RegExp;
}

/** Un submeniu din bandă: unde duce și dacă e aprins. */
interface BandItem {
  label: string;
  icon: IconName;
  link: string[];
  query?: Record<string, string | undefined>;
  on: boolean;
  /** Numărul din colț (de ex. porumbeii care vin la tine). */
  badge?: number;
}

const TREE_VIEWS: { id: string; label: string; icon: IconName }[] = [
  { id: 'carduri', label: 'arbore.vedere_carduri', icon: 'panou' },
  { id: 'evantai', label: 'arbore.vedere_evantai', icon: 'rotire' },
  { id: 'sange', label: 'arbore.vedere_sange', icon: 'ramificare' },
];
const PIGEON_TABS: { id: string; label: string; icon: IconName }[] = [
  { id: 'fisa', label: 'porumbel.fila_fisa', icon: 'porumbel' },
  { id: 'rezultate', label: 'porumbel.fila_rezultate', icon: 'cupa' },
  { id: 'introdu', label: 'porumbel.fila_introdu', icon: 'plus' },
  { id: 'rude', label: 'porumbel.fila_rude', icon: 'rude' },
  { id: 'arbore', label: 'porumbel.fila_arbore', icon: 'fisa' },
  { id: 'jurnal', label: 'porumbel.fila_jurnal', icon: 'jurnal' },
  { id: 'qr', label: 'porumbel.fila_qr', icon: 'qr' },
];

const NAV: NavItem[] = [
  // Panoul: Grilă / Listă / Rezultate, fișa unui porumbel și ce se deschide din panou (rezultate concurs, scanare, tratamente).
  { path: '/panou', label: 'meniu.panou', icon: 'panou', also: /^\/(porumbar|concursuri|scaneaza|tratamente|porumbei\/(\d+|pedigree|excel))(\/|\?|$)/ },
  { path: '/arbore', label: 'meniu.arbore', icon: 'copac' },
  { path: '/perechi', label: 'meniu.perechi', icon: 'ou' },
  { path: '/porumbei/nou', label: 'meniu.adauga', icon: 'plus', exact: true },
  // Vânzări: porumbeii trimiși de alți crescători (cu numărul lor deasupra) și cei vânduți de om.
  { path: '/vanzari', label: 'meniu.vanzari', icon: 'vinde' },
  { path: '/cont', label: 'meniu.cont', icon: 'cont' },
];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, Icon, ConfirmDialog, TPipe, GluePipe, PayButton],
  template: `
    @if (auth.account()) {
      <header class="top">
        <!-- Conținutul antetului are aceeași lățime ca pagina: meniul se aliniază cu marginea din dreapta a conținutului. -->
        <div class="top-inner">
        <a routerLink="/panou" class="brand" [attr.aria-label]="'meniu.brand' | t">
          <img class="brand-mark" src="/icon.svg" alt="" width="40" height="40" />
          Pigeonrama
        </a>
        <nav #topNav class="top-nav" [attr.aria-label]="'meniu.meniu' | t">
          @for (n of nav(); track n.path) {
            <a [routerLink]="n.path" [class.on]="isOn(n)" [attr.aria-current]="isOn(n) ? 'page' : null" [attr.aria-label]="ariaOf(n)">
              <span class="ico"><app-icon [name]="n.icon" [size]="22" />@if (badgeOf(n); as b) { <span class="badge" aria-hidden="true">{{ b }}</span> }</span>{{ n.label | t }}
            </a>
          }
        </nav>
        </div>
        <!-- Banda de submeniuri (macheta A): ce are partea în care ești; stă lipită sus, cu meniul mare. -->
        @if (band(); as b) {
          <nav class="band" [attr.aria-label]="'meniu.submeniu' | t">
            <div class="band-inner">
              <!-- Rândul pornește sub butonul din meniul mare de care ține (alignBand). -->
              <div #bandRow class="band-row">
              @for (i of b.items; track i.label) {
                <a class="pill" [routerLink]="i.link" [queryParams]="i.query ?? null" [class.on]="i.on" [attr.aria-current]="i.on ? 'page' : null">
                  <app-icon [name]="i.icon" [size]="18" />{{ i.label | t }}@if (i.badge) { <span class="count">{{ i.badge > 9 ? '9+' : i.badge }}</span> }
                </a>
              }
              </div>
            </div>
          </nav>
        }
      </header>
    }
    <app-confirm-dialog />
    <main [class.with-bottom]="auth.account()">
      <!-- Fără semnal: ce se vede vine din copia de pe telefon (doar citit). -->
      @if (auth.account() && offline.active()) {
        <div class="no-print sub-banner offline" role="status"><app-icon name="semnal" [size]="22" /><span>{{ offlineText() }}</span></div>
      }
      @if (banner(); as b) {
        <div class="no-print" [class]="'sub-banner stack ' + b.kind + (b.big ? ' big' : '') + (bandOpen() ? ' open' : '')" role="status">
          <!-- Proba (mai mult de 5 zile): pe telefon un rând scurt, iar „Detalii” deschide textul întreg pe loc. -->
          @if (b.short) {
            <span class="short">{{ b.short }}{{ ' ' | glue }}<button type="button" class="link more" [attr.aria-expanded]="bandOpen()" (click)="bandOpen.set(!bandOpen())">{{ (bandOpen() ? 'banda.mai_putin' : 'banda.detalii') | t }}</button></span>
          }
          <span class="full">{{ b.text }}</span>
          <!-- Roșu (principal) doar când contează: proba se termină în 5 zile, s-a terminat sau abonamentul expiră. -->
          @if (b.action === 'pay') { <app-pay-button [primary]="b.kind !== 'trial'" /> }
          @if (b.action === 'resend') {
            @if (resend() === 'sent') { <span>{{ 'banda.trimis' | t }}</span> }
            <button type="button" [disabled]="resend() === 'busy'" (click)="resendConfirmation()">{{ 'banda.trimite_din_nou' | t }}</button>
          }
        </div>
      }
      <router-outlet />
      <!-- Semnătura: pe calculator mic în colțul din dreapta jos, pe telefon la capătul paginii. -->
      <a class="made-by no-print" href="https://www.soopra.com" target="_blank" rel="noopener">Soopra</a>
    </main>
    @if (auth.account()) {
      <!-- Pe telefon, meniul stă jos, la îndemâna degetului mare. -->
      <nav class="bottom-nav" [attr.aria-label]="'meniu.meniu' | t">
        @for (n of nav(); track n.path) {
          <a [routerLink]="n.path" [class.on]="isOn(n)" [attr.aria-current]="isOn(n) ? 'page' : null" [class.add]="n.icon === 'plus'" [attr.aria-label]="ariaOf(n)">
            <span class="ico"><app-icon [name]="n.icon" [size]="n.icon === 'plus' ? 30 : 28" />@if (badgeOf(n); as b) { <span class="badge" aria-hidden="true">{{ b }}</span> }</span>
            <span class="lbl" [attr.data-l]="n.label | t">{{ n.label | t }}</span>
          </a>
        }
      </nav>
    }
  `,
  styles: `
    .sub-banner { margin-bottom: 14px; font-weight: 600; flex-direction: column; align-items: stretch; gap: 10px; }
    .sub-banner.trial { background: var(--surface-2); color: var(--muted); border-radius: var(--radius-sm); padding: 10px 16px; font-weight: 500; }
    .sub-banner.big { padding: 18px; font-size: 1.15rem; }
    .sub-banner.offline { flex-direction: row; align-items: center; gap: 10px; background: #263343; color: #fff; border-radius: var(--radius-sm); padding: 10px 16px; }
    .sub-banner.offline app-icon { flex: none; }
    .sub-banner button { min-height: 48px; align-self: flex-start; }
    .sub-banner .short { display: none; }
    .sub-banner .more { min-height: 44px; padding: 0 2px; font-weight: 700; }
    /* Numărul de porumbei trimiși de alți crescători, ca o notificare deasupra iconiței Vânzări. */
    .top-nav .ico, .bottom-nav .ico { position: relative; }
    .top-nav .ico { display: inline-grid; }
    /* Sus, în meniul de pe calculator: bulina mai mică, deasupra iconiței, fără să intre peste text. */
    .top-nav .badge { top: -9px; right: -5px; min-width: 18px; height: 18px; padding: 0 4px; font-size: 0.7rem; }
    .badge {
      position: absolute; top: -7px; right: -9px; min-width: 20px; height: 20px; padding: 0 5px; border-radius: 999px;
      display: grid; place-items: center; background: #c62828; color: #fff; font-size: 0.75rem; font-weight: 800; line-height: 1;
      box-shadow: 0 0 0 2px var(--surface);
    }
    /* Rândul meniului mare pe fundal închis; banda de submeniuri, dedesubt, rămâne deschisă. */
    .top {
      background: #e8ebe5; border-bottom: 1px solid var(--border);
      position: sticky; top: 0; z-index: 10; backdrop-filter: saturate(1.4) blur(10px);
    }
    /* Rândul de sus are înălțime fixă; butoanele meniului îl umplu de sus până jos (celule, nu pastile). */
    .top-inner {
      max-width: 1120px; margin: 0 auto; padding: 0 24px; min-height: 68px;
      display: flex; align-items: stretch; justify-content: flex-start; gap: 16px;
    }
    /* Banda de submeniuri: celule ca în meniul mare (evidențierea pe toată celula); pe telefon se derulează cu degetul. */
    .band { background: var(--surface); }
    .band-inner {
      max-width: 1120px; margin: 0 auto; padding: 0 24px; display: flex; overflow-x: auto; scrollbar-width: none;
    }
    .band-inner::-webkit-scrollbar { display: none; }
    .band-row { display: flex; gap: 0; width: max-content; }
    /* Când nu încap de sub meniul părinte până la margine: celule mai înguste, cu literă mai mică. */
    .band-row.compact .pill { padding: 0 10px; gap: 4px; font-size: 0.82rem; }
    .band-row.compact .pill.on { font-size: 0.94rem; }
    .pill {
      flex: none; display: inline-flex; align-items: center; gap: 6px; min-height: 48px; padding: 0 14px; border-radius: 0; white-space: nowrap;
      background: none; border: 0; color: var(--muted); font-weight: 500; font-size: 0.9rem; text-decoration: none; box-shadow: none;
    }
    .pill:hover { background: none; color: var(--text); }
    /* Submeniul ales: doar litera (îngroșată, mai mare, neagră), ca la meniul mare. */
    .pill.on { color: var(--text); font-weight: 800; font-size: 1.02rem; }
    .pill .count { min-width: 22px; height: 22px; padding: 0 6px; border-radius: 999px; display: inline-grid; place-items: center; background: #c62828; color: #fff; font-size: 0.75rem; font-weight: 800; }
    /* Numele de lângă siglă: PIGEONRAMA cu majuscule și mai subțire, ca în siglă. */
    .brand { font-weight: 600; font-size: 1.15rem; color: var(--text); text-decoration: none; display: flex; align-items: center; gap: 10px; min-height: 48px; padding: 10px 0; letter-spacing: 0.06em; text-transform: uppercase; }
    .brand-mark { width: 40px; height: 40px; display: block; }
    /* Meniul mare la mijlocul spațiului dintre siglă și marginea din dreapta („Ieși” stă în Cont → Ieșire și ștergere). */
    .top-nav { display: flex; gap: 0; align-items: stretch; flex: 1 1 auto; justify-content: center; margin-left: 8px; }
    /* Fără celule și fără linii: butonul ales se vede doar prin literă (îngroșată, mai mare, neagră); restul, gri. */
    .top-nav a {
      padding: 0 16px; border-radius: 0; color: var(--muted); text-decoration: none; min-height: 48px; box-shadow: none;
      display: inline-flex; align-items: center; gap: 8px; font-weight: 500; font-size: 1rem; background: none; border: 0;
    }
    .top-nav a:hover { background: none; color: var(--text); }
    .top-nav a.on { color: var(--text); font-weight: 800; font-size: 1.12rem; }
    /* Calculatoare mai înguste / tablete: meniul de sus mai strâns (iconița deasupra textului), ca să încapă tot. */
    @media (min-width: 768px) and (max-width: 1060px) {
      .top-nav a { flex-direction: column; justify-content: center; gap: 2px; padding: 0 10px; font-size: 0.8rem; }
      .top-nav a.on { font-size: 0.92rem; }
    }
    @media (min-width: 768px) and (max-width: 900px) {
      .brand { font-size: 0; gap: 0; }
    }
    main { max-width: 1120px; margin: 0 auto; padding: 20px 24px 40px; }
    .bottom-nav { display: none; }
    .made-by {
      position: fixed; right: 12px; bottom: 8px; z-index: 5; padding: 2px 8px; border-radius: 999px;
      font-size: 0.75rem; font-weight: 600; color: var(--muted); text-decoration: none; background: rgb(255 253 249 / 85%);
    }
    .made-by:hover { color: var(--accent-strong); text-decoration: underline; }
    @media (max-width: 767px) {
      /* Banda de probă: un rând scurt; textul întreg și butonul de plată doar după „Detalii”. */
      .sub-banner.trial .short { display: flex; flex-wrap: wrap; align-items: center; gap: 0 4px; font-size: 0.85rem; }
      .sub-banner.trial:not(.open) .full, .sub-banner.trial:not(.open) app-pay-button { display: none; }
      .sub-banner.trial { gap: 6px; padding: 4px 12px 4px 16px; }
      .made-by { position: static; display: block; width: fit-content; margin: 28px 0 0 auto; background: none; }
      .top-inner { padding: 8px 16px; }
      .band-inner { padding: 0 16px; }
      .pill { font-size: 0.85rem; padding: 0 12px; }
      .pill.on { font-size: 0.98rem; }
      .top-nav { display: none; }
      main { padding: 16px 16px 24px; }
      main.with-bottom { padding-bottom: calc(108px + env(safe-area-inset-bottom)); }
      /* Coloanele după lungimea cuvântului (în maghiară și engleză unele sunt lungi), ca etichetele să nu se atingă. */
      .bottom-nav {
        display: grid; grid-auto-flow: column; grid-auto-columns: auto; position: fixed; bottom: 0; left: 0; right: 0; z-index: 10;
        background: rgb(255 253 249 / 97%); border-top: 1px solid var(--border); backdrop-filter: saturate(1.4) blur(10px);
        padding: 0 0 env(safe-area-inset-bottom);
      }
      .bottom-nav a {
        display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
        min-height: 72px; padding: 4px 2px; min-width: 0; color: var(--muted); text-decoration: none; font-size: 0.8rem; font-weight: 500;
      }
      /* Pe ecran îngust, „Family tree” trece pe două rânduri. Sub cuvânt stă ascuns același cuvânt îngroșat și mai mare,
         ca fiecare coloană să aibă de la început lățimea lui de „ales”: meniul nu se mișcă de la o pagină la alta. */
      .bottom-nav .lbl { display: flex; flex-direction: column; align-items: center; text-align: center; line-height: 1.1; word-break: keep-all; }
      .bottom-nav .lbl::after { content: attr(data-l); font-weight: 800; font-size: 0.9rem; height: 0; visibility: hidden; overflow: hidden; }
      .bottom-nav .badge { top: -4px; right: 2px; min-width: 22px; height: 22px; font-size: 0.8rem; }
      .bottom-nav .ico { width: 52px; height: 40px; display: grid; place-items: center; }
      /* Și jos: doar litera (îngroșată, mai mare, neagră). */
      .bottom-nav a.on { color: var(--text); font-weight: 800; font-size: 0.9rem; }
      .bottom-nav a.add .ico { width: 52px; height: 40px; background: var(--accent); color: #fff; border-radius: 14px; }
      .bottom-nav a.add.on .ico { background: var(--accent-strong); }
    }
    /* Telefon mic: literă puțin mai mică și iconițe mai înguste, ca șase cuvinte să încapă cu loc între ele. */
    @media (max-width: 400px) {
      .bottom-nav a { font-size: 0.75rem; }
      .bottom-nav a.on, .bottom-nav .lbl::after { font-size: 0.82rem; }
      .bottom-nav .ico, .bottom-nav a.add .ico { width: 44px; }
    }
  `,
})
export class App {
  protected readonly auth = inject(AuthService);
  protected readonly offline = inject(OfflineService);
  /** Banda „Fără semnal”: de când e copia de pe telefon, dacă se știe. */
  protected readonly offlineText = computed(() => {
    currentLang();
    const at = this.offline.savedAt();
    return at ? t('fara_semnal.banda', { cand: formatDateTime(at, { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) }) : t('fara_semnal.banda_fara_data');
  });
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  protected readonly incoming = inject(IncomingService);
  /** Numărul de deasupra iconiței Vânzări: porumbeii trimiși de alți crescători, care așteaptă să fie primiți. */
  protected badgeOf(n: NavItem): string | null {
    if (n.path !== '/vanzari') return null;
    const c = this.incoming.count();
    return c > 0 ? (c > 9 ? '9+' : String(c)) : null;
  }
  protected ariaOf(n: NavItem): string | null {
    const c = n.path === '/vanzari' ? this.incoming.count() : 0;
    return c > 0 ? t('meniu.de_primit', { eticheta: t(n.label), count: c }) : null;
  }

  /** Adresa curentă, ca butonul din meniu să știe când e aprins. */
  private readonly url = signal(this.router.url);
  /** Câte pagini s-au deschis în aplicație (pentru „Înapoi”: fără istoric, duce la Panou). */

  /** Submeniurile părții în care ești (Panou, fișa unui porumbel, Arbore); altundeva banda nu apare. */
  protected readonly band = computed<{ items: BandItem[] } | null>(() => {
    const tree = this.router.parseUrl(this.url());
    const path = this.url().split(/[?#]/)[0];
    const q = tree.queryParams as Record<string, string | undefined>;
    const panou: [string, string, IconName, boolean][] = [
      ['/panou', 'panou.sub_porumbei', 'panou', path === '/panou'],
      ['/porumbar', 'vedere.lista', 'lista', path === '/porumbar'],
      ['/concursuri', 'panou.rezultate_concurs', 'cupa', path.startsWith('/concursuri')],
      // Excelul și scanarea codului QR sunt două din cele patru căi de la „Importă pedigree” (fără puncte separate în submeniu).
      ['/porumbei/pedigree', 'panou.importa_pedigree', 'fisa', path.startsWith('/porumbei/pedigree') || path === '/porumbei/excel' || path === '/scaneaza'],
      ['/tratamente', 'meniu.tratamente', 'tratament', path === '/tratamente' || path.startsWith('/tratamente/')],
    ];
    if (panou.some(([, , , on]) => on)) return { items: panou.map(([link, label, icon, on]) => ({ link: [link], label, icon, on })) };
    const pigeon = /^\/porumbei\/(\d+)$/.exec(path);
    if (pigeon) {
      const id = pigeon[1];
      const fila = PIGEON_TABS.some((x) => x.id === q['fila']) ? q['fila'] : 'fisa';
      // De unde a venit omul (din=, radacina=…) rămâne în adresă, ca firimiturile să-l ducă înapoi acolo.
      const keep = { din: q['din'], radacina: q['radacina'], tot: q['tot'], vedere: q['vedere'] };
      return {
        items: [
          ...PIGEON_TABS.map((x) => ({ link: ['/porumbei', id], query: { ...keep, fila: x.id === 'fisa' ? undefined : x.id }, label: x.label, icon: x.icon, on: fila === x.id })),
          { link: ['/arbore'], query: { porumbel: id }, label: 'porumbel.vezi_in_arbore', icon: 'copac' as IconName, on: false },
        ],
      };
    }
    // Perechi, Vânzări și Cont: fiecare parte a paginii e un submeniu (?sec=).
    const sec = q['sec'];
    if (path === '/perechi' || /^\/perechi\/\d+$/.test(path)) {
      const list = path === '/perechi';
      const current = !list ? null : sec === 'noua' || sec === 'inele' ? sec : 'sezon';
      const keep = { sezon: q['sezon'] };
      return {
        items: [
          { link: ['/perechi'], query: { ...keep, sec: undefined }, label: 'perechi.sub_sezon', icon: 'ou' as IconName, on: current === 'sezon' },
          { link: ['/perechi'], query: { ...keep, sec: 'noua' }, label: 'perechi.pereche_noua', icon: 'plus' as IconName, on: current === 'noua' },
          { link: ['/perechi'], query: { sec: 'inele' }, label: 'perechi.inelele_mele', icon: 'lista' as IconName, on: current === 'inele' },
        ],
      };
    }
    if (path === '/vanzari') {
      const sold = sec === 'vandute';
      return {
        items: [
          { link: ['/vanzari'], query: { sec: undefined }, label: 'vanzari.sub_vin', icon: 'porumbel' as IconName, on: !sold, badge: this.incoming.count() },
          { link: ['/vanzari'], query: { sec: 'vandute' }, label: 'vanzari.vandute', icon: 'vinde' as IconName, on: sold },
        ],
      };
    }
    if (path === '/cont') {
      const admin = !!this.auth.account()?.isAdmin;
      const all: [string, string, IconName][] = [
        ...(admin ? [] : [['abonament', 'cont.abonament', 'bifa'] as [string, string, IconName]]),
        // Datele de pe fișă le schimbă doar vânzătorul: crescătorul le vede sus, la „Ce apare pe fișă”.
        ...(admin ? [['fisa', 'cont.date_fisa', 'fisa'] as [string, string, IconName]] : []),
        ['apare', 'cont.sub_apare', 'editeaza'],
        ['cod', 'cont.sub_cod', 'cupa'],
        ['limba', 'cont.limba', 'lista'],
        ['amintiri', 'cont.sub_amintiri', 'clopot'],
        ['semnal', 'cont.sub_semnal', 'semnal'],
        ['iesire', 'cont.sub_iesire', 'iesire'],
      ];
      const current = all.some(([k]) => k === sec) ? sec : all[0][0];
      return { items: all.map(([k, label, icon], i) => ({ link: ['/cont'], query: { sec: i === 0 ? undefined : k }, label, icon, on: current === k })) };
    }
    if (path === '/arbore') {
      const fallback = this.auth.account()?.treeView;
      const current = TREE_VIEWS.some((v) => v.id === q['vedere']) ? q['vedere'] : TREE_VIEWS.some((v) => v.id === fallback) ? fallback : 'carduri';
      return {
        items: TREE_VIEWS.map((v) => ({ link: ['/arbore'], query: { porumbel: q['porumbel'], tot: q['tot'], vedere: v.id }, label: v.label, icon: v.icon, on: current === v.id })),
      };
    }
    return null;
  });

  private readonly topNav = viewChild<ElementRef<HTMLElement>>('topNav');
  private readonly bandRow = viewChild<ElementRef<HTMLElement>>('bandRow');

  /**
   * Banda pornește sub butonul din meniul mare de care ține și merge spre dreapta. Dacă nu încape până la margine,
   * butoanele se fac mai mici; dacă tot nu încape, rândul se trage spre stânga cât trebuie. Pe telefon (meniul mare e
   * jos) pornește de la margine și se derulează cu degetul.
   */
  private alignBand() {
    const row = this.bandRow()?.nativeElement;
    if (!row) return;
    const box = row.parentElement as HTMLElement;
    const nav = this.topNav()?.nativeElement;
    const parent = nav && getComputedStyle(nav).display !== 'none' ? nav.querySelector<HTMLElement>('a.on') : null;
    row.style.marginLeft = '0px';
    row.classList.remove('compact');
    if (!parent) return;
    const cs = getComputedStyle(box);
    const contentLeft = box.getBoundingClientRect().left + parseFloat(cs.paddingLeft);
    const room = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    let start = Math.max(0, Math.round(parent.getBoundingClientRect().left - contentLeft));
    if (row.offsetWidth > room - start) {
      row.classList.add('compact');
      if (row.offsetWidth > room - start) start = Math.max(0, room - row.offsetWidth);
    }
    row.style.marginLeft = `${start}px`;
  }

  @HostListener('window:resize')
  protected onResize() {
    this.alignBand();
  }

  protected isOn(n: NavItem): boolean {
    const url = this.url();
    const path = url.split(/[?#]/)[0];
    const own = n.exact ? path === n.path : path === n.path || path.startsWith(`${n.path}/`);
    return own || !!n.also?.test(url);
  }

  constructor() {
    // După fiecare desenare în care s-a schimbat banda (alt meniu, altă pagină), ea se așază sub meniul părinte; și ori de
    // câte ori meniul mare sau banda își schimbă mărimea (literele se încarcă mai târziu, fereastra se lărgește).
    const sizes = typeof ResizeObserver === 'function' ? new ResizeObserver(() => this.alignBand()) : null;
    afterRenderEffect((onCleanup) => {
      this.band();
      this.url();
      const nav = this.topNav()?.nativeElement;
      const row = this.bandRow()?.nativeElement;
      this.alignBand();
      if (!sizes) return;
      if (nav) sizes.observe(nav);
      if (row?.parentElement) sizes.observe(row.parentElement);
      onCleanup(() => sizes.disconnect());
    });
    document.fonts?.ready.then(() => this.alignBand()).catch(() => undefined);
    // Plata online (butonul „Plătește”): se întreabă serverul la intrare și când se schimbă starea contului.
    effect(() => {
      const a = this.auth.account();
      const key = a && !a.isAdmin ? `${a.id}:${a.subscription?.status}:${a.subscription?.end}` : '';
      untracked(() => (key ? void this.plata.load() : this.plata.state.set(null)));
    });
    this.router.events.subscribe((e) => {
      if (!(e instanceof NavigationEnd)) return;
      this.url.set(e.urlAfterRedirects);
      const a = this.auth.account();
      if (a && !a.isAdmin) this.incoming.refresh();
    });
    // La intrarea în cont se verifică imediat; la ieșire numărul dispare.
    effect(() => {
      const a = this.auth.account();
      if (a && !a.isAdmin) this.incoming.refresh(true);
      else this.incoming.reset();
    });
    // Titlul paginii (din app.routes) se reface când se schimbă limba, fără să mai navigheze omul.
    effect(() => {
      currentLang();
      untracked(() => {
        let r = this.router.routerState.snapshot.root;
        while (r.firstChild) r = r.firstChild;
        const title = r.routeConfig?.title;
        if (typeof title === 'function') this.title.setTitle((title as () => string)());
      });
    });
  }
  /** Adminul (vânzătorul) are în plus consola. */
  /** Vânzătorul (adminul) vede doar consola și contul lui; porumbarul nu-l interesează. */
  protected readonly nav = computed<NavItem[]>(() =>
    this.auth.account()?.isAdmin ? [{ path: '/vanzator', label: 'meniu.vanzator', icon: 'vinde' }, NAV[NAV.length - 1]] : NAV,
  );
  /** Banda de sus pentru crescători: „doar citire” sau abonamentul care expiră curând. */
  /** „Trimite din nou” din banda de confirmare: 'sent' = a plecat linkul, 'busy' = se trimite. */
  protected readonly resend = signal<'' | 'busy' | 'sent'>('');
  /** Pe telefon: textul întreg al benzii de probă, deschis cu „Detalii”. */
  protected readonly bandOpen = signal(false);
  private readonly api = inject(Api);
  private readonly plata = inject(PlataService);

  /** Banda de sus pentru crescători: confirmarea emailului, proba, „doar citire” sau abonamentul care expiră curând. */
  protected readonly banner = computed((): { kind: string; big: boolean; text: string; short?: string; action: 'pay' | 'resend' | null } | null => {
    const a = this.auth.account();
    const s = a?.subscription;
    if (!a || a.isAdmin || !s) return null;
    // Pe pagina de confirmare a emailului banda ar repeta ce scrie pagina.
    if (this.url().startsWith('/confirma/') || this.url().startsWith('/cont-nou')) return null;
    // Cu plata online pornită: butonul „Plătește 1 an” în bandă, fără fraza despre vânzător. Altfel fraza de activare
    // (începe cu un spațiu; aceleași chei ca la erorile „doar citire” de pe server).
    const pay = !!this.plata.state()?.canPay;
    const action = pay ? ('pay' as const) : null;
    const activare = pay ? '' : a.sellerContact ? t('eroare.activare_contact', { contact: a.sellerContact }) : t('eroare.activare_vanzator');
    switch (s.status) {
      case 'unconfirmed':
        return null; // nu mai poate fi intrat în cont până confirmă emailul
      case 'trial': {
        const days = s.trialDaysLeft ?? 0;
        const data = formatDay(s.trialEnd ?? null);
        // Ultimele 5 zile: textul întreg peste tot (contează); până atunci, pe telefon, doar rândul scurt.
        const short = days > 5 ? t('banda.proba_scurt', { data }) : undefined;
        return { kind: days <= 5 ? 'notice' : 'trial', big: false, text: t('banda.proba', { count: days, data }), short, action };
      }
      case 'trial-ended':
        return { kind: 'warning', big: true, text: t('banda.proba_gata', { activare }), action };
      case 'expired':
        return { kind: 'warning', big: true, text: t('banda.expirat', { data: formatDay(s.end), activare }), action };
      case 'expiring':
        return { kind: 'notice', big: false, text: t('banda.expira', { data: formatDay(s.end), count: s.daysLeft, activare }), action };
      default:
        return null;
    }
  });

  protected async resendConfirmation() {
    this.resend.set('busy');
    try {
      await this.api.post('/auth/confirm/resend');
      this.resend.set('sent');
    } catch {
      this.resend.set('');
    }
  }

}
