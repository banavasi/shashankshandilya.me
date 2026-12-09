/* Resume timeline: live durations, rail drawn on scroll (IntersectionObserver), active entry. */
(() => {
  const z = document.querySelector(".tl-zone"); if (!z) return;
  const now = new Date(), P = s => s.split("-").map(Number);
  z.querySelectorAll("[data-from]").forEach(e => {
    const a = P(e.dataset.from), b = e.dataset.to ? P(e.dataset.to) : [now.getFullYear(), now.getMonth() + 1];
    const m = a[1] && b[1] ? (b[0] - a[0]) * 12 + b[1] - a[1] : (b[0] - a[0]) * 12;
    if (m > 0) e.textContent = (e.dataset.approx ? "≈ " : "") + (m < 12 ? m + " mo" : (m / 12 | 0) + " yr" + (m % 12 ? " " + m % 12 + " mo" : ""));
  });
  document.querySelectorAll("[data-print]").forEach(b => b.addEventListener("click", () => print()));
  const L = [...z.querySelectorAll(".tl>li,.tl-edu>li")], S = (k, v) => z.style.setProperty(k, v + "px");
  const cy = l => l.offsetTop + parseFloat(getComputedStyle(l).fontSize) * .5 + (l.classList.contains("sub") ? 3.5 : 4.5);
  const t = cy(L[0]), len = cy(L[L.length - 1]) - t;
  S("--t", t); S("--len", len);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !window.IntersectionObserver) { z.classList.add("all"); S("--h", len); L.forEach(l => l.classList.add("in")); return; }
  z.classList.add("tl-js");
  const seen = new IntersectionObserver(es => es.forEach(e => {
    if (e.boundingClientRect.top < innerHeight * .66 && !e.target.classList.contains("in")) {
      e.target.classList.add("in"); S("--h", Math.max(parseFloat(z.style.getPropertyValue("--h")) || 0, cy(e.target) - t));
    }
  }), { rootMargin: "0px 0px -30% 0px" });
  const act = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("active", e.isIntersecting)), { rootMargin: "-40% 0px -52% 0px" });
  L.forEach(l => { seen.observe(l); act.observe(l); });
})();
