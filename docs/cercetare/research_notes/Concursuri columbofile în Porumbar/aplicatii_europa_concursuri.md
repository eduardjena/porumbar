# European pigeon apps and programs: race results (concursuri), features and fancier sentiment

Scope: race/results side only. Pedigree-from-photo, QR and market sizes are already covered in the earlier reports ("Aplicații columbofile în lume", "Aplicații columbofile în Ungaria") and are not repeated here. Research date: 2026-11-19. Many vendor pages, App Store pages (HTTP 429) and forums could not be read in full; gaps are listed per question. "(marketing)" = claim only from the vendor's own page.

Quick map of who does what (details and sources below):

| Product | Type | How results get in | Results on pedigree | Price | Platform |
|---|---|---|---|---|---|
| Benzing MyPigeons (mypigeons.benzing.live) | federation/club results platform (also hosts Hungary's galambom.hu) | admin imports ETS readouts (Tipes, TauRIS, Mega named), Excel/CSV, manual; linked to pigeons by full ring number | via Benzing Pedigree.Live ("import certified race results") | not published for fanciers | web, 24 languages |
| BENZING Live app | clock companion app | live from own Benzing clock via Smart Hub | no | free | iOS/Android |
| Benzing Pedigree.Live | pedigree web app | imports from MyPigeons.Live | yes (count not stated) | 2-month free trial; price not on page | browser (PC/Mac/tablet/phone) |
| Bricon "PAS app" | clock companion app | from own PAS box / PAS-live | no | free | iOS |
| Compustam (Compuclub, NL) | Windows loft program | results at 16 levels (club…national); import source not stated | auto-picks best results onto pedigree (marketing) | €150 (v9, 2020) + €25/yr cloud | Windows (+cloud) |
| pigeonroots (DE) | phone-first web app | by hand, from price lists, or "L-Datei" (season file, Profi tier); no clock connection | yes, parents and grandparents' results; max 3 of 4 placings per flight | free basic; Profi €59/yr founders, then €79/yr | browser, phone-first |
| AviRings Results / Ped (SI) | results SaaS for organisers + pedigree | upload files from Unikon, Tauris, Tipes, Benzing, Bricon | automatic when pedigree is created | on request | web |
| Hodowla 3000 (PL) | pedigree program | finds owner's results in one-loft race (MWG) lists by first+last name | yes, MWG results go into pedigree | 400 zł once | Windows, Android, browser |
| Moje Asy (PL) | web app | manual entry | not stated | 47 zł/yr | browser (phone/PC) |
| Gołębiarz.pl (PL) | web app | not stated | not stated | 0 / 490 / 990 zł/yr net | browser |
| Pigeon Planner (BE) | desktop program | per-pigeon results (manual) | not stated | free | Windows/Linux/macOS |
| PigeonDB | web app | "log every training toss and race" (method not stated) | not stated | trial then plans | browser, 16 languages incl. RO, HU |
| Hawkeye (UK/US) | desktop program | Winspeed merge file, TauRIS e-clock file | not stated | Pro $79 | Windows |
| Columba (UFCR, Romania) | federation app | federation-run (basketing announcements, ring-series validation) | no | free | iPhone only |

## 1. How do results get into the app (clock/federation link, file import, ring matching, manual entry)?

### Takeaway
Only the clock makers' and federations' own systems get results automatically; independent loft/pedigree apps rely on file imports (federation "L-files", Winspeed merge files, Excel/CSV, old-program backups) or manual typing, and matching is done by ring number (or, in one Polish case, by the fancier's name). No independent app found has a live connection to electronic clocks.

### Cited Findings
- **Benzing MyPigeons**: every pigeon is identified by full ring number (country, year, organisation code, number, e.g. `SK-2022-01002-783`); "the same ring number cannot exist twice" within one federation; if two clubs basket the same pigeon both arrivals link to one record; unknown rings are created automatically by manual race entry or BENZING Live import; fanciers can add pigeons to "My Pigeons" "on their own – no administrator required" — [MyPigeons guide: Pigeons](https://mypigeons.benzing.live/en/guide/pigeons/)
- **MyPigeons import paths** (written for administrators, not fanciers): manual online entry into a temporary table; preformatted Excel (.xls); CSV (UTF-8, 13 fixed fields: fancier ID, basketed count, clock deviation, country, year, organisation, ring, sex, nomination, day, hour, minute, second); ETS electronic import from clock readouts, naming Tipes, TauRIS and Mega as examples. Ring shortcuts: default country per organisation, separators `,` `.` space or `-`, hen marked with `*` or `e`, German leading zero added automatically. Excel/CSV accept only numeric rings; a Hungarian ring like "D51236" must be entered with "D" as organisation — [MyPigeons: Data import](https://mypigeons.benzing.live/en/guide/data-import/)
- Hungary: official race data may only be processed and stored in galambom.hu (hosted on Benzing MyPigeons); organisers must upload results within 8 days; the federation publishes readout guides for Benzing, Bricon, Mega, Tauris and Tipes clocks — (already in earlier HU report) [MPSZ regulation 2023](http://postagalambsport.hu/wp-content/uploads/2023/01/OSVSZ-2023.01.27.-TELJES-ELFOGADOTT.pdf); [MPSZ clock readout guides](https://postagalambsport.hu/versenykiirasok/versenyadatok-kiolvasasa-elektronikus-orakbol/)
- **BENZING Live app**: arrival data from the fancier's loft reaches phone/tablet in real time only when the BENZING Live Smart Hub is connected; push notifications for training and race arrivals; non-Benzing users can follow a One Loft Race and other fanciers — [mwm.ai mirror of App Store listing](https://mwm.ai/ko/apps/benzing-live-v2/6746183081); [App Store](https://apps.apple.com/app/id6746183081)
- **Benzing Pedigree.Live**: "In conjunction with MyPigeons.Live, you are able to import accurate certified race results into your pedigrees" (marketing; page does not say it is automatic) — [benzing.cc/pedigree](https://www.benzing.cc/pedigree/)
- **Bricon PAS app**: external display of the fancier's PAS box and PAS-live; push notifications when own pigeons arrive and for first arrivals in the club; retrieve training results, including older ones stored in the cloud; multiple PAS boxes and user accounts — [App Store: PAS app (Bricon nv)](https://apps.apple.com/lu/app/pas-app/id1497541144)
- **pigeonroots (DE)**: "Reiseergebnisse kommen von Hand, über Preislisten oder die L-Datei ins Programm"; "Nicht dabei ist bisher ein Anschluss an Konstatieruhren" (no clock connection yet); Compustam (.bck) and La Paloma (.LPWBackup) backups carry results over; CSV/Excel import with preview — [pigeonroots FAQ](https://pigeonroots.de/fragen)
- **pigeonroots L-Datei**: the season file from the German price-flight calculation service (Eden/Riro), downloaded via Flugexplorer; contains per flight date, release point, loft distance, number entered, up to four lists (RV, FG/TG, RegGr, RegV) with place and competition size, each bird's ring and speed (m/min); no release time, no prize count, non-arrivals not imported; birds matched by year + club number + running number; re-import of a newer file only adds missing results; requires Profi tier — [pigeonroots: L-Datei](https://pigeonroots.de/l-datei)
- **AviRings Results** (organiser SaaS): past race data "recorded in previously used time-keeping systems (such as Unikon, Tauris, Tipes, Benzing, Bricon…)" can be transferred by uploading files (marketing) — [AviRings Results](https://www.avirings.com/avirings-results)
- **AviRings Pedigree** import from Columba XT, La Paloma, Compustam, Excel; full import done by vendor for a one-time €99 — [AviRings pedigree: pigeon import](https://pedigree.avirings.com/NewsAndUpdates/pigeon-import) (seen via search summary)
- **Compustam (NL)**: "Racing results can be added at 16 different levels eg. Club, Section, Federation, National etc." (marketing; import source not stated on the page) — [Compuclub: Compustam](https://www.compuclub.nl/engeland/compustam.html)
- Netherlands: Compuclub currently calculates results and championships from race data; this stays until 2029, after which race data is planned to go directly to the NPO Cloud — [NPO digitalisation strategy 2026](https://www.duivensportbond.nl/uploads/files/ledenraad/2026/7%20maart%202026/8b1%20Digitaliseringsstrategie%20NPO%20Cloud%202026%20v1.pdf) (seen via search summary); NPO plans to open access to other programs only around 2030 (earlier report) — [NPO strategy v1](https://www.duivensportbond.nl/uploads/files/ledenraad/2026/7%20maart%202026/8b%20Digitaliseringsstrategie%20NPO%20Cloud%202026%20v1.pdf)
- **Hodowla 3000 (PL)**: "Program znajduje twoje wyniki z MWG po imieniu i nazwisku" (finds your one-loft-race results by first and last name); does not mention PZHGP or clocks — [hodowla3000.pl](https://hodowla3000.pl/)
- Poland: PZHGP sections publish race lists ("listy konkursowe") as PDF files on pzhgp.net — [example list, Rybnik section, Lubin 2024](https://0422.pzhgp.net/PZHGP/pliki/0422/Listy/45b8178d-51b6-43d9-afb8-dfc1f9a9f6b6/20240908Lubin.pdf)
- **Moje Asy (PL)**: "Dodawaj wyniki lotowe i analizuj je w każdym sezonie" — manual entry, no import mentioned; free demo allows only one race — [mojeasy.pl](https://www.mojeasy.pl/)
- **Hawkeye**: members can import the Winspeed merge file produced by the club race secretary "so members don't need to enter clocking data"; TauRIS e-clock file import also listed — [Comproware Winspeed merge article](https://www.comproware.com/component/rsticketspro/view-article/16:creating-a-winspeed-merge-file-for-import-into-hawkeye?Itemid=157); [Comproware features](https://comproware.com/features-mainmenu-27) (seen via search summary)
- eWinSpeed (US): import from old WinSpeed should be run only once, since repeating "will replace all data" — [pigeon.org eWinSpeed tutorial](https://www.pigeon.org/pdf/ewinspeedtutorial.pdf) (seen via search summary)
- UK: RPRA results software is free for member organisations and downloads clock-station results — [RPRA Results Software](https://www.rpra.org/wp-content/uploads/2023/05/RPRA-Results-Software-240124.pdf) (seen via search summary)
- **Romania – Columba (UFCR)**: free iPhone app by Uniunea Federațiilor Columbofile din România; "COLUMBA uneste Filialele Columbofile din toate judetele tarii pentru a organiza Campionatul National…"; version history mentions provisional ranking, "Supercup" ranking button, ring-series validation, basketing announcements and confirmations, notifications; no ratings yet — [App Store DE: Columba](https://apps.apple.com/de/app/columba/id6446206884)
- **MyLoft (RO)**: its OLR site links to Benzing live rankings on oneloftrace.live and streams arrivals — [olr.myloft.ro](https://olr.myloft.ro/en) (seen via search summary)
- **Pigeon Planner**: results "can be given for each pigeon and then be compared between all races and pigeons" — no import described — [pigeonplanner.com](https://www.pigeonplanner.com/)

### Inferences
- The realistic options for an independent app are: (a) manual entry, (b) import of a federation/club file (L-Datei-like, Winspeed merge, Excel/CSV, PDF race lists), (c) "find my results by name/ring" in public result lists (Hodowla 3000 pattern). A live clock link is reserved to clock makers (Benzing, Bricon, Unikon, Tauris, Tipes).
- In Romania the federation app (Columba/UFCR) already handles basketing and championship rankings; per-fancier race history inside it is not documented. Any Porumbar results feature would likely need manual entry or reading the published result lists (PDF/photo), since no public API was found.
- The Hungarian ring "D" letter limitation in MyPigeons Excel import shows ring-format parsing is a real pain point for mixed RO/HU lofts.

### Gaps
- Tauris (TopTauris / "TAURIS | MUB" app) and Unikon (Unikon Online / UNIKON-web): no readable feature or price pages found; only mentioned as clock systems whose files others import. A Dutch UNIKON flyer exists (unikon.nl, 2023) but its text could not be extracted.
- Compuforum / Mijn NPO fancier-facing features: not found.
- PZHGP.online fancier features (whether a fancier sees own results per pigeon): not found.
- PIPA (pipa.be) results database and Pigeon Paradise / Pigeonroots-like ranking tools: searches returned nothing usable.
- Columba XT, La Paloma (DE), "Taubenmanager", Pigeon Manager, Columba Pro, Pigeon Organizer: results-import details not found (La Paloma page: Windows, V19.01, annual service license, no results info — [bas-riro.de](https://www.bas-riro.de/LaPaloma/index.html)).
- Whether FCPR/UFCR publish results as downloadable files (PDF/Excel) for fanciers: not found.

## 2. What do they show (per-pigeon history, statistics, aces, championships, prize %, best birds, offspring performance, maps, live arrival, weather, basketing, notifications)?

### Takeaway
Clock/federation platforms show live arrivals, rankings and notifications; loft programs show per-pigeon season history, ace points and "best birds" lists; only a few (pigeonroots, Gołębiarz.pl, PigeonDB) add bloodline rankings, weather or route maps. Nothing found presents results in a simple "how did my bird do" view designed for elderly users.

### Cited Findings
- **MyPigeons pigeon profile** holds sex, colour, name, photo, parents, pedigree, prizes and distances; each arrival keeps the sex entered at basketing; a warning triangle "Pigeon ownership conflict" marks a bird basketed under a non-owner — [MyPigeons guide: Pigeons](https://mypigeons.benzing.live/en/guide/pigeons/)
- **BENZING Live**: push for training and race arrivals, Smart Loft status (clock, antennas, hub, sensors), custom sounds, dark mode; OLR following — [mwm.ai mirror](https://mwm.ai/ko/apps/benzing-live-v2/6746183081). Speed is not shown during a race because release times/distances can change until the race is final; a speed push "is not currently planned" (developer reply) — [App Store: BENZING Live](https://apps.apple.com/app/id6746183081)
- **Bricon PAS app**: flight and arrival information, training results with filtering, notification sounds — [App Store: PAS app](https://apps.apple.com/lu/app/pas-app/id1497541144)
- **pigeonroots Profi**: statistics (season progress, breeding success, bloodline ranking), printable and exportable to Excel; "As-Punkte" table per pigeon (points, total, average); "Bestenlisten" across the season (marketing) — [pigeonroots.de](https://pigeonroots.de/). Ace points need the prize count, which the program estimates at 1:3 if ticked, otherwise no ace points — [pigeonroots: L-Datei](https://pigeonroots.de/l-datei)
- **Compustam**: auto-select best pigeons "based on many different selection criteria"; result lists per pigeon or per race (marketing) — [Compuclub: Compustam](https://www.compuclub.nl/engeland/compustam.html)
- **Moje Asy**: per pigeon total kilometres flown and contests won per season — [mojeasy.pl](https://www.mojeasy.pl/)
- **Gołębiarz.pl**: "Łączysz lot, dystans i pogodę, zamiast oceniać formę po jednym starcie" (combine flight, distance and weather); Standard: result comparison and weather impact; Premium: flock ranking — [golebiarz.pl](https://golebiarz.pl/)
- **PigeonDB**: Race Analysis maps each race's route, elevation and weather; "beyond the results sheet"; real-time arrival tracking claimed (method not stated) (marketing) — [pigeondb.com](https://pigeondb.com/)
- **AviRings Results**: fancier overview with photos, achievements, best pigeons; "World Best Pigeon" calculation and FCI-criteria selection; statistics as add-on module (marketing) — [AviRings Results](https://www.avirings.com/avirings-results)
- **Hawkeye**: reports "Racing Results by Station or Bird", "Performance", "Progeny"; export HTML/RTF/PDF/JPEG — [Comproware reporting](https://www.comproware.com/23-hawkeye-features/18-features-reporting)
- **Columba (UFCR)**: provisional ranking, Supercup ranking, basketing announcements/confirmations, notifications — [App Store DE: Columba](https://apps.apple.com/de/app/columba/id6446206884)
- galambom.hu (HU federation): entries, results calculation and publication, statistics, maps, lost-pigeon finder; members' "Galambjaim" (my pigeons) list — [postagalambsport.hu](https://postagalambsport.hu/2016/04/25/eredmenyszamolas-megujulva-galambom-hu/) (earlier report)

### Inferences
- "Offspring performance" (results of descendants) is explicit only in Hawkeye ("Progeny") and pigeonroots ("bloodline ranking"); this is a feature buyers of pigeons care about but it is rare.
- Prize percentage (e.g. "1:3", "1:5") is critical for ace points; pigeonroots shows that federation files may lack the prize count, so any app must let the user enter or estimate it.

### Gaps
- No source found for prize-percentage display in specific apps, championship standings inside fancier apps (beyond federation platforms), or basketing lists in loft apps.
- Tauris/Unikon fancier views unknown.

## 3. Results on the pedigree (automatic insertion, how many lines, format)

### Takeaway
Auto-placing best results onto printed pedigrees is a standard feature of established programs (Compustam, AviRings, Benzing Pedigree.Live, pigeonroots, Hodowla 3000), and auction pedigrees across Europe carry result lines; the exact line count is rarely documented.

### Cited Findings
- Compustam: "The program can select the best results of each pigeon automatically and add these to the pedigree"; pedigrees 4–7 generations (marketing; number of lines not stated) — [Compuclub: Compustam](https://www.compuclub.nl/engeland/compustam.html)
- AviRings: "when creating a pedigree for individual pigeon, their results are automatically exported as well" (marketing) — [AviRings Results](https://www.avirings.com/avirings-results)
- Benzing Pedigree.Live: imports certified race results from MyPigeons.Live into pedigrees (marketing) — [benzing.cc/pedigree](https://www.benzing.cc/pedigree/)
- pigeonroots: "Bei Eltern und Großeltern stehen die Flugergebnisse" — [pigeonroots.de](https://pigeonroots.de/); printed pedigree shows at most three of the four placings per flight; results also on the bird's page — [pigeonroots: L-Datei](https://pigeonroots.de/l-datei); pedigrees up to 4 generations, PDF — [pigeonroots FAQ](https://pigeonroots.de/fragen)
- Hodowla 3000: "Wyniki z MWG Giewont, Enduro, Krakus, Mazury, WG Podhale czy WG Roztocze trafiają do rodowodu gołębia" — [hodowla3000.pl](https://hodowla3000.pl/)
- Columba XT pedigrees printed for German auctions contain race results and ancestors (example PDFs on herbots.be) — [Herbots pedigree PDF example](https://s3.herbots.be/herbots-platform/DV1009-23-116ped.pdf) (seen via search summary)
- PigeonDB: 4- and 5-generation printable pedigrees with optional QR; results on pedigree not stated — [pigeondb.com](https://pigeondb.com/)

### Inferences
- For Porumbar's A4 pedigree, a block of 3–5 "best results" lines per bird (and fewer for parents/grandparents) would match the European norm; selection rule (best place, best coefficient, most recent) needs to be user-visible.
- Results that come from the federation (certified) carry more weight with buyers than hand-typed ones; Benzing explicitly markets "certified".

### Gaps
- Line counts and formatting rules (e.g. "1st 1.234 b.") for Compustam, Benzing, Hodowla 3000 not documented on readable pages.

## 4. Price, platform, languages

### Takeaway
Clock companion apps are free (paid via hardware); loft/pedigree programs with results range from free (Pigeon Planner) to ~€150 one-off (Compustam) or €47–€233/yr (Polish web apps); results import is often reserved for the paid tier. Romanian language: PigeonDB yes; Columba (UFCR) Romanian description; Benzing MyPigeons 24 languages.

### Cited Findings
- BENZING Live: free, no in-app purchases, App Store lists English (other translations in release notes) — [App Store](https://apps.apple.com/app/id6746183081). Smart Hub hardware required for own live data — [mwm.ai mirror](https://mwm.ai/ko/apps/benzing-live-v2/6746183081)
- MyPigeons web: English plus 23 other languages — [MyPigeons guide](https://mypigeons.benzing.live/en/guide/pigeons/)
- Bricon PAS app: free; follows device language — [App Store](https://apps.apple.com/lu/app/pas-app/id1497541144)
- Benzing Pedigree.Live: browser on PC/Mac/tablet/phone; free 2-month trial; price not on page — [benzing.cc/pedigree](https://www.benzing.cc/pedigree/)
- Compustam v9 (2020): €150 + postage; Windows 7/8/10, cloud mentioned; EN/DE/FR/NL/ES — [Compuclub](https://www.compuclub.nl/engeland/compustam.html); €25/yr cloud (earlier report) — [Compuclub NL](https://compuclub.nl/Nederland/Compustam1.html)
- pigeonroots: Basic free (no results import/statistics); Profi €59/12 months until 31.03.2027, then €79; €6.50/month — [pigeonroots.de](https://pigeonroots.de/)
- Hodowla 3000: 400 zł lifetime, all functions including MWG results; Windows, Android, browser incl. iPhone — [hodowla3000.pl](https://hodowla3000.pl/)
- Moje Asy: 47 zł/yr (page also says "Płacisz raz", contradictory); browser; editing needs internet — [mojeasy.pl](https://www.mojeasy.pl/)
- Gołębiarz.pl: Free; Standard 490 zł/yr net; Premium 990 zł/yr net; 14-day trial without card; web app — [golebiarz.pl](https://golebiarz.pl/)
- Pigeon Planner: free, Windows/Linux/macOS, many translations — [pigeonplanner.com](https://www.pigeonplanner.com/)
- PigeonDB: browser; 16 languages incl. Română and Magyar — [pigeondb.com](https://pigeondb.com/)
- Hawkeye Pro: $79 — [Comproware](https://www.comproware.com/23-hawkeye-features?start=4) (seen via search summary)
- UNIKON thuisafslag (NL): €49.90/yr for the fancier (undated flyer, 2023 metadata) — [UNIKON flyer](https://cdn.shopify.com/s/files/1/0818/9902/8754/files/UNIKON_THUISAFSLAG.pdf) (seen via search summary only; PDF text unreadable)
- Columba (UFCR): free, iPhone only (iOS 12+) — [App Store RO](https://apps.apple.com/ro/app/columba/id6446206884) (seen via search summary); [App Store DE](https://apps.apple.com/de/app/columba/id6446206884)

### Inferences
- Results features are a natural paid-tier lever (pigeonroots puts L-file import and statistics in Profi).
- Romanian-language results tooling is essentially only the federation's iPhone app; no Android federation app found.

### Gaps
- Prices for Tauris/Unikon/Bricon online services, Benzing Pedigree.Live, PigeonDB plans, La Paloma, Columba XT results module.

## 5. What fanciers praise and complain about

### Takeaway
Public reviews about results features are few; the clearest signals are: clock-app "upgrades" that removed features and broke notifications (Benzing Live, 1.0/5), fear of data loss when importing clock data into third-party software, slow initial data entry, and difficulty using results modules in desktop programs. Praise centres on automatic merge of club results ("no re-typing").

### Cited Findings
- BENZING Live: 1.0/5 from 3 ratings; reviews "Old app was better" (notifications not working; speed not shown without opening each pigeon), "Horrible upgrade" ("poorly planned with fewer features"), "New App" (notifications don't arrive, OLR tracking can't update, asks if tech support exists); developer replies ask users to email — [App Store: BENZING Live](https://apps.apple.com/app/id6746183081)
- Bricon PAS app: no ratings yet — [App Store](https://apps.apple.com/lu/app/pas-app/id1497541144); Columba (UFCR): not enough ratings — [App Store DE](https://apps.apple.com/de/app/columba/id6446206884)
- Clock-to-software import risk (2010, UK forum): "ECS wiped off my data in three clocks" when importing birds from a Unikon clock into East Coast Software; two clocks had no backup; another user: after a software update clocks had to be deleted and re-imported to sync; advice to use only the manufacturer's software for ring assignment — [pigeonbasics forum: ECS and Unikon compatibility](https://forum.pigeonbasics.com/topic/21468-ecs-and-unikon-compatibility)
- Hawkeye (2007): "it does take a long time to enter the birds initially"; one user had difficulty using the race results feature; a fancier sought "easy-to-use" software for a friend "not very computer literate" — [pigeonbasics forum: Hawkeye](https://forum.pigeonbasics.com/topic/32861-hawkeye-loft-management/)
- Praise for result merge: Hawkeye testimonial "merge my Winnspeed results into the program" (vendor-selected testimonial) — [Comproware reporting](https://www.comproware.com/23-hawkeye-features/18-features-reporting)
- eWinSpeed warns repeating the import "will replace all data" — [pigeon.org tutorial](https://www.pigeon.org/pdf/ewinspeedtutorial.pdf) (seen via search summary)
- German federation magazine notes fanciers look at the federation's RV list while individual price lists get less attention — [Die Brieftaube 09/2017](https://www.brieftaube.de/images/0x_downloads/zeitschrift/BT_09_2017.pdf) (seen via search summary only)
- Earlier report (general, not results-specific): hidden/early paywalls, crashes, forms that won't save with incomplete data, tiny text — see "Aplicații columbofile în lume" (e.g. [MyPigeon App reviews](https://apps.apple.com/us/app/mypigeon-app/id1117490387))

### Inferences
- "Don't make me type results twice" and "don't lose my data" are the two strongest needs; any import must be non-destructive and idempotent (pigeonroots explicitly advertises that re-import only adds missing results).
- Elderly users depend on others (club secretary, son) for data entry; results features that require file handling on a PC will exclude them.

### Gaps
- Could not read Google Play reviews, Polish/Dutch/German forums (duivenforum, forum-golebie, brieftauben-forum) or Facebook groups; no sentiment for Tauris, Unikon, Compustam, Pigeon Planner, Polish apps or Romanian fanciers on results. Sentiment conclusions rest on a handful of reviews and old (2007–2010) forum threads.

## 6. What is missing in the market that a simple phone app for elderly fanciers could fill

### Takeaway
No product found turns a published race list (PDF / paper / photo) into per-pigeon results on the phone without typing, and none presents results in large, simple "my birds' results" screens; the federation-level apps (Columba/UFCR, BENZING Live) are clock- or organiser-centric, iPhone-only or poorly rated.

### Cited Findings
- No independent app has a clock connection (pigeonroots says so explicitly) — [pigeonroots FAQ](https://pigeonroots.de/fragen)
- PZHGP results exist as PDF race lists — [pzhgp.net example](https://0422.pzhgp.net/PZHGP/pliki/0422/Listy/45b8178d-51b6-43d9-afb8-dfc1f9a9f6b6/20240908Lubin.pdf); Hodowla 3000 already proves "find my results by name in published lists" — [hodowla3000.pl](https://hodowla3000.pl/)
- Romanian federation app is iPhone-only, organiser-oriented, no reviews — [App Store DE: Columba](https://apps.apple.com/de/app/columba/id6446206884)
- BENZING Live users complain the new app hides speed and notifications fail — [App Store](https://apps.apple.com/app/id6746183081)
- Netherlands keeps race data closed to third parties until ~2029–2030 — [NPO strategy 2026](https://www.duivensportbond.nl/uploads/files/ledenraad/2026/7%20maart%202026/8b%20Digitaliseringsstrategie%20NPO%20Cloud%202026%20v1.pdf)

### Inferences (ideas, not verified demand)
- Photo/PDF reading of a club result list ("lista de clasament"), then matching the user's rings automatically and filling each pigeon's history — reuses Porumbar's photo-reading strength; no competitor found doing this from a photo.
- A very short manual form for one result (date, release point, place, of how many, km, optional speed), with the prize-% computed automatically; save even when fields are missing.
- Auto "best 3–5 results" block on the A4 pedigree and on the QR public page, with clear rule.
- Simple per-pigeon card: "a zburat de X ori, Y premii, cel mai bun loc"; ancestors' and offspring results in the fan tree — offspring performance is rare in competitors.
- Android support and Romanian/Hungarian rings (RO + HU with letter series) — gaps in Columba (iPhone-only) and MyPigeons import (no letter rings).
- Non-destructive, repeatable imports (no duplicates) to address the data-loss fear.

### Gaps
- No direct evidence of elderly fanciers asking for results features specifically; no Romanian forum/Facebook sentiment on results apps found; unknown whether FCPR/UFCR branches publish results as PDF/Excel consistently (would decide feasibility of photo/PDF import).
