/* =========================================================
   Lorong AI website script (2026 revamp)
   - Adds the same header and footer to every page
   - Mobile menu, gentle scroll reveal
   - Shared helpers used by several pages
   ========================================================= */
(function () {
  "use strict";

  var JOIN_URL = "https://go.gov.sg/lai-interestform";
  var LUMA_URL = "https://luma.com/lorong-ai";
  var NAV = [
    { href: "index.html", label: "Home" },
    { href: "members.html", label: "Members" },
    { href: "happenings.html", label: "Happenings" },
    { href: "resources.html", label: "Resources", sub: [
      { href: "resources.html#library", label: "Event recaps" },
      { href: "resources.html#support", label: "Grants and support" }
    ] }
  ];

  document.documentElement.classList.remove("no-js");

  var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (page === "") page = "index.html";

  // Desktop menu: each page can open a small drop-down of its sections (on hover or keyboard focus).
  // Mobile menu: the same sections are listed under each page.
  function navLinks(mobile) {
    return NAV.map(function (n) {
      var current = n.href === page ? ' aria-current="page"' : "";
      var sub = "";
      if (n.sub) {
        sub = 
          '<ul class="' + (mobile ? "mobile-sub" : "nav-sub") + '"' + (mobile ? ' aria-label="Sections of the ' + n.label + ' page"' : "") + '>' + n.sub.map(function (c) {
          return '<li><a href="' + c.href + '">' + c.label + "</a></li>";
        }).join("") + "</ul>";
      }
      return '<li' + (n.sub ? (mobile ? ' class="has-sub-m"' : ' class="has-sub"') : "") + '><a href="' + n.href + '"' + current + ">" + n.label +
        (n.sub && !mobile ? '<span class="caret" aria-hidden="true"></span>' : "") + "</a>" + sub + "</li>";
    }).join("");
  }

  /* ---------- Header ---------- */
  var headerSlot = document.getElementById("site-header");
  if (headerSlot) {
    headerSlot.outerHTML =
      '<a class="skip-link" href="#main">Skip to content</a>' +
      '<header class="site-header" id="top">' +
        '<div class="wrap">' +
          '<a class="brand" href="index.html" aria-label="Lorong AI home"><img src="assets/img/lai-logo-480.png" alt="Lorong AI" width="160" height="50"></a>' +
          '<nav class="nav" aria-label="Main"><ul>' + navLinks() + "</ul></nav>" +
          '<div class="header-actions">' +
            '<a class="btn btn--brand header-cta" href="' + JOIN_URL + '" target="_blank" rel="noopener noreferrer">Get involved</a>' +
            
            '<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="Open menu"><span></span></button>' +
          "</div>" +
        "</div>" +
        '<nav class="mobile-nav" id="mobile-nav" aria-label="Main"><ul>' + navLinks(true) + "</ul></nav>" +
      "</header>";

    var toggle = document.querySelector(".menu-toggle");
    var header = document.querySelector(".site-header");
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    document.querySelectorAll(".mobile-nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        header.classList.remove("menu-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  /* ---------- Footer ---------- */
  var footerSlot = document.getElementById("site-footer");
  if (footerSlot) {
    var icon = {
      linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.52-2.25 3.1V21H9z"/></svg>',
      x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.7 3H21l-7.2 8.2L22 21h-6.6l-5.2-6.3L4.3 21H1l7.7-8.8L1 3h6.8l4.7 5.8zM16.5 19.1h1.8L6.6 4.8H4.7z"/></svg>',
      instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM21.9 8c-.1-1.5-.4-2.9-1.5-4s-2.5-1.4-4-1.5C14.8 2.4 9.2 2.4 7.6 2.5 6.1 2.6 4.7 2.9 3.6 4S2.2 6.5 2.1 8C2 9.6 2 15.2 2.1 16.8c.1 1.5.4 2.9 1.5 4s2.5 1.4 4 1.5c1.6.1 7.2.1 8.8 0 1.5-.1 2.9-.4 4-1.5s1.4-2.5 1.5-4c.1-1.6.1-7.2 0-8.8zm-2.1 10.6a3 3 0 0 1-1.7 1.7c-1.2.5-4 .4-5.2.4s-4.1.1-5.2-.4a3 3 0 0 1-1.7-1.7c-.5-1.2-.4-4-.4-5.2s-.1-4.1.4-5.2A3 3 0 0 1 7.6 6.5c1.2-.5 4-.4 5.2-.4s4.1-.1 5.2.4a3 3 0 0 1 1.7 1.7c.5 1.2.4 4 .4 5.2s.1 4.1-.4 5.2z"/></svg>',
      calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h2v2h6V2h2v2h3a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3zm12 8H5v9h14zM5 8h14V6H5z"/></svg>'
    };
    footerSlot.outerHTML =
      '<footer class="site-footer">' +
        '<div class="wrap">' +
          '<div class="footer-top">' +
            "<div>" +
              '<p class="footer-tagline"><span class="ft-line">The home for</span> <span class="ft-line">Singapore’s</span> <span class="ft-line">AI ecosystem</span></p>' +
            "</div>" +
            "<div><h4>Get involved</h4><ul>" +
              '<li><a href="' + JOIN_URL + '">Join or work with us</a></li>' +
              '<li><a href="' + LUMA_URL + '">Event calendar on Luma</a></li>' +
            "</ul>" +
            '<div class="socials" style="margin-top:20px">' +
              '<a href="https://www.linkedin.com/company/lorong-ai" aria-label="Lorong AI on LinkedIn">' + icon.linkedin + "</a>" +
              '<a href="https://x.com/Lorong_AI" aria-label="Lorong AI on X">' + icon.x + "</a>" +
              '<a href="https://www.instagram.com/lorong.ai" aria-label="Lorong AI on Instagram">' + icon.instagram + "</a>" +
              '<a href="https://www.google.com/maps/search/?api=1&amp;query=Lorong+AI+%40+One-North%2C+Singapore" target="_blank" rel="noopener noreferrer" aria-label="Find Lorong AI @ One-North on Google Maps"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg></a>' +
            "</div></div>" +
          "</div>" +
          '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + " Lorong AI</span></div>" +
        "</div>" +
      "</footer>";
  }

  /* ---------- Section transitions ----------
     Accessibility rules this follows:
     - Content is only hidden for animation once this script is running ("motion-ready").
       If the script fails, everything simply shows.
     - People who set "reduce motion" on their device get no movement at all.
     - Hiding uses opacity only, so screen readers can still read everything.
     - Anything above the screen (after jumping to a link) or receiving keyboard focus shows at once.
     - Animations start just before a section scrolls into view and last under 0.7s. */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function showAll() { reveals.forEach(function (el) { el.classList.add("is-visible"); }); }

  if ("IntersectionObserver" in window && !reduceMotion) {
    // Headlines rise word by word. Only the text is wrapped in spans, so the words
    // read exactly the same for screen readers and search engines.
    document.querySelectorAll(".reveal .display, .display.reveal, .door h2, .after-card h3").forEach(function (h) {
      if (h.classList.contains("split-words")) return;
      var n = 0;
      (function wrap(node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (c) {
          if (c.nodeType === 3) {
            var parts = c.textContent.split(/(\s+)/);
            var frag = document.createDocumentFragment();
            parts.forEach(function (p) {
              if (!p) return;
              if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
              var w = document.createElement("span"); w.className = "w";
              var wi = document.createElement("span"); wi.className = "wi"; wi.textContent = p;
              wi.style.setProperty("--i", n++);
              w.appendChild(wi); frag.appendChild(w);
            });
            c.parentNode.replaceChild(frag, c);
          } else if (c.nodeType === 1 && !c.classList.contains("space-word")) { wrap(c); }  // keep PEERS as one word
        });
      })(h);
      h.classList.add("split-words");
    });

    // Numbers count up once when they come into view (the real number is always in the page)
    document.querySelectorAll(".proof-item strong, [data-count]").forEach(function (el) {
      var m = el.textContent.match(/^(\D*)([\d,]+)(\D*)$/);
      if (!m) return;
      var target = parseInt(m[2].replace(/,/g, ""), 10);
      el.setAttribute("aria-label", el.textContent);
      var co = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return;
        co.disconnect();
        var start = null, dur = 1100;
        function step(ts) {
          if (!start) start = ts;
          var k = Math.min(1, (ts - start) / dur), v = Math.round(target * (1 - Math.pow(1 - k, 3)));
          el.textContent = m[1] + v.toLocaleString("en-GB") + m[3];
          if (k < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }, { threshold: 0.4 });
      co.observe(el);
    });

    // Stagger items that sit side by side (cards, tiles, rooms), capped so nothing waits long
    reveals.forEach(function (el) {
      var parent = el.parentElement;
      if (!parent) return;
      var siblings = Array.prototype.filter.call(parent.children, function (c) { return c.classList.contains("reveal"); });
      if (siblings.length > 1) {
        var i = siblings.indexOf(el);
        el.style.setProperty("--d", Math.min(i % 4, 3) * 90 + "ms");
      }
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting || e.boundingClientRect.top < 0) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px 8% 0px", threshold: 0 });
    reveals.forEach(function (el) { io.observe(el); });

    // Keyboard users: anything that receives focus is shown immediately
    document.addEventListener("focusin", function (e) {
      var r = e.target.closest && e.target.closest(".reveal");
      if (r) r.classList.add("is-visible");
    });
    // Printing or saving as PDF shows everything
    window.addEventListener("beforeprint", showAll);

    document.documentElement.classList.add("motion-ready");
  } else {
    showAll();
  }

  /* =========================================================
     Shared helpers (window.LAI)
     ========================================================= */
  var LAI = (window.LAI = window.LAI || {});
  LAI.JOIN_URL = JOIN_URL;
  LAI.LUMA_URL = LUMA_URL;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  LAI.esc = esc;

  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  LAI.formatDate = function (iso) {
    var p = iso.split("-");
    return Number(p[2]) + " " + MONTHS[Number(p[1]) - 1] + " " + p[0];
  };

  /* "09/02 Spatial & Edge AI (Alex Low, Klass)" -> topic + speaker */
  LAI.parseInfographic = function (item) {
    var t = item.title.replace(/^\d{2}\/\d{2}\s*/, "");
    var m = t.match(/^(.*?)\s*\((.*)\)\s*$/);
    var topic = m ? m[1] : t;
    var speaker = m ? m[2] : "";
    topic = topic.replace(/\bX\b/g, "x");
    return { topic: topic, speaker: speaker, date: item.date, img: item.img, tags: item.tags };
  };

  LAI.infographicCard = function (item, index) {
    var p = LAI.parseInfographic(item);
    return '<button type="button" class="ig-card" data-index="' + index + '">' +
      '<div class="thumb"><img src="' + encodeURI(item.thumb || p.img) + '" alt="Infographic recap: ' + esc(p.topic) + (p.speaker ? ", " + esc(p.speaker) : "") + '" loading="lazy"></div>' +
      '<div class="meta"><time datetime="' + p.date + '">' + LAI.formatDate(p.date) + "</time>" +
      "<h3>" + esc(p.topic) + "</h3>" +
      (p.speaker ? "<span>" + esc(p.speaker) + "</span>" : "") +
      '<span class="read">Read recap \u2192</span>' +
      "</div></button>";
  };

  /* Member logos. Government and research bodies are grouped by web address. */
  LAI.isPublicSector = function (m) {
    return /\.gov\.sg|\.edu\.sg|a-star\.edu|aisingapore\.org|dso\.org\.sg|nrp\.gov|aisafety\.sg/.test(m.url);
  };
  LAI.logoTile = function (m) {
    return '<a class="logo-tile" href="' + esc(m.url) + '" target="_blank" rel="noopener noreferrer" title="' + esc(m.alt) + '">' +
      '<img src="assets/img/members/' + esc(m.src) + '" alt="' + esc(m.alt) + '" loading="lazy"></a>';
  };

  /* Moving logo belts, like the original lorong.ai home page.
     Two rows travel in opposite directions; every logo stays a link to that organisation.
     They pause on hover or keyboard focus. With "reduce motion" on, the rows stand still
     and can be scrolled sideways instead. */
  LAI.logoBelts = function (el, list, rows) {
    rows = rows || 2;
    var per = Math.ceil(list.length / rows), html = "";
    for (var r = 0; r < rows; r++) {
      var part = list.slice(r * per, (r + 1) * per);
      var copy = part.map(function (m) {
        return LAI.logoTile(m).replace('<a class="logo-tile"', '<a class="logo-tile" tabindex="-1" aria-hidden="true"');
      }).join("");
      html += '<div class="belt"><div class="belt-track belt-track--' + (r % 2 ? "right" : "left") + '" style="--duration:' + Math.max(30, part.length * 3) + 's">' +
        part.map(LAI.logoTile).join("") + copy + "</div></div>";
    }
    el.innerHTML = html;
  };

  /* Upcoming sessions from Luma. Falls back to a calendar link if Luma can't be reached. */
  LAI.renderUpcoming = function (el, count) {
    if (!el) return;
    var fallback = '<a class="card" href="' + LUMA_URL + '"><h3>See what’s on this week</h3><p>Our full calendar of sessions lives on Luma.</p><span class="link-arrow">Open the calendar</span></a>';
    var url = "https://api.lu.ma/calendar/get-items?calendar_api_id=cal-6iIeDGNQ7vK8cfx&period=future";
    var done = false;
    var timer = setTimeout(function () { if (!done) { done = true; el.innerHTML = fallback; } }, 6000);
    fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (data) {
      if (done) return;
      done = true; clearTimeout(timer);
      var items = (data.entries || []).map(function (e) { return e.event; }).filter(Boolean)
        .sort(function (a, b) { return new Date(a.start_at) - new Date(b.start_at); }).slice(0, count || 3);
      if (!items.length) { el.innerHTML = fallback; return; }
      el.innerHTML = items.map(function (ev) {
        var d = new Date(ev.start_at);
        var sg = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Singapore", day: "numeric", month: "short", weekday: "short", hour: "numeric", minute: "2-digit" }).formatToParts(d);
        var part = function (t) { var x = sg.find(function (p) { return p.type === t; }); return x ? x.value : ""; };
        return '<a class="event-row" href="https://luma.com/' + esc(ev.url) + '">' +
          '<div class="event-date"><b>' + part("day") + "</b><span>" + part("month") + "</span></div>" +
          "<div><h3>" + esc(ev.name) + "</h3><p>" + part("weekday") + ", " + part("hour") + ":" + part("minute") + " " + (part("dayPeriod") || "").toLowerCase() + "</p></div></a>";
      }).join("");
    }).catch(function () { if (!done) { done = true; clearTimeout(timer); el.innerHTML = fallback; } });
  };

  /* Lightbox for infographics */
  LAI.lightbox = function (getList) {
    var box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Infographic viewer");
    box.innerHTML = '<button class="lightbox-btn lightbox-close" type="button" aria-label="Close">×</button>' +
      '<button class="lightbox-btn lightbox-prev" type="button" aria-label="Previous">‹</button>' +
      "<figure><img alt=\"\"><figcaption></figcaption></figure>" +
      '<button class="lightbox-btn lightbox-next" type="button" aria-label="Next">›</button>';
    document.body.appendChild(box);
    var img = box.querySelector("img"), cap = box.querySelector("figcaption"), pos = 0, lastFocus = null;
    function show(i) {
      var list = getList(); if (!list.length) return;
      pos = (i + list.length) % list.length;
      var p = LAI.parseInfographic(list[pos]);
      img.src = encodeURI(p.img); img.alt = "Infographic recap: " + p.topic;
      cap.textContent = p.topic + (p.speaker ? " · " + p.speaker : "") + " · " + LAI.formatDate(p.date);
    }
    function open(i) { lastFocus = document.activeElement; show(i); box.classList.add("is-open"); document.body.style.overflow = "hidden"; box.querySelector(".lightbox-close").focus(); }
    function close() { box.classList.remove("is-open"); document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
    box.querySelector(".lightbox-close").addEventListener("click", close);
    box.querySelector(".lightbox-prev").addEventListener("click", function () { show(pos - 1); });
    box.querySelector(".lightbox-next").addEventListener("click", function () { show(pos + 1); });
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    document.addEventListener("keydown", function (e) {
      if (!box.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(pos - 1);
      if (e.key === "ArrowRight") show(pos + 1);
    });
    return { open: open };
  };
})();

/* ---------- Slider: swipe on phones, arrows and dots on desktop, gentle autoplay ---------- */
(function () {
  "use strict";
  var LAI = (window.LAI = window.LAI || {});
  LAI.slider = function (root, opts) {
    if (!root) return;
    opts = opts || {};
    var track = root.querySelector(".slider-track");
    var slides = Array.prototype.slice.call(track.children);
    var dots = root.querySelector(".slider-dots");
    var prev = root.querySelector(".slider-prev");
    var next = root.querySelector(".slider-next");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function perView() {
      var w = slides[0].getBoundingClientRect().width;
      return Math.max(1, Math.round(track.clientWidth / w));
    }
    function pages() { return Math.max(1, slides.length - perView() + 1); }
    function current() {
      var w = slides[0].getBoundingClientRect().width + 20;
      return Math.round(track.scrollLeft / w);
    }
    function go(i) {
      var n = pages();
      i = ((i % n) + n) % n;
      track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: reduce ? "auto" : "smooth" });
    }
    function drawDots() {
      if (!dots) return;
      var n = pages(), c = Math.min(current(), n - 1);
      dots.innerHTML = "";
      for (var i = 0; i < n; i++) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", "Go to slide " + (i + 1));
        if (i === c) b.setAttribute("aria-current", "true");
        (function (k) { b.addEventListener("click", function () { go(k); restart(); }); })(i);
        dots.appendChild(b);
      }
    }
    if (prev) prev.addEventListener("click", function () { go(current() - 1); restart(); });
    if (next) next.addEventListener("click", function () { go(current() + 1); restart(); });
    var t;
    track.addEventListener("scroll", function () { clearTimeout(t); t = setTimeout(drawDots, 80); });
    window.addEventListener("resize", drawDots);
    drawDots();

    var timer = null, paused = false;
    function tick() { if (!paused) go(current() + 1); }
    function restart() {
      if (reduce || !opts.autoplay) return;
      clearInterval(timer); timer = setInterval(tick, opts.autoplay);
    }
    root.addEventListener("mouseenter", function () { paused = true; });
    root.addEventListener("mouseleave", function () { paused = false; });
    root.addEventListener("focusin", function () { paused = true; });
    root.addEventListener("focusout", function () { paused = false; });
    restart();
  };
})();

