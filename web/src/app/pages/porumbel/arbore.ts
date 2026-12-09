import { Component, computed, inject, input, output, signal, effect, viewChild, ElementRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Api, errorMessage } from '../../core/api';
import { CatalogService, percent, ringText, sexShort } from '../../core/catalog';
import { CoiResult, Pigeon, PigeonSummary, TreeNode, lockedNow } from '../../core/models';
import { AuthService } from '../../core/auth';
import { Icon } from '../../shared/icon';
import { ShareButton } from '../../shared/share-button';
import { PigeonPicker } from '../../shared/pigeon-picker';
import { TPipe, GluePipe, formatDate, t } from '../../core/i18n';
import { ConfirmService } from '../../core/confirm';
import { roleName } from '../retea/arbore-data';

// Culori deschise pentru strămoșii care se repetă (textul negru rămâne lizibil pe toate).
const REPEAT_COLORS = ['#ffe08a', '#b9e4ff', '#ffc9de', '#c8f0c2', '#e2d3ff', '#ffd6b0'];
// Aceleași nuanțe, închise, pentru chenare (contrast cel puțin 3:1 pe alb și pe fundalul paginii; pastelul ar avea ~1,3:1).
const REPEAT_BORDERS = ['#9a6f00', '#2b5a86', '#8c357f', '#567a28', '#6d4bb3', '#d92132'];

interface Cell {
  key: string;
  depth: number;
  /** Rândurile din grilă: „început / span n”. */
  row: string;
  node: TreeNode | null;
  side: 'father' | 'mother' | null;
  /** Puiul acestui strămoș (la căsuța goală: puiul căruia îi lipsește părintele), cu celălalt părinte al lui. */
  child: TreeNode | null;
  /** Cine e strămoșul din căsuță sau cel care lipsește („Tatăl tatălui”, „Străbunic · linia mamei”…). */
  role: string;
}

/** Strămoșul de adăugat din fereastra „Adaugi: …”. */
interface Adding {
  child: TreeNode;
  side: 'father' | 'mother';
  role: string;
  childRing: string;
}

/** Strămoșul apăsat în arbore (fereastra „Deschide fișa” / „Scoate-l din pedigree”). */
interface Menu {
  id: number;
  child: TreeNode;
  side: 'father' | 'mother';
  role: string;
  ring: string;
  name: string | null;
  childRing: string;
}

/** Drumul de la porumbel la căsuța i (tatăl lui i e 2i, mama 2i + 1; 1 = porumbelul): F = prin tată, M = prin mamă. */
const pathOf = (i: number): ('F' | 'M')[] => {
  const out: ('F' | 'M')[] = [];
  for (let x = i; x > 1; x = Math.floor(x / 2)) out.unshift(x % 2 ? 'M' : 'F');
  return out;
};

/**
 * Arborele genealogic, așezat ca pe fișa de pedigree: porumbelul în stânga, câte o coloană pe generație, fiecare strămoș în
 * dreptul puiului lui; strămoșii repetați au aceeași culoare. Unde lipsește un strămoș, butonul spune care („+ Adaugă:
 * Tatăl tatălui”) și deschide o fereastră chiar aici: omul nu e mutat pe fișa altui porumbel (crescătorul nu înțelegea ce
 * generație adaugă).
 */
