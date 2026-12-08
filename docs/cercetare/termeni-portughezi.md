# Glosar: termenii portughezi folosiți de columbofili (RO → PT, Portugalia)

Cercetare făcută pe 08.12.2026, pentru traducerea aplicației (Pigeonrama) în portugheza din Portugalia (**pt-PT, nu Brazilia**) cu cuvintele pe care le folosesc crescătorii portughezi, nu cu cele din dicționar, și pentru citirea corectă a inelelor, pedigree-urilor, listelor de rezultate și Excelurilor lor.

## Cum s-a lucrat și cât de sigure sunt datele

**Ce dovezi s-au folosit** (cum scriu oamenii în practică, nu definiții):

- **Regulamentul federației FPC** (Federação Portuguesa de Columbofilia, ~7 000 de membri): *Regulamento Desportivo Nacional* (RDN), versiunea din 13.06.2023 [S1], și pagina FPC „Perdidos e Achados”, care descrie inelul oficial [S2].
- **Listele de rezultate reale**, citite în portalurile publice ale FPC: *Portal de Classificações Distritais 2026* (Lisabona, Porto și alte 12 districte; peste 100 000 de rânduri verificate automat pentru forma inelului) [S3], *Portal de Classificações Nacionais 2026* (Barcelona) [S4] și site-ul unui club, generat de programul de clasamente GPC [S5].
- **Pedigree-uri portugheze reale** de la licitații: GPLoft (PDF și imagini) [S6]–[S10], mc-auctions [S11], leilaodepombos.pt (inclusiv un pedigree făcut cu programul portughez *Sistema GPB* și fotografii ale cardului de proprietate al inelului) [S12].
- **Paginile personale ale crescătorilor** făcute cu programul portughez LoftGest (găzduite pe loftgest.com): ~160 de site-uri parcurse, dintre care **22 au câmpul „Côr:”** (377 de porumbei cu culoarea scrisă de crescător), plus câmpurile „Raça:”, „Tipo:”, „Pai:”, „Mãe:” [S13]. Aceasta e **sursa principală pentru culori**.
- **Programe și aplicații**: LoftGest (lista funcțiilor) [S14], aplicația portugheză *Pombal* (Google Play) [S15], Pidgree în portugheză [S16].
- **Articole de crescători** (site-uri personale): sistemul văduviei, inelarea, bolile [S17], [S18]; **anunțuri OLX** de vânzare [S19]; categoriile Expoziției Naționale [S20].
- **Notele noastre anterioare** despre Portugalia [S22] și **standardul CLDR** (prin `Intl` din Node 24) pentru date, numere, plural.

**Ce nu s-a putut verifica:**

- **Lista oficială de culori a FPC nu există public** (sau nu am găsit-o). Culorile vin din ce scriu crescătorii pe paginile LoftGest și pe pedigree-uri; sensul exact al unora (rodado, lilás, ardósia, carda, pinto, matizado) nu e explicat nicăieri.
- Motorul de căutare a fost foarte slab pe portugheza din Portugalia (întorcea mai ales pagini braziliene). Mundo Columbófilo, YouTube și forumurile nu au dat nimic folosibil; forumul Columbofilia.Net e închis.
- Portalul FPC pentru membri (*Portal do Columbófilo*) cere cont; nu am văzut lista „Pombos Recenseados” și nici vreun Excel oficial, deci titlurile de coloană din secțiunea 6 sunt **deduse** din pedigree-uri, programe și liste de rezultate.
- Nu am găsit cuvântul pentru doici (*amas*?) și nici „plantel”.

**Cum se citesc marcajele din tabele:**

- **[confirmat]**: cuvântul apare scris de crescători, de FPC sau de un program portughez în sursa din link.
- **[parțial]**: apare în sursă, dar sensul e dedus din context sau apare foarte rar.
- **presupunere**: nu am găsit dovadă scrisă; vine din cunoștințe generale și trebuie verificat cu un crescător portughez.

> **Pe scurt pentru traducere**
>
> 1. **Crescătorul e `columbófilo`** (FPC, regulamente, liste). Porumbelul voiajor: **`pombo-correio`** (oficial cu cratimă, pl. `pombos-correio`; crescătorii scriu și `pombos correios`). Efectivul crescătorului se numește **`colónia`** sau, simplu, **`pombal`** („o meu pombal”).
> 2. **Sexul: `macho` / `fêmea`** (în majuscule des fără accent: `FEMEA`). Pe pedigree-ul GPB: **`Sexo: M`**. **Atenție: `M/F`, `MF`, `M.F.` înseamnă *Meio-Fundo* (semifond), iar `V` / `M` / `F` în portalul FPC sunt *Velocidade* / *Meio-Fundo* / *Fundo*.** Notația `1/0` nu apare nicăieri.
> 3. **Puiul anului e `borracho`** (cuvânt-cheie, peste tot); porumbelul de un an: **`yearling`** (împrumut, categorie oficială); adult: **`adulto`**.
> 4. **Inelul FPC: 7 cifre + anul pe 2 cifre + `POR`**, scris **`4400016/24 POR`** (liste oficiale, pedigree-uri) sau **`4400016/24`** fără țară (liste de club, anunțuri). Pe card: „PORTUGAL” și anul întreg. Variante: `PT-25-5332572`, `PT-6079100-26`, `PT26 – 6079100`, `9192168./19 POR`. Inelele străine au **coduri proprii FPC din 3 litere**: `BEL`, `HOL`, `ALE`, `ESP`, `FRA`, `SUI`, `ROM`, `SER`, `POL`, `LUX`, `NOR`, `GBR`.
> 5. **Culoarea se numește `cor`** (pe programele vechi `Côr`). Cele mai folosite: **`azul`**, **`pedrado/pedrada`** (solzat; și `pedrez`), **`vermelho`**, **`rodado`** (sens neclar), `azul guias brancas`. **`raça` pe pedigree-uri și în LoftGest înseamnă linia (Janssen, Van Loon), nu rasa!**
> 6. **Tonul**: site-urile portugheze pentru crescători folosesc **persoana a III-a de politețe, fără pronume** („Registe-se”, „o seu pombal”); aplicațiile noi (Pombal, Pidgree) folosesc „tu”. Recomandare pentru un public de bărbați în vârstă: **a III-a de politețe** („Adicione um pombo”, „O seu pombal”), butoane la infinitiv („Guardar”, „Cancelar”).

---

## 1. Vocabular de bază

### 1.1 Porumbelul, crescătorul, porumbarul

| Română (aplicație) | Portugheză (pt-PT), cum scriu crescătorii | Alternative / note | Sursă / stare |
|---|---|---|---|
| porumbel voiajor | **pombo-correio** (pl. **pombos-correio**) | colocvial **pombo correio** / **pombos correios** (fără cratimă, ambele la plural) | [confirmat] RDN [S1], FPC [S2]; forma colocvială: OLX [S19] |
| porumbel (în text) | **pombo** (pl. **pombos**); femela: și **pomba** („Pomba de puro ataque”) | | [confirmat] [S6], [S13] |
| porumbel de concurs (zburător) | **voador** / **voadora** („Muito bom voador”, „super voadora”); pe LoftGest „Tipo: Voador” | „atleta” (în presă și la licitații) | [confirmat] [S7], [S13] (1 301 apariții) |
| reproducător | **reprodutor** / **reprodutora**; „Tipo: Reprodutor”; „Extra Reprodutor”, „Reprodutor base”, „casal base”; secția: **pombal de reprodução**, „quadro reprodutor” | „Reprodutores” = secție a porumbarului în aplicația Pombal | [confirmat] [S9], [S13] (2 425 de apariții), [S15] |
| columbofil (crescător) | **columbófilo** (pl. **columbófilos**) | ortografie alternativă **colombófilo** (aplicația Pombal); persoana în liste: **sócio**, **concorrente** | `columbófilo`: [confirmat] [S1], [S3]; `colombófilo`: [confirmat] [S15]; `sócio`/`concorrente`: [confirmat] [S3], [S5] |
| crescătorul care a crescut porumbelul (pe pedigree) | **criador**; pe pedigree „**Original** X” sau „criado por X” | la licitații: „Produtor” | [confirmat] [S8], [S12], [S13] |
| proprietar | **proprietário** | cardul inelului: **Título de Propriedade da Anilha** (în vorbire: **cartão**) | [confirmat] [S7] (GPLoft „Proprietário:”), [S12] (cardul), [S19] („com anilha e com cartão”) |
| porumbar (clădirea) | **pombal** (pl. **pombais**) | despărțiturile: **divisões** (Pombal app); cuibul: **casulo** (LoftGest), **ninho** | [confirmat] [S1], [S14], [S15] |
| efectivul (colecția utilizatorului) | **colónia** („base da colónia”, „Melhor voador da colónia”); simplu **pombal** / **os meus pombos** | **efetivo** (o singură dată: „efetivo reduzido”); **plantel**: nevăzut | `colónia`: [confirmat] [S6], [S9], [S13]; `efetivo`: [parțial] [S8]; `plantel`: presupunere (poate BR) |
| echipă (în concurs) | **equipa** (cel mult 2 pe club, fiecare recenzată separat) | parteneriat de crescători: **sociedade** / „sócios coletivos” | [confirmat] RDN art. 6, 48 [S1] |
| sportul columbofil | **columbofilia**; a concura: **jogar os pombos**, **concorrer** | sezonul de concursuri: **campanha** („Campanha 2026”) | [confirmat] [S1], [S7], [S17] |

