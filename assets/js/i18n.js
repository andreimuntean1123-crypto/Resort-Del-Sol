/* =============================================================
   Resort Del Sol — i18n.js
   Dicționare RO / EN / ES pentru interfață și conținut principal.
   DE / FR / IT: comutator activ, cad pe RO cu marcaj „traducere în curs".
   Aplicare prin atribute:
     data-i18n="cheie"          -> textContent
     data-i18n-html="cheie"     -> innerHTML
     data-i18n-attr="attr:cheie;attr2:cheie2" -> atribute (placeholder, aria-label...)
   ============================================================= */

window.RDS_I18N = {
  ro: {
    "tbd": "— de confirmat —",
    "demo.badge": "Demonstrativ",
    /* Nav */
    "nav.home": "Acasă", "nav.rooms": "Camere și apartamente", "nav.offers": "Oferte speciale",
    "nav.dining": "Restaurant și bar", "nav.pool": "Piscină și plajă", "nav.spa": "Spa și wellness",
    "nav.experiences": "Experiențe", "nav.gallery": "Galerie", "nav.weddings": "Nunți și evenimente",
    "nav.about": "Despre noi", "nav.contact": "Contact", "nav.book": "Rezervă acum", "nav.account": "Contul meu",
    "nav.menu": "Meniu",
    "navs.rooms": "Camere", "navs.offers": "Oferte", "navs.dining": "Restaurante", "navs.pool": "Piscină", "navs.spa": "Spa", "navs.about": "Despre", "navs.weddings": "Nunți",
    /* CTA / comune */
    "cta.book": "Rezervă", "cta.bookNow": "Rezervă acum", "cta.viewRoom": "Vezi camera",
    "cta.details": "Detalii", "cta.discover": "Descoperă", "cta.viewAll": "Vezi toate",
    "cta.reserve": "Rezervă", "cta.compare": "Compară", "cta.availability": "Verifică disponibilitatea",
    "cta.explore": "Explorează", "cta.back": "Înapoi", "cta.next": "Continuă", "cta.contact": "Contactează-ne",
    "common.from": "de la", "common.night": "noapte", "common.perNight": "/ noapte",
    "common.guests": "oaspeți", "common.readMore": "Află mai mult", "common.persons": "persoane",
    "common.new": "Nou",
    /* Booking widget */
    "bw.title": "Verifică disponibilitatea", "bw.checkin": "Sosire", "bw.checkout": "Plecare",
    "bw.guests": "Oaspeți", "bw.rooms": "Camere", "bw.search": "Caută", "bw.adults": "Adulți", "bw.children": "Copii",
    /* Footer */
    "footer.explore": "Explorează", "footer.stay": "Sejur", "footer.legal": "Informații legale",
    "footer.help": "Asistență", "footer.follow": "Urmărește-ne", "footer.contact": "Contact",
    "footer.newsletter": "Buletin informativ",
    "footer.newsletterText": "Oferte și povești de pe Costa del Sol, direct în inbox.",
    "footer.subscribe": "Abonează-te", "footer.email": "Adresa ta de e-mail",
    "footer.rights": "Toate drepturile rezervate.",
    "footer.concept": "Proprietate concept fictiv. Datele juridice, adresa, tarifele și politicile se confirmă înainte de publicare.",
    /* Accesibilitate */
    "a11y.open": "Opțiuni de accesibilitate", "a11y.title": "Accesibilitate",
    "a11y.subtitle": "Personalizează afișarea site-ului.",
    "a11y.theme": "Temă", "a11y.light": "Luminos", "a11y.dark": "Întunecat",
    "a11y.contrast": "Contrast ridicat", "a11y.grayscale": "Alb-negru",
    "a11y.textsize": "Mărime text", "a11y.normal": "Normal", "a11y.large": "Mare", "a11y.xlarge": "Foarte mare",
    "a11y.readable": "Font lizibil", "a11y.motion": "Oprește animațiile",
    "a11y.on": "Pornit", "a11y.off": "Oprit", "a11y.reset": "Resetează setările",
    /* Cookie */
    "cookie.text": "Folosim cookie-uri pentru funcționare, analiză și personalizare. Poți alege ce accepți.",
    "cookie.accept": "Accept toate", "cookie.reject": "Doar necesare", "cookie.settings": "Setări",
    /* Formulare */
    "form.name": "Nume", "form.email": "E-mail", "form.phone": "Telefon", "form.message": "Mesaj",
    "form.send": "Trimite", "form.subject": "Subiect", "form.required": "Câmp obligatoriu",
    /* Note generale */
    "note.mock": "Aceasta este o demonstrație. Nu se efectuează plăți reale și nu se trimit date către un server.",
    "note.langPending": "Traducere în curs — se afișează versiunea în limba română.",
    "note.priceDemo": "Prețurile afișate sunt orientative (demonstrative). Tarifele reale se confirmă înainte de publicare."
  },

  en: {
    "tbd": "— to be confirmed —",
    "demo.badge": "Demo",
    "nav.home": "Home", "nav.rooms": "Rooms & suites", "nav.offers": "Special offers",
    "nav.dining": "Restaurants & bars", "nav.pool": "Pool & beach", "nav.spa": "Spa & wellness",
    "nav.experiences": "Experiences", "nav.gallery": "Gallery", "nav.weddings": "Weddings & events",
    "nav.about": "About us", "nav.contact": "Contact", "nav.book": "Book now", "nav.account": "My account",
    "nav.menu": "Menu",
    "navs.rooms": "Rooms", "navs.offers": "Offers", "navs.dining": "Dining", "navs.pool": "Pool", "navs.spa": "Spa", "navs.about": "About", "navs.weddings": "Weddings",
    "cta.book": "Book", "cta.bookNow": "Book now", "cta.viewRoom": "View room",
    "cta.details": "Details", "cta.discover": "Discover", "cta.viewAll": "View all",
    "cta.reserve": "Reserve", "cta.compare": "Compare", "cta.availability": "Check availability",
    "cta.explore": "Explore", "cta.back": "Back", "cta.next": "Continue", "cta.contact": "Contact us",
    "common.from": "from", "common.night": "night", "common.perNight": "/ night",
    "common.guests": "guests", "common.readMore": "Read more", "common.persons": "guests",
    "common.new": "New",
    "bw.title": "Check availability", "bw.checkin": "Check-in", "bw.checkout": "Check-out",
    "bw.guests": "Guests", "bw.rooms": "Rooms", "bw.search": "Search", "bw.adults": "Adults", "bw.children": "Children",
    "footer.explore": "Explore", "footer.stay": "Your stay", "footer.legal": "Legal",
    "footer.help": "Support", "footer.follow": "Follow us", "footer.contact": "Contact",
    "footer.newsletter": "Newsletter",
    "footer.newsletterText": "Offers and stories from the Costa del Sol, straight to your inbox.",
    "footer.subscribe": "Subscribe", "footer.email": "Your email address",
    "footer.rights": "All rights reserved.",
    "footer.concept": "Fictional concept property. Legal data, address, rates and policies to be confirmed before publishing.",
    "a11y.open": "Accessibility options", "a11y.title": "Accessibility",
    "a11y.subtitle": "Customise how the site looks.",
    "a11y.theme": "Theme", "a11y.light": "Light", "a11y.dark": "Dark",
    "a11y.contrast": "High contrast", "a11y.grayscale": "Grayscale",
    "a11y.textsize": "Text size", "a11y.normal": "Normal", "a11y.large": "Large", "a11y.xlarge": "Extra large",
    "a11y.readable": "Readable font", "a11y.motion": "Stop animations",
    "a11y.on": "On", "a11y.off": "Off", "a11y.reset": "Reset settings",
    "cookie.text": "We use cookies for functionality, analytics and personalisation. Choose what you accept.",
    "cookie.accept": "Accept all", "cookie.reject": "Necessary only", "cookie.settings": "Settings",
    "form.name": "Name", "form.email": "Email", "form.phone": "Phone", "form.message": "Message",
    "form.send": "Send", "form.subject": "Subject", "form.required": "Required field",
    "note.mock": "This is a demo. No real payments are made and no data is sent to a server.",
    "note.langPending": "Translation in progress — showing the Romanian version.",
    "note.priceDemo": "Prices shown are indicative (demo). Real rates to be confirmed before publishing."
  },

  es: {
    "tbd": "— por confirmar —",
    "demo.badge": "Demo",
    "nav.home": "Inicio", "nav.rooms": "Habitaciones y suites", "nav.offers": "Ofertas especiales",
    "nav.dining": "Restaurantes y bares", "nav.pool": "Piscina y playa", "nav.spa": "Spa y bienestar",
    "nav.experiences": "Experiencias", "nav.gallery": "Galería", "nav.weddings": "Bodas y eventos",
    "nav.about": "Sobre nosotros", "nav.contact": "Contacto", "nav.book": "Reservar", "nav.account": "Mi cuenta",
    "nav.menu": "Menú",
    "navs.rooms": "Habitaciones", "navs.offers": "Ofertas", "navs.dining": "Restaurantes", "navs.pool": "Piscina", "navs.spa": "Spa", "navs.about": "Sobre", "navs.weddings": "Bodas",
    "cta.book": "Reservar", "cta.bookNow": "Reservar ahora", "cta.viewRoom": "Ver habitación",
    "cta.details": "Detalles", "cta.discover": "Descubrir", "cta.viewAll": "Ver todo",
    "cta.reserve": "Reservar", "cta.compare": "Comparar", "cta.availability": "Ver disponibilidad",
    "cta.explore": "Explorar", "cta.back": "Atrás", "cta.next": "Continuar", "cta.contact": "Contáctanos",
    "common.from": "desde", "common.night": "noche", "common.perNight": "/ noche",
    "common.guests": "huéspedes", "common.readMore": "Leer más", "common.persons": "personas",
    "common.new": "Nuevo",
    "bw.title": "Ver disponibilidad", "bw.checkin": "Entrada", "bw.checkout": "Salida",
    "bw.guests": "Huéspedes", "bw.rooms": "Habitaciones", "bw.search": "Buscar", "bw.adults": "Adultos", "bw.children": "Niños",
    "footer.explore": "Explorar", "footer.stay": "Tu estancia", "footer.legal": "Información legal",
    "footer.help": "Asistencia", "footer.follow": "Síguenos", "footer.contact": "Contacto",
    "footer.newsletter": "Boletín",
    "footer.newsletterText": "Ofertas e historias de la Costa del Sol, directo a tu bandeja.",
    "footer.subscribe": "Suscribirse", "footer.email": "Tu correo electrónico",
    "footer.rights": "Todos los derechos reservados.",
    "footer.concept": "Propiedad de concepto ficticio. Datos legales, dirección, tarifas y políticas por confirmar antes de publicar.",
    "a11y.open": "Opciones de accesibilidad", "a11y.title": "Accesibilidad",
    "a11y.subtitle": "Personaliza la apariencia del sitio.",
    "a11y.theme": "Tema", "a11y.light": "Claro", "a11y.dark": "Oscuro",
    "a11y.contrast": "Alto contraste", "a11y.grayscale": "Blanco y negro",
    "a11y.textsize": "Tamaño de texto", "a11y.normal": "Normal", "a11y.large": "Grande", "a11y.xlarge": "Muy grande",
    "a11y.readable": "Fuente legible", "a11y.motion": "Detener animaciones",
    "a11y.on": "Activado", "a11y.off": "Desactivado", "a11y.reset": "Restablecer ajustes",
    "cookie.text": "Usamos cookies para funcionamiento, análisis y personalización. Elige qué aceptas.",
    "cookie.accept": "Aceptar todo", "cookie.reject": "Solo necesarias", "cookie.settings": "Ajustes",
    "form.name": "Nombre", "form.email": "Correo", "form.phone": "Teléfono", "form.message": "Mensaje",
    "form.send": "Enviar", "form.subject": "Asunto", "form.required": "Campo obligatorio",
    "note.mock": "Esto es una demostración. No se realizan pagos reales ni se envían datos a un servidor.",
    "note.langPending": "Traducción en curso — se muestra la versión en rumano.",
    "note.priceDemo": "Los precios mostrados son orientativos (demo). Tarifas reales por confirmar antes de publicar."
  },

  ru: {
    "tbd": "— требует подтверждения —",
    "demo.badge": "Демо",
    "nav.home": "Главная", "nav.rooms": "Номера и апартаменты", "nav.offers": "Специальные предложения",
    "nav.dining": "Рестораны и бары", "nav.pool": "Бассейн и пляж", "nav.spa": "Спа и велнес",
    "nav.experiences": "Впечатления", "nav.gallery": "Галерея", "nav.weddings": "Свадьбы и мероприятия",
    "nav.about": "О нас", "nav.contact": "Контакты", "nav.book": "Забронировать", "nav.account": "Мой аккаунт",
    "nav.menu": "Меню",
    "navs.rooms": "Номера", "navs.offers": "Предложения", "navs.dining": "Рестораны", "navs.pool": "Бассейн", "navs.spa": "Спа", "navs.about": "О нас", "navs.weddings": "Свадьбы",
    "cta.book": "Забронировать", "cta.bookNow": "Забронировать сейчас", "cta.viewRoom": "Смотреть номер",
    "cta.details": "Подробнее", "cta.discover": "Узнать больше", "cta.viewAll": "Смотреть все",
    "cta.reserve": "Забронировать", "cta.compare": "Сравнить", "cta.availability": "Проверить наличие",
    "cta.explore": "Исследовать", "cta.back": "Назад", "cta.next": "Продолжить", "cta.contact": "Связаться с нами",
    "common.from": "от", "common.night": "ночь", "common.perNight": "/ ночь",
    "common.guests": "гостей", "common.readMore": "Узнать больше", "common.persons": "человек",
    "common.new": "Новинка",
    "bw.title": "Проверить наличие", "bw.checkin": "Заезд", "bw.checkout": "Выезд",
    "bw.guests": "Гости", "bw.rooms": "Номера", "bw.search": "Поиск", "bw.adults": "Взрослые", "bw.children": "Дети",
    "footer.explore": "Навигация", "footer.stay": "Ваш отдых", "footer.legal": "Правовая информация",
    "footer.help": "Поддержка", "footer.follow": "Подписывайтесь", "footer.contact": "Контакты",
    "footer.newsletter": "Рассылка",
    "footer.newsletterText": "Предложения и истории с Коста-дель-Соль — прямо в вашей почте.",
    "footer.subscribe": "Подписаться", "footer.email": "Ваш email",
    "footer.rights": "Все права защищены.",
    "footer.concept": "Вымышленный концептуальный объект. Юридические данные, адрес, тарифы и политики будут подтверждены перед публикацией.",
    "a11y.open": "Настройки доступности", "a11y.title": "Доступность",
    "a11y.subtitle": "Настройте отображение сайта.",
    "a11y.theme": "Тема", "a11y.light": "Светлая", "a11y.dark": "Тёмная",
    "a11y.contrast": "Высокий контраст", "a11y.grayscale": "Чёрно-белый",
    "a11y.textsize": "Размер текста", "a11y.normal": "Обычный", "a11y.large": "Крупный", "a11y.xlarge": "Очень крупный",
    "a11y.readable": "Читаемый шрифт", "a11y.motion": "Отключить анимации",
    "a11y.on": "Включено", "a11y.off": "Выключено", "a11y.reset": "Сбросить настройки",
    "cookie.text": "Мы используем файлы cookie для работы сайта, аналитики и персонализации. Вы можете выбрать, что принять.",
    "cookie.accept": "Принять все", "cookie.reject": "Только необходимые", "cookie.settings": "Настройки",
    "form.name": "Имя", "form.email": "Email", "form.phone": "Телефон", "form.message": "Сообщение",
    "form.send": "Отправить", "form.subject": "Тема", "form.required": "Обязательное поле",
    "note.mock": "Это демонстрация. Реальные платежи не производятся, данные на сервер не отправляются.",
    "note.langPending": "Перевод в процессе — отображается версия на румынском языке.",
    "note.priceDemo": "Указанные цены ориентировочны (демо). Реальные тарифы будут подтверждены перед публикацией."
  }
};