/* =========================================================
   v11 — small interactions that make the site feel alive.
   All of them stop or simplify when "reduce motion" is on.
   ========================================================= */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Reading progress: a thin green line along the top of the page
  var bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  function progress() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (h > 0 ? Math.min(1, window.scrollY / h) : 0) + ")";
  }
  window.addEventListener("scroll", progress, { passive: true });
  progress();

  // 2. Photo stacks that gently cross-fade (hero and "who we are")
  document.querySelectorAll("[data-cycle]").forEach(function (box) {
    var imgs = box.querySelectorAll("img");
    if (imgs.length < 2) return;
    var i = 0, timer = null, every = parseInt(box.getAttribute("data-cycle"), 10) || 4500;
    imgs[0].classList.add("is-on");
    if (reduce) return;
    function next() { imgs[i].classList.remove("is-on"); i = (i + 1) % imgs.length; imgs[i].classList.add("is-on"); }
    function start() { if (!timer) timer = setInterval(next, every); }
    function stop() { clearInterval(timer); timer = null; }
    box.addEventListener("mouseenter", stop); box.addEventListener("mouseleave", start);
    document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
    start();
  });

  // 3. Cards tilt very slightly towards the pointer (mouse only)
  if (!reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll("[data-tilt]").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = "perspective(900px) rotateY(" + (x * 4) + "deg) rotateX(" + (-y * 4) + "deg) translateY(-3px)";
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
  }
})();