@Component({
  selector: 'app-arbore',
  imports: [RouterLink, Icon, ShareButton, PigeonPicker, TPipe, GluePipe],
  template: `
    <div class="bar row">
      <button type="button" (click)="setGen(gen() - 1)" [disabled]="gen() <= 1">{{ 'arbore.mai_putine' | t }}</button>
      <span><strong>{{ gen() + 1 }}</strong>{{ ' ' | glue }}{{ 'arbore.generatii' | t }}</span>
      <button type="button" (click)="setGen(gen() + 1)" [disabled]="gen() >= 5">{{ 'arbore.mai_multe' | t }}</button>
      <!-- Tipărirea pedigree-ului direct de aici (pagina de tipar, foaia A4 cu 5 generații). -->
      <a class="btn print" [routerLink]="['/porumbei', pigeonId(), 'tiparire']" [queryParams]="{ inapoi: 'arbore' }"><app-icon name="tipar" />{{ 'actiune.tipareste' | t }}</a>
      <app-share-button [pigeonId]="pigeonId()" />
    </div>
    @if (coi(); as c) {
      <div [class]="c.coi >= 0.125 ? 'warning' : 'notice'">
        <span class="flow">{{ 'arbore.consangvinizare' | t }}{{ ' ' | glue }}<strong>{{ pct(c.coi) }}</strong>
        @if (c.common.length) {
          <ng-container>{{ ' ' | glue }}{{ 'arbore.stramosi_comuni' | t }}{{ ' ' | glue }}</ng-container>@for (x of c.common; track x.pigeon.id; let last = $last) {<span class="mono">{{ ring(x.pigeon) }}</span>{{ last ? '' : (', ' | glue) }}}
        }</span>
      </div>
    }
    @if (error()) { <div class="error">{{ error() }}</div> }
    @if (rootPigeon()?.pedigreeLock; as src) {
      @if (isLocked(tree())) {
        <p class="notice" role="note">{{ 'blocat.banner_' + src | t }}</p>
      } @else if (auth.account()?.pedigreesUnlockedUntil; as until) {
        <p class="warning" role="note">{{ 'blocat.deblocat_pana' | t: { data: day(until) } }}</p>
      }
    }
    @if (tree()) {
      <!-- Așezat ca pe fișa de pedigree: o coloană pe generație, fiecare porumbel în dreptul puiului lui, strâns pe verticală. -->
      <div class="scroll" tabindex="0" [attr.aria-label]="'arbore.aria' | t">
        <div class="sheet" [style.grid-template-columns]="'minmax(96px, 0.9fr) repeat(' + gen() + ', minmax(96px, 1fr))'" [style.grid-template-rows]="'repeat(' + rows() + ', auto)'">
          @for (c of cells(); track c.key) {
            <!-- Celula ocupă toate rândurile porumbelului (ca să știe unde-i e mijlocul); liniile spre pui se desenează din ea. -->
            <div class="cell" [class.root]="c.depth === 0" [class.f]="c.side === 'father'" [class.m]="c.side === 'mother'" [class.has-parents]="c.node && c.depth < gen()"
                 [style.grid-column]="c.depth + 1" [style.grid-row]="c.row">
              @if (c.node; as node) {
                <!-- Un strămoș: apăsat (oriunde în afară de inel, care e link) deschide fereastra cu „Deschide fișa” / „Scoate-l”. -->
                <div class="box" [class]="'box g' + (c.depth > 5 ? 5 : c.depth)" [class.tap]="c.depth > 0" [style.background]="node.repeat && node.both ? color(node.repeat) : null"
                     [style.border]="node.repeat ? '2px solid ' + border(node.repeat) : null"
                     [attr.role]="c.depth > 0 ? 'button' : null" [attr.tabindex]="c.depth > 0 ? 0 : null"
                     [attr.title]="c.depth > 0 ? ('arbore.apasa_casuta' | t) : null"
                     [attr.aria-label]="c.depth > 0 ? c.role + ': ' + (pigeons()[node.id]?.ring?.display ?? '') : null"
                     (click)="openMenu(c, $event)" (keydown.enter)="openMenu(c, $event)">
                  @if (pigeons()[node.id]; as p) {
                    <div class="line1">
                      @if (p.sex) { <span class="sx" [class]="'sx s' + p.sex">{{ sex(p.sex) }}</span> }
                      <a [routerLink]="['/porumbei', p.id]" class="mono ring">{{ ring(p) }}</a>
                      @if (node.both) { <span class="tm" [title]="'arbore.tm_lung' | t">{{ 'arbore.tm' | t }}</span> }
                    </div>
                    @if (p.name) { <div class="nm">{{ '„' | glue }}{{ p.name }}{{ '”' | glue }}</div> }
                    @if (p.sheet?.color; as col) { <div class="meta">{{ col }}</div> }
                    @if (p.sheet?.breeder; as br) { <div class="meta br">{{ br }}</div> }
                    @if (p.sheet?.text; as tx) { <div class="txt">{{ tx }}</div> }
                  }
                </div>
              } @else if (isLocked(c.child)) {
                <!-- Pedigree importat: căsuța goală de pe fișa originală rămâne goală. -->
                <div class="box empty locked">{{ 'blocat.casuta_goala' | t }}</div>
              } @else {
                <button type="button" class="box empty" (click)="openAdd(c)">{{ 'arbore.adauga_rol' | t: { rol: c.role } }}</button>
              }
            </div>
          }
        </div>
      </div>
      @if (legend().length) {
        <p class="muted legend">
          @for (l of legend(); track l.group) {
            <span class="item">
              <span class="swatch" [style.background]="l.both ? color(l.group) : null" [style.border]="'2px solid ' + border(l.group)"></span><span class="mono">{{ l.ring }}</span>
              {{ 'arbore.apare_de' | t: { count: l.count } }}@if (l.both) { · <span class="tm">{{ 'arbore.tm' | t }}</span> {{ 'arbore.tm_lung' | t }}}
            </span>
          }
        </p>
      }
    }

    <!-- Un strămoș din arbore: îi deschizi fișa sau îl scoți din pedigree (căsuța se golește; porumbelul rămâne în program). -->
    <dialog #menuDlg class="add" (cancel)="$event.preventDefault(); closeMenu()" aria-labelledby="menu-title">
      @if (menu(); as m) {
        <div class="add-body stack">
          <h2 id="menu-title">{{ m.role }}</h2>
          <p class="who"><strong class="mono">{{ m.ring }}</strong>@if (m.name) {<span>{{ ' „' | glue }}{{ m.name }}{{ '”' | glue }}</span>}</p>
          <button type="button" (click)="openPigeon(m.id)"><app-icon name="fisa" />{{ 'actiune.deschide_fisa' | t }}</button>
          @if (isLocked(m.child)) {
            <p class="notice" role="note">{{ 'blocat.banner_' + pigeons()[m.child.id].pedigreeLock | t }}</p>
          } @else {
            <button type="button" class="danger" (click)="removeAncestor()"><app-icon name="sterge" />{{ 'arbore.scoate' | t }}</button>
          }
          @if (menuError()) { <div class="error" role="alert">{{ menuError() }}</div> }
        </div>
        <div class="add-actions">
          <button type="button" (click)="closeMenu()">{{ 'actiune.inchide' | t }}</button>
        </div>
      }
    </dialog>

    <!-- Strămoșul lipsă se adaugă aici: titlul spune care e, alegerea se salvează doar la „Salvează”. -->
    <dialog #addDlg class="add" (cancel)="$event.preventDefault(); cancelAdd()" aria-labelledby="add-title">
      @if (adding(); as a) {
        <div class="add-body stack">
          <h2 id="add-title">{{ 'arbore.adaugi_titlu' | t: { rol: a.role } }}</h2>
          <app-pigeon-picker #picker [label]="(a.side === 'father' ? 'arbore.adaugi_tatal_lui' : 'arbore.adaugi_mama_lui') | t: { inel: a.childRing }"
                             [sex]="a.side === 'father' ? 'M' : 'F'" [selected]="chosen()" (picked)="chosen.set($event); addError.set('')" />
          @if (chosen(); as ch) {
            <p class="notice" role="status">{{ (a.side === 'father' ? 'arbore.adaugi_devine_tata' : 'arbore.adaugi_devine_mama') | t: { ales: ring(ch), inel: a.childRing } }}</p>
          }
          @if (addError()) { <div class="error" role="alert">{{ addError() }}</div> }
        </div>
        <div class="add-actions">
          <button type="button" (click)="cancelAdd()" [disabled]="addBusy()">{{ 'actiune.renunta' | t }}</button>
          <button type="button" class="primary" (click)="saveAdd()" [disabled]="!chosen() || addBusy()">{{ 'actiune.salveaza' | t }}</button>
        </div>
      }
    </dialog>
  `,
  styles: `
    .bar { margin-bottom: 12px; }
    .bar .print { margin-left: auto; }
    .scroll { overflow-x: auto; padding: 8px 0 16px; -webkit-overflow-scrolling: touch; }
    /*
     * Ca pe fișa tipărită: coloanele se împart lățimea ecranului (prima puțin mai îngustă), căsuțele umplu tot locul
     * strămoșului, aproape una de alta; textul se scurtează după generație. Cu multe generații, coloanele se strâng
     * până la 96 px, apoi arborele se derulează în lateral.
     */
    .sheet { display: grid; gap: 3px 14px; width: 100%; }
    .cell { position: relative; display: flex; align-items: stretch; min-width: 0; }
    .cell.root { align-items: center; }
    /* Liniile: din pui spre dreapta, apoi în sus la tată (albastru) și în jos la mamă (roz), la jumătatea spațiului dintre coloane. */
    .cell.has-parents::after { content: ''; position: absolute; left: 100%; top: 50%; width: 7px; border-top: 2px solid var(--border-strong); }
    .cell.f::before, .cell.m::before { content: ''; position: absolute; left: -7px; width: 7px; }
    .cell.f::before { top: 50%; bottom: -3px; border-left: 2px solid #8fa9c4; border-top: 2px solid #8fa9c4; border-top-left-radius: 5px; }
    .cell.m::before { top: 0; height: 50%; border-left: 2px solid #c995be; border-bottom: 2px solid #c995be; border-bottom-left-radius: 5px; }
    .box {
      flex: 1; min-width: 0; overflow: hidden; display: flex; flex-direction: column; text-align: left;
      padding: 3px 6px; border-radius: 6px; border: 1px solid #8a929c; background: #fff; box-shadow: 2px 2px 0 #263343;
      color: #263343; font-size: 0.74rem; line-height: 1.25;
    }
    .box.g0 { font-size: 0.95rem; border: 2px solid #d92132; padding: 6px 8px; }
    .box.g1 { font-size: 0.85rem; }
    .box.g2 { font-size: 0.8rem; }
    .box.g5 { font-size: 0.7rem; }
    .line1 { display: flex; align-items: flex-start; gap: 4px; min-width: 0; }
    .ring { font-weight: 700; color: #d92132; overflow-wrap: anywhere; }
    .sx { flex: none; width: 1.3em; height: 1.3em; margin-top: 0.05em; border-radius: 50%; display: grid; place-items: center; font-size: 0.75em; font-weight: 700; color: #fff; background: var(--muted); }
    .sx.sM { background: var(--male); }
    .sx.sF { background: var(--female); }
    /* „T+M”: nu se micșorează și nu acoperă inelul; semnul nu e doar culoare. */
    .tm { flex: none; margin-left: auto; font-weight: 700; font-size: 0.85em; color: #263343; border: 1px solid #263343; border-radius: 4px; padding: 0 3px; line-height: 1.2; }
    .nm { font-weight: 700; }
    .txt { overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
    .g0 .txt { -webkit-line-clamp: 10; }
    .g1 .txt { -webkit-line-clamp: 14; }
    .g2 .txt { -webkit-line-clamp: 8; }
    .g3 .txt { -webkit-line-clamp: 3; }
    .g4 .txt { -webkit-line-clamp: 1; }
    .g4 .br, .g5 .meta, .g5 .txt { display: none; }
    .box.empty {
      flex: 1; border: 1px dashed var(--border-strong); box-shadow: none; background: transparent; color: var(--muted);
      font-weight: 400; min-height: 34px; justify-content: center; align-items: flex-start; font-size: 0.8rem;
    }
    .legend { display: flex; flex-wrap: wrap; gap: 4px 12px; align-items: center; }
    /* Un grup pe element: textul curge și se rupe pe rânduri înăuntru (la 320 px nu iese în lateral). */
    .legend .item { min-width: 0; }
    .swatch { display: inline-block; width: 18px; height: 18px; border-radius: 4px; border: 1px solid var(--border); vertical-align: middle; margin-right: 4px; }
    dialog.add {
      border: 0; border-radius: 20px; padding: 0; width: min(560px, calc(100vw - 24px)); max-height: calc(100dvh - 24px);
      background: var(--surface); color: var(--text); box-shadow: 0 24px 60px -12px rgb(16 32 48 / 35%);
    }
    dialog.add[open] { display: flex; flex-direction: column; }
    dialog.add::backdrop { background: rgb(16 32 48 / 45%); }
    .add-body { padding: 22px 20px 8px; overflow-y: auto; }
    .add-body h2 { margin: 0; font-size: 1.3rem; }
    .add-actions { display: flex; gap: 10px; padding: 12px 20px 20px; border-top: 1px solid var(--border); }
    .add-actions button { flex: 1; }
    .box.empty.locked { border-style: dotted; color: var(--muted); font-style: italic; }
    .box.tap { cursor: pointer; }
    .box.tap:hover, .box.tap:focus-visible { outline: 3px solid var(--accent); outline-offset: 1px; }
    .who { margin: 0; font-size: 1.1rem; }
  `,
})
export class Arbore {
  private readonly api = inject(Api);
  private readonly router = inject(Router);
  protected readonly catalog = inject(CatalogService);
  readonly pigeonId = input.required<number>();
  /** Crește când se schimbă părinții, ca arborele să se reîncarce. */
  readonly version = input(0);
  /** Un strămoș a fost adăugat din fereastră: pagina își reîncarcă fișa (și, prin `version`, arborele). */
  readonly changed = output<Pigeon>();