### 1.2 Sexul și vârsta

| Română | Portugheză | Abrevieri / note | Sursă / stare |
|---|---|---|---|
| sex | **sexo** | coloana „Sexo:” | [confirmat] [S7], [S12] |
| mascul | **macho** | **M** (pedigree GPB „Sexo: M”); ♂ (pedigree Compuclub); englezește „Cock” | [confirmat] [S9], [S12], [S10] |
| femelă | **fêmea** (în majuscule des **FEMEA**, fără accent) | **F**; ♀; englezește „Hen” (pedigree LoftGest în engleză) | [confirmat] [S9], [S12], [S13] |
| sexul nedeterminat | „Sexo **não definido**” / „não determinado” | la puii vânduți de licitații | [confirmat] [S7] |
| pui (porumbel din anul curent) | **borracho** (pl. **borrachos**) | regulamentul: pombo „com anilha do ano da competição”; LoftGest „Tipo: Borracho”; în aplicația Pombal secția **Jovens** | [confirmat] [S1] art. 10, [S13], [S15], [S19] |
| porumbel de un an | **yearling** (pl. **yearlings**) | „com anilha do ano anterior ao da competição” | [confirmat] [S1], [S5] („Campeonato de Yearlings”), [S20] |
| porumbel adult | **adulto** (pl. **adultos**); colocvial „velhos” | categoria „H - Adultos” la expoziție | [confirmat] [S19] („15 euros pombo adulto”), [S20] |
| anul inelului | **ano** („Ano: 2021”) | „(ano/anilha)” = ordinea din programul de recensământ | [confirmat] [S12], [S22] |

### 1.3 Reproducție

| Română | Portugheză | Note | Sursă / stare |
|---|---|---|---|
| pereche | **casal** (pl. **casais**); „casal base”, „casal reprodutor” | | [confirmat] [S6], [S13] (710 apariții), [S15] |
| împerechere | **acasalamento** (LoftGest, articole); verbul **acasalar**; colocvial **casamento** / **casar** (aplicația Pombal: „casamentos”) | | [confirmat] [S14], [S15], [S17] |
| văduvie (widowhood) | **viuvez** („Sistema da Viuvez”); masculii: **viúvos**, femelele: **viúvas** | sistemul clasic: **natural**; variante: **semi-viuvez**, **celibato**, „viuvez das fêmeas” | [confirmat] [S15], [S17] |
| cuibărit / rundă de ouă | **postura** (pl. **posturas**) | | [confirmat] [S15] („Casais e posturas”) |
| ou / ouă | **ovo** / **ovos** | ou incubat de altă pereche: „ovos chocados por outro casal” | [confirmat] [S14], [S15] |
| clocire | **choco**, **chocar** | | [confirmat] [S13], [S14] |
| ecloziune | **nascimento** („data de nascimento”, „nasceu a 02/02/99”) | „eclosão” = termen tehnic, nevăzut la crescători | `nascimento`: [confirmat] [S15], [S17]; `eclosão`: presupunere |
| inelare | **anilhar** („Como anilhar borrachos”, la 5–7 zile); substantiv: **anilhagem** | „anilhados” / „desanilhados” (cu / fără inel) | `anilhar`: [confirmat] [S17], [S19]; `anilhagem`: presupunere (forma uzuală) |
| doici (foster) | nu am găsit un termen; LoftGest scrie „ovos chocados por outro casal” | **amas** / „casal ama”: presupunere | presupunere |
| frate de cuib | **irmão / irmã de ninho** | | [confirmat] [S13] (peste 30 de apariții) |
| năpârlire | **muda** („muda da pena”) | | [confirmat] [S17], [S18] |

### 1.4 Genealogie

| Română | Portugheză | Note | Sursă / stare |
|---|---|---|---|
| pedigree | **pedigree** (aproape exclusiv); rar **pedigrí** | titlul „PEDIGREE” pe fișele tipărite; „pedigree proforma” = al puilor viitori (LoftGest) | [confirmat] [S8], [S12], [S13], [S14], [S15] |
| tată / mamă | **Pai** / **Mãe** („Pai:”, „Mãe:”) | „Pai de:”, „Mãe de:” = părintele lui … | [confirmat] [S9], [S12], [S13] (800+ apariții fiecare) |
| bunic / bunică | **Avô** / **Avó** | pe pedigree-ul GPB toate patru căsuțele scriu „Avô” | [confirmat] [S8], [S12] |
| străbunic, stră-străbunic | **Bisavô**, **Tetravô** | | [confirmat] [S9] |
| fiu / fiică | **Filho** / **Filha** („Filho do Super 86”, „filha direta”) | | [confirmat] [S7], [S13] |
| nepot (de bunic) / strănepot | **Neto** / **Neta**, **Bisneto** / **Bisneta**, **Trineto** | | [confirmat] [S7], [S8], [S9], [S13] |
| frate / soră | **Irmão** / **Irmã**; **irmão de ninho** | | [confirmat] [S7], [S13] |
| frate vitreg | **meio-irmão** / **meia-irmã**; scris și **½ irmão** | | [confirmat] [S7], [S8], [S13] |
| unchi, mătușă, nepot (de unchi), văr | **tio**, **tia**, **sobrinho** / **sobrinha**, **primo** | | [confirmat] [S7], [S8], [S13] |
| strămoși / urmași | **ascendência** / **descendência** (LoftGest, Pombal) | | [confirmat] [S14], [S15] |
| linie de sânge | **linha** („Linha Koller”, „linhas antigas”), **origem**; **atenție: pe LoftGest și GPB câmpul „Raça:” conține linia** („Raça: Janssen”, „Raça: Van Loon”, „Raça: Gaby Vandenabeele”) | | [confirmat] [S7], [S12], [S13] (1 334 de câmpuri „Raça:”, toate linii sau crescători) |
| consangvinizare | **consanguinidade**; adjectiv **consanguíneo / consanguínea** (scris și „consaguinea”, „consanguinio”) | | [confirmat] [S8] (licitație), [S13] (211 apariții) |
| as | **Pombo Ás** („2° Pombo Ás Fundo do Setor 4”), prescurtat **P.Ás** | | [confirmat] [S1], [S7], [S9] |

### 1.5 Organizația (ierarhia FPC)

De sus în jos: **FPC** (Federação Portuguesa de Columbofilia) → **Associação Distrital** (14 asociații; prescurtat **ACD**, ex. „ACD Aveiro”, „ACDLISBOA”) → **coletividade** / **clube** (scris și „colectividade”; nume tipice: „Sociedade Columbófila …” = **S.C.**, „Grupo Columbófilo …” = **G.C.**, „União Columbófila …”) → **columbófilo** (cu număr de **sócio** și **licença federativa**). Pentru clasamente, asociațiile împart districtul în **âmbitos**: Distrital Geral → **Zona** → **Bloco** → **Grupo** (și **Sector / Setor**) [S1] art. 60, [S3].

| Română | Portugheză | Note | Sursă / stare |
|---|---|---|---|
| federația | **FPC** | | [confirmat] |
| filială județeană | **Associação Distrital** (ACD) | | [confirmat] [S1], [S3] |
| club | **coletividade**, **clube** | | [confirmat] [S1], [S3] („Progresso: 14 de 16 Colectividades”) |
| recensământul anual | **recenseamento** (toți porumbeii, anual) | porumbei înscriși pentru campionat: **pombos designados** (cel mult 130) | [confirmat] [S1] art. 47, [S22] |
| cotizația | **quota federativa**; asigurarea: **seguro desportivo** | | [confirmat] [S1] |
| cardul inelului | **Título de Propriedade da Anilha** (cartonaș cu cod de bare, culoare schimbată anual) | în anunțuri: „cartão” | [confirmat] [S12], [S19] |
| campionat | **Campeonato do Columbófilo** (crescătorii) și **Campeonato do Pombo Ás** (porumbeii); titluri: **Campeão**, **Vice-Campeão**, **Bi-Campeão**, „Penta Campeões” | **anilha de ouro / prata / bronze** = premiile clubului pentru cei mai buni porumbei | [confirmat] [S1] art. 49, [S7], [S13] (733 de „anilha de ouro”) |
| porumbel rătăcit | **pombo extraviado**; găsitorul: **achador**; serviciul: **Perdidos e Achados** | | [confirmat] [S2] |

### 1.6 Concursuri (*provas*)

