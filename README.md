# Ogu talka

Mierīga šķirošanas spēle bērniem pārlūkā: ogas vai bumbiņas jāsašķiro pa burkām. 120 līmeņi, bez reklāmām, pirkumiem un kontiem.

- **Atvērt telefonā:** spēles adresi atver Safari, tad Kopīgot un Pievienot sākuma ekrānam. Pēc pirmās atvēršanas strādā arī bez interneta.
- **Laika limits** profilam: 5, 10, 15 minūtes vai bez limita 3 stundu logā, kas sākas ar pirmo spēlēšanu.
- **Starp līmeņiem** jāatrisina saskaitīšanas uzdevums (skaitļi 1–10, summa līdz 20); nākamais līmenis atveras tikai pēc pareizas atbildes.
- **Profili un progress** glabājas tikai ierīces pārlūkā (`localStorage`). Tos nekur nesūta un šajā repozitorijā neglabā.

## Izmaiņas

Avots ir mapē `avots/`: `src.html` (spēle), `levels.json` (līmeņi, ko veido `gen120.js`). Komanda `cd avots && node build.js` izveido mapi `site/`; tās failus kopē uz repozitorija sakni. Ja maina spēli, `build.js` jāpalielina kešatmiņas versija (`ogu-talka-N`).
