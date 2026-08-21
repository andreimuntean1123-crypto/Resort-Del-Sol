/* =============================================================
   Resort Del Sol — booking.js
   Flux de rezervare demonstrativ (fără backend, fără plăți reale).
   Pași: date & oaspeți → cameră → extras & cod → date client & plată
   (mock) → confirmare. Prețurile sunt orientative (demo).
   ============================================================= */

(function () {
  var app = document.getElementById("booking-app");
  if (!app) return;

  function L() { return window.RDS_lang ? window.RDS_lang() : "ro"; }
  function tr(o) { return o ? (o[L()] || o.ro || "") : ""; }
  function t(k) { return window.RDS_t ? window.RDS_t(k) : k; }
  function money(eur) { return window.RDS_formatPrice(eur); }

  var params = new URLSearchParams(location.search);
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); }
  var today = new Date().toISOString().slice(0, 10);

  var MEALS = [
    { id: "none", label: { ro: "Fără masă", en: "No meals", es: "Sin comidas", ru: "Без питания" }, price: 0 },
    { id: "breakfast", label: { ro: "Mic dejun", en: "Breakfast", es: "Desayuno", ru: "Завтрак" }, price: 25 },
    { id: "half", label: { ro: "Demipensiune", en: "Half board", es: "Media pensión", ru: "Полупансион" }, price: 45 },
    { id: "all", label: { ro: "All-inclusive", en: "All-inclusive", es: "Todo incluido", ru: "Всё включено" }, price: 90 }
  ];
  var EXTRAS = [
    { id: "transfer", label: { ro: "Transfer aeroport", en: "Airport transfer", es: "Traslado aeropuerto", ru: "Трансфер из аэропорта" }, price: 60, per: "stay" },
    { id: "spa", label: { ro: "Acces spa", en: "Spa access", es: "Acceso al spa", ru: "Доступ в спа" }, price: 40, per: "stay" },
    { id: "romantic", label: { ro: "Decor romantic", en: "Romantic decor", es: "Decoración romántica", ru: "Романтическое оформление" }, price: 80, per: "stay" },
    { id: "parking", label: { ro: "Parcare", en: "Parking", es: "Parking", ru: "Парковка" }, price: 15, per: "night" },
    { id: "cot", label: { ro: "Pătuț pentru copil", en: "Baby cot", es: "Cuna", ru: "Детская кроватка" }, price: 0, per: "stay" }
  ];
  var PROMOS = { "SOL10": 0.10, "VARA2026": 0.15, "CLUBDELSOL": 0.12 };

  var state = {
    step: 1,
    checkin: params.get("checkin") || addDays(today, 7),
    checkout: params.get("checkout") || addDays(today, 9),
    adults: parseInt(params.get("adults") || "2", 10),
    children: parseInt(params.get("children") || "0", 10),
    room: params.get("room") || null,
    meal: "none",
    extras: {},
    promo: "",
    promoRate: 0
  };

  function nights() {
    var a = new Date(state.checkin), b = new Date(state.checkout);
    var n = Math.round((b - a) / 86400000);
    return n > 0 ? n : 1;
  }
  function roomObj() { return state.room ? window.RDS_getRoom(state.room) : null; }

  function calc() {
    var n = nights(), r = roomObj();
    var roomTotal = r ? r.demoPrice * n : 0;
    var meal = MEALS.find(function (m) { return m.id === state.meal; }) || MEALS[0];
    var mealTotal = meal.price * n * (state.adults || 1);
    var extrasTotal = 0;
    Object.keys(state.extras).forEach(function (id) {
      if (!state.extras[id]) return;
      var e = EXTRAS.find(function (x) { return x.id === id; });
      if (e) extrasTotal += e.per === "night" ? e.price * n : e.price;
    });
    var subtotal = roomTotal + mealTotal + extrasTotal;
    var discount = Math.round(subtotal * state.promoRate);
    return { n: n, roomTotal: roomTotal, mealTotal: mealTotal, extrasTotal: extrasTotal, subtotal: subtotal, discount: discount, total: subtotal - discount, meal: meal };
  }

  /* ---------------- Randare pași ---------------- */
  var STEP_LABELS = {
    ro: ["Date & oaspeți", "Cameră", "Extras & cod", "Date & plată", "Confirmare"],
    en: ["Dates & guests", "Room", "Extras & code", "Details & payment", "Confirmation"],
    es: ["Fechas & huéspedes", "Habitación", "Extras & código", "Datos & pago", "Confirmación"],
    ru: ["Даты и гости", "Номер", "Доп. услуги и код", "Данные и оплата", "Подтверждение"]
  };
  function lab() { return STEP_LABELS[L()] || STEP_LABELS.ro; }

  function stepper() {
    var host = document.getElementById("booking-steps");
    if (!host) return;
    host.innerHTML = lab().map(function (s, i) {
      var idx = i + 1;
      var cls = idx < state.step ? "done" : "";
      var cur = idx === state.step ? ' aria-current="step"' : "";
      return '<li class="' + cls + '"' + cur + ">" + s + "</li>";
    }).join("");
  }

  function fieldDate(id, label, val) {
    return '<div class="field"><label for="' + id + '">' + label + '</label><input type="date" id="' + id + '" value="' + val + '" min="' + today + '"></div>';
  }

  function renderStep() {
    var body = document.getElementById("booking-body");
    var l = L();
    var html = "";

    if (state.step === 1) {
      html =
        "<h2>" + lab()[0] + "</h2>" +
        '<div class="grid grid-2" style="margin-top:1rem">' +
          fieldDate("bk-in", t("bw.checkin"), state.checkin) +
          fieldDate("bk-out", t("bw.checkout"), state.checkout) +
        "</div>" +
        '<div class="grid grid-2">' +
          '<div class="field"><label for="bk-ad">' + t("bw.adults") + '</label><select id="bk-ad">' + optRange(1, 6, state.adults) + "</select></div>" +
          '<div class="field"><label for="bk-ch">' + t("bw.children") + '</label><select id="bk-ch">' + optRange(0, 4, state.children) + "</select></div>" +
        "</div>";
    } else if (state.step === 2) {
      html = "<h2>" + lab()[1] + "</h2><p class=\"muted\">" + (l === "ro" ? "Alege unitatea de cazare." : l === "es" ? "Elige el alojamiento." : l === "ru" ? "Выберите номер." : "Choose your accommodation.") + '</p><div class="stack" style="margin-top:1rem">' +
        (window.RDS_ROOMS || []).map(function (r) {
          var checked = state.room === r.slug ? " checked" : "";
          return '<label class="extra"><input type="radio" name="bk-room" value="' + r.slug + '"' + checked + ">" +
            '<img src="' + window.RDS_asset(r.img) + '" alt="" style="width:96px;height:72px;object-fit:cover;border-radius:6px;flex:none">' +
            '<span style="flex:1"><strong>' + r.name + "</strong><small>" + tr(r.category) + " · " + r.persons + " " + t("common.persons") + "</small></span>" +
            '<span class="card__price"><span data-price="' + r.demoPrice + '"></span> <small>' + t("common.perNight") + "</small></span></label>";
        }).join("") + "</div>";
    } else if (state.step === 3) {
      html = "<h2>" + lab()[2] + "</h2>" +
        "<h3 style=\"margin-top:1rem\">" + (l === "ro" ? "Planuri de masă" : l === "es" ? "Planes de comidas" : l === "ru" ? "Варианты питания" : "Meal plans") + "</h3>" +
        '<div class="extras-grid" style="margin-top:.6rem">' + MEALS.map(function (m) {
          var checked = state.meal === m.id ? " checked" : "";
          var price = m.price ? ("+" + money(m.price) + " /" + t("common.night") + "/" + t("common.persons")) : (l === "ro" ? "inclus" : l === "es" ? "incluido" : l === "ru" ? "включено" : "included");
          return '<label class="extra"><input type="radio" name="bk-meal" value="' + m.id + '"' + checked + '><span><strong>' + tr(m.label) + "</strong><small>" + price + "</small></span></label>";
        }).join("") + "</div>" +
        "<h3 style=\"margin-top:1.4rem\">" + (l === "ro" ? "Servicii suplimentare" : l === "es" ? "Servicios adicionales" : l === "ru" ? "Дополнительные услуги" : "Add-ons") + "</h3>" +
        '<div class="extras-grid" style="margin-top:.6rem">' + EXTRAS.map(function (e) {
          var checked = state.extras[e.id] ? " checked" : "";
          var price = e.price ? ("+" + money(e.price) + (e.per === "night" ? (" /" + t("common.night")) : "")) : (l === "ro" ? "gratuit" : l === "es" ? "gratis" : l === "ru" ? "бесплатно" : "free");
          return '<label class="extra"><input type="checkbox" data-extra="' + e.id + '"' + checked + '><span><strong>' + tr(e.label) + "</strong><small>" + price + "</small></span></label>";
        }).join("") + "</div>" +
        '<div class="field" style="margin-top:1.4rem;max-width:320px"><label for="bk-promo">' + (l === "ro" ? "Cod promoțional" : l === "es" ? "Código promocional" : l === "ru" ? "Промокод" : "Promo code") + '</label>' +
        '<div style="display:flex;gap:.5rem"><input type="text" id="bk-promo" value="' + state.promo + '" placeholder="SOL10"><button class="btn btn--ghost btn--sm" type="button" id="bk-promo-apply">' + (l === "ro" ? "Aplică" : l === "es" ? "Aplicar" : l === "ru" ? "Применить" : "Apply") + '</button></div>' +
        '<p class="field__hint" id="bk-promo-msg"></p></div>';
    } else if (state.step === 4) {
      html = "<h2>" + lab()[3] + "</h2>" +
        '<div class="grid grid-2" style="margin-top:1rem">' +
          '<div class="field"><label for="bk-name">' + t("form.name") + '</label><input id="bk-name" type="text" required></div>' +
          '<div class="field"><label for="bk-email">' + t("form.email") + '</label><input id="bk-email" type="email" required></div>' +
        "</div>" +
        '<div class="field"><label for="bk-req">' + (l === "ro" ? "Solicitări speciale" : l === "es" ? "Peticiones especiales" : l === "ru" ? "Особые пожелания" : "Special requests") + '</label><textarea id="bk-req" placeholder="' + (l === "ro" ? "ex. etaj superior, pat suplimentar…" : l === "ru" ? "например: верхний этаж, дополнительная кровать…" : "…") + '"></textarea></div>' +
        '<div class="notice" style="margin:1.2rem 0"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/></svg><span data-i18n="note.mock">' + t("note.mock") + "</span></div>" +
        "<h3>" + (l === "ro" ? "Plată securizată (demo)" : l === "es" ? "Pago seguro (demo)" : l === "ru" ? "Безопасная оплата (демо)" : "Secure payment (demo)") + "</h3>" +
        '<div class="grid grid-2" style="margin-top:.6rem">' +
          '<div class="field" style="grid-column:1/-1"><label for="bk-card">' + (l === "ro" ? "Număr card" : l === "ru" ? "Номер карты" : "Card") + '</label><input id="bk-card" inputmode="numeric" placeholder="4242 4242 4242 4242" autocomplete="off"></div>' +
          '<div class="field"><label for="bk-exp">' + (l === "ro" ? "Expirare" : l === "es" ? "Caducidad" : l === "ru" ? "Срок действия" : "Expiry") + '</label><input id="bk-exp" placeholder="MM/AA"></div>' +
          '<div class="field"><label for="bk-cvc">CVC</label><input id="bk-cvc" placeholder="123" inputmode="numeric"></div>' +
        "</div>";
    } else if (state.step === 5) {
      var c = calc(), r = roomObj();
      html = '<div class="center" style="padding:1rem 0">' +
        '<div style="width:76px;height:76px;border-radius:50%;background:color-mix(in srgb,var(--accent) 22%,var(--surface));color:var(--accent-deep);display:grid;place-items:center;margin:0 auto 1rem"><svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg></div>' +
        "<h2>" + (l === "ro" ? "Rezervare confirmată (demo)" : l === "es" ? "Reserva confirmada (demo)" : l === "ru" ? "Бронирование подтверждено (демо)" : "Booking confirmed (demo)") + "</h2>" +
        '<p class="muted" style="max-width:46ch;margin:.4rem auto">' + (l === "ro" ? "Aceasta este o confirmare demonstrativă. Un voucher și o factură ar fi trimise pe e-mail." : l === "es" ? "Confirmación de demostración. Se enviaría un voucher y una factura por correo." : l === "ru" ? "Это демонстрационное подтверждение. Ваучер и счёт были бы отправлены на почту." : "Demo confirmation. A voucher and invoice would be emailed.") + "</p>" +
        '<div class="summary-box" style="max-width:420px;margin:1.4rem auto;text-align:left;position:static">' +
          '<h3>' + (r ? r.name : "") + "</h3>" +
          '<div class="summary-row"><span>' + t("bw.checkin") + "</span><span>" + state.checkin + "</span></div>" +
          '<div class="summary-row"><span>' + t("bw.checkout") + "</span><span>" + state.checkout + "</span></div>" +
          '<div class="summary-row"><span>' + (l === "ro" ? "Nopți" : l === "es" ? "Noches" : l === "ru" ? "Ночей" : "Nights") + "</span><span>" + c.n + "</span></div>" +
          '<div class="summary-row total"><span>Total</span><span class="amount">' + money(c.total) + "</span></div>" +
        "</div>" +
        '<div style="display:flex;gap:.6rem;justify-content:center;flex-wrap:wrap">' +
        '<a class="btn btn--ghost" href="' + window.RDS_url("index.html") + '" data-i18n="nav.home">Acasă</a>' +
        '<a class="btn btn--primary" href="' + window.RDS_url("cont.html") + '" data-i18n="nav.account">Contul meu</a></div>' +
        "</div>";
    }

    body.innerHTML = html;
    window.RDS_applyPrices(body);
    if (window.RDS_applyI18n) window.RDS_applyI18n(body);
    wireStep();
    renderNav();
    renderSummary();
    stepper();
  }

  function optRange(a, b, sel) {
    var o = "";
    for (var i = a; i <= b; i++) o += '<option value="' + i + '"' + (i === sel ? " selected" : "") + ">" + i + "</option>";
    return o;
  }

  function renderNav() {
    var nav = document.getElementById("booking-nav");
    var l = L();
    if (state.step === 5) { nav.innerHTML = ""; return; }
    var back = state.step > 1 ? '<button class="btn btn--ghost" type="button" id="bk-back" data-i18n="cta.back">Înapoi</button>' : "<span></span>";
    var nextLabel = state.step === 4 ? (l === "ro" ? "Plătește (demo)" : l === "es" ? "Pagar (demo)" : l === "ru" ? "Оплатить (демо)" : "Pay (demo)") : t("cta.next");
    var next = '<button class="btn btn--primary" type="button" id="bk-next">' + nextLabel + "</button>";
    nav.innerHTML = back + next;
    var b = document.getElementById("bk-back"); if (b) b.addEventListener("click", function () { go(state.step - 1); });
    document.getElementById("bk-next").addEventListener("click", onNext);
  }

  function onNext() {
    if (state.step === 2 && !state.room) { alert(L() === "ro" ? "Alege o cameră." : L() === "es" ? "Elige una habitación." : L() === "ru" ? "Выберите номер." : "Please choose a room."); return; }
    go(state.step + 1);
  }
  function go(s) { state.step = Math.max(1, Math.min(5, s)); renderStep(); window.scrollTo({ top: app.offsetTop - 90, behavior: "smooth" }); }

  function wireStep() {
    var byId = function (id) { return document.getElementById(id); };
    if (state.step === 1) {
      byId("bk-in").addEventListener("change", function (e) { state.checkin = e.target.value; if (state.checkout <= state.checkin) { state.checkout = addDays(state.checkin, 1); byId("bk-out").value = state.checkout; } renderSummary(); });
      byId("bk-out").addEventListener("change", function (e) { state.checkout = e.target.value; renderSummary(); });
      byId("bk-ad").addEventListener("change", function (e) { state.adults = parseInt(e.target.value, 10); renderSummary(); });
      byId("bk-ch").addEventListener("change", function (e) { state.children = parseInt(e.target.value, 10); renderSummary(); });
    } else if (state.step === 2) {
      document.querySelectorAll('input[name="bk-room"]').forEach(function (i) {
        i.addEventListener("change", function () { state.room = i.value; renderSummary(); });
      });
    } else if (state.step === 3) {
      document.querySelectorAll('input[name="bk-meal"]').forEach(function (i) { i.addEventListener("change", function () { state.meal = i.value; renderSummary(); }); });
      document.querySelectorAll("[data-extra]").forEach(function (i) { i.addEventListener("change", function () { state.extras[i.getAttribute("data-extra")] = i.checked; renderSummary(); }); });
      var apply = document.getElementById("bk-promo-apply");
      apply.addEventListener("click", function () {
        var code = (document.getElementById("bk-promo").value || "").trim().toUpperCase();
        var msg = document.getElementById("bk-promo-msg");
        state.promo = code;
        if (PROMOS[code]) { state.promoRate = PROMOS[code]; msg.textContent = "✓ -" + (PROMOS[code] * 100) + "%"; msg.style.color = "var(--accent-deep)"; }
        else { state.promoRate = 0; msg.textContent = L() === "ro" ? "Cod invalid" : L() === "es" ? "Código no válido" : L() === "ru" ? "Неверный код" : "Invalid code"; msg.style.color = "var(--c-terracotta)"; }
        renderSummary();
      });
    }
  }

  function renderSummary() {
    var host = document.getElementById("booking-summary");
    if (!host) return;
    var c = calc(), r = roomObj(), l = L();
    var rows = "";
    rows += summaryRow(t("bw.checkin"), state.checkin);
    rows += summaryRow(t("bw.checkout"), state.checkout);
    rows += summaryRow((l === "ro" ? "Nopți" : l === "es" ? "Noches" : l === "ru" ? "Ночей" : "Nights"), String(c.n));
    rows += summaryRow((l === "ro" ? "Oaspeți" : l === "es" ? "Huéspedes" : l === "ru" ? "Гости" : "Guests"), state.adults + " + " + state.children);
    if (r) rows += summaryRow(r.name + " × " + c.n, money(c.roomTotal));
    if (c.mealTotal) rows += summaryRow(tr(c.meal.label), money(c.mealTotal));
    if (c.extrasTotal) rows += summaryRow((l === "ro" ? "Extras" : l === "es" ? "Extras" : l === "ru" ? "Доп. услуги" : "Add-ons"), money(c.extrasTotal));
    if (c.discount) rows += summaryRow((l === "ro" ? "Reducere" : l === "es" ? "Descuento" : l === "ru" ? "Скидка" : "Discount") + " (" + state.promo + ")", "-" + money(c.discount));
    host.innerHTML =
      "<h3>" + (l === "ro" ? "Rezumat" : l === "es" ? "Resumen" : l === "ru" ? "Итоги" : "Summary") + "</h3>" +
      rows +
      '<div class="summary-row total"><span>Total</span><span class="amount">' + money(c.total) + "</span></div>" +
      '<p class="muted" style="font-size:.75rem;margin-top:.6rem">' + t("note.priceDemo") + "</p>";
  }
  function summaryRow(a, b) { return '<div class="summary-row"><span>' + a + "</span><span>" + b + "</span></div>"; }

  window.RDS_onRender(function () { renderStep(); });
})();