(function () {
  var COMPLETE = ["ro", "en", "es", "ru"];
  var KEY = "rds-lang";

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function current() {
    var l = stored() || (window.RDS_CONFIG && window.RDS_CONFIG.defaultLanguage) || "ro";
    return l;
  }
  function dictFor(lang) {
    return window.RDS_I18N[lang] || window.RDS_I18N.ro;
  }

  window.RDS_lang = current;
  window.RDS_t = function (key) {
    var d = dictFor(current());
    return (d && d[key] != null) ? d[key] : (window.RDS_I18N.ro[key] != null ? window.RDS_I18N.ro[key] : key);
  };

  window.RDS_applyI18n = function (root) {
    root = root || document;
    var lang = current();
    var d = dictFor(lang);
    var ro = window.RDS_I18N.ro;

    root.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      var v = (d[k] != null) ? d[k] : ro[k];
      if (v != null) el.textContent = v;
    });
    root.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-html");
      var v = (d[k] != null) ? d[k] : ro[k];
      if (v != null) el.innerHTML = v;
    });
    root.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var bits = pair.split(":");
        if (bits.length === 2) {
          var attr = bits[0].trim(), k = bits[1].trim();
          var v = (d[k] != null) ? d[k] : ro[k];
          if (v != null) el.setAttribute(attr, v);
        }
      });
    });

    if (root === document) {
      document.documentElement.lang = lang;
      // Notificare pentru limbi incomplete
      var isComplete = COMPLETE.indexOf(lang) !== -1;
      toggleLangNote(!isComplete);
      // Sincronizează selectoarele de limbă
      document.querySelectorAll("[data-lang-select]").forEach(function (sel) { sel.value = lang; });
      // Re-randează componente dinamice
      if (window.RDS_renderDynamic) window.RDS_renderDynamic();
    }
  };

  window.RDS_setLang = function (lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    window.RDS_applyI18n(document);
  };

  function toggleLangNote(show) {
    var id = "rds-lang-note";
    var existing = document.getElementById(id);
    if (!show) { if (existing) existing.remove(); return; }
    if (existing) { existing.textContent = window.RDS_t("note.langPending"); return; }
    var bar = document.createElement("div");
    bar.id = id;
    bar.setAttribute("role", "status");
    bar.style.cssText = "background:var(--c-gold);color:#23180a;text-align:center;padding:.5rem 1rem;font-size:.85rem;font-weight:600;";
    bar.textContent = window.RDS_t("note.langPending");
    var header = document.querySelector(".site-header");
    if (header && header.parentNode) header.parentNode.insertBefore(bar, header.nextSibling);
    else document.body.insertBefore(bar, document.body.firstChild);
  }
})();
