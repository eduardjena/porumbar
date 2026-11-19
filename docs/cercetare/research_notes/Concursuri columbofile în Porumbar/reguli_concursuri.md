# Racing-pigeon competition rules: what is common (FCI) and what differs in RO, HU, DE, BE, NL, PL

Scope: race categories and distances, speed calculation, coefficient formula, prize ratio, aces and championships, electronic clocking (ETS), how results are written. Checked against Porumbar's manual result fields (race no., organizer, category, date, release place/time, birds entered, place, km, arrival day+time, speed m/min, FCI coefficient; formulas speed = distance / flight minutes and "penalty coefficient" = place × 1000 / birds entered).

Research date: 2026-11-19. Several primary PDFs were read in full text (NPO 2025, KBDB sport regulation 2024, PZHGP GMP 2026, MPSZ NB 2020, FCI WBP 2024, columba.ro RNC 2026). Where only a search snippet was available, this is stated.

## 1. FCI rules: categories, speed, coefficient, aces, prize ratio

### Takeaway
The FCI coefficient is **place × 1000 / birds basketed**, with the denominator **capped at 5,000** (no cap for Marathon / Super Marathon), computed to **3 decimals**; lowest total wins. FCI distance bands are Speed 100–400 km, Middle 300–600 km, Long >500 km, plus Marathon. Porumbar's formula is the FCI formula, but it lacks the 5,000 cap.

