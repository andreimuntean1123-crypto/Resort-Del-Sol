/* =============================================================
   Resort Del Sol — main.js
   Injectează header + footer partajate, meniul complet, nav mobil,
   selectoare limbă/valută, banner cookie, favorite, formulare mock.
   Rulează la final; aplică i18n + prețuri + randări dinamice.
   ============================================================= */

(function () {
  var BASE = (document.body && document.body.dataset.base) || "";
  window.RDS_BASE = BASE;
  var CFG = window.RDS_CONFIG || {};

  window.RDS_asset = function (name) { return BASE + (CFG.assets || "resort-del-sol-assets") + "/" + name; };
  window.RDS_url = function (path) { return BASE + path; };

  /* ---- registru pentru randări dinamice (re-rulate la schimbare limbă/valută) ---- */
  window.RDS_dynamicRenderers = window.RDS_dynamicRenderers || [];
  window.RDS_onRender = function (fn) { window.RDS_dynamicRenderers.push(fn); };
  window.RDS_renderDynamic = function () {
    (window.RDS_dynamicRenderers || []).forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } });
  };

  /* ---------------- Meniu ---------------- */
  var NAV = [
    { href: "index.html", key: "nav.home", short: "nav.home" },
    { href: "camere.html", key: "nav.rooms", short: "navs.rooms" },
    { href: "oferte.html", key: "nav.offers", short: "navs.offers" },
    { href: "restaurante.html", key: "nav.dining", short: "navs.dining" },
    { href: "piscina-plaja.html", key: "nav.pool", short: "navs.pool" },
    { href: "spa.html", key: "nav.spa", short: "navs.spa" },
    { href: "experiente.html", key: "nav.experiences", short: "nav.experiences" },
    { href: "galerie.html", key: "nav.gallery", short: "nav.gallery" },
    { href: "nunti-evenimente.html", key: "nav.weddings", short: "navs.weddings" },
    { href: "despre.html", key: "nav.about", short: "navs.about" },
    { href: "contact.html", key: "nav.contact", short: "nav.contact" }
  ];

  var LEGAL = [
    { href: "legal/confidentialitate.html", label: "Confidențialitate" },
    { href: "legal/cookies.html", label: "Cookie-uri" },
    { href: "legal/termeni.html", label: "Termeni și condiții" },
    { href: "legal/anulare.html", label: "Politica de anulare" },
    { href: "legal/copii.html", label: "Politica pentru copii" },
    { href: "legal/animale.html", label: "Politica pentru animale" },
    { href: "legal/piscina-plaja.html", label: "Reguli piscină și plajă" },
    { href: "legal/accesibilitate.html", label: "Accesibilitate" },
    { href: "legal/date-companie.html", label: "Date companie" },
    { href: "legal/reclamatii.html", label: "Reclamații" },
    { href: "legal/protectia-datelor.html", label: "Protecția datelor" }
  ];

  var SOCIAL = [
    { key: "instagram", label: "Instagram", icon: '<path d="M12 2.2c3.2 0 3.6 0 4.8.07 1.2.05 1.8.25 2.3.42.6.22 1 .48 1.4.9.42.4.68.8.9 1.4.17.5.37 1.1.42 2.3.06 1.2.07 1.6.07 4.8s0 3.6-.07 4.8c-.05 1.2-.25 1.8-.42 2.3-.22.6-.48 1-.9 1.4-.4.42-.8.68-1.4.9-.5.17-1.1.37-2.3.42-1.2.06-1.6.07-4.8.07s-3.6 0-4.8-.07c-1.2-.05-1.8-.25-2.3-.42a3.9 3.9 0 0 1-1.4-.9 3.9 3.9 0 0 1-.9-1.4c-.17-.5-.37-1.1-.42-2.3C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.8c.05-1.2.25-1.8.42-2.3.22-.6.48-1 .9-1.4.4-.42.8-.68 1.4-.9.5-.17 1.1-.37 2.3-.42C8.4 2.2 8.8 2.2 12 2.2z"/><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17" cy="7" r="1.1"/>' },
    { key: "facebook", label: "Facebook", icon: '<path d="M14 8.5V6.8c0-.8.5-1 .9-1H16V2.6h-2.3c-2.4 0-3.2 1.8-3.2 3.6v2.3H8.5V12h2v9h3.3v-9h2.3l.4-3.5H14z"/>' },
    { key: "tiktok", label: "TikTok", icon: '<path d="M16.5 2h-3v13.2a2.6 2.6 0 1 1-2.2-2.6V9.3a5.8 5.8 0 1 0 5.2 5.8V8.7a6.5 6.5 0 0 0 3.7 1.2V6.7a3.7 3.7 0 0 1-3.7-3.7z"/>' },
    { key: "youtube", label: "YouTube", icon: '<path d="M22 8.2s-.2-1.5-.8-2.1c-.8-.8-1.6-.8-2-.9C16.4 5 12 5 12 5s-4.4 0-7.2.2c-.4 0-1.2.1-2 .9C2.2 6.7 2 8.2 2 8.2S1.8 9.9 1.8 11.6v1.6c0 1.7.2 3.4.2 3.4s.2 1.5.8 2.1c.8.8 1.8.8 2.3.9 1.7.2 7 .2 7 .2s4.4 0 7.2-.2c.4 0 1.2-.1 2-.9.6-.6.8-2.1.8-2.1s.2-1.7.2-3.4v-1.6c0-1.7-.2-3.4-.2-3.4zM10 15V9l5 3-5 3z"/>' },
    { key: "pinterest", label: "Pinterest", icon: '<path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 0-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.9 0 1.3.6 1.3 1.4 0 .9-.6 2.2-.9 3.4-.2 1 .5 1.8 1.5 1.8 1.8 0 3-2.3 3-5 0-2.1-1.4-3.6-3.9-3.6a4.5 4.5 0 0 0-4.7 4.5c0 .9.3 1.5.7 2 .2.2.2.3.1.5l-.2.8c-.1.3-.3.4-.6.2-1.1-.5-1.7-1.9-1.7-3.6C6.7 6.6 8.9 4 12.4 4c2.9 0 5.2 2.1 5.2 4.9 0 3-1.9 5.4-4.5 5.4-.9 0-1.7-.5-2-1l-.5 2c-.2.8-.7 1.7-1 2.3A10 10 0 1 0 12 2z"/>' },
    { key: "linkedin", label: "LinkedIn", icon: '<path d="M6.5 8H3.7v12h2.8V8zM5.1 3.5A1.6 1.6 0 1 0 5 6.7a1.6 1.6 0 0 0 .1-3.2zM20.3 20h-2.8v-5.9c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V20H8.4V8h2.7v1.6h.1c.4-.7 1.3-1.5 2.8-1.5 3 0 3.5 2 3.5 4.5V20z"/>' },
    { key: "tripadvisor", label: "Tripadvisor", icon: '<path d="M12 8.5c-2.2-1-4.8-1.5-7.5-1.5L2 9.2c.9.7 1.4 1.8 1.4 3A3.8 3.8 0 0 0 10 14.9c.6.7 1.4 1.6 2 2.4.6-.8 1.4-1.7 2-2.4a3.8 3.8 0 0 0 6.6-2.7c0-1.2.5-2.3 1.4-3l-2.5-2.2c-2.7 0-5.3.5-7.5 1.5zM7.2 15a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8zm9.6 0a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8zM7.2 11.6a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm9.6 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/>' }
  ];

  /* ---------------- Iconițe ---------------- */
  var ICON = {
    brand: '<svg class="brand__mark" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="rdsG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c3a05b"/><stop offset="1" stop-color="#a5813d"/></linearGradient></defs><circle cx="24" cy="24" r="22" fill="none" stroke="url(#rdsG)" stroke-width="2"/><path d="M12 30c3-1 5-4 6-8 1 5 3 8 6 8s5-3 6-8c1 4 3 7 6 8" fill="none" stroke="url(#rdsG)" stroke-width="2" stroke-linecap="round"/><circle cx="24" cy="14" r="3.4" fill="url(#rdsG)"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.7-10-9.3C.4 8.3 2 5 5.2 5c2 0 3.3 1.2 4 2.3C9.8 6.2 11.1 5 13.1 5 16.3 5 18 8.3 16.4 11.7 13.9 16.3 12 21 12 21z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18"/></svg>'
  };

  /* ---------------- Header ---------------- */
  function buildHeader() {
    var langOpts = Object.keys(CFG.languages || {}).map(function (code) {
      var l = CFG.languages[code];
      return '<option value="' + code + '">' + l.flag + " " + l.label + (l.complete ? "" : " •") + "</option>";
    }).join("");
    var curOpts = Object.keys(CFG.currencies || {}).map(function (code) {
      return '<option value="' + code + '">' + code + "</option>";
    }).join("");

    var navItems = NAV.map(function (n) {
      return '<li><a href="' + BASE + n.href + '" data-nav="' + n.href + '" data-i18n="' + n.short + '"></a></li>';
    }).join("");

    var header =
      '<a class="skip-link" href="#main">Sari la conținut principal</a>' +
      '<header class="site-header"><div class="header-inner">' +
        '<a class="brand" href="' + BASE + 'index.html" aria-label="Resort Del Sol — Acasă">' + ICON.brand +
          '<span class="brand__text"><span class="brand__name">Resort Del Sol</span>' +
          '<span class="brand__tag">Málaga · España</span></span></a>' +
        '<nav class="primary-nav" aria-label="Meniu principal"><ul>' + navItems + '</ul></nav>' +
        '<div class="header-actions">' +
          '<label class="chip-select hide-sm">' + ICON.globe +
            '<span class="visually-hidden">Limbă</span><select data-lang-select aria-label="Limbă">' + langOpts + '</select></label>' +
          '<label class="chip-select hide-sm"><span class="visually-hidden">Valută</span>' +
            '<select data-currency-select aria-label="Valută">' + curOpts + '</select></label>' +
          '<a class="icon-btn" href="' + BASE + 'cont.html" aria-label="Contul meu" data-i18n-attr="aria-label:nav.account">' + ICON.user + '</a>' +
          '<a class="btn btn--primary btn--sm hide-sm" href="' + BASE + 'rezervare.html" data-i18n="nav.book">Rezervă acum</a>' +
          '<button class="icon-btn nav-toggle" type="button" aria-label="Meniu" data-i18n-attr="aria-label:nav.menu" aria-expanded="false">' + ICON.menu + '</button>' +
        '</div>' +
      '</div></header>';

    // Mobile drawer
    var mobItems = NAV.map(function (n) {
      return '<li><a href="' + BASE + n.href + '" data-nav="' + n.href + '" data-i18n="' + n.key + '"></a></li>';
    }).join("");
    var drawer =
      '<div class="scrim" data-scrim></div>' +
      '<div class="mobile-nav" id="mobileNav" role="dialog" aria-label="Meniu" aria-modal="true">' +
        '<div class="mobile-nav__head"><span class="brand__name">Resort Del Sol</span>' +
          '<button class="icon-btn" type="button" data-close-nav aria-label="Închide meniul">' + ICON.close + '</button></div>' +
        '<ul>' + mobItems + '<li><a href="' + BASE + 'cont.html" data-i18n="nav.account"></a></li></ul>' +
        '<div class="chip-select" style="margin-top:1rem;justify-content:space-between">' + ICON.globe +
          '<select data-lang-select aria-label="Limbă">' + langOpts + '</select></div>' +
        '<div class="chip-select" style="margin-top:.5rem;justify-content:space-between"><span>€ $ £</span>' +
          '<select data-currency-select aria-label="Valută">' + curOpts + '</select></div>' +
        '<a class="btn btn--primary btn--block" href="' + BASE + 'rezervare.html" data-i18n="nav.book">Rezervă acum</a>' +
      '</div>';

    var wrap = document.createElement("div");
    wrap.innerHTML = header + drawer;
    document.body.insertBefore(wrap, document.body.firstChild);
  }

  /* ---------------- Footer ---------------- */
  function buildFooter() {
    var col = function (titleKey, links) {
      return '<div class="footer-col"><h4 data-i18n="' + titleKey + '"></h4><ul>' +
        links.map(function (l) {
          var i18n = l.key ? (' data-i18n="' + l.key + '"') : "";
          return '<li><a href="' + BASE + l.href + '"' + i18n + '>' + (l.label || "") + "</a></li>";
        }).join("") + "</ul></div>";
    };

    var legalLinks = LEGAL.map(function (l) { return '<li><a href="' + BASE + l.href + '">' + l.label + "</a></li>"; }).join("");
    var social = SOCIAL.map(function (s) {
      var href = (CFG.social && CFG.social[s.key]) || "#";
      return '<a href="' + href + '" aria-label="' + s.label + '" title="' + s.label + '" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + s.icon + "</svg></a>";
    }).join("");

    var footer =
      '<footer class="site-footer"><div class="wrap"><div class="footer-grid">' +
        '<div class="footer-brand">' +
          '<div class="brand"><span class="brand__name">Resort Del Sol</span></div>' +
          '<p data-i18n="footer.concept"></p>' +
          '<div class="newsletter"><strong data-i18n="footer.newsletter"></strong>' +
            '<form data-mock-form="newsletter"><input type="email" required aria-label="E-mail" data-i18n-attr="placeholder:footer.email" placeholder="Adresa ta de e-mail">' +
            '<button class="btn btn--primary btn--sm" type="submit" data-i18n="footer.subscribe"></button></form>' +
            '<p class="muted" data-mock-msg style="font-size:.82rem;margin-top:.4rem"></p></div>' +
          '<div class="social-row" aria-label="Rețele sociale">' + social + '</div>' +
        '</div>' +
        col("footer.explore", [
          { href: "camere.html", key: "nav.rooms" },
          { href: "oferte.html", key: "nav.offers" },
          { href: "restaurante.html", key: "nav.dining" },
          { href: "piscina-plaja.html", key: "nav.pool" },
          { href: "spa.html", key: "nav.spa" },
          { href: "experiente.html", key: "nav.experiences" }
        ]) +
        col("footer.stay", [
          { href: "galerie.html", key: "nav.gallery" },
          { href: "nunti-evenimente.html", key: "nav.weddings" },
          { href: "despre.html", key: "nav.about" },
          { href: "contact.html", key: "nav.contact" },
          { href: "rezervare.html", key: "nav.book" },
          { href: "cont.html", key: "nav.account" }
        ]) +
        '<div class="footer-col"><h4 data-i18n="footer.legal"></h4><ul>' + legalLinks + "</ul></div>" +
      '</div>' +
      '<div class="footer-bottom"><span>© <span data-year></span> Resort Del Sol. <span data-i18n="footer.rights"></span></span>' +
        '<nav aria-label="Legal"><a href="' + BASE + 'legal/termeni.html">Termeni</a>' +
        '<a href="' + BASE + 'legal/confidentialitate.html">Confidențialitate</a>' +
        '<a href="' + BASE + 'legal/cookies.html">Cookie-uri</a></nav>' +
      '</div></div>' +
      '<div class="footer-note">Málaga, Spania · Concept fictiv — imaginile și datele sunt orientative.</div>' +
      '</footer>';

    var wrap = document.createElement("div");
    wrap.innerHTML = footer;
    document.body.appendChild(wrap.firstChild);
  }

  /* ---------------- Cookie banner ---------------- */
  function buildCookie() {
    var choice;
    try { choice = localStorage.getItem("rds-cookie"); } catch (e) {}
    if (choice) return;
    var el = document.createElement("div");
    el.className = "cookie-banner show";
    el.setAttribute("role", "region");
    el.setAttribute("aria-label", "Cookie-uri");
    el.innerHTML =
      '<p data-i18n="cookie.text"></p><div class="actions">' +
      '<button class="btn btn--primary btn--sm" data-cookie="all" data-i18n="cookie.accept"></button>' +
      '<button class="btn btn--ghost btn--sm" data-cookie="necessary" data-i18n="cookie.reject"></button>' +
      '<a class="btn btn--ghost btn--sm" href="' + BASE + 'legal/cookies.html" data-i18n="cookie.settings"></a></div>';
    document.body.appendChild(el);
    el.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cookie]");
      if (!b) return;
      try { localStorage.setItem("rds-cookie", b.getAttribute("data-cookie")); } catch (err) {}
      el.remove();
    });
    if (window.RDS_applyI18n) window.RDS_applyI18n(el);
  }

  /* ---------------- Favorite ---------------- */
  function favSet() { try { return JSON.parse(localStorage.getItem("rds-fav") || "[]"); } catch (e) { return []; } }
  window.RDS_isFav = function (slug) { return favSet().indexOf(slug) !== -1; };
  window.RDS_toggleFav = function (slug) {
    var s = favSet(); var i = s.indexOf(slug);
    if (i === -1) s.push(slug); else s.splice(i, 1);
    try { localStorage.setItem("rds-fav", JSON.stringify(s)); } catch (e) {}
    return s.indexOf(slug) !== -1;
  };

  /* ---------------- Interacțiuni ---------------- */
  function wire() {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    var drawer = document.getElementById("mobileNav");
    var scrim = document.querySelector("[data-scrim]");

    function openNav() { drawer.classList.add("open"); scrim.classList.add("open"); toggle.setAttribute("aria-expanded", "true"); document.body.style.overflow = "hidden"; }
    function closeNav() { drawer.classList.remove("open"); scrim.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; }
    if (toggle) toggle.addEventListener("click", openNav);
    if (scrim) scrim.addEventListener("click", closeNav);
    document.querySelectorAll("[data-close-nav]").forEach(function (b) { b.addEventListener("click", closeNav); });
    if (drawer) drawer.addEventListener("click", function (e) { if (e.target.closest("a")) closeNav(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && drawer && drawer.classList.contains("open")) closeNav(); });

    // Scroll shadow
    var onScroll = function () { if (header) header.classList.toggle("is-scrolled", window.scrollY > 10); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

    // Active nav
    var path = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === path) a.setAttribute("aria-current", "page");
    });

    // Selectoare limbă & valută
    document.querySelectorAll("[data-lang-select]").forEach(function (sel) {
      sel.addEventListener("change", function () { window.RDS_setLang(sel.value); });
    });
    document.querySelectorAll("[data-currency-select]").forEach(function (sel) {
      sel.addEventListener("change", function () { window.RDS_setCurrency(sel.value); });
    });

    // Favorite (delegare)
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-fav]");
      if (!b) return;
      e.preventDefault();
      var now = window.RDS_toggleFav(b.getAttribute("data-fav"));
      b.setAttribute("aria-pressed", now ? "true" : "false");
    });
    document.querySelectorAll("[data-fav]").forEach(function (b) {
      b.setAttribute("aria-pressed", window.RDS_isFav(b.getAttribute("data-fav")) ? "true" : "false");
    });

    // Formulare mock
    document.addEventListener("submit", function (e) {
      var form = e.target.closest("[data-mock-form]");
      if (!form) return;
      e.preventDefault();
      var msg = form.parentNode.querySelector("[data-mock-msg]") || form.querySelector("[data-mock-msg]");
      var type = form.getAttribute("data-mock-form");
      var text = type === "newsletter"
        ? "✓ Te-ai abonat (demonstrativ). Îți mulțumim!"
        : "✓ Mesaj trimis (demonstrativ). Îți răspundem în cel mai scurt timp.";
      if (msg) { msg.textContent = text; msg.style.color = "var(--accent-deep)"; }
      form.reset();
    });

    // An curent
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  /* ---------------- Completare date din config (date „de confirmat") ---------------- */
  function getPath(obj, path) { return path.split(".").reduce(function (o, k) { return o && o[k]; }, obj); }
  function fillConfig() {
    document.querySelectorAll("[data-config]").forEach(function (el) {
      var v = getPath(CFG, el.getAttribute("data-config"));
      if (v == null || v === "") el.innerHTML = window.RDS_TBD || "—";
      else el.textContent = v;
    });
    // Linkuri (tel/mailto) — dacă valoarea lipsește, dezactivează
    document.querySelectorAll("[data-config-href]").forEach(function (el) {
      var spec = el.getAttribute("data-config-href").split("|"); // scheme|path
      var v = getPath(CFG, spec[1]);
      if (v) { el.setAttribute("href", (spec[0] || "") + v); }
      else { el.removeAttribute("href"); el.setAttribute("aria-disabled", "true"); }
    });
  }

  /* ---------------- Init ---------------- */
  function init() {
    buildHeader();
    buildFooter();
    buildCookie();
    wire();
    fillConfig();
    if (window.RDS_applyI18n) window.RDS_applyI18n(document);
    if (window.RDS_applyPrices) window.RDS_applyPrices(document);
    window.RDS_renderDynamic();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
