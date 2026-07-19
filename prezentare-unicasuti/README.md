# UnicăSuți — Muntean's Home 3D

Prezentare profesională (format 16:9) pentru proiectul 3D al unei case Muntean's Home.

## Livrabil

- **`UnicaSuti-Munteans-Home-3D.pptx`** — prezentarea finală, 9 slide-uri, cu tranziții fade line între slide-uri.
  Se deschide în **PowerPoint** și se poate încărca direct în **Google Slides** (File → Import slides / Open with Google Slides).

## Structură (9 slide-uri)

1. **Copertă** — „UnicăSuți — Muntean's Home 3D”, subtitlu „Acasă, departe de lume”, imagine atmosferică a casei în natură.
2. **Modelul casei 3D** — randare principală, nume model, descriere scurtă.
3. **Exterior 360°** — patru perspective + notă despre animația video de rotire completă.
4. **Planul casei** — vedere de sus, camere, intrare, dimensiuni (8,0 × 6,0 m).
5. **Secțiune 3D** — casa cu acoperișul ridicat, camere și circulație interioară.
6. **Interior** — living, dormitor, bucătărie, baie.
7. **Materiale și atmosferă** — lemn, piatră, acoperiș, ferestre, mobilier, iluminare caldă.
8. **Modelele Muntean's Home** — Luna, Munte, Steluța, Soarele.
9. **Încheiere** — „Descoperă liniștea Muntean's Home”, amplasament, contact, rezervare.

## Stil vizual

Rustic premium: verde închis, crem, maro, tonuri calde de lemn, accent chihlimbar.
Fonturi: Cambria (titluri) + Calibri (text), ușor de citit.

## Note

- Randările și ilustrațiile sunt realizate ca vizualizări proprii, în stil rustic-premium coerent
  (site-ul munteanhome.com nu a putut fi accesat direct din mediul de generare pentru extragerea imaginilor).
- Textele descriptive și datele modelelor sunt orientative — se pot înlocui ușor cu textele oficiale
  și randările reale de pe munteanhome.com.

## Regenerare (opțional)

Sursele din `surse/` regenerează livrabilul:

```bash
cd surse
npm install pptxgenjs sharp   # dependențe
node assets.js                # generează ilustrațiile în assets/
node build.js                 # generează fișierul .pptx
node preview.js               # (opțional) previzualizare PNG a slide-urilor
```