### Cited Findings
- FCI World Best Pigeon 2024, section 2.1 (Speed, Middle Distance, Long Distance, Youngster, Yearling and All round): coefficient = "Position in the result x 1000 / Number of basket pigeons (max. 5000)". Section 2.2 (Marathon and Super Marathon): same formula, **without** the 5,000 cap. "The pigeon which has got the lowest points is the first… The coefficient will be calculated to three digits after decimal point." Worked examples: 13th of 1,500 = 8.667; 10th of 6,000 = 10×1000/5000 = 2.000; Marathon 20th of 7,000 = 2.857 — [FCI WBP 2024 rules PDF](https://img.pigeonsfci.net/uploads/files/20241123/08adb63e1c9d418703d2eafb440fc66d.pdf)
- Same document: "For the distances to the loft, the 5% rule can be applied. The 5% rule cannot be applied for the minimum total of kilometers." (the ±5% distance tolerance) — [FCI WBP 2024](https://img.pigeonsfci.net/uploads/files/20241123/08adb63e1c9d418703d2eafb440fc66d.pdf)
- Category distance bands (FCI Olympiad / WBP style): Speed = prizes on races 100–400 km (Speed needs 5 prizes, at least 750 km total); Middle distance 300–600 km; Long distance >500 km; Marathon category exists separately — [Digital Pigeons, "The Olympic games of racing pigeons"](https://en.digitalpigeons.com/news/the-olympic-games-of-racing-pigeons.html); [WBP 2022 rules](https://colombophilienpdc.com/wp-content/uploads/2022/12/WBP-2022-rules-.pdf). The detailed criteria table in the 2024 PDF is an embedded image and could not be read as text.
- The Romanian UNCR Columba RNC 2026 reproduces the FCI WBP table with "20%" in the "Premii" (prizes) column, i.e. FCI counts a result as a prize only within the top 20% (1 in 5) — [columba.ro RNC + Norme 2026](https://www.columba.ro/rnc-norme-metodologice-2026/) (the extracted table layout was unclear, so treat this as likely rather than certain).
- The Hungarian MPSZ 2020 national championship notice states: "Az FCI által is elfogadott 20 %-os díjlista" (a 20% prize list, also accepted by FCI) — [MPSZ NB 2020 kiírás](http://postagalambsport.hu/wp-content/uploads/2020/02/NB.2020.01.27.ki%C3%ADr%C3%A1s-elfogadott-jav%C3%ADtott-2.0.pdf)
- A regional (Benzing MyPigeons) results guide claims FCI discontinued the separate category E (long distance) coefficient from 2026. **Not confirmed in an FCI document** — [Benzing MyPigeons results guide](https://mypigeons.benzing.live/israel/en/guide/results-type-administration/) (search snippet only)
- Olympiad / ace totals: organisations usually add a bird's best 3–6 coefficients, lowest total wins. Forum source only — [UkPigeonRacing forum](https://www.ukpigeonracing.co.uk/community/viewtopic.php?p=55665)

### Inferences
- Porumbar's "place × 1000 / birds entered" is the FCI coefficient. To be FCI-correct it needs: (a) min(entries, 5000) as the denominator, except for Marathon / Super Marathon, (b) 3 decimals, (c) "lower is better". Note that national rules can round differently (RO Columba uses 4 decimals, see section 2).
- "Birds entered" should mean birds **basketed (îmbarcați) in the list the place comes from**. The same bird has different places and coefficients in the club, county (filială), zone and national lists. A single "place / entries" pair per race is therefore ambiguous unless Porumbar records which list (clasament) it comes from.
- "Is this a prize?" is a derived field: place ≤ 20% of entries under FCI / RO / HU. Other countries use other ratios (section 4).

### Gaps
- I could not read the official FCI General Regulations PDF or the current FCI Olympiad category table (image only). The exact minimum prizes, km and races per category for 2026 are unverified.
- The 2026 "category E discontinued" claim is unverified.

## 2. Romania: federations, rules, categories, coefficient, homologation, columba.ro

### Takeaway
Romania has **several competing organisations**. The largest and most visible is **UNCR "Columba"** (columba.ro). Its 2026 RNC uses FCI-style bands (Viteză 100–400, Demifond 300–600, Fond >500, Maraton >700, Extrem >900 km), ranks birds by speed in m/min to **2 decimals**, ranks at most **20%** of birds basketed, and uses a penalty score **Lp × 1000 / Np to 4 decimals**. Results are run through its **PNC** (Programul Național de Clasamente) and homologated by the **CNC** within 7 + 7 days. Porumbar's category list matches except "Demifond" vs "Semifond" and Extrem vs "Mare fond".

### Cited Findings
**Organisations**
- **UNCR Columba** (Uniunea Națională a Columbofililor din România "Columba") runs columba.ro and publishes the RNC (Regulamentul Național Columbofil) and the Norme metodologice 2026 — [columba.ro RNC + Norme 2026](https://www.columba.ro/rnc-norme-metodologice-2026/); [columba.ro RNC](https://www.columba.ro/regulamentul-national-columbofil/)
- A Columba representative said the organisation has been an FCI member since 1969. The CNC (Comisia Națională Columbofilă) president is also a UNCR vice-president — [puterea.ro](https://www.puterea.ro/?p=177243); [spotmedia.ro](https://spotmedia.ro/stiri/timp-liber/romania-in-top-5-mondial-la-porumbeii-voiajori)
- **FCPR** (Federația Națională a Crescătorilor de Porumbei din România) was described in 2014 as an FCI member with about 10,000 members — [alba24.ro, 2014](https://alba24.ro/foto-zilele-columbofiliei-romane-expozitia-nationala-a-romaniei-la-alba-iulia-eveniment-organizat-de-fcpr-372530.html). **Conflict:** both UNCR Columba and FCPR are described as FCI members in press articles from different years. Current FCI affiliation is not verified.
- **UCPT / U.C.P.R.** publishes its own "Regulamentul Național Sportiv al U.C.P.R." with finer bands (Fond 600–700, Maraton 700–900, Maraton Extrem >900 km) — [ucpt.ro RNS PDF](https://ucpt.ro/old/docs/RNS_cu_semnaturi.pdf) (search snippet only)
- The FNCPR site's regulation URL (federatianationalacolumbofila.ro) now redirects (HTTP 302) to columba.ro — [observed redirect](https://www.federatianationalacolumbofila.ro/articol-regulament-national-sportiv-rns.html)
- A Federația Română de Sport Columbofil (FRSC) is also mentioned, with about 50 clubs — [prosport.ro](https://www.prosport.ro/?p=6312164); [jurnalul.ro "Războiul porumbeilor sportivi"](https://jurnalul.ro/stiri/observator/razboiul-porumbeilor-sportivi-546802.html) (conflict between federations)
- An older RNS (2016) exists on columbofil.net — [RNS 2016](https://columbofil.net/stiri/wp-content/uploads/2016/01/RNS-2016-NOU-1.doc)

**UNCR Columba RNC + Norme 2026 (all from [columba.ro RNC + Norme 2026](https://www.columba.ro/rnc-norme-metodologice-2026/))**
- Categories and stages: Viteză 100–400 km (max. 8 stages); Demifond 300–600 km (max. 7); Fond >500 km (max. 5); Maraton >700 km (3 in the plan); Extrem >900 km (850 km for the Kythira route) (3 in the plan). Championships also exist for pui (young birds), tineret (yearlings), doamne, seniori, Clasa Standard, World Best Pigeon, Supercupă and Olympic.
- Norms (normele, i.e. ace requirements): Viteză 5 stages, min. 750 km; **As Viteză** 8 stages, min. 1,200 km; Demifond 4 stages, min. 1,400 km; As Demifond 7 stages, 2,450 km; Fond 3 stages, 1,500 km; As Fond 5 stages, 2,500 km; Maraton 2 stages >700 km, As Maraton 3; Extrem 2, As Extrem 3; General 8 stages; As Național 6 stages. Crescător (breeder): best scores of 2 of the 5 birds in the team.
- Tolerance −5% applies to Viteză, Demifond and Fond, not to Maraton and Extrem.
- **Speed:** Art. 108 ranks birds in descending order of average speed (m/min) **to 2 decimals**, "pentru maxim 20% (douăzeci) din numărul total al porumbeilor angajați în concurs" (for at most 20% of birds basketed).
- **Penalty score:** Art. 110 gives **Lp × 1000 / Np, to 4 decimals**, where Np is the total number of birds basketed. The championship text says "Loc în clasament x 1000/Numărul total de porumbei", lowest wins. For the FCI Olympic championship the 5,000 cap applies, except Maraton and Extrem. **Supercupa** instead uses "Loc în clasament x 100 / nr. de Crescători" (per fanciers, ×100). Ties are broken by most km ranked.
- **Night neutralisation:** Art. 18 / Art. 70: the race day runs from 30 minutes before sunrise to 60 minutes after sunset (for the organising filială; for national stages in the first August weekend, for the centre of the country). Birds arriving in neutralisation are shown with the real time, but the program computes speed **without** the neutralised time. The race stays open through neutralisation if at least 10 birds from at least 3 counties arrive. Max race length: 3 days Viteză/Demifond, 5 days Fond, 7 days Maraton/Extrem (Supercupa).
- **Ranking lists:** Viteză/Demifond: general, filială/sucursală (county), zonal, centre. Fond: general, county, zonal, club/basketing centre, interfilial. Maraton/Extrem: general, filială, interfilial, zonal (100 km zones), centres (Art. 104–106).
- **Homologation minimums:** Viteză/Demifond at least 250 birds and 20 fanciers; Fond at least 40 fanciers and 250 birds (centre list: 20 fanciers); Maraton/Extrem at least 50 fanciers and 250 birds (Art. 103).
- **Timeline:** stage ranking finalised within 7 days of unsealing (Art. 101); contest period 3 days, then "FINALIZAT" (Art. 84); **homologated within at most 7 days** of finalisation (Art. 102). CNC supervises and homologates races and final results and validates norms (Art. 10).
- **ETS:** clocking on the electronic clocks in the online report (Art. 68). Procedures for **Topigeon** (basketing list sent automatically, evaluation sheet after closing from home), **Benzing Live** (unseal from home with card, sheet by e-mail) and **Bricon** (Bricon Print Manager; PAS-Box unsealed via PAS-Live cloud) (Art. 85). Allowed drift is "3 minute la 24 de ore" (Art. 98). Arrivals are announced only in PNC (Art. 78). The first 2 birds per fancier are announced via PNC, e-mail or the Columba app within 1 h (weekend) or 2 h (weekdays) (Art. 74).
- Only Romanian rings with the FCI logo are centralised in the national championships (Art. 111).
- Older RNC: breeder ranking = sum of penalty points of the best 3 birds in the same category — [columba.ro RNC (older)](https://www.columba.ro/regulament-national-columbofil/) (search snippet)

### Inferences
- Porumbar's categories (Viteză, Semifond, Fond, Mare fond, Maraton, Pui, Altele) are close but not identical to UNCR's (Viteză, **Demifond**, Fond, Maraton, **Extrem**, plus Pui/Tineret as age classes). "Semifond" is used colloquially, while the UNCR text says "Demifond". "Mare fond" maps best to Maraton / Extrem depending on federation (UCPT has "Maraton Extrem"). Allowing both labels, or an "alias", fits users from different federations.
- Bands overlap (a 450 km race can count as Viteză or Demifond), so category is set by the race plan, not derivable from km. Porumbar is right to store category as entered.
- RO speed has 2 decimals; Porumbar should not round differently from the official sheet. Neutralised time must be subtracted for multi-day races, so a naive "arrival − release" overstates flight time. Porumbar's arrival "day+time" field is right, but the calculation needs a neutralisation option, or a manually entered official speed should take precedence.
- Porumbar's "penalty coefficient" equals UNCR Art. 110 (×1000 / birds basketed), but UNCR uses 4 decimals and FCI uses 3 decimals with a 5,000 cap. Supercupa uses ×100 / fanciers.

### Gaps
- I did not find the full current list of Romanian federations with their 2026 FCI status. FCPR's current site and regulation were not found.
- I did not find whether breeders can download their own data from PNC / the Columba app. A sibling note (rezultate_romania_columba.md) may cover it.

## 3. Electronic clocking (ETS): how it works and how results are produced

### Takeaway
All systems work the same way. A chip ring on one leg is paired with the federation ring at the club. Birds are scanned at basketing against the club master clock. A loft antenna logs arrival to the second. After the race, the fancier's clock is read at the club, or the data goes via the cloud, and the club or national program computes the result. Formats are vendor-specific (Belgium mandates XML basketing lists). Cross-brand import exists through Bricon's Unives box and third-party tools.

### Cited Findings
- Germany: chip ring on the left leg, federation ring on the right. Birds are registered at basketing and on return, to the second, via an antenna at the loft entrance. After the race, devices are brought to the Reisevereinigung and loaded into a calculation program. Check which systems your RV supports before buying — [VDBT FAQ](https://www.brieftaube.de/brieftaubenwesen/h%C3%A4ufige-fragen-faq.html)
- Belgium (KBDB): chip-ring pairing in the club under 2 delegates with homologated equipment. The pairing table is loaded into the KBDB **Federation Flight Server (FFS)**. ETS is mandatory for national and international races. The basketing list is sent as an **XML file** to the main organiser. Loft antennas must be galvanically wired and fixed. Clock coordinates may deviate at most 100 m from the official loft coordinates. Electronic clocks may drift at most 2 s/day. "Cloud" clocks need not be brought to the club. Only the clubklok printout counts for classification — [KBDB Nationaal Sportreglement (from 23-02-2024)](https://www.kbdb.be/wp-content/uploads/2024/03/nationaal-sportreglement-vanaf-23-02-2024-tot-heden.pdf)
- Netherlands (NPO): ECS (elektronisch constateersysteem) rules cover primary and reserve ECS, basketing data read from the primary ECS into the club computer, DCF77 time sync, and the letter "E" on results for ECS-clocked birds — [NPO Wedvluchtreglement 2025](https://www.duivensportbond.nl/uploads/files/ledenraad/2025/8%20maart%202025/Bijlage%2010b%20-%20Wedvluchtreglement%20(maart%202025).pdf)
- Interoperability: the Bricon **Unives-box** lets Benzing-Atis, Tipes and Unikon clocks connect to the Bricon Club-Master — [racingpigeon.co.uk Bricon PDF](https://racingpigeon.co.uk/_files/ugd/ca6888_8574f473cd4f49c987200679ed015c28.pdf). Tipes chips come from Unikon/Tipes — [Tipes](https://tipes.de/eng/?p=98). AviRings says data from Unikon, Tauris, Tipes, Benzing and Bricon can be imported "by uploading the data files", and it computes FCI/WBP categories (vendor claim) — [AviRings Live Connector](https://www.avirings.com/live-connector). Benzing's **PideXX** software handles pairing, race plans and synchronisation — [Benzing M1 manual](https://manualshive.com/en/manual/gantner/benzig-m1/3408627?page=13). Benzing MyPigeons has an "ETS and data export" guide — [mypigeons.live](https://www.mypigeons.live/uae/sk/guide/ets-and-data-export/)
- Romania (UNCR): Topigeon, Benzing Live and Bricon (PAS-Box / PAS-Live) are named, with national ranking in PNC — [columba.ro RNC 2026](https://www.columba.ro/rnc-norme-metodologice-2026/)

### Inferences
- Breeders normally receive a **printout or PDF** (Romanian "fișa de desigilare / evaluare", Benzing Live by e-mail) and the published ranking list. No common open export format across vendors and federations was found. For Porumbar, manual entry (or later, import of a federation result list) is realistic. Direct ETS import would be per vendor.

### Gaps
- No FCI list of approved ETS brands found. Vendor export file formats (e.g. Benzing/Unikon export files) not documented publicly in what I found.

## 4. Country differences: HU, DE, BE, NL, PL

### Takeaway
Speed (m/min = metres / minutes from coordinates) is universal. Everything else varies. **Prize ratio:** HU and RO 20%; BE championships 1:4; NL nationals 1:3; DE prize list 1:3; PL GMP lists 1:4 and many regional lists 1:5. **Scoring:** FCI-style coefficient (RO, HU, BE ace ties); **As-Punkte** 100→0 (DE); **points 40/60/80 decreasing 20%** (PL GMP). Hungary's marathon coefficient also divides by loft km.

### Cited Findings
**Hungary (MPSZ)** — [MPSZ NB 2020 kiírás](http://postagalambsport.hu/wp-content/uploads/2020/02/NB.2020.01.27.ki%C3%ADr%C3%A1s-elfogadott-jav%C3%ADtott-2.0.pdf) (2020 document; a 2026 version was not found)
- Rövidtáv (short) 100–400 km; Középtáv (middle) 300–600 km; Hosszútáv (long) >500 km; Maraton >800 km. The FCI ±5% rule is **not** applied in Hungarian evaluations.
- Prize list is 20% of birds entered ("A díjlista terjedelme, az indult galambok 20 %-a").
- Team championships use a team of 10, with the first 3 birds per race by coefficient (marathon: team of 5, first 2). Ranking is by number of placings first, then the lowest total coefficient. The "ász" (ace) bird uses the same logic: most placings, then lowest total coefficient.
- **Marathon coefficient = (place × 1000) / (birds entered × loft km)**, which differs from FCI.
- Separate championships for yearlings (1 éves) and young birds (fiatal).
- A 2024 MPSZ minute mentions a team of 6 with the first 3 coefficients — [MPSZ 2024 jegyzőkönyv](http://postagalambsport.hu/wp-content/uploads/2024/02/elnoksegi-jkv.-2024.01.06.-Budapest-FMK-kibovitett-elnoksegi-ules.pdf) (search snippet). This conflicts with the 2020 "team of 10", so the rules changed or differ by championship.
- The OSVSZ (Országos Versenyszabályzat) was found only on docplayer.hu, which was unreachable — [docplayer.hu OSVSZ](https://docplayer.hu/6686717-Magyar-postagalamb-sportszovetseg-orszagos-versenyszabalyzat.html)

**Germany (Verband Deutscher Brieftaubenzüchter)**
- Prizes go only to the first third of arriving birds ("…nur für das erste Drittel der ankommenden Tauben vergeben"), e.g. 900 birds → 300 prizes, i.e. **1:3** — [VDBT FAQ](https://www.brieftaube.de/brieftaubenwesen/h%C3%A4ufige-fragen-faq.html)
- **As-Punkte:** 1st place always 100, then proportionally fewer by number of birds entered; the middle place gets 50, the last place as low as 0.29. Speed championships use the sum of As-Punkte. National championship: 6 pre-named birds per flight, the 3 earliest-placed count. Old birds race 12–14 Preisflüge (200 to >600 km; target 4 >400 km, 1 >500, 1 >600); young birds 5–6 flights from ~120 km — [VDBT FAQ](https://www.brieftaube.de/brieftaubenwesen/h%C3%A4ufige-fragen-faq.html)
- Speed example: 240,000 m / 180 min = 1,333.33 m/min. Distance from loft and release coordinates — [VDBT FAQ](https://www.brieftaube.de/brieftaubenwesen/h%C3%A4ufige-fragen-faq.html)
- Exhibition (DBA) eligibility: young birds need at least 3 prizes **in a 1:5 ratio**, each at least 40 As-Punkte; lists need at least 20 baskets and 150 birds — [brieftaube.de DBA 2022](https://www.brieftaube.de/news/verband/512-dba-brieftauben-ausstellen.html)
- **2025 reform proposals** (Innovationsteam, 02.11.2024; proposals, adoption not confirmed on that page): As-Tauben again shown with 10 prizes; As-Punkte calculation capped at **5,000 birds per list** (as for Olympia birds); RV-Meisterschaft counting "pro angefangene 5 gesetzte Tauben stets 1 Preistaube (20%)"; Mittelstrecke championship for 250–499 km flights; Weitstrecke 3 flights, 2,400 Preis-km (>700/>800/>900) — [brieftaube.de Reformen ab 2025](https://www.brieftaube.de/news/verband/933-reformen-ab-2025.html)
- The VDBT "Preisliste" document exists (2013, 2018) — [Preisliste PDF](https://www.hauernet.eu/HIR/Hir2018/RegVGrp/5Flug.pdf)

**Belgium (KBDB / RFCB)**
- Disciplines named in the sport regulation: kleine snelheid, grote snelheid, kleine halve fond, grote halve fond, fond, grote fond; Ronde van België in autumn. **Young-bird races may not exceed 550 km.** Championships end on the weekend of the last national race — [KBDB Nationaal Sportreglement 2024](https://www.kbdb.be/wp-content/uploads/2024/03/nationaal-sportreglement-vanaf-23-02-2024-tot-heden.pdf)
- **Speed ranking to 4 decimals**, down to a minimum speed of **800 m/min**. Below that, "winst en verlies" (gain and loss) of 1 minute per 800 m distance difference from the centre point — same source
- Sale lists must state the prize distribution "per drie, per vier, enz." (per 3, per 4…), so the prize ratio varies by organiser — same source
- Results must list number of fanciers, birds entered, country code, ring number and year, entry order, and for each fancier's first bird the number of birds entered by that fancier — same source
- National championships 2026: only prizes **per 4** (1:4, no fractions) count; one race per discipline needs at least 50 birds and 10 fanciers; for ace pigeons, classification **per 10** (1:10). With equal prizes, the lowest coefficient wins (the KBDB coefficient appears to be prize ÷ birds × 100; the text was broken) — [KBDB Bondsblad 1/2026](https://www.kbdb.be/wp-content/uploads/2026/04/KBDB_BROCHURE-1-2026-8.pdf) (search snippet only; the PDF exceeds 10 MB and could not be read)

**Netherlands (NPO)** — [NPO Wedvluchtreglement 2025](https://www.duivensportbond.nl/uploads/files/ledenraad/2025/8%20maart%202025/Bijlage%2010b%20-%20Wedvluchtreglement%20(maart%202025).pdf)
- Art. 22 "eigen snelheid": distance in metres from NPO coordinates via the NPO algorithm; clock deviation per bird in seconds; flight time in minutes; speed = distance / flight time in **m/min, rounded to 3 decimals**; distance shown in km to 3 decimals; arrival time to the whole second; IEEE 754 double precision, rounding only for display.
- Art. 27 **neutralisation:** if not all prizes are won on release day, the race is neutralised from **half an hour after sunset to half an hour before sunrise**. NPO publishes a yearly table, and a model set by the Ledenraad applies for the first night only. ZLU races use international neutralisation times.
- The result must contain release place, prize winners, birds entered per winner, loft distance in km, arrival time, speed to 3 decimals in m/min, ring numbers with year, each prize, championship points and the bird's rank on the basketing list.
- Prize and pool distribution are set by each organiser (Art. 28).
- Young birds' maximum distance is set by Afdeling (e.g. Afdelingen 1–4 up to Orléans).
- National races in 2025: prize ratio **1 op 3** — [NPO Richtlijnen nationale concoursen 2025](https://www.duivensportbond.nl/richtlijnen-nationale-concoursen-2025) (search snippet). Compuclub computes GP/national races — same source. Eijerkamp result tables use "Prizes (1:4)" — [Eijerkamp results](https://www.eijerkamp.com/pigeon-race-results/2023)

**Poland (PZHGP)** — [PZHGP Regulamin GMP 2026](https://065.oddzial.com/files/308/REGULAMINGENERALNEGOMISTRZOSTWAPOLSKINA2026ROK_171125_160445_91225_105849.pdf); [PZHGP GMP 2025](https://pzhgp.pl/wp-content/uploads/REGULAMIN-GENERALNEGO-MISTRZOSTWA-POLSKI-NA-2025.pdf)
- GMP 2026: max 9 flights (4 of 285–475 km, 3 of 475–700 km, 2 >700 km), 9 May–26 July 2026; competition lists **1:4 ("czyli obejmujących 25%")**; a nominated series of 10 birds, of which at most the first 5 score; **points with a 20% decrease, the first bird getting 40 (285–475 km), 60 (475–700 km) or 80 (>700 km)**, to 2 decimals; final = sum over 6 flights (3 + 2 + 1); pigeon lists must be in PZHGP.online by 24 April.
- Regional Olsztyn 2026 lists are computed on **1:5**, with a variable series of 5 birds for flights over 700 km — [Okręg Olsztyn 2026](https://0244.oddzial.com/files/222/regulaminokregolsztyn2026_161225_221512.pdf) (search snippet)
- Categories A, B, C, D, M: ranking by number of prizes ("konkursy") with the full limit, then by the sum of coefficients (współczynnik), lower is better — [Okręg Częstochowa 2024](https://okreg-czestochowa.pzhgp.net/PZHGP/pliki/okreg-czestochowa/Dokumenty/20240202063718Regulaminokregu2024.pdf) (search snippet)
- An old PZHGP formula sheet (2010) uses mean flight distance and a point-loss coefficient — [PZHGP Rzgów "Wzory"](https://rzgow.pzhgp.net/PZHGP/pliki/pzhgp-rzgow/Dokumenty/20100920190146Wzory.doc) (search snippet, outdated)

### Inferences
- **The rules are not the same everywhere.** Common: speed = metres / minutes from official coordinates; ranking by speed; prize lists as a fraction of entries; ETS. Different: prize ratio (1:3, 1:4, 1:5/20%, 1:10 for aces), score type (coefficient, As-Punkte or points), rounding (2, 3 or 4 decimals), neutralisation window, category names and bands, caps (5,000), team or series rules.
- The German As-Punkte look consistent with a linear scale (100 for 1st, ~50 at the middle place, near 0 for the last), but the exact formula was not found, so I would not implement it.
- For Porumbar, a "coefficient" only makes sense as the FCI/RO variant. Labelling it "Coeficient FCI" and applying the 5,000 cap is the safest universal choice. Country-specific scores (As-Punkte, PL points) would be optional extras.

### Gaps
- Hungarian 2026 OSVSZ text not read (docplayer unreachable). Polish categories A/B/C/D/M distance bands and the exact współczynnik formula not confirmed. The exact KBDB ace coefficient formula (×100?) is not verified. VDBT As-Punkte formula and adoption status of the 2025 reforms are not verified.

## 5. How results are written on pedigrees

### Takeaway
No single standard notation exists. Western catalogues typically write **place + level + race + entries** (e.g. "1. Prov. Hirson 4,500 p."). National rules mandate what result lists contain, not how pedigrees write them. Porumbar's "1e-197KM-10023P-'26" is a reasonable compact local style, but not an official format.

### Cited Findings
- Belgian/Dutch catalogue style: "1. Provincial Hirson against 4,500 pigeons", "1, 2, 3 Provincial and 15. National", with abbreviations "Prov." and "Nat." — [Eijerkamp news](https://www.eijerkamp.com/latest-news/72944/athos-winning-1-provincial-hirson-against-4500-pigeons); [Eijerkamp Orleans](https://images.eijerkamp.com/latest-news/72994/superb-orleans-573-km-starting-1-2-3-provincial-and-15-national)
- German pedigrees often sum As-Punkte (e.g. "Total: 712,81 Ass-Punkte", 10× set, 10 prizes) — [Herbots pedigree PDF](https://s3.herbots.be/herbots-platform/DV03139-23-1444_ped.pdf) (search snippet)
- KBDB allows publishing only prizes provable from results in the seller's possession, and requires stating the prize distribution (per 3, per 4) on sale lists — [KBDB Nationaal Sportreglement 2024](https://www.kbdb.be/wp-content/uploads/2024/03/nationaal-sportreglement-vanaf-23-02-2024-tot-heden.pdf)

### Inferences
- Porumbar's line could add the **list level** (club / county / national, e.g. "1 Jud.", "15 Nat.") and optionally the release place, since that is what readers from BE/NL/DE expect. The "'26" year and km are useful. "1e" is a Dutch-style ordinal; Romanian usage is "loc 1" or "1".

### Gaps
- I found no official Romanian pedigree notation standard, and no source for a "1/2345" (place/entries) convention.
