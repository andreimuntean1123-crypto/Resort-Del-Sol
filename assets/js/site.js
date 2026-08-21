/* =============================================================
   Resort Del Sol — site.js
   Randează conținut din sursa unică (rooms-data) pentru:
   - carduri camere (index + camere.html)
   - tabel comparație
   - galerie foto (cu lightbox)
   Se re-randează la schimbarea limbii/valutei prin RDS_onRender.
   ============================================================= */

(function () {
  function L() { return window.RDS_lang ? window.RDS_lang() : "ro"; }
  function tr(obj) { if (!obj) return ""; return obj[L()] || obj.ro || ""; }
  function t(k) { return window.RDS_t ? window.RDS_t(k) : k; }

  var META_ICON = {
    person: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.3 3-5 7-5s7 1.7 7 5"/></svg>',
    bed: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 17v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5M3 17h18M3 17v3M21 17v3M7 10V8a1 1 0 0 1 1-1h3v3"/></svg>',
    view: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 13c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><circle cx="18" cy="6" r="2.5"/></svg>',
    size: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6"/></svg>'
  };

  var heartSVG = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.7-10-9.3C.4 8.3 2 5 5.2 5c2 0 3.3 1.2 4 2.3C9.8 6.2 11.1 5 13.1 5 16.3 5 18 8.3 16.4 11.7 13.9 16.3 12 21 12 21z"/></svg>';

  /* ---------------- Carduri camere ---------------- */
  function roomCard(r) {
    var badge = r.badge ? '<span class="card__badge">' + tr(r.badge) + "</span>" : "";
    return (
      '<article class="card">' +
        '<div class="card__media">' +
          '<img src="' + window.RDS_asset(r.img) + '" alt="' + r.name + " — " + tr(r.category) + '" loading="lazy">' +
          badge +
          '<button class="card__fav" type="button" data-fav="' + r.slug + '" aria-label="' + t("common.readMore") + '" title="Favorite">' + heartSVG + "</button>" +
        "</div>" +
        '<div class="card__body">' +
          '<span class="eyebrow">' + tr(r.category) + "</span>" +
          '<h3 class="card__title"><a href="' + window.RDS_url("camere/" + r.slug + ".html") + '">' + r.name + "</a></h3>" +
          '<p class="card__desc">' + tr(r.short) + "</p>" +
          '<div class="card__meta">' +
            "<span>" + META_ICON.person + " " + r.persons + " " + t("common.persons") + "</span>" +
            "<span>" + META_ICON.bed + " " + tr(r.beds) + "</span>" +
            "<span>" + META_ICON.view + " " + tr(r.view) + "</span>" +
          "</div>" +
          '<div class="card__foot">' +
            '<span class="card__price"><small>' + t("common.from") + '</small><span data-price="' + r.demoPrice + '"></span> <small>' + t("common.perNight") + "</small></span>" +
            '<a class="btn btn--ghost btn--sm" href="' + window.RDS_url("camere/" + r.slug + ".html") + '">' + t("cta.details") + "</a>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderRoomGrids() {
    var rooms = window.RDS_ROOMS || [];
    document.querySelectorAll("[data-room-grid]").forEach(function (grid) {
      var filter = grid.getAttribute("data-room-grid"); // "", "featured", "camere", "suite", "vile"
      var list = rooms;
      if (filter === "featured") list = rooms.filter(function (r) { return ["horizonte-azul", "suite-mediterranea", "villa-del-sol", "penthouse-costa-azul"].indexOf(r.slug) !== -1; });
      else if (filter && filter !== "all") list = rooms.filter(function (r) { return r.group === filter; });
      grid.innerHTML = list.map(roomCard).join("");
      window.RDS_applyPrices(grid);
      // stări favorite
      grid.querySelectorAll("[data-fav]").forEach(function (b) {
        b.setAttribute("aria-pressed", window.RDS_isFav(b.getAttribute("data-fav")) ? "true" : "false");
      });
    });
  }

  /* ---------------- Tabel comparație ---------------- */
  function renderCompare() {
    var host = document.getElementById("compare-table");
    if (!host) return;
    var rooms = window.RDS_ROOMS || [];
    var head =
      "<thead><tr>" +
        "<th>" + (L() === "ro" ? "Unitate" : L() === "es" ? "Unidad" : L() === "ru" ? "Номер" : "Unit") + "</th>" +
        "<th>" + (L() === "ro" ? "Tip" : L() === "es" ? "Tipo" : L() === "ru" ? "Тип" : "Type") + "</th>" +
        "<th>" + t("common.persons") + "</th>" +
        "<th>" + (L() === "ro" ? "Paturi" : L() === "es" ? "Camas" : L() === "ru" ? "Кровати" : "Beds") + "</th>" +
        "<th>" + (L() === "ro" ? "Vedere" : L() === "es" ? "Vista" : L() === "ru" ? "Вид" : "View") + "</th>" +
        "<th>" + (L() === "ro" ? "Preț orientativ" : L() === "es" ? "Precio orient." : L() === "ru" ? "Ориентировочная цена" : "Indicative price") + "</th>" +
        "<th></th>" +
      "</tr></thead>";
    var body = "<tbody>" + rooms.map(function (r) {
      return "<tr>" +
        '<th scope="row">' + r.name + "</th>" +
        "<td>" + tr(r.category) + "</td>" +
        "<td>" + r.persons + "</td>" +
        "<td>" + tr(r.beds) + "</td>" +
        "<td>" + tr(r.view) + "</td>" +
        '<td><span data-price="' + r.demoPrice + '"></span> <small>' + t("common.perNight") + "</small></td>" +
        '<td><a class="btn btn--ghost btn--sm" href="' + window.RDS_url("camere/" + r.slug + ".html") + '">' + t("cta.viewRoom") + "</a></td>" +
      "</tr>";
    }).join("") + "</tbody>";
    host.innerHTML = head + body;
    window.RDS_applyPrices(host);
  }

  /* ---------------- Galerie ---------------- */
  var MEDIA = [
    { f: "hotel-exterior.jpg", c: { ro: "Fațada resortului", en: "Resort facade", es: "Fachada del resort", ru: "Фасад курорта" }, cat: "resort" },
    { f: "receptie-lobby.jpg", c: { ro: "Recepție și lobby", en: "Reception & lobby", es: "Recepción y lobby", ru: "Ресепшен и лобби" }, cat: "resort" },
    { f: "piscina-infinity.jpg", c: { ro: "Piscina infinity", en: "Infinity pool", es: "Piscina infinita", ru: "Бассейн-инфинити" }, cat: "resort" },
    { f: "plaja-privata.jpg", c: { ro: "Plaja privată", en: "Private beach", es: "Playa privada", ru: "Частный пляж" }, cat: "resort" },
    { f: "spa-tratamente.jpg", c: { ro: "Spa și tratamente", en: "Spa & treatments", es: "Spa y tratamientos", ru: "Спа и процедуры" }, cat: "resort" },
    { f: "piscina-interioara-sauna.jpg", c: { ro: "Piscină interioară și saună", en: "Indoor pool & sauna", es: "Piscina interior y sauna", ru: "Крытый бассейн и сауна" }, cat: "resort" },
    { f: "sala-fitness.jpg", c: { ro: "Sala de fitness", en: "Fitness room", es: "Gimnasio", ru: "Фитнес-зал" }, cat: "resort" },
    { f: "club-copii.jpg", c: { ro: "Clubul pentru copii", en: "Kids club", es: "Club infantil", ru: "Детский клуб" }, cat: "resort" },
    { f: "nunti-evenimente.jpg", c: { ro: "Nunți și evenimente", en: "Weddings & events", es: "Bodas y eventos", ru: "Свадьбы и мероприятия" }, cat: "resort" },
    { f: "experiente-mare-yoga.jpg", c: { ro: "Experiențe pe mare și yoga", en: "Sea experiences & yoga", es: "Experiencias en el mar y yoga", ru: "Морские развлечения и йога" }, cat: "resort" },
    { f: "camera-brisa-del-mar.jpg", c: { ro: "Brisa del Mar", en: "Brisa del Mar", es: "Brisa del Mar", ru: "Brisa del Mar" }, cat: "camere" },
    { f: "camera-sol-dorado.jpg", c: { ro: "Sol Dorado", en: "Sol Dorado", es: "Sol Dorado", ru: "Sol Dorado" }, cat: "camere" },
    { f: "camera-horizonte-azul.jpg", c: { ro: "Horizonte Azul", en: "Horizonte Azul", es: "Horizonte Azul", ru: "Horizonte Azul" }, cat: "camere" },
    { f: "camera-jardin-andaluz.jpg", c: { ro: "Jardín Andaluz", en: "Jardín Andaluz", es: "Jardín Andaluz", ru: "Jardín Andaluz" }, cat: "camere" },
    { f: "camera-familia-costa-del-sol.jpg", c: { ro: "Familia Costa del Sol", en: "Familia Costa del Sol", es: "Familia Costa del Sol", ru: "Familia Costa del Sol" }, cat: "camere" },
    { f: "junior-suite-malaga.jpg", c: { ro: "Junior Suite Málaga", en: "Junior Suite Málaga", es: "Junior Suite Málaga", ru: "Junior Suite Málaga" }, cat: "camere" },
    { f: "suite-mediterranea.jpg", c: { ro: "Suite Mediterránea", en: "Suite Mediterránea", es: "Suite Mediterránea", ru: "Suite Mediterránea" }, cat: "camere" },
    { f: "suite-luna-de-malaga.jpg", c: { ro: "Suite Luna de Málaga", en: "Suite Luna de Málaga", es: "Suite Luna de Málaga", ru: "Suite Luna de Málaga" }, cat: "camere" },
    { f: "villa-del-sol.jpg", c: { ro: "Villa del Sol", en: "Villa del Sol", es: "Villa del Sol", ru: "Villa del Sol" }, cat: "camere" },
    { f: "penthouse-costa-azul.jpg", c: { ro: "Penthouse Costa Azul", en: "Penthouse Costa Azul", es: "Penthouse Costa Azul", ru: "Penthouse Costa Azul" }, cat: "camere" },
    { f: "restaurant-marea-mediterranea.jpg", c: { ro: "Maréa Mediterránea", en: "Maréa Mediterránea", es: "Maréa Mediterránea", ru: "Maréa Mediterránea" }, cat: "gastronomie" },
    { f: "restaurant-sabores-de-andalucia.jpg", c: { ro: "Sabores de Andalucía", en: "Sabores de Andalucía", es: "Sabores de Andalucía", ru: "Sabores de Andalucía" }, cat: "gastronomie" },
    { f: "azul-rooftop-lounge.jpg", c: { ro: "Azul Rooftop Lounge", en: "Azul Rooftop Lounge", es: "Azul Rooftop Lounge", ru: "Azul Rooftop Lounge" }, cat: "gastronomie" },
    { f: "arena-beach-bar.jpg", c: { ro: "Arena Beach Bar", en: "Arena Beach Bar", es: "Arena Beach Bar", ru: "Arena Beach Bar" }, cat: "gastronomie" },
    { f: "cafe-del-sol.jpg", c: { ro: "Café del Sol", en: "Café del Sol", es: "Café del Sol", ru: "Café del Sol" }, cat: "gastronomie" }
  ];
  window.RDS_MEDIA = MEDIA;

  function renderGallery() {
    var host = document.getElementById("gallery-grid");
    if (!host) return;
    var active = host.getAttribute("data-filter") || "all";
    host.innerHTML = MEDIA.filter(function (m) { return active === "all" || m.cat === active; })
      .map(function (m, i) {
        var wide = (i % 7 === 0) ? " wide" : "";
        var cap = tr(m.c);
        return '<figure class="' + wide.trim() + '" data-lb data-gallery="galerie" data-full="' + window.RDS_asset(m.f) + '">' +
          '<img src="' + window.RDS_asset(m.f) + '" alt="' + cap + '" loading="lazy">' +
          "<figcaption>" + cap + "</figcaption></figure>";
      }).join("");
  }

  function wireGalleryFilters() {
    var bar = document.getElementById("gallery-filters");
    if (!bar) return;
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("[data-gfilter]");
      if (!b) return;
      var host = document.getElementById("gallery-grid");
      host.setAttribute("data-filter", b.getAttribute("data-gfilter"));
      bar.querySelectorAll("[data-gfilter]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      renderGallery();
    });
  }

  /* ---------------- Filtre camere ---------------- */
  function wireRoomFilters() {
    var bar = document.getElementById("room-filters");
    if (!bar) return;
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("[data-rfilter]");
      if (!b) return;
      var grid = document.querySelector("[data-room-grid]");
      grid.setAttribute("data-room-grid", b.getAttribute("data-rfilter"));
      bar.querySelectorAll("[data-rfilter]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      renderRoomGrids();
    });
  }

  window.RDS_onRender(function () {
    renderRoomGrids();
    renderCompare();
    renderGallery();
  });

  document.addEventListener("DOMContentLoaded", function () {
    wireGalleryFilters();
    wireRoomFilters();
  });
})();
