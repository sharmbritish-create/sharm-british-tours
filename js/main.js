/* Sharm British Tours - site behaviour. Your details live in js/config.js. */
(function () {
  "use strict";

  var S = window.SITE || {};

  /* ---------- Icons ---------- */
  var ICONS = {
    wa: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    telegram: '<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7z"/>',
    tripadvisor: '<circle cx="7" cy="13" r="4"/><circle cx="17" cy="13" r="4"/><circle cx="7" cy="13" r="1" fill="currentColor"/><circle cx="17" cy="13" r="1" fill="currentColor"/><path d="M3 8.5C5.5 6.5 8.7 5.5 12 5.5s6.5 1 9 3"/>',
    card: '<rect x="1" y="4" width="22" height="16" rx="2"/><path d="M1 10h22"/><path d="M5 15h4"/>',
    car: '<path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    passport: '<rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8 17h8"/>',
    star: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="currentColor" stroke="none"/>'
  };

  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      (ICONS[name] || "") + "</svg>";
  }

  function each(selector, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), fn);
  }

  function drawIcons(root) {
    Array.prototype.forEach.call((root || document).querySelectorAll("[data-icon]"), function (el) {
      el.innerHTML = icon(el.getAttribute("data-icon"));
    });
  }

  /* ---------- WhatsApp links ---------- */
  function waLink(message) {
    var number = String(S.whatsapp || "").replace(/\D/g, "");
    return "https://wa.me/" + number + (message ? "?text=" + encodeURIComponent(message) : "");
  }

  each("[data-wa]", function (a) {
    a.href = waLink(a.getAttribute("data-wa"));
    a.target = "_blank";
    a.rel = "noopener";
  });

  // Tour buttons: the message names the tour on the card.
  each("[data-wa-tour]", function (a) {
    var card = a.closest(".tour");
    var title = card ? card.querySelector("h3").textContent.trim() : "";
    a.href = waLink("Hello " + (S.name || "") + ", I would like the price and available dates for: " + title);
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ---------- Contact details ---------- */
  function contactItem(iconName, text, href) {
    var li = document.createElement("li");
    var ic = document.createElement("span");
    ic.className = "ic";
    ic.setAttribute("data-icon", iconName);
    li.appendChild(ic);
    var node = document.createElement(href ? "a" : "span");
    if (href) node.href = href;
    node.textContent = text;
    li.appendChild(node);
    return li;
  }

  each("[data-contact-list]", function (ul) {
    var phones = S.phones || [];
    if (S.whatsapp) {
      ul.appendChild(contactItem("wa", "WhatsApp " + (phones[0] || "+" + S.whatsapp), waLink("Hello " + (S.name || ""))));
    }
    phones.forEach(function (p) {
      ul.appendChild(contactItem("phone", p, "tel:" + p.replace(/[^\d+]/g, "")));
    });
    if (S.email) ul.appendChild(contactItem("mail", S.email, "mailto:" + S.email));
    (S.offices || []).forEach(function (o) {
      ul.appendChild(contactItem("pin", o));
    });
    drawIcons(ul);
  });

  /* ---------- Social icons ---------- */
  each("[data-social]", function (a) {
    var key = a.getAttribute("data-social");
    var url = key === "whatsapp" ? (S.whatsapp ? waLink("Hello " + (S.name || "")) : "") : S[key];
    if (!url) {
      a.parentNode.removeChild(a);
      return;
    }
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ---------- Reviews (only real ones, from config.js) ---------- */
  var reviews = S.reviews || [];
  var reviewList = document.getElementById("reviews-list");
  if (reviewList && reviews.length) {
    reviews.forEach(function (r) {
      var card = document.createElement("article");
      card.className = "review";
      var stars = document.createElement("div");
      stars.className = "stars";
      stars.setAttribute("aria-label", (r.stars || 5) + " out of 5 stars");
      for (var i = 0; i < (r.stars || 5); i++) {
        var s = document.createElement("span");
        s.className = "ic";
        s.setAttribute("data-icon", "star");
        stars.appendChild(s);
      }
      var p = document.createElement("p");
      p.textContent = "“" + (r.text || "") + "”";
      var who = document.createElement("footer");
      who.textContent = r.name || "";
      if (r.from) {
        var from = document.createElement("span");
        from.textContent = r.from;
        who.appendChild(from);
      }
      card.appendChild(stars);
      card.appendChild(p);
      card.appendChild(who);
      reviewList.appendChild(card);
    });
    document.getElementById("reviews").hidden = false;
  }

  drawIcons(document);

  /* ---------- Banner video: stop it for visitors who turned off motion ---------- */
  var heroVideo = document.querySelector(".hero-video");
  if (heroVideo && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroVideo.removeAttribute("autoplay");
    heroVideo.pause();
  }

  /* ---------- Year in footer ---------- */
  each("[data-year]", function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector(".menu-btn");
  function setMenu(open) {
    document.body.classList.toggle("nav-open", open);
    if (menuBtn) {
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
  }
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      setMenu(!document.body.classList.contains("nav-open"));
    });
  }
  each(".nav a", function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  /* ---------- Header shadow on scroll ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Tour filters (sharm.html) ---------- */
  var filters = document.querySelectorAll(".filter");
  Array.prototype.forEach.call(filters, function (btn) {
    btn.addEventListener("click", function () {
      var want = btn.getAttribute("data-filter");
      Array.prototype.forEach.call(filters, function (b) {
        var on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      each(".tour", function (card) {
        var cats = (card.getAttribute("data-cat") || "").split(" ");
        var show = want === "all" || cats.indexOf(want) !== -1;
        card.hidden = !show;
        if (show) {
          card.classList.remove("pop");
          void card.offsetWidth; // restart the animation
          card.classList.add("pop");
        }
      });
    });
  });

  /* =================================================================
     Motion and depth effects
     ================================================================= */
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Reveal on scroll ---------- */
  var revealTargets = document.querySelectorAll(
    ".section-head, .dest, .step, .feature, .gallery figure, .faq details, .cta, .tour, .note, " +
    ".prose > *, .about-card, .review, .filters, .lang-line"
  );
  Array.prototype.forEach.call(revealTargets, function (el) {
    var siblings = el.parentNode ? Array.prototype.filter.call(el.parentNode.children, function (c) {
      return c.tagName === el.tagName;
    }) : [];
    var i = Math.max(0, siblings.indexOf(el));
    el.style.setProperty("--rd", (i % 4) * 90 + "ms");
    el.classList.add("reveal");
  });
  if (!reduceMotion && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    Array.prototype.forEach.call(revealTargets, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(revealTargets, function (el) { el.classList.add("in"); });
  }

  /* ---------- 3D tilt on cards (mouse only) ---------- */
  if (finePointer && !reduceMotion) {
    each(".dest, .tour, .feature, .review", function (card) {
      var max = card.classList.contains("feature") ? 6 : 8;
      var frame = null;
      card.setAttribute("data-tilt", "");
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(function () {
          card.classList.add("tilting");
          card.style.transform = "perspective(900px) rotateX(" + ((0.5 - py) * max).toFixed(2) +
            "deg) rotateY(" + ((px - 0.5) * max).toFixed(2) + "deg) translateY(-6px)";
          card.style.setProperty("--gx", (px * 100).toFixed(1) + "%");
          card.style.setProperty("--gy", (py * 100).toFixed(1) + "%");
        });
      });
      card.addEventListener("pointerleave", function () {
        cancelAnimationFrame(frame);
        card.classList.remove("tilting");
        card.style.transform = "";
      });
    });

    /* Floating cards in the banner follow the mouse */
    var hero = document.querySelector(".hero");
    var stack = document.querySelector(".stack");
    if (hero && stack) {
      hero.addEventListener("pointermove", function (e) {
        var r = hero.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        stack.style.transform = "rotateY(" + (-16 + px * 16).toFixed(2) + "deg) rotateX(" + (8 - py * 12).toFixed(2) + "deg)";
      });
      hero.addEventListener("pointerleave", function () { stack.style.transform = ""; });
    }
  }

  /* ---------- Scroll: progress bar, banner depth, gallery depth ---------- */
  var bar = document.createElement("div");
  bar.className = "progress";
  document.body.appendChild(bar);

  var heroEl = document.querySelector(".hero");
  var heroBgEl = document.querySelector(".hero-bg");
  var heroInnerEl = document.querySelector(".hero-inner");
  var parallaxImgs = document.querySelectorAll("img[data-parallax]");
  var ticking = false;

  function onFrame() {
    ticking = false;
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
    if (reduceMotion) return;

    if (heroEl && heroBgEl && heroInnerEl) {
      var h = heroEl.offsetHeight;
      if (y < h) {
        heroBgEl.style.transform = "translate3d(0," + (y * 0.35).toFixed(1) + "px,0)";
        heroInnerEl.style.transform = "translate3d(0," + (y * 0.12).toFixed(1) + "px,0)";
        heroInnerEl.style.opacity = Math.max(0, 1 - y / (h * 0.85)).toFixed(3);
      }
    }

    var vh = window.innerHeight;
    Array.prototype.forEach.call(parallaxImgs, function (img) {
      var fig = img.parentNode;
      var r = fig.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      var extra = img.offsetHeight - fig.offsetHeight;
      img.style.transform = "translate3d(0," + (-extra * p).toFixed(1) + "px,0)";
    });
  }
  function requestFrame() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onFrame);
    }
  }
  window.addEventListener("scroll", requestFrame, { passive: true });
  window.addEventListener("resize", requestFrame);
  onFrame();

  /* ---------- Safety net: banner text is always visible after 2.5 s ---------- */
  setTimeout(function () {
    each(".anim", function (el) { el.classList.add("anim-done"); });
  }, 2500);

  /* ---------- Count-up numbers ---------- */
  each("[data-count]", function (el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (reduceMotion || !target) return;
    var steps = 30, n = 0;
    el.textContent = "0";
    setTimeout(function () {
      var timer = setInterval(function () {
        n++;
        var k = n / steps;
        el.textContent = n >= steps ? String(target) : Math.round(target * (1 - Math.pow(1 - k, 3)));
        if (n >= steps) clearInterval(timer);
      }, 40);
    }, 900);
  });
})();
