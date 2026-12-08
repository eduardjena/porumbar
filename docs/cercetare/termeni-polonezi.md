# Glosar: termenii polonezi folosiți de columbofili (RO → PL)

Cercetare făcută pe 08.12.2026, pentru traducerea aplicației (Pigeonrama) în poloneză cu cuvintele pe care le folosesc crescătorii polonezi, nu cu cele din dicționar, și pentru citirea corectă a inelelor, pedigree-urilor și Excelurilor lor.

## Cum s-a lucrat și cât de sigure sunt datele

**Ce dovezi s-au folosit** (cum scriu oamenii în practică, nu definiții):

- **Regulamentele federației PZHGP** (Polski Związek Hodowców Gołębi Pocztowych, ~43 000 de membri): Regulamin Lotowo-Zegarowy (2025 și versiunea din 2005), Regulamin Organizacyjny, regulamentele Mistrzostwa Polski 2027 (pe categorii și GMP), regulamentul „Konkurs Redakcji” 2008 (cu lista oficială de culori).
- **Documente ale oddziałów (filialelor)**: formulare „Spis gołębi” (lista porumbeilor pentru sezon), tabele de culori cu abrevieri și coduri, regulamente de campionat locale.
- **Liste de rezultate reale** („Lista konkursowa”) ale unui oddział, ale unei secții și lista națională din PZHGP.online.
- **Pedigree-uri poloneze reale** (PDF-uri de licitație pe mc-auctions.com, făcute cu programul polonez „Hodowla 2000 v4”) și pagina de licitații aukcje.supergolab.pl.
- **Anunțuri de porumbei rătăciți / pierduți** (gieldagolebi.pl) și de vânzare (mojegolebie.pl, OLX): aici se vede cum scriu crescătorii inelul „pe fugă”.
- **Programe poloneze** (site-urile Hodowla 3000, Moje Asy, PDG app, Pidgree, AS-Soft Golebie, mojegolebie.pl) și traducerea poloneză a Pigeon Planner (Launchpad).
- **Standardul CLDR** (prin `Intl` din Node) pentru date, numere, plural.

**Ce nu s-a putut verifica:**