  private readonly confirm = inject(ConfirmService);
  protected readonly auth = inject(AuthService);
  protected readonly day = formatDate;
  protected readonly rootPigeon = computed(() => {
    const r = this.tree();
    return r ? (this.pigeons()[r.id] ?? null) : null;
  });
  /** Porumbelul din căsuță e dintr-un pedigree importat și blocat: părinții lui nu se schimbă. */
  protected readonly isLocked = (n: TreeNode | null | undefined) => !!n && lockedNow(this.pigeons()[n.id], this.auth.account());
  private readonly menuDlg = viewChild.required<ElementRef<HTMLDialogElement>>('menuDlg');
  readonly menu = signal<Menu | null>(null);
  readonly menuError = signal('');
  private readonly addDlg = viewChild.required<ElementRef<HTMLDialogElement>>('addDlg');
  private readonly picker = viewChild<PigeonPicker>('picker');
  readonly adding = signal<Adding | null>(null);
  readonly chosen = signal<PigeonSummary | null>(null);
  readonly addError = signal('');
  readonly addBusy = signal(false);

  // 5 generații (porumbelul + 4), ca pe fișa tipărită.
  readonly gen = signal(4);
  readonly tree = signal<TreeNode | null>(null);
  readonly pigeons = signal<Record<number, PigeonSummary>>({});
  readonly coi = signal<CoiResult | null>(null);
  readonly legend = signal<{ group: number; ring: string; count: number; both: boolean }[]>([]);
  readonly error = signal('');
  protected readonly pct = percent;
  protected readonly ring = ringText;
  protected readonly sex = sexShort;
  protected readonly color = (g: number) => REPEAT_COLORS[(g - 1) % REPEAT_COLORS.length];
  protected readonly border = (g: number) => REPEAT_BORDERS[(g - 1) % REPEAT_BORDERS.length];