| Română | Portugheză | Abrevieri | Sursă / stare |
|---|---|---|---|
| cursă / concurs | **prova** (oficial, liste); **concurso** (crescători, aplicația Pombal); antrenament: **treino** | | [confirmat] [S1], [S3], [S15] |
| listă de rezultate | **classificação** (pl. **classificações**); „Lista de Chegada” (club) | coloana **Class.** | [confirmat] [S3], [S5] |
| premiu | **prémio** (pl. **prémios**), „1º prémio” | | [confirmat] [S6], [S13] |
| procentul premiat | **25 %** din porumbeii trimiși | | [confirmat] RDN art. 43 [S1]; verificat pe liste: 1 415 din 5 659 [S3] |
| coeficient | **Coeficiente** (în portal); regulamentul: „pontuação por **quocientes**” = (Classificação × 1000) / N, cel mai mic câștigă | | [confirmat] [S1] art. 56, [S3] |
| puncte | **Pontos** („pontos ganhos / perdidos”; primul primește 25 % din porumbeii înscriși) | | [confirmat] [S1] art. 53, [S4] |
| viteză | **velocidade** în regulament, dar pe liste coloana se numește **Média** | **m/min** | [confirmat] [S1] art. 42, [S3], [S5] |
| distanță | **Distância** | pe pedigree în km („388Km”, „742 km”); în lista de club „168.025” | [confirmat] [S3], [S5], [S10] |
| lansare / loc de lansare | **solta** (și locul: „local da solta”); delegatul: **delegado de solta** | | [confirmat] [S1] |
| sosire / ora sosirii | **chegada**; timpul de zbor: **Tempo de Voo** („Tempo Vôo”) | | [confirmat] [S3], [S5] |
| constatare (la ceas) | **constatação**; ceasul: **aparelho de constatação** / **constatador** | | [confirmat] [S1] |
| inel de cauciuc / electronic | **anilha de borracha** / **anilha eletrónica** (chip) | | [confirmat] [S1] |
| îmbarcare | **encestamento** („encestar”; în articole „encestamentos” = participări) | | [confirmat] [S1], [S6] |
| porumbei trimiși | **Enviados** | | [confirmat] [S3], [S5] |
| categoriile de distanță | **Velocidade** 100–300 km, **Meio-Fundo** 300–500 km, **Fundo** > 500 km, **Maratona** > 700 km; plus **Absoluta** (suma), **Borrachos**, **Yearlings** | **V / M / F** (portalul FPC), **Vel.**, **M/F**, **MF**, **M.F.** | [confirmat] RDN art. 8 și 10 [S1]; abrevierile: [S3], [S7], [S13] |
| curse de porumbar comun (one loft) | **Derby** (pl. **Derbies**), din **columbódromo** | | [confirmat] [S1] art. 3 |
| a concura în alt club cu aceleași date | **doublagem** | | [confirmat] [S1] art. 14 |

Notă: limitele categoriilor portugheze (100/300/500/700 km) nu sunt cele românești. În aplicație traduceți numele categoriilor românești, păstrați limitele noastre. „Demifond” se traduce firesc prin **Meio-Fundo**, „Extrem / mare fond” prin **Grande Fundo** (presupunere; în Portugalia oficial e **Maratona**).

### 1.7 Sănătate, jurnal, vânzare, stare

| Română | Portugheză | Note | Sursă / stare |
|---|---|---|---|
| vaccinare | **vacinação** / **vacina** | cerută de FPC și de autoritatea veterinară | [confirmat] [S1] art. 6 |
| tratament | **tratamento** (pl. **tratamentos**); LoftGest: „Tratamentos Veterinários” | | [confirmat] [S14], [S15] |
| paramixoviroză | **paramixovirose** (vaccin); scris și „Paramixovirus” | | [parțial] [S17] |
| salmoneloză | **salmonelose**; crescătorii: **paratifose**, „salmonelas” | | [confirmat] [S18] |
| tricomonoză | **tricomoníase** / **tricomonose** | popular „cancro”: presupunere | `tricomoníase`: [confirmat] [S18] |
| coccidioză | **coccidiose** | | [confirmat] [S18] |
| ornitoză | **ornitose** | | [parțial] [S17] (scris în spaniolă „ornitosis”) |
| variolă | **varíola** / **difteria**; popular **bexigas**, **poquetes** | | [confirmat] [S18] (titluri de articole) |
| viermi | **vermes** | | [confirmat] [S18] |
| observații / note | **notas** (Pombal), **obs.** / **observações** (LoftGest „obs.”) | | [confirmat] [S14], [S15] |
| vânzare | **venda**, „vendo …” (anunț); licitație: **leilão**, „licitação” | prețul: „Preço Base: 130 €”, „Licitação inicial 30,00€” | [confirmat] [S7], [S12], [S19] |
| transfer (dat altcuiva) | **cedido / cedida** („cedência”); **emprestado** (împrumutat) | LoftGest are „estado do pombo (emprestado, cedido, vendido)” | [confirmat] [S13] (85 × cedid-), [S14] |
| stări: vândut / pierdut / mort | **vendido** / **perdido** sau **extraviado** / **morto** (rar **falecido**) | | `vendido`: [confirmat] [S13], [S14]; `perdido`, `morto`, `falecido`: [parțial] [S13] (câte 2–3 apariții); `extraviado`: [confirmat] [S2] |

---

## 2. Culorile (*cor*)

Context:

- **FPC nu publică o listă de culori** (sau nu am găsit-o). Standardul de expoziție FPC notează doar „cor, particularidades da cor e locais das mesmas” [S23]. Fiecare program portughez are câmp liber: LoftGest și GPB scriu **„Côr:”** (ortografia veche, cu accent), aplicația Pombal **„cor”** [S12], [S13], [S15].
- Pe paginile LoftGest culoarea stă **lângă sex, pe același rând**: „Macho Azul”, „Fêmea Pedrado”, „Fêmea Azul Guias Brancas” [S9], [S13]. **Acordul în gen nu e respectat mereu**: „Fêmea Pedrado” și „Fêmea Pedrada” apar amândouă. Citiți ambele forme.
- **Penele albe de zbor** se adaugă ca sufix: **guias brancas** (G.B., „G.Branc”), **voo(s) branco(s)**, **asas brancas**, **pena(s) branca(s)** (PB?), „cabeça branca” (cap alb) [S13].
- Pe pedigree-urile cu porumbei importați rămân culorile străine: engleză („Blue”, „Hen”) sau olandeză („Blauw”, „Geschelpt”, „Blauw witpen”) [S10], [S12].

**Frecvența în câmpul „Côr:” al paginilor LoftGest** (377 de porumbei, 22 de crescători, scris liber) [S13]: azul 172 · pedrado 54 · pedrada 43 · **rodado 17** · azul guias brancas 16 · bronze/bronce 9 · azul PB 5 · azul/escuro 4 · pedrada pinta 3 · negro 3 · malhada 3 · azul pinto 3 · ardósia 5 · vermelho 2 · pinto 2 · pigarça/pigarço 3 · pedrada clara 2 · lilás 2 · cardo 2 · branco 2 · azul mosqueado 2 · grisalho, preto, carda, cinza, gavino, macô, picasso, azul matizado, azul ardósia: câte 1.
În textul liber al acelorași pagini („Macho …” / „Fêmea …”): azul 206, pedrado/a 150+, **vermelho 35**, **lilás 21**, azul listado 12, pinto 8, mosqueado 8, ardósia 13, pedrado escuro 7+, pigarço 6, branco 6, azul bronze 6, rodado 5, negro guias brancas 4, malhada 4, cardo 4, grisalho 3, cinza 3, azul chumbo 3, veludo 1.

