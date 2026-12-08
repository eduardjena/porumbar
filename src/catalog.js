import { t } from './i18n.js';
/*
 * Listele predefinite ale fișei porumbelului: rase, culori (cu variantele scrise pe pedigree-uri), culoarea ochilor,
 * stări, criteriile evaluării la mână și tipurile din jurnal. Codurile se salvează în bază; etichetele se afișează.
 */

export const BREEDS = [
  { code: 'voiajor', label: 'Voiajor' },
  { code: 'jucator', label: 'Jucător' },
  { code: 'zburator-inaltime', label: 'Zburător de înălțime' },
  { code: 'rotitor', label: 'Rotitor' },
  { code: 'expozitie', label: 'Porumbel de expoziție (ornamental)' },
  { code: 'carne', label: 'Porumbel de carne' },
  { code: 'alta', label: 'Altă rasă' },
];

// Sinonimele (și cele maghiare, din docs/cercetare/termeni-maghiari.md) includ abrevierile de pe pedigree-uri și clasamente: românești (A, S, G, R, b) și internaționale
// (BB = blue bar, BC = blue check, DC = dark check, PD = pied, GRZ = grizzle). Literele singure se recunosc doar
// când sunt tot textul culorii (altfel „A fost neinelat” ar însemna albastru).
export const COLORS = [
  { code: 'albastru', label: 'Albastru', synonyms: ['albastra', 'albastru cu dungi', 'blue', 'bleu', 'blue bar', 'bb', 'a', 'kek', 'kek szalagos', 'kekszalagos', 'kek csikos', 'k cs',
    'niebieska', 'niebieski', 'niebies', 'nieb',
    'azul', 'azul listado'] },
  { code: 'albastru-brocat', label: 'Albastru brocat', synonyms: ['albastra brocata', 'brocat', 'brocata', 'vilagos kovacsolt', 'jasna nakrapiana'] },
  { code: 'solzat', label: 'Solzat', synonyms: ['solzata', 'cenusiu solzat', 'blue check', 'check', 'bc', 's', 'kek kovacsolt', 'kekkovacsolt', 'k kov', 'kk', 'kek kockas', 'pikkelyes',
    'niebieska nakrapiana', 'niebiesko nakrapiana', 'nakrapiana', 'nakrapiany', 'nakr', 'n nakrap', 'n nakr', 'nieb nakr', 'niebiesko nakr', 'grochowy', 'karpiaty',
    'pedrado', 'pedrada', 'pedrez', 'pedres', 'azul pedrado', 'azul pedrada', 'geschelpt'] },
  { code: 'solzat-inchis', label: 'Solzat închis', synonyms: ['solzata inchisa', 'dark check', 'dark', 'dc', 'sotet kovacsolt', 'skt',
    'ciemna nakrapiana', 'ciemno nakrapiana', 'c nakrap', 'c nakr', 'ciemno nakrap', 'ciem nakr',
    'pedrado escuro', 'pedrada escura', 'pedrado esc', 'pedrada esc'] },
  { code: 'gut', label: 'Gut', synonyms: ['guta', 'g', 'sotet', 'barsonypajzsos', 't mintas', 'ciemna', 'ciemny',
    'veludo'] },
  { code: 'negru', label: 'Negru', synonyms: ['neagra', 'black', 'fekete', 'czarna', 'czarny',
    'negro', 'negra', 'preto', 'preta'] },
  { code: 'pestrit', label: 'Pestriț', synonyms: ['pestrita', 'pestrit alb', 'babos', 'cetkowana',
    'mosqueado', 'mosqueada', 'musquiado'] },
  { code: 'baltat', label: 'Bălțat', synonyms: ['baltata', 'pied', 'pd', 'b', 'tarka',
    // Poloneza: „pstra” e mereu lângă o culoare („niebieska pstra”); formele cu două cuvinte bat culoarea singură.
    'pstra', 'pstry', 'pstrokaty', 'sroczka', 'niebieska pstra', 'nieb pstra', 'n pstra', 'nakrapiana pstra', 'ciemna pstra', 'c pstra',
    'czerwona pstra', 'czer pstra', 'czer pst', 'czarna pstra', 'czarno pstra', 'plowa pstra',
    'malhado', 'malhada'] },
  // Vânăt = albastru cu dungi, culoarea porumbelului sălbatic (utilizatorul, 2026-11-16).
  { code: 'vanat', label: 'Vânăt', synonyms: ['vanata', 'vnata', 'vanat inchis', 'niebieska dzika'] },
  { code: 'rosu', label: 'Roșu', synonyms: ['rosie', 'rosu solzat', 'red', 'mealy', 'r', 'voros', 'hamuvoros', 'fako', 'vorosfako',
    'czerwona', 'czerwony', 'czer', 'czerw', 'rudy', 'plowa', 'plowy',
    'vermelho', 'vermelha'] },
  { code: 'rosu-brocat', label: 'Roșu brocat', synonyms: ['rosie brocata', 'red check', 'voros kovacsolt', 'voroskovacsolt', 'vk',
    'czerwona nakrapiana', 'czerwono nakrapiana', 'czer nak', 'czer nakr', 'czerwono nakr', 'plowa nakrapiana',
    'vermelho pedrado', 'vermelha pedrada'] },
  // Gălbui = roșu diluat; dun = negru diluat, altă culoare (utilizatorul, 2026-11-16).
  { code: 'galbui', label: 'Gălbui', synonyms: ['galbuie', 'galben', 'galbena', 'sarga', 'sargafako', 'zolta', 'zolty',
    'vermelho diluido', 'vermelha diluida'] },
  { code: 'dun', label: 'Dun (maro-cenușiu)', synonyms: ['dun', 'maro cenusiu', 'fumuriu', 'olajszin',
    'preto diluido', 'preta diluida'] },
  { code: 'alb', label: 'Alb', synonyms: ['alba', 'white', 'feher', 'biala', 'bialy',
    'branco', 'branca'] },
  { code: 'tarcat', label: 'Tărcat', synonyms: ['tarcata', 'grizzle', 'gris', 'grizonat', 'grz', 'deres',
    'szpakowata', 'szpakowaty', 'szpak', 'c szpak', 'czerwono szpak', 'czer szp', 'plowo szpak',
    'pigarco', 'pigarca', 'grisalho', 'grisalha'] },
  { code: 'argintiu', label: 'Argintiu', synonyms: ['argintie', 'silver', 'ezust', 'kekfako', 'srebrna', 'srebrny',
    'azul diluido', 'azul diluida'] },
];

