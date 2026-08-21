/* =============================================================
   Resort Del Sol — config.js
   SURSĂ UNICĂ pentru datele care trebuie completate înainte de
   publicare. Conform ghidului: NU inventa date factuale neconfirmate.
   Valorile `null` sunt randate ca „— de confirmat —" în interfață.
   Completează aici înainte de lansare.
   ============================================================= */

window.RDS_CONFIG = {
  brand: {
    name: "Resort Del Sol",
    tagline: "Eleganță mediteraneeană, la câțiva pași de mare",
    stars: 5,
    classification: null,          // ex. „Hotel 5* — clasificare oficială"
    concept: true                  // proprietate/imagini fictive
  },

  // Date de completat înainte de publicare
  contact: {
    address: null,                 // ex. „Paseo Marítimo ..., Málaga, Spania"
    city: "Málaga",
    country: "Spania",
    coords: null,                  // { lat, lng }
    phone: null,                   // ex. „+34 ..."
    whatsapp: null,
    email: null,                   // ex. „rezervari@resortdelsol.example"
    emailEvents: null,
    checkIn: null,                 // ex. „15:00"
    checkOut: null                 // ex. „12:00"
  },

  legal: {
    company: null,                 // denumire juridică
    vat: null,                     // CIF / NIF
    registry: null,                // date registru
    dpo: null                      // contact protecția datelor
  },

  social: {
    instagram: "#", facebook: "#", tiktok: "#", youtube: "#",
    pinterest: "#", linkedin: "#", tripadvisor: "#"
  },

  // Valute suportate (rate ORIENTATIVE, doar pentru demonstrație UI)
  currencies: {
    EUR: { symbol: "€", rate: 1,     locale: "de-DE", pos: "after" },
    USD: { symbol: "$", rate: 1.08,  locale: "en-US", pos: "before" },
    GBP: { symbol: "£", rate: 0.85,  locale: "en-GB", pos: "before" },
    RON: { symbol: "lei", rate: 4.97, locale: "ro-RO", pos: "after" }
  },
  defaultCurrency: "EUR",

  languages: {
    ro: { label: "Română",  flag: "🇷🇴", complete: true },
    en: { label: "English",  flag: "🇬🇧", complete: true },
    ru: { label: "Русский", flag: "🇷🇺", complete: true },
    es: { label: "Español",  flag: "🇪🇸", complete: true },
    de: { label: "Deutsch",  flag: "🇩🇪", complete: false },
    fr: { label: "Français", flag: "🇫🇷", complete: false },
    it: { label: "Italiano", flag: "🇮🇹", complete: false }
  },
  defaultLanguage: "ro",

  assets: "resort-del-sol-assets"
};

/* Marcaj standard pentru date neconfirmate */
window.RDS_TBD = '<span class="tbd" data-i18n="tbd">— de confirmat —</span>';