/* =========================================================
   v13 — "What we do" explorer on the home page.
   Point at or select a topic on the left to see it on the right.
   Keyboard: arrow keys move between topics. On phones every topic is shown in turn.
   ========================================================= */
(function () {
  "use strict";
  document.querySelectorAll("[data-explore]").forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll(".explore-tab"));
    var panels = Array.prototype.slice.call(root.querySelectorAll(".explore-panel"));
    root.classList.add("explore-ready");
    function show(i, focus) {
      tabs.forEach(function (t, k) {
        var on = k === i;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        panels[k].classList.toggle("is-active", on);
      });
      if (focus) tabs[i].focus();
    }
    var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { show(i); });
      if (fine) t.addEventListener("mouseenter", function () { show(i); });
      t.addEventListener("keydown", function (e) {
        var n = tabs.length, j = null;
        if (e.key === "ArrowDown" || e.key === "ArrowRight") j = (i + 1) % n;
        if (e.key === "ArrowUp" || e.key === "ArrowLeft") j = (i - 1 + n) % n;
        if (e.key === "Home") j = 0;
        if (e.key === "End") j = n - 1;
        if (j !== null) { e.preventDefault(); show(j, true); }
      });
    });
  });
})();

/* =========================================================
   v14 — header over a full-width photo, headings that firm up on scroll
   ========================================================= */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. On pages that open with a full-width photo, the header starts see-through
  //    over the photo and turns white once you scroll (or open the menu).
  var header = document.querySelector(".site-header");
  if (header && document.querySelector(".hero-full")) {
    document.body.classList.add("has-hero-full");
    var setHeader = function () {
      var over = window.scrollY < 40 && !header.classList.contains("menu-open");
      header.classList.toggle("is-over", over);
    };
    window.addEventListener("scroll", setHeader, { passive: true });
    var toggle = header.querySelector(".menu-toggle");
    if (toggle) toggle.addEventListener("click", function () { setTimeout(setHeader, 0); });
    setHeader();
  }

  // 2. Section headings start pale and become solid as they reach the middle of the screen.
  //    Only headings fade, never body text; skipped when "reduce motion" is on; solid for printing.
  if (reduce) return;
  var heads = Array.prototype.slice.call(document.querySelectorAll("main .section h2.display, main .where h2.display"));
  if (!heads.length) return;
  var ticking = false;
  function firm() {
    var vh = window.innerHeight;
    heads.forEach(function (h) {
      var top = h.getBoundingClientRect().top;
      var p = Math.min(1, Math.max(0, (vh - top) / (vh * 0.45)));
      h.style.opacity = (0.18 + 0.82 * p).toFixed(3);
    });
    ticking = false;
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(firm); } }, { passive: true });
  window.addEventListener("resize", firm);
  window.addEventListener("beforeprint", function () { heads.forEach(function (h) { h.style.opacity = 1; }); });
  document.addEventListener("focusin", function (e) {
    heads.forEach(function (h) { if (h.parentElement && h.parentElement.contains(e.target)) h.style.opacity = 1; });
  });
  firm();
})();

