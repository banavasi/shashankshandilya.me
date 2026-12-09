/* Row preview: follows the cursor on hover; pins beside the row on keyboard focus. Off on touch. */
(() => {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const pv = document.querySelector(".pv"); if (!pv) return;
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, cur = null;
  const W = () => pv.offsetWidth, H = () => pv.offsetHeight;
  const place = (x, y) => { tx = Math.min(x + 28, innerWidth - W() - 16); ty = Math.max(16, Math.min(y - H() / 2, innerHeight - H() - 16)); if (rm || !raf) { cx = tx; cy = ty; } tick(); };
  const tick = () => { cancelAnimationFrame(raf); cx += (tx - cx) * .22; cy += (ty - cy) * .22;
    pv.style.setProperty("--x", cx + "px"); pv.style.setProperty("--y", cy + "px");
    raf = (Math.abs(tx - cx) + Math.abs(ty - cy) > .5 && !rm) ? requestAnimationFrame(tick) : 0; };
  const fill = r => { if (cur === r) return; cur = r;
    const t = r.querySelector("template.pvc"); pv.replaceChildren(t ? t.content.cloneNode(true) : ""); };
  const show = r => { fill(r); pv.classList.add("on"); };
  const hide = () => { pv.classList.remove("on"); cur = null; };
  document.querySelectorAll(".prow, .chip").forEach(r => {
    r.addEventListener("pointerenter", e => { show(r); place(e.clientX, e.clientY); });
    r.addEventListener("pointermove", e => place(e.clientX, e.clientY));
    r.addEventListener("pointerleave", hide);
    r.addEventListener("focus", () => { const b = r.getBoundingClientRect(); show(r); place(b.left + Math.min(b.width * .55, 620), b.top + b.height / 2); });
    r.addEventListener("blur", hide);
  });
  addEventListener("scroll", hide, { passive: true });
  addEventListener("keydown", e => { if (e.key === "Escape") hide(); });
})();
