/* Background art, one mode per page, chosen by data-art on the canvas:
     trees    (home)      plum-style twigs rooted on all four edges; every tree has its own seed, start delay,
                          growth speed and shape, so the trees grow separately and uniquely
     dots     (about)     tiny dots in a loose organic field around the margins, appearing one by one
     circuit  (resume)    sweatshirt-style circuit traces from all edges: straight runs, 90 and 45 degree turns,
                          small hollow pads at the ends, drawn in progressively
     grid     (apps)      faint dot grid that shimmers very slowly (static under reduced motion)
     none     (projects)  no background art; the Projects page has its own chip traces (traces.js)
   Tree technique adapted from ArtPlum.vue in antfu/antfu.me (MIT License, (c) Anthony Fu):
   https://github.com/antfu/antfu.me/blob/main/src/components/ArtPlum.vue
   Plain JS, no deps.
   Same size everywhere: segment length, stroke, dot radius and pad size are fixed CSS pixels. The canvas backing
   store is scaled by devicePixelRatio and everything is drawn in CSS pixels; nothing scales with viewport width.
   Text column (data-clear, default "main"): kept clear on wide screens. On narrow screens, where it covers the
   whole width, art may pass faintly behind the text. Top and bottom bands (within ~110px of the top or bottom
   edge) are open on every screen, so art can start on the top and bottom edges across the whole width.
   Growth is driven by a clock that only advances while the page is visible and catches up at most a few ticks per
   animation frame, so a hidden tab never jumps ahead; a restore from the back/forward cache starts again.
   Reduced motion and ?static draw a finished, random frame at once. ?seed=n repeats a layout.
   Markup: <canvas class="kolam" aria-hidden="true" data-art="trees" data-clear="main"></canvas> */
