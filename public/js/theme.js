(function () {
  var stored = null;
  try { stored = localStorage.getItem("theme"); } catch (e) { stored = null; }
  if (stored === "light" || stored === "dark") {
    document.documentElement.dataset.theme = stored;
  }
  function effectiveDark() {
    var t = document.documentElement.dataset.theme;
    if (t === "dark") return true;
    if (t === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function applyTheme(next) {
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  }
  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    function sync() {
      var dark = effectiveDark();
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    }
    sync();
    btn.addEventListener("click", function (event) {
      var next = effectiveDark() ? "light" : "dark";
      var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || !document.startViewTransition) {
        applyTheme(next);
        sync();
        return;
      }
      var rect = btn.getBoundingClientRect();
      var x = event && typeof event.clientX === "number" && event.clientX > 0 ? event.clientX : rect.left + rect.width / 2;
      var y = event && typeof event.clientY === "number" && event.clientY > 0 ? event.clientY : rect.top + rect.height / 2;
      var radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      var root = document.documentElement;
      root.classList.add("theme-switching");
      root.style.setProperty("--theme-x", x + "px");
      root.style.setProperty("--theme-y", y + "px");
      root.style.setProperty("--theme-r", radius + "px");
      var transition;
      try {
        transition = document.startViewTransition(function () {
          applyTheme(next);
          sync();
        });
      } catch (e) {
        root.classList.remove("theme-switching");
        applyTheme(next);
        sync();
        return;
      }
      if (transition && transition.ready && typeof transition.ready.then === "function") {
        transition.ready.then(function () {
          var anim = root.animate(
            { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + radius + "px at " + x + "px " + y + "px)"] },
            { duration: 500, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
          );
          if (anim && anim.finished && typeof anim.finished.then === "function") {
            anim.finished.then(cleanup, cleanup);
          } else {
            setTimeout(cleanup, 550);
          }
        }, cleanup);
      } else {
        setTimeout(cleanup, 550);
      }
      if (transition && transition.finished && typeof transition.finished.then === "function") {
        transition.finished.then(cleanup, cleanup);
      }
      var cleaned = false;
      function cleanup() {
        if (cleaned) return;
        cleaned = true;
        root.classList.remove("theme-switching");
      }
    });
  });
})();