  /** Câte rânduri are grila: câți strămoși încap în ultima generație. */
  protected readonly rows = computed(() => 2 ** this.gen());

  protected readonly cells = computed<Cell[]>(() => {
    const root = this.tree();
    const gen = this.gen();
    const rows = 2 ** gen;
    const out: Cell[] = [];
    const place = (i: number, depth: number) => {
      const span = rows / 2 ** depth;
      return `${(i - 2 ** depth) * span + 1} / span ${span}`;
    };
    const walk = (n: TreeNode, i: number, depth: number, side: Cell['side'], child: TreeNode | null) => {
      out.push({ key: `${i}`, depth, row: place(i, depth), node: n, side, child, role: depth ? roleName(pathOf(i)) : '' });
      if (depth >= gen) return;
      (['father', 'mother'] as const).forEach((s, k) => {
        const parent = n[s];
        const ci = 2 * i + k;
        if (parent) walk(parent, ci, depth + 1, s, n);
        else out.push({ key: `${ci}`, depth: depth + 1, row: place(ci, depth + 1), node: null, side: s, child: n, role: roleName(pathOf(ci)) });
      });
    };
    if (root) walk(root, 1, 0, null, null);
    return out;
  });

  constructor() {
    effect(() => {
      this.version();
      this.load(this.pigeonId(), this.gen());
    });
  }