| Română (aplicație, `cod`) | Portugheză (pt-PT) | Variante / abrevieri văzute | Sursă / stare |
|---|---|---|---|
| Albastru (`albastru`, blue bar) | **azul** | „azul listado” (listado = cu dungi); englezește „Blue”, olandeză „Blauw” | `azul`: [confirmat] [S6]–[S9], [S12], [S13] (cea mai frecventă); `azul listado`: [parțial] [S13] (sensul „bar” e dedus); „azul barrado”: presupunere (nevăzut) |
| Albastru brocat (`albastru-brocat`) | nu am găsit; poate **pedrada clara** / **carda clara** | | presupunere |
| Solzat (`solzat`, blue check) | **pedrado / pedrada** (cea mai frecventă după azul); **pedrez / pedrês** | „azul pedrado”; „pedrada pinta”, „azul pinto” (?); „azul carda” (?); olandeză „Geschelpt” | `pedrado`, `pedrez`: [confirmat] ca nume [S6], [S7], [S9], [S13]; că înseamnă solzat: [parțial] (dedus: „pedrado” = „pietruit”, stă alături de azul ca a doua culoare de bază, ca solzatul peste tot); **xadrez** (folosit în Brazilia): nevăzut în Portugalia |
| Solzat închis (`solzat-inchis`, dark check) | **pedrado escuro / pedrada escura** | „pedrado esc.”, „pinto escuro”; poate „azul/escuro”, „ardósia” | `pedrado escuro`: [confirmat] [S13] (10 apariții); restul: [parțial] |
| Gut (`gut`, velvet / T-pattern) | **veludo** (rar) | poate „azul chumbo / xumbo” (plumburiu), „ardósia” (ardezie) | `veludo`: [parțial] [S13] (1 apariție); „chumbo”, „ardósia”: sens necunoscut, de întrebat |
| Negru (`negru`) | **negro / negra** (mai des) și **preto / preta** | „negro guias brancas”, „negro mosqueado” | [confirmat] [S13] |
| Pestriț (`pestrit`, flecked) | **mosqueado / mosqueada** (= cu pistrui, picățele) | „azul mosqueado”, „negro mosqueado”, scris și „musquiado” | [confirmat] ca nume [S13]; că = pestriț: [parțial] (dedus din sens) |
| Bălțat (`baltat`, pied) | **malhado / malhada** | „azul malhado”; penele albe separat: „guias brancas”, „voo branco”, „pena branca” | [confirmat] [S13] |
| Vânăt (`vanat`) | fără termen separat: tot **azul** | | presupunere |
| Roșu (`rosu`, red / mealy) | **vermelho / vermelha** | „vermelho pedrado” = roșu brocat; poate „lilás” (vezi mai jos) | `vermelho`: [confirmat] [S13] (35); „vermelho extensão” (OLX, crescător de culori rare): [confirmat] [S19] |
| Roșu brocat (`rosu-brocat`, red check) | **vermelho pedrado** | poate „gavino” (spaniolă *gabino* = roșu solzat?) | `vermelho pedrado`: [confirmat] [S13] (1); „gavino”: [parțial], sens presupus |
| Gălbui (`galbui`, roșu diluat) | **vermelho diluído** | „amarelo”: nevăzut | [confirmat] [S19] (anunț „cores raras”) |
| Dun (`dun`, negru diluat) | **preto diluído** | „fumado”: nevăzut în Portugalia | `preto diluído`: [confirmat] [S19]; `fumado`: presupunere |
| Alb (`alb`) | **branco / branca** | „pombos brancos” (pentru nunți, foarte des în anunțuri) | [confirmat] [S13], [S19] |
| Tărcat (`tarcat`, grizzle) | **pigarço / pigarça**; **grisalho** | „pigarça velha” | [confirmat] ca nume [S13]; că = tărcat: [parțial] (în portugheză „pigarço” = cu păr alb amestecat, ca la cai) |
| Argintiu (`argintiu`, silver) | **azul diluído** | poate „cinza” (cenușiu) | `azul diluído`: [confirmat] [S19]; `cinza`: [parțial] [S13], sens neclar |
| (sens neclar) | **rodado / rodada** (17 în „Côr:”, a 3-a culoare ca frecvență) | „Rodada Tardia” | [confirmat] ca nume [S7], [S13]; **sensul nu l-am găsit**. Candidați: tărcat sau roșu deschis. De întrebat |
| (sens neclar) | **lilás** (21 în text, 2 în „Côr:”) | „Lilas Romario 676” | [confirmat] ca nume [S13]; sens necunoscut (poate roșu cenușiu / mealy sau argintiu). De întrebat |
| (sens neclar) | **ardósia** („ardezie”; 5 în „Côr:”, 13 în text), „azul ardósia” | | [confirmat] ca nume [S13]; poate solzat închis sau gut |
| (sens neclar) | **carda / cardo**; „azul carda”, „carda clara”, „carda pinta”, „cardo negro” | | [confirmat] ca nume [S13], [S22] („A mãe é a Azul Carda”); sens necunoscut (poate solzat) |
| (sens neclar) | **pinto / pinta**; „azul pinto”, „pinto claro / escuro” | | [confirmat] ca nume [S13]; poate solzat (ca în spaniolă) |
| (sens neclar) | **matizado / matizada** („Macho Azul Matizado”) | | [confirmat] ca nume [S9], [S13]; sens necunoscut |
| (modificator) | **bronze / bronce** („azul bronze”) | bronz pe aripi (kite), nu culoare de bază | [confirmat] ca nume [S13]; sens: presupunere |
| (fără echivalent) | **andaluz**, **índigo** („azul índigo velvet”) | culori rare, la un singur crescător | [confirmat] [S19] |

**Ce nu se mapează** (se păstrează textul): rodado, lilás, ardósia, carda/cardo, pinto/pinta, matizado, chumbo, baia („Azul Baia”), bronze, cinza, gavino, macô, picasso, andaluz, índigo, până la confirmarea unui crescător.

---

## 3. Culoarea ochilor (*olho*)

Pe pedigree-urile și listele văzute **nu există un câmp pentru ochi**. Culoarea ochilor apare doar **în numele porumbeilor** sau în descriere.

| Română (`cod`) | Portugheză | Sursă / stare |
|---|---|---|
| culoarea ochilor | **cor dos olhos**; „olho” (sg.), „olhos”; colocvial și **vista** („em redor da Vista”) | `olho`: [confirmat] [S13]; „cor dos olhos”: presupunere; `vista`: [parțial] [S18] |
| Galben (`galben`) | **amarelo** („olho amarelo”) | presupunere (nevăzut) |
| Portocaliu (`portocaliu`) | **laranja** („olho cor de laranja”) | presupunere |
| Roșu (`rosu`) | **vermelho** („Olho Vermelho”, „linha dos olhos vermelhos”) | [confirmat] [S13] |
| Perlat (`perlat`) | **pérola** („Olho Pérola”); și **branco** („Olho Branco”, de 6 ori) | [confirmat] [S13] (că „olho branco” = perlat: [parțial]) |
| Vișiniu (`visiniu`) | „cor de vinho” / „cereja” | presupunere |
| Mixt (`mixt`) | **misto** | presupunere |

---

## 4. Cum arată un pedigree portughez

Pedigree-urile văzute sunt făcute cu **programe**: **LoftGest 2008** (portughez; „LoftGest 2008 - Gestão de Pombal” sau „Modelo Loftgest” în colț), **Sistema GPB** (Pomor, portughez; „Sistema GPB - Gestão de Pombais”), **Pigeon Loft Organizer 3.00**, **Compuclub** (belgian), sau sunt **machete proprii** (licitații GPLoft) [S7]–[S12].

- **Titlul:** „**PEDIGREE**” (Pigeon Loft Organizer); pe LoftGest și GPB nu e titlu, antetul e blocul crescătorului (nume, adresă, telefon, email). Cuvântul e mereu **pedigree** [S8], [S12].
- **Fișa GPB** (cea mai „portugheză”): un cadru cu **„Pombo: 2417883/22 POR”**, **„Nome:”**, **„Sexo: M”**, **„Raça:”**, **„Côr:”**, apoi coloanele **Pai** / **Mãe** / **Avô** (pe toate patru căsuțele bunicilor), jos „Data:” și „Assinatura:” [S12].
- **Fișa LoftGest:** fiecare căsuță: inelul (`2111307/22 POR`), pe rândul următor **sexul + culoarea** („Macho Azul”, „Fêmea Pedrado”, „Macho Azul Matizado”), apoi linia („Van Loon Grondelaers”, „100% Van Loon”) și textul liber [S9]. Pe versiunea în engleză: „Blue / Hen” [S12].
- **Ordinea arborelui:** porumbelul în stânga, tatăl sus, mama jos, generațiile spre dreapta [S8], [S9], [S12].
- **Cardul inelului lipit pe pedigree:** pe 4 din pedigree-urile de licitație este lipit sau fotografiat **„Título de Propriedade da Anilha”** al FPC: cod de bare, numărul `2452087/22`, jos „**PORTUGAL**” și anul întreg „**2022**”. **Culoarea cardului se schimbă în fiecare an** (galben 2019, gri 2020, roșu 2022) [S12]. Pentru citirea din poză e un semnal foarte bun.
- **Numele porumbelului** între ghilimele („"Tremoço"”, „"Super 86"”), des culoarea + un număr: **„Pedrez "21"”**, „Azul "Super 86"”, „Azul Carda "30"” [S6], [S7].
- **Rezultatele pe pedigree:**
  - `6/1962p ; 10/5501p` = locul 6 din 1 962 de porumbei („p” = pombos) [S7];
  - `1/625`, `2/5002` (cu distanța și nivelul: „388Km Club 1/625”, „iProv”, „geral”) [S10];
  - `1º Algoz - 5646 Pbs`, `12.500pbs` („pbs” = pombos) [S8];
  - `3º/5905`, `49º/2644` [S6]; `2º/2045p`, `1º/13346P`; „contra 8.024 P” [S13];
  - `1. Montalvo 10.431 p.` (mii cu punct) [S11];
  - titluri: „Anilha de Prata Fundo S.C. Águeda 2025”, „2° Pombo Ás Fundo do Setor 4 - Zona 8 ACD Aveiro”, „Bi-Campeão Dist. Setor 4 Aveiro – **M/F** 2013 e **Vel.** 2015. 5 Anilhas Ouro e 4 Bronze” [S7].
- **Atenție la „M/F”:** pe pedigree înseamnă **Meio-Fundo**, nu „macho/fêmea” [S7], [S13].

---

## 5. Inelele (*anilhas*)

### 5.1 Ce spune FPC

- Inelul oficial e o „**anilha metálica revestida a acrílico**” pe care scrie **țara, numărul și anul**. „As anilhas portuguesas são identificadas pela palavra **PORTUGAL**, o ano e por um conjunto de **6 ou 7 dígitos**. Por exemplo: **1234567/2001**.” [S2]
- Regulamentul: se înscriu doar porumbei cu „**anilha oficial da FCI, nacional ou estrangeira**, em que a numeração e o ano sejam completamente legíveis”; inelul se pune doar puilor născuți în anul emiterii; **porumbeii născuți în Portugalia nu pot avea inel străin** [S1] art. 12.
- Sistemul FPC ține **numărul, anul și codul țării în câmpuri separate** (`pigeonRing`, `pigeonYear`, `pigeonCountryCode`) [S22].
- **Nu există cod de club / asociație pe inel** (spre deosebire de Polonia sau Germania) și **nici literă de sex**.
- Cardul de proprietate: „Título de Propriedade da Anilha”, cu numărul `NNNNNNN/YY` [S12].

### 5.2 Exemple reale (inelele porumbeilor nu sunt date personale)

