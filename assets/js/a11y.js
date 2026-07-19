/* =============================================================
   Resort Del Sol — a11y.js
   Panou de accesibilitate: temă luminos/întunecat, contrast
   ridicat, alb-negru, mărime text, font lizibil, oprire animații.
   Stare persistată în localStorage („rds-a11y"). Atributele se
   aplică pe <html> (vezi themes.css). Un snippet inline din <head>
   le aplică imediat pentru a evita clipirea.
   ============================================================= */

(function () {
  var KEY = "rds-a11y";
  var ATTRS = ["theme", "contrast", "grayscale", "textsize", "readable", "motion"];

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; }
  }
  function save(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
  }
  function apply(s) {
    var r = document.documentElement;
    ATTRS.forEach(function (a) {
      if (s[a]) r.setAttribute("data-" + a, s[a]);
      else r.removeAttribute("data-" + a);
    });
  }

  var state = load();
  apply(state);

  function set(attr, value) {
    if (value == null || state[attr] === value) delete state[attr];
    else state[attr] = value;
    apply(state); save(state); sync();
  }

  var panel, fab;

  function build() {
    fab = document.createElement("button");
    fab.className = "a11y-fab";
    fab.type = "button";
    fab.setAttribute("aria-haspopup", "dialog");
    fab.setAttribute("aria-expanded", "false");
    fab.setAttribute("aria-label", window.RDS_t ? window.RDS_t("a11y.open") : "Accesibilitate");
    fab.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4" r="1.6"/><path d="M4 8h16M9 8l-1 12M15 8l1 12M12 8v5"/></svg>';

    panel = document.createElement("div");
    panel.className = "a11y-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Accesibilitate");
    panel.innerHTML =
      '<h3 data-i18n="a11y.title">Accesibilitate</h3>' +
      '<p class="muted" data-i18n="a11y.subtitle">Personalizează afișarea site-ului.</p>' +
      group("a11y.theme", [
        opt("theme", "light", "a11y.light"),
        opt("theme", "dark", "a11y.dark")
      ]) +
      group("a11y.contrast", [ toggle("contrast", "high") ]) +
      group("a11y.grayscale", [ toggle("grayscale", "on") ]) +
      group("a11y.textsize", [
        opt("textsize", "", "a11y.normal"),
        opt("textsize", "lg", "a11y.large"),
        opt("textsize", "xl", "a11y.xlarge")
      ]) +
      group("a11y.readable", [ toggle("readable", "on") ]) +
      group("a11y.motion", [ toggle("motion", "off") ]) +
      '<button type="button" class="a11y-reset" data-a11y-reset data-i18n="a11y.reset">Resetează setările</button>';

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    fab.addEventListener("click", togglePanel);
    panel.addEventListener("click", function (e) {
      var b = e.target.closest("[data-set]");
      if (b) {
        var attr = b.getAttribute("data-attr");
        var val = b.getAttribute("data-val");
        set(attr, val);
        return;
      }
      if (e.target.closest("[data-a11y-reset]")) {
        state = {}; apply(state); save(state); sync();
      }
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closePanel(); });
    document.addEventListener("click", function (e) {
      if (panel.classList.contains("open") && !panel.contains(e.target) && e.target !== fab && !fab.contains(e.target)) closePanel();
    });

    if (window.RDS_applyI18n) window.RDS_applyI18n(panel);
    sync();
  }

  function group(labelKey, buttons) {
    return '<div class="a11y-group"><span data-i18n="' + labelKey + '"></span><div class="a11y-options">' + buttons.join("") + '</div></div>';
  }
  function opt(attr, val, labelKey) {
    return '<button type="button" class="a11y-opt" data-set data-attr="' + attr + '" data-val="' + val + '" data-i18n="' + labelKey + '"></button>';
  }
  function toggle(attr, val) {
    return '<button type="button" class="a11y-opt" data-set data-attr="' + attr + '" data-val="' + val + '"><span data-i18n="a11y.on">Pornit</span></button>';
  }

  function sync() {
    if (!panel) return;
    panel.querySelectorAll("[data-set]").forEach(function (b) {
      var attr = b.getAttribute("data-attr");
      var val = b.getAttribute("data-val");
      var active = (val === "") ? !state[attr] : (state[attr] === val);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function togglePanel() { panel.classList.contains("open") ? closePanel() : openPanel(); }
  function openPanel() { panel.classList.add("open"); fab.setAttribute("aria-expanded", "true"); }
  function closePanel() { panel.classList.remove("open"); fab.setAttribute("aria-expanded", "false"); }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
