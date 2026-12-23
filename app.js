(function () {
  "use strict";

  var header = document.getElementById("siteHeader");
  var toast = document.getElementById("toast");
  var toastTimer = null;

  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("show");
    }, 4200);
  }

  // Let the normal download start, then explain the next step for Android.
  document.querySelectorAll("[data-install]").forEach(function (link) {
    link.addEventListener("click", function () {
      showToast("Download starting. Open AdVoid.apk to install it.");
    });
  });

  document.querySelectorAll("[data-year]").forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });
})();