/* =========================================================
   v15 — click tracking (Google Analytics GA4), UTM tags on links that
   leave lorong.ai, and the opening video's play/pause control.

   What GA4 receives for every click on a button or link:
     event name  cta_click        buttons and main links on a page
                 nav_click        header and footer menus
                 member_logo_click  a member's logo
                 recap_open       a session recap opened
                 filter_click     a filter button (themes, levels, audiences)
     parameters  cta_text   the words on the button or link
                 cta_section the section it sits in (for example "members")
                 link_url   where it goes
                 link_type  "internal" or "outbound"
   ========================================================= */
(function () {
  "use strict";
  var page = (location.pathname.split("/").pop() || "index.html").replace(".html", "") || "index";
  if (page === "index") page = "home";

  function slug(t) { return (t || "").toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60); }
  function sectionOf(el) {
    var s = el.closest("section[id], header, footer, section");
    if (!s) return "page";
    if (s.tagName === "HEADER") return "header";
    if (s.tagName === "FOOTER") return "footer";
    if (s.id) return s.id;
    var h = s.querySelector("h1, h2");
    return h ? slug(h.textContent) : "section";
  }
  function textOf(el) {
    var img = el.querySelector("img[alt]"), h3 = el.querySelector("h3");
    var t = el.getAttribute("aria-label") || el.getAttribute("title") ||
            (el.classList.contains("ig-card") && h3 ? h3.textContent : "") ||
            el.textContent.trim() || (img ? img.alt : "");
    return (t || "").replace(/\s+/g, " ").replace(/[→↗›‹]/g, "").trim().slice(0, 80);
  }

  // 1. UTM tags on links to our form and our Luma calendar, so those platforms
  //    can see which page and which button a visitor came from.
  //    Links between our own pages never get UTM tags: in GA4 that would restart
  //    the visit and wipe out where the visitor originally came from.
  var TAGGED = /(^|\.)(lu\.ma|luma\.com|go\.gov\.sg|form\.gov\.sg)$/i;
  Array.prototype.forEach.call(document.querySelectorAll("a[href^='http']"), function (a) {
    var u;
    try { u = new URL(a.href); } catch (e) { return; }
    if (!TAGGED.test(u.hostname) || u.searchParams.has("utm_source")) return;
    u.searchParams.set("utm_source", "lorong.ai");
    u.searchParams.set("utm_medium", "website");
    u.searchParams.set("utm_campaign", page);
    u.searchParams.set("utm_content", (sectionOf(a) + "-" + slug(textOf(a))).slice(0, 90));
    a.href = u.toString();
  });

  // 2. One listener for every click on the page
  document.addEventListener("click", function (e) {
    if (typeof window.gtag !== "function") return;
    var el = e.target.closest("a, button");
    if (!el) return;
    var name = null;
    if (el.closest(".nav, .mobile-nav, .site-footer") && !el.classList.contains("header-cta")) name = "nav_click";
    else if (el.classList.contains("logo-tile")) name = "member_logo_click";
    else if (el.classList.contains("ig-card")) name = "recap_open";
    else if (el.matches(".chip")) name = "filter_click";
    else if (el.tagName === "A" || el.matches(".btn")) name = "cta_click";
    if (!name) return;
    var href = el.getAttribute("href") || "";
    var outbound = /^https?:/i.test(href) && el.hostname && el.hostname !== location.hostname;
    window.gtag("event", name, {
      cta_text: textOf(el),
      cta_section: sectionOf(el),
      link_url: href ? el.href : "",
      link_type: href ? (outbound ? "outbound" : "internal") : "button",
      page_name: page,
      transport_type: "beacon"
    });
  }, true);

  // 3. Opening video: plays muted on a loop. With "reduce motion" on, it stays on its cover photo.
  var v = document.querySelector(".hero-video video");
  if (v && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { v.removeAttribute("autoplay"); v.pause(); }
})();


