import { Component, computed, input } from '@angular/core';
import { PedigreeV1Node } from '../core/models';
import { currentLang, glueIn, tIn } from '../core/i18n';
import { ringCompareKey, tmKeys } from './stramosi-comuni';

const REPEAT = ['#c2410c', '#0f766e', '#7c3aed', '#b45309', '#be185d', '#1d4ed8'];
const HEADS = ['fisa.cap_porumbel', 'fisa.cap_parinti', 'fisa.cap_bunici', 'fisa.cap_strabunici', 'fisa.cap_rastrabunici'];

/** Culoarea de pe fișă: textul scris de om, altfel culoarea din listă în limba fișei (cu „p.a.” = pene albe). */
export function colorOf(n: Pick<PedigreeV1Node, 'color' | 'colorLabel' | 'colorPa' | 'colorText'>, lang: string): string {
  const key = n.color ? `catalog.culoare.${n.color}` : null;
  const inList = (code: string) => (key && tIn(code, key) !== key ? tIn(code, key) : null);
  // Porumbeii preluați înainte au ca „text” chiar eticheta românească a culorii din listă: o tratăm ca pe culoarea din listă.
  const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[.\s]+/g, ' ').trim();
  const ro = inList('ro');
  const sameAsList = !!(n.colorText && ro && fold(n.colorText) === fold(`${ro}${n.colorPa ? ' p.a.' : ''}`));
  if (n.colorText && !sameAsList) return n.colorText;
  // Un cod necunoscut (date vechi): eticheta venită de la server, nu cheia.
  const label = inList(lang) ?? n.colorLabel;
  return label ? `${label}${n.colorPa ? ` ${tIn(lang, 'fisa.pene_albe')}` : ''}` : (n.colorText ?? '');
}

export interface Box {
  i: number;
  gen: number;
  node: PedigreeV1Node | null;
  row: string;
  repeat: string | null;
  /** Strămoș „T+M”: și pe partea tatălui, și pe a mamei (cel mai apropiat). */
  both: boolean;
}

/*
 * Pedigree-ul ca pe foaie, doar de citit (pagina publică și tiparul A4): porumbelul în stânga, 4 generații spre
 * dreapta; strămoșii care apar de mai multe ori au aceeași culoare (spec §7).
 */
