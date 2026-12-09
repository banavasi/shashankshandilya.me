/* traces-grow.js — circuit-trace branches that creep in from the side margins. Original code (canvas, no deps).
   A tip runs straight, jogs by 45° and back (or turns 90°), wobbles a little, forks into child traces (with a via dot at
   some joints) and ends in an open ring, or (1 in 20) a madder pad. A tip that meets another trace ends in a pad.
   One step per 110 ms. ?seed=N fixes the layout, ?step=N pre-grows N steps, ?freeze stops there, ?static = finished. */
(() => {
  const C = document.querySelector("canvas.tg"); if (!C) return;
  const Q = new URLSearchParams(location.search), x = C.getContext("2d"), RM = matchMedia("(prefers-reduced-motion: reduce)").matches || Q.has("static");
  const S0 = Q.has("seed") ? +Q.get("seed") + 101 : Math.random() * 1e9 | 0;
  let s, W, H, Z, T, G, M, O, n, raf, acc = 0, last = 0, ink, pad, OB = [];
  const R = () => (s = Math.imul(s ^ s >>> 15, 1 | s) + 0x6D2B79F5 | 0, ((s ^ s >>> 14) >>> 0) / 4294967296), A = (a, b) => a + R() * (b - a);
  const D = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]].map(([a, b]) => { const l = Math.hypot(a, b); return [a / l, b / l]; });
  const colors = () => { const c = getComputedStyle(C); ink = c.color; pad = c.getPropertyValue("--tp"); };
  const line = g => { x.strokeStyle = ink; x.lineWidth = 1.2; x.lineCap = "round"; x.beginPath(); x.moveTo(g[0], g[1]); x.lineTo(g[2], g[3]); x.stroke(); };
  const dot = m => { x.beginPath(); x.arc(m[0], m[1], m[3], 0, 7); if (m[2]) { x.fillStyle = m[2] > 1 ? pad : ink; x.fill(); } else { x.strokeStyle = ink; x.lineWidth = 1.3; x.stroke(); } };
  const redraw = () => { colors(); x.clearRect(0, 0, W, H); G.forEach(line); M.forEach(dot); };
  const mark = (p, q, kind, r) => { const m = [p, q, kind, r]; M.push(m); dot(m); }; // kind 0 ring, 1 ink dot, 2 madder pad
  const tip = (X, Y, k, L, d, par) => T.push({ x: X, y: Y, k, L, d, w: 0, run: A(30, 90) | 0, back: 0, on: 1, age: 0, id: T.length, anc: par ? par.anc.concat(par.id) : [], dl: par ? 0 : A(0, 60) | 0, z: par ? par.z : 0 });
  const end = (t, hit) => { t.on = 0; mark(t.x, t.y, hit || R() < .05 ? 2 : 0, 3); };
  function init() {
    s = S0; W = innerWidth; H = innerHeight; const r = Math.min(devicePixelRatio || 1, 2);
    C.width = W * r; C.height = H * r; x.setTransform(r, 0, 0, r, 0, 0); colors();
    let l = 1e9, rt = -1e9; document.querySelectorAll(C.dataset.clear || "main").forEach(e => { const b = e.getBoundingClientRect(); l = Math.min(l, b.left); rt = Math.max(rt, b.right); });
    const g = Math.max(3, Math.min(20, Math.min(l, W - rt) * .12));
    Z = [[0, Math.max(l - g, 6)], [Math.min(rt + g, W - 6), W]];
    OB = [...document.querySelectorAll('[data-obstacle="circle"]')].map(e => { const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2 + scrollY, Math.max(b.width, b.height) / 2 + 12]; }); T = []; G = []; M = []; O = new Map(); n = 0;
    Z.forEach((z, i) => { const c = W < 760 ? 2 + (R() * 2 | 0) : 2 + (R() * 4 | 0);
      for (let j = 0; j < c; j++) {
        const X = R() < .55 ? (i ? W : 0) : A(z[0], z[1]), Y = R() < .12 ? (R() < .5 ? 0 : H) : A(0, H); let k, u = 0;
        do { k = R() * 8 | 0; const a = X + D[k][0] * 40, b = Y + D[k][1] * 40; if (a > z[0] && a < z[1] && b > 0 && b < H) break; } while (++u < 30);
        tip(X, Y, k, A(450, 900), 0); T[T.length - 1].z = i;
        if (X > 0 && X < W) mark(X, Y, 1, 2);
      } });
  }
  function step() {
    n++; const len = T.length;
    for (let i = 0; i < len; i++) {
      const t = T[i]; if (!t.on || t.dl-- > 0) continue;
      if (--t.run <= 0) { if (t.back) { t.k = t.k + t.back & 7; t.back = 0; t.run = A(40, 110) | 0; } else if (R() < .3) { t.k = t.k + (R() < .5 ? 2 : 6) & 7; t.run = A(40, 110) | 0; } else { t.back = R() < .5 ? 7 : 1; t.k = t.k + t.back & 7; t.back = 8 - t.back; t.run = A(7, 16) | 0; } }
      t.w = t.w * .9 + (R() - .5) * .5;
      const z = Z[t.z], mv = k => [t.x + D[k][0] * 1.7 - D[k][1] * t.w * .35, t.y + D[k][1] * 1.7 + D[k][0] * t.w * .35], ok = p => p[0] >= z[0] && p[0] <= z[1];
      let p = mv(t.k);
      if (!ok(p)) for (const d of [1, 7, 2, 6, 3, 5]) { const q = mv(t.k + d & 7); if (ok(q)) { t.k = t.k + d & 7; p = q; t.run = A(20, 60) | 0; t.back = 0; break; } }
      const px = p[0], py = p[1], sy = scrollY;
      if (OB.some(o => Math.hypot(px - o[0], py - (o[1] - sy)) < o[2])) { // round obstacle: turn away along its edge, else stop in a pad
        let f = 0; for (const d of [1, 7, 2, 6, 3, 5]) { const q = mv(t.k + d & 7); if (ok(q) && !OB.some(o => Math.hypot(q[0] - o[0], q[1] - (o[1] - sy)) < o[2])) { t.k = t.k + d & 7; t.run = A(20, 60) | 0; t.back = 0; f = 1; break; } }
        if (f) continue; end(t); continue; }
      if (!ok(p) || py < -4 || py > H + 4 || --t.L <= 0) { end(t); continue; }
      const key = (px / 7 | 0) * 4096 + (py / 7 | 0), o = O.get(key);
      if (++t.age > 10 && o !== undefined && o != t.id && t.anc.indexOf(o) < 0) { end(t, 1); continue; }
      O.set(key, t.id); const g = [t.x, t.y, px, py]; G.push(g); line(g); t.x = px; t.y = py;
      if (t.d < 4 && T.length < 60 && R() < .02) {
        tip(px, py, t.k + [1, 7, 2, 6][R() * 4 | 0] & 7, A(160, 420) * (1 - t.d * .15), t.d + 1, t); if (R() < .5) mark(px, py, 1, 1.9);
      }
    }
  }
  const live = () => T.some(t => t.on);
  const tick = t => { raf = requestAnimationFrame(tick); acc += Math.min(t - (last || t), 330); last = t; while (acc >= 110) { acc -= 110; step(); } if (!live()) { cancelAnimationFrame(raf); raf = 0; } };
  const go = k => { for (let i = 0; i < k && live(); i++) step(); };
  function start() { init(); if (RM) return go(6e3); go(+Q.get("step") || 0); if (!Q.has("freeze") && live()) raf = requestAnimationFrame(tick); }
  start();
  document.addEventListener("visibilitychange", () => { last = 0; });
  new MutationObserver(redraw).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { const k = n; cancelAnimationFrame(raf); init(); go(RM ? 6e3 : k); if (!RM && !Q.has("freeze") && live()) raf = requestAnimationFrame(tick); }, 200); });
})();