/*
 * Clasamentul lipit (copiat de om de pe columba.ro și lipit în Pigeonrama). Se citește DOAR în telefonul omului: la server
 * pleacă numai rândurile lui (după codul de crescător sau după inelele porumbeilor lui), restul paginii, cu ceilalți
 * crescători, nu iese din telefon. Fără importuri, ca să se poată testa direct cu Node (test/clasament.test.js).
 *
 * Antetul (exemplu: docs/exemple/clasament-columba-lipit.txt):
 *   CLASAMENTUL CONCURSULUI NR. 1 / Organizator: Valcea
 *   CATEGORIA - VITEZA
 *   04.05.2026 - Yablanita
 *   LANSARE:  04.05.2026 8:1        (8:1 = 08:01)
 *   PORUMBEI ANGAJATI:  10023
 * Rândurile (tab-urile pot deveni spații când se copiază de pe telefon):
 *   NR.CRT. NUME PRENUME COD CDC LOCALITATE DISTANTA MATRICOL AN E X ZI H M S T.REAL VIT.MED. PENALIZ. FCI CLS.
 *
 * Portugalia (docs/cercetare/termeni-portughezi.md, „Lista de rezultate lipită”): portalurile FPC
 * (distritais / nacionais .fpcolumbofilia.pt), „Classificação de Pombos nas Provas”:
 *   Prova: 123 - Salamanca   Data: 2026/03/07 12:40   Especialidade: Meio-Fundo   Enviados: 5659
 *   Class. Anilha Sócio Nome Chegada Média [Pontos]
 *   1º 4400016/24 POR 59464 (crescătorul) 14:00:46 1698.269
 * Distanța nu apare: se calculează din viteză × timpul de zbor. Pe portalul districtual ora din antet NU e ora
 * lansării, ci cu 2 ore mai mare (verificat 2026-12-08 pe Sabugal 121, Salamanca 123 și Valencia 904, Lisabona); pe cel
 * național („Resultados por Distrito: Lisboa”, „Prova: 1 - Llíria - Valência  Data: 2026-05-16 06:15  Enviados: 2725”,
 * fără Especialidade, cu coloana Pontos) e chiar ora lansării. Ora lansării se deduce din listă: porumbeii aceluiași
 * sócio au aceeași distanță, deci v1·(t1 − L) = v2·(t2 − L) dă L (mediana perechilor, rotunjită la minut); fără perechi
 * (un singur rând lipit) rămâne ora din antet (minus 2 ore pe portalul districtual).
 * Organizatorul: „Lisboa :: Classificações de Pombos nas Provas” (districtual) → „ACD Lisboa”, clasament districtual;
 * „Resultados por Distrito: Lisboa” (național) → „FPC”, clasament național.
 * La cursele de mai multe zile sosirea are ziua lunii în față („27 21:18:32”). Codul de crescător e numărul de sócio.
 */

export interface PastedRace {
  number: number | null;
  organizer: string | null;
  /** Codul categoriei din Pigeonrama (viteza, semifond, fond, mare-fond, maraton, pui, altele). */
  category: string | null;
  /** AAAA-LL-ZZ */
  date: string | null;
  releasePlace: string | null;
  /** HH:MM:SS */
  releaseTime: string | null;
  entered: number | null;
  /** Clasamentul (club, filiala, zona, national), când lista îl spune (doar la FPC). */
  level?: string;
}

export interface PastedRow {
  place: number;
  name: string;
  code: string;
  /** Inelul, ca în Pigeonrama: RO-25-276971 (MATRICOL 0276971 + AN 2025, fără zerourile din față). */
  ring: string;
  country: string;
  year: number;
  number: string;
  sex: 'M' | 'F' | null;
  day: number;
  /** HH:MM:SS */
  time: string;
  distanceKm: number;
  speed: number | null;
  fci: number | null;
}

export interface Pasted {
  race: PastedRace;
  rows: PastedRow[];
}

const CATEGORIES: [RegExp, string][] = [
  [/^VITEZA/, 'viteza'],
  [/^(DEMIFOND|SEMIFOND|SEMI-FOND)/, 'semifond'],
  [/^(EXTREM|MARE FOND|MAREFOND|MARATON EXTREM)/, 'mare-fond'],
  [/^MARATON/, 'maraton'],
  [/^FOND/, 'fond'],
  [/^(PUI|TINERET)/, 'pui'],
  // Portugheza (Especialidade / Tipo).
  [/^VELOCIDADE/, 'viteza'],
  [/^MEIO[- ]?FUNDO/, 'semifond'],
  [/^GRANDE[- ]?FUNDO/, 'mare-fond'],
  [/^MARATONA/, 'maraton'],
  [/^FUNDO/, 'fond'],
  [/^BORRACHOS/, 'pui'],
];

