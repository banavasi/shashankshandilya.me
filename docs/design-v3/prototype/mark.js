/* Logo: replay the draw-in on hover or keyboard focus. Needs the masked mark markup (mk-s strokes). */
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll("svg.mark").forEach(m => {
    if (!m.querySelector(".mk-s")) return;
    const t = m.closest("a") || m, play = () => {
      const a = m.getAnimations({ subtree: true }).filter(x => x.animationName); // draw-in only, not the hover nod transition
      if (a.some(x => x.playState === "running")) return; // let a draw finish before replaying
      a.forEach(x => { x.currentTime = 0; x.play(); });
    };
    t.addEventListener("pointerenter", play); t.addEventListener("focus", play);
  });
})();
