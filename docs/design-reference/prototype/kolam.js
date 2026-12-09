/* Kolam (v2): hairline, low density, Home hero only. Vanilla canvas, ~1.7KB min. */
(() => {
  const c = document.querySelector("canvas.kolam");
  if (!c || !c.getContext) return;
  const x = c.getContext("2d"), de = document.documentElement;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches || /[?&]static/.test(location.search);
  const seed0 = +(new URLSearchParams(location.search).get("seed") || (Math.random() * 1e9) | 0);
  const PI = Math.PI, H2 = PI / 2;
  let W, H, P, cols, rows, seen, queue, rnd, raf, n, max;
  const prng = s => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const v = k => getComputedStyle(de).getPropertyValue(k).trim();
  function setup() {
    cancelAnimationFrame(raf);
    const d = Math.min(devicePixelRatio || 1, 2), r = c.getBoundingClientRect();
    W = r.width; H = r.height; c.width = W * d; c.height = H * d;
    x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H);
    P = W < 640 ? 22 : 28; cols = Math.ceil(W / P) + 1; rows = Math.ceil(H / P) + 1;
    rnd = prng(seed0); seen = new Set(); n = 0; max = (cols * rows * .22) | 0;
    x.lineWidth = 1; x.lineCap = "round"; x.strokeStyle = v("--art-line"); x.fillStyle = v("--art-dot");
    const sx = W < 640 ? (cols * .5) | 0 : cols - 2; // seeds: right edge on desktop, top centre on mobile
    queue = [[sx, 1], [sx, (rows * .5) | 0], [sx - 3, rows - 2]];
  }
  function tile(i, j) {
    const cx = i * P, cy = j * P, h = P / 2, t = rnd();
    if (t > .2) { x.beginPath();
      if (t < .3) x.arc(cx, cy, h, 0, 2 * PI);
      else if (t < .65) { x.moveTo(cx, cy - h); x.arc(cx - h, cy - h, h, 0, H2); x.moveTo(cx, cy + h); x.arc(cx + h, cy + h, h, PI, 3 * H2); }
      else { x.moveTo(cx - h, cy); x.arc(cx - h, cy + h, h, 3 * H2, 2 * PI); x.moveTo(cx + h, cy); x.arc(cx + h, cy - h, h, H2, PI); }
      x.stroke(); }
    x.beginPath(); x.arc(cx, cy, 1.1, 0, 2 * PI); x.fill();
  }
  function step(b) {
    while (b-- > 0 && queue.length && n < max) {
      const [i, j] = queue.splice((rnd() * queue.length) | 0, 1)[0], k = i + "," + j;
      if (seen.has(k) || i < 0 || j < 0 || i >= cols || j >= rows) continue;
      seen.add(k); tile(i, j); n++;
      for (const [a, b2] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (n < 10 || rnd() < .56) queue.push([i + a, j + b2]);
    }
    return queue.length && n < max;
  }
  function run() { if (step(3)) raf = requestAnimationFrame(run); }
  function draw(anim) { setup(); if (anim && !still) run(); else while (step(1e4)); }
  draw(true);
  let to; addEventListener("resize", () => { clearTimeout(to); to = setTimeout(() => draw(false), 200); });
  new MutationObserver(() => draw(false)).observe(de, { attributes: true, attributeFilter: ["class"] });
  document.addEventListener("visibilitychange", () => { if (document.hidden) cancelAnimationFrame(raf); else if (queue.length && n < max) run(); });
})();
