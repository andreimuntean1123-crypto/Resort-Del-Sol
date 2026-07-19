/* =============================================================
   Resort Del Sol — currency.js
   Comutator valută EUR / USD / GBP / RON.
   Ratele sunt ORIENTATIVE (demonstrative). Formatează toate
   elementele [data-price="<sumă EUR>"] și oferă RDS_formatPrice().
   ============================================================= */

(function () {
  var KEY = "rds-currency";
  var CFG = window.RDS_CONFIG || { currencies: {}, defaultCurrency: "EUR" };

  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function current() {
    var c = stored() || CFG.defaultCurrency || "EUR";
    return CFG.currencies[c] ? c : "EUR";
  }

  window.RDS_currency = current;

  window.RDS_formatPrice = function (eurAmount, opts) {
    opts = opts || {};
    var code = current();
    var c = CFG.currencies[code] || CFG.currencies.EUR;
    var value = Math.round(eurAmount * c.rate);
    var num;
    try {
      num = new Intl.NumberFormat(c.locale, { maximumFractionDigits: 0 }).format(value);
    } catch (e) { num = String(value); }
    var out = c.pos === "before" ? (c.symbol + num) : (num + " " + c.symbol);
    return opts.code ? (out + " " + code) : out;
  };

  window.RDS_applyPrices = function (root) {
    root = root || document;
    root.querySelectorAll("[data-price]").forEach(function (el) {
      var eur = parseFloat(el.getAttribute("data-price"));
      if (!isNaN(eur)) el.textContent = window.RDS_formatPrice(eur);
    });
    root.querySelectorAll("[data-currency-select]").forEach(function (sel) { sel.value = current(); });
  };

  window.RDS_setCurrency = function (code) {
    if (!CFG.currencies[code]) return;
    try { localStorage.setItem(KEY, code); } catch (e) {}
    window.RDS_applyPrices(document);
    if (window.RDS_renderDynamic) window.RDS_renderDynamic();
  };
})();
