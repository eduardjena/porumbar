# Pedigree importat, blocat (design scurt)

## De ce

Vânzătorul: un pedigree venit din poză / PDF, cu QR / link sau prin vânzare trebuie să rămână ca fișa originală. Dacă
strămoșii se pot schimba după import, fișa tipărită din Porumbar diferă de cea primită: „comit un fals”.

## Ce se blochează

- **Care pedigree-uri:** cele salvate din „Importă pedigree” după o citire din poză / PDF (`poza`), cele preluate cu
  QR / link (`link`) și cele cumpărate prin „Vânzare” (`vanzare`). Cel scris de mână de pe hârtie rămâne liber (omul
  își corectează greșelile de scris).
- **Care porumbei:** rădăcina și strămoșii pe care importul i-a creat (coloana `pigeons.pedigree_lock` = sursa).
  Porumbeii care existau deja în cont și au fost doar refolosiți nu se blochează (sunt datele omului).
- **Ce nu se mai poate:** părinții unui porumbel blocat (nici schimbați, nici scoși, nici o căsuță goală completată,
  pentru că pe fișă nu era nimeni acolo) și inelul lui (o cifră schimbată e tot alt strămoș; decizia mea: inelul face
  parte din „strămoș”). Restul fișei (stare, note, evaluare) rămâne liber. Ștergerea rămâne ca înainte (un strămoș cu
  pui nu se șterge oricum; rădăcina se poate șterge, nu falsifică nimic).
- **Și la importurile următoare:** un import nou nu completează părinții lipsă ai unui porumbel blocat (apare la
  „De verificat”).
- **Pe server**, nu doar ascuns în interfață: `PUT /pigeons/:id/parents` și schimbarea inelului răspund 409.

## Greșeli (citirea a încurcat o cifră)

Le deblochează vânzătorul. Vânzătorul nu vede porumbeii crescătorilor (separare totală între conturi), deci deblocarea
e pe tot contul: în consola `/vanzator`, la crescător, „Deblochează pedigree-urile importate (7 zile)” cu confirmare
(`accounts.pedigrees_unlocked_until`; în istoric). Cât ține, omul corectează; după 7 zile se blochează singur la loc.
Înainte de salvarea unui pedigree citit din poză, confirmarea spune că după salvare nu se mai schimbă: verifică acum.

## Ce vede omul

- Fila Pedigree: sus „Pedigree importat (din poză / cu QR / cumpărat): strămoșii nu se mai schimbă, ca să rămână ca
  pe fișa originală. Dacă e o greșeală, sună vânzătorul.” La porumbeii blocați căsuțele goale nu au „+ Adaugă”, iar
  fereastra strămoșului are doar „Deschide fișa”.
- Fișa: la „Părinții”, părinții se văd, fără căutare / „Schimbă”, cu același text.
- Editează: inelul nu se poate schimba (cu explicația).

## Limită știută

Sursa `poza` o trimite interfața (a fost o citire înainte de salvare). Cine vrea să ocolească blocarea scrie
pedigree-ul de mână; blocarea protejează omul cinstit de o schimbare din greșeală, nu e o măsură de securitate.
