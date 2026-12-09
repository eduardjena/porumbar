import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TPipe } from '../core/i18n';
import { Icon } from './icon';

/**
 * Cele patru căi de a aduce un pedigree: din poză / PDF, cod QR, Excel, de mână. Pe „Importă pedigree” (mari) și pe
 * „Adaugă” (`compact`: cu o treime mai mici). Casete înalte, una lângă alta; pe telefon câte două pe rând.
 */
@Component({
  selector: 'app-import-choices',
  imports: [RouterLink, Icon, TPipe],
  template: `
    <div class="choices" [class.compact]="compact()">
      <a class="choice" routerLink="/porumbei/pedigree/poza">
        <span class="ic"><app-icon name="poze" [size]="compact() ? 28 : 40" /></span>
        <strong>{{ 'hartie.card_poza' | t }}</strong>
        <span class="muted">{{ 'hartie.card_poza_text' | t }}</span>
      </a>
      <a class="choice" routerLink="/scaneaza">
        <span class="ic"><app-icon name="qr" [size]="compact() ? 28 : 40" /></span>
        <strong>{{ 'hartie.card_qr' | t }}</strong>
        <span class="muted">{{ 'hartie.card_qr_text' | t }}</span>
      </a>
      <a class="choice" routerLink="/porumbei/excel">
        <span class="ic"><app-icon name="tabel" [size]="compact() ? 28 : 40" /></span>
        <strong>{{ 'hartie.card_excel' | t }}</strong>
        <span class="muted">{{ 'hartie.card_excel_text' | t }}</span>
      </a>
      <a class="choice" routerLink="/porumbei/pedigree/manual">
        <span class="ic"><app-icon name="editeaza" [size]="compact() ? 28 : 40" /></span>
        <strong>{{ 'hartie.card_manual' | t }}</strong>
        <span class="muted">{{ 'hartie.card_manual_text' | t }}</span>
      </a>
    </div>
  `,
  styles: `
    :host { display: block; }
    .choices { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
    @media (max-width: 760px) { .choices { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; } }
    .choice { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 12px; min-height: 260px;
      padding: 24px 14px; border: 1.5px solid var(--border-strong); border-radius: var(--radius); background: var(--surface);
      color: var(--text); text-decoration: none; box-shadow: var(--shadow); transition: border-color .15s, transform .15s; }
    @media (max-width: 760px) { .choice { min-height: 220px; padding: 18px 10px; } }
    .choice:hover, .choice:focus-visible { border-color: var(--accent); transform: translateY(-2px); }
    .choice strong { font-size: 1.1rem; }
    .choice .muted { font-size: .92rem; }
    .choice .ic { display: grid; place-items: center; width: 72px; height: 72px; border-radius: 50%; background: var(--surface-2); color: var(--accent); }
    /* Mai mici cu aproximativ 30% (pe „Adaugă”). */
    .compact { gap: 12px; }
    .compact .choice { min-height: 182px; padding: 16px 10px; gap: 8px; }
    @media (max-width: 760px) { .compact .choice { min-height: 160px; padding: 12px 8px; } }
    .compact .choice strong { font-size: .95rem; }
    .compact .choice .muted { font-size: .8rem; }
    .compact .choice .ic { width: 50px; height: 50px; }
  `,
})
export class ImportChoices {
  readonly compact = input(false);
}
