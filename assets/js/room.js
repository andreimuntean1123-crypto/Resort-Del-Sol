/* =============================================================
   Resort Del Sol — room.js
   Randează pagina de detaliu a unei camere din sursa unică
   (RDS_getRoom). Pagina setează window.RDS_ROOM_SLUG.
   Datele factuale neconfirmate rămân „— de confirmat —".
   ============================================================= */

(function () {
  function L() { return window.RDS_lang ? window.RDS_lang() : "ro"; }
  function tr(o) { return o ? (o[L()] || o.ro || "") : ""; }
  function t(k) { return window.RDS_t ? window.RDS_t(k) : k; }
  var TBD = '<span class="tbd">' + t("tbd") + "</span>";

  function heartSVG() { return '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.7-10-9.3C.4 8.3 2 5 5.2 5c2 0 3.3 1.2 4 2.3C9.8 6.2 11.1 5 13.1 5 16.3 5 18 8.3 16.4 11.7 13.9 16.3 12 21 12 21z"/></svg>'; }

  var ROOM_LABELS = {
    overview: { ro: "Prezentare", en: "Overview", es: "Descripción", ru: "Обзор" },
    facilities: { ro: "Facilități", en: "Facilities", es: "Instalaciones", ru: "Удобства" },
    size: { ro: "Suprafață", en: "Size", es: "Superficie", ru: "Площадь" },
    beds: { ro: "Paturi", en: "Beds", es: "Camas", ru: "Кровати" },
    view: { ro: "Vedere", en: "View", es: "Vista", ru: "Вид" },
    capacity: { ro: "Capacitate", en: "Capacity", es: "Capacidad", ru: "Вместимость" },
    policies: { ro: "Tarife și politici", en: "Rates & policies", es: "Tarifas y políticas", ru: "Тарифы и условия" },
    price: { ro: "Preț (tarif oficial)", en: "Price (official rate)", es: "Precio (tarifa oficial)", ru: "Цена (официальный тариф)" },
    taxes: { ro: "Taxe și TVA", en: "Taxes & VAT", es: "Impuestos e IVA", ru: "Налоги и НДС" },
    meals: { ro: "Planuri de masă", en: "Meal plans", es: "Planes de comidas", ru: "Варианты питания" },
    cancel: { ro: "Politica de anulare", en: "Cancellation", es: "Cancelación", ru: "Политика отмены" },
    avail: { ro: "Disponibilitate", en: "Availability", es: "Disponibilidad", ru: "Наличие мест" },
    vtour: { ro: "Tur virtual 360°", en: "360° virtual tour", es: "Tour virtual 360°", ru: "Виртуальный тур 360°" },
    vtnote: {
      ro: "Tur virtual demonstrativ — conținutul se adaugă înainte de publicare.",
      en: "Demo virtual tour — content to be added before publishing.",
      es: "Tour virtual de demostración — contenido por añadir antes de publicar.",
      ru: "Демонстрационный виртуальный тур — содержимое будет добавлено перед публикацией."
    },
    related: { ro: "Alte unități", en: "Other units", es: "Otras unidades", ru: "Другие номера" },
    mealsInfo: {
      ro: "Mic dejun, demipensiune sau all-inclusive — se pot adăuga la rezervare.",
      en: "Breakfast, half-board or all-inclusive — can be added at booking.",
      es: "Desayuno, media pensión o todo incluido — se pueden añadir en la reserva.",
      ru: "Завтрак, полупансион или всё включено — можно добавить при бронировании."
    },
    cancelInfo: {
      ro: "Condițiile de anulare depind de tarif și se afișează la rezervare. Se confirmă înainte de publicare.",
      en: "Cancellation terms depend on the rate and are shown at booking. To be confirmed before publishing.",
      es: "Las condiciones de cancelación dependen de la tarifa y se muestran al reservar. Por confirmar antes de publicar.",
      ru: "Условия отмены зависят от тарифа и показываются при бронировании. Будут подтверждены перед публикацией."
    },
    availInfo: {
      ro: "Verifică datele disponibile și rezervă în câțiva pași.",
      en: "Check available dates and book in a few steps.",
      es: "Consulta las fechas disponibles y reserva en pocos pasos.",
      ru: "Проверьте доступные даты и забронируйте в несколько шагов."
    }
  };

  function labels() {
    var l = L();
    var lb = { persons: t("common.persons"), from: t("common.from"), perNight: t("common.perNight"), demoPriceNote: t("note.priceDemo") };
    Object.keys(ROOM_LABELS).forEach(function (key) {
      var entry = ROOM_LABELS[key];
      lb[key] = entry[l] || entry.en;
    });
    return lb;
  }

  function render() {
    var host = document.getElementById("room-app");
    if (!host) return;
    var slug = window.RDS_ROOM_SLUG;
    var r = window.RDS_getRoom(slug);
    var lb = labels();
    if (!r) { host.innerHTML = '<div class="wrap section"><p>Cameră inexistentă. <a href="' + window.RDS_url("camere.html") + '">Vezi toate camerele</a>.</p></div>'; return; }

    var img = window.RDS_asset(r.img);
    var facilities = tr(r.facilities).length ? tr(r.facilities) : (r.facilities.ro || []);

    var related = (window.RDS_ROOMS || []).filter(function (x) { return x.slug !== r.slug && x.group === r.group; });
    if (related.length < 3) related = (window.RDS_ROOMS || []).filter(function (x) { return x.slug !== r.slug; });
    related = related.slice(0, 3);

    host.innerHTML =
      // Hero
      '<section class="page-hero"><div class="page-hero__bg"><img src="' + img + '" alt="' + r.name + '"></div>' +
        '<div class="wrap">' +
          '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="' + window.RDS_url("index.html") + '" data-i18n="nav.home">Acasă</a><span>›</span>' +
            '<a href="' + window.RDS_url("camere.html") + '" data-i18n="nav.rooms">Camere</a><span>›</span>' + r.name + "</nav>" +
          '<span class="eyebrow" style="color:var(--c-sand)">' + tr(r.category) + "</span>" +
          "<h1>" + r.name + "</h1><p>" + tr(r.short) + "</p>" +
        "</div></section>" +

      '<section class="section"><div class="wrap"><div class="split" style="grid-template-columns:1.4fr 1fr;align-items:start">' +
        // Left: gallery + tour + description
        "<div>" +
          '<figure class="split__media" style="aspect-ratio:16/10;cursor:zoom-in;margin-bottom:1rem" data-lb data-full="' + img + '">' +
            '<img src="' + img + '" alt="' + r.name + '"></figure>' +
          '<div class="virtual-tour" style="margin-bottom:1.6rem"><img src="' + img + '" alt="">' +
            '<div class="vt-inner"><div class="vt-play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></div>' +
            "<strong>" + lb.vtour + "</strong><p style=\"font-size:.85rem;max-width:34ch;margin:.3rem auto 0;color:rgba(255,255,255,.85)\">" + lb.vtnote + "</p></div></div>" +
          "<h2>" + lb.overview + "</h2><p style=\"margin-top:.6rem\">" + tr(r.short) + "</p>" +
          '<h3 style="margin-top:1.6rem">' + lb.facilities + "</h3>" +
          '<ul class="check-list" style="margin-top:.8rem;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));display:grid">' +
            facilities.map(function (f) { return "<li>" + f + "</li>"; }).join("") + "</ul>" +

          '<h3 style="margin-top:2rem">' + lb.policies + "</h3>" +
          '<div class="accordion" style="margin-top:.8rem">' +
            acc(lb.price, "<p>" + TBD + '. <span class="muted">' + lb.demoPriceNote + "</span></p>") +
            acc(lb.taxes, "<p>" + TBD + "</p>") +
            acc(lb.meals, "<p>" + lb.mealsInfo + "</p>") +
            acc(lb.cancel, "<p>" + lb.cancelInfo + "</p>") +
          "</div>" +
        "</div>" +

        // Right: sticky booking box
        '<aside><div class="summary-box">' +
          '<span class="eyebrow">' + tr(r.category) + "</span>" +
          '<div style="display:flex;align-items:baseline;gap:.4rem;margin:.4rem 0 .2rem">' +
            '<span class="muted" style="font-size:.85rem">' + lb.from + '</span>' +
            '<span style="font-family:var(--font-display);font-size:2rem;color:var(--accent-deep)" data-price="' + r.demoPrice + '"></span>' +
            '<span class="muted" style="font-size:.85rem">' + lb.perNight + "</span></div>" +
          '<p class="muted" style="font-size:.78rem;margin-bottom:1rem">' + lb.demoPriceNote + "</p>" +
          '<div class="room-facts" style="grid-template-columns:1fr 1fr;margin-bottom:1rem">' +
            fact(lb.capacity, r.persons + " " + lb.persons) +
            fact(lb.size, r.size ? r.size : TBD) +
            fact(lb.beds, tr(r.beds)) +
            fact(lb.view, tr(r.view)) +
          "</div>" +
          '<a class="btn btn--primary btn--block" href="' + window.RDS_url("rezervare.html?room=" + r.slug) + '" data-i18n="cta.reserve">Rezervă</a>' +
          '<a class="btn btn--ghost btn--block" style="margin-top:.6rem" href="' + window.RDS_url("camere.html#comparatie") + '" data-i18n="cta.compare">Compară</a>' +
          '<button class="btn btn--ghost btn--block" type="button" style="margin-top:.6rem" data-fav="' + r.slug + '">' + heartSVG() + " " + (L() === "ro" ? "Salvează" : L() === "es" ? "Guardar" : L() === "ru" ? "Сохранить" : "Save") + "</button>" +
          '<div class="notice notice--info" style="margin-top:1rem;font-size:.82rem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg><span>' + lb.availInfo + "</span></div>" +
        "</div></aside>" +
      "</div></div></section>" +

      // Related
      '<section class="section section--alt"><div class="wrap">' +
        '<div class="section-head"><h2>' + lb.related + "</h2></div>" +
        '<div class="grid grid-3" data-room-grid-static>' +
          related.map(relatedCard).join("") +
        "</div></div></section>";

    window.RDS_applyPrices(host);
    window.RDS_applyI18n(host);
    host.querySelectorAll("[data-fav]").forEach(function (b) {
      b.setAttribute("aria-pressed", window.RDS_isFav(b.getAttribute("data-fav")) ? "true" : "false");
    });
    // meta description
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", r.name + " — " + tr(r.short));
  }

  function relatedCard(r) {
    return '<article class="card"><div class="card__media"><img src="' + window.RDS_asset(r.img) + '" alt="' + r.name + '" loading="lazy"></div>' +
      '<div class="card__body"><span class="eyebrow">' + tr(r.category) + '</span><h3 class="card__title"><a href="' + window.RDS_url("camere/" + r.slug + ".html") + '">' + r.name + "</a></h3>" +
      '<p class="card__desc">' + tr(r.short) + '</p><div class="card__foot"><span class="card__price"><small>' + t("common.from") + '</small><span data-price="' + r.demoPrice + '"></span> <small>' + t("common.perNight") + '</small></span>' +
      '<a class="btn btn--ghost btn--sm" href="' + window.RDS_url("camere/" + r.slug + ".html") + '">' + t("cta.details") + "</a></div></div></article>";
  }
  function fact(label, val) { return '<div class="fact"><span>' + label + "</span><strong>" + val + "</strong></div>"; }
  function acc(sum, body) { return "<details><summary>" + sum + '</summary><div class="acc-body">' + body + "</div></details>"; }

  window.RDS_onRender(render);
})();
