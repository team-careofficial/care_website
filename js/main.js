(function () {
  "use strict";
  var D = window.CARE, M = window.CARE_MAPS;
  var doc = document, root = doc.documentElement;
  root.classList.add("js");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var NS = "http://www.w3.org/2000/svg";

  /* ---------- icons ---------- */
  var ICON = {
    research: '<svg viewBox="0 0 48 48"><circle cx="21" cy="21" r="12"/><path d="M30 30l11 11M15 21h12M21 15v12"/></svg>',
    innovate: '<svg viewBox="0 0 48 48"><path d="M24 6a12 12 0 0 0-7 21.7V33h14v-5.3A12 12 0 0 0 24 6z"/><path d="M19 38h10M21 43h6"/></svg>',
    develop: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="6"/><path d="M24 6v5M24 37v5M6 24h5M37 24h5M11.3 11.3l3.5 3.5M33.2 33.2l3.5 3.5M11.3 36.7l3.5-3.5M33.2 14.8l3.5-3.5"/></svg>',
    empower: '<svg viewBox="0 0 48 48"><circle cx="24" cy="10" r="4"/><path d="M24 15v12h10l4 11M24 21h9"/><path d="M18 24a11 11 0 1 0 14 14"/></svg>',
    trophy: '<svg viewBox="0 0 64 64"><path d="M20 8h24v14a12 12 0 0 1-24 0z"/><path d="M20 13H9c0 9 5 14 12 14M44 13h11c0 9-5 14-12 14M32 34v12M22 56h20l-3-10H25z"/></svg>'
  };
  var SOCIAL = {
    Facebook: '<path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.6V14h2.7v8z"/>',
    Instagram: '<path d="M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM12 3.6c2.7 0 3 0 4.1.1 2.7.1 4 1.4 4.1 4.1.1 1.1.1 1.4.1 4.2s0 3-.1 4.1c-.1 2.7-1.4 4-4.1 4.1-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-2.7-.1-4-1.4-4.1-4.1C3.7 15 3.6 14.7 3.6 12s0-3 .1-4.1C3.8 5.1 5.1 3.8 7.9 3.7 9 3.6 9.3 3.6 12 3.6zM12 2c-2.7 0-3.1 0-4.2.1C4.2 2.2 2.2 4.2 2.1 7.8 2 8.9 2 9.3 2 12s0 3.1.1 4.2c.2 3.6 2.2 5.6 5.7 5.7 1.1.1 1.5.1 4.2.1s3.1 0 4.2-.1c3.6-.2 5.6-2.2 5.7-5.7.1-1.1.1-1.5.1-4.2s0-3.1-.1-4.2c-.2-3.6-2.2-5.6-5.7-5.7C15.1 2 14.7 2 12 2z"/>',
    YouTube: '<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.3 5 12 5 12 5s-6.3 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.7 19 12 19 12 19s6.3 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z"/>',
    LinkedIn: '<path d="M6.9 8.6H3.5V20h3.4zM5.2 3.2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM20.5 13.6c0-3.1-.7-5.3-4.3-5.3-1.7 0-2.9.9-3.3 1.8h-.1V8.6H9.6V20H13v-5.6c0-1.5.3-2.9 2.1-2.9s1.8 1.7 1.8 3V20h3.5z"/>',
    X: '<path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.9zm-1.1 16.2h1.7L7.4 4.7H5.6z"/>',
    GitHub: '<path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/>'
  };

  /* ---------- render content ---------- */
  function render() {
    $("#pillars").innerHTML = D.pillars.map(function (p, i) {
      return '<article class="pillar" data-reveal="pop" style="--d:' + (i * 0.1) + 's"><span class="n">0' + (i + 1) + '</span>' + ICON[p.icon] +
        '<h3>' + esc(p.title) + '</h3><p>' + esc(p.text) + '</p></article>';
    }).join("");

    $("#stats").innerHTML = D.stats.map(function (s) {
      return '<div class="stat" data-reveal="rise"><b data-count="' + s.value + '" data-suffix="' + esc(s.suffix) + '">0' + esc(s.suffix) + '</b><span>' + esc(s.label) + '</span></div>';
    }).join("");

    $("#versions").innerHTML = D.versions.map(function (v, i) {
      var flag = i === D.versions.length - 1;
      return '<article class="version' + (flag ? " flagship" : "") + '" data-reveal="pop" style="--d:' + (i * 0.15) + 's">' +
        '<span class="big" aria-hidden="true">' + esc(v.tag) + '</span>' +
        '<div class="meta"><span>' + esc(v.year) + '</span><span class="status ' + (v.status === "Completed" ? "done" : "now") + '">' + esc(v.status) + '</span></div>' +
        '<h3>Wheelchair ' + esc(v.tag) + '</h3><p class="tagline">' + esc(v.name) + '</p><p>' + esc(v.text) + '</p>' +
        '<ul>' + v.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + '</ul></article>';
    }).join("");

    $("#projectList").innerHTML = D.projects.map(function (p, i) {
      return '<article class="project" data-reveal="rise" style="--d:' + (i * 0.1) + 's"><p class="k">' + esc(p.kind) + ' · ' + esc(p.status) + '</p><h4>' + esc(p.title) + '</h4><p>' + esc(p.text) + '</p></article>';
    }).join("");

    var tags = D.features.map(function (f) { return "<span>" + esc(f) + "</span>"; }).join("");
    $("#marquee").innerHTML = tags + tags.replace(/<span>/g, '<span aria-hidden="true">');

    $("#awardList").innerHTML = D.awards.map(function (a, i) {
      return '<article class="award' + (a.featured ? " featured" : "") + '" data-scope="' + esc(a.scope) + '" data-reveal="pop" style="--d:' + ((i % 3) * 0.08) + 's">' +
        (a.featured ? ICON.trophy.replace("<svg", '<svg class="trophy"') : "") +
        '<div class="top"><span class="scope">' + esc(a.scope) + '</span><span>' + esc(a.date) + '</span></div>' +
        '<p class="res">' + esc(a.result) + '</p><h3>' + esc(a.title) + '</h3><p class="place">' + esc(a.place) + '</p><p>' + esc(a.text) + '</p></article>';
    }).join("");
    var cards = doc.querySelectorAll(".award"), cells = 0;
    cards.forEach(function (c) { cells += c.classList.contains("featured") ? 4 : 1; });
    if (cells % 3 === 1) cards[cards.length - 1].classList.add("wide");

    var tl = $("#timeline");
    tl.insertAdjacentHTML("beforeend", D.roadmap.map(function (r) {
      var label = { done: "Completed", now: "In progress", vision: "Vision" }[r.state];
      return '<div class="tl-item ' + r.state + '" data-reveal="rise"><div class="tl-card"><p class="tl-when">' + esc(r.when) + '<i>' + label + '</i></p><h3>' + esc(r.title) + '</h3><p>' + esc(r.text) + '</p></div></div>';
    }).join(""));

    $("#newsList").innerHTML = D.news.map(function (n, i) {
      return '<article class="clip" data-reveal="rise" style="--d:' + (i * 0.1) + 's"><p class="d"><span>' + esc(n.date) + '</span><b>' + esc(n.tag) + '</b></p><h3>' + esc(n.title) + '</h3></article>';
    }).join("");

    $("#teamList").innerHTML = D.team.map(function (m, i) {
      var ws = m.name.split(/\s+/).filter(function (w) { return w.length > 2; });
      var ini = (ws[0][0] + (ws.length > 1 ? ws[ws.length - 1][0] : "")).toUpperCase();
      var photo = m.photo ? '<img src="' + esc(m.photo) + '" alt="' + esc(m.name) + '" loading="lazy">' : '<span class="initials" aria-hidden="true">' + esc(ini) + '</span>';
      return '<article class="member" data-reveal="rise" style="--d:' + (i * 0.12) + 's"><div class="photo">' + photo + '<img class="mk" src="assets/mark.png" alt=""></div><h3>' + esc(m.name) + '</h3><p>' + esc(m.role) + '</p></article>';
    }).join("");

    var social = D.socials.map(function (s) {
      return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener" aria-label="' + esc(s.name) + '"><svg viewBox="0 0 24 24">' + (SOCIAL[s.name] || "") + '</svg></a>';
    }).join("");
    $("#cSocials").innerHTML = social; $("#fSocials").innerHTML = social;
    var e = $("#cEmail"); e.textContent = D.email; e.href = "mailto:" + D.email;
    $("#cLoc").textContent = D.location; $("#cHandle").textContent = D.handle;
    $("#year").textContent = new Date().getFullYear();
  }

  /* ---------- maps ---------- */
  function el(tag, attrs, parent) {
    var n = doc.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function drawBD() {
    var s = $("#bdMap"), b = M.bd;
    s.setAttribute("viewBox", "0 0 " + b.w + " " + b.h);
    var p = el("path", { d: b.d, class: "bd-shape" }, s);
    var g = el("g", { class: "map-pin", transform: "translate(" + b.dhaka[0] + " " + b.dhaka[1] + ")" }, s);
    el("circle", { r: 9, class: "pulse" }, g);
    el("circle", { r: 7 }, g);
    var len = p.getTotalLength ? Math.ceil(p.getTotalLength()) : 3000;
    p.style.setProperty("--len", len);
    var tag = $(".map-tag");
    tag.style.left = (b.dhaka[0] / b.w * 100 + 6) + "%";
    tag.style.top = (b.dhaka[1] / b.h * 100 - 4) + "%";
  }
  function drawRegion() {
    var s = $("#regionMap"), r = M.region, P = r.pts;
    s.setAttribute("viewBox", "0 0 " + r.w + " " + r.h);
    el("path", { d: r.others, class: "land" }, s);
    el("path", { d: r.bd, class: "land-bd" }, s);
    var dests = [
      { k: "kaohsiung", name: "Taiwan", sub: "APICTA 2025 · Winner", dy: 34, anchor: "end", dx: 8 },
      { k: "kl", name: "Malaysia", sub: "WICE · Silver", dy: 6, anchor: "start", dx: 16 },
      { k: "istanbul", name: "Turkey", sub: "GRIC · Special Mention", dy: 34, anchor: "start", dx: 10 }
    ];
    var home = P.dhaka;
    dests.forEach(function (d, i) {
      var t = P[d.k], mx = (home[0] + t[0]) / 2, my = Math.max(30, Math.min(home[1], t[1]) - 50 - Math.abs(home[0] - t[0]) * 0.12);
      var path = el("path", { class: "route", d: "M" + home + " Q" + mx + "," + my + " " + t }, s);
      var len = Math.ceil(path.getTotalLength ? path.getTotalLength() : 600);
      path.style.setProperty("--len", len);
      path.style.strokeDasharray = "6 7";
      path.style.transitionDelay = (0.2 + i * 0.3) + "s";
      // dash draw: use a mask-like trick with a second solid stroke
      path.setAttribute("data-len", len);
      // moving dot
      if (!reduce) {
        var dot = el("circle", { r: 5, fill: "#F2622E" }, s);
        var am = el("animateMotion", { dur: (3 + i) + "s", repeatCount: "indefinite", path: path.getAttribute("d"), begin: (2 + i * 0.4) + "s" }, dot);
      }
    });
    function city(pt, name, sub, cls, anchor, dx, dy) {
      var g = el("g", { class: "city " + cls, transform: "translate(" + pt[0] + " " + pt[1] + ")" }, s);
      el("circle", { r: cls === "home" ? 9 : 7 }, g);
      var t = el("text", { class: "lbl", x: dx, y: dy, "text-anchor": anchor }, g); t.textContent = name;
      var u = el("text", { class: "sub", x: dx, y: dy + 18, "text-anchor": anchor }, g); u.textContent = sub;
    }
    city(home, "Dhaka", "Home of C.A.R.E", "home", "end", -18, 36);
    dests.forEach(function (d) { city(P[d.k], d.name, d.sub, "", d.anchor, d.dx, d.dy); });
  }

  /* ---------- torn paper edges ---------- */
  var seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  function tear(node) {
    var edges = node.getAttribute("data-edges") || "tblr";
    var w = node.offsetWidth, h = node.offsetHeight;
    if (!w || !h) return;
    var amp = node.classList.contains("torn-sec") ? 14 : Math.min(7, h / 10), step = node.classList.contains("torn-sec") ? 26 : 16;
    var pts = [];
    var nx = Math.max(4, Math.round(w / step)), ny = Math.max(3, Math.round(h / step));
    var i, j;
    for (i = 0; i <= nx; i++) pts.push([i / nx * 100 + "%", edges.indexOf("t") > -1 ? (rnd() * amp).toFixed(1) + "px" : "0px"]);
    for (j = 1; j < ny; j++) pts.push([edges.indexOf("r") > -1 ? "calc(100% - " + (rnd() * amp * .6).toFixed(1) + "px)" : "100%", j / ny * 100 + "%"]);
    for (i = nx; i >= 0; i--) pts.push([i / nx * 100 + "%", edges.indexOf("b") > -1 ? "calc(100% - " + (rnd() * amp).toFixed(1) + "px)" : "100%"]);
    for (j = ny - 1; j > 0; j--) pts.push([edges.indexOf("l") > -1 ? (rnd() * amp * .6).toFixed(1) + "px" : "0px", j / ny * 100 + "%"]);
    node.style.clipPath = "polygon(" + pts.map(function (p) { return p[0] + " " + p[1]; }).join(",") + ")";
  }
  function tearAll() {
    seed = 7;
    doc.querySelectorAll(".torn").forEach(tear);
    doc.querySelectorAll(".torn-sec").forEach(function (n) { n.setAttribute("data-edges", "t"); tear(n); });
  }

  /* ---------- reveal on scroll ---------- */
  function counters(scope) {
    scope.querySelectorAll("[data-count]").forEach(function (b) {
      var end = +b.getAttribute("data-count"), suf = b.getAttribute("data-suffix") || "", t0 = null;
      if (reduce) { b.textContent = end + suf; return; }
      function step(t) {
        if (!t0) t0 = t;
        var k = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - k, 3);
        b.textContent = Math.round(end * e) + suf;
        if (k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }
  function reveal() {
    var items = doc.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window) || reduce) {
      items.forEach(function (n) { n.classList.add("in"); }); counters(doc); return;
    }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        if (e.target.__wipe) e.target.__wipe.forEach(function (w) { w.classList.add("in"); });
        if (e.target.hasAttribute("data-reveal")) e.target.classList.add("in");
        if (e.target.querySelector("[data-count]") || e.target.hasAttribute("data-count")) counters(e.target.parentNode);
        io.unobserve(e.target);
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (n) {
      // clipped elements have no visible area, so watch their parent instead
      if (n.getAttribute("data-reveal") === "wipe") {
        var host = n.parentNode;
        host.__wipe = (host.__wipe || []).concat(n);
        if (!host.__watched) { host.__watched = true; io.observe(host); }
      } else io.observe(n);
    });
  }

  /* ---------- scroll effects ---------- */
  function scrollFx() {
    var bar = $(".progress span"), nav = $("#nav"), tl = $("#timeline"), fill = $(".tl-fill"), rider = $(".tl-rider");
    var links = Array.prototype.slice.call(doc.querySelectorAll(".nav-links a[href^='#']"));
    var secs = links.map(function (a) { return $(a.getAttribute("href")); });
    var ticking = false;
    function update() {
      ticking = false;
      var y = window.scrollY, H = root.scrollHeight - innerHeight;
      bar.style.transform = "scaleX(" + (H > 0 ? y / H : 0) + ")";
      nav.classList.toggle("solid", y > 40);
      var r = tl.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * 0.55 - r.top) / r.height));
      fill.style.height = p * 100 + "%"; rider.style.top = p * 100 + "%";
      var cur = -1;
      secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < innerHeight * 0.4) cur = i; });
      links.forEach(function (a, i) { a.classList.toggle("active", i === cur && !a.classList.contains("nav-cta")); });
    }
    addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener("resize", update);
    update();
  }

  /* ---------- nav, filter, form, video ---------- */
  function ui() {
    var t = $("#navToggle"), l = $("#navLinks"), nav = $("#nav");
    t.addEventListener("click", function () {
      var o = l.classList.toggle("open"); t.setAttribute("aria-expanded", o); nav.classList.toggle("menu-open", o);
    });
    l.addEventListener("click", function (e) { if (e.target.tagName === "A") { l.classList.remove("open"); t.setAttribute("aria-expanded", "false"); nav.classList.remove("menu-open"); } });

    doc.querySelectorAll(".chip").forEach(function (c) {
      c.addEventListener("click", function () {
        var f = c.getAttribute("data-filter");
        doc.querySelectorAll(".chip").forEach(function (x) { x.classList.toggle("active", x === c); x.setAttribute("aria-selected", x === c); });
        doc.querySelectorAll(".award").forEach(function (a) {
          var show = f === "all" || a.getAttribute("data-scope") === f;
          a.classList.toggle("hide", !show);
          if (show) a.classList.add("in");
        });
      });
    });

    var form = $("#contactForm"), note = $("#formNote");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll("[required]").forEach(function (f) {
        var bad = !f.value.trim() || (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
        f.classList.toggle("invalid", bad); if (bad) ok = false;
      });
      if (!ok) { note.textContent = "Please fill in every field with a valid email."; return; }
      var v = function (n) { return form.elements[n].value.trim(); };
      var body = "Name: " + v("name") + "\nEmail: " + v("email") + "\nPurpose: " + v("purpose") + "\n\n" + v("message");
      location.href = "mailto:" + D.email + "?subject=" + encodeURIComponent("[" + v("purpose") + "] " + v("subject")) + "&body=" + encodeURIComponent(body);
      note.textContent = "Your email app is opening with the message ready to send.";
    });

    var vid = $("#careVideo"), card = vid.closest(".video-card");
    function noVideo() { card.classList.add("no-video"); }
    vid.addEventListener("error", noVideo, true);
    var src = vid.querySelector("source") || vid;
    src.addEventListener && src.addEventListener("error", noVideo);
    setTimeout(function () { if (vid.readyState === 0 && vid.networkState === 3) noVideo(); }, 2500);
  }

  /* ---------- opening sequence ---------- */
  function intro() {
    var box = $("#intro"), seen = false;
    try { seen = sessionStorage.getItem("care-intro") === "1"; } catch (e) {}
    function end() {
      box.classList.add("done");
      try { sessionStorage.setItem("care-intro", "1"); } catch (e) {}
      setTimeout(function () { box.remove(); }, 900);
      kick();
    }
    if (seen || reduce || location.hash) { box.remove(); kick(); return; }
    box.removeAttribute("aria-hidden");
    $(".intro-skip").addEventListener("click", end);
    setTimeout(end, 4200);
  }
  var kicked = false;
  function kick() { if (kicked) return; kicked = true; reveal(); }

  render();
  drawBD();
  drawRegion();
  tearAll();
  var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(tearAll, 150); });
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(tearAll);
  ui();
  scrollFx();
  intro();
})();
