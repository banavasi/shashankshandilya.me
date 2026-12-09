/* sky.js — night-sky background: twinkling stars, faint constellation lines, an occasional meteor. Original code (canvas, no deps).
   Stars: best-candidate (Poisson-disc-like) sampling over the viewport, seeded per visit. Each star twinkles on its own period
   between ~2 % and its peak alpha; big ones get a soft glow near the peak. Stars over text are capped low so text keeps AA contrast.
   Constellations: 3–6 small groups of 3–6 nearby stars, joined by near-neighbour edges that never cross, each stroke a
   gradient that fades toward its ends and slowly breathes. Meteor: every 8–20 s, a thin streak with a fading tail, kept to the
   outer thirds of the screen. Reduced motion (or ?static): one still frame at mid opacity, no meteors.
   Test hooks: ?seed=N fixes the sky, ?skyt=S draws one frozen frame at S seconds, ?meteor=0..1 adds a meteor at that progress. */
(() => {
  const C = document.querySelector("canvas.sky"); if (!C) return;
  const Q = new URLSearchParams(location.search), x = C.getContext("2d"), de = document.documentElement;
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches || Q.has("static"), FT = Q.has("skyt") ? +Q.get("skyt") : null;
  let s = Q.has("seed") ? +Q.get("seed") + 7 : Math.random() * 1e9 | 0;
  const R = () => (s = Math.imul(s ^ s >>> 15, 1 | s) + 0x6D2B79F5 | 0, ((s ^ s >>> 14) >>> 0) / 4294967296), A = (a, b) => a + R() * (b - a);
  let W, H, dpr, S = [], E = [], dark, P, LC, TB = [], spr = [], glow = [], tail, mask, mw, mh, CELL = 24, raf = 0, t0 = 0, last = 0, met = null, nextMet = 0;
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(",");
  // colours: [main star, marigold/second, madder]; pk = star peak alpha, cap = star alpha cap over text, ln = line alpha, lnc = line alpha cap over text, me = meteor
  const PAL = { d: { c: ["#F0E6D6", "#F2C879", "#EE7F5B"], pk: [.42, .9], cap: [.12, .12, .2], ln: .42, lnc: .12, me: .8 },
                l: { c: ["#1F1A15", "#5D5349", "#B4391C"], pk: [.1, .2], cap: [.045, .05, .06], ln: .16, lnc: .04, me: .12 } };
  const sprite = (col, soft) => { const z = 64, c = document.createElement("canvas"); c.width = c.height = z; const g = c.getContext("2d"), r = g.createRadialGradient(z / 2, z / 2, 0, z / 2, z / 2, z / 2);
    if (soft) { r.addColorStop(0, col + "99"); r.addColorStop(.25, col + "33"); r.addColorStop(1, col + "00"); }
    else { r.addColorStop(0, col); r.addColorStop(.42, col); r.addColorStop(.5, col + "00"); r.addColorStop(1, col + "00"); }
    g.fillStyle = r; g.fillRect(0, 0, z, z); return c; };
  function paint() { // sprites + line gradients for the current theme
    dark = de.classList.contains("dark"); P = dark ? PAL.d : PAL.l;
    spr = P.c.map(c => sprite(c)); glow = P.c.map(c => sprite(c, 1));
    tail = document.createElement("canvas"); tail.width = 256; tail.height = 12; const g = tail.getContext("2d"), lg = g.createLinearGradient(0, 0, 256, 0);
    lg.addColorStop(0, P.c[dark ? 1 : 0] + "00"); lg.addColorStop(.7, P.c[dark ? 1 : 0] + "99"); lg.addColorStop(1, P.c[0]);
    g.fillStyle = lg; g.beginPath(); g.moveTo(0, 6); g.lineTo(248, 4.9); g.arc(248, 6, 1.1, -1.57, 1.57); g.lineTo(0, 6); g.fill();
    const lc = P.c[dark ? 1 : 0];
    for (const e of E) { const a = S[e[0]], b = S[e[1]], len = Math.hypot(b.x - a.x, b.y - a.y), n = Math.max(2, Math.ceil(len / 9)), seg = [];
      for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n, tm = (t0 + t1) / 2, f = Math.sin(Math.PI * tm) ** .8; // fades toward both ends
        seg.push([a.x + (b.x - a.x) * t0, a.y + (b.y - a.y) * t0, a.x + (b.x - a.x) * t1, a.y + (b.y - a.y) * t1, f, (a.x + (b.x - a.x) * tm), (a.y + (b.y - a.y) * tm), 1]); }
      e[2] = seg; }
    LC = lc;
  }
  function textMask() { // document-space grid of cells covered by text (stars) + the text boxes themselves (lines), so the sky stays dim under text
    mw = Math.ceil(W / CELL); mh = Math.ceil(document.documentElement.scrollHeight / CELL) + 1; mask = new Uint8Array(mw * mh); TB = [];
    const sx = scrollX, sy = scrollY, wk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), rg = document.createRange();
    for (let n; n = wk.nextNode();) { if (!n.nodeValue.trim() || n.parentElement.closest("script,style,noscript,[aria-hidden=true]")) continue; rg.selectNodeContents(n);
      for (const r of rg.getClientRects()) { if (r.width < 1 || r.height < 1) continue; TB.push([r.left + sx - 14, r.top + sy - 12, r.right + sx + 14, r.bottom + sy + 12]);
        const x0 = Math.max(0, (r.left + sx - 26) / CELL | 0), x1 = Math.min(mw - 1, (r.right + sx + 26) / CELL | 0), y0 = Math.max(0, (r.top + sy - 26) / CELL | 0), y1 = Math.min(mh - 1, (r.bottom + sy + 26) / CELL | 0);
        for (let yy = y0; yy <= y1; yy++) for (let xx = x0; xx <= x1; xx++) mask[yy * mw + xx] = 1; } }
  }
  const inText = (px, py) => { const dy = py + scrollY; for (let i = 0; i < TB.length; i++) { const b = TB[i]; if (px >= b[0] && px <= b[2] && dy >= b[1] && dy <= b[3]) return true; } return false; };
  const covered = (px, py) => { const cx = px / CELL | 0, cy = (py + scrollY) / CELL | 0; return cx >= 0 && cx < mw && cy >= 0 && cy < mh && mask[cy * mw + cx]; };
  const cross = (p, q, r, u) => { const d = (a, b, c) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
    return d(p, q, r) * d(p, q, u) < 0 && d(r, u, p) * d(r, u, q) < 0; };
  function build() {
    s = Q.has("seed") ? +Q.get("seed") + 7 : s; dark = de.classList.contains("dark"); dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    C.width = W * dpr; C.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(W * H / (W < 760 ? 7000 : 9500)), md = Math.sqrt(W * H / n) * .55; S = [];
    for (let i = 0; i < n; i++) { let best = null, bd = -1; // best of 8 candidates = even but irregular spacing
      for (let k = 0; k < 8; k++) { const c = { x: A(4, W - 4), y: A(4, H - 4) }; let d = 1e9; for (const o of S) d = Math.min(d, (o.x - c.x) ** 2 + (o.y - c.y) ** 2); if (d > bd) { bd = d; best = c; } }
      const u = R(), big = R() < .12, col = R() < (dark ? .7 : .75) ? 0 : R() < .72 ? 1 : 2;
      Object.assign(best, { r: big ? A(1.3, 2) : A(.55, 1.15), big, col, pk: A(PAL.d.pk[0], PAL.d.pk[1]) * (big ? 1 : .8), per: A(3.5, 11), ph: R(), k: 1 }); S.push(best); }
    S.sort((a, b) => a.col - b.col);
    E = []; const used = new Set(), groups = W < 760 ? 3 : 3 + (R() * 4 | 0), reach = Math.min(170, md * 2.6);
    for (let g = 0, tries = 0; g < groups && tries < 60; tries++) {
      const a = S[R() * S.length | 0]; if (used.has(a)) continue;
      const size = 3 + (R() * 4 | 0), grp = [a], ge = []; used.add(a);
      while (grp.length < size) { let bi = null, bj = null, bd = reach * reach; // grow by the nearest free star (Prim-like), no crossings
        for (const p of grp) for (const q of S) { if (used.has(q)) continue; const d = (p.x - q.x) ** 2 + (p.y - q.y) ** 2;
          if (d < bd && d > 400 && !E.concat(ge).some(e => cross(S[e[0]], S[e[1]], p, q))) { bd = d; bi = p; bj = q; } }
        if (!bj) break; grp.push(bj); used.add(bj); ge.push([S.indexOf(bi), S.indexOf(bj)]); }
      if (grp.length < 3) continue;
      if (grp.length > 3 && R() < .5) { const p = grp[grp.length - 1], q = grp[grp.length - 3]; // one small closed loop, as a nod to kolam
        if (!E.concat(ge).some(e => cross(S[e[0]], S[e[1]], p, q))) ge.push([S.indexOf(p), S.indexOf(q)]); }
      ge.forEach(e => e.push(null, A(6, 14), R())); E.push(...ge); g++;
    }
    for (const e of E) { S[e[0]].big = S[e[0]].big || R() < .4; }
    textMask(); paint();
  }
  function meteor(t) { // spawn in the outer thirds, heading down and outward
    const left = R() < .5, x0 = left ? A(.04, .26) * W : A(.74, .96) * W, ang = left ? A(1.95, 2.75) : A(.4, 1.2); // down and outward, stays in the outer third
    met = { x: x0, y: A(.02, .3) * H, a: ang, len: A(150, 240), d: A(1, 1.6), v: A(300, 440), t };
  }
  function frame(t) {
    x.clearRect(0, 0, W, H); const tw = RM ? 0 : 1;
    x.lineWidth = 1; x.lineCap = "round"; x.strokeStyle = LC;
    for (const e of E) { const br = RM ? .8 : .6 + .4 * Math.sin(6.283 * (t / e[3] + e[4])); // slow breathing
      for (const g of e[2]) { const want = inText(g[5], g[6]) ? P.lnc : P.ln; g[7] += (want - g[7]) * (RM || FT !== null ? 1 : .12); // ease the dimming as text scrolls by
        x.globalAlpha = Math.min(g[7], P.ln) * g[4] * br; x.beginPath(); x.moveTo(g[0], g[1]); x.lineTo(g[2], g[3]); x.stroke(); } }
    for (const p of S) {
      const pk = dark ? p.pk : p.pk * .24, cap = covered(p.x, p.y) ? P.cap[p.col] : 1, w = tw ? .5 - .5 * Math.cos(6.283 * (t / p.per + p.ph)) : .55;
      const top = cap < 1 ? Math.min(pk, cap) : pk, a = .02 + (top - .02) * w, z = p.r * 4;
      x.globalAlpha = a; x.drawImage(spr[p.col], p.x - z, p.y - z, z * 2, z * 2);
      if (p.big && dark && cap === 1 && w > .6) { const g = (w - .6) / .4 * a * .55, q = p.r * 9; x.globalAlpha = g; x.drawImage(glow[p.col], p.x - q, p.y - q, q * 2, q * 2); }
    }
    if (met) { const k = (t - met.t) / met.d; if (k > 1) met = null; else { const hx = met.x + Math.cos(met.a) * met.v * met.d * k, hy = met.y + Math.sin(met.a) * met.v * met.d * k;
      const base = P.me * Math.sin(Math.PI * k), L = met.len + 3, n = Math.max(4, Math.ceil(L / 14)), ca = Math.cos(met.a), sa = Math.sin(met.a);
        x.save(); x.translate(hx, hy); x.rotate(met.a);
        for (let i = 0; i < n; i++) { const u0 = i / n, u1 = (i + 1) / n, um = (u0 + u1) / 2, d0 = -L + L * u0, d1 = -L + L * u1, dm = -L + L * um; // tail runs from -L (tail tip) to 0 (head)
          const dim = inText(hx + ca * dm, hy + sa * dm) ? .15 : 1; // keep the streak faint where it passes text
          x.globalAlpha = base * dim; x.drawImage(tail, u0 * 256, 0, (u1 - u0) * 256, 12, d0, -3, d1 - d0, 6); }
        x.restore(); } }
    x.globalAlpha = 1;
  }
  const loop = now => { raf = requestAnimationFrame(loop); if (now - last < 33) return; last = now; const t = (now - t0) / 1e3;
    if (!met && t > nextMet) { meteor(t); nextMet = t + A(8, 20); } frame(t); };
  function start() { cancelAnimationFrame(raf); raf = 0; build();
    if (FT !== null) { if (Q.has("meteor")) { meteor(FT - +Q.get("meteor") * 1); met.d = 1; } return frame(FT); }
    if (RM) return frame(0);
    t0 = performance.now(); nextMet = A(3, 9); raf = requestAnimationFrame(loop); }
  start();
  document.addEventListener("visibilitychange", () => { if (FT !== null || RM) return; if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (!raf) { last = 0; raf = requestAnimationFrame(loop); } });
  addEventListener("scroll", () => { if (RM || FT !== null) frame(FT || 0); }, { passive: true });
  new MutationObserver(() => { paint(); frame(FT || 0); }).observe(de, { attributes: true, attributeFilter: ["class"] });
  let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(start, 200); });
  document.fonts && document.fonts.ready.then(() => { textMask(); if (RM || FT !== null) frame(FT || 0); });
})();