| Inel, cum e scris | Ce arată | Sursă |
|---|---|---|
| `4400016/24 POR`, `3272173/23 POR`, `0114349/20 POR` | forma din portalurile oficiale (distritais / nacionais): 7 cifre, zerourile din față păstrate | [S3], [S4] |
| `4213145/24`, `3042920/23` | lista de club (programul GPC): fără țară | [S5] |
| `2452087/22`, `0393187/20`, `9204381/19` | cardul FPC | [S12] |
| `2417883/22 POR`, `3337025/13 POR`, `1212122/18 POR` | pedigree GPB | [S12] |
| `5332572/25 POR`, `2111307/22 POR`, `9213220/19 POR` | pedigree LoftGest | [S9], [S11] |
| `9192168./19 POR`, `6142207./16 POR` | LoftGest, cu punct înainte de bară | [S11] |
| `4229203/24`, `3357178/23` | Pigeon Loft Organizer, fără țară | [S8] |
| `6024376/16`, `3050921/13` | text de licitație | [S6] |
| `PT-6079100-26`, `PT-0174260-20` | GPLoft: țara – număr – an | [S7] |
| `PT26 – 6079100`, `PT20 - 0116818`, `PT11 - 1589086` | pe pedigree-ul aceleiași licitații: țara lipită de an, **liniuță lungă (–)** | [S7] |
| `PT 26-6316071`, `PT 10-214115`, `PT 04-4612337` | pedigree Compuclub (an – număr) | [S10] |
| `6316071-26`, `1012483/21` | liste de licitație fără țară | [S7], [S12] |
| `PT-25-5332572`, `PT 25 5332572` | numele fișierelor la mc-auctions | [S11], [S22] |
| `508579/00 POR`, `511910/10`, `737286/10 POR` | **6 cifre** (anii 2000–2010) | [S13] |
| `1234567/2001` | exemplul FPC, an pe 4 cifre | [S2] |

**Lungimea numărului:** în 2026, toate inelele portugheze din listele oficiale au **7 cifre**, cu zerouri în față (`0114349/20`, `0393187/20`) [S3], [S4], [S12]. Inelele cu 6 cifre apar pe pagini mai vechi (`508579/00`, `PT 10-214115`). **Nu se știe** dacă sunt inele cu adevărat de 6 cifre sau inele de 7 cu zeroul din față scăpat; FPC spune „6 ou 7 dígitos” [S2]. Comparați fără zerourile din față.

### 5.3 Inelele străine, cum le scriu portughezii

Portalul FPC folosește **coduri proprii din 3 litere**, după număr și an (verificat pe ~100 000 de rânduri din 14 districte) [S3]:

| Cod FPC | Țara | Exemple | Note |
|---|---|---|---|
| `POR` | Portugalia | `4400016/24 POR` | |
| `BEL` | Belgia | `1060375/25 BEL`, `0000950/24 BEL` | |
| `HOL` | Olanda | `8251680/24 HOL`, `1826377./17 HOL` (LoftGest) | |
| `ALE` | Germania (*Alemanha*) | `8609379/25 ALE` (portal), `08441-01-184/01 ALE` (LoftGest) | **în portal clubul german e lipit de număr** (`8609379` = probabil club 08609 + număr 379; presupunere) |
| `ESP` | Spania | `112494/23 ESP`, `70362/23 ESP` | |
| `FRA` | Franța | `135956/24 FRA` | |
| `SUI` | Elveția (*Suíça*) | `566/24 SUI`, `21207/24 SUI` | |
| `ROM` | **România** | `0984762/24 ROM` | numărul de 7 cifre, ca pe inelul RO |
| `SER` | Serbia | `412793/23 SER` | |
| `POL` | Polonia | `4896646/24 POL` | **oddziałul lipit de număr** (`4896646` = probabil 0489 + 6646; presupunere) |
| `LUX` | Luxemburg | `240797/24 LUX` | |
| `NOR` | Norvegia | `0020301/24 NOR` | |
| `GBR` | Marea Britanie | `27799/24 GBR` | |
| `ITA` | Italia | `11287/08 ITA` (LoftGest) | [S13] |
| `VAQ` | **necunoscut** | `1012473/21 VAQ` | de întrebat |

Pe pedigree-urile din programe străine apar și formele lor: `BE-6205291` (fără an), `6340633/11 BEL` [S8], `BE 02-3003548`, `BE21 - 4017621` [S7], [S10].

### 5.4 Cum scriu crescătorii inelul „pe fugă”

- **Fără țară**, număr/an: `6024376/16`, `1012483/21`, `0393187/20` (cel mai des) [S5], [S6], [S12].
- **Cu liniuță în loc de bară**: `6316071-26`, `0116522-20` (numele fișierului) [S6], [S7].
- **Cu punct înainte de bară** (LoftGest): `9192168./19 POR` [S11].
- **Țara în față, lipită de an, liniuță lungă**: `PT26 – 6079100` [S7].
- **Țara – număr – an**: `PT-6079100-26` (GPLoft) [S7].
- **Fără niciun inel**: `ARDÓSIA 04/04 POR` (culoarea în loc de număr, pe o pagină veche) [S13]; în anunțuri „sem anilha”, „desanilhados”.
- În anunțurile OLX inelul aproape nu apare; se scrie doar „com anilha e com cartão” [S19].

---

## 6. Excel și liste: titluri de coloană

Nu am văzut niciun Excel portughez. Titlurile de mai jos vin din câmpurile programelor, din pedigree-uri și din listele de rezultate (toate [confirmat] ca etichete în sursa indicată, dar **că apar ca titluri de coloană în Excel e dedus**):

| Coloana | Variante văzute | Valori | Sursă |
|---|---|---|---|
| inel | **Anilha**, **Anilha do Pombo**, **Pombo** (lista de club, GPB „Pombo:”), **Nº Anilha** (presupunere) | `4400016/24 POR`, `4213145/24` | [S3], [S5], [S7], [S12] |
| an | **Ano** | `2021` | [S12] |
| țara | **País** | `PT` (GPLoft), `POR` | [S7] |
| sex | **Sexo** | `Macho` / `Fêmea`, `M` / `F` | [S7], [S12] |
| culoare | **Cor**, **Côr** | text liber (secțiunea 2) | [S12], [S13], [S15] |
| nume | **Nome** | „Tremoço”, „Super 86” | [S12], [S15] |
| tată / mamă | **Pai**, **Mãe** | inel | [S12], [S13] |
| linia | **Raça** (!), **Linha**, **Origem** | „Janssen”, „Van Loon” | [S12], [S13] |
| tip / stare | **Tipo** (Reprodutor / Voador / Borracho); **Estado** (emprestado / cedido / vendido) | | [S13], [S14] |
| crescător / proprietar | **Criador**, **Original**, **Produtor**, **Proprietário** | | [S7], [S12], [S14] |
| data nașterii | **Data de nascimento** | | [S15] |
| observații | **Obs.**, **Observações**, **Notas** | | [S14], [S15] |
| de ignorat | **Sócio**, **Nº Concorrente**, **Nome do Concorrente**, **Class.**, **Posição** | | [S3], [S5] |

**Sexul în liste:** cuvinte întregi (`Macho`, `Fêmea` / `FEMEA`) sau litera **`M` / `F`** [S12]. Notația **`1` / `0` nu apare** nicăieri. **`F` și `M` singure pot însemna și Fundo / Meio-Fundo** dacă coloana e despre concurs.

**Listele de rezultate:** vezi „Ce înseamnă pentru aplicație” mai jos.

---

## 7. Programe folosite în Portugalia (pe scurt)

Detalii, prețuri și surse în notele noastre: `data/research_notes/Franța și Portugalia ca piețe/portugalia_concurenta_rezultate.md` (§1–§3) [S22].

- **LoftGest 2008** (portughez, Windows, 150–210 €): cel mai des văzut pe pedigree-uri și pe paginile personale ale crescătorilor [S9], [S11], [S13], [S14].
- **Sistema GPB** (Pomor, portughez; GPC = programul de clasamente al tuturor asociațiilor): pedigree-uri cu „Côr:”, „Raça:” [S12].
- **Pigeon Loft Organizer**, **Compuclub** (străine), folosite de unii crescători [S8], [S10].
- **Pombal** (myuapps, Android, beta, nov. 2026, în portugheză din Portugalia, „tu”) [S15]; **Pidgree** și **PigeonDB** (străine, cu portugheză) [S16], [S22].
- Portalurile FPC (*Portal do Columbófilo*, clasamentele distritale și naționale) sunt pentru administrare și rezultate, nu pentru evidența porumbarului [S22].

---

## 8. Tonul: „tu”, „você” sau impersonal

Ce am văzut:

- **Site-urile și programele portugheze pentru crescători folosesc persoana a III-a de politețe, fără pronume** (nu scriu „você”): LoftGest („Faça já o download gratuito … Se optar mais tarde por adquirir o programa”, „o seu computador”) [S14]; GPLoft („Caso ainda não se encontre registado como licitador registe-se”) [S7]; leilaodepombos.pt („Tem de iniciar sessão para licitar. Ainda não tem conta? Registe-se.”) [S12]; FPC („Se for um sócio … dirija-se ao Portal”) [S2]; listele de club („Faça clique sobre um pombo”) [S5].
- **Aplicațiile noi de telefon folosesc „tu”**: Pombal („Toda a gestão do teu pombal”, „Regista cada pombo”) [S15], Pidgree („da tua federação”) [S16]. Chiar Pombal scrie în descrierea scurtă „**Gere o seu pombal**” (a III-a de politețe) [S15].
- Butoanele sunt la **infinitiv**: GPLoft „Gravar”, „Apagar”, „Filtrar”, „Licitar Agora” [S7].
- Publicul e în vârstă (membri de 60–88 de ani în cluburi) [S22]. „Você” scris explicit sună distant sau chiar nepoliticos în Portugalia (presupunere, cunoștințe generale).

**Recomandare:** **a III-a de politețe fără pronume**, ca site-urile pe care le folosesc deja:

- butoane la infinitiv: `Guardar`, `Cancelar`, `Adicionar pombo`, `Eliminar`, `Imprimir`;
- îndemnuri la imperativul de politețe: `Adicione o primeiro pombo`, `Escolha o ficheiro Excel`, `Tire uma fotografia ao pedigree`;
- posesive cu „seu / sua”: `O seu pombal`, `Os seus pombos`; meniuri și fără posesiv: `Pombos`, `Casais`, `Provas`;
- mesaje impersonale: `Guardado.`, `Pombo adicionado.`, `Não foi encontrado nenhum pombo.`;
- în emailuri: `Olá,` sau `Bom dia,` (fără „Exmo. Senhor”).

**Vocabular pt-PT, nu pt-BR** (greșelile cele mai vizibile): `telemóvel` (nu celular), `ficheiro` (nu arquivo), `ecrã` (nu tela), `utilizador` (nu usuário), `registar` (nu registrar), `equipa` (nu equipe), `prémio` (nu prêmio), `contacto` (nu contato), `borracho` (nu filhote), `fotografia` / `foto`, `palavra-passe` (nu senha), `guardar` (nu salvar), `eliminar` / `apagar` (nu deletar) [S1], [S7], [S12], [S15]; restul: presupunere.

---

## 9. Pluralul (pentru traducători)

Portugheza din Portugalia are **3 categorii** CLDR: `one`, `many`, `other` (verificat cu `Intl.PluralRules('pt-PT')` în Node 24, ICU 78):

| Categoria | Numere | pombo | casal | prova | prémio |
|---|---|---|---|---|---|
| **one** | doar 1 | 1 **pombo** | 1 **casal** | 1 **prova** | 1 **prémio** |
| **other** | **0**, 2, 3 …, fracții (1,5) | 0 **pombos**, 2 pombos, 1,5 pombos | 2 **casais** | 2 **provas** | 2 **prémios** |
| **many** | 1 000 000, 2 000 000 … (milioane întregi) | 1 000 000 **de pombos** | 1 000 000 de casais | | |

Atenție:

- **0 este `other` în pt-PT** („0 pombos”), dar **`one` în pt-BR** („0 pombo”). La fel 1,5: `other` în pt-PT, `one` în pt-BR. Nu copiați fișierele braziliene.
- `many` apare doar la milioane („1 milhão de pombos”); practic se poate scrie la fel ca `other` cu „de”.
- Adjectivele se acordă în gen și număr: „1 pombo novo”, „2 pombos novos”, „1 fêmea nova”, „2 fêmeas novas”.

---

## 10. Date și numere

- **Data:** `dd/mm/aaaa`, cu zero în față: `Intl` dă `08/12/2026`; lungă: `8 de dezembro de 2026`; cu ziua: `terça-feira, 8 de dezembro de 2026`. Crescătorii scriu la fel (`02/02/99`, `06/12/2026 08:50`) [S12], [S17]; GPLoft scrie `08-12-2026` [S7]. **Portalurile FPC scriu `2026/03/07` și `2026-06-27`, listele de club `2026-02-14`** [S3]–[S5]. La citire acceptați toate.
- **Ora:** 24 de ore, `14:00:46` [S3].
- **Zecimale:** **virgulă** (`40,00€`, `30,00 €`). Lista de club GPC: **`1.330,3658`** (punct la mii, virgulă la zecimale) [S5]. **Portalurile FPC tipăresc cu punct**: `1698.269` (m/min) și distanța ca `340,955.8` (format englezesc, metri) [S3]. La citire: dacă apar ambele semne, ultimul e separatorul zecimal.
- **Mii:** `Intl` dă spațiu (`12 345,678`); **numerele de 4 cifre nu se grupează** (`1234`). Crescătorii scriu cu punct: `8.024 P`, `10.431 p.`, `12.500 pombos` [S11], [S13].
- **Monedă:** `30,00 €` (`Intl`); site-urile scriu și `40,00€`, `130 €` [S7], [S12].
- **Unități:** viteza (Média) în **m/min**; distanța pe pedigree în **km** („388Km”); în listele de club `168.025` (probabil km cu 3 zecimale sau metri cu punct la mii; neclar) [S5].

---

## 11. Ce trebuie confirmat de un crescător portughez

1. Sensul culorilor **rodado**, **lilás**, **ardósia**, **carda / cardo**, **pinto / pinta**, **matizado**, **azul chumbo**, **baia**, **gavino**, **macô**; dacă **pedrado** și **pedrez / pedrês** sunt același lucru (solzat); dacă **azul listado** e albastrul cu dungi.
2. Cum spun la **gut** (velvet), **argintiu**, **dun**, **gălbui** la porumbeii voiajori.
3. Dacă **pigarço** e tărcatul (grizzle) și **mosqueado** e pestrițul.
4. Ce înseamnă **„PB”** după culoare („Azul PB”): „pena branca”?
5. Dacă vor un câmp pentru **culoarea ochilor** și cum îi spun („olho pérola”, „olho branco”, „olho amarelo”?).
6. Ce înseamnă codul **`VAQ`** din portalul FPC.
7. Cum se scrie azi un inel cu 6 cifre: `508579/00` sau `0508579/00`? Din ce an sunt toate de 7 cifre?
8. Cuvântul pentru **doici** (amas?) și dacă folosesc „plantel” sau „efetivo”.
9. Dacă tonul „Adicione …” / „o seu pombal” e cel potrivit sau preferă „tu” ca în aplicația Pombal.
10. Termenii pentru tipurile de rase din aplicație: pentru porumbelul de expoziție FPC folosește „Standard” [S20]; *cambalhota* (jucător/rotitor?), *pombos de leque* (porumbei cu coadă evantai), *pombos de raça*, *pombos de carne* sunt văzute în anunțuri OLX [S19], dar **corespondența cu categoriile noastre e presupunere**.

---

## Ce înseamnă pentru aplicație

**Formulări în interfață** (recomandate):

- porumbel: `pombo` / `pombos`; voiajor: `pombo-correio`; zburător: `voador`; reproducător: `reprodutor` / `reprodutora`;
- crescător: `columbófilo`; crescătorul de origine: `criador`; proprietar: `proprietário`; porumbar: `pombal`; efectivul: `Os seus pombos` / `Colónia`;
- câmpuri: `Anilha`, `Ano`, `Sexo` (`Macho` / `Fêmea`), `Cor`, `Cor dos olhos`, `Nome`, `Pai`, `Mãe`, `Criador`, `Origem`, `Linha` (nu „Raça” pentru linie!), `Observações`;
- rasa (câmpul nostru „Rasă”): `Raça`, cu `Pombo-correio` pentru voiajor (pentru celelalte rase vezi §11 punctul 10);
- fișa: titlul `PEDIGREE`; vârste: `borracho`, `yearling`, `adulto`;
- reproducție: `Casais`, `Posturas`, `Ovos`, `Nascimento`, `Anilhar`, `Ninho`; sistemul: `Viuvez` / `Natural`;
- concursuri: `Provas`, `Classificações`, `Class.` / `Lugar`, `Enviados`, `Média (m/min)`, `Distância (km)`, `Coeficiente`, `Pontos`, `Local da solta`; categoriile: `Velocidade`, `Meio-Fundo`, `Fundo`, `Grande Fundo` (presupunere) / `Maratona`, `Borrachos`;
- sănătate: `Tratamentos`, `Vacinação`; stări: `Vendido`, `Cedido`, `Perdido`, `Morto`, `Emprestado` (dacă există);
- tonul: a III-a de politețe, butoane la infinitiv (§8).

**Citirea inelelor** (`src/rings.js`), pornind de la ce e deja pe `feat/portugheza` (aliasurile `POR` și `HOL`, `portugueseRingText`, `MACHO` / `FÊMEA` la final):

- **Țara implicită PT pentru utilizatorii `pt`** (`6024376/16` → `PT-16-6024376`). Fără ea, `6024376/16`, `0393187/20`, `6316071-26` și `1234567/2001` se citesc azi ca **RO** (verificat).
- **Liniuța lungă (–, —) ca separator.** `PT26 – 6079100` și `DV–00016–22-890` (GPLoft) **nu se citesc azi** (`tokenize` respinge „–”). Propunere: în `clean`, `–`/`—`/`‒` → `-`.
- **Coduri FPC de adăugat în `ALIASES`** (azi „not ok”, verificat): `FRA → FR`, `SUI → CH`, `ROM → RO`, `SER → RS`, `POL → PL`, `ALE → DV`. `ESP`, `BEL`, `HOL`, `LUX`, `GBR`, `ITA` merg deja. `NOR` nu (test/rings-lume.test.js îl ține nerecunoscut: formatul norvegian e nesigur). `VAQ`: necunoscut, nu se mapează.
  - **Atenție la `ALE` și `POL` din portalul FPC:** clubul / oddziałul e lipit de număr (`8609379/25 ALE`, `4896646/24 POL`). Cheia rezultată (`DV|2025||8609379`) **nu va fi egală** cu cea a inelului german scris corect (`DV|2025|8609|379`). Nu ghiciți împărțirea; la import de rezultate, potrivirea acestor inele se face doar cu forma identică.
  - `ROM`: numărul de 7 cifre se potrivește direct cu inelele RO (`0984762/24 ROM` = `RO-24-984762`).