export const EYE_COLORS = [
  { code: 'galben', label: 'Galben' },
  { code: 'portocaliu', label: 'Portocaliu' },
  { code: 'rosu', label: 'Roșu' },
  { code: 'perlat', label: 'Perlat' },
  { code: 'visiniu', label: 'Vișiniu (taurin)' },
  { code: 'mixt', label: 'Mixt' },
];

export const STATUSES = [
  { code: 'concurent', label: 'Concurent' },
  { code: 'reproducator', label: 'Reproducător' },
  { code: 'tanar', label: 'Tânăr' },
  { code: 'vandut', label: 'Vândut' },
  { code: 'pierdut', label: 'Pierdut' },
  { code: 'mort', label: 'Mort' },
  { code: 'accidentat', label: 'Accidentat' },
];

export const EVAL_CRITERIA = [
  { code: 'echilibru', label: 'Echilibru' },
  { code: 'musculatura', label: 'Musculatură' },
  { code: 'spate', label: 'Spate' },
  { code: 'aripa', label: 'Aripă' },
  { code: 'penaj', label: 'Penaj' },
  { code: 'ochi', label: 'Ochi' },
  { code: 'bazin', label: 'Bazin' },
  { code: 'caracter', label: 'Caracter' },
];

export const JOURNAL_TYPES = [
  { code: 'nota', label: 'Notă' },
  { code: 'tratament', label: 'Tratament' },
  { code: 'vaccin', label: 'Vaccin' },
  { code: 'antrenament', label: 'Antrenament' },
  { code: 'altele', label: 'Altele' },
];

