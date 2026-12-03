import { Component, effect, ElementRef, inject, input, output, signal, viewChild } from '@angular/core';
import { Api } from '../core/api';
import { TPipe } from '../core/i18n';
import { Icon } from './icon';

/** Etichetele păstrate din textul de pe sit; restul (scripturi, stiluri, formulare…) nu intră. */
const TAGS = new Set(['P', 'H1', 'H2', 'H3', 'H4', 'UL', 'OL', 'LI', 'STRONG', 'B', 'EM', 'I', 'A', 'BR', 'HR', 'DIV', 'SECTION', 'NAV', 'ASIDE',
  'HEADER', 'ARTICLE', 'SPAN', 'SMALL', 'SUP', 'SUB', 'CODE', 'BLOCKQUOTE', 'ADDRESS', 'DL', 'DT', 'DD', 'TABLE', 'THEAD', 'TBODY', 'TR', 'TH', 'TD']);
const DROP = new Set(['SCRIPT', 'STYLE', 'TEMPLATE', 'IFRAME', 'OBJECT', 'EMBED', 'FORM', 'NOSCRIPT']);

/**
 * Textul termenilor ca noduri noi, fără HTML inserat: documentul e citit inert (DOMParser nu rulează nimic), apoi se
 * copiază doar etichetele permise, cu textul, clasa și (la linkuri) adresele sigure.
 */
