# Resort Del Sol — site web (concept)

Site hotelier premium, **static** (HTML/CSS/JS, fără build), responsive și accesibil,
pentru resortul fictiv **Resort Del Sol** (concept de 5★ pe Costa del Sol, Málaga).
Construit după ghidul din `Resort Del Sol – ghid complet`, acoperind fiecare punct.

> ⚠️ **Concept fictiv.** Proprietatea și imaginile sunt concepte. Datele juridice,
> adresa, contactele, tarifele și politicile finale trebuie completate și confirmate
> înainte de publicare (vezi „Date de completat" mai jos). Prețurile afișate sunt
> orientative (demonstrative), iar rezervarea, plata și contul sunt **mock, fără backend**.

## Cum rulezi local

Nu există pas de build. Servește folderul cu orice server static:

```bash
python3 -m http.server 8000
# apoi deschide http://localhost:8000/
```

(Recomandat un server HTTP; deschiderea directă `file://` funcționează în mare parte,
dar un server evită restricțiile de origine ale browserului.)

## Structură

```
index.html                      Acasă
camere.html                     Listă camere + tabel de comparație
camere/<slug>.html × 10         Pagini detaliu (generate din rooms-data.js)
oferte, restaurante, piscina-plaja, spa, experiente,
galerie, nunti-evenimente, despre, contact
rezervare.html                  Flux rezervare + plată (mock, 5 pași)
cont.html                       Cont client (mock)
legal/ × 11                     Pagini legale (șablon RO)
assets/css/                     base.css · components.css · themes.css
assets/js/                      config, i18n, currency, rooms-data, a11y,
                                main, site, room, gallery, booking, account
resort-del-sol-assets/          cele 25 de imagini (nume din ghid)
```

Header-ul și footer-ul se **injectează dintr-un singur loc** (`assets/js/main.js`),
deci meniul, subsolul și componentele comune se editează într-un singur fișier.

## Funcționalități

- **Design system** mediteraneean (paletă: alb cald, bej nisipiu, auriu prăfuit,
  albastru marin, teracotă, bougainvillea), tipografie serif + sans, complet responsive.
- **Accesibilitate** (buton dreapta-jos): temă luminos/întunecat, contrast ridicat,
  mod alb-negru, mărire text, font lizibil, oprire animații. Navigare la tastatură,
  skip-link, ARIA, `:focus-visible`; respectă `prefers-color-scheme` și
  `prefers-reduced-motion`. Setările se salvează în `localStorage`.
- **Limbi** (comutator în header): RO, EN, RU, ES complet; DE/FR/IT au comutatorul activ
  și cad pe RO cu marcaj „traducere în curs". Dicționare în `assets/js/i18n.js`.
- **Valute**: EUR / USD / GBP / RON (rate orientative), formatare pe toate prețurile.
- **Camere**: 10 unități dintr-o singură sursă de date (`assets/js/rooms-data.js`),
  cu carduri, pagini de detaliu, galerie, tur virtual (placeholder) și comparație.
- **Rezervare** (mock, 5 pași): date & oaspeți → cameră → extras & cod promoțional →
  date client & plată → confirmare. Rezumat de preț live. Coduri demo: `SOL10`,
  `VARA2026`, `CLUBDELSOL`.
- **Cont client** (mock): autentificare/înregistrare (e-mail, Google, Apple ca UI),
  rezervări, profil, facturi, check-in online, solicitări, Club del Sol, favorite,
  newsletter, ștergere cont.
- **Galerie** cu lightbox, **banner de cookie-uri**, formulare de contact/newsletter mock.

## Editează conținutul

- **Camere** → `assets/js/rooms-data.js` (texte RO/EN/RU/ES, facilități, vedere etc.).
- **Meniu / footer / rețele sociale** → `assets/js/main.js`.
- **Traduceri interfață** → `assets/js/i18n.js`.
- **Imagini** → `resort-del-sol-assets/` (păstrează numele fișierelor).

## Date de completat înainte de publicare

Centralizate în **`assets/js/config.js`** (valorile `null` apar ca „— de confirmat —"):

- Adresa și coordonatele · Telefonul și e-mailul · Check-in/check-out
- Tarifele și taxele reale · Suprafețele și capacitățile reale
- Politicile finale (anulare, copii, animale, piscină/plajă)
- Clasificarea oficială · Datele juridice (denumire, CIF/NIF, registru, DPO)
- Programele · Linkurile rețelelor sociale

Conform ghidului, **nu s-au inventat date factuale neconfirmate**: acestea apar
peste tot ca placeholder marcat.
