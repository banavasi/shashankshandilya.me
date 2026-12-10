/* Theme (v3 rev 4): no-flash init, toggle, tiny keyboard shortcuts. Type is locked to A (JetBrains Mono + Geist); there is no ?type switch.
   Default theme is DARK unless the visitor explicitly chose one (stored "theme") or passes ?theme=light|dark.
   Shortcuts (ignored in inputs or with modifiers): t = toggle theme; g then h/p/a/r = home/projects/apps/resume. */
(() => {
  const de = document.documentElement, Q = new URLSearchParams(location.search), p = Q.get("theme");
  let saved = null; try { saved = localStorage.getItem("theme"); } catch (e) {}
  const s = p === "light" || p === "dark" ? p : saved === "light" || saved === "dark" ? saved : "dark";
  de.classList.toggle("dark", s === "dark");
  const sync = () => document.querySelectorAll(".toggle").forEach(b => { const d = de.classList.contains("dark"); b.setAttribute("aria-pressed", d); b.setAttribute("aria-label", d ? "Switch to light theme" : "Switch to dark theme"); });
  addEventListener("DOMContentLoaded", sync);
  const flip = () => { const go = () => { de.classList.toggle("dark"); try { localStorage.setItem("theme", de.classList.contains("dark") ? "dark" : "light"); } catch (e) {} sync(); };
    document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches ? document.startViewTransition(go) : go(); };
  addEventListener("click", e => { if (e.target.closest(".toggle")) flip(); });
  let g = 0; const to = { h: "index.html", p: "projects.html", a: "apps.html", r: "resume.html" };
  addEventListener("keydown", e => {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
    const k = e.key.toLowerCase();
    if (g && to[k]) { g = 0; location.href = to[k] + location.search; return; }
    g = 0; if (k === "t") flip(); else if (k === "g") { g = 1; setTimeout(() => g = 0, 1200); }
  });
})();