// Tratamentele și vaccinurile pe tot porumbarul (etichetele vin din i18n: catalog.tratament_*).
export const TREATMENT_METHODS = [{ code: 'apa' }, { code: 'hrana' }, { code: 'pastila' }, { code: 'injectie' }, { code: 'picaturi' }];

export const TREATMENT_TARGETS = [{ code: 'toti' }, { code: 'concurenti' }, { code: 'reproducatori' }, { code: 'tineret' }, { code: 'alesi' }];

// Boli și vaccinuri uzuale, ca sugestii pentru numele tratamentului (fără nume comerciale de medicamente).
export const TREATMENT_SUGGESTIONS = [
  { code: 'tricomonaza' },
  { code: 'coccidioza' },
  { code: 'ornitoza' },
  { code: 'viermi' },
  { code: 'salmoneloza' },
  { code: 'paramixo' },
  { code: 'variola' },
  { code: 'adenovirus' },
  { code: 'paraziti_externi' },
];

// Categoriile concursurilor, ca în antetul clasamentelor („CATEGORIA - VITEZA”).
export const RACE_CATEGORIES = [
  { code: 'viteza', label: 'Viteză' },
  // Columba scrie „Demifond” și „Extrem”; FCI: semifond / mare fond. Codurile rămân cele vechi.
  { code: 'semifond', label: 'Demifond (semifond)' },
  { code: 'fond', label: 'Fond' },
  { code: 'mare-fond', label: 'Extrem (mare fond)' },
  { code: 'maraton', label: 'Maraton' },
  { code: 'pui', label: 'Pui' },
  { code: 'altele', label: 'Altele' },
];

// Clasamentul în care a ieșit porumbelul (același concurs are clasament pe club, filială, zonă și național).
// `short` = cum apare pe pedigree („1e Jud.-197KM-10023P-'26”).
export const RACE_LEVELS = [
  { code: 'club', label: 'Club', short: 'Club' },
  { code: 'filiala', label: 'Filială (județ)', short: 'Jud.' },
  { code: 'zona', label: 'Zonă', short: 'Zon.' },
  { code: 'national', label: 'Național', short: 'Nat.' },
  { code: 'altul', label: 'Altul', short: null },
];

export const codes = (list) => list.map((x) => x.code);

/** Fără diacritice, litere mici, spații simple. „ł” nu se descompune în NFD: se scrie „l” (poloneza: płowa → plowa). */
export const fold = (s) =>
  String(s ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ł/g, 'l')
    .replace(/Ł/g, 'L')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();

// Toate formele unei culori, ca liste de cuvinte; cele mai lungi întâi (ca „albastru brocat” să bată „albastru”).
// Formele mai lungi întâi (ca „albastru brocat” să bată „albastru”, iar „vanat” să bată abrevierea „a”).
const COLOR_FORMS = COLORS.flatMap((c) => [c.label, ...c.synonyms].map((f) => ({ code: c.code, words: fold(f).split(' ') }))).sort(
  (a, b) => b.words.length - a.words.length || b.words.join(' ').length - a.words.join(' ').length,
);
// Penele albe: p.a. / pene albe (ro), wf (en), guias brancas / g.b. / voo branco … (pt, docs/cercetare/termeni-portughezi.md).
const PA = /(^|\s)(p\.?\s?a\.?|pene albe|wf|guias? brancas?|g\.?\s?b\.?|voos? brancos?|asas brancas|penas? brancas?)(?=\s|$)/;

// Japoneza: numele arătate de program, luate din ja.json („ブルーチェック（BC）”): numele cu codul lui din paranteză, apoi
// numele singur (cele lungi întâi). Codul singur (B, S, G …) rămâne cel citit de COLOR_FORMS.
const JAPANESE = /[\u3040-\u30ff\u3400-\u9fff\uff66-\uff9f]/;
const JA_COLORS = COLORS.map(({ code }) => {
  const [name, sign] = fold(t('ja', `catalog.culoare.${code}`).normalize('NFKC')).split(/[()]/);
  return { code, name, sign };
}).sort((a, b) => b.name.length - a.name.length);
const JA_FORMS = JA_COLORS.filter((c) => c.sign).map((c) => ({ code: c.code, words: [c.name, c.sign] }));
const JA_PA = new RegExp(fold(t('ja', 'form.dif_pene_albe')).replace('い', 'い?'), 'g');