- **Afișarea:** azi `PT-25-5332572`. Portughezii scriu `5332572/25 POR`; dacă se dorește forma lor la conturile `pt`, cheia rămâne aceeași. Numerele cu zero în față (`0393187/20`) se afișează azi fără zero (`PT-20-393187`); FPC le scrie cu 7 cifre. Propunere: lățime fixă 7 pentru PT (`WIDTH.PT = 7`), dar **doar dacă se confirmă că și inelele vechi de 6 cifre au de fapt 7** (§11 punctul 7). Cheia fără zerouri e deja corectă pentru comparare.
- **Ignorați punctul dinainte de bară** (`9192168./19`): merge deja.
- **Fără literă de sex pe inel.** Literele `M` / `F` de după inel sunt acceptate (merg deja), dar **în rezultate `M` / `F` / `V` sunt categoria**, deci nu citiți sexul dintr-o coloană de concurs.

**Sexul la citire** (Excel, pedigree, text după inel):

- cuvinte: `macho` → M; `fêmea`, `femea`, `fémea` (greșeală de tastare, presupunere) → F; ♂ / ♀; `M` / `F` doar în coloana „Sexo”;
- englezește pe pedigree-urile LoftGest: `Cock` / `Hen` (merg deja);
- **`M/F`, `MF`, `M.F.` nu sunt sex** (= Meio-Fundo);
- `1` / `0`: nu se citesc la portughezi.

**Culorile la citire** (sinonime de adăugat în `src/catalog.js`; `fold` scoate deja accentele portugheze, inclusiv `Côr`, `ç`, `ã`, deci se scriu fără diacritice):

- `albastru`: azul, azul listado;
- `solzat`: pedrado, pedrada, pedrez, pedres, azul pedrado, geschelpt (olandeză, de pe pedigree-urile cu porumbei importați);
- `solzat-inchis`: pedrado escuro, pedrada escura, pedrado esc;
- `gut`: veludo (parțial);
- `negru`: negro, negra, preto, preta;
- `pestrit`: mosqueado, mosqueada, musquiado (parțial);
- `baltat`: malhado, malhada;
- `rosu`: vermelho, vermelha;
- `rosu-brocat`: vermelho pedrado, vermelha pedrada;
- `galbui`: vermelho diluido;
- `dun`: preto diluido;
- `alb`: branco, branca;
- `tarcat`: pigarco, pigarca, grisalho, grisalha (parțial);
- `argintiu`: azul diluido;
- **penele albe** (regula `PA`): guias brancas, guia branca, g.b., gb, g branc, voo branco, voos brancos, asas brancas, pena branca, penas brancas;
- **Nu mapați** (textul rămâne cum e scris): rodado, lilás, ardósia, carda / cardo, pinto / pinta, matizado, chumbo / xumbo, baia, bronze / bronce, cinza, gavino, macô, picasso, andaluz, índigo, xadrez (brazilian), fumado (nevăzut).
- Formele cu două cuvinte trebuie să bată culoarea singură („pedrado escuro” înaintea lui „pedrado”, „vermelho pedrado” înaintea lui „vermelho”): ordinea după lungime din `COLOR_FORMS` o face deja.
- Ordinea cuvintelor: crescătorii pun **sexul înaintea culorii** („Macho Azul”, „Fêmea Pedrado”). Dacă textul de culoare începe cu `macho` / `fêmea`, cuvântul se scoate și devine sexul.

**Titluri de coloană Excel de recunoscut** (`src/table-import.js`, tabelul de coloane din interfață):

- inel: `Anilha`, `Nº Anilha`, `N.º Anilha`, `Anilha do Pombo`, `Pombo` (când valorile arată ca inele);
- an: `Ano`; țara: `País`;
- sex: `Sexo`;
- culoare: `Cor`, `Côr`;
- alte coloane: `Nome`, `Pai`, `Mãe`, `Criador`, `Origem`, `Original`, `Proprietário`, `Linha`, `Observações`, `Obs.`, `Notas`, `Data de nascimento`, `Olhos` / `Cor dos olhos`, `Tipo`, `Estado`;
- **`Raça` → linia (strain), nu rasa**, cu excepția valorilor care sunt rase („Pombo-correio”);
- de ignorat: `Sócio`, `Nº Concorrente`, `Nome do Concorrente`, `Class.`, `Posição`, `Pontos`.

**Lista de rezultate lipită** (copiată din `distritais2026.fpcolumbofilia.pt` sau `nacionais2026.fpcolumbofilia.pt`):

Pagina „Classificação de Pombos nas Provas” (ex. Lisabona, cursa 123 Salamanca) are deasupra tabelului rândul:

```
Prova: 123 - Salamanca     Data: 2026/03/07 12:40     Especialidade: Meio-Fundo     Enviados: 5659
Progresso: 14 de 16 Colectividades
```

și tabelul (paginat câte 10 / 25 / 100 / 250 / 500 / 1000 de rânduri; la copiere, coloanele vin separate prin tab):

```
Class.  Anilha           Sócio  Nome                    Chegada   Média
1º      4400016/24 POR   59464  (numele crescătorului)  14:00:46  1698.269
2º      3272173/23 POR   60765  …                       14:00:58  1697.861
```

- **Class.**: număr cu `º` (`1º`, `1415º`);
- **Anilha**: `NNNNNNN/YY CCC`, mereu cu codul FPC de 3 litere (`POR`, `ESP`, `BEL`, `ALE` …, §5.3), numărul cu zerouri în față;
- **Sócio**: numărul crescătorului (de ignorat); **Nome**: crescătorul sau echipa (de ignorat; în portalul național „(sem nome)”);
- **Chegada**: `hh:mm:ss`; la cursele de mai multe zile (portalul național) cu ziua lunii în față: `27 21:18:32`;
- **Média**: viteza în m/min, **cu punct zecimal** și 3 zecimale (`1698.269`);
- în portalul național se vede și **Pontos** (`52`); în cel districtal coloana Pontos există, dar e ascunsă;
- doar **primele 25 %** din „Enviados” apar în listă;
- antetul: „Especialidade” = Velocidade / Meio-Fundo / Fundo; în lista curselor, aceeași informație ca literă: `123 - Salamanca (M)`.

Pentru citire: un rând se recunoaște după `^\d+º?\t\d{5,7}/\d{2} [A-Z]{3}\t`; locul = numărul fără `º`; inelul = a doua coloană (cu codul FPC tradus prin `ALIASES`); viteza = ultima coloană cu zecimale; din antet: data (`aaaa/mm/zz` sau `aaaa-mm-zz`), numele locului de lansare după numărul cursei, „Enviados”, „Especialidade”. **Distanța nu apare** în lista publică (doar în varianta internă `GetRaceResultsTableEx`, ca `340,955.8` metri); omul trebuie s-o scrie.

**Lista unui club** (site-urile de club de pe Columbofilia.Net, generate de GPC) are alt format [S5]: antetul „Data: 2026-02-14 | Tipo: Velocidade | Distância: 168.025 | Enviados: 435” și coloanele `Class. | Pombo | Chegada | Dias | Tempo Vôo | Média | Nome do Concorrente | Pontos`, cu inelul **fără țară** (`4213145/24`) și media cu **virgulă zecimală și punct la mii** (`1.330,3658`).

**Altele:**

- Date `dd/mm/aaaa`; zecimale cu virgulă la afișare, punct sau virgulă la citire (regula „ultimul separator e zecimal”); viteza în m/min.
- Pluralul cu `one` / `other` (+ `many` la milioane) și **0 la `other`**.
- Fișiere de traducere separate pentru pt-PT; nu reutilizați texte braziliene.

---

## Surse

Paginile de licitații, pedigree-urile, listele de rezultate, paginile personale și anunțurile conțin nume, adrese și telefoane ale unor persoane private. Le-am folosit doar pentru inele, culori, câmpuri și formate; în glosar nu e reprodus niciun nume de crescător. PDF-urile și imaginile au fost doar citite, nimic nu a fost salvat în proiect.

