/* =============================================================
   Resort Del Sol — gallery.js
   Lightbox pentru galerii și galeriile camerelor.
   Marchează elementele cu [data-lb] (imaginea completă în src sau
   data-full) și opțional [data-gallery="grup"] pentru navigare.
   ============================================================= */

(function () {
  var box, imgEl, capEl, items = [], idx = 0;

  function ensure() {
    if (box) return;
    box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Galerie foto");
    box.innerHTML =
      '<button class="lightbox__close" type="button" aria-label="Închide">✕</button>' +
      '<button class="lightbox__btn lightbox__prev" type="button" aria-label="Imaginea anterioară">‹</button>' +
      '<div><img alt=""><p class="lightbox__cap"></p></div>' +
      '<button class="lightbox__btn lightbox__next" type="button" aria-label="Imaginea următoare">›</button>';
    document.body.appendChild(box);
    imgEl = box.querySelector("img");
    capEl = box.querySelector(".lightbox__cap");
    box.querySelector(".lightbox__close").addEventListener("click", close);
    box.querySelector(".lightbox__prev").addEventListener("click", function () { step(-1); });
    box.querySelector(".lightbox__next").addEventListener("click", function () { step(1); });
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    document.addEventListener("keydown", function (e) {
      if (!box.classList.contains("open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "ArrowRight") step(1);
    });
  }

  function srcOf(el) { return el.getAttribute("data-full") || (el.querySelector("img") && el.querySelector("img").src) || el.src; }
  function capOf(el) {
    var fc = el.querySelector && el.querySelector("figcaption");
    if (fc) return fc.textContent;
    var im = el.querySelector && el.querySelector("img");
    return (im && im.alt) || el.getAttribute("data-cap") || "";
  }

  function open(el) {
    ensure();
    var group = el.getAttribute("data-gallery");
    items = group
      ? Array.prototype.slice.call(document.querySelectorAll('[data-lb][data-gallery="' + group + '"]'))
      : [el];
    idx = items.indexOf(el);
    show();
    box.classList.add("open");
    document.body.style.overflow = "hidden";
    box.querySelector(".lightbox__close").focus();
  }
  function show() {
    var el = items[idx];
    imgEl.src = srcOf(el);
    imgEl.alt = capOf(el) || "Fotografie Resort Del Sol";
    capEl.textContent = capOf(el);
    var multi = items.length > 1;
    box.querySelector(".lightbox__prev").style.display = multi ? "" : "none";
    box.querySelector(".lightbox__next").style.display = multi ? "" : "none";
  }
  function step(d) { idx = (idx + d + items.length) % items.length; show(); }
  function close() { box.classList.remove("open"); document.body.style.overflow = ""; }

  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-lb]");
    if (!el) return;
    e.preventDefault();
    open(el);
  });
})();
