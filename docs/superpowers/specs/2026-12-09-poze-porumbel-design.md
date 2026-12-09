# Pozele porumbelului: porumbel, ochi, aripă (2026-12-09)

## De ce

Concurența (myloft) lasă crescătorul să pună la porumbel trei poze: porumbelul, ochiul și aripa, și să le arate pe
pedigree. Cumpărătorii se uită la ele când aleg un porumbel. La noi nu se putea: regula „pozele porumbeilor nu se
păstrează pe server” (2026-11-16, ca să nu plătim spațiu). Vânzătorul a hotărât pe 2026-12-09 că o schimbăm: costul e
mic (~200 KB pe poză; 100 de porumbei × 3 poze ≈ 60 MB, sub un cent pe lună pe Railway).

Prelucrarea pozelor (fundalul scos, ochiul „wow”) NU intră aici: proba locală (BiRefNet + OpenCV) n-a mulțumit și e
amânată până apar unelte mai bune. Ce urcă omul, aia apare.

## Ce face

- Pe fișa porumbelului (fila Fișa), secțiunea **Poze**: trei locuri, toate fără obligație: **Porumbelul**, **Ochiul**,
  **Aripa**, fiecare cu un sfat scurt (în picioare, întreg, pe fundal simplu / ochiul de aproape, la mijloc, fără bliț /
  aripa întinsă, pe fundal simplu). „Pune poza”, „Schimbă poza”, „Șterge poza” (cu confirmare). Atingerea pozei o
  deschide mare.
- Bifa **„Pozele apar pe pedigree”** (pe porumbel, implicit pornită): pe fișa tipărită / PDF, pe linkul public / QR și
  la „Preia”. Oprită: pozele rămân doar în contul omului.
- Pe foaia A4: în coloana porumbelului (stânga), poza porumbelului deasupra căsuței lui, ochiul (rotund) și aripa
  dedesubt; restul foii nu se schimbă. Pe pagina publică: pozele într-un rând deasupra pedigree-ului.
- **Vânzarea** duce pozele la cumpărător (toate, porumbelul e al lui). **„Preia”** de pe link le copiază doar dacă se
  văd pe link. La cumpărător / preluare nu se scrie peste o poză pe care o are deja.

## Cum

- **Micșorarea în telefon**: poza aleasă se desenează pe un canvas, cel mult 1600 px pe latura lungă, JPEG ~0,85
  (orientarea din EXIF respectată). Asta scoate și metadatele (locul GPS al porumbarului). HEIC nedesenabil = mesaj.
- **Serverul** primește JSON `{ data: base64 }` (regula „scrierile sunt JSON”), cel mult 3 MB pe cerere, poza cel mult
  2 MB; primește doar JPEG (verificat după octeți), scoate oricum segmentele de metadate (APP1–APP15, COM) și citește
  lățimea / înălțimea din antet (cel mult 6000 px pe latură). Cel mult 3.000 de poze pe cont, 120 de urcări pe oră.
- **Unde stau**: în PostgreSQL, tabelul `pigeon_photos` (migrarea **31**), `(pigeon_id, kind)` cheie, `bytea`;
  `ON DELETE CASCADE` de la porumbel și de la cont (ștergerea porumbelului / contului le ia cu el). Totul în
  `src/photos.js`, ca mutarea pe un bucket (Railway Storage Buckets, $0,015/GB/lună) să fie o schimbare într-un singur
  fișier, când crește. `pigeons.photos_on_pedigree` = bifa.
- **Rute**: `GET /api/pigeons/:id/photos` (lista), `GET|PUT|DELETE /api/pigeons/:id/photos/:kind`
  (kind = bird | eye | wing), `PUT /api/pigeons/:id/photos-on-pedigree`; fără cont
  `GET /api/public/:token/photos/:kind` (doar cu bifa). Pozele se dau cu `?v=<versiune>` și cache lung; `private` la
  cele din cont.
- **Formatul „porumbar-pedigree” v1**: rădăcina primește, opțional, `photos: { bird?, eye?, wing? }` (adrese relative).
  Câmp nou opțional, deci versiunea rămâne 1.
- **Contul doar citire** (fără abonament): vede pozele, nu le poate pune / schimba (402, ca orice scriere).
- **Copia de siguranță** (.pgrb) NU cuprinde pozele: copia se face în memorie și ar crește prea mult. Restaurarea dă
  porumbeii fără poze. O copie separată a pozelor rămâne de făcut.
- **Anularea importului din Excel**: un porumbel cu poze nu e „neschimbat”, deci nu se șterge la anulare.

## Ce nu face

Nicio prelucrare automată, nicio decupare / rotire manuală, nicio poză la strămoși (doar la porumbeii din cont, pe
fișa lor), niciun serviciu plătit.
