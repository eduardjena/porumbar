# Rezultatele concursurilor columbofile în România: columba.ro, federații, formate și importul în Porumbar

Notă de metodă: am citit exemplul anonimizat `docs/exemple/clasament-columba-lipit.txt` și am vizitat pagina principală columba.ro, `robots.txt`, termenii, politica de confidențialitate și indexul de clasamente `/clasamente/`. **Nu am deschis paginile individuale de clasament** (`/2026/clasamente.php?...`), pentru că `robots.txt` le interzice tuturor roboților (vezi Q3). Structura coloanelor vine din exemplul lipit de utilizator. Nicio persoană reală nu e numită aici.

## Q1. Ce este columba.ro, cine îl administrează și ce pagini are

### Takeaway
columba.ro este site-ul UNCR – Columba (Uniunea Națională a Columbofililor din România, membră FCI din 1969). Afișează în HTML clasamente live și finale pe concurs (organizator = filiala de județ), catalogul național, centralizări pe filiale și are o zonă de membri plus o aplicație mobilă. Nu are un API public documentat, export Excel sau CSV ori RSS.

### Cited Findings
- Site-ul îl administrează „UNCR – Columba”. Antetul spune „MEMBRĂ FCI DIN 1969”, subsolul „COLUMBA © 2023”, iar sediul e în Sectorul 1, București (Str. Făgăraș nr. 14 în politica de confidențialitate). — [columba.ro](https://www.columba.ro/); [Politica de confidențialitate](https://www.columba.ro/politica-de-confidentialitate/)
- Meniul principal are: Despre noi (statut `/despre-noi/statutul-ufcr/`, conducere, istoric), Comunicate, Campioni (`/campioni/`), Competiții (`/competitie/`), Clubul Gold, Internațional, Magazin, Licitații, Anti-doping, căutare și „Devino membru”. Pe pagina principală nu apare niciun link direct spre clasamente. — [columba.ro](https://www.columba.ro/)
- Pagina de competiții `/clasamente/` are trei liste:
  - **LIVE**: plan de îmbarcare `index.php?p=imbarcare_live&idc={conc}&tip=plan` și clasament live `../2026/clasamente_live.php?tip=1&idj={j}&idconc={conc}&id_sc={sc}&nr_plan={n}&tl={timestamp}`;
  - **ULTIMELE** (~30 de rezultate recente): `../2026/clasamente.php?tip=1&idj={j}&idconc={conc}&tehnic={j}&id_plan={plan}`, cu titlul „Nr. X din DD.MM.2026 / DISCIPLINĂ” (VITEZĂ, DEMIFOND, FOND și combinații);
  - **CLASAMENTE PROVIZORII**, goală în afara sezonului („sezonul nu a început!”).
  — [columba.ro/clasamente](https://www.columba.ro/clasamente/)
- Tot acolo sunt cataloagele 2026: național `../catalog/2026_catalog_columba.php`, provincial, TDS (Tineri/Doamne/Seniori), Gold, Olimpic, WBP (World Best Pigeon) și etape naționale Maraton/Extrem. Mai sunt centralizările pe filiale `../app26/centralizari.php?do=porumbei|situatie|situatie_cresc`, instrumente (sisteme de constatare, calculator, ghiduri de lansare, lista dopajului) și un link „Autentificare MEMBRI” (`index.php?p=anunt_imbarcare`). — [columba.ro/clasamente](https://www.columba.ro/clasamente/)
- Formatul paginii de clasament, după exemplul lipit:
  - stare: „CLASAMENT FINALIZAT – dată și oră” și „CLASAMENT OMOLOGAT – dată și oră”, plus responsabilul tehnic sportiv al filialei și telefonul lui;
  - trei taburi: **CLASAMENT CRESCĂTORI | PV LANSARE | DISTANȚE GPS**;
  - antet: „CLASAMENTUL CONCURSULUI NR. n / Organizator: <filiala>”, categoria (VITEZĂ), data și locul lansării, coordonatele lansării (în grade-minute-secunde și zecimal), LANSARE, CONCURS CREAT, DATA DESIGILARE (MAX), PORUMBEI ANGAJAȚI, PORUMBEI CLASAȚI, NR. COLUMBOFILI, PRIMUL și ULTIMUL PORUMBEL, răsăritul, TIMP DE NEUTRALIZARE și procentul sosiților la închidere;
  - la final: „CACHED / Now / Last update / Next update” (pagina se regenerează cam o dată pe minut).
  — `C:\dev\porumbar\docs\exemple\clasament-columba-lipit.txt` (copiat de pe columba.ro de utilizator)
- Coloanele tabelului, în ordine exactă: `NR.CRT. | NUME PRENUME | COD | CDC | LOCALITATE | DISTANTA | MATRICOL | AN | E | X | ZI | H | M | S | T.REAL | VIT.MED. | PENALIZ. | FCI | CLS.`. Un rând tip: `1 | <Crescător> | VL9001 | <club> | <localitate> | 196608 | 0276971 | 2025 | (gol sau *) | F | 1 | 10 | 15 | 43 | 134.7167 | 1459.42 | 0.10 | 0.20 | 1`. — același fișier
- Există aplicația mobilă „Columba” (App Store id6446206884), publicată de federație, cu contactul secretariat@columba.ro. Descrierea spune că aplicația unește filialele din toate județele pentru Campionatul Național și Campionatul Olimpic. — [App Store](https://apps.apple.com/pl/app/columba/id6446206884)
- Același motor de clasamente („COLUMBA – Clasamente 2026 – PROVIZORIU”) apare și pe anunturi-porumbei.ro: `clasamente_2026.php?tip=1&idj=54&idconc=NNNNN&tl=...`, filtre `tipc=fm` (fond-maraton) și `tipc=vd` (viteză-demifond), plus distanțe GPS în `afisdistante3.php?idconc=…&idj=54`. Columba.ro trimite chiar el la acest site pentru clasamentele provizorii. — [anunturi-porumbei.ro](https://www.anunturi-porumbei.ro/clasamente_2026.php?tipc=fm); [columba.ro/clasamente](https://www.columba.ro/clasamente/)

### Inferences
- **DISTANTA** e în metri (196608 = 196,608 km), **T.REAL** în minute (lansare 8:01 → sosire 10:15:43 = 134,7167 min), iar **VIT.MED.** în m/min (196608 / 134,7167 = 1459,42). Calculul se verifică pe rândurile din exemplu.
- **MATRICOL** + **AN** formează inelul fără prefixul de țară: `0276971` + `2025` ≈ `RO-25-0276971`. Formatul RO-AA-NNNNNNN (7 cifre) apare și pe pedigree-urile de licitație, de exemplu „RO-25-1326835”. — [mc-auctions pedigree PDF](https://www.mc-auctions.com/wp-content/uploads/2026/01/RO-25-1326835.pdf)
- **X** e sexul (M/F). **ZI** e ziua sosirii (1 = ziua lansării). **COD** e codul crescătorului (prefixul județului + număr). **CDC** pare să fie clubul sau asociația. **E** (`*` sau gol) pare să marcheze porumbeii nominalizați sau desemnați, dar sensul nu e confirmat.
- **PENALIZ.** și **FCI** cresc constant pe loc (0,10/0,20, 0,20/0,40…). Seamănă cu coeficienți de tipul loc×1000/angajați (1×1000/10023 ≈ 0,10), dar etichetele sunt neconfirmate.
- **CLS.** pare să fie o clasă sau categorie.
- Parametrii `idj`, `idconc`, `id_plan` din URL arată că fiecare concurs are un ID numeric. Un link spre un clasament e deci, probabil, stabil, cu excepția lui `tl`, care pare un timestamp de cache.

### Gaps
- Nu am verificat dacă există clasamente „pe porumbei” separate, ași sau pagini „rezultatele mele” pe crescător (cel mai probabil în zona de membri sau în aplicație). Paginile sunt interzise de robots sau cer login.
- Nu am verificat dacă paginile de clasament au print view, PDF sau Excel. Pe index nu apare niciun export, doar PDF-uri pentru documente (tabel dublă clemare, lansatori).
- Nu am verificat apelurile de rețea (JSON). Din HTML-ul indexului reies doar pagini PHP.
- Nu se știe de când există sistemul online. Copyright-ul spune 2023, dar robots.txt are directoare de an de la 2012.

## Q2. Termeni de utilizare, robots.txt, drepturi și GDPR

### Takeaway
robots.txt interzice explicit tuturor roboților exact căile cu clasamente (`/clasamente/`, `/2012/`…`/2027/`, `/app09/`…`/app27/`, `/android_login_api/`, `/files/`). Termenii revendică toate materialele ca proprietate UNCR și interzic copierea „în vederea comercializării”. Un fetch automat de pe serverul aplicației este deci contrar voinței exprimate a site-ului. Lipirea textului de către utilizator e altceva.

### Cited Findings
- robots.txt, pentru `User-agent: *`: Disallow `/k/`, `/revista/`, `/android_login_api/`, `/app/`, `/2012/` până la `/2027/`, `/clasamente/`, `/berlin/`, `/banners_clasamente/`, `/files/`, `/licitatii/`, `/ro/`, `/app09/` până la `/app27/`. bingbot, MJ12bot și MSNBot sunt blocați complet (`Disallow: /`). — [columba.ro/robots.txt](https://www.columba.ro/robots.txt)
- Termenii (actualizați pe 9 aprilie 2024) spun că materialele „sunt proprietatea UNCR – Columba” în lipsa altor precizări. Copierea informațiilor în vederea comercializării e o acțiune neautorizată, iar „accesul neautorizat” se pedepsește conform legii. Termenii nu pomenesc explicit roboții, scrapingul, bazele de date sau clasamentele. Contact pentru proprietate intelectuală: secretariat@columba.ro. — [Termeni și condiții](https://www.columba.ro/termeni-si-conditii/)
- Politica de confidențialitate tratează datele din înregistrare și comenzi (temeiuri GDPR art. 6(1)(a), (b), (c), (f)). Nu spune nimic despre publicarea numelor și localităților în clasamente. Contactul DPO este secretariat@columba.ro. — [Politica de confidențialitate](https://www.columba.ro/politica-de-confidentialitate/)
- Pe anunturi-porumbei.ro nu am văzut termeni sau directive de export pe pagina cu clasamente. — [anunturi-porumbei.ro](https://www.anunturi-porumbei.ro/clasamente_2026.php?tipc=fm)

### Inferences
- Clasamentele conțin date personale: nume, localitate, cod de crescător și, în antet, telefonul responsabilului. Dacă Porumbar stochează doar rândurile utilizatorului însuși (porumbeii lui), riscul GDPR e mic. Dacă importă clasamentul întreg, aplicația devine operator pentru datele altor crescători, fără temei clar. Varianta sigură: păstrezi doar rândurile proprii plus totalurile (angajați, clasați, km).
- În UE, dreptul sui-generis asupra bazelor de date (Directiva 96/9/CE) poate proteja colecția de clasamente chiar dacă faptele simple (loc, viteză) nu sunt opere. Este o inferență juridică generală, nu o sursă verificată.

### Gaps
- Nu există un acord sau un API oficial. Nu am găsit nicio poziție publică a UNCR despre reutilizarea clasamentelor de către aplicații terțe. Ar trebui întrebat direct (secretariat@columba.ro).
- Nu am verificat robots.txt-ul anunturi-porumbei.ro.

## Q3. Alte surse românești: federații, cluburi, Facebook, ceasuri

### Takeaway
În România există cel puțin două structuri. **UNCR – Columba** (columba.ro), cu un sistem online de clasamente pe filiale. **FNCPR/FCPR** (Federația Națională a Crescătorilor de Porumbei din România), care are propriul Regulament Național Sportiv și un „Program Național de Clasamente”. N-am găsit un site oficial cu clasamente FNCPR. Mai e menționată și o uniune UCPR, cu program propriu de clasamente.

### Cited Findings
- Regulamentul Național Sportiv FNCPR (2016) descrie centralizarea rezultatelor în Campionatul Național organizat de F.N.C.P.R. și un „Program Național de Clasamente” care nu acceptă distanțe sub minimul categoriei. Concursurile sunt organizate de asociații columbofile. Membrii trebuie să folosească un ceas de constatare, același tip pe tot planul, altfel etapele se anulează. Județele sunt grupate (de exemplu Mureș+Harghita, Covasna+Brașov). — [RNS 2016, columbofil.net](https://columbofil.net/stiri/wp-content/uploads/2016/01/RNS-2016-NOU-1.doc)
- Presa locală vorbește de „FCPR” la Expoziția Națională de la Alba Iulia, cu premierea concursurilor naționale Berlin, Gdansk și Harkov. — [alba24.ro](https://alba24.ro/foto-zilele-columbofiliei-romane-expozitia-nationala-a-romaniei-la-alba-iulia-eveniment-organizat-de-fcpr-372530.html)
- porumbei360.ro relatează nemulțumiri ale maratoniștilor față de modificările RNS adresate conducerii FNCPR. — [porumbei360.ro](https://www.porumbei360.ro/en/blog/pigeon-enthusiasts-passionate-about-the-marathon-dissatisfied-with-the-rns-changes-message-to-the-fncpr-leadership-do-nothing-but-encourage-mediocrity/)
- O expoziție regională UCPR (zona E-SE) a folosit „programul de clasamente UCPR” pentru fișele porumbeilor. Articolul nu spune unde se publică rezultatele. — [porumbei360.ro](https://www.porumbei360.ro/en/blog/the-ucpr-regional-exhibition-e-se-area-has-successfully-completed-its-second-edition)
- columbofil.net (care găzduiește documentul RNS) apare astăzi ca site de licitații de porumbei, nu ca site de federație cu clasamente. — [columbofil.net](https://columbofil.net/)
- Cursele one-loft (OLR) din România își publică clasamentele pe Benzing Live, cu clasament AS după formula Benzing (distanța totală / timpul total). — [olr.myloft.ro](https://olr.myloft.ro/en)

### Inferences
- Pentru Porumbar înseamnă că nu toți utilizatorii sunt pe columba.ro. Membrii FNCPR sau UCPR au alte formate, probabil din alte programe de clasament, PDF-uri sau poze. Formatul columba.ro nu trebuie presupus universal.

### Gaps
- N-am găsit site-ul oficial actual FNCPR, nici formatul clasamentelor lui, nici numele programului (Compuclub? altul?).
- Nu am date despre paginile de Facebook ale cluburilor sau grupurile WhatsApp. Facebook nu se poate citi fără login, iar căutările nu au întors pagini relevante.
- Nu am găsit date despre cât se mai folosesc ceasurile mecanice și clasamentele pe hârtie. RNS cere doar „ceas de constatare”. Benzing încă produce ceasuri, azi cu mecanism quartz și imprimantă ([orologeria.com](https://orologeria.com/english/repaired/repaired015.html)). Ponderea mecanic/electronic în România rămâne necunoscută.

## Q4. Cluburile maghiare din Transilvania și MyPigeons (Benzing)

### Takeaway
N-am găsit dovezi că cluburile din Harghita, Covasna, Mureș sau Bihor își publică rezultatele pe galambom.hu sau MyPigeons. Ca membri ai federațiilor române, rezultatele lor oficiale ar trebui să intre în sistemele românești. MyPigeons (Benzing) e folosit masiv în Ungaria și Slovacia și are un format HTML/print bine structurat.

### Cited Findings
- Pagina de rezultate MyPigeons (Ungaria) are:
  - antet: Race Nr., Date, Time of Liberation, Organizer, Processed by, coordonatele GPS ale lansării, intervalul de distanțe, Series/Point System, vremea, Nr. of Pigeons, 20 % (premii), nr. membri, distanța medie, durata cursei, primul și ultimul porumbel;
  - tabel pe cluburi;
  - tabel principal: `# | Nom. | Fancier / Team | Pigeon | Arrival | Speed | Distance [km] | Loft Position | Forening | Points`, cu inele de tipul `HU-2025-D-925621`;
  - vizualizări „By Fanciers”, „HTML version” și print `/results/print/...`, cu URL-uri stabile `r-{race}-t-{id}-{slug}`;
  - fără export CSV sau PDF vizibil, footer „© MyPigeons” cu Privacy Policy.
  — [mypigeons.benzing.live (Ungaria)](https://mypigeons.benzing.live/hungary/dk/results/print/r-12414-t-129397-velka-pavlovice-1/)
- MyPigeons are și pagini în maghiară pentru Slovacia (de exemplu „Verseny sz.: 4 | Dátum: 19.05.2026 | Feleresztés ideje”). — [mypigeons.benzing.live (Slovacia)](https://mypigeons.benzing.live/slovakia/hu/results/print/by-fancier/r-14437-t-78232-milevsko/)
- Crescători români concurează și în Ungaria. Un crescător din Arad apare în clasamentul unei curse de la Dabas cu 7006 porumbei. — [eijerkamp.com](https://www.eijerkamp.com/latest-references/72524/daniel-bizgan-from-arad-romania-dominates-dabas-race-with-eijerkamp-descendants-1-2-3-4-5-6-7-8-9-10-11-12-13-14-against-7006-pigeons)
- O căutare în maghiară despre cluburi din Harghita și Covasna n-a întors nicio pagină de rezultate. — [căutare, fără rezultate relevante; singura sursă e RNS](https://columbofil.net/stiri/wp-content/uploads/2016/01/RNS-2016-NOU-1.doc)

### Inferences
- Dacă Porumbar va suporta vreodată MyPigeons (pentru crescătorii care zboară cu cluburi din Ungaria), tabelul e ușor de parsat din text lipit: inel complet cu țara, viteză, distanță în km.

### Gaps
- N-am putut confirma niciun club maghiar din România pe MyPigeons sau galambom.hu. robots.txt-ul MyPigeons nu s-a putut citi (răspuns gol).

## Q5. Cum își notează crescătorii rezultatele pe pedigree și în caiet

### Takeaway
Pe pedigree-urile românești (exemplu de la o licitație, generat cu myloft.ro) rezultatele se scriu scurt, amestecând româna cu engleza sau olandeza: locul, concursul sau categoria, uneori km și numărul de porumbei, plus anul. Inelul are forma `RO-AA-NNNNNNN`.

### Cited Findings
- Pe pedigree-ul unui porumbel românesc din 2025 (ringul `RO-25-1326835`) apar formulări de tipul „loc 1. As Maraton”, „loc 1. Maraton 2023 Buc.”, „loc 3. AS Maraton Tineret prov. Transilvania 2024”, „2. Fond Pui”, „10. Terra ORL 554 km”. Pentru strămoșii străini apar „1e Nat. Barcelona 10.685 p”, cu `p` = porumbei participanți. Footer-ul trimite la myloft.ro. — [mc-auctions PDF](https://www.mc-auctions.com/wp-content/uploads/2026/01/RO-25-1326835.pdf)
- Un alt pedigree folosește formatul „1 IANCA 248km Loc 14”. — [rezumat de căutare din pedigree-uri mc-auctions](https://www.mc-auctions.com/?p=60120) (nu l-am verificat direct)

### Inferences
- Formatul compact cerut de proiect (`1e-197KM-10023P-'26`) se potrivește cu notația internațională „1e Nat … 10.685 p”. Toate câmpurile se pot calcula din clasamentul columba.ro: loc = NR.CRT., km = DISTANTA/1000, P = PORUMBEI ANGAJAȚI, an = anul datei de lansare.

### Gaps
- N-am găsit surse despre caietele de mână ale crescătorilor vârstnici sau despre convenții oficiale de notare pe pedigree în România.

## Q6. Concluzia practică: ce variantă de import e cea mai sigură

### Takeaway
Cea mai sigură variantă, tehnic și legal, e **(a) lipirea textului copiat** de utilizator, combinată cu **(d) filtrarea rândurilor proprii** după nume, COD sau inel (MATRICOL+AN). **(c) Citirea unei poze sau a unui PDF** e utilă pentru FNCPR, cluburi și hârtie. **(b) Fetch-ul automat după link** de pe columba.ro contrazice robots.txt și nu e recomandat fără acordul UNCR.

### Cited Findings
- Textul lipit păstrează tabelul cu tab-uri și antetul complet (angajați, clasați, nr. columbofili, data, locul lansării, categoria). E suficient pentru loc, km, viteză și coeficient. — `C:\dev\porumbar\docs\exemple\clasament-columba-lipit.txt`
- robots.txt interzice tuturor roboților `/2012/`…`/2027/` și `/clasamente/`, adică exact căile clasamentelor (`../2026/clasamente.php?...`). — [robots.txt](https://www.columba.ro/robots.txt); [columba.ro/clasamente](https://www.columba.ro/clasamente/)
- Termenii interzic copierea în scop comercial și „accesul neautorizat”. Porumbar e o aplicație cu abonament. — [Termeni](https://www.columba.ro/termeni-si-conditii/)

### Inferences
- **(a) Lipire text**: o parsare robustă a antetului `NR.CRT.\tNUME PRENUME\t…` după denumirile coloanelor, nu după poziție, cu toleranță la spații în loc de tab-uri (copierea de pe telefon). Utilizatorul face copierea în browserul lui, ca membru, iar aplicația nu accesează site-ul. Riscul legal e minim.
- **(b) Link**: tehnic e simplu (ID-uri numerice stabile, HTML), dar e contra robots.txt și a termenilor, deci risc de blocare IP și conflict cu UNCR. Merge doar cu permisiunea scrisă a UNCR sau printr-un API oferit de ei. Un compromis acceptabil ar putea fi ca aplicația doar să deschidă linkul în browserul utilizatorului, care apoi copiază textul.
- **(c) PDF sau poză**: acoperă FNCPR, cluburile mici, hârtia și pozele din grupuri. Necesită OCR sau un model de viziune (se potrivește cu „citirea pozelor pe credit” existentă). Erorile pe inele și ore cer confirmare manuală.
- **(d) Căutarea rândurilor proprii**: după COD (cel mai sigur), apoi după inelele porumbeilor din aplicație (MATRICOL+AN față de `RO-AA-NNNNNNN`), abia apoi după nume (fără diacritice, cu echipe de tipul „X + Y”). Stochezi doar rândurile proprii plus totalurile, nu clasamentul întreg (minimizare GDPR).
- Pentru vârstnici: un singur buton „Lipește clasamentul”, apoi aplicația arată „Am găsit 3 porumbei de-ai tăi” și utilizatorul confirmă.

### Gaps
- Nu am confirmat dacă aplicația mobilă Columba sau zona de membri permite copierea textului ori are export pentru „rezultatele mele”. Un astfel de export ar fi cea mai bună sursă de import.
- Nu știm dacă UNCR ar accepta un parteneriat sau un API. Trebuie întrebat direct.
