(function () {
  "use strict";
  var LANGS = ["en", "sq", "de", "sv", "no"];
  var LOCALES = { en: "en-GB", sq: "sq-AL", de: "de-DE", sv: "sv-SE", no: "nb-NO" };
  var HERO = "images/long-fireplace-tv-unit-1.jpg";
  var state = { lang: "en", cat: "all", q: "", sort: "featured" };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function t(key, vars) {
    var s = (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace("{" + k + "}", vars[k]); });
    return s;
  }
  function money(n) {
    return new Intl.NumberFormat(LOCALES[state.lang], { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
  }
  function catName(id) { return t("cat." + id); }
  function pname(p) { return ptext(p, "name"); }
  function ptext(p, f) { return p[f] ? (p[f][state.lang] || p[f].en) : ""; }
  function priceHtml(p) {
    return typeof p.price === "number"
      ? '<small>' + esc(t("price.from")) + '</small> ' + money(p.price)
      : esc(t("price.request"));
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function store(key, val) {
    try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; }
  }

  /* ---------- language ---------- */
  function detectLang() {
    var saved = store("druri-lang");
    if (saved && LANGS.indexOf(saved) > -1) return saved;
    var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    if (nav === "nb" || nav === "nn") nav = "no";
    return LANGS.indexOf(nav) > -1 ? nav : "en";
  }
  function setLang(lang) {
    state.lang = lang;
    store("druri-lang", lang);
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-placeholder]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-i18n-placeholder")); });
    $$("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    $$("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false"); });
    renderRooms(); renderChips(); renderGrid();
    if (openId) fillModal(openId);
  }

  /* ---------- rooms ---------- */
  function renderRooms() {
    $("#rooms-grid").innerHTML = CATEGORIES.map(function (c) {
      var n = PRODUCTS.filter(function (p) { return p.category === c.id; }).length;
      return '<button type="button" class="room" data-room="' + c.id + '">' +
        '<span class="room-img"><img src="' + c.photo + '" alt="" loading="lazy" width="800" height="600"></span>' +
        '<span class="room-text"><span class="room-name">' + esc(catName(c.id)) + '</span>' +
        '<span class="room-count">' + n + ' ' + esc(t("cats.items")) + '</span></span></button>';
    }).join("");
  }

  /* ---------- filters ---------- */
  function renderChips() {
    var ids = ["all"].concat(CATEGORIES.map(function (c) { return c.id; }));
    $("#chips").innerHTML = ids.map(function (id) {
      var on = state.cat === id;
      return '<button type="button" role="tab" class="chip" data-cat="' + id + '" aria-selected="' + on + '">' + esc(catName(id)) + '</button>';
    }).join("");
  }

  function visible() {
    var q = state.q.trim().toLowerCase();
    var list = PRODUCTS.filter(function (p) {
      if (state.cat !== "all" && p.category !== state.cat) return false;
      if (!q) return true;
      var hay = LANGS.map(function (l) { return p.name[l] || ""; }).concat([p.code, catName(p.category), ptext(p, "desc")]).join(" ").toLowerCase();
      return hay.indexOf(q) > -1;
    });
    if (state.sort === "name") list.sort(function (a, b) { return pname(a).localeCompare(pname(b), LOCALES[state.lang]); });
    return list;
  }

  function renderGrid() {
    var list = visible();
    $("#count").textContent = t("catalog.count", { n: list.length });
    $("#empty").hidden = list.length > 0;
    $("#grid").innerHTML = list.map(function (p) {
      return '<a class="card" href="#' + p.id + '" data-id="' + p.id + '">' +
        '<span class="card-img"><img src="' + p.photos[0] + '" alt="' + esc(pname(p)) + '" loading="lazy" width="800" height="600">' +
        (p.design ? '<span class="badge badge-design">' + esc(t("badge.design")) + '</span>' : p.isNew ? '<span class="badge">' + esc(t("badge.new")) + '</span>' : '') +
        (p.photos.length > 1 ? '<span class="count-pill mono">' + p.photos.length + '</span>' : '') + '</span>' +
        '<span class="card-body">' +
          '<span class="card-top"><span class="card-name">' + esc(pname(p)) + '</span>' +
          '</span>' +
          '<span class="card-meta">' + esc(catName(p.category)) + ' · <span class="mono">' + p.code + '</span> · ' + priceHtml(p) + '</span>' +
        '</span></a>';
    }).join("");
  }

  /* ---------- detail ---------- */
  var openId = null, lastFocus = null, shot = 0;
  function showPhoto(p, i) {
    shot = (i + p.photos.length) % p.photos.length;
    $("#m-img").src = p.photos[shot];
    $("#m-img").alt = pname(p) + " – " + t("detail.photo", { i: shot + 1, n: p.photos.length });
    $("#m-count").textContent = p.photos.length > 1 ? (shot + 1) + " / " + p.photos.length : "";
    $$(".thumb", $("#m-thumbs")).forEach(function (b, j) { b.setAttribute("aria-current", j === shot ? "true" : "false"); });
  }
  function fillModal(id) {
    var p = PRODUCTS.filter(function (x) { return x.id === id; })[0];
    if (!p) return false;
    var many = p.photos.length > 1;
    $("#m-thumbs").hidden = !many;
    $$(".nav-btn").forEach(function (b) { b.hidden = !many; });
    $("#m-thumbs").innerHTML = many ? p.photos.map(function (src, j) {
      return '<button type="button" class="thumb" data-shot="' + j + '" aria-label="' + esc(t("detail.photo", { i: j + 1, n: p.photos.length })) + '"><img src="' + src + '" alt="" loading="lazy"></button>';
    }).join("") : "";
    if (id !== openId) shot = 0;
    showPhoto(p, shot);
    $("#m-design").hidden = !p.design;
    $("#m-cat").textContent = catName(p.category);
    $("#m-name").textContent = pname(p);
    $("#m-price").innerHTML = priceHtml(p);
    $("#m-desc").textContent = ptext(p, "desc");
    $("#m-code").textContent = p.code;
    $("#copy").textContent = t("detail.copy");
    return true;
  }
  function openModal(id) {
    shot = 0; openId = null;
    if (!fillModal(id)) return;
    openId = id;
    lastFocus = document.activeElement;
    $("#modal").hidden = false;
    document.body.classList.add("locked");
    $(".close", $("#modal")).focus();
  }
  function closeModal() {
    if (!openId) return;
    openId = null;
    $("#modal").hidden = true;
    document.body.classList.remove("locked");
    if (location.hash && location.hash !== "#catalog") {
      try { history.replaceState(null, "", "#catalog"); } catch (e) {}
    }
    if (lastFocus) lastFocus.focus();
  }
  function routeHash() {
    var id = location.hash.slice(1);
    if (PRODUCTS.some(function (p) { return p.id === id; })) openModal(id);
    else if (openId) closeModal();
  }

  /* ---------- events ---------- */
  document.addEventListener("click", function (e) {
    var b;
    if ((b = e.target.closest("[data-lang]"))) return setLang(b.getAttribute("data-lang"));
    if ((b = e.target.closest("[data-cat]"))) { state.cat = b.getAttribute("data-cat"); renderChips(); renderGrid(); return; }
    if ((b = e.target.closest("[data-room]"))) {
      state.cat = b.getAttribute("data-room"); renderChips(); renderGrid();
      $("#catalog").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      return;
    }
    if ((b = e.target.closest(".card"))) { e.preventDefault(); location.hash = b.getAttribute("data-id"); return; }
    if (e.target.closest("[data-close]")) return closeModal();
    if (openId && (b = e.target.closest("[data-shot]"))) return showPhoto(current(), +b.getAttribute("data-shot"));
    if (openId && (b = e.target.closest("[data-step]"))) return showPhoto(current(), shot + +b.getAttribute("data-step"));
  });
  function current() { return PRODUCTS.filter(function (x) { return x.id === openId; })[0]; }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
    if (openId && current().photos.length > 1 && (e.key === "ArrowRight" || e.key === "ArrowLeft")) showPhoto(current(), shot + (e.key === "ArrowRight" ? 1 : -1));
  });
  window.addEventListener("hashchange", routeHash);
  $("#q").addEventListener("input", function (e) { state.q = e.target.value; renderGrid(); });
  $("#sort").addEventListener("change", function (e) { state.sort = e.target.value; renderGrid(); });
  $("#reset").addEventListener("click", function () { state.cat = "all"; state.q = ""; $("#q").value = ""; renderChips(); renderGrid(); });
  $("#copy").addEventListener("click", function () {
    var code = $("#m-code").textContent, btn = this;
    var done = function () { btn.textContent = t("detail.copied"); setTimeout(function () { btn.textContent = t("detail.copy"); }, 1600); };
    var fallback = function () { var r = document.createRange(); r.selectNodeContents($("#m-code")); var s = getSelection(); s.removeAllRanges(); s.addRange(r); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, fallback);
    else fallback();
  });

  $("#hero-img").src = HERO;
  $("#statRooms").textContent = CATEGORIES.length;
  $("#year").textContent = new Date().getFullYear();
  $("#statPieces").textContent = PRODUCTS.length;
  setLang(detectLang());
  routeHash();
})();