- Forumurile mari (zloteskrzydlo.pl, igolebie.pl) nu răspundeau sau aveau pagina ștearsă; de acolo am doar fragmente din rezultatele căutării.
- Sistemul PZHGP.online cere cont pentru tot în afară de listele publice; formatul „CSV dla PZHGP.online” nu l-am văzut.
- Nu am găsit niciun inel real din perioada veche cu numărul okręgului (anii '90), doar exemplul din regulament.
- Motorul de căutare a fost slab pe poloneză; unele lucruri (ex. „mazana”, „żółtaczka”) au rămas neconfirmate.

**Cum se citesc marcajele din tabele:**

- **[confirmat]**: cuvântul apare scris de crescători, de PZHGP sau de un program polonez în sursa din link.
- **[parțial]**: apare în sursă, dar sensul e dedus din context sau sursa e slabă (fragment de căutare, site de sfaturi).
- **presupunere**: nu am găsit dovadă scrisă; vine din cunoștințe generale și trebuie verificat cu un crescător polonez.

> **Pe scurt pentru traducere**
>
> 1. **Crescătorul e `hodowca`** (federația, regulamentele, toate programele). `Gołębiarz` e cuvântul familiar, de „breaslă”; în interfață folosiți `hodowca`.
> 2. **Sexul: `samiec` / `samica`** (diminutiv afectuos: `samczyk` / `samiczka`). În listele oficiale coloana `Płeć` are **`1` = samiec, `0` = samica**; regulamentul PZHGP scrie și **`1:0` / `0:1`**.
> 3. **Culoarea se numește `barwa`** (nu `kolor`) și are o **listă oficială PZHGP** de 23 de valori, toate la feminin (`niebieska`, `niebieska nakrapiana`, `ciemna`, `płowa`, `szpakowata` …). `pstra` (bălțat) și `nakrapiana` (solzat) **nu stau niciodată singure**.
> 4. **Inelul (`obrączka rodowa`) are ordinea țară – unitate – an – număr**: `PL-0105-06-9752`. Unitatea e **oddziałul** (filiala), nu secția. Inelele vechi au în aceeași poziție numărul okręgului din 2 cifre (`PL-01-96-123456`), deci **prima grupă e mereu unitatea, a doua anul**.
> 5. **La concursuri vocabularul e propriu**: `lot` (cursa), `konkurs` (un porumbel clasat în primele 20 %), `lista konkursowa`, `coef.`, `prędkość` în **m/min**, `odległość` în **metri**, `koszowanie` (îmbarcarea).
> 6. **Toate programele poloneze îi spun utilizatorului „ty”.** Recomandare: „ty” cu imperativ pe butoane și forme impersonale în mesaje.

---

## 1. Vocabular de bază

### 1.1 Porumbelul, crescătorul, porumbarul

| Română (aplicație) | Poloneză, cum scriu crescătorii | Alternative / note | Sursă / stare |
|---|---|---|---|
| porumbel voiajor | **gołąb pocztowy** (pl. **gołębie pocztowe**) | „pocztowiec” nu l-am văzut scris | [confirmat] numele federației, [S1], [S17] |
| porumbel (în text) | **gołąb**, pl. **gołębie**; genitiv plural **gołębi** | feminin rar: *gołębica* (doar în Pigeon Planner, ca „hen”, greșit) | [confirmat] peste tot |
| porumbel de concurs (zburător) | **lotnik** (pl. **lotniki**); gołębie **lotowe** | „Lotnik” e și titlul pentru cel mai bun porumbel („1. Lotnik Okręgu”) | [confirmat] [S13], [S17], [S19] („Rasa: Lotowe”, „Super lotniki”) |
| reproducător | gołąb **rozpłodowy**; pl. gołębie **rozpłodowe**; secția de reproducție: **rozpłód**; „gołębnik rozpłodowy” | | [confirmat] [S15] („gołębniku rozpłodowym”), [S19] („pary rozpłodowe”) |
| columbofil (crescător) | **hodowca** (pl. **hodowcy**) | **gołębiarz** = familiar, de breaslă (în nume de site-uri, în vorbire); „miłośnik gołębi” = amator | `hodowca`: [confirmat] [S1], [S9], toate programele; `gołębiarz`: [parțial] (folosit de site-uri ca golebie.net, „praktyka hodowlana gołębiarza”) |
| crescătorul care a crescut porumbelul (pe pedigree) | **hodowca** | pe pedigree e doar numele, sub inel, fără etichetă | [confirmat] [S15] |
| proprietar | **właściciel** | actul de proprietate: **karta własności** (cardul inelului) | [confirmat] [S1], [S3] |
| porumbar (clădirea) | **gołębnik** | adresa porumbarului: „adres gołębnika”; coordonatele: „współrzędne geograficzne gołębnika” | [confirmat] [S1], [S9] |
| crescătoria / efectivul (colecția utilizatorului) | **hodowla** („adres hodowli”, „likwidacja hodowli”, „Top Hodowle”) | **stado** = stolul, în context veterinar; lista oficială pe sezon: **spis gołębi** | `hodowla`: [confirmat] [S9], [S17], [S19]; `stado`: [confirmat] [S27]; `spis`: [confirmat] [S1], [S9] |
| sportul columbofil | **hodowla i loty gołębi pocztowych**; **sport gołębiarski**; verbul „a concura cu porumbei”: **lotować** | „lotowanie” | `lotować`: [confirmat] [S1] („lotować gołębiami”), [S19] |

### 1.2 Sexul și vârsta

| Română | Poloneză | Abrevieri / note | Sursă / stare |
|---|---|---|---|
| sex | **płeć** | în tabele coloana se scrie și doar **P** | [confirmat] [S9] |
| mascul | **samiec**; diminutiv **samczyk** | **1** în coloana Płeć; **1:0**; ♂ | [confirmat] [S6] („samiec 1:0”), [S7], [S9] („1 samiec”), [S15] |
| femelă | **samica**; diminutiv **samiczka** | **0** în coloana Płeć; **0:1**; ♀ | [confirmat] [S6] („samica 0:1”), [S7], [S9] („0 samica”), [S18] („samiczka niebieska”) |
| scrieri prescurtate | `1,0` / `0,1` (notație de crescători de păsări); `S`, `Sa` | | `1,0`/`0,1`: **presupunere** (notația germană/poloneză de la păsări de curte, nevăzută la voiajori); `S`/`Sa`: **presupunere**, nevăzute |
| pui (porumbel din anul curent) | **młode** (gołębie młode = „w roku urodzenia”); „tegoroczne młode” | | [confirmat] [S1], [S19] |
| porumbel de un an | **roczny**, pl. **roczne**; substantiv **roczniak** | | [confirmat] [S6] („samczyki roczne, tzw. roczniaki”), [S13] |
| porumbel adult / bătrân | **dorosły**, pl. **dorosłe** (termenul oficial); **stare** (pe unele liste) | veteran: **weteran** / **weteranka** | [confirmat] [S1] („gołębi dorosłych”), [S11] („gołębi starych”), [S6] |
| anul inelului | **rocznik** („rocznik 2023”, „Rocznik zawsze dwie cyfry”) | și simplu **rok** | [confirmat] [S1], [S19] |

### 1.3 Reproducție

| Română | Poloneză | Note | Sursă / stare |
|---|---|---|---|
| pereche | **para** (pl. **pary**); „para rozpłodowa” | | [confirmat] [S19] |
| împerechere | **parowanie** (substantiv), „łączyć w pary” | „kojarzenie” = termen zootehnic | `parowanie`: [confirmat] [S22]; „łączysz w pary”: [confirmat] [S21]; `kojarzenie`: presupunere |
| văduvie (widowhood) | **wdowieństwo** („metoda / system wdowieństwa”); masculii pe văduvie: **wdowcy**; varianta „wdowieństwo totalne” | sistemul clasic, cu cuib: **system naturalny** | `wdowcy`: [confirmat] [S19] („Młode po wdowcach”); `wdowieństwo`: [parțial] [S31] (site veterinar) |
| cuibărit / rundă de ouă | **lęg** (pl. **lęgi**) | | [parțial] (site de sfaturi), dar cuvântul e uzual |
| ou / ouă | **jajo**, **jajko** (pl. **jaja**, **jajka**) | ouă depuse: „złożone”; ou fecundat: **zalężone** | `jajko … złożone / wyklute`: [confirmat] [S26]; `zalężone`: presupunere |
| ecloziune | **wyklucie** („wykluty”, „wykluć się”) | data: „data wyklucia” | [confirmat] [S26] („Wykluty”); „data wyklucia”: presupunere |
| inelare | **obrączkowanie** („zaobrączkować gołębia”) | la ziua 6–8 | [confirmat] [S1] („zaobrączkowane”), [S20] |
| mirarea (candling) | **prześwietlanie jaj** | | presupunere |
| doici (foster) | **mamki** („pary do podkładania na mamki”); acțiunea: **podkładanie** (jaj / młodych) | | [parțial] (fragment de căutare, site de crescător) |
| înțărcare | **odsadzenie** | | [parțial] |

### 1.4 Genealogie

| Română | Poloneză | Note | Sursă / stare |
|---|---|---|---|
| pedigree | **rodowód** (pl. **rodowody**) | | [confirmat] [S19], [S21], [S22], [S23], [S26] |
| tată / mamă | **ojciec** / **matka** | pe pedigree: „Ojciec:” urmat de inel | [confirmat] [S15], [S17] |
| bunic / bunică | **dziadek** / **babcia** | pe pedigree: „Dziadek PL-DE-19-…” | `dziadek`: [confirmat] [S15]; `babcia`: presupunere (forma uzuală) |
| fiu / fiică | **syn** / **córka** | „Syn Olimpijki”, „Córka …” | [confirmat] [S15] |
| nepot / nepoată / strănepot | **wnuk** / **wnuczka** / **prawnuk** | | [confirmat] [S15] |
| frate / soră | **brat** / **siostra** | „pełny brat” (full brother) | `brat`, `siostra`: [confirmat] [S15]; „pełny brat”: presupunere |
| frați (toți) / frați vitregi | **rodzeństwo** / **pół rodzeństwo** | | [confirmat] [S15] („pół rodzeństwo”) |
| strămoși | **przodkowie** | | presupunere |
| linie de sânge | **linia** („z linii …”, „linia …”) | „szczep” = tulpină, nevăzut la voiajori | `linia`: [confirmat] [S15], [S17], [S29]; `szczep`: presupunere |
| consangvinizare | **inbred** (împrumut, adjectiv și substantiv: „Inbred – córka …”, „inbred HET WONDER”) | științific: **chów wsobny**; coeficientul: „współczynnik inbredu” | `inbred`: [confirmat] [S15], [S17]; restul: presupunere |
| as (porumbel-as) | **As** (pl. **Asy**): „1. As Oddziału”, „8. As Polski” | și **Lotnik** („1. Lotnik Okręgu”); olimpic: **Olimpijczyk / Olimpijka** | [confirmat] [S15], [S17] |
| origine / proveniență | **pochodzenie** | | [confirmat] [S21] |

### 1.5 Organizația (ierarhia PZHGP)

De sus în jos: **Zarząd Główny** (conducerea națională) → **Okręg** (district, abreviat pe liste cu 3 litere, ex. `ZGO`, `SZC`) → **Rejon lotowy** (grupare de filiale pentru curse) → **Oddział** (filiala, cu număr din 3 cifre, ex. `0105` pe inel) → **Sekcja** (secția, unitate ajutătoare a filialei). Există și **Strefa** (zonă) la Lotul Național [S1], [S3], [S12].

| Română | Poloneză | Note | Sursă / stare |
|---|---|---|---|
| filială / club (cel de pe inel) | **oddział** (abreviat **oddz.**) | **Atenție:** raportul nostru despre inele spunea „secția (oddział)”; corect: oddział = filiala, sekcja = subdiviziune a ei | [confirmat] [S1], [S3] |
| secție | **sekcja** | | [confirmat] [S1], [S3] |
| district | **okręg** | | [confirmat] [S1], [S3] |
| număr de crescător | **komputerowy numer hodowcy**, „Nr komp. hod.” | | [confirmat] [S9] |
| fișa / cardul inelului | **karta własności** (și „karta tożsamości”); duplicat: **duplikat karty własności** | | [confirmat] [S1], [S3] |
| campionat | **mistrzostwo**; național: **Mistrzostwo Polski (MP)**; general: **Generalne Mistrzostwo Polski (GMP)** | titluri: **Mistrz**, **Wicemistrz** (scris și „Vice-Mistrz”), **Przodownik** (clasat după primii 3), **Supermistrz** | [confirmat] [S4], [S5], [S13], [S15] |
| porumbel rătăcit (venit la tine) | **przybłąkany** („gołąb przybłąkany”) | pierdut: **zaginiony**, „zaginął” | [confirmat] [S3], [S18] |

### 1.6 Concursuri (*loty*)

| Română | Poloneză | Abrevieri | Sursă / stare |
|---|---|---|---|
| cursă / concurs | **lot** (pl. **loty**); de concurs: **lot konkursowy**; de antrenament: **lot ćwiczebny** | | [confirmat] [S1] |
| premiu / clasare | **konkurs** = un porumbel clasat în primele 20 % (sau 25 / 33 %) ale listei; „zdobyć konkurs” | `kon.`, `konk.` („5/5 kon.”) | [confirmat] [S1], [S15] |
| listă de rezultate | **lista konkursowa** | | [confirmat] [S1], [S10] |
| baza (procentul premiat) | **baza 1:5** (20 %), 1:4 (25 %), 1:3 (33 %) | „Koniec konkursu – baza 1 : 5” | [confirmat] [S1] |
| coeficient | **coefficient**, scris **Coef.** / **coef.**; regulamentul: „wykładnik wydajności lotowej gołębia (coefficientów)”; și **koeficjent** | formula văzută pe liste: loc × 1000 / porumbei lansați | [confirmat] [S4], [S6], [S10]; formula: [parțial] (calculată din [S10], [S11]; lista națională pare plafonată la 5000 de porumbei [S12]) |
| puncte | **punkty** (pl.), „punkty do GMP”: primul porumbel ia 40 / 60 / 80 de puncte, apoi scade cu 20 % | `pkt`, `p.` | [confirmat] [S5], [S11] |
| serie / porumbei desemnați | **seria**; „gołębie seryjne”; desemnarea: **typowanie** (10 porumbei, primii 5 iau puncte) | coloana `S` / `Ser.` | [confirmat] [S5], [S9] |
| km de premii | **konkursokilometry**, prescurtat **kkm** | | [confirmat] [S6], [S13] |
| viteză | **prędkość** (pe liste și „szybkość”) | **m/min**, cu 2 zecimale | [confirmat] [S1], [S10] |
| distanță | **odległość** | pe liste **în metri**: „Odl. [m]”, „227 877” | [confirmat] [S1], [S10], [S12] |
| loc de lansare | **miejsce wypuszczenia** (pe liste: „miejscowość”); ora: **godzina wypuszczenia** | | [confirmat] [S10], [S12] |
| sosire / ora sosirii | **przylot**, „T. przylotu”, „godzina przylotu” | | [confirmat] [S10], [S11] |
| constatare (la ceas) | **konstatowanie** („konstatować gołębie”) | | [confirmat] [S1] |
| ceas | **zegar**; electronic: **ESK** (Elektroniczny System Konstatowania) | | [confirmat] [S1] |
| inel de cauciuc / electronic | **obrączka kontrolna** (gumowa) / **obrączka elektroniczna** | | [confirmat] [S1] |
| îmbarcare (coșare) | **koszowanie** („koszować gołębie”); locul: **punkt wkładań** | | [confirmat] [S1], [S4] |
| porumbei trimiși / clasați (coloană) | **W-K-S** = włożone – konkursy – seryjne; „Włoż.-Konk.” | | [confirmat] [S12] (W, K); S = seria: [parțial] [S10] |
| categoriile de distanță | **kat. A** 95–420 km (krótki dystans), **kat. B** 285–630 km (średni), **kat. C** > 475 km (długi), **kat. M** > 700 km (Maraton); **kat. D** = A + B + C (local) | | [confirmat] [S4], [S13] |
| Lot național | **Lot Narodowy** (ex. Bruksela) | | [confirmat] [S12] |
| curse de porumbar comun (one loft) | **MWG – Międzynarodowe Wspólne Gołębniki**; „Wspólny Gołębnik” | | [confirmat] [S21] |

Notă: limitele categoriilor poloneze **se suprapun** (B începe la 285 km, C la 475 km) și nu corespund categoriilor românești. În aplicație traduceți numele categoriilor românești, păstrați limitele noastre.

### 1.7 Sănătate, jurnal, vânzare, stare

| Română | Poloneză | Note | Sursă / stare |
|---|---|---|---|
| vaccinare | **szczepienie** (pl. **szczepienia**) | obligatorie pentru curse contra **paramyksowirozy** (PMV-1), cu adeverință de la medicul veterinar; pe formularul „Spis”: „Nazwa szczepionki, seria” | [confirmat] [S9], [S27] |
| tratament | **kuracja**, **leczenie**; medicamente: **leki** | | [parțial] |
| paramixoviroză | **paramyksowiroza** (PMV) | | [confirmat] [S27] |
| salmoneloză | **salmonelloza**; popular **paratyfus** | | [parțial] |
| tricomonoză | **trichomonadoza** (medical: rzęsistkowica); popular poate „żółtaczka” | | `trichomonadoza`: [parțial]; „żółtaczka”: **presupunere** neconfirmată |
| coccidioză | **kokcydioza** | | [parțial] |
| ornitoză | **ornitoza** / **chlamydioza** | | [parțial] |
| observații / note | **uwagi** (coloană pe formulare); notă: **notatka**; **opis** | | [confirmat] [S9], [S22] |
| vânzare / de vânzare | **sprzedaż**, „sprzedam” (anunț), **sprzedany** (vândut) | licitație: **aukcja**, **licytacja**; preț de pornire „od 220,00 zł” | [confirmat] [S17], [S19], [S26] |
| transfer de proprietate | **zmiana właściciela**; practic se dă **karta własności** | | presupunere (karta własności e [confirmat]) |
| stări: vândut / pierdut / mort | **sprzedany** / **zaginiony** / **padł** (pentru animale) | Pigeon Planner scrie „Zmarł” (formă pentru oameni) și „Zaginoł” (greșit) | `sprzedany`: [confirmat]; `zaginiony`: [confirmat] [S18]; `padł`: presupunere (forma corectă pentru animale) |

---

## 2. Culorile (*barwy upierzenia*)

Context:

- PZHGP are o **listă închisă de culori**. Regulamentul „Konkurs Redakcji” cere „pełne określenie barwy upierzenia, bez skrótów i nazwy potocznej (gwarowej)”, adică numele complet, fără abrevieri și fără nume populare [S6].
- Numele sunt **la feminin** (se acordă cu „barwa”): `niebieska`, `ciemna nakrapiana`. În anunțuri apar la masculin când se acordă cu „gołąb / samiec” (`niebieski`, `nakrapiany`) [S18], [S29].
- **`pstra` (bălțat, cu pene albe) și `nakrapiana` (solzat) nu pot sta singure**, se combină cu culoarea de bază: `niebieska pstra`, `czerwona nakrapiana` [S6], [S7], [S8].
- Pe listele de sezon culoarea se scrie ca **abreviere** sau ca **cod numeric** („Kod barwy”), din tabelul programului de filială. **Codurile diferă de la un okręg la altul** (vezi mai jos), deci un număr singur nu se poate citi fără tabel.

| Română (aplicație) | Poloneză (oficial PZHGP) | Abrevieri văzute | Sursă / stare |
|---|---|---|---|
| Albastru (blue bar) | **niebieska** | `niebies.`, `nieb.` | [confirmat] [S6], [S7], [S8], [S15] |
| Solzat (blue check) | **niebieska nakrapiana** | `n.nakrap`, `n-nakrap`, `nieb.nakr.`, `niebiesko-nakr.`, `NIEB.-NAKR.`; popular: **grochowy**, **karpiaty** | [confirmat] [S6], [S7], [S8], [S9]; `nieb.nakr.`: [parțial] [S28]; *grochowy / karpiaty* = nume populare interzise de regulament [S6], văzute și în anunțuri („czerwony grochowy”) [S18] |
| Solzat închis (dark check) | **ciemna nakrapiana** | `c.nakrap`, `c-nakrap`, `c.nakr.`, `ciemno-nakrap.`, `CIEM.-NAKR.` | [confirmat] [S6], [S7], [S8], [S9]; `c.nakr.`: [parțial] (anunț din rezultatele căutării) |
| Gut (velvet / T-pattern) | **ciemna** | `ciemna` | [confirmat] ca nume [S6], [S7]; că „ciemna” = gut: [parțial] (dedus: e între „ciemna nakrapiana” și „czarna”) |
| Negru | **czarna** | `czarna`, `czar.` | [confirmat] [S6], [S7] |
| Bălțat (pied) | **pstra** + culoarea de bază: `niebieska pstra`, `ciemna pstra`, `czerwona pstra`, `czarna pstra` | `n.pstra`, `n-pstra`, `c.pstra`, `czer.pst`, `czar.pst`, `nakr.pst`, sufixul `-pstra`; popular: *pstrokaty*, *sroczka*, *szek*, *mewka* | [confirmat] [S6], [S7], [S8]; numele populare: [confirmat] ca interzise în [S6] (fragment de căutare) |
| Remige albe (white flight) | **białe lotki** (lotki = penele mari de zbor) | | [parțial] [S18] (anunț: „niebieski białe lotko”) |
| Roșu (red) | **czerwona** | `czerwona`, `czer.`, `czerw.`; popular **rudy** | [confirmat] [S6], [S7], [S15]; `rudy`: [confirmat] [S18] („młody rudy nakrapiany”) |
| Roșu brocat (red check) | **czerwona nakrapiana** | `czer.nak`, `czer-nak`, `czerwono-nakr.`, `CZER.-NAKR.` | [confirmat] [S6], [S7], [S8], [S9] |
| Roșu cu dungi (mealy) | **płowa** | `płowa`, `pł.` | [confirmat] ca nume [S6], [S7], [S8]; că „płowa” = mealy: [parțial] (pe forum se discută „czerwony nakrapiany” vs „płowy nakrapiany” [S28]) |
| Roșu brocat deschis | **płowa nakrapiana** | `płowa.na` | [confirmat] doar în tabelul din Białystok [S7] |
| Tărcat (grizzle) | **szpakowata** (de la *szpak*, graur); în tabele și **szpak** | `szpak`, `c.szpak` (ciemna szpak), `czer.szp` / `czerwono-szpak` (czerwono-szpakowata), `płowa.sz` / `pł-szp.` | [confirmat] [S6], [S7], [S8], [S18] („Przybłąkany Szpak”) |
| Alb | **biała** | `biała`, `biała.sz`, `biała.ps` | [confirmat] [S6], [S7] |
| Argintiu (silver) | nu e pe lista PZHGP; la porumbeii de expoziție: **srebrna**; unii spun „niebiesko-płowa” | | **presupunere** pentru voiajori; `srebrne`: [parțial] (standard de expoziție, fragment de căutare) [S34] |
| Dun | nu e pe lista PZHGP; la rase de expoziție: **kawowa** (cafenie) | | **presupunere** ([S34] e despre porumbelul pawik, nu voiajor) |
| Gălbui (yellow / dilute) | nu e pe lista PZHGP; în standarde: **żółta** | | **presupunere** |
| (fără echivalent) | **nietypowa** (culoare atipică) | `nietyp.` | [confirmat] [S7] |
| (sens neclar) | **mazana / mazany** („płowa mazana”, „nakrapiany, mazany, pstry”) | | [parțial] [S29]: apare pe pedigree-uri și în anunțuri, sensul nu l-am găsit. Poate „pătat / mânjit”. De întrebat |

**Tabelul „zalecana przez PZHGP”** (recomandat de PZHGP, folosit de mai multe filiale [S8], [S9]): 01 niebieska, 02 niebiesko-nakr., 03 ciemno-nakrap., 04 ciemna, 05 czarna, 06 czerwono-nakr., 07 czerwona, 08 płowa, 09 biała, 10 szpakowata, 11 niebiesko-pstra, 12 nieb-nakr-pstra, 13 ciem-nakr-pstra, 14 ciemno-pstra, 15 czarno-pstra, 16 czer-nakr-pstra, 17 czerwono-pstra, 18 płowo-pstra, 19 szpak-pstra, 20 czerwono-szpak, 21 czer-szp-pstra, 22 płowo-szpak, 23 pł-szpak-pstra.

**Tabelul din Okręg Białystok (din 2012)** are **alte numere** pentru aceleași culori: 1 niebieska, 2 niebieska nakrapiana, 3 niebieska pstra, 5 szpak, 6 ciemna nakrapiana, 7 ciemna, 11 czarna, 12 nietypowa, 13 czerwona, 20 płowa, 23 biała [S7]. Deci „Kod barwy 7” e „czerwona” într-un loc și „ciemna” în altul.

**Pe pedigree-uri cu porumbei din import** rămân numele străine („Blau”, „Blauwe” …) sau sunt traduse în poloneză („Niebieska”, „Niebieska Pstra”) [S15], [S16]. Atenție: pe un pedigree făcut în Polonia, porumbei belgieni apar ca „Niebieska Pstra”; e posibil ca unii crescători să folosească „pstra” și pentru solzat, nu doar pentru bălțat (de verificat).

---

## 3. Culoarea ochilor (*oko*)

Pe pedigree-urile și listele văzute **nu există un câmp pentru ochi**. Subiectul există doar ca **„teoria oka”** (teoria ochiului), discutată pe forumuri.

| Română | Poloneză | Sursă / stare |
|---|---|---|
| culoarea ochilor | **kolor oka** / **barwa oka**; irisul: **tęczówka** | [parțial] [S30] |
| semnul ochiului / teoria ochiului | **teoria oka** | [parțial] [S30] |
| galben / portocaliu | **żółte** / **pomarańczowe** („pomarańczowy (żółty)”) | [parțial] [S30] |
| perlat | **perłowe**; ochi perlat foarte deschis: **glazer** / „rybie oko” (⟵ DE *Glasauge*) | [parțial] [S30] |
| roșu / vișiniu | **czerwone** / **ciemnoczerwone** | [parțial] [S30] (standardul de rasă: „od pomarańczowego do ciemnoczerwonego”) |
| mixt | **mieszane** | presupunere |

---

## 4. Cum arată un pedigree polonez

Pedigree-urile văzute sunt **făcute cu programe** (cel mai des „Hodowla 2000 v4”, numele apare în colțul de jos) [S15], [S16]. Am văzut și fișe în engleză făcute de crescători polonezi pentru licitațiile internaționale.

- **Titlul:** pe fișele din „Hodowla 2000” **nu e scris „RODOWÓD”**; antetul e blocul crescătorului. Cuvântul **rodowód** e însă cel folosit peste tot (anunțuri: câmpul „Rodowód”; programe: „Rodowód”) [S19], [S21], [S26]. Pentru aplicație titlul „RODOWÓD” e firesc.
- **Antetul** (sus): numele crescătorului, adresa (cod poștal + localitate), telefonul, emailul, site-ul; în dreapta lista de **titluri**: „Mistrz Okręgu … kat. „C” 2009r.”, „II-Vicemistrz Okręgu …”, „VIII-Przodownik Region …”, „1. Lotnik Okręgu …”, „Mistrz Region III … kat: A 2021” [S15], [S16].
- **Ordinea arborelui:** porumbelul în stânga, apoi părinții, bunicii, străbunicii spre dreapta; tatăl sus, mama jos [S15].
- **La fiecare porumbel**, pe rânduri separate: **inelul** (`PL-0452-17-1127`), **numele** între ghilimele poloneze („Wnuk …”, adică „nepotul lui …”), **numele crescătorului**, **culoarea** cu majusculă („Niebieska”, „Ciemna Pstra”, „Niebieska Nakrapiana”), apoi textul liber cu descrierea și rezultatele [S15].
- **Sexul** e scris doar la porumbelul principal, sub culoare: **„Samiec”** / **„Samica”** [S15]. La strămoși sexul rezultă din poziție.
- **Rezultatele pe pedigree** se scriu în mai multe feluri:
  - `1/1186 - 369 km` = locul 1 din 1186 de porumbei, cursa de 369 km [S15];
  - `4*/ 990 p Minden 742 km` = locul 4 din 990 de porumbei („p” = porumbei), locul de lansare, distanța [S16];
  - `1. 1618p. - (556 km)` [S15];
  - `5/5 kon. kat. „F” - 32,68 coef.` = 5 premii din 5 curse, categoria F, suma coeficienților [S15];
  - `1. As Oddziału`, `3. AS Okręgu kat. „C”`, `8. As Polski`, `1. Nat. Bourges na 60.059 g.` („g.” = gołębi) [S15].
- **Anii** apar ca „2014r.” (cu „r.” = rok) [S15]; datele pe liste: `08.09.2024` [S10].

---

## 5. Inelele (*obrączki rodowe*)

### 5.1 Ce spune PZHGP

- Inelul PZHGP are scris: **simbolul PL, numărul filialei (oddział), anul (rocznik), numărul inelului** și marca înregistrată; **culoarea inelului de plastic se schimbă în fiecare an** [S3].
- Cum se scrie inelul pe liste (maximum **15 caractere**) [S1]:
  - **actual:** țara – **numărul filialei** – anul „zawsze dwie cyfry” – numărul: `PL-123-01-1234`;
  - dacă nu încape în 15 caractere, **se scoate cratima dintre țară și filială**: `PL123-01-12345`;
  - **vechi, cu numărul okręgului:** țara (**RP** sau PL) – okręg „zawsze dwie cyfry” – an – număr: `PL-01-96-123456` (deci **01 = okręgul, 96 = anul 1996**);
  - **inele speciale:** simbolul după țară: `PL-DE-00-123456` (**DE = DERBY**, nu Germania);
  - **fără filială / okręg:** `PL-11-1234567`.
- Regulamentul din 2005 cerea filiala **cu zero în față** (`PL-0123-01-1234`, `PL0123-01-12345`) și numea aceste inele „nowe” [S2]. Pe inel filiala e scrisă pe 4 cifre cu 0 în față [S20], [S15].
- **Când s-a schimbat de la okręg la oddział:** documentele nu spun. În 2008 apar în rezultatele naționale inele cu filială din 2003 (`PL-0324-03-1061`) [S14], iar exemplul din 2005 e din 2001. **Presupunere:** inele cu okręg până pe la 2000, cu oddział de pe la 2001.
- **Atenție:** forma cu **2 cifre în față nu înseamnă mereu inel vechi**. În rezultatele GMP 2008 apar inele din 2002–2008 cu filiala scrisă scurt: `PL-01-05-10124`, `PL-02-04-11142`, `PL-03-03-3024` [S14]. În toate formele, **prima grupă e unitatea (okręg sau oddział), a doua e anul**.
- **Sexul nu e marcat pe inel**; se scrie separat (coloana Płeć, „samiec”/„samica” după inel). Nu am găsit litere de sex lipite de inel, ca la germani.
- **Inelele porumbeilor de rasă (expoziție)** nu sunt ale PZHGP. Un fragment de forum descrie forma `PL 12 09 K 557 Ee` (țara, mărimea inelului, anul, litera seriei, numărul, „Ee” = valabil la expoziții europene) [S33]: [parțial], de verificat.

### 5.2 Exemple reale (inelele porumbeilor nu sunt date personale)

| Inel, cum e scris | Ce arată | Sursă |
|---|---|---|
| `PL-0424-18-1062` | forma actuală, filiala pe 4 cifre, număr de 4 | [S15] |
| `PL-0452-17-1127` | idem | [S15] |
| `PL-0493-20-11527` | număr de 5 cifre | [S16] |
| `PL-0167-17-20360` | număr de 5 cifre | [S16] |
| `PL-0346-26-14762`, `PL-0190-26-7812`, `PL-0498-26-3658` | inele din 2026, la licitație | [S17] |
| `PL-043-06-6344`, `PL-053-14-1944` | filiala pe 3 cifre, fără zero | [S15], [S16] |
| `PL-076-05-10710`, `PL-057-06-8564`, `PL-075-05-107` | 3 cifre, număr de 3–5 | [S14] |
| `PL-0324-03-1061`, `PL-0194-03-1262` | 4 cifre deja în 2003 | [S14] |
| `PL-01-05-10124`, `PL-02-04-11142`, `PL-03-03-3024` | unitate pe 2 cifre, ani 2003–2005 | [S14] |
| `PL-DE-19-612962`, `PL-DE-19-612956` | inel Derby | [S15] |
| `PL-025-23-1668` | 3 cifre, în rezultatele FCI | [S35] |
| `PL-2011-96798` | an pe 4 cifre, fără filială (sau greșeală de tastare) | [S15] |
| `PL-01-96-123456`, `PL-123-01-1234`, `PL123-01-12345`, `PL-DE-00-123456`, `PL-11-1234567` | exemplele din regulament | [S1] |
| `PL-0123-11-1234` | exemplul de pe un formular „Spis” | [S9] |

### 5.3 Cum scriu crescătorii inelul „pe fugă”

Din anunțurile de porumbei rătăciți și pierduți [S18] (scrise de crescători și de oameni obișnuiți):

- **Cu spații, fără cratime:** `PL 0147 19 544`, `Pl 0411 21 6858`.
- **Amestecat:** `PL -0134-08- 3188`, `PL- 0419-17-2407`, `PL 0466-20 6771`, `PL 0264 / 17 - 11501` (cu bară).
- **Fără PL:** `0229 20 9310`, `0183-16-5586`, `0216.14.9089` (cu puncte), `0174 -18 -7779`.
- **Filiala pe 3 cifre:** `PL 058-13-532`, `PL 450-16-7102`, `PL -167-16-13468`.
- **Litera O în loc de 0:** `PL O45-11-4829`, `PL- O347-11-4665`.
- **Anul primul:** `pl 21-0381-6799` (scris de autor și ca `PL-0381-21-6799`).
- **Anul pe 4 cifre, la mijloc:** `PL-485-2020-1340`, `pl 361-2021-9350`; **la sfârșit:** `0139 -8555-2008`, `0112-263-2008` (filială – număr – an).
- **Ordine inversă:** `8514,0240,15` (număr, filială, an), `3269 17 0169` (număr, an, filială).
- **Lipit:** `PL020219458` (neclar: `PL-0202-19-458`?).
- În aceleași anunțuri apar și inele străine: `DV 03111 19 192`.

În Excel și pe formulare, coloana se numește **„Nr obrączki rodowej”**, iar formularele explică ordinea: **„Kraj - nr oddz – rok - nr gołębia”** sau „(kraj-oddział-rok-numer) np. PL-0123-11-1234” [S9].

---

## 6. Excel și liste: titluri de coloană

Formularele oficiale „Spis gołębi” ale filialelor (lista pe sezon, din care se fac Excelurile și importurile în programul filialei) [S9]:

| Coloana | Variante văzute | Valori |
|---|---|---|
| nr. curent | **Lp.**, **L.p.** | 1, 2, 3 … |
| inel | **Nr obrączki rodowej**, **Numer obrączki rodowej**; în programe: **Nr obrączki**, **Numer obrączki**, **Obrączka**; pe liste: **Nr obr. rodowej** | `PL-0123-11-1234` |
| sex | **Płeć**, **P** | **1** = samiec, **0** = samica (formulare); `Samiec` / `Samica` (programe, anunțuri) |
| culoare | **Barwa**, **Kod barwy**, **Numer barwy**; programele: **Barwa**, **Barwa i rysunek**; Pigeon Planner: **Kolor** | cod numeric sau abreviere (secțiunea 2) |
| desemnare | **Symbol** (G = GMP, B = GMP + campionat regional), **Ser.** | G, B, C, M … |
| observații | **Uwagi** | text |
| alte câmpuri din programe | **Nazwa** (numele porumbelului), **Hodowca**, **Pochodzenie**, **Ojciec**, **Matka**, **Rok** / **Rocznik**, **Waga**, **Szczepienia**, **Punkty As**, **Km konkursowe** | [confirmat] [S21], [S24], [S26] |

Pe **listele de rezultate**: `Lp.`, `Imię i Nazwisko Hodowcy` / `Hodowca`, `Oddz.`, `Okr.`, `W-K-S` / `Włoż.-Konk.`, `S` / `Ser.`, `T. Przylotu` / `Dzień Godz.`, `Prędkość` / `PRĘDK.` / `Pręd. m/min`, `Coef.` / `COEFIC`, `GMP`, `Punkty`, `Odległość` / `ODLEGŁ.` / `Odl. [m]` [S10], [S11], [S12]. Pe listele publice **inelul nu apare**: în coloana „Nr obr. rodowej” e doar numărul de pe lista crescătorului („nr 53”) [S12].

Antetul listei de rezultate dă: data cursei, distanța până la punctul central al filialei (în metri), coordonatele locului de lansare, ora lansării, vremea, numărul de crescători și de porumbei, numărul de premii (baza 1:4 / 1:5), viteza primului și a ultimului porumbel premiat [S10], [S11].

---

## 7. Programe folosite în Polonia (concurența locală)

**Există concurență poloneză directă**, cu prețuri mici și obiceiuri bine prinse:

| Program | Ce face | Platformă | Preț | Sursă |
|---|---|---|---|---|
| **Hodowla 2000** (v4) | evidența porumbarului și pedigree-uri; e programul din care ies majoritatea pedigree-urilor PDF văzute la licitații | Windows (vechi) | necunoscut | [S15], [S16] |
| **Hodowla 3000** | urmașul lui: pedigree din poză sau PDF (îl citește automat), perechi, ouă, mementouri de eclozare și inelare, rezultate din MWG; importă din Hodowla 2000 și „Moja Ewidencja Gołębi” | Windows, Android, browser (și iPhone) | **480 zł o singură dată** | [S21] |
| **Moje Asy** | pedigree-uri care se completează singure (3 generații), liste, perechi, rezultate | browser, 6 limbi | **47 zł / an**; demo cu 3 porumbei | [S22] |
| **PDG app** | evidență, pedigree PDF, alegerea seriei pentru GMP, autocolante cu cod QR | Android + browser | **199 zł** (licență pe viață) | [S23] |
| **Pidgree** (străin, probabil german, tradus în poloneză) | pedigree din poză, import Excel/CSV, rezultate, vaccinări, greutate | iOS, Android, web, 17 limbi | gratuit până la 100 de porumbei, apoi abonament | [S24] |
| **mojegolebie.pl** + „MG Hodowla” | portal: rezultatele tale din listele PZHGP, MP, GMP; lista porumbeilor; pedigree cu rezultatele rudelor luate din listele PZHGP; găzduiește site-urile a ~295 de filiale | web | necunoscut | [S19] |
| **AS-Soft Golebie** / xGolebie | calculul listelor de rezultate pentru filiale (nu evidența crescătorului) | Windows + web | actualizare 249 zł | [S25] |
| **Pigeon Planner** (gratuit, străin) | traducere poloneză de 81 %, **de calitate slabă**: „Cock” = „Gołąb”, „Hen” = „Gołębica”, „Strain” = „Rasa”, „Breeder” = „Rozpłód”, „Lofts” = „Loty”, „Dead” = „Zmarł”. Nu e o sursă bună de termeni | Windows/Linux | gratuit | [S26] |

**PZHGP.online** (sistemul federației) e pentru filiale și districte: coordonatele porumbarelor, înregistrarea inelelor străine (obligatorie pentru porumbeii cu inel străin din anul 2025 încoace care zboară în Polonia), listele de rezultate încărcate ca „CSV dla PZHGP.online”, clasamente TOP100. Crescătorul are cont doar dacă i-l face filiala [S1], [S12]. Nu e o aplicație de evidență a porumbarului.

---

## 8. Tonul: „ty” sau „Pan / Pani”

- **Toate programele poloneze pentru crescători folosesc „ty”**: Hodowla 3000 („Zrób zdjęcie rodowodu.”, „Płacisz raz”), Moje Asy („Masz dość wracania do zeszytów”), PDG app („wprowadzisz”), Pidgree („Jeśli potrzebujesz więcej”), mojegolebie.pl („Dopisz się do Twojego Oddziału”, „TWOJE WYNIKI”) [S19], [S21], [S22], [S23], [S24].
- Publicul e în vârstă (o filială scrie că „średnia wieku naszych członków jest bardzo wysoka” [S32]), dar asta nu a schimbat tonul nici unui program.
- „Pan / Pani” într-o interfață cere două forme pentru fiecare frază (nu știm sexul omului) și sună a scrisoare oficială.

**Recomandare:** **„ty”**, cu:

- butoane la imperativ (forma obișnuită în orice program polonez): `Zapisz`, `Dodaj gołębia`, `Usuń`, `Anuluj`;
- mesaje **impersonale** acolo unde „ty” ar cere gen gramatical: polona are timpul trecut pe genuri (`zapisałeś` / `zapisałaś`), deci scrieți `Zapisano`, `Gołąb został zapisany`, `Nie znaleziono gołębia`;
- meniuri la persoana I: `Moje gołębie`, `Moja hodowla` (ca la „Moje Asy”);
- în emailuri: `Dzień dobry,` (neutru, fără „Szanowny Panie”).

---

## 9. Pluralul (pentru traducători)

Polona are **4 categorii** CLDR: `one`, `few`, `many`, `other` (verificat cu `Intl.PluralRules('pl-PL')`):

| Categoria | Numere | gołąb | para | konkurs | lot |
|---|---|---|---|---|---|
| **one** | 1 | 1 **gołąb** | 1 **para** | 1 **konkurs** | 1 **lot** |
| **few** | 2–4, 22–24, 32–34 … (nu 12–14) | 2 **gołębie** | 2 **pary** | 2 **konkursy** | 2 **loty** |
| **many** | 0, 5–21, 25–31 …, 12–14 | 5 **gołębi**, 12 gołębi, 0 gołębi | 5 **par** | 5 **konkursów** | 5 **lotów** |
| **other** | fracții (1,5) | 1,5 **gołębia** | 1,5 **pary** | 1,5 **konkursu** | 1,5 **lotu** |

Atenție: **22 = few** („22 gołębie”), dar **21 = many** („21 gołębi”), **12–14 = many**. Și adjectivele se acordă: „1 nowy gołąb”, „2 nowe gołębie”, „5 nowych gołębi”.

---

## 10. Date și numere

- **Data:** `dd.MM.yyyy`. Listele oficiale scriu cu zero în față (`08.09.2024`), `Intl` implicit fără (`8.12.2026`); cu `{ day: '2-digit', month: '2-digit', year: 'numeric' }` dă `08.12.2026`. Lungă: `8 grudnia 2026` (luna la genitiv); cu zi: `wtorek, 8 grudnia 2026`. Anul singur se scrie des `2014 r.` / `2014r.` [S10], [S15].
- **Ora:** 24 de ore, `06:45:00` [S10].
- **Zecimale:** **virgulă** (`1135,88`, `32,68 coef.`). Atenție: programele de calcul tipăresc pe liste **punct** (`1135.88`, `0.28`) [S10], [S11]. La citire acceptați ambele.
- **Mii:** spațiu (fără rupere), `12 345`; **numerele de 4 cifre nu se grupează** după CLDR (`1234`), dar pe liste apare și `3 591` [S10].
- **Monedă:** `199,00 zł` (złoty după număr, cu spațiu); prețuri de referință: 47 zł/an (Moje Asy), 199 zł (PDG), 480 zł (Hodowla 3000).
- **Unități:** viteza în **m/min**, distanța pe liste în **metri**, pe pedigree în **km**.

---

## 11. Ce trebuie confirmat de un crescător polonez

1. Ce înseamnă **„mazana / mazany”** la culori.
2. Dacă **„ciemna”** e gutul (velvet) și **„płowa”** e roșul cu dungi (mealy); cum spun la **argintiu** și **dun** la voiajori.
3. Dacă „pstra” se folosește și pentru solzat (vezi pedigree-ul cu porumbei belgieni „Niebieska Pstra”).
4. Ce culoare au ochii pe fișele lor și dacă vor câmpul (pe pedigree-urile văzute nu există).
5. Abrevierile de sex din Excelurile personale: `1/0`, `S/Sa`, `1,0/0,1`, `♂/♀`?
6. Anii inelelor cu okręg (până în ce an?) și dacă există inele „RP” în evidențele de azi.
7. Dacă „żółtaczka” e numele popular al tricomonozei.
8. Formatul „CSV dla PZHGP.online” (poate da un model de import).
9. Termenii pentru tipurile de rase din aplicație: *wywrotek* (jucător?), *wysokolotne* (zburător de înălțime?), *roler* (rotitor?), *ozdobne / rasowe* (expoziție, [confirmat] [S17], [S19]), *mięsne* (carne). Toate, în afară de „ozdobne / rasowe”, sunt **presupuneri**.

---

## Ce înseamnă pentru aplicație

**Formulări în interfață** (recomandate):

- porumbel: `gołąb` / `gołębie`; voiajor: `gołąb pocztowy`; zburător: `lotnik`; reproducător: `rozpłodowy`;
- crescător: `hodowca`; proprietar: `właściciel`; porumbar: `gołębnik`; efectivul utilizatorului: `Moje gołębie` / `Moja hodowla`;
- câmpuri: `Nr obrączki`, `Rocznik`, `Płeć` (`Samiec` / `Samica`), `Barwa` (nu „Kolor”), `Kolor oka`, `Nazwa`, `Ojciec`, `Matka`, `Hodowca`, `Pochodzenie`, `Linia`, `Uwagi`;
- fișa: titlul `RODOWÓD`; vârste: `młode`, `roczne`, `dorosłe`;
- reproducție: `Pary`, `Lęgi`, `Jaja` (`złożone`, `wyklute`), `Obrączkowanie`, `Mamki`;
- concursuri: `Loty`, `Wyniki`, `Miejsce` / `Konkurs`, `Prędkość (m/min)`, `Odległość (km)`, `Coef.`, `Punkty`, `Miejsce wypuszczenia`;
- sănătate: `Szczepienia`, `Leczenie`; stări: `Sprzedany`, `Zaginiony`, `Padł`;
- culorile: forma oficială PZHGP la feminin (`niebieska nakrapiana`), cu `pstra` combinat (`niebieska pstra`).

**Citirea inelelor** (`src/rings.js`):

- **Țara implicită PL** pentru utilizatorii cu limba poloneză (inelul fără prefix: `0229 20 9310` → `PL-0229-20-9310`).
- **Adăugați PL la `CLUB_FIRST`.** La PZHGP **unitatea e mereu înaintea anului** (regulament [S1], rezultate 2008 [S14]). Azi `PL-01-96-123456` se citește cu anul 2001, iar `PL-01-12-4712` (inel din 2012, din anunțuri [S18]) cu anul 2001 și clubul 12. Cu PL în `CLUB_FIRST` ambele ies corect (okręg/oddział 01, anul 96 / 12). Asta rezolvă și „Limita cunoscută” din `CLAUDE.md`.
- Afișarea canonică: unitatea din 3 cifre completată la 4 cu 0 (`PL-043-06-6344` → `PL-0043-06-6344`), cheia fără zerourile din față (deja așa). Unitatea din 2 cifre se lasă pe 2 (poate fi okręg).
- Formele de rezolvat (din anunțuri reale [S18]): punctul ca separator (`0216.14.9089`), bara (`0264 / 17 - 11501`), anul pe 4 cifre la mijloc sau la sfârșit (`PL-485-2020-1340`, `0139-8555-2008`), O în loc de 0 (deja). Fără separatori (`PL020219458`) și ordinea inversă (`8514,0240,15`): **nu se ghicesc**, se păstrează textul și se întreabă.
- `PL-DE-YY-N` = Derby (deja); `RP` → `PL` (deja). Fără litere de sex pe inelele poloneze.

**Sexul la citire** (Excel, pedigree, text după inel):

- cuvinte: `samiec`, `samczyk`, `sam.` → M; `samica`, `samiczka` → F; plus `♂` / `♀`, `1:0` / `0:1`;
- **`1` / `0` doar într-o coloană „Płeć” / „P”** (formularele PZHGP: 1 = samiec, 0 = samica), niciodată în text liber;
- `SEX_WORDS` din `rings.js` (cuvânt la finalul inelului): de adăugat `SAMIEC`, `SAMICA`, `SAMCZYK`, `SAMICZKA`.

**Culorile la citire** (sinonime de adăugat în `src/catalog.js`, scrise fără diacritice):

- **Problemă tehnică:** `fold()` scoate diacriticele cu NFD, dar **`ł` nu se descompune** în NFD. „płowa” rămâne „płowa”, nu „plowa”. Trebuie adăugat `ł → l` (și `Ł`) în `fold`, altfel „płowa”, „biała”, „pł-szpak” nu se potrivesc.
- `albastru`: niebieska, niebieski, niebies, nieb;
- `solzat`: niebieska nakrapiana, nakrapiana, nakrapiany, n nakrap, nieb nakr, niebiesko nakr, grochowy, karpiaty;
- `solzat-inchis`: ciemna nakrapiana, c nakrap, c nakr, ciemno nakrap, ciem nakr;
- `gut`: ciemna, ciemny;
- `negru`: czarna, czarny;
- `baltat`: pstra / pstry și toate combinațiile cu `pstra` / `pst` (n pstra, c pstra, czer pst, czarno pstra …), plus sroczka, pstrokaty;
- `rosu`: czerwona, czerwony, czer, czerw, rudy, płowa, płowy;
- `rosu-brocat`: czerwona nakrapiana, czer nak, czerwono nakr, płowa nakrapiana;
- `tarcat`: szpakowata, szpakowaty, szpak, c szpak, czerwono szpak, czer szp, płowo szpak;
- `alb`: biała, biały;
- `argintiu`: srebrna, srebrny (presupunere);
- `galbui`: żółta (presupunere).
- **Nu mapați:** `mazana`, `nietypowa` și **codurile numerice singure** („Kod barwy 7”), pentru că diferă de la un okręg la altul. Textul rămâne așa cum e scris.

**Titluri de coloană Excel de recunoscut** (`src/table-import.js`):

- inel: `Nr obrączki`, `Nr obrączki rodowej`, `Numer obrączki`, `Obrączka`, `Nr obr.`;
- an: `Rok`, `Rocznik`;
- sex: `Płeć`, `P`;
- culoare: `Barwa`, `Kolor`, `Kod barwy`, `Barwa i rysunek`;
- alte coloane: `Ojciec`, `Matka`, `Nazwa`, `Hodowca`, `Pochodzenie`, `Uwagi`, `Oko` / `Kolor oka`, `Data wyklucia`, `Lp.` (de ignorat);
- `Kod barwy` cu numere: se aduce textul, fără conversie.

**Altele:**

- Datele `dd.MM.yyyy` cu zero în față; zecimale cu virgulă la afișare, punct sau virgulă la citire; viteza în m/min.
- Pluralul cu cele 4 forme (`one`, `few`, `many`, `other`) în fișierele de traducere.
- Prețul: concurența cere 47 zł/an până la 480 zł o dată. Un preț în zł, nu convertit din euro.

---

## Surse

Paginile de licitații, listele de rezultate și anunțurile conțin nume și telefoane ale unor persoane private. Le-am folosit doar pentru inele, culori și formate; în glosar nu e reprodus niciun nume.

- **[S1]** PZHGP, Regulamin Lotowo-Zegarowy, 11.11.2025 (formatul inelului: Rozdział XV pct. 4; listele de rezultate: Rozdział XII; PZHGP.online): https://pzhgp.pl/wp-content/uploads/REGULAMIN-LOTOWO-ZEGAROWY-11.11.2025.pdf
- **[S2]** PZHGP, Regulamin lotowo-zegarowy 2005 (filiala „z poprzedzającym zerem”, inele „nowe”): https://pzhgp.pl/2018/05/04/2005-04-19-%E2%80%A2-regulamin-lotowo-zegarowy-poprawiony/
- **[S3]** PZHGP, Regulamin Organizacyjny (ce scrie pe inel, karta własności, sekcja / oddział / okręg): https://pzhgp.pl/wp-content/uploads/REGULAMIN-ORGANIZACYJNY.pdf
- **[S4]** PZHGP, Regulamin MP w kategoriach 2027 (kat. A/B/C/M, coefficient): https://pzhgp.pl/wp-content/uploads/REGULAMIN-WSPOLZAWODNICTWA-LOTOWEGO-O-MISTRZOSTWO-POLSKI-W-KATEGORIACH-NA-2027-ROK.pdf
- **[S5]** PZHGP, Regulamin GMP 2027 (serie, puncte 40/60/80 cu scădere de 20 %): https://pzhgp.pl/wp-content/uploads/REGULAMIN-GENERALNEGO-MISTRZOSTWA-POLSKI-NA-2027.pdf
- **[S6]** PZHGP, Regulamin XXXIII Konkursu Redakcji „Hodowcy”, 2008 (lista oficială de culori, „samiec 1:0, samica 0:1”, samczyki/samiczki roczne, koeficjent, konkursokilometry): https://pzhgp.pl/2018/05/05/2008-09-24-%E2%80%A2-regulamin-xxxiii-konkursu-redakcji-hodowcy/
- **[S7]** „Barwy upierzenia gołębi i ich kody”, Okręg Białystok (abrevieri, coduri, „1 – samiec, 0 – samica”): https://olecko.pzhgp.net/PZHGP/pliki/olecko/Dokumenty/20150414232125Barwyupierzeniagolebi.pdf
- **[S8]** „Tabela barw gołębi zalecana przez PZHGP”: https://07.oddzial.com/files/253/barwy1_80718_155344.pdf și formularul cu tabel al filialei Pruszków: https://pruszkow.pzhgp.net/PZHGP/pliki/pruszkow/Dokumenty/20220309115153Spisgolebi50.pdf
- **[S9]** Formulare „Spis gołębi”: https://0180.pzhgp.net/PZHGP/pliki/0180/Dokumenty/20230320144028Spisgolebi.pdf (legenda culorilor, „1 samiec / 0 samica”, G/B, „np. PL-0123-11-1234”), https://041.oddzial.com/files/164/formularz_spisu_golebi_270623_100844_110324_192534_100325_091445.pdf („Kraj - nr oddz – rok - nr gołębia”, „0 lub 1”), https://0505.pzhgp.net/PZHGP/pliki/0505/Dokumenty/20220330134955SpisGolebiPDF.pdf („Barwa”, „P”); Pruszków (vezi [S8]) cu „Pieczęć i podpis Lekarza Weterynarii”, „Nazwa szczepionki”
- **[S10]** Lista konkursowa nr 3-2024, Oddział Rybnik-2-Świerklany, lot Lubin (antet, W-K-S, Coef., GMP, Punkty, Odległość): https://0422.pzhgp.net/PZHGP/pliki/0422/Listy/45b8178d-51b6-43d9-afb8-dfc1f9a9f6b6/20240908Lubin.pdf
- **[S11]** Lista konkursowa 01/2021, Oddział Kępno, Sekcja 03 („gołębi starych”, PRĘDK., PUNKTY, COEFIC, ODLEGŁ.): https://098.oddzial.com/files/309/09820210523SEKCIA3S_240521_224000.pdf
- **[S12]** PZHGP.online, Lot Narodowy Bruksela 2026, Strefa 1: https://pzhgp.online/b26-s1 ; pagina principală: https://pzhgp.online/
- **[S13]** Regulamin współzawodnictw Oddziału Kłodzko 2025 (kat. D, lotnik dorosły / roczny samiec–samica, kkm): https://0331.pzhgp.net/PZHGP/pliki/0331/Dokumenty/20250219090655RegulaminMistrzostwOddzialuKlodzko2025.pdf
- **[S14]** PZHGP, rezultate GMP, sezonul 2008 (sute de inele poloneze reale 2002–2008): https://pzhgp.pl/wp-content/uploads/Wyniki-GMP-mistrzostwa-region%C3%B3w..pdf
- **[S15]** Pedigree-uri poloneze făcute cu „Hodowla 2000 v4”, mc-auctions: https://www.mc-auctions.com/wp-content/uploads/2021/02/PL-0424-18-1062.pdf și https://fr.mc-auctions.com/wp-content/uploads/2021/02/PL-0424-18-1057.pdf
- **[S16]** Pedigree-uri poloneze (Hodowla 2000 v4), mc-auctions: https://www.mc-auctions.com/wp-content/uploads/2022/01/PL-0493-20-11527.pdf , https://ar.mc-auctions.com/wp-content/uploads/2022/01/PL-0493-21-15620.pdf , https://s3.herbots.be/herbots-platform/PL-0493-21-15653.pdf
- **[S17]** Licitații aukcje.supergolab.pl (inele 2026, „inbred”, „1 lotnik Oddziału”, „Gołębie ozdobne”, „Ojciec / Matka”): https://aukcje.supergolab.pl
- **[S18]** Anunțuri de porumbei rătăciți / pierduți, gieldagolebi.pl (formele „pe fugă” ale inelelor, „samiczka”, „szpak”, „rudy”, „grochowy”): https://gieldagolebi.pl/panel/ogloszenia/przyblakane.php?id=archiwum
- **[S19]** mojegolebie.pl (portal, MG Hodowla, anunțuri): https://www.mojegolebie.pl/ ; anunț cu câmpurile Płeć / Wiek / Numer rodowy / Rodowód: https://www.mojegolebie.pl/Ogloszenia.Szczegoly.aspx?ID=12963 ; arhivă („Młode po wdowcach”, „Rasa: Lotowe”): http://www.mojegolebie.pl/Ogloszenia.Archiwum.aspx?OglRodzaj_ID=23&strona=16
- **[S20]** golebie.net, „Obrączki dla gołębi” (`PL 0122 03 6413` = țara, oddział, anul, numărul; inelele de rasă nu sunt toate PZHGP): https://golebie.net/obraczki-na-golebie
- **[S21]** Hodowla 3000: https://hodowla3000.pl/
- **[S22]** Moje Asy: https://www.mojeasy.pl/
- **[S23]** PDG app: https://www.e-pdg.pl/aplikacja-mobilna-pdg-app-wersja-mobilna-i-web-licencja-wieczysta-p-261.html
- **[S24]** Pidgree (pagina poloneză): https://pidgree.com/pl
- **[S25]** AS-Soft Golebie: https://as-soft.com.pl/golebie/
- **[S26]** Pigeon Planner, traducerea poloneză (Launchpad): https://translations.launchpad.net/pigeonplanner/trunk/+pots/pigeonplanner/pl/+translate
- **[S27]** PZHGP, vaccinarea obligatorie contra paramyksowirozy: https://pzhgp.pl/2018/05/05/2012-03-28-%E2%80%A2-obowiazkowe-szczepienie-przeciwko-paramyksowirozie/ și http://pzhgp.pl/2023/07/21/apel-o-przestrzeganie-uchwaly-zg-pzhgp-o-szczepieniu-golebi-przeciwko-paramyksowirozie/
- **[S28]** Forumuri (doar fragmente din căutare, paginile nu s-au deschis): Złote Skrzydło, „Jak określić barwę tego gołębia?” (`nieb.nakr.`, `niebpstra`): http://zloteskrzydlo.pl/forum/viewthread.php?pid=28755&thread_id=2345 ; igolebie.pl, „kolory gołębi” (czerwony vs płowy nakrapiany): http://igolebie.pl/kolory-golebi-t354-30.html
- **[S29]** Anunțuri cu „mazany” / „płowa mazana” (fragmente din căutare): https://www.olx.pl/oferta/golebie-pocztowe-pl-samiec-2013-rok-nakrapiany-mazany-pstry-CID103-IDycsa4.html și https://archiwum.allegro.pl/oferta/samiec-samczyk-golab-pocztowy-czerwony-i5289833492.html
- **[S30]** Ochii (fragmente din căutare): forumul PZHGP, „Teoria Oczu”: http://www.pzhgp.pl/forum/viewtopic.php?t=66 ; https://wrpa24.com/pl/teoria-oka/ ; standardul porumbelului voiajor de expoziție: https://ptakiozdobne.pl/609_pocztowy_standard.html
- **[S31]** FellowVet, „Metoda wdowieństwa u gołębi”: https://fellowvet.com/pl/article/metoda-wdowienstwa-u-golebi-wszystko-co-musisz-wiedziec/9558
- **[S32]** Ofertă publică a unei filiale PZHGP din Opole (BIP; vârsta medie „bardzo wysoka”, ~43 000 de membri în PZHGP): https://bip.opolskie.pl/wp-content/uploads/2024/02/oferta_wersja_1_020224021655.pdf
- **[S33]** Forum pigeons.biz, „Please identify this ring” (inelul de rasă `PL 12 09 K 557 Ee`; doar fragment din căutare): https://www.pigeons.biz/threads/please-identify-this-ring.57729/
- **[S34]** Klub Pawika, „Opis kolorów” (dun = kawowy, silver = niebieskopłowy, la porumbelul pawik): https://klubpawika.pl/wzorzec/opis-kolorow/
- **[S35]** FCI / RPRA, rezultate WBP 2024 (`PL-025-23-1668`), citat în raportul nostru despre inele: https://www.rpra.org/wp-content/uploads/2025/03/WBP-2024-YEARLING.pdf
