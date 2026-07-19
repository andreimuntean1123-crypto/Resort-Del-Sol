/* =============================================================
   Resort Del Sol — account.js
   Cont client demonstrativ (fără backend). Autentificare/înregistrare
   simulate; stare în localStorage („rds-account"). Panouri: rezervări,
   profil, facturi, check-in online, solicitări, fidelitate, favorite,
   newsletter, ștergere cont.
   ============================================================= */

(function () {
  var app = document.getElementById("account-app");
  if (!app) return;

  function L() { return window.RDS_lang ? window.RDS_lang() : "ro"; }
  function tr(o) { return o ? (o[L()] || o.ro || "") : ""; }
  function t(k) { return window.RDS_t ? window.RDS_t(k) : k; }

  function acc() { try { return JSON.parse(localStorage.getItem("rds-account") || "null"); } catch (e) { return null; } }
  function setAcc(a) { try { a ? localStorage.setItem("rds-account", JSON.stringify(a)) : localStorage.removeItem("rds-account"); } catch (e) {} }
  function favs() { try { return JSON.parse(localStorage.getItem("rds-fav") || "[]"); } catch (e) { return []; } }

  var TABS = [
    { id: "bookings", label: { ro: "Rezervări", en: "Bookings", es: "Reservas" } },
    { id: "profile", label: { ro: "Profil & preferințe", en: "Profile & preferences", es: "Perfil y preferencias" } },
    { id: "invoices", label: { ro: "Facturi", en: "Invoices", es: "Facturas" } },
    { id: "checkin", label: { ro: "Check-in online", en: "Online check-in", es: "Check-in online" } },
    { id: "requests", label: { ro: "Solicitări speciale", en: "Special requests", es: "Peticiones" } },
    { id: "loyalty", label: { ro: "Club del Sol", en: "Club del Sol", es: "Club del Sol" } },
    { id: "favorites", label: { ro: "Favorite", en: "Favourites", es: "Favoritos" } },
    { id: "newsletter", label: { ro: "Newsletter", en: "Newsletter", es: "Boletín" } },
    { id: "danger", label: { ro: "Ștergere cont", en: "Delete account", es: "Eliminar cuenta" } }
  ];
  var activeTab = "bookings";

  function render() {
    if (!acc()) renderAuth();
    else renderDash();
  }

  /* ---------------- Autentificare ---------------- */
  function renderAuth() {
    var l = L();
    app.innerHTML =
      '<div class="wrap-narrow" style="max-width:460px;margin-inline:auto">' +
        '<div class="auth-tabs" role="tablist">' +
          '<button role="tab" aria-selected="true" data-auth="login">' + (l === "ro" ? "Autentificare" : l === "es" ? "Entrar" : "Sign in") + "</button>" +
          '<button role="tab" aria-selected="false" data-auth="register">' + (l === "ro" ? "Înregistrare" : l === "es" ? "Registro" : "Register") + "</button>" +
        "</div>" +
        '<div class="sso-row">' +
          '<button class="sso-btn" type="button" data-sso="Google">' + gIcon() + " Google</button>" +
          '<button class="sso-btn" type="button" data-sso="Apple">' + aIcon() + " Apple</button>" +
        "</div>" +
        '<div class="divider">' + (l === "ro" ? "sau cu e-mail" : l === "es" ? "o con correo" : "or with email") + "</div>" +
        '<form class="stack" id="auth-form">' +
          '<div class="field" id="name-field" hidden><label for="a-name">' + t("form.name") + '</label><input id="a-name" type="text"></div>' +
          '<div class="field"><label for="a-email">' + t("form.email") + '</label><input id="a-email" type="email" required></div>' +
          '<div class="field"><label for="a-pass">' + (l === "ro" ? "Parolă" : l === "es" ? "Contraseña" : "Password") + '</label><input id="a-pass" type="password" required></div>' +
          '<button class="btn btn--primary btn--block" type="submit" id="auth-submit">' + (l === "ro" ? "Autentificare" : l === "es" ? "Entrar" : "Sign in") + "</button>" +
          '<a href="#" class="muted" style="font-size:.85rem;text-align:center" id="a-forgot">' + (l === "ro" ? "Ai uitat parola?" : l === "es" ? "¿Olvidaste la contraseña?" : "Forgot password?") + "</a>" +
        "</form>" +
        '<p class="muted" style="font-size:.8rem;text-align:center;margin-top:1rem" data-i18n="note.mock">' + t("note.mock") + "</p>" +
      "</div>";

    var mode = "login";
    app.querySelectorAll("[data-auth]").forEach(function (b) {
      b.addEventListener("click", function () {
        mode = b.getAttribute("data-auth");
        app.querySelectorAll("[data-auth]").forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
        var isReg = mode === "register";
        document.getElementById("name-field").hidden = !isReg;
        var lbl = isReg ? (L() === "ro" ? "Creează cont" : L() === "es" ? "Crear cuenta" : "Create account") : (L() === "ro" ? "Autentificare" : L() === "es" ? "Entrar" : "Sign in");
        document.getElementById("auth-submit").textContent = lbl;
      });
    });
    app.querySelectorAll("[data-sso]").forEach(function (b) {
      b.addEventListener("click", function () { login({ name: b.getAttribute("data-sso") + " User", email: "membru@resortdelsol.example", via: b.getAttribute("data-sso") }); });
    });
    document.getElementById("auth-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var email = document.getElementById("a-email").value;
      var name = (document.getElementById("a-name").value || email.split("@")[0]);
      login({ name: name, email: email, via: "email" });
    });
    document.getElementById("a-forgot").addEventListener("click", function (e) { e.preventDefault(); alert(L() === "ro" ? "Demo: un e-mail de recuperare ar fi trimis." : L() === "es" ? "Demo: se enviaría un correo de recuperación." : "Demo: a recovery email would be sent."); });
  }

  function login(user) { user.points = 1240; user.tier = "Silver"; setAcc(user); activeTab = "bookings"; render(); }

  /* ---------------- Dashboard ---------------- */
  function renderDash() {
    var u = acc(), l = L();
    var nav = TABS.map(function (tb) {
      return '<button data-tab="' + tb.id + '"' + (tb.id === activeTab ? ' aria-current="true"' : "") + ">" + tr(tb.label) + "</button>";
    }).join("");
    app.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;margin-bottom:1.6rem">' +
        "<div><span class=\"eyebrow\">" + (l === "ro" ? "Bine ai venit" : l === "es" ? "Bienvenido" : "Welcome") + "</span><h2 style=\"margin-top:.2rem\">" + u.name + "</h2><p class=\"muted\">" + u.email + "</p></div>" +
        '<button class="btn btn--ghost btn--sm" id="logout">' + (l === "ro" ? "Deconectare" : l === "es" ? "Salir" : "Sign out") + "</button>" +
      "</div>" +
      '<div class="dash-grid"><nav class="dash-nav" aria-label="Cont">' + nav + '</nav><div id="dash-content"></div></div>';

    app.querySelectorAll("[data-tab]").forEach(function (b) {
      b.addEventListener("click", function () { activeTab = b.getAttribute("data-tab"); renderDash(); });
    });
    document.getElementById("logout").addEventListener("click", function () { setAcc(null); render(); });
    renderPanel();
  }

  function panelCard(inner) { return '<div class="booking-row" style="flex-direction:column;align-items:stretch;gap:.8rem">' + inner + "</div>"; }

  function renderPanel() {
    var host = document.getElementById("dash-content");
    var l = L(), u = acc();
    var h = "";
    if (activeTab === "bookings") {
      var r = window.RDS_getRoom("horizonte-azul");
      h = "<h3>" + tr({ ro: "Rezervările tale", en: "Your bookings", es: "Tus reservas" }) + "</h3>" +
        '<div class="stack" style="margin-top:1rem">' +
          '<div class="booking-row"><img src="' + window.RDS_asset(r.img) + '" alt="">' +
            '<div style="flex:1"><strong>' + r.name + '</strong><br><small class="muted">' + tr({ ro: "Cod RDS-2048 · 2 nopți · confirmată (demo)", en: "Ref RDS-2048 · 2 nights · confirmed (demo)", es: "Ref RDS-2048 · 2 noches · confirmada (demo)" }) + "</small></div>" +
            '<div style="display:flex;gap:.4rem;flex-wrap:wrap"><button class="btn btn--ghost btn--sm" onclick="alert(\'Demo\')">' + tr({ ro: "Modifică", en: "Modify", es: "Modificar" }) + '</button><button class="btn btn--ghost btn--sm" onclick="alert(\'Demo\')">' + tr({ ro: "Anulează", en: "Cancel", es: "Cancelar" }) + "</button></div></div>" +
          '<a class="btn btn--primary" href="' + window.RDS_url("rezervare.html") + '" style="align-self:flex-start" data-i18n="nav.book">Rezervă acum</a>' +
        "</div>";
    } else if (activeTab === "profile") {
      h = "<h3>" + tr({ ro: "Profil & preferințe", en: "Profile & preferences", es: "Perfil y preferencias" }) + "</h3>" +
        '<form class="stack" data-mock-form="profile" style="margin-top:1rem;max-width:520px">' +
          '<div class="grid grid-2"><div class="field"><label>' + t("form.name") + '</label><input type="text" value="' + u.name + '"></div>' +
          '<div class="field"><label>' + t("form.email") + '</label><input type="email" value="' + u.email + '"></div></div>' +
          '<div class="field"><label>' + t("form.phone") + '</label><input type="tel"></div>' +
          '<fieldset style="border:1px solid var(--border);border-radius:8px;padding:1rem"><legend style="padding:0 .4rem">' + tr({ ro: "Preferințe", en: "Preferences", es: "Preferencias" }) + "</legend>" +
            check(tr({ ro: "Etaj superior", en: "High floor", es: "Planta alta" })) + check(tr({ ro: "Pat suplimentar", en: "Extra bed", es: "Cama extra" })) + check(tr({ ro: "Cameră silențioasă", en: "Quiet room", es: "Habitación tranquila" })) + "</fieldset>" +
          '<button class="btn btn--primary" type="submit" style="align-self:flex-start">' + tr({ ro: "Salvează", en: "Save", es: "Guardar" }) + '</button><p class="muted" data-mock-msg style="font-size:.85rem"></p></form>';
    } else if (activeTab === "invoices") {
      h = "<h3>" + tr({ ro: "Facturi", en: "Invoices", es: "Facturas" }) + "</h3><div class=\"table-scroll\" style=\"margin-top:1rem\"><table class=\"compare-table\"><thead><tr><th>#</th><th>" + tr({ ro: "Dată", en: "Date", es: "Fecha" }) + "</th><th>Total</th><th></th></tr></thead><tbody>" +
        '<tr><td>RDS-2048</td><td>2026-06-14</td><td><span data-price="520"></span></td><td><button class="btn btn--ghost btn--sm" onclick="alert(\'Demo PDF\')">PDF</button></td></tr>' +
        '<tr><td>RDS-1907</td><td>2025-09-02</td><td><span data-price="360"></span></td><td><button class="btn btn--ghost btn--sm" onclick="alert(\'Demo PDF\')">PDF</button></td></tr>' +
        "</tbody></table></div>";
    } else if (activeTab === "checkin") {
      h = "<h3>" + tr({ ro: "Check-in online", en: "Online check-in", es: "Check-in online" }) + "</h3>" +
        '<form class="stack" data-mock-form="checkin" style="margin-top:1rem;max-width:520px">' +
          '<div class="field"><label>' + tr({ ro: "Ora estimată de sosire", en: "Estimated arrival time", es: "Hora estimada de llegada" }) + '</label><input type="time"></div>' +
          '<div class="field"><label>' + tr({ ro: "Document de identitate", en: "ID document", es: "Documento de identidad" }) + '</label><input type="file"></div>' +
          '<button class="btn btn--primary" type="submit" style="align-self:flex-start">' + tr({ ro: "Trimite", en: "Submit", es: "Enviar" }) + '</button><p class="muted" data-mock-msg style="font-size:.85rem"></p></form>';
    } else if (activeTab === "requests") {
      h = "<h3>" + tr({ ro: "Solicitări speciale", en: "Special requests", es: "Peticiones especiales" }) + "</h3>" +
        '<form class="stack" data-mock-form="requests" style="margin-top:1rem;max-width:520px"><div class="field"><textarea placeholder="' + tr({ ro: "ex. transfer, decor aniversar, alergii…", en: "e.g. transfer, birthday setup, allergies…", es: "p. ej. traslado, decoración, alergias…" }) + '"></textarea></div><button class="btn btn--primary" type="submit" style="align-self:flex-start">' + tr({ ro: "Trimite", en: "Send", es: "Enviar" }) + '</button><p class="muted" data-mock-msg style="font-size:.85rem"></p></form>';
    } else if (activeTab === "loyalty") {
      h = "<h3>Club del Sol</h3>" +
        '<div class="notice" style="margin-top:1rem;background:color-mix(in srgb,var(--accent) 14%,var(--surface))"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l2.5 6.5H21l-5.2 4 2 6.5L12 16l-5.8 4 2-6.5L3 9.5h6.5z"/></svg>' +
          "<span><strong>" + u.tier + "</strong> · " + u.points + " " + tr({ ro: "puncte", en: "points", es: "puntos" }) + "<br><small class=\"muted\">" + tr({ ro: "Mai ai 760 puncte până la nivelul Gold.", en: "760 points to Gold tier.", es: "760 puntos para el nivel Gold." }) + "</small></span></div>" +
        '<ul class="check-list" style="margin-top:1.2rem"><li>' + tr({ ro: "Tarife exclusive pentru membri", en: "Member-only rates", es: "Tarifas exclusivas" }) + "</li><li>" + tr({ ro: "Check-out târziu, la cerere", en: "Late check-out on request", es: "Salida tardía a petición" }) + "</li><li>" + tr({ ro: "Atenții la sosire", en: "Welcome amenities", es: "Detalles de bienvenida" }) + "</li></ul>";
    } else if (activeTab === "favorites") {
      var f = favs();
      if (!f.length) h = "<h3>" + tr({ ro: "Favorite", en: "Favourites", es: "Favoritos" }) + '</h3><p class="muted" style="margin-top:1rem">' + tr({ ro: "Nu ai adăugat încă unități la favorite. Explorează camerele și apasă pe inimă.", en: "No favourites yet. Browse rooms and tap the heart.", es: "Aún no tienes favoritos. Explora las habitaciones y pulsa el corazón." }) + ' <a href="' + window.RDS_url("camere.html") + '">' + t("nav.rooms") + "</a></p>";
      else h = "<h3>" + tr({ ro: "Favorite", en: "Favourites", es: "Favoritos" }) + '</h3><div class="grid grid-3" style="margin-top:1rem">' + f.map(function (slug) {
        var r = window.RDS_getRoom(slug); if (!r) return "";
        return '<article class="card"><div class="card__media"><img src="' + window.RDS_asset(r.img) + '" alt="' + r.name + '"></div><div class="card__body"><h3 class="card__title"><a href="' + window.RDS_url("camere/" + r.slug + ".html") + '">' + r.name + "</a></h3><p class=\"card__desc\">" + tr(r.short) + "</p></div></article>";
      }).join("") + "</div>";
    } else if (activeTab === "newsletter") {
      h = "<h3>Newsletter</h3><form class=\"stack\" data-mock-form=\"newsletter\" style=\"margin-top:1rem;max-width:520px\"><label class=\"extra\"><input type=\"checkbox\" checked><span><strong>" + tr({ ro: "Oferte și noutăți", en: "Offers & news", es: "Ofertas y novedades" }) + "</strong><small>" + tr({ ro: "Primești lunar cele mai bune oferte.", en: "Monthly best offers.", es: "Las mejores ofertas cada mes." }) + "</small></span></label><button class=\"btn btn--primary\" type=\"submit\" style=\"align-self:flex-start\">" + tr({ ro: "Salvează", en: "Save", es: "Guardar" }) + "</button><p class=\"muted\" data-mock-msg style=\"font-size:.85rem\"></p></form>";
    } else if (activeTab === "danger") {
      h = "<h3>" + tr({ ro: "Ștergere cont", en: "Delete account", es: "Eliminar cuenta" }) + "</h3>" +
        '<div class="notice" style="margin-top:1rem;background:color-mix(in srgb,var(--c-terracotta) 12%,var(--surface));border-color:color-mix(in srgb,var(--c-terracotta) 40%,var(--border))"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg><span>' + tr({ ro: "Această acțiune (demo) șterge datele contului salvate local în browser.", en: "This action (demo) removes account data saved locally in your browser.", es: "Esta acción (demo) elimina los datos guardados localmente en tu navegador." }) + "</span></div>" +
        '<button class="btn btn--sm" style="margin-top:1rem;background:var(--c-terracotta);color:#fff" id="del-acc">' + tr({ ro: "Șterge contul", en: "Delete account", es: "Eliminar cuenta" }) + "</button>";
    }
    host.innerHTML = h;
    window.RDS_applyPrices(host);
    window.RDS_applyI18n(host);
    var del = document.getElementById("del-acc");
    if (del) del.addEventListener("click", function () {
      if (confirm(L() === "ro" ? "Sigur ștergi contul (demo)?" : L() === "es" ? "¿Eliminar la cuenta (demo)?" : "Delete account (demo)?")) { setAcc(null); render(); }
    });
  }

  function check(label) { return '<label class="extra" style="border:none;padding:.3rem 0"><input type="checkbox"><span>' + label + "</span></label>"; }
  function gIcon() { return '<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.6a4.8 4.8 0 0 1-2 3.2v2.6h3.3c1.9-1.8 3.1-4.4 3.1-7.6z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.3-2.6c-.9.6-2 .9-3.3.9-2.6 0-4.7-1.7-5.5-4H3.1v2.6A10 10 0 0 0 12 22z"/><path fill="#FBBC05" d="M6.5 13.9a6 6 0 0 1 0-3.8V7.5H3.1a10 10 0 0 0 0 9z"/><path fill="#EA4335" d="M12 6.1c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.5l3.4 2.6c.8-2.3 2.9-4 5.5-4z"/></svg>'; }
  function aIcon() { return '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16.4 12.7c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.8-3.5.8-.7 0-1.9-.8-3-.8-1.6 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-1.1 2.8-2.2c.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.5-1-2.5-3.8zM14.2 5.9c.6-.8 1.1-1.9 1-3-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2-.5 2.7-1.3z"/></svg>'; }

  window.RDS_onRender(render);
})();
