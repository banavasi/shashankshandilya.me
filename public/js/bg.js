/* Background art: circuit traces or constellation. Lazy, capped, reduced-motion safe. */
(function () {
  var canvas = document.querySelector(".bg-canvas");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  if (!ctx) return;
  var variant = canvas.getAttribute("data-art") === "constellation" ? "constellation" : "traces";
  var reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  var lineRGB = "20,22,26", nodeRGB = "20,22,26", accentRGB = "11,122,91";
  var W = 0, H = 0, raf = 0, last = 0, running = false, booted = false;
  var STEP = 18, MAX_TRACES = 40;
  var traces = [], nodes = [], pointer = { x: -9999, y: -9999, active: false };
  var DIRS = [[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];
  function triplet(name, fallback) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    if (!v) return fallback;
    var p = v.split(/\s+/);
    return p.length >= 3 ? p[0] + "," + p[1] + "," + p[2] : fallback;
  }
  function readColors() {
    lineRGB = triplet("--art-line", lineRGB);
    nodeRGB = triplet("--art-node", nodeRGB);
    accentRGB = triplet("--art-accent", accentRGB);
  }
  function rgba(rgb, a) { return "rgba(" + rgb + "," + a + ")"; }
  function centerFade(x) {
    if (W < 720) return 1;
    var t = x / W;
    return t > 0.3 && t < 0.7 ? 0.45 : 1;
  }
  function spawnTrace(seedFull) {
    var edge = Math.floor(Math.random() * 3);
    var x, y, dir;
    if (edge === 0) { x = 0; y = Math.floor(Math.random() * (H / STEP)) * STEP; dir = Math.random() < 0.5 ? 0 : (Math.random() < 0.5 ? 1 : 7); }
    else if (edge === 1) { x = W; y = Math.floor(Math.random() * (H / STEP)) * STEP; dir = Math.random() < 0.5 ? 4 : (Math.random() < 0.5 ? 3 : 5); }
    else { x = Math.floor(Math.random() * (W / STEP)) * STEP; y = H; dir = Math.random() < 0.5 ? 6 : (Math.random() < 0.5 ? 5 : 7); }
    var steps = seedFull ? 18 + Math.floor(Math.random() * 24) : 18 + Math.floor(Math.random() * 24);
    var tr = { pts: [{ x: x, y: y }], dir: dir, left: steps, done: false, age: 0, alpha: 0.06 + Math.random() * 0.08, pulse: Math.random() < 0.22, pulseT: Math.random() };
    if (seedFull) {
      while (tr.left > 0) stepTrace(tr);
      tr.done = true;
    }
    traces.push(tr);
  }
  function stepTrace(tr) {
    if (Math.random() < 0.18) tr.dir = (tr.dir + (Math.random() < 0.5 ? 1 : 7)) % 8;
    else if (Math.random() < 0.05) tr.dir = (tr.dir + (Math.random() < 0.5 ? 2 : 6)) % 8;
    var d = DIRS[tr.dir];
    var lastPt = tr.pts[tr.pts.length - 1];
    var nx = lastPt.x + d[0] * STEP, ny = lastPt.y + d[1] * STEP;
    if (nx < -STEP || nx > W + STEP || ny < -STEP || ny > H + STEP) { tr.done = true; tr.left = 0; return; }
    tr.pts.push({ x: nx, y: ny });
    tr.left--;
    if (tr.left <= 0) tr.done = true;
  }
  function drawTraces(advance) {
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1;
    var i, j, tr, p;
    for (i = traces.length - 1; i >= 0; i--) {
      tr = traces[i];
      if (advance && !reducedMq.matches) {
        if (!tr.done) stepTrace(tr);
        else {
          tr.age++;
          if (tr.age > 260) tr.alpha -= 0.0015;
        }
        if (tr.alpha <= 0.01 || tr.pts.length < 2) { traces.splice(i, 1); continue; }
      }
      ctx.strokeStyle = rgba(lineRGB, 1);
      ctx.beginPath();
      for (j = 0; j < tr.pts.length; j++) {
        p = tr.pts[j];
        if (j === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      }
      ctx.globalAlpha = tr.alpha * centerFade(tr.pts[Math.floor(tr.pts.length / 2)].x);
      ctx.stroke();
      ctx.globalAlpha = 1;
      if (tr.done && tr.pts.length) {
        p = tr.pts[tr.pts.length - 1];
        ctx.strokeStyle = rgba(nodeRGB, Math.min(0.35, tr.alpha * 2.4) * centerFade(p.x));
        ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, 6.2832); ctx.stroke();
      }
      if (tr.pulse && tr.pts.length > 3) {
        if (advance && !reducedMq.matches) tr.pulseT = (tr.pulseT + 0.004) % 1;
        var idx = Math.floor(tr.pulseT * (tr.pts.length - 1));
        p = tr.pts[idx];
        ctx.fillStyle = rgba(accentRGB, 0.25 * centerFade(p.x));
        ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, 6.2832); ctx.fill();
      }
    }
    if (advance && !reducedMq.matches) {
      while (traces.length < 14) spawnTrace(false);
      if (traces.length < MAX_TRACES && Math.random() < 0.12) spawnTrace(false);
    }
  }
  function initNodes() {
    nodes = [];
    var count = W < 720 ? 18 : 36;
    for (var i = 0; i < count; i++) {
      nodes.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22 });
    }
  }
  function drawConstellation(advance) {
    ctx.clearRect(0, 0, W, H);
    var i, j, a, b, dx, dy, dist;
    for (i = 0; i < nodes.length; i++) {
      a = nodes[i];
      if (advance && !reducedMq.matches) {
        if (pointer.active) {
          dx = a.x - pointer.x; dy = a.y - pointer.y; dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > 0 && dist < 120) { a.vx += (dx / dist) * 0.012; a.vy += (dy / dist) * 0.012; }
        }
        a.vx *= 0.995; a.vy *= 0.995;
        if (Math.abs(a.vx) < 0.05) a.vx += (Math.random() - 0.5) * 0.01;
        if (Math.abs(a.vy) < 0.05) a.vy += (Math.random() - 0.5) * 0.01;
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0) a.x = W; if (a.x > W) a.x = 0;
        if (a.y < 0) a.y = H; if (a.y > H) a.y = 0;
      }
    }
    ctx.lineWidth = 1;
    for (i = 0; i < nodes.length; i++) for (j = i + 1; j < nodes.length; j++) {
      a = nodes[i]; b = nodes[j]; dx = a.x - b.x; dy = a.y - b.y; dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 140) {
        ctx.strokeStyle = rgba(lineRGB, 1);
        ctx.globalAlpha = (1 - dist / 140) * 0.14 * centerFade(a.x);
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    for (i = 0; i < nodes.length; i++) {
      a = nodes[i];
      ctx.fillStyle = rgba(nodeRGB, 0.22 * centerFade(a.x));
      ctx.beginPath(); ctx.arc(a.x, a.y, 1.6, 0, 6.2832); ctx.fill();
    }
  }
  function draw(advance) { if (variant === "constellation") drawConstellation(advance); else drawTraces(advance); }
  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (variant === "constellation") { if (!nodes.length) initNodes(); }
    else if (!traces.length) { for (var i = 0; i < 12; i++) spawnTrace(true); }
    draw(false);
  }
  function loop(ts) {
    if (!running) return;
    if (ts - last >= 34) { last = ts; draw(true); }
    raf = requestAnimationFrame(loop);
  }
  function startAnim() {
    if (running) return;
    if (reducedMq.matches || document.hidden) { draw(false); return; }
    running = true; last = 0; raf = requestAnimationFrame(loop);
  }
  function stopAnim() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
  function boot() {
    if (booted) return;
    booted = true;
    readColors(); resize();
    canvas.classList.add("is-ready");
    if (reducedMq.matches) { draw(false); return; }
    startAnim();
  }
  var resizeTimer = 0;
  window.addEventListener("resize", function () { clearTimeout(resizeTimer); resizeTimer = setTimeout(function () { resize(); if (!running && !reducedMq.matches && !document.hidden) startAnim(); }, 150); });
  document.addEventListener("visibilitychange", function () { if (document.hidden) stopAnim(); else startAnim(); });
  window.addEventListener("beforeprint", function () { stopAnim(); });
  window.addEventListener("afterprint", function () { startAnim(); });
  if (reducedMq.addEventListener) reducedMq.addEventListener("change", function () { stopAnim(); draw(false); startAnim(); });
  if (window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", function (e) { pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true; }, { passive: true });
  }
  new MutationObserver(function () { readColors(); draw(false); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  function schedule() {
    if ("requestIdleCallback" in window) window.requestIdleCallback(function () { boot(); }, { timeout: 1200 });
    else setTimeout(boot, 350);
  }
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule);
})();
