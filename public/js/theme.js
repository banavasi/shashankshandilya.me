/* Theme: this first part runs in <head> to avoid a flash. */
(() => {
  const de = document.documentElement, q = matchMedia("(prefers-color-scheme: dark)");
  let s = null;
  try { s = localStorage.getItem("theme"); } catch (e) { s = null; }
  de.classList.toggle("dark", s ? s === "dark" : q.matches);
})();
/* Toggle + "lattice" reveal: a diamond (rotated square, the kolam grid's own shape) opens from the toggle. */
function toggleTheme(e) {
  const de = document.documentElement, dark = !de.classList.contains("dark");
  const apply = () => { de.classList.toggle("dark", dark); try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (err) {}
    document.querySelectorAll(".toggle").forEach(b => { b.setAttribute("aria-pressed", String(dark)); b.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme"); }); };
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
  const r = e.currentTarget.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  const R = Math.max(x, innerWidth - x) + Math.max(y, innerHeight - y);
  const d = (k) => "polygon(" + x + "px " + (y - k) + "px," + (x + k) + "px " + y + "px," + x + "px " + (y + k) + "px," + (x - k) + "px " + y + "px)";
  document.startViewTransition(apply).ready.then(() =>
    de.animate({ clipPath: [d(0), d(R)] }, { duration: 560, easing: "cubic-bezier(.65,0,.35,1)", pseudoElement: "::view-transition-new(root)" }));
}
document.addEventListener("click", e => { const b = e.target.closest(".toggle"); if (b) toggleTheme({ currentTarget: b }); });
document.addEventListener("DOMContentLoaded", () => {
  const dark = document.documentElement.classList.contains("dark");
  document.querySelectorAll(".toggle").forEach(b => { b.setAttribute("aria-pressed", String(dark)); b.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme"); });
});