(() => {
  const c = document.querySelector("canvas.kolam");
  if (!c || !c.getContext) return;
  const mode = c.dataset.art || "trees";
  if (mode === "none") return;
  const x = c.getContext("2d"), de = document.documentElement, q = new URLSearchParams(location.search);
  const still = q.has("static") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const seedParam = q.get("seed");
  const seed0 = seedParam !== null && seedParam !== "" ? (+seedParam >>> 0) : ((Math.random() * 4294967296) >>> 0);
  const PI = Math.PI, R15 = PI / 12;
  const prng = s => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const css = k => getComputedStyle(de).getPropertyValue(k).trim();
  let W = 0, H = 0, A = 0, B = 0, narrow = false, dpr = 1, ink = "";
  let clock = 0, last = 0, raf = 0, running = false;

  // ---------- shared geometry ----------
  function measure() {
    dpr = Math.min(devicePixelRatio || 1, 3);
    W = c.clientWidth || innerWidth; H = c.clientHeight || innerHeight;
    c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const e = document.querySelector(c.dataset.clear || "main") || de, r = e.getBoundingClientRect(), s = getComputedStyle(e), m = W < 720 ? 3 : 8;
    A = r.left + (parseFloat(s.paddingLeft) || 0) - m; B = r.right - (parseFloat(s.paddingRight) || 0) + m;
    narrow = Math.min(Math.max(A, 0), Math.max(W - B, 0)) < 48;
    ink = css("--art-line") || "rgba(22,22,21,.10)";
  }
  const inColumn = px => px > A && px < B;
  const BAND = 110;          // top and bottom bands that are open across the full width
  const GHOST = 0.7;         // share of the line colour for art behind text on narrow screens
  // how strongly art may show at a point: 1 in free space, GHOST faintly behind text on narrow screens, 0 = not allowed
  function allow(px, py) {
    if (!inColumn(px)) return 1;
    if (py < BAND || py > H - BAND) return narrow ? GHOST : 0.85;
    return narrow ? GHOST : 0;
  }

  // ---------- record of what is on the canvas, so a theme change can repaint it ----------
  const ops = [];   // {k:"l",a:[x1,y1,x2,y2,al]} | {k:"d",a:[x,y,r,al]} | {k:"p",a:[pts...,al]} | {k:"o",a:[x,y,r,al]}
  function paintOp(o) {
    const a = o.a;
    if (o.k === "l") { x.globalAlpha = a[4]; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(a[2], a[3]); x.stroke(); }
    else if (o.k === "d") { x.globalAlpha = a[3]; x.beginPath(); x.arc(a[0], a[1], a[2], 0, 2 * PI); x.fill(); }
    else if (o.k === "o") { x.globalAlpha = a[3]; x.beginPath(); x.arc(a[0], a[1], a[2], 0, 2 * PI); x.stroke(); }
    else if (o.k === "p") {
      x.globalAlpha = a[a.length - 1]; x.beginPath(); x.moveTo(a[0], a[1]);
      for (let i = 2; i < a.length - 1; i += 2) x.lineTo(a[i], a[i + 1]);
      x.stroke();
    }
    x.globalAlpha = 1;
  }
  function repaint() {
    x.clearRect(0, 0, W, H);
    ink = css("--art-line") || "rgba(22,22,21,.10)";
    x.strokeStyle = ink; x.fillStyle = ink;
    for (const o of ops) paintOp(o);
    if (gridDirty) drawGrid(performance.now());
  }
  function add(o) { ops.push(o); paintOp(o); }

  // =====================================================================
  // TREES
  // =====================================================================
  const SEG = 8.1;             // segment length is random up to ~8px (about 35% larger than the earlier 6px)
  const STROKE = 1.05;         // stroke width in CSS px (was 0.8)
  const trees = [];

  function treeRoots() {
    const pick = prng(seed0 ^ 0x9e3779b9);
    const list = [];
    const mk = (side, px, py, a) => list.push({ side, px, py, a });
    // left and right edges: 2 trees each, spread over the height
    for (const side of ["L", "R"]) {
      const ex = side === "L" ? -3 : W + 3;
      for (let i = 0; i < 2; i++) {
        const py = H * (0.08 + (i + pick() * 0.8) * 0.42);
        const down = pick() < 0.5, lean = 0.25 + pick() * 0.5;
        const a = side === "L" ? (down ? PI / 2 - lean : -PI / 2 + lean) : (down ? PI / 2 + lean : -PI / 2 - lean);
        mk(side, ex, py, a);
      }
    }
    // top and bottom edges: 2 trees each across the whole width (top and bottom bands are open)
    for (const top of [true, false]) {
      const ey = top ? -3 : H + 3;
      for (let i = 0; i < 2; i++) {
        const px = W * (0.08 + (i + pick() * 0.8) * 0.42);
        const dirIn = top ? PI / 2 : -PI / 2;              // straight into the page
        const tilt = (pick() - 0.5) * 0.9;                  // +/- ~26 degrees
        mk(top ? "T" : "B", px, ey, dirIn + tilt);
      }
    }
    // build the trees, each with its own seed, delay, speed and shape
    list.forEach((r, i) => {
      const seed = (seed0 + Math.imul(i + 1, 0x85ebca6b)) >>> 0;
      const rnd = prng(seed);
      const t = {
        ...r, rnd, seed,
        delay: 150 + rnd() * 2600,               // ms before this tree starts
        speed: 0.7 + rnd() * 0.7,                // growth speed multiplier
        spread: R15 * (0.65 + rnd() * 0.7),       // how wide it branches (up to ~15 degrees, varied)
        branch: 0.85 + rnd() * 0.3,              // branching rate multiplier
        budget: 0, segs: 0, queue: [], credit: 0, started: false,
      };
      const counter = { value: 0 };
      t.queue.push(() => step(t, r.px, r.py, r.a, counter));
      trees.push(t);
    });
    // per-tree budget: enough for a full plum tree, a bit less on small screens
    const per = Math.round(Math.max(300, Math.min(620, (W * H) / 3200)));
    for (const t of trees) t.budget = per;
  }

  function step(t, px, py, rad, counter) {
    if (t.segs >= t.budget) return;
    const rnd = t.rnd;
    const length = (0.35 + rnd() * 0.65) * SEG;
    const nx = px + Math.cos(rad) * length, ny = py + Math.sin(rad) * length;
    if (nx < -40 || nx > W + 40 || ny < -40 || ny > H + 40) return;
    const ok = allow(nx, ny);
    if (ok <= 0) return;
    counter.value++;
    let alpha = ok;
    if (!narrow && ok === 1) {
      // side margins on wide screens: fade toward the text column
      const f = nx <= A ? (A > 0 ? (A - nx) / A : 0) : (W - B > 0 ? (nx - B) / (W - B) : 0);
      alpha = Math.min(1, Math.max(0, (f - 0.06) / 0.5));
      // top and bottom bands inside the column are handled by allow(); side fade only applies in side margins
      if (inColumn(nx)) alpha = 1;
    }
    if (alpha > 0.02) add({ k: "l", a: [px, py, nx, ny, alpha] });
    t.segs++;
    let rate = (counter.value <= 30 ? 0.8 : 0.5) * t.branch;
    if (rnd() < rate) t.queue.push(() => step(t, nx, ny, rad + rnd() * t.spread, counter));
    if (rnd() < rate) t.queue.push(() => step(t, nx, ny, rad - rnd() * t.spread, counter));
  }

  function treeTick(t) {
    const batch = t.queue; t.queue = [];
    let ran = 0;
    for (let i = 0; i < batch.length; i++) {
      const fn = batch[i];
      if (ran < 3 && t.rnd() >= 0.5) { fn(); ran++; }   // up to 3 steps, each with a 50% chance to wait (plum)
      else t.queue.push(fn);
    }
  }
  const treeAlive = t => t.queue.length > 0 && t.segs < t.budget;
  function treesAdvance(dt) {
    for (const t of trees) {
      if (clock < t.delay) continue;
      if (!t.started) { t.started = true; rootDot(t); }
      t.credit += dt * t.speed / (1000 / 40);
      let n = 0;
      while (t.credit >= 1 && treeAlive(t) && n < 3) { t.credit--; treeTick(t); n++; }
    }
  }
  function rootDot(t) {
    const cx = Math.min(Math.max(t.px, 1.5), W - 1.5), cy = Math.min(Math.max(t.py, 1.5), H - 1.5);
    add({ k: "d", a: [cx, cy, STROKE * 1.1, 0.9] });
  }
  const treesDone = () => trees.every(t => t.started && !treeAlive(t));
  function treesFinish() { for (const t of trees) { if (!t.started) { t.started = true; rootDot(t); } let g = 0; while (treeAlive(t) && g++ < 100000) t.queue.shift()(); } }

  // =====================================================================
  // DOTS (about)
  // =====================================================================
  const dotsQ = [];   // {x,y,r,al,at}
  function buildDots() {
    const rnd = prng(seed0 ^ 0x51f15e);
    // smooth value noise for an organic, clustered field
    const cell = 90, gw = Math.ceil(W / cell) + 2, gh = Math.ceil(H / cell) + 2, g = new Float32Array(gw * gh);
    for (let i = 0; i < g.length; i++) g[i] = rnd();
    const sm = t => t * t * (3 - 2 * t);
    const noise = (px, py) => {
      const fx = px / cell, fy = py / cell, ix = Math.floor(fx), iy = Math.floor(fy), tx = sm(fx - ix), ty = sm(fy - iy);
      const v = (a, b) => g[b * gw + a];
      return (v(ix, iy) * (1 - tx) + v(ix + 1, iy) * tx) * (1 - ty) + (v(ix, iy + 1) * (1 - tx) + v(ix + 1, iy + 1) * tx) * ty;
    };
    const spacing = 17;
    for (let gy = spacing / 2; gy < H; gy += spacing) for (let gx = spacing / 2; gx < W; gx += spacing) {
      const px = gx + (rnd() - 0.5) * spacing * 0.9, py = gy + (rnd() - 0.5) * spacing * 0.9;
      const n = noise(px, py);
      if (n < 0.5 || rnd() > (n - 0.5) * 3.2) continue;        // clusters where the noise is high, gaps elsewhere
      const ok = allow(px, py);
      if (ok <= 0) continue;
      const r = 0.75 + rnd() * 0.25;                            // 1.5-2px diameter
      dotsQ.push({ x: px, y: py, r, al: ok * (0.55 + rnd() * 0.45), at: rnd() * 4500 });
    }
    dotsQ.sort((p, q2) => p.at - q2.at);
  }
  let dotsShown = 0;
  function dotsAdvance() {
    while (dotsShown < dotsQ.length && dotsQ[dotsShown].at <= clock) { const d = dotsQ[dotsShown++]; add({ k: "d", a: [d.x, d.y, d.r, d.al] }); }
  }
  const dotsDone = () => dotsShown >= dotsQ.length;
  function dotsFinish() { clock = Infinity; dotsAdvance(); }

  // =====================================================================
  // CIRCUIT (resume)
  // =====================================================================
  const traces = [];   // {pts, cum, len, start, speed, pad}
  function buildCircuit() {
    const rnd = prng(seed0 ^ 0x2545f491);
    const count = W < 720 ? 7 : 11;
    const sides = ["L", "R", "T", "B"];
    for (let i = 0; i < count; i++) {
      const side = sides[i % 4];
      let px, py, dir;   // dir: 0 right, 1 down, 2 left, 3 up (grid directions)
      if (side === "L") { px = -2; py = H * (0.06 + rnd() * 0.88); dir = 0; }
      else if (side === "R") { px = W + 2; py = H * (0.06 + rnd() * 0.88); dir = 2; }
      else if (side === "T") { px = W * (0.06 + rnd() * 0.88); py = -2; dir = 1; }
      else { px = W * (0.06 + rnd() * 0.88); py = H + 2; dir = 3; }
      const pts = [[px, py]];
      const runs = 3 + ((rnd() * 4) | 0);
      for (let k = 0; k < runs; k++) {
        const len = 26 + rnd() * 70;
        const D = [[1, 0], [0, 1], [-1, 0], [0, -1]][dir];
        // sometimes a 45 degree leg instead of a straight one
        let dx = D[0], dy = D[1];
        if (k > 0 && rnd() < 0.35) {
          const turn = rnd() < 0.5 ? 1 : -1;
          const N = [[1, 0], [0, 1], [-1, 0], [0, -1]][(dir + turn + 4) % 4];
          dx = (D[0] + N[0]) * Math.SQRT1_2; dy = (D[1] + N[1]) * Math.SQRT1_2;
          dir = (dir + turn + 4) % 4;
        }
        const nx = px + dx * len, ny = py + dy * len;
        if (nx < -30 || nx > W + 30 || ny < -30 || ny > H + 30) break;
        if (allow(nx, ny) <= 0) break;
        pts.push([nx, ny]); px = nx; py = ny;
        // next direction: 90 degree turn, sometimes straight on
        if (rnd() < 0.8) dir = (dir + (rnd() < 0.5 ? 1 : 3)) % 4;
      }
      if (pts.length < 2) continue;
      const cum = [0];
      for (let k = 1; k < pts.length; k++) cum.push(cum[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
      const start = rnd() * 2500, speed = 70 + rnd() * 80;   // px per second
      const e = pts[pts.length - 1];
      traces.push({ pts, cum, len: cum[cum.length - 1], start, speed, drawnLen: 0, pad: [e[0], e[1]], padDone: false, alpha: allow(e[0], e[1]) || 1 });
    }
  }
  // partial polyline up to distance d
  function partial(tr, d) {
    const out = [tr.pts[0][0], tr.pts[0][1]];
    for (let k = 1; k < tr.pts.length; k++) {
      if (tr.cum[k] <= d) { out.push(tr.pts[k][0], tr.pts[k][1]); continue; }
      const seg = tr.cum[k] - tr.cum[k - 1], f = seg > 0 ? (d - tr.cum[k - 1]) / seg : 0;
      out.push(tr.pts[k - 1][0] + (tr.pts[k][0] - tr.pts[k - 1][0]) * f, tr.pts[k - 1][1] + (tr.pts[k][1] - tr.pts[k - 1][1]) * f);
      break;
    }
    return out;
  }
  function circuitAdvance() {
    for (const tr of traces) {
      const d = Math.max(0, Math.min(tr.len, ((clock - tr.start) / 1000) * tr.speed));
      if (d > tr.drawnLen) {
        tr.drawnLen = d;
        const p = partial(tr, d); p.push(tr.alpha);
        if (tr.op) { const i = ops.indexOf(tr.op); if (i >= 0) ops.splice(i, 1); }
        tr.op = { k: "p", a: p }; ops.push(tr.op);
        redrawAll();
      }
      if (d >= tr.len && !tr.padDone) { tr.padDone = true; add({ k: "o", a: [tr.pad[0], tr.pad[1], 3.2, tr.alpha] }); }
    }
  }
  const circuitDone = () => traces.every(t => t.padDone);
  function circuitFinish() { clock = 1e9; circuitAdvance(); }
  function redrawAll() {
    x.clearRect(0, 0, W, H);
    for (const o of ops) paintOp(o);
  }

  // =====================================================================
  // GRID (apps): faint dot grid with a very slow shimmer
  // =====================================================================
  let gridDirty = false;
  function drawGrid(now) {
    x.clearRect(0, 0, W, H);
    const gap = 22, t = still ? 0 : now / 1000;
    x.fillStyle = ink;
    for (let gy = gap / 2, j = 0; gy < H; gy += gap, j++) for (let gx = gap / 2, i = 0; gx < W; gx += gap, i++) {
      // slow diagonal wave, plus a little per-dot variation
      const w = still ? 0.5 : 0.5 + 0.5 * Math.sin(t * 0.55 + (i + j) * 0.38);
      x.globalAlpha = 0.55 + 0.45 * w;
      x.beginPath(); x.arc(gx, gy, 1, 0, 2 * PI); x.fill();
    }
    x.globalAlpha = 1;
  }

  // =====================================================================
  // main loop
  // =====================================================================
  function done() {
    if (mode === "trees") return treesDone();
    if (mode === "dots") return dotsDone();
    if (mode === "circuit") return circuitDone();
    return true;
  }
  function advance(dt) {
    clock += dt;
    if (mode === "trees") treesAdvance(dt);
    else if (mode === "dots") dotsAdvance();
    else if (mode === "circuit") circuitAdvance();
  }
  function finishAll() {
    if (mode === "trees") treesFinish();
    else if (mode === "dots") dotsFinish();
    else if (mode === "circuit") circuitFinish();
  }
  function frame(now) {
    raf = 0;
    if (mode === "grid") { drawGrid(now); if (!still) raf = requestAnimationFrame(frame); return; }
    const dt = Math.min(Math.max(now - last, 0), 75);   // never catch up more than a few frames (hidden tab, stalled frame)
    last = now;
    advance(dt);
    if (!done()) raf = requestAnimationFrame(frame); else running = false;
  }
  function build() {
    ops.length = 0; trees.length = 0; dotsQ.length = 0; dotsShown = 0; traces.length = 0;
    x.clearRect(0, 0, W, H);
    x.lineCap = "round"; x.lineJoin = "round";
    x.strokeStyle = ink; x.fillStyle = ink;
    x.lineWidth = mode === "trees" ? STROKE : mode === "circuit" ? 1 : 1;
    measureKeep();
    if (mode === "trees") treeRoots();
    else if (mode === "dots") buildDots();
    else if (mode === "circuit") buildCircuit();
    else if (mode === "grid") { gridDirty = true; drawGrid(performance.now()); }
  }
  function measureKeep() { /* geometry already measured */ }
  function start() {
    cancelAnimationFrame(raf); raf = 0;
    measure();
    build();
    clock = 0;
    if (still || mode === "grid") { finishAll(); running = false; if (mode === "grid" && !still) { last = performance.now(); raf = requestAnimationFrame(frame); } return; }
    running = true; last = performance.now(); raf = requestAnimationFrame(frame);
  }
  start();
  let to, drawnW = W, drawnH = H;
  addEventListener("resize", () => {
    clearTimeout(to);
    to = setTimeout(() => {
      if (c.clientWidth === drawnW && c.clientHeight === drawnH) return;
      if (running) start();
      else { const wasStill = true; measure(); build(); finishAll(); }
      drawnW = W; drawnH = H;
    }, 200);
  });
  addEventListener("pageshow", e => { if (e.persisted) start(); });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && running) { last = performance.now(); if (!raf) raf = requestAnimationFrame(frame); }
  });
  new MutationObserver(() => repaint()).observe(de, { attributes: true, attributeFilter: ["class"] });
})();