  openMenu(c: Cell, e: Event) {
    // Inelul e un link spre fișă: apăsat acolo, merge la fișă, nu deschide fereastra.
    if (!c.node || !c.child || !c.side || (e.target as HTMLElement).closest('a')) return;
    const p = this.pigeons()[c.node.id];
    this.menu.set({ id: c.node.id, child: c.child, side: c.side, role: c.role, ring: ringText(p), name: p?.name ?? null, childRing: ringText(this.pigeons()[c.child.id]) });
    this.menuError.set('');
    this.menuDlg().nativeElement.showModal();
  }

  closeMenu() {
    this.menuDlg().nativeElement.close();
    this.menu.set(null);
  }

  /** Golește căsuța: strămoșul nu mai e părintele puiului lui (cu confirmare); porumbelul rămâne în program. */
  async removeAncestor() {
    const m = this.menu();
    if (!m) return;
    const ok = await this.confirm.ask({
      title: t('arbore.scoti_titlu', { inel: m.ring }),
      lines: [t(m.side === 'father' ? 'arbore.scoti_tata' : 'arbore.scoti_mama', { inel: m.ring, pui: m.childRing }), t('arbore.scoti_ramane')],
      confirmLabel: t('arbore.scoti_da'),
      danger: true,
    });
    if (!ok) return;
    this.menuError.set('');
    try {
      const r = await this.api.put<{ pigeon: Pigeon }>(`/pigeons/${m.child.id}/parents`, {
        fatherId: m.side === 'father' ? null : (m.child.father?.id ?? null),
        motherId: m.side === 'mother' ? null : (m.child.mother?.id ?? null),
      });
      this.closeMenu();
      this.changed.emit(r.pigeon);
    } catch (e) {
      this.menuError.set(errorMessage(e));
    }
  }