/** Codurile de țară de 3 litere din listele FPC (POR, ESP, BEL, HOL, ALE …) → codul din Pigeonrama. */
const FPC_COUNTRY: Record<string, string> = {
  POR: 'PT', ESP: 'ES', BEL: 'BE', HOL: 'NL', ALE: 'DV', FRA: 'FR', LUX: 'LU', GBR: 'GB', ITA: 'IT', SUI: 'CH', ROM: 'RO', SER: 'RS', NOR: 'NO', POL: 'PL',
};

// Rândul FPC: locul (1º), inelul NNNNNNN/AA ȚĂRĂ, sócio, numele, sosirea ([ziua ]hh:mm:ss), media (m/min, punct zecimal), [punctele].
const FPC_ROW = /^(\d+)º? (\d{5,7})\.?\/(\d{2}) ([A-Z]{3}) (\d+) (.+?) (?:(\d{1,2}) )?(\d{1,2}):(\d{2}):(\d{2}) (\d+(?:[.,]\d+)?)(?: \d+)?$/;
const seconds = (h: number, m: number, s: number) => h * 3600 + m * 60 + s;

/** Fără diacritice, litere mari (ca în antetul Columba). */
const plain = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();
const two = (n: string | number) => String(n).padStart(2, '0');
const strip = (n: string) => n.replace(/^0+(?=\d)/, '');
const num = (s: string | undefined) => {
  const n = s == null ? NaN : Number(s.replace(',', '.'));
  return Number.isFinite(n) ? n : null;
};

const ROW =
  /^(\d+) (.+?) ([A-Z]{1,4}\d{2,6}) (.+?) (\d{4,7}) (\d{3,8}) (\d{4}) (?:\S )?([MF]) (\d) (\d{1,2}) (\d{1,2}) (\d{1,2}) ([\d.,]+) ([\d.,]+) ([\d.,]+) ([\d.,]+) (\d+)$/;

type FpcRow = PastedRow & { fpc?: true };
const arrivalSeconds = (row: PastedRow) => {
  const [h, m, s] = row.time.split(':').map(Number);
  return seconds(h, m, s) + (row.day - 1) * 86400;
};

/** Ora lansării (secunde de la miezul nopții) din perechile de porumbei ai aceluiași sócio; null fără perechi. */
function fpcRelease(rows: PastedRow[]): number | null {
  const bySocio = new Map<string, PastedRow[]>();
  for (const r of rows) if (r.speed) bySocio.set(r.code, [...(bySocio.get(r.code) ?? []), r]);
  const found: number[] = [];
  for (const list of bySocio.values()) {
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const [a, b] = [list[i], list[j]];
        // Vitezele prea apropiate dau o împărțire nesigură.
        if (Math.abs(a.speed! - b.speed!) < 2) continue;
        found.push((a.speed! * arrivalSeconds(a) - b.speed! * arrivalSeconds(b)) / (a.speed! - b.speed!));
      }
    }
  }
  if (!found.length) return null;
  found.sort((x, y) => x - y);
  return Math.round(found[Math.floor(found.length / 2)] / 60) * 60;
}

