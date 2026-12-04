(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Theme toggle (remembers choice; default dark) */
  var btn = document.getElementById("theme-toggle");
  var meta = document.querySelector('meta[name="theme-color"]');
  function sync() {
    var dark = root.classList.contains("dark");
    btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    if (meta) meta.setAttribute("content", dark ? "#0b1513" : "#f6fbf9");
  }
  btn.addEventListener("click", function () {
    var dark = root.classList.toggle("dark");
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
    sync();
  });
  sync();

  /* Footer year */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* Count-up */
  function countUp(el) {
    var end = parseInt(el.getAttribute("data-count"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    var dur = end > 1000 ? 1600 : 1400;
    var start = performance.now();
    (function tick(now) {
      var p = Math.min(1, (now - start) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }

  var targets = document.querySelectorAll(".reveal, .skill, [data-count]");
  if (!("IntersectionObserver" in window) || reduce) {
    targets.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }

  document.querySelectorAll("[data-count]").forEach(function (el) {
    el.textContent = "0" + (el.getAttribute("data-suffix") || "");
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      el.classList.add("is-visible");
      if (el.hasAttribute("data-count")) countUp(el);
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });

  targets.forEach(function (el) { io.observe(el); });
})();
