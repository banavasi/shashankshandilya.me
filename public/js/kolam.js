/* Kolam tree (v3): an organic, tapering hairline tree that grows in from the page edges and corners.
   Recursive forks, small leaf dots, an occasional madder bud. Stays out of the content column.
   Vanilla canvas, no deps. Runs only while growing and while the tab is visible; no idle rAF.
   Markup: <canvas class="kolam" aria-hidden="true" data-clear="main"></canvas> (data-clear = element whose box stays clear). */
(() => {
  const c = document.querySelector("canvas.kolam");
  if (!c || !c.getContext) return;
  const x = c.getContext("2d"), de = document.documentElement, q = new URLSearchParams(location.search);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches || q.has("static");
  const seed0 = +(q.get("seed") || (Math.random() * 1e9) | 0), PI = Math.PI;
  let W, H, A, B, rnd, ws, n, max, raf, vis = 1, ink, bud;
  const prng = s => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const css = k => getComputedStyle(de).getPropertyValue(k).trim();
  function setup() {
    cancelAnimationFrame(raf);
    const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H);
    const e = document.querySelector(c.dataset.clear || "main"), r = e.getBoundingClientRect(), s = getComputedStyle(e), m = W < 720 ? 3 : 10;
    A = r.left + (parseFloat(s.paddingLeft) || 0) - m; B = r.right - (parseFloat(s.paddingRight) || 0) + m; // content column stays clear
    if (W < 720 && !c.dataset.clear) { A = 100; B = W - 100; } // phones: small trees hug the edges (canvas is dimmed in CSS)
    rnd = prng(seed0); n = 0; ink = css("--art-line"); bud = css("--art-dot");
    max = Math.max(900, (H * (Math.max(A, 0) + Math.max(W - B, 0)) / 38) | 0); // segment budget scales with free margin
    x.lineCap = "round"; ws = [];
    const T = (px, py, a, life, w, g) => ws.push({ x: px, y: py, a, life, w, g, d: 0, cd: 8 + rnd() * 10 });
    const side = (ex, dir, free) => { // dir +1 = left margin, -1 = right margin; every load picks new roots
      if (free < 24) return; const f = a => dir > 0 ? a : PI - a, L = W < 720 ? .5 : 1, up = -PI / 2, dn = PI / 2;
      const k = 2 + (rnd() * 4) | 0; // 2 to 5 trees per side
      for (let i = 0; i < k; i++) {
        const r = rnd(), life = (40 + rnd() * 260) * L, w = 1.4 + rnd() * 1.4, a = rnd() * 2 * PI; // random length, so tips end anywhere
        if (r < .2) T(ex + dir * rnd() * free * .8, H + 4, up + (rnd() - .5) * .9, life, w, up);          // rises from the bottom edge
        else if (r < .4) T(ex + dir * rnd() * free * .8, -4, dn + (rnd() - .5) * .9, life, w, dn);       // hangs from the top edge
        else if (r < .6) T(ex, H * rnd(), f((rnd() - .5) * 1.6), life, w, f((rnd() - .5) * 1.8));         // reaches in from the side edge
        else T(ex + dir * (.1 + rnd() * .8) * free, H * rnd(), a, life * .7, w * .8, a + (rnd() - .5));   // sprouts anywhere in the margin, any direction
      }
    };
    side(0, 1, A); side(W, -1, W - B);
  }
  function tick(t) { // one growth step for a tip; returns false when the tip is finished
    const s = W < 720 ? 2.4 : 3.2;
    t.a += (rnd() - .5) * .2 + Math.sin(t.g - t.a) * .018; // wander + gentle phototropism
    if (t.x < A && t.x > A - 80 && Math.cos(t.a) > 0) t.a += (Math.sin(t.a) >= 0 ? 1 : -1) * .07;      // steer away from the content column
    if (t.x > B && t.x < B + 80 && Math.cos(t.a) < 0) t.a += (Math.sin(t.a) >= 0 ? -1 : 1) * .07;
    const nx = t.x + Math.cos(t.a) * s, ny = t.y + Math.sin(t.a) * s;
    const out = nx < -12 || nx > W + 12 || ny < -12 || ny > H + 12, hit = nx > A && nx < B;
    if (out || t.life <= 0 || hit || n >= max) { if (!out && t.life > -99) leaf(t); return false; }
    x.strokeStyle = ink; x.lineWidth = t.w; x.beginPath(); x.moveTo(t.x, t.y); x.lineTo(nx, ny); x.stroke();
    t.x = nx; t.y = ny; t.life--; n++; t.w = Math.max(.6, t.w * .9962); if (t.d > 1 && n % 23 === 0) { x.fillStyle = ink; x.beginPath(); x.arc(t.x, t.y, 1.2, 0, 6.3); x.fill(); }
    if (--t.cd <= 0 && t.d < 7 && t.life > 10) { // fork: spawn a child, parent bends the other way
      const da = .3 + rnd() * .5, sg = rnd() < .5 ? 1 : -1;
      ws.push({ x: t.x, y: t.y, a: t.a + sg * da, life: t.life * (.55 + rnd() * .25), w: t.w * .75, g: t.g, d: t.d + 1, cd: 6 + rnd() * 9 });
      t.a -= sg * da * .45; t.life *= .88; t.d++; t.w *= .88; t.cd = 7 + rnd() * 12;
    }
    return true;
  }
  function leaf(t) { // leaf / bud at a finished tip; ~1 in 20 is the madder accent
    const b = rnd() < .05; x.fillStyle = b ? bud : ink; x.strokeStyle = ink; x.lineWidth = .8;
    x.beginPath(); x.arc(t.x, t.y, b ? 3 : 1.5 + rnd() * 1.4, 0, 2 * PI); rnd() < .72 || b ? x.fill() : x.stroke();
  }
  function step() { const o = ws; ws = []; ws = o.filter(tick).concat(ws); return ws.length > 0; } // children pushed during tick land in the fresh array
  let lt = 0; const SLOW = 110; // ms per growth step (was 2 steps/frame, about 13x faster)
  function run(now) { if (vis && !document.hidden && now - lt >= SLOW) { lt = now; step(); } if (ws.length) raf = requestAnimationFrame(run); }
  function draw(anim) { setup(); if (anim && !still) raf = requestAnimationFrame(run); else for (let i = 0; i < 9e3 && step(); i++); }
  draw(true);
  let to; addEventListener("resize", () => { clearTimeout(to); to = setTimeout(() => draw(false), 200); });
  new MutationObserver(() => draw(false)).observe(de, { attributes: true, attributeFilter: ["class"] });
  document.addEventListener("visibilitychange", () => { if (!document.hidden && ws.length) { cancelAnimationFrame(raf); raf = requestAnimationFrame(run); } });
  if (window.IntersectionObserver) new IntersectionObserver(e => { vis = e[0].isIntersecting; if (vis && ws.length) { cancelAnimationFrame(raf); raf = requestAnimationFrame(run); } }).observe(c);
})();