- **[S1]** FPC, *Regulamento Desportivo Nacional*, aprobat la 13.06.2023 (art. 3 definiții, art. 8 și 10 categoriile, art. 12 inelul oficial, art. 41–43 timp, viteză în m/min, 25 %, art. 47 recensământ, art. 48 echipe, art. 49–57 campionate și puncte, art. 56 quocientes): https://www.docs.fpcolumbofilia.pt/docs/2901-Novo_RDN_23062023_final.pdf ; lista regulamentelor: https://www.docs.fpcolumbofilia.pt/Estatutos.aspx
- **[S2]** FPC, „Perdidos e Achados” (inelul oficial: „PORTUGAL, o ano e … 6 ou 7 dígitos. Por exemplo: 1234567/2001”, „pombo-correio extraviado”): http://www.fpcolumbofilia.pt/PerdidosAchados/
- **[S3]** FPC, *Portal de Classificações Distritais 2026*: Lisabona, Campeonato Pombo Ás, cursa 123 Salamanca (coloanele, `1º`, `4400016/24 POR`, Média, 1 415 din 5 659): http://distritais2026.fpcolumbofilia.pt/Prova/D11/A3 ; Porto (inele străine `ALE`, `SUI`, `POL`, `FRA`): http://distritais2026.fpcolumbofilia.pt/Prova/D13/A1 ; alte 12 districte verificate prin aceeași pagină (codurile `ROM`, `SER`, `LUX`, `NOR`, `GBR`, `VAQ`); sursa coloanelor din fișa porumbelului: http://distritais2026.fpcolumbofilia.pt/Services/proxy.js
- **[S4]** FPC, *Portal de Classificações Nacionais 2026*, Clássica Nacional Barcelona, rezultate pe districte (Pontos, `27 21:18:32`, „(sem nome)”): http://nacionais2026.fpcolumbofilia.pt/Barcelona/Prova/1
- **[S5]** Site de club pe Columbofilia.Net (GPC): lista de sosire http://www.columbofilia.net/fiaes/cl-1-ProvaP2026-193-1.htm , clasamentul pe crescători http://www.columbofilia.net/fiaes/cl-1-Prova2026-193.htm , clasamentul porumbeilor http://www.columbofilia.net/fiaes/cl-1-ProvaRankingP.htm , meniul („Campeonato de Yearlings”) http://www.columbofilia.net/fiaes/main09.htm
- **[S6]** GPLoft, prezentarea unui pui la licitație, PDF în portugheză („borracho”, „colónia”, „Pedrez "21"”, „Azul Carda "30"”, „6024376/16”, „anilhas de ouro”, „encestamentos”): https://www.gploft.com/userfiles/image/leiloes/geral/0116522-20_PT.pdf
- **[S7]** GPLoft, licitația nr. 4375 (pagina, „Sexo: não definido”, „PT-6079100-26”) și pedigree-ul porumbelului (`PT26 – 6079100`, „Pedrez”, „Azul”, „Rodado”, „M/F 2013 e Vel. 2015”, „6/1962p”): https://www.gploft.com/pt/leilao-pombos/leilao/4375.aspx , https://www.gploft.com/userfiles/image/leiloes2/pombos/grandes/PT-6079100-26_P.jpg ; licitația 4376 (titluri de campionat): https://www.gploft.com/pt/leilao-pombos/leilao/4376.aspx
- **[S8]** GPLoft, licitația nr. 4377 („efetivo”, „consanguinidade”, „borrachos de 2026”) și pedigree-ul făcut cu Pigeon Loft Organizer 3.00 („PEDIGREE”, „4229203/24 Azul”, „Consaguinea”, „12.500pbs”): https://www.gploft.com/pt/leilao-pombos/leilao/4377.aspx , https://www.gploft.com/userfiles/image/leiloes2/pombos/grandes/4229203-24_P.jpg
- **[S9]** GPLoft, licitația nr. 4374, pedigree LoftGest („Macho Azul”, „Fêmea Pedrado”, „Macho Azul Matizado”, `2111307/22 POR`, „Bisavô”, „Tetravô”): https://www.gploft.com/userfiles/image/leiloes2/pombos/grandes/PT-2111307-22_P.jpg
- **[S10]** GPLoft, licitația nr. 4376, pedigree Compuclub (`PT 26-6316071`, `PT 10-214115`, ♂/♀, culori olandeze, „388Km Club 1/625”): https://www.gploft.com/userfiles/image/leiloes2/pombos/grandes/6316071-26_P.jpg
- **[S11]** mc-auctions, pedigree portughez făcut cu LoftGest 2008 (`5332572/25 POR`, `9192168./19 POR`, `1826377./17 HOL`, „10.431 p.”): https://www.mc-auctions.com/wp-content/uploads/2026/02/PT-25-5332572.pdf
- **[S12]** leilaodepombos.pt: paginile porumbeilor („Sexo: Fêmea”, „Ano: 2021”, „Pedigree: Original …”, `1012483/21`), ex. https://leilaodepombos.pt/leilao/2323 ; pedigree Sistema GPB („Pombo:”, „Sexo: M”, „Raça:”, „Côr:”, „Avô”) cu cardul FPC lipit: https://leilaodepombos.pt/img/produtos/2301image2.jpg ; cardurile „Título de Propriedade da Anilha” (2019 galben, 2020 gri, 2022 roșu): https://leilaodepombos.pt/img/produtos/2312image2.jpg , https://leilaodepombos.pt/img/produtos/2308image2.jpg , https://leilaodepombos.pt/img/produtos/2305image2.jpg (ultimul și pedigree LoftGest în engleză, „Blue / Hen”)
- **[S13]** Paginile personale ale crescătorilor făcute cu LoftGest (~160 de site-uri parcurse, 22 cu câmpul „Côr:”; câmpurile „Raça:”, „Tipo:”, „Pai:”, „Mãe:”; culorile, „irmão de ninho”, „anilha de ouro M/F”, „olho pérola”, „cedido”). Lista lor: http://www.columbofilia.net/Columbofilos.aspx ; exemple: http://www.loftgest.com/agilcorreia/Pombos.htm , http://www.loftgest.com/vtspadrao/pombosI.htm , http://www.loftgest.com/josecguimaraes/PombosCasais.htm , http://www.loftgest.com/foradhoras/PombosCasais.htm
- **[S14]** LoftGest, lista funcțiilor („casulos”, „ovos … chocados por outro casal”, „estado do pombo (emprestado, cedido, vendido)”, „Tratamentos Veterinários”, „Pedigree Proforma”, ton „Faça já”): http://www.loftgest.com/columbofilia.htm
- **[S15]** Aplicația „Pombal – Pigeon Loft Manager” (myuapps, Portugalia), Google Play („Toda a gestão do teu pombal”, „Gere o seu pombal”, „Viúvos, Viúvas, Jovens, Reprodutores”, „casamentos e posturas”, „colombófilos”, „telemóvel”, „concursos”): https://play.google.com/store/apps/details?id=pt.myuapps.pombal&hl=pt_PT&gl=PT
- **[S16]** Pidgree în portugheză („da tua federação”): https://pidgree.com/pt
- **[S17]** Site personal al unui crescător portughez: sistemul văduviei („Viuvez”, „Natural”, „semi-viuvez”, „celibato”, „acasalamento”), inelarea puilor la 5–7 zile, formarea coloniei, bolile: https://www.columbofilia.carlos-fonseca.com/viuvez.htm , https://www.columbofilia.carlos-fonseca.com/banding.htm , https://www.columbofilia.carlos-fonseca.com/colonia.htm , https://www.columbofilia.carlos-fonseca.com/doencas.htm
- **[S18]** Pagina unui tehnician columbofil (LoftGest): „Roteiro das doenças” („Tricomoniase, Coccidiose”, „Paratifose”, „Salmonelas”, „Vermes”), titlurile articolelor („Difteria (Variola)”, „Poquetes, bexigas”, „Muda de pena”), „Vista” = ochiul: http://www.loftgest.com/alexandrepedro/Noticias275.htm , http://www.loftgest.com/alexandrepedro/Noticias.htm , http://www.loftgest.com/alexandrepedro/Noticias134.htm
- **[S19]** OLX Portugal, anunțuri de porumbei voiajori („com anilha e com cartão”, „anilhados / desanilhados”, „borrachos”, „pombo adulto”, „pombos brancos”): https://www.olx.pt/animais/aves/pombos/q-pombos-correio/ ; anunțul cu culori rare („azul diluído”, „vermelho diluído”, „preto diluído”, „andaluz”, „índigo”, „vermelho extensão”): https://www.olx.pt/d/anuncio/pombos-correios-cores-raras-IDHqqwO.html
- **[S20]** FPC, a 51-a Expoziție Națională, categoriile („A - Velocidade … G - Yearlings, H - Adultos”, „Standard”, „Olímpicos Machos / Fêmeas”): https://exposicaonacional.fpcolumbofilia.pt/?page_id=1821
- **[S21]** FPC, „Como ser columbófilo” (clubul, cotizația, inelele oficiale): https://site.fpcolumbofilia.pt/index.php/como-ser-columbofilo/
- **[S22]** Notele noastre: `data/research_notes/Franța și Portugalia ca piețe/portugalia_concurenta_rezultate.md` (programe, portaluri, formatul inelului) și `portugalia_comunitate.md` (comunitatea, vârsta, plăți)
- **[S23]** FPC, „Protocolo do Exame das Estruturas Funcionais do Pombo-correio” (standardul de expoziție; „cor, particularidades da cor e locais das mesmas”): http://www.fpcolumbofilia.pt/eleicoes2010/5dezstand.pdf
- **[S24]** CLDR prin `Intl` din Node 24.19 (ICU 78.3): `Intl.PluralRules('pt-PT')` → `one`, `many`, `other`; `Intl.DateTimeFormat('pt-PT')`, `Intl.NumberFormat('pt-PT')`
