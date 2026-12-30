# Ogu talka

Mierīga šķirošanas spēle bērniem pārlūkā: ogas vai bumbiņas jāsašķiro pa burkām. 120 līmeņi, bez reklāmām, pirkumiem un kontiem.

- **Atvērt telefonā:** spēles adresi atver Safari, tad Kopīgot un Pievienot sākuma ekrānam. Pēc pirmās atvēršanas strādā arī bez interneta.
- **Laika limits** profilam: 5, 10, 15 minūtes vai bez limita 3 stundu logā, kas sākas ar pirmo spēlēšanu.
- **Starp līmeņiem** ir četri uzdevumi: divas saskaitīšanas (skaitļi 1–10, summa līdz 20) un divas lasīšanas. Nākamais līmenis atveras tikai pēc visiem četriem.
- **Lasīšanai** ir četras pakāpes (vārds un attēli, attēls un vārdi, vārdu savienojums, teikums); sākuma pakāpi izvēlas profilā, un pēc 8 pareizām atbildēm pēc kārtas tā aug pati. Attēli un vārdi ir `avots/pics.json`.
- **Otrā lasīšana** ir teikums par to, kur kas atrodas (uz, virs, zem, aiz, blakus, priekšā), un trīs ainas ar tiem pašiem diviem attēliem dažādos izvietojumos.
- **Nepareiza atbilde:** 30 sekunžu gaidīšana, ko nevar izlaist (saglabājas arī pēc pārlādes), un profilam ar laika limitu mīnus 1 minūte no spēles laika. Atlikušās minūtes ir redzamas mazā uzrakstā augšā vidū.
- **Profili un progress** glabājas tikai ierīces pārlūkā (`localStorage`). Tos nekur nesūta un šajā repozitorijā neglabā.

## Izmaiņas

Avots ir mapē `avots/`: `src.html` (spēle), `levels.json` (līmeņi, ko veido `gen120.js`). Komanda `cd avots && node build.js` izveido mapi `site/`; tās failus kopē uz repozitorija sakni. Ja maina spēli, `build.js` jāpalielina kešatmiņas versija (`ogu-talka-N`).
