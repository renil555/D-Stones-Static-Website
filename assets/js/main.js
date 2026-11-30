(function () {
  "use strict";

  /* ---------- Shared navbar & footer ---------- */
  function load(id, url) {
    var host = document.getElementById(id);
    if (!host) return Promise.resolve();
    return fetch(url)
      .then(function (res) { return res.text(); })
      .then(function (html) { host.innerHTML = html; })
      .catch(function () { /* keep page usable if a partial fails */ });
  }

  Promise.all([load("navbar", "navbar.html"), load("footer", "footer.html")]).then(function () {
    initNav();
    var year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
  });

  function initNav() {
    var nav = document.getElementById("siteNav");
    if (!nav) return;
    var toggle = document.getElementById("siteNavToggle");

    // Highlight the current page
    var page = location.pathname.split("/").pop().replace(".html", "") || "index";
    if (page === "productdesc") page = "product";
    var current = nav.querySelector('[data-nav="' + page + '"]');
    if (current) current.classList.add("is-active");

    // Mobile menu
    if (toggle) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        toggle.innerHTML = open ? '<i class="bi bi-x-lg" aria-hidden="true"></i>' : '<i class="bi bi-list" aria-hidden="true"></i>';
      });
      nav.querySelectorAll(".site-nav__links a").forEach(function (a) {
        a.addEventListener("click", function () {
          if (nav.classList.contains("is-open")) toggle.click();
        });
      });
    }

    // Solid background once the page scrolls
    function onScroll() { nav.classList.toggle("is-solid", window.scrollY > 40); }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Back to top ---------- */
  var topBtn = document.getElementById("scrollToTopBtn");
  if (topBtn) {
    window.addEventListener("scroll", function () {
      topBtn.classList.toggle("is-visible", window.scrollY > 400);
    }, { passive: true });
    topBtn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  /* ---------- Product detail: show the requested product ---------- */
  var pdRoot = document.querySelector(".pd-root");
  if (pdRoot) {
    var key = new URLSearchParams(location.search).get("category");
    var target = key && document.getElementById(key + "-section");
    if (target) {
      target.classList.add("is-active");
      var t = target.getAttribute("data-title");
      if (t) document.title = t + " — D Stones";
    } else {
      pdRoot.classList.add("pd-all");
    }
  }

  /* ---------- Project gallery filters ---------- */
  var filters = document.querySelectorAll("[data-filter]");
  var lightbox = null;
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      filters.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      document.querySelectorAll(".masonry__item").forEach(function (item) {
        var show = f === "all" || item.getAttribute("data-cat") === f;
        item.classList.toggle("is-hidden", !show);
        item.classList.toggle("glightbox", show);
      });
      if (lightbox) lightbox.reload();
    });
  });

  /* ---------- Page load ---------- */
  window.addEventListener("load", function () {
    var loader = document.getElementById("loader");
    if (loader) loader.classList.add("is-done");

    if (window.AOS) AOS.init({ once: true, duration: 900, easing: "ease-out-cubic", offset: 60 });

    if (window.GLightbox) {
      lightbox = GLightbox({ selector: ".glightbox", touchNavigation: true, loop: true, zoomable: true, download: false });
    }
  });
})();
