/* Tree art: delicate plum-style twigs that grow one twig at a time from the page edges and corners.
   Technique adapted from ArtPlum.vue in antfu/antfu.me (MIT License, (c) Anthony Fu):
   https://github.com/antfu/antfu.me/blob/main/src/components/ArtPlum.vue
   A queue of pending steps; every frame takes the whole previous queue and runs each step, and each
   step has a 50% chance to wait for a later frame (organic, uneven growth). A step draws one short
   segment (up to ~6px) and may split into a left and a right twig, each turned by up to 15 degrees.
   Plain JS, no deps.
   Kept from this site: the --art-line colour, the clear text column (data-clear, default "main"),
   dark mode, and reduced motion (a finished, random static frame). Twigs start on the outer edges and
   in the corners and fade out before the text column. ?seed=n repeats a layout; ?static draws it at once.
   Markup: <canvas class="kolam" aria-hidden="true" data-clear="main"></canvas> */
(() => {
  const c = document.querySelector("canvas.kolam");
  if (!c || !c.getContext) return;
  const x = c.getContext("2d"), de = document.documentElement, q = new URLSearchParams(location.search);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches || q.has("static");
  const seedParam = q.get("seed");
  const seed0 = seedParam !== null && seedParam !== "" ? (+seedParam >>> 0) : ((Math.random() * 4294967296) >>> 0);
  const PI = Math.PI, R15 = PI / 12;
  let W, H, A, B, rnd, steps, prev, raf = 0, last = 0, segs = 0, budget = 0, ink, dpr = 1;
  const prng = s => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const css = k => getComputedStyle(de).getPropertyValue(k).trim();
  const STEP_MS = 1000 / 40;  // plum runs its queue at about 40 frames a second
  const DEFER = 0.5;          // plum: 50% chance a pending step waits for the next frame
  const PER_TICK = 11;         // max steps drawn per frame, tuned so a full tree finishes in about 8-14 s
  const SEG = 6;              // plum: segment length is random up to 6px
  const MIN_BRANCH = 30;      // plum: branch rate 0.8 for the first 30 segments, then 0.5

  // distance from the text column for a point in a side margin (0 at the column edge, 1 at the screen edge)
  function edgeFrac(px) {
    if (px <= A) return A > 0 ? Math.max(0, (A - px) / A) : 0;
    if (px >= B) return W - B > 0 ? Math.max(0, (px - B) / (W - B)) : 0;
    return 0;
  }

  function roots() {
    const phone = W < 720;
    const add = (px, py, a) => { const counter = { value: 0 }; steps.push(() => step(px, py, a, counter)); };
    // side edges: set off up or down the margin, leaning a little inward (left edge inward = angle 0, right edge inward = PI)
    for (const side of ["L", "R"]) {
      const ex = side === "L" ? -3 : W + 3;
      const k = phone ? 2 : 2 + ((rnd() * 2) | 0);           // 2-3 roots per side on desktop
      for (let i = 0; i < k; i++) {
        const down = rnd() < 0.5;
        const lean = 0.25 + rnd() * 0.5;                     // radians toward the inside
        const a = side === "L"
          ? (down ? PI / 2 - lean : -PI / 2 + lean)
          : (down ? PI / 2 + lean : -PI / 2 - lean);
        add(ex, H * (0.04 + rnd() * 0.92), a);
      }
    }
    // top and bottom edges inside the two side margins: mostly along the edge, drifting a little into the page
    for (const top of [true, false]) {
      const ey = top ? -3 : H + 3;
      const into = top ? 1 : -1;                              // +1: downward into the page
      for (const leftSide of [true, false]) {
        const lo = leftSide ? 0 : B, hi = leftSide ? A : W;
        if (hi - lo < 18) continue;
        const k = phone ? 1 : 1 + ((rnd() * 2) | 0);          // 1-2 roots per corner
        for (let i = 0; i < k; i++) {
          const px = lo + (0.1 + rnd() * 0.8) * (hi - lo);
          const horiz = rnd() < 0.5 ? 0 : PI;                 // along the edge, either way
          const drift = (0.35 + rnd() * 0.6) * into;          // tilt into the page
          const a = horiz === 0 ? (top ? drift : -drift) : (top ? PI - drift : -PI + drift);
          add(px, ey, a);
        }
      }
    }
  }

  // one plum step: draw a short segment, then maybe split left and/or right by up to 15 degrees
  function step(px, py, rad, counter) {
    if (segs >= budget) return;
    const length = (0.35 + rnd() * 0.65) * SEG;
    const nx = px + Math.cos(rad) * length, ny = py + Math.sin(rad) * length;
    if (nx < -40 || nx > W + 40 || ny < -40 || ny > H + 40) return;
    if (nx > A && nx < B) return;                           // never enter the text column
    counter.value++;
    // fade toward the text column: full strength in the outer part of the margin, gone before the column
    const f = edgeFrac(nx);
    const alpha = Math.min(1, Math.max(0, (f - 0.06) / 0.5));
    if (alpha > 0.02) {
      x.globalAlpha = alpha;
      x.beginPath(); x.moveTo(px, py); x.lineTo(nx, ny); x.stroke();
      x.globalAlpha = 1;
    }
    segs++;
    let rate = counter.value <= MIN_BRANCH ? 0.8 : 0.5;   // shared per root, like plum's counter object
    if (f < 0.3) rate *= 0.6;                                // fewer new twigs close to the text
    if (rnd() < rate) steps.push(() => step(nx, ny, rad + rnd() * R15, counter));
    if (rnd() < rate) steps.push(() => step(nx, ny, rad - rnd() * R15, counter));
  }

  function frame(now) {
    raf = 0;
    if (now - last >= STEP_MS) {
      last = now;
      const batch = steps; steps = [];
      let ran = 0;
      for (let i = 0; i < batch.length; i++) {
        const fn = batch[i];
        // only a few twigs advance per frame, and each has a 50% chance to wait (plum), so growth is visible twig by twig
        if (ran < PER_TICK && rnd() >= DEFER) { fn(); ran++; }
        else steps.push(fn);
      }
    }
    if (steps.length && segs < budget) raf = requestAnimationFrame(frame);
  }
  function finish() {
    let guard = 0;
    while (steps.length && segs < budget && guard++ < 400000) steps.shift()();
    steps = [];
  }

  function setup() {
    cancelAnimationFrame(raf); raf = 0;
    dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); x.setTransform(dpr, 0, 0, dpr, 0, 0);
    x.clearRect(0, 0, W, H);
    const e = document.querySelector(c.dataset.clear || "main") || de, r = e.getBoundingClientRect(), s = getComputedStyle(e), m = W < 720 ? 3 : 8;
    A = r.left + (parseFloat(s.paddingLeft) || 0) - m; B = r.right - (parseFloat(s.paddingRight) || 0) + m; // text column stays clear
    if (W < 720 && !c.dataset.clear) { A = Math.min(A, 70); B = Math.max(B, W - 70); }
    rnd = prng(seed0); segs = 0; ink = css("--art-line") || "rgba(22,22,21,.10)";
    const margin = Math.max(A, 0) + Math.max(W - B, 0);
    budget = Math.max(600, Math.min(5200, (margin * H / 55) | 0));
    x.lineCap = "round"; x.lineWidth = 0.8;                  // hairline
    x.strokeStyle = ink;
    steps = []; prev = [];
    roots();
  }

  function draw(anim) {
    setup();
    if (anim && !still) { last = performance.now(); raf = requestAnimationFrame(frame); }
    else finish();
  }
  draw(true);
  let to;
  addEventListener("resize", () => { clearTimeout(to); to = setTimeout(() => draw(false), 200); });
  // theme toggle: redraw the same finished layout in the new --art-line colour, without restarting the growth
  new MutationObserver(() => draw(false)).observe(de, { attributes: true, attributeFilter: ["class"] });
})();