@Component({
  selector: 'app-pedigree-sheet',
  host: { '[class.compact]': 'compact()', '[class.paper]': 'paper()' },
  template: `
    <div class="heads" aria-hidden="true">@for (h of heads.slice(0, generations()); track h) { <div>{{ tx(h) }}</div> }</div>
    <div class="sheet" [style.grid-template-columns]="'repeat(' + generations() + ', minmax(0, 1fr))'" [style.grid-template-rows]="'repeat(' + rows() + ', auto)'">
      <!-- Pe hârtie, pozele porumbelului (dacă are și dacă omul le arată) în coloana lui: porumbelul deasupra căsuței,
           ochiul și aripa dedesubt. Celelalte coloane nu se schimbă. -->
      @if (pics(); as ph) {
        @if (ph.bird) { <div class="pic pbird"><img [src]="ph.bird" [alt]="tx('poze.bird')" /></div> }
        @if (ph.eye) { <div class="pic peye"><img [src]="ph.eye" [alt]="tx('poze.eye')" /></div> }
        @if (ph.wing) { <div class="pic pwing"><img [src]="ph.wing" [alt]="tx('poze.wing')" /></div> }
      }
      @for (b of boxes(); track b.i) {
        <div class="box" [class]="'box g' + b.gen" [style.grid-column]="b.gen + 1" [style.grid-row]="b.i === 1 && pics() ? '6 / span 5' : b.row"
             [class.withpics]="b.i === 1 && !!pics()"
             [class.both]="b.both" [class.rep]="!!b.repeat" [style.border-color]="b.repeat" [style.--rc]="b.repeat">
          @if (b.node; as n) {
            <div class="line1">
              @if (n.sex) { <span class="sx" [class]="'sx s' + n.sex">{{ tx(n.sex === 'M' ? 'sex.m' : 'sex.f') }}</span> }
              <strong class="mono">{{ n.ring ?? tx('text.fara_inel') }}</strong>
              @if (b.both) { <span class="tm" [title]="tx('arbore.tm_lung')">{{ tx('arbore.tm') }}</span> }
            </div>
            @if (n.name) { <div class="nm">{{ gl('„') }}{{ n.name }}{{ gl('”') }}</div> }
            @if (color(n); as c) { <div class="meta">{{ c }}</div> }
            @if (n.breeder) { <div class="meta">{{ n.breeder }}</div> }
            @if (textOf(n); as t) { <div class="txt" [class]="'txt t' + b.gen">{{ t }}</div> }
          } @else {
            <span class="muted">—</span>
          }
        </div>
      }
    </div>
  `,
  styles: `
    :host { display: block; }
    .heads { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; margin-bottom: 6px; font-weight: 800; text-transform: uppercase; font-size: 0.78rem; letter-spacing: 0.04em; color: var(--muted); }
    .sheet { display: grid; gap: 5px 8px; }
    .box { align-self: center; border: 1px solid var(--border); border-radius: 10px; padding: 6px 8px; background: var(--surface); font-size: 0.86rem; min-width: 0; break-inside: avoid; }
    /* Repetat: chenar colorat; T+M: chenar gros și dungă în culoarea grupului (nu doar culoare: și eticheta). */
    .box.rep { border-width: 1.5px; box-shadow: inset 4px 0 0 var(--rc); }
    .box.both { border-width: 3px; box-shadow: inset 0 0 0 2px var(--surface), inset 0 0 0 5px var(--rc); }
    /* „T+M”: text și chenar închise, fără fundal (se citește și când browserul nu tipărește fundalurile, și alb-negru). */
    .tm { flex: none; margin-left: auto; padding: 0 4px; border: 1px solid #263343; border-radius: 4px; background: transparent; font-size: 0.66rem; font-weight: 800; line-height: 1.3; color: #263343; }
    .box.g0 { border: 2px solid var(--accent); font-size: 1rem; }
    .line1 { display: flex; align-items: center; gap: 6px; min-width: 0; }
    .line1 strong { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .sx { flex: none; width: 18px; height: 18px; border-radius: 50%; display: grid; place-items: center; font-size: 0.66rem; color: #fff; background: var(--muted); }
    .sx.sM { background: var(--male); }
    .sx.sF { background: var(--female); }
    .nm { font-weight: 700; }
    .meta { color: var(--muted); font-size: 0.8rem; }
    .txt { font-size: 0.8rem; overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; }
    .txt.t0, .txt.t1 { -webkit-line-clamp: 6; }
    .txt.t2 { -webkit-line-clamp: 4; }
    .txt.t3 { -webkit-line-clamp: 2; }
    .txt.t4 { -webkit-line-clamp: 1; }
    /* Varianta pentru foaia A4 orizontală (5 generații pe o pagină): scris mic, texte scurtate. */
    :host(.compact) .heads { font-size: 7pt; margin-bottom: 2px; gap: 6px; }
    :host(.compact) .sheet { gap: 2px 6px; }
    :host(.compact) .box { padding: 2px 5px; font-size: 7.5pt; border-radius: 6px; line-height: 1.2; }
    :host(.compact) .box.g0 { font-size: 10pt; padding: 5px 7px; }
    :host(.compact) .sx { width: 12px; height: 12px; font-size: 6pt; }
    :host(.compact) .meta, :host(.compact) .txt { font-size: 6.8pt; }
    :host(.compact) .txt.t0, :host(.compact) .txt.t1 { -webkit-line-clamp: 5; }
    :host(.compact) .txt.t2 { -webkit-line-clamp: 3; }
    :host(.compact) .txt.t3, :host(.compact) .txt.t4 { -webkit-line-clamp: 1; }
    :host(.compact) .g3 .meta, :host(.compact) .g4 .meta { display: none; }
    /*
     * Pe hârtie (A4 vertical, ca fișele myloft / Compuclub): înălțime fixă, 16 rânduri egale; fiecare căsuță umple
     * locul ei, textul se scurtează după cât încape. Culorile repetărilor se tipăresc.
     */
    :host(.paper) { height: 100%; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    :host(.paper) .heads { display: none; }
    :host(.paper) .sheet { height: 100%; grid-template-columns: 18% 20.5% 20.5% 20.5% 20.5% !important; grid-template-rows: repeat(16, minmax(0, 1fr)) !important; gap: 1.2mm 1.6mm; }
    :host(.paper) .box { align-self: stretch; overflow: hidden; padding: 0.9mm 1.3mm; border-radius: 1.4mm; border: 0.25mm solid #8a929c; background: #fff; box-shadow: 0.6mm 0.6mm 0 #263343; font-size: 7.3pt; line-height: 1.22; }
    :host(.paper) .box.g0 { align-self: center; height: 34%; min-height: 34mm; font-size: 9.5pt; border: 0.5mm solid #d92132; }
    :host(.paper) .box.g1 { font-size: 8.2pt; }
    :host(.paper) .box.g2 { font-size: 7.7pt; }
    :host(.paper) .box.g4 { font-size: 6.8pt; padding: 0.6mm 1.1mm; }
    :host(.paper) .box.rep { border-width: 0.4mm; box-shadow: inset 1mm 0 0 var(--rc); }
    :host(.paper) .box.both { border-width: 0.8mm; box-shadow: inset 0 0 0 0.5mm #fff, inset 0 0 0 1.3mm var(--rc); }
    /* Semnul e mai scund decât rândul inelului (5,5 pt × 1,2 + chenar < 6,8 pt × 1,05 × 1,22): nu adaugă înălțime. */
    :host(.paper) .tm { font-size: 5.5pt; padding: 0 0.8mm; border-width: 0.2mm; border-radius: 0.6mm; line-height: 1.2; }
    /* Pe hârtie inelul nu se taie niciodată: dacă nu încape, trece pe rândul următor. */
    :host(.paper) .line1 { align-items: flex-start; }
    :host(.paper) .line1 strong { color: #d92132; font-size: 1.05em; white-space: normal; overflow-wrap: anywhere; }
    :host(.paper) .sx { width: 3.3mm; height: 3.3mm; font-size: 5.5pt; }
    :host(.paper) .meta, :host(.paper) .txt { font-size: 1em; color: #263343; }
    :host(.paper) .txt.t0 { -webkit-line-clamp: 14; }
    :host(.paper) .txt.t1 { -webkit-line-clamp: 26; }
    :host(.paper) .txt.t2 { -webkit-line-clamp: 12; }
    :host(.paper) .txt.t3 { -webkit-line-clamp: 4; }
    :host(.paper) .txt.t4 { -webkit-line-clamp: 1; }
    :host(.paper) .g4 .meta { display: none; }
    /* Pozele în coloana porumbelului: porumbelul (rândurile 1–5), căsuța lui (6–10), ochiul (11–13), aripa (14–16). */
    :host(.paper) .box.g0.withpics { align-self: stretch; height: auto; min-height: 0; }
    .pic { grid-column: 1; min-height: 0; display: grid; place-items: center; overflow: hidden; }
    .pic img { display: block; max-width: 100%; max-height: 100%; object-fit: contain; border-radius: 1.4mm; }
    .pbird { grid-row: 1 / span 5; }
    .peye { grid-row: 11 / span 3; }
    .pwing { grid-row: 14 / span 3; }
    /* Ochiul rotund, cu chenar ca la căsuța porumbelului. */
    .peye { container-type: size; }
    .peye img { box-sizing: border-box; width: min(100cqw, 100cqh); height: min(100cqw, 100cqh); max-width: none; max-height: none; object-fit: cover; border-radius: 50%; border: 0.5mm solid #263343; }
    @media screen and (max-width: 767px) {
      :host(:not(.paper)) .heads { display: none; }
      :host(:not(.paper)) .sheet { display: flex; flex-direction: column; }
      :host(:not(.paper)) .box { grid-row: auto !important; }
    }
  `,
})
export class PedigreeSheet {
  readonly root = input.required<PedigreeV1Node>();
  /** Textul căsuței: întâi rezultatele scurte („1e-197KM-10023P-'26”), apoi textul de pedigree. */
  protected textOf(n: PedigreeV1Node) {
    return [(n.results ?? []).join('; '), n.pedigreeText].filter(Boolean).join('; ');
  }
  readonly generations = input(5);
  /** Limba fișei (implicit limba ecranului); dicționarul ei trebuie să fie adus înainte (ensureLang). */
  readonly lang = input<string | null>(null);
  protected tx(key: string) {
    return tIn(this.lang() ?? currentLang(), key);
  }
  /** Semnul lipit, în limba fișei. */
  protected gl(text: string) {
    return glueIn(this.lang() ?? currentLang(), text);
  }
  /** Foaia tipărită: totul pe o pagină A4. */
  readonly compact = input(false);
  /** Foaia A4 vertical (pagina de tipar): înălțime fixă, căsuțe pe 16 rânduri egale. */
  readonly paper = input(false);
  protected readonly heads = HEADS;
  /** Pozele porumbelului, doar pe hârtie (A4) și doar dacă are vreuna. */
  protected readonly pics = computed(() => {
    const ph = this.paper() ? this.root().photos : undefined;
    return ph && (ph.bird || ph.eye || ph.wing) ? ph : null;
  });
  protected readonly rows = computed(() => 2 ** (this.generations() - 1));