/* =========================================================
   v16 — tabs ("Find your place" on Home): click or use the arrow keys
   ========================================================= */
(function () {
  "use strict";
  var LAI = (window.LAI = window.LAI || {});
  LAI.tabs = function (root) {
    if (!root) return;
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    function select(t, focus) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute("aria-selected", String(on));
        x.tabIndex = on ? 0 : -1;
        document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) t.focus();
      t.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t, false); });
      t.addEventListener("keydown", function (e) {
        var j = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : null;
        if (j === null) return;
        e.preventDefault();
        select(tabs[(j + tabs.length) % tabs.length], true);
      });
    });
  };
})();

/* ---------- Swipe rows: dots plus previous/next arrows under any [data-swipe] row.
   They only appear when the row actually scrolls sideways (phones and small tablets).
   Rows with data-loop never end: the cards are repeated before and after, and the row quietly
   jumps back to the real set whenever it reaches a copy, so swiping or tapping goes round and round. ---------- */
(function () {
  var ARROW = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function setup(row) {
    var loop = row.hasAttribute("data-loop");
    var bar = document.createElement("div"); bar.className = "swipe-ctrl";
    bar.innerHTML = '<div class="swipe-dots" aria-hidden="true"></div><div class="swipe-btns">' +
      '<button type="button" class="swipe-btn swipe-btn--prev" aria-label="Previous">' + ARROW + '</button>' +
      '<button type="button" class="swipe-btn swipe-btn--next" aria-label="Next">' + ARROW + '</button></div>';
    row.parentNode.insertBefore(bar, row.nextSibling);
    var dots = bar.querySelector(".swipe-dots"), prev = bar.querySelector(".swipe-btn--prev"), next = bar.querySelector(".swipe-btn--next");
    var current = 0, n = 0, looping = false, busy = false, settleTimer = null;

    function all() { return Array.prototype.filter.call(row.children, function (k) { return k.offsetWidth > 0; }); }
    function originals() { return Array.prototype.filter.call(row.children, function (k) { return !k.classList.contains("swipe-clone"); }); }
    function alignLeft(el) {
      var align = getComputedStyle(el).scrollSnapAlign;
      if (align.indexOf("center") > -1) return el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2;
      return el.offsetLeft - parseFloat(getComputedStyle(row).paddingLeft || 0);
    }
    function jump(left) { busy = true; row.scrollTo({ left: left, behavior: "instant" }); requestAnimationFrame(function () { busy = false; }); }

    function makeClones() {
      if (!loop || row.querySelector(".swipe-clone")) return;
      var orig = originals();
      function copy(el) {
        var c = el.cloneNode(true);
        c.classList.add("swipe-clone"); c.classList.remove("reveal"); c.classList.add("is-visible");
        c.setAttribute("aria-hidden", "true"); c.hidden = true;
        c.querySelectorAll("a, button, [tabindex]").forEach(function (x) { x.setAttribute("tabindex", "-1"); });
        return c;
      }
      var first = orig[0];
      orig.forEach(function (el) { row.insertBefore(copy(el), first); });
      orig.forEach(function (el) { row.appendChild(copy(el)); });
    }
    function setLooping(on) {
      looping = on;
      row.querySelectorAll(".swipe-clone").forEach(function (c) { c.hidden = !on; });
    }
    function build() {
      if (loop) setLooping(false);
      n = originals().filter(function (k) { return k.offsetWidth > 0; }).length;
      var overflow = row.scrollWidth > row.clientWidth + 4 && n > 1;
      bar.hidden = !overflow;
      dots.innerHTML = new Array(n + 1).join("<span></span>");
      if (loop && overflow) {
        setLooping(true);
        var k = all(); if (k[n]) jump(alignLeft(k[n]));
      }
      update();
    }
    function nearest() {
      var k = all(), rr = row.getBoundingClientRect(), centre = rr.left + rr.width / 2, best = 0, bestD = Infinity;
      for (var i = 0; i < k.length; i++) {
        var r = k[i].getBoundingClientRect(), align = getComputedStyle(k[i]).scrollSnapAlign;
        var d = align.indexOf("center") > -1 ? Math.abs(r.left + r.width / 2 - centre) : Math.abs(r.left - rr.left - parseFloat(getComputedStyle(row).paddingLeft || 0));
        if (d < bestD) { bestD = d; best = i; }
      }
      if (!looping) {
        if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 4) best = k.length - 1;
        if (row.scrollLeft <= 4) best = 0;
      }
      return best;
    }
    function update() {
      current = nearest();
      var shown = n ? ((current % n) + n) % n : 0;
      Array.prototype.forEach.call(dots.children, function (s, i) { s.classList.toggle("on", i === shown); });
      if (looping) { prev.disabled = false; next.disabled = false; }
      else { prev.disabled = current === 0; next.disabled = current >= all().length - 1; }
    }
    function settle() {
      if (!looping) return;
      var k = all(), i = nearest();
      if (i < n) jump(alignLeft(k[i + n]));
      else if (i >= 2 * n) jump(alignLeft(k[i - n]));
      update();
    }
    function go(i) {
      var k = all(); if (!k[i]) return;
      row.scrollTo({ left: alignLeft(k[i]), behavior: "smooth" });
    }
    prev.addEventListener("click", function () { go(current - 1); });
    next.addEventListener("click", function () { go(current + 1); });
    row.addEventListener("scroll", function () {
      if (busy) return;
      window.requestAnimationFrame(update);
      clearTimeout(settleTimer); settleTimer = setTimeout(settle, 140);
    }, { passive: true });
    var rt, lastW = window.innerWidth; window.addEventListener("resize", function () { if (window.innerWidth === lastW) return; lastW = window.innerWidth; clearTimeout(rt); rt = setTimeout(build, 150); });
    if (!loop) new MutationObserver(build).observe(row, { childList: true });
    makeClones();
    build();
    window.addEventListener("load", build);
    var auto = parseInt(row.getAttribute("data-autoplay"), 10);
    if (auto) {
      var paused = false, idle = 0;
      ["mouseenter", "focusin", "touchstart"].forEach(function (e) { row.addEventListener(e, function () { paused = true; idle = Date.now(); }, { passive: true }); });
      ["mouseleave", "focusout", "touchend"].forEach(function (e) { row.addEventListener(e, function () { paused = false; idle = Date.now(); }, { passive: true }); });
      [prev, next].forEach(function (b) { b.addEventListener("click", function () { idle = Date.now(); }); });
      setInterval(function () {
        if (paused || document.hidden || bar.hidden || Date.now() - idle < auto) return;
        var r = row.getBoundingClientRect(); if (r.bottom < 0 || r.top > window.innerHeight) return;
        go(current + 1);
      }, auto);
    }
  }
  function init() { document.querySelectorAll("[data-swipe]").forEach(setup); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

/* ---------- No single-word last lines: keep the last two words of every heading, paragraph, list item and caption
   together (a non-breaking space), so nothing ends with one word alone on a line, on any screen size.
   Also runs on cards that are added later (recaps, papers, series). ---------- */
(function () {
  var SEL = "h1, h2, h3, h4, p, li, figcaption, blockquote, .lead, .tool-how, .tool-what, .pc-led, .moment figcaption";
  function fix(el) {
    if (el.dataset.nw === "1" || el.closest(".site-header, script, style, .logo-tile")) return;
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), nodes = [], n;
    while ((n = walker.nextNode())) { if (!n.parentNode.closest("svg, script, style")) nodes.push(n); }
    var text = nodes.map(function (x) { return x.nodeValue; }).join("");
    var trimmed = text.replace(/\s+$/, "");
    if (trimmed.split(/\s+/).filter(Boolean).length < 4) { el.dataset.nw = "1"; return; }
    var pos = trimmed.lastIndexOf(" ");
    if (pos < 0) return;
    for (var i = 0, acc = 0; i < nodes.length; i++) {
      var len = nodes[i].nodeValue.length;
      if (pos < acc + len) { var v = nodes[i].nodeValue, k = pos - acc; nodes[i].nodeValue = v.slice(0, k) + " " + v.slice(k + 1); break; }
      acc += len;
    }
    el.dataset.nw = "1";
  }
  // Animated headlines split each word into its own little box. A non-breaking space between two boxes
  // is ignored by the browser, so it would break there anyway and leave the space as an indent on the next line.
  // Glue those two words into one unbreakable group instead.
  function glue(el) {
    el.querySelectorAll(".w").forEach(function (w) {
      var t = w.nextSibling, nx = t && t.nextSibling;
      if (!t || t.nodeType !== 3 || !/^\u00a0+$/.test(t.nodeValue) || !nx || w.parentNode.classList.contains("nw")) return;
      var g = document.createElement("span"); g.className = "nw";
      w.parentNode.insertBefore(g, w); g.appendChild(w); g.appendChild(t); g.appendChild(nx);
    });
  }
  function run(root) { (root || document).querySelectorAll(SEL).forEach(function (el) { fix(el); if (el.querySelector(".w")) glue(el); }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { run(); }); else run();
  var t; new MutationObserver(function () { clearTimeout(t); t = setTimeout(run, 60); }).observe(document.body || document.documentElement, { childList: true, subtree: true });
})();

/* Google Analytics: count clicks into the Luma calendar (Home and Happenings) and registrations Luma reports back.
   Same events as the previous site: luma_calendar_click and luma_registration. */
(function () {
  var frames = Array.prototype.slice.call(document.querySelectorAll(".calendar-frame iframe"));
  if (!frames.length || typeof gtag !== "function") return;
  var recentlySent = false;
  window.addEventListener("blur", function () {
    setTimeout(function () {
      if (frames.indexOf(document.activeElement) > -1 && !recentlySent) {
        recentlySent = true;
        gtag("event", "luma_calendar_click", { page_path: location.pathname });
        setTimeout(function () { recentlySent = false; }, 5000);
      }
    }, 0);
  });
  window.addEventListener("message", function (e) {
    var host = "";
    try { host = new URL(e.origin).hostname; } catch (err) { return; }
    if (host !== "lu.ma" && host !== "luma.com" && !/\.luma\.com$/.test(host)) return;
    var data = e.data || {};
    if (data.type === "luma:purchase") gtag("event", "luma_registration", { page_path: location.pathname });
  });
})();

/* ===== Registration and form tracking (v41) =====
   Works with the v15 block above, which tags links to Luma and the form with utm_source=lorong.ai
   (plus page and button details) and sends cta_click / nav_click.
   This block adds two clean event names that can be marked as key events in Google Analytics:
     luma_link_click     any click on a link to Luma (calendar or an event)
     get_involved_click  any click on a link to the Get involved form
   It also tags Luma links that appear later (cards drawn by script) with utm_source=lorong.ai.
   FORM_URL: leave empty to keep the links as they are. To send website visitors to a
   website-tagged form link (for example a FormSG pre-filled "Source" field), paste that link here. */
(function () {
  var FORM_URL = "";
  function parse(h) { try { return new URL(h, location.href); } catch (e) { return null; } }
  function isLuma(u) { return /(^|\.)(luma\.com|lu\.ma)$/i.test(u.hostname) && !/^\/embed\//.test(u.pathname); }
  function isForm(u) { return (/(^|\.)go\.gov\.sg$/i.test(u.hostname) && /lai-interestform/i.test(u.pathname)) || /(^|\.)form\.gov\.sg$/i.test(u.hostname) || (FORM_URL && u.href.split("?")[0] === FORM_URL.split("?")[0]); }
  function prep(a) {
    if (a.dataset.laiTracked) return;
    var u = parse(a.getAttribute("href")); if (!u) return;
    if (isLuma(u)) {
      if (!u.searchParams.has("utm_source")) { u.searchParams.set("utm_source", "lorong.ai"); u.searchParams.set("utm_medium", "website"); a.href = u.toString(); }
      a.dataset.laiTracked = "luma";
    } else if (isForm(u)) {
      if (FORM_URL) a.href = FORM_URL;
      a.dataset.laiTracked = "form";
    }
  }
  function prepAll(root) { (root || document).querySelectorAll("a[href]").forEach(prep); }
  prepAll();
  if ("MutationObserver" in window) {
    new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) { if (n.matches && n.matches("a[href]")) prep(n); prepAll(n); } }); }); })
      .observe(document.body, { childList: true, subtree: true });
  }
  function where(a) {
    if (a.closest("header, .site-header")) return "header";
    if (a.closest("footer, .site-footer")) return "footer";
    var s = a.closest("section[id]"); return s ? s.id : "page";
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]"); if (!a || typeof gtag !== "function") return;
    prep(a);
    var kind = a.dataset.laiTracked; if (!kind) return;
    gtag("event", kind === "luma" ? "luma_link_click" : "get_involved_click", {
      link_url: a.href.split("?")[0],
      link_text: (a.innerText || a.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim().slice(0, 80),
      link_location: where(a),
      page_path: location.pathname,
      transport_type: "beacon"
    });
  }, true);
})();