/** Citește antetul și toate rândurile din textul lipit. Ce nu se recunoaște rămâne null / se sare. */
export function readPasted(text: string): Pasted {
  const lines = String(text ?? '').split(/\r?\n/);
  const race: PastedRace = { number: null, organizer: null, category: null, date: null, releasePlace: null, releaseTime: null, entered: null };
  const rows: PastedRow[] = [];
  let fpcHeaderTime: number | null = null;
  let fpcDistrictPortal = false;
  for (const raw of lines) {
    const line = raw.replace(/\s+/g, ' ').trim();
    if (!line) continue;
    const up = plain(line);
    let m: RegExpMatchArray | null;
    if ((m = up.match(/CONCURSULUI NR\.? ?(\d+)/))) race.number = Number(m[1]);
    if ((m = line.match(/Organizator: ?(.+)$/i))) race.organizer = m[1].trim();
    if ((m = up.match(/^CATEGORIA ?[-:] ?(.+)$/))) race.category = CATEGORIES.find(([re]) => re.test(m![1].trim()))?.[1] ?? 'altele';
    if (!race.date && (m = line.match(/^(\d{2})\.(\d{2})\.(\d{4}) ?- ?(.+)$/))) {
      race.date = `${m[3]}-${m[2]}-${m[1]}`;
      race.releasePlace = m[4].trim();
    }
    if ((m = up.match(/^LANSARE: ?\d{2}\.\d{2}\.\d{4} (\d{1,2}):(\d{1,2})(?::(\d{1,2}))?/))) race.releaseTime = `${two(m[1])}:${two(m[2])}:${two(m[3] ?? 0)}`;
    if ((m = up.match(/^PORUMBEI ANGAJATI: ?(\d+)/))) race.entered = Number(m[1]);
    // Antetul FPC, pe un rând sau pe mai multe.
    if ((m = line.match(/Prova: ?(\d+) ?- ?(.+?)(?= Data:|$)/i))) {
      race.number = Number(m[1]);
      race.releasePlace = m[2].replace(/\s*\([A-Z]\)$/, '').trim();
    }
    if ((m = line.match(/Data: ?(\d{4})[/-](\d{2})[/-](\d{2})(?: (\d{1,2}):(\d{2}))?/i))) {
      race.date = `${m[1]}-${m[2]}-${m[3]}`;
      fpcDistrictPortal = /Especialidade:/i.test(line);
      if (m[4]) fpcHeaderTime = seconds(Number(m[4]), Number(m[5]), 0);
    }
    if ((m = up.match(/(?:ESPECIALIDADE|TIPO): ?([A-Z -]+?)(?= ENVIADOS| \||$)/))) race.category = CATEGORIES.find(([re]) => re.test(m![1].trim()))?.[1] ?? 'altele';
    if ((m = up.match(/ENVIADOS: ?(\d+)/))) race.entered = Number(m[1]);
    if ((m = line.match(/^(.+?) :: Classifica[cç][oõ]es de Pombos/i))) {
      race.organizer = `ACD ${m[1].trim()}`;
      race.level = 'filiala';
    }
    if (/^Resultados por Distrito: /i.test(line)) {
      race.organizer = 'FPC';
      race.level = 'national';
    }
    if (!race.category && (m = up.match(/^CAMPEONATO NACIONAL DE (\S+)/))) race.category = CATEGORIES.find(([re]) => re.test(m![1]))?.[1] ?? null;
    const r = line.match(ROW);
    if (r) {
      const year = Number(r[7]);
      rows.push({
        place: Number(r[1]),
        name: r[2],
        code: r[3].toUpperCase(),
        ring: `RO-${String(year).slice(2)}-${strip(r[6])}`,
        country: 'RO',
        year,
        number: strip(r[6]),
        sex: r[8] === 'M' ? 'M' : r[8] === 'F' ? 'F' : null,
        day: Number(r[9]),
        time: `${two(r[10])}:${two(r[11])}:${two(r[12])}`,
        distanceKm: Number(r[5]) / 1000,
        speed: num(r[14]),
        fci: num(r[16]),
      });
    }
    const f = line.match(FPC_ROW);
    if (f) {
      const year = 2000 + Number(f[3]);
      const country = FPC_COUNTRY[f[4]] ?? f[4];
      rows.push({
        place: Number(f[1]),
        name: f[6],
        code: f[5],
        ring: `${country}-${f[3]}-${strip(f[2])}`,
        country,
        year,
        number: strip(f[2]),
        sex: null,
        // Ziua sosirii: 1 = ziua lansării; „27 21:18:32” = a câta zi după lansare (ziua lunii din antet).
        day: f[7] && race.date ? Math.max(1, Number(f[7]) - Number(race.date.slice(8)) + 1) : 1,
        time: `${two(f[8])}:${f[9]}:${f[10]}`,
        distanceKm: 0,
        speed: num(f[11]),
        fci: null,
        fpc: true,
      } as PastedRow);
    }
  }
  // FPC: ora lansării dedusă din listă (vezi sus), apoi distanța = viteza (m/min) × minutele de zbor.
  const fpcRows = rows.filter((r) => (r as FpcRow).fpc);
  if (fpcRows.length) {
    const start = fpcRelease(fpcRows) ?? (fpcHeaderTime != null ? fpcHeaderTime - (fpcDistrictPortal ? 2 * 3600 : 0) : null);
    if (start != null && start >= 0) {
      race.releaseTime = `${two(Math.floor(start / 3600))}:${two(Math.floor(start / 60) % 60)}:${two(start % 60)}`;
      for (const row of fpcRows) {
        const flight = arrivalSeconds(row) - start;
        if (row.speed && flight > 0) row.distanceKm = Math.round((row.speed * flight) / 60) / 1000;
      }
    }
    for (const row of fpcRows) delete (row as FpcRow).fpc;
  }
  return { race, rows };
}

/** Cheia de comparare a unui inel (țară, an, număr fără zerouri), ca pe server. */
export const ringKeyOf = (country: string | null, year: number | null, number: string | null) =>
  country && year && number ? `${country}|${year}|${strip(number)}` : null;

/**
 * Doar rândurile omului: cu codul lui de crescător sau cu inelul unui porumbel de-al lui. Restul nu se păstrează.
 * `known` = cheile inelelor porumbeilor lui (ringKeyOf).
 */
export function ownRows(pasted: Pasted, code: string | null, known: Set<string>): PastedRow[] {
  const mine = code ? code.toUpperCase().replace(/\s+/g, '') : null;
  return pasted.rows.filter((r) => (mine && r.code === mine) || known.has(ringKeyOf(r.country, r.year, r.number)!));
}