  openAdd(c: Cell) {
    if (!c.child || !c.side) return;
    this.adding.set({ child: c.child, side: c.side, role: c.role, childRing: ringText(this.pigeons()[c.child.id]) });
    this.chosen.set(null);
    this.addError.set('');
    this.addDlg().nativeElement.showModal();
  }

  /** „Renunță”: un strămoș notat acum în fereastră, dar nesalvat, nu rămâne în cont. */
  async cancelAdd() {
    if (this.addBusy()) return;
    await this.picker()?.discardCreated();
    this.closeAdd();
  }

  async saveAdd() {
    const a = this.adding();
    const p = this.chosen();
    if (!a || !p) return;
    this.addBusy.set(true);
    this.addError.set('');
    try {
      // Celălalt părinte al puiului rămâne cum era.
      const r = await this.api.put<{ pigeon: Pigeon }>(`/pigeons/${a.child.id}/parents`, {
        fatherId: a.side === 'father' ? p.id : (a.child.father?.id ?? null),
        motherId: a.side === 'mother' ? p.id : (a.child.mother?.id ?? null),
      });
      this.closeAdd();
      this.changed.emit(r.pigeon);
    } catch (e) {
      this.addError.set(errorMessage(e));
    } finally {
      this.addBusy.set(false);
    }
  }

  private closeAdd() {
    this.addDlg().nativeElement.close();
    this.adding.set(null);
    this.chosen.set(null);
  }

  openPigeon(id: number) {
    if (this.menuDlg().nativeElement.open) this.closeMenu();
    this.router.navigate(['/porumbei', id]);
  }

  setGen(n: number) {
    // Cel mult 6 generații (porumbelul + 5): mai multe nu mai încap frumos și nu le cere nimeni.
    this.gen.set(Math.max(1, Math.min(5, n)));
  }

  private async load(id: number, gen: number) {
    try {
      const [t, c] = await Promise.all([
        this.api.get<{ tree: TreeNode; pigeons: Record<number, PigeonSummary> }>(`/pigeons/${id}/tree?generations=${gen}`),
        this.api.get<CoiResult>(`/pigeons/${id}/coi`),
      ]);
      this.pigeons.set(t.pigeons);
      this.tree.set(t.tree);
      this.coi.set(c);
      const counts = new Map<number, { group: number; ring: string; count: number; both: boolean }>();
      const walk = (n: TreeNode | null) => {
        if (!n) return;
        if (n.repeat) {
          const e = counts.get(n.repeat) ?? { group: n.repeat, ring: ringText(t.pigeons[n.id]), count: 0, both: false };
          e.count++;
          if (n.both) e.both = true;
          counts.set(n.repeat, e);
        }
        walk(n.father);
        walk(n.mother);
      };
      walk(t.tree);
      // Cele „T+M” primele (sortare stabilă: restul rămân în ordinea de azi).
      this.legend.set([...counts.values()].sort((a, b) => Number(b.both) - Number(a.both)));
      this.error.set('');
    } catch (e) {
      this.error.set(errorMessage(e));
    }
  }
}
