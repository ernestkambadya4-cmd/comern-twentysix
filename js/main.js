/* COMERN TWENTYSIX CODETECH AND NET SOLUTIONS — front-end behaviour (pure static JS, no secrets, no server needed) */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Year */
  var yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Content from js/site-data.js ---------- */
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function safeUrl(u) { return /^(https?:\/\/|timeflow\/)/i.test(u || "") ? u : ""; }  (function renderContent() {
    var D = window.SITE_DATA || {}, C = D.contact || {};

    // Contact details (empty value hides the row)
    $$("[data-site]").forEach(function (n) {
      var v = C[n.dataset.site];
      if (!v) { var row = n.closest("[data-row]"); if (row) row.hidden = true; return; }
      n.textContent = v;
      if (n.dataset.link) n.href = n.dataset.link + (n.dataset.link === "tel:" ? v.replace(/[^\d+]/g, "") : v);
    });
    var form = $("#contact-form"); if (form) form.dataset.email = C.email || "";
    var wa = $("#wa-link"), digits = (C.whatsapp || "").replace(/\D/g, "");
    if (wa && digits) { wa.href = "https://wa.me/" + digits; wa.hidden = false; }

    // Social icons
    var S = D.social || {}, shown = 0;
    $$("[data-social]").forEach(function (a) {
      var u = safeUrl(S[a.dataset.social]);
      if (u) { a.href = u; a.target = "_blank"; a.rel = "noopener"; shown++; } else a.remove();
    });
    if (!shown) { var so = $("#socials"); if (so) so.remove(); }

    // Highlights
    var st = $("#stats");
    if (st) (D.stats || []).slice(0, 3).forEach(function (s) {
      var d = el("div", "stat"); d.appendChild(el("b", "", s.value)); d.appendChild(el("span", "", s.label)); st.appendChild(d);
    });

    // Portfolio
    var items = D.portfolio || [], grid = $("#work-grid"), filters = $("#filters");
    if (!items.length) { $("#portfolio").hidden = true; var np = $("#nav-portfolio"); if (np) np.parentNode.remove(); }
    else {
      var cats = [];
      items.forEach(function (p, i) {
        var cat = p.category || "Projects"; if (cats.indexOf(cat) < 0) cats.push(cat);
        var fig = el("figure", "work reveal"); fig.dataset.cat = cat; fig.style.setProperty("--d", (i % 3) * 0.08 + "s");
        var img = el("img"); img.src = p.image || ""; img.alt = p.title || "Project"; img.loading = "lazy"; fig.appendChild(img);
        if (p.sample) fig.appendChild(el("span", "sample-tag", "Sample"));
        var cap = el("figcaption", "cap"); cap.appendChild(el("small", "", cat)); cap.appendChild(el("h3", "", p.title || ""));
        if (p.description) cap.appendChild(el("p", "", p.description));
        var u = safeUrl(p.link);
        if (u) { var a = el("a", "work-link", "View project →"); a.href = u; a.target = "_blank"; a.rel = "noopener"; cap.appendChild(a); }
        fig.appendChild(cap); grid.appendChild(fig);
      });
      if (cats.length > 1) {
        ["All"].concat(cats).forEach(function (c, i) {
          var b = el("button", i ? "" : "active", c); b.type = "button"; b.dataset.filter = i ? c : "all"; filters.appendChild(b);
        });
      } else filters.remove();
    }

    // Testimonials (only real ones you add)
    var T = D.testimonials || [], track = $("#track");
    if (T.length && track) {
      $("#testimonials").hidden = false;
      T.forEach(function (t) {
        var s = el("div", "slide"); s.appendChild(el("blockquote", "", "“" + (t.quote || "") + "”"));
        var who = el("div", "who"), av = el("div", "avatar", ((t.name || "?").trim().charAt(0) || "?").toUpperCase());
        var info = el("div"); info.appendChild(el("strong", "", t.name || "")); info.appendChild(el("small", "", t.role || ""));
        who.appendChild(av); who.appendChild(info); s.appendChild(who); track.appendChild(s);
      });
    }
  })();

  /* Header, progress bar, back-to-top */
  var header = $(".header"), bar = $(".progress span"), toTop = $(".to-top");
  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle("scrolled", y > 30);
    bar.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    toTop.classList.toggle("show", y > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* Mobile menu */
  var toggle = $(".nav-toggle"), links = $(".nav-links");
  function closeMenu() { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  $$(".nav-links a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  /* Active link highlighting */
  var sections = $$("main section[id]");
  var navMap = {}; $$(".nav-links a").forEach(function (a) { navMap[a.getAttribute("href").slice(1)] = a; });
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && navMap[en.target.id]) {
          $$(".nav-links a").forEach(function (a) { a.classList.remove("active"); });
          navMap[en.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* Reveal on scroll */
  var reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else { reveals.forEach(function (el) { el.classList.add("in"); }); }

  /* Counters */
  function animateCount(el) {
    var end = parseFloat(el.dataset.count), suffix = el.dataset.suffix || "", dur = 1800, t0 = null;
    if (reduce) { el.textContent = end + suffix; return; }
    function tick(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * e) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { animateCount(en.target); co.unobserve(en.target); } });
    }, { threshold: 0.6 });
    $$("[data-count]").forEach(function (el) { co.observe(el); });
  } else { $$("[data-count]").forEach(function (el) { el.textContent = el.dataset.count + (el.dataset.suffix || ""); }); }

  /* Laptop 3D tilt on pointer move */
  var laptop = $(".laptop"), stage = $(".stage");
  if (laptop && stage && !reduce && window.matchMedia("(hover: hover)").matches) {
    stage.addEventListener("pointermove", function (e) {
      var r = stage.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      laptop.style.transform = "rotateY(" + (x * 12) + "deg) rotateX(" + (-y * 8) + "deg)";
    });
    stage.addEventListener("pointerleave", function () { laptop.style.transform = ""; });
  }

  /* Spotlight glow on cards */
  $$(".card").forEach(function (c) {
    c.addEventListener("pointermove", function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty("--mx", (e.clientX - r.left) + "px");
      c.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  /* Particle network canvas */
  var cv = $("#particles");
  if (cv && !reduce) {
    var ctx = cv.getContext("2d"), pts = [], W, H, dpr = Math.min(window.devicePixelRatio || 1, 2);
    function size() {
      W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.min(70, Math.floor(W / 20)); pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3 });
    }
    function frame() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i]; p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 6.283); ctx.fillStyle = "rgba(60,240,180,.8)"; ctx.fill();
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < 14000) { ctx.strokeStyle = "rgba(60,240,180," + (0.18 * (1 - d / 14000)) + ")"; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
        }
      }
      requestAnimationFrame(frame);
    }
    size(); frame(); window.addEventListener("resize", size);
  }

  /* Portfolio filter */
  var fbtns = $$(".filters button"), works = $$(".work");
  fbtns.forEach(function (b) {
    b.addEventListener("click", function () {
      fbtns.forEach(function (x) { x.classList.remove("active"); }); b.classList.add("active");
      var f = b.dataset.filter;
      works.forEach(function (w) { w.classList.toggle("hide", f !== "all" && w.dataset.cat !== f); });
    });
  });

  /* Testimonial slider */
  var track = $(".track"), slides = $$(".slide"), dotsWrap = $(".dots"), idx = 0, timer;
  if (track) {
    slides.forEach(function (_, i) {
      var d = document.createElement("button"); d.setAttribute("aria-label", "Show testimonial " + (i + 1));
      d.addEventListener("click", function () { go(i); restart(); }); dotsWrap.appendChild(d);
    });
    var dots = $$("button", dotsWrap);
    function go(i) { idx = (i + slides.length) % slides.length; track.style.transform = "translateX(-" + idx * 100 + "%)"; dots.forEach(function (d, k) { d.classList.toggle("active", k === idx); }); }
    function restart() { clearInterval(timer); if (!reduce) timer = setInterval(function () { go(idx + 1); }, 6000); }
    go(0); restart();
  }

  /* Pricing toggle */
  var sw = $(".switch");
  if (sw) {
    sw.addEventListener("click", function () {
      var yearly = sw.getAttribute("aria-checked") !== "true";
      sw.setAttribute("aria-checked", String(yearly));
      $$("[data-monthly]").forEach(function (el) { el.textContent = yearly ? el.dataset.yearly : el.dataset.monthly; });
      $$(".per").forEach(function (el) { el.textContent = yearly ? "/mo, billed yearly" : "/month"; });
    });
  }

  /* Contact form.
     Works on GitHub Pages without a backend:
     1) If data-endpoint is a real Formspree URL (public form ID, no secret), submit via fetch.
     2) Otherwise open the visitor's email app (mailto) with the message prefilled. */
  var form = $("#contact-form");
  if (form) {
    var msg = $(".form-msg", form), endpoint = form.dataset.endpoint || "", email = form.dataset.email || "";
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.website && form.website.value) return; // honeypot
      var data = new FormData(form); data.delete("website");
      msg.className = "form-msg";
      if (endpoint && endpoint.indexOf("YOUR_FORM_ID") === -1) {
        msg.textContent = "Sending…";
        fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
          .then(function (r) { if (!r.ok) throw new Error(); msg.textContent = "Thank you! We'll reply within 24 hours."; msg.classList.add("ok"); form.reset(); })
          .catch(function () { msg.textContent = "Something went wrong. Please email us directly."; msg.classList.add("err"); });
      } else {
        var body = "Name: " + data.get("name") + "\nCompany: " + (data.get("company") || "-") + "\nService: " + data.get("service") + "\n\n" + data.get("message");
        window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent("New enquiry from " + data.get("name")) + "&body=" + encodeURIComponent(body);
        msg.textContent = "Opening your email app…"; msg.classList.add("ok");
      }
    });
  }

  /* Newsletter (demo – wire to your provider) */
  var nl = $("#newsletter");
  if (nl) nl.addEventListener("submit", function (e) { e.preventDefault(); nl.querySelector("button").textContent = "Subscribed ✓"; nl.reset(); });
})();