  protected color(n: PedigreeV1Node) {
    return colorOf(n, this.lang() ?? currentLang()) || null;
  }

  protected readonly boxes = computed<Box[]>(() => sheetBoxes(this.root(), this.generations()));
}

/**
 * Căsuțele foii (heap: porumbelul 1, tatăl lui i = 2i, mama = 2i + 1), cu repetările și „T+M” calculate pe ce se vede.
 * Exportată ca pagina de tipar și pagina publică să știe dacă foaia are „T+M” (rândul de explicație de sub foaie).
 */
export function sheetBoxes(root: PedigreeV1Node, gens: number): Box[] {
  const rows = 2 ** (gens - 1);
  const out: Box[] = [];
  const walk = (n: PedigreeV1Node | null, i: number) => {
    const gen = Math.floor(Math.log2(i));
    if (gen >= gens) return;
    const span = rows / 2 ** gen;
    const start = (i - 2 ** gen) * span + 1;
    out.push({ i, gen, node: n, row: `${start} / span ${span}`, repeat: null, both: false });
    if (!n && gen >= 2) return;
    walk(n?.father ?? null, 2 * i);
    walk(n?.mother ?? null, 2 * i + 1);
  };
  walk(root, 1);
  // Strămoșii care se repetă (același inel, comparat normalizat): aceeași culoare; fără inel nu se compară.
  const keyOf = (b: Box) => (b.i > 1 ? ringCompareKey(b.node?.ring) : null);
  const count = new Map<string, number>();
  for (const b of out) {
    const k = keyOf(b);
    if (k) count.set(k, (count.get(k) ?? 0) + 1);
  }
  const colors = new Map<string, string>();
  const positions = new Map<number, string>();
  for (const b of out) {
    const k = keyOf(b);
    if (!k) continue;
    positions.set(b.i, k);
    if ((count.get(k) ?? 0) < 2) continue;
    if (!colors.has(k)) colors.set(k, REPEAT[colors.size % REPEAT.length]);
    b.repeat = colors.get(k)!;
  }
  // „T+M”: același strămoș și la tată, și la mamă (cel mai apropiat); toate casetele lui primesc semnul.
  const tm = tmKeys(positions);
  for (const b of out) b.both = tm.has(positions.get(b.i) ?? '');
  return out;
}

/** Are foaia (cu `gens` generații, implicit 5 ca la tipar) vreun strămoș „T+M”? */
export const sheetHasTm = (root: PedigreeV1Node, gens = 5) => sheetBoxes(root, gens).some((b) => b.both);