export function termsNodes(html: string): Node[] {
  const copy = (node: Node): Node[] => {
    if (node.nodeType === Node.TEXT_NODE) return [document.createTextNode(node.textContent ?? '')];
    if (node.nodeType !== Node.ELEMENT_NODE) return [];
    const src = node as Element;
    if (DROP.has(src.tagName)) return [];
    const kids = [...src.childNodes].flatMap(copy);
    if (!TAGS.has(src.tagName)) return kids;
    const el = document.createElement(src.tagName.toLowerCase());
    const cls = src.getAttribute('class');
    if (cls) el.className = cls;
    const href = src.tagName === 'A' ? (src.getAttribute('href') ?? '') : '';
    if (/^(#|https?:|mailto:|tel:)/i.test(href)) el.setAttribute('href', href);
    el.append(...kids);
    return [el];
  };
  return [...new DOMParser().parseFromString(html, 'text/html').body.childNodes].flatMap(copy);
}

export interface TermsText {
  version: string;
  lang: string;
  url: string;
  html: string;
  hash: string;
}

/**
 * Termenii și condițiile într-o fereastră pe aceeași pagină (nu în tab nou: cei mai în vârstă se pierd printre taburi).
 * La înscriere: „Am citit și accept” bifează acceptarea și închide fereastra. În consola vânzătorului: doar „Închide”,
 * pentru textul exact acceptat de un om. Dacă situl nu răspunde, termenii se deschid pe sit, ca înainte.
 */
@Component({
  selector: 'app-termeni-dialog',
  imports: [Icon, TPipe],
  template: `
    <dialog #dlg (cancel)="$event.preventDefault(); close()" (close)="open.set(false)" aria-labelledby="terms-title">
      @if (open()) {
        <div class="head">
          <h2 id="terms-title">{{ 'termeni.titlu' | t }}</h2>
          <button type="button" class="x" (click)="close()" [attr.aria-label]="'actiune.inchide' | t" [title]="'actiune.inchide' | t"><app-icon name="inchide" /></button>
        </div>
        <div class="content" #content (click)="onClick($event)">
          @if (text()) { <div #body></div> } @else { <p class="muted">{{ 'termeni.se_incarca' | t }}</p> }
        </div>
        <div class="actions">
          @if (acceptable()) {
            <button type="button" class="primary" [disabled]="!text()" (click)="accept()">{{ 'termeni.accept' | t }}</button>
          }
          <button type="button" [class.primary]="!acceptable()" (click)="close()">{{ 'actiune.inchide' | t }}</button>
        </div>
      }
    </dialog>
  `,
  styles: `
    dialog {
      border: 0; border-radius: 20px; padding: 0; width: min(760px, calc(100vw - 24px)); height: min(860px, calc(100dvh - 24px));
      background: var(--surface); color: var(--text); box-shadow: 0 24px 60px -12px rgb(16 32 48 / 35%);
    }
    dialog[open] { display: flex; flex-direction: column; }
    dialog::backdrop { background: rgb(16 32 48 / 45%); }
    .head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 16px 16px 12px 24px; border-bottom: 1px solid var(--border); }
    .head h2 { margin: 0; font-size: 1.3rem; }
    .x { flex: none; width: 48px; height: 48px; padding: 0; display: grid; place-items: center; }
    .content { flex: 1; overflow: auto; padding: 8px 24px 16px; line-height: 1.55; overscroll-behavior: contain; }
    .content ::ng-deep h1 { display: none; }
    .content ::ng-deep h2 { font-size: 1.15rem; margin: 22px 0 8px; }
    .content ::ng-deep h3 { font-size: 1.02rem; margin: 16px 0 6px; }
    .content ::ng-deep .meta { color: var(--muted); font-weight: 600; }
    .content ::ng-deep .toc { background: var(--surface-2); border-radius: 12px; padding: 12px 16px; margin: 12px 0; }
    .content ::ng-deep .toc ol { margin: 6px 0 0; padding-left: 22px; }
    .content ::ng-deep a { color: var(--accent-strong); }
    .actions { display: flex; gap: 10px; padding: 12px 16px 16px; border-top: 1px solid var(--border); }
    .actions button { flex: 1; }
    @media (max-width: 600px) { .content { padding: 4px 16px 12px; } .head { padding-left: 16px; } }
    @media (max-width: 440px) { .actions { flex-direction: column; } }
  `,
})
export class TermeniDialog {
  private readonly api = inject(Api);
  private readonly dlg = viewChild.required<ElementRef<HTMLDialogElement>>('dlg');
  private readonly content = viewChild<ElementRef<HTMLElement>>('content');
  private readonly body = viewChild<ElementRef<HTMLElement>>('body');
  /** La înscriere: butonul „Am citit și accept”. */
  readonly acceptable = input(false);
  /** „Am citit și accept”: hash-ul textului arătat (dovada, păstrată la înscriere). */
  readonly accepted = output<string>();
  protected readonly open = signal(false);
  protected readonly text = signal<TermsText | null>(null);

  constructor() {
    effect(() => {
      const el = this.body()?.nativeElement;
      const x = this.text();
      if (el) el.replaceChildren(...(x ? termsNodes(x.html) : []));
    });
  }

  /** Termenii în vigoare, în limba dată (aduși de pe sit prin server). */
  async show(lang: string, fallbackUrl: string) {
    this.text.set(null);
    this.openDialog();
    try {
      this.text.set(await this.api.get<TermsText>(`/auth/terms?lang=${encodeURIComponent(lang)}`));
    } catch {
      // Situl nu răspunde: termenii pe sit, ca înainte (mai bine un tab nou decât deloc).
      this.close();
      window.open(fallbackUrl, '_blank', 'noopener');
    }
  }

  /** Un text dat (în consolă: textul exact acceptat de un om). */
  showText(text: TermsText) {
    this.text.set(text);
    this.openDialog();
  }

  accept() {
    const x = this.text();
    if (!x) return;
    this.accepted.emit(x.hash);
    this.close();
  }

  close() {
    const el = this.dlg().nativeElement;
    if (el.open) el.close();
    this.open.set(false);
  }

  private openDialog() {
    this.open.set(true);
    const el = this.dlg().nativeElement;
    if (!el.open) el.showModal();
  }

  /** Cuprinsul (#capitol) derulează în fereastră; linkurile spre alte pagini se deschid separat, fereastra rămâne. */
  protected onClick(ev: MouseEvent) {
    const a = (ev.target as HTMLElement | null)?.closest('a');
    const href = a?.getAttribute('href') ?? '';
    if (!a || !href) return;
    if (href.startsWith('#')) {
      ev.preventDefault();
      const target = this.content()?.nativeElement.querySelector(`.ancora-${CSS.escape(href.slice(1))}`);
      target?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    } else if (/^https?:/i.test(href)) {
      ev.preventDefault();
      window.open(href, '_blank', 'noopener');
    }
  }
}
