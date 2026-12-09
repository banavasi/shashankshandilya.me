(function () {
  var canvas = document.querySelector(".bg-canvas");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  if (!ctx) return;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var color = "#1a1a18";
  var w = 0, h = 0, raf = 0, last = 0, running = false, start = 0;
  var GAP = 38, FPS_MS = 34;
  function readColor() {
    var v = getComputedStyle(document.documentElement).getPropertyValue("--bg-dot").trim();
    if (v) color = v;
  }
  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reduced.matches) draw(0);
  }
  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = color; ctx.globalAlpha = 0.09;
    var off = reduced.matches ? 0 : (t / 90);
    for (var x = GAP / 2; x < w; x += GAP) {
      for (var y = GAP / 2; y < h; y += GAP) {
        var dx = Math.sin((y + off * 8) * 0.02) * 3;
        var dy = Math.cos((x + off * 6) * 0.02) * 3;
        ctx.beginPath(); ctx.arc(x + dx, y + dy, 1.1, 0, 6.2832); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }
  function loop(ts) {
    if (!running) return;
    if (!start) start = ts;
    if (ts - last >= FPS_MS) { last = ts; draw(ts - start); }
    raf = requestAnimationFrame(loop);
  }
  function startAnim() {
    if (running || reduced.matches || document.hidden) { if (reduced.matches) draw(0); return; }
    running = true; last = 0; start = 0; raf = requestAnimationFrame(loop);
  }
  function stopAnim() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
  var timer = 0;
  window.addEventListener("resize", function () {
    clearTimeout(timer); timer = setTimeout(resize, 150);
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stopAnim(); else startAnim();
  });
  window.addEventListener("beforeprint", stopAnim);
  window.addEventListener("afterprint", startAnim);
  if (reduced.addEventListener) reduced.addEventListener("change", function () {
    stopAnim(); draw(0); startAnim();
  });
  new MutationObserver(function () { readColor(); if (reduced.matches || !running) draw(0); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  readColor(); resize(); startAnim();
})();
