/* ==========================================================
   main.js : comportement du site
   Utilise : config.js (prix, lien) + GSAP / ScrollTrigger
   ========================================================== */
(function () {
  "use strict";

  var cfg = window.SITE_CONFIG || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- 1. Prix, lien de paiement, marque ---------- */
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0") + "\u00A0" + (cfg.currency || "FCFA"); }

  $$("[data-pay]").forEach(function (a) {
    if (cfg.paymentUrl) { a.href = cfg.paymentUrl; a.target = "_blank"; a.rel = "noopener"; }
  });
  $$("[data-price-now]").forEach(function (e) { e.textContent = fmt(cfg.priceNow); });
  $$("[data-price-old]").forEach(function (e) { e.textContent = fmt(cfg.priceOld); });
  $$("[data-discount]").forEach(function (e) {
    e.textContent = Math.round((1 - cfg.priceNow / cfg.priceOld) * 100);
  });
  $$("[data-brand]").forEach(function (e) { if (cfg.brand) e.textContent = cfg.brand; });

  /* ---------- 2. Accordéons (FAQ + sommaire) ---------- */
  $$("[data-accordion]").forEach(function (group) {
    $$(".acc-btn", group).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var panel = document.getElementById(btn.getAttribute("aria-controls"));
        var open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!open));
        panel.classList.toggle("open", !open);
      });
    });
  });

  /* ---------- 3. Défilement infini des acheteurs ---------- */
  var track = $(".marquee-track");
  if (track) {
    Array.prototype.slice.call(track.children).forEach(function (li) {
      var c = li.cloneNode(true);
      c.setAttribute("aria-hidden", "true");
      track.appendChild(c);
    });
  }

  /* ---------- 4. En-tête et barre d'achat fixe ---------- */
  var header = $(".site-header");
  var sticky = $("#sticky-cta");
  var hero = $("#hero");
  var offer = $("#offre");
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 40);
    var pastHero = hero && window.scrollY > hero.offsetHeight - 120;
    var atOffer = offer && offer.getBoundingClientRect().top < window.innerHeight * 0.6;
    sticky.classList.toggle("show", pastHero && !atOffer);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 5. Effets GSAP ---------- */
  if (typeof gsap === "undefined" || reduceMotion) { return; }
  if (typeof ScrollTrigger !== "undefined") { gsap.registerPlugin(ScrollTrigger); }

  // Entrée du hero, élément par élément
  gsap.from("[data-hero]", { y: 36, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.12, delay: 0.1 });

  if (typeof ScrollTrigger === "undefined") { return; }

  // Barre de progression de lecture
  gsap.to("#progress-bar", {
    scaleX: 1, ease: "none",
    scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 }
  });

  // Apparition au défilement (par groupes, avec décalage)
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 88%",
    once: true,
    onEnter: function (els) {
      gsap.from(els, { y: 44, opacity: 0, duration: 0.85, ease: "power3.out", stagger: 0.12, clearProps: "transform,opacity" });
    }
  });

  // Compteurs animés
  $$("[data-count]").forEach(function (el) {
    var end = parseInt(el.getAttribute("data-count"), 10);
    var obj = { v: 0 };
    ScrollTrigger.create({
      trigger: el, start: "top 90%", once: true,
      onEnter: function () {
        gsap.to(obj, { v: end, duration: 1.6, ease: "power2.out", onUpdate: function () { el.textContent = Math.round(obj.v); } });
      }
    });
    el.textContent = "0";
  });

  // Effet de profondeur (parallaxe) sur la couverture
  gsap.to("#cover-wrap", {
    yPercent: -8, ease: "none",
    scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true }
  });

  // Inclinaison 3D de la couverture à la souris (appareils avec souris)
  var wrap = $("#cover-wrap");
  if (wrap && window.matchMedia("(hover: hover)").matches) {
    var rx = gsap.quickTo(wrap, "rotationX", { duration: 0.5, ease: "power2.out" });
    var ry = gsap.quickTo(wrap, "rotationY", { duration: 0.5, ease: "power2.out" });
    var zone = $(".hero-visual");
    zone.addEventListener("mousemove", function (e) {
      var r = zone.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 16);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 12);
    });
    zone.addEventListener("mouseleave", function () { rx(0); ry(0); });
  }
})();
