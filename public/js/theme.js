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
  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    function sync() { btn.setAttribute("aria-pressed", effectiveDark() ? "true" : "false"); }
    sync();
    btn.addEventListener("click", function () {
      var next = effectiveDark() ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) {}
      sync();
    });
  });
})();