/**
 * Culoarea dintr-un text liber de pe pedigree (la `lang` = 'ja', formele de o singură literă — B, S, G … — nu se mai
 * potrivesc nici când textul e doar litera: la japonezi „B” nu e „bătut”; un cod necunoscut rămâne text).
 * „Albastra p.a Consangvina” → { code: 'albastru', pa: true, rest: 'consangvina' }.
 */
export function matchColor(text, { lang } = {}) {
  // „Spa” = solzat cu pene albe (abrevierea culorii lipită de „pa”).
  // În textul japonez, semnele late („（”, „Ｂ”, spațiul lat, katakana îngustă) se aduc la forma obișnuită.
  const ja = JAPANESE.test(String(text ?? ''));
  let s = fold(ja ? String(text).normalize('NFKC').replace(/[、。・]/g, ' ') : text);
  const jaPa = ja && s.search(JA_PA) >= 0;
  if (jaPa) s = s.replace(JA_PA, ' ');
  s = s.replace(/[,;]/g, ' ').replace(/(^|\s)([asgr])pa(?=\s|$)/g, '$1$2 pa');
  const pa = jaPa || PA.test(s);
  s = s.replace(PA, ' ').replace(/[.:!?()"„”]/g, ' ').replace(/\s+/g, ' ').trim();
  const words = s ? s.split(' ') : [];
  for (const form of ja ? [...JA_FORMS, ...COLOR_FORMS] : COLOR_FORMS) {
    if (form.words.length === 1 && form.words[0].length === 1 && (ja || lang === 'ja' || words.length !== 1)) continue;
    for (let i = 0; i + form.words.length <= words.length; i++) {
      if (form.words.every((w, j) => words[i + j] === w)) {
        const rest = [...words.slice(0, i), ...words.slice(i + form.words.length)].join(' ');
        return { code: form.code, pa, rest };
      }
    }
  }
  // Numele japonez singur, scris și în două cuvinte („ブルー チェック”).
  for (const { code, name } of ja ? JA_COLORS : []) {
    for (let i = 0; i < words.length; i++) {
      const n = words[i] === name ? 1 : words[i] + words[i + 1] === name ? 2 : 0;
      if (n) return { code, pa, rest: [...words.slice(0, i), ...words.slice(i + n)].join(' ') };
    }
  }
  return { code: null, pa, rest: words.join(' ') };
}

// Etichetele afișate vin din i18n/ (catalog.<listă>.<cod>); cele de aici rămân pentru citirea textelor românești.
const tr = (lang, group, list) => list.map(({ code }) => ({ code, label: t(lang, `catalog.${group}.${code}`) }));

/** Ce primește interfața (fără sinonime), în limba dată. */
export function publicCatalog(lang = 'ro') {
  return {
    breeds: tr(lang, 'rasa', BREEDS),
    colors: tr(lang, 'culoare', COLORS),
    eyeColors: tr(lang, 'ochi', EYE_COLORS),
    statuses: tr(lang, 'stare', STATUSES),
    evalCriteria: tr(lang, 'evaluare', EVAL_CRITERIA),
    journalTypes: tr(lang, 'jurnal', JOURNAL_TYPES),
    raceCategories: tr(lang, 'concurs', RACE_CATEGORIES),
    raceLevels: tr(lang, 'clasament', RACE_LEVELS),
    treatmentMethods: tr(lang, 'tratament_mod', TREATMENT_METHODS),
    treatmentTargets: tr(lang, 'tratament_cui', TREATMENT_TARGETS),
    treatmentSuggestions: tr(lang, 'tratament_sugestie', TREATMENT_SUGGESTIONS),
  };
}
