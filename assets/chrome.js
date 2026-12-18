(function () {
  document.documentElement.classList.add("js");

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var observer = null;

  function revealAll(scope) {
    (scope || document).querySelectorAll("[data-reveal]").forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  function observe(scope) {
    var root = scope || document;
    if (reduce.matches || !("IntersectionObserver" in window)) {
      revealAll(root);
      return;
    }

    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      }, { rootMargin: "0px 0px -10% 0px", threshold: 0.1 });
    }

    root.querySelectorAll("[data-reveal]:not(.is-visible)").forEach(function (el) {
      observer.observe(el);
    });
  }

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  observe(document);
  window.FRSMotion = { observe: observe, revealAll: revealAll };
})();
