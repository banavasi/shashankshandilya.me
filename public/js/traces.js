/* Projects page: PCB-style trace lines that join the project chips, drawn as one thin SVG per category.
   Orthogonal runs with 45 degree chamfered bends and small solder-pad dots at the chip edges, in the same
   hairline --art-line colour as the tree art. Chips are chained in a serpentine (left to right, then right to
   left on the next row), so the same code serves 2 columns on desktop and 1 column on a phone.
   Traces draw in as each chip scrolls into view; reduced motion shows them finished. Plain JS, no deps. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches || /[?&]static\b/.test(location.search);
  const sections = [...document.querySelectorAll(".bus")];
  if (!sections.length) return;
  const CH = 10;      // chamfer size of a 45 degree bend, in CSS px
  const JOG = 14;     // how far the exit and entry pads sit either side of a chip's centre line
  const PAD = 2.6;    // solder pad radius
  const drawn = new Set();   // connector keys already animated (kept across re-layouts)
  let io = null, to = 0;

  // polyline of orthogonal waypoints -> path data with each interior corner cut at 45 degrees
  function chamfer(pts) {
    let d = "M" + pts[0][0] + " " + pts[0][1];
    for (let i = 1; i < pts.length - 1; i++) {
      const [px, py] = pts[i], [ux, uy] = pts[i - 1], [nx, ny] = pts[i + 1];
      const l1 = Math.hypot(px - ux, py - uy), l2 = Math.hypot(nx - px, ny - py);
      const r = Math.min(CH, l1 / 2, l2 / 2);
      if (r < 1) { d += "L" + px + " " + py; continue; }
      const ax = px - ((px - ux) / l1) * r, ay = py - ((py - uy) / l1) * r;
      const bx = px + ((nx - px) / l2) * r, by = py + ((ny - py) / l2) * r;
      d += "L" + ax.toFixed(1) + " " + ay.toFixed(1) + "L" + bx.toFixed(1) + " " + by.toFixed(1);
    }
    const e = pts[pts.length - 1];
    return d + "L" + e[0] + " " + e[1];
  }
  const mk = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };

  function build(sec) {
    sec.querySelector(":scope > svg.trace")?.remove();
    const base = sec.getBoundingClientRect();
    const head = sec.querySelector(".cat-h");
    const cards = [...sec.querySelectorAll(".chips .chip")].map(a => {
      const r = a.getBoundingClientRect();
      return { el: a, l: r.left - base.left, r: r.right - base.left, t: r.top - base.top, b: r.bottom - base.top, cx: (r.left + r.right) / 2 - base.left, cy: (r.top + r.bottom) / 2 - base.top };
    });
    if (!cards.length) return;
    // rows by top edge, then serpentine order
    const rows = [];
    for (const c of cards) { const row = rows.find(r => Math.abs(r[0].t - c.t) < 6); row ? row.push(c) : rows.push([c]); }
    const order = [];
    rows.forEach((row, i) => { row.sort((p, q) => p.l - q.l); if (i % 2) row.reverse(); order.push(...row); });
    const svg = mk("svg", { class: "trace", "aria-hidden": "true", focusable: "false", width: Math.round(base.width), height: Math.round(base.height) });
    const key = i => sec.id + ":" + i;
    const links = [];   // {pts, key}
    const pads = [];    // [x, y, linkIndex]
    // lead-in from the category heading into the first chip
    const first = order[0];
    const hb = head ? head.getBoundingClientRect().bottom - base.top - 4 : first.t - 24;
    links.push({ pts: [[first.cx + JOG, hb], [first.cx + JOG, first.t]], pad: [[first.cx + JOG, hb, 0], [first.cx + JOG, first.t, 1]] });
    for (let i = 0; i + 1 < order.length; i++) {
      const a = order[i], b = order[i + 1];
      let pts;
      if (Math.abs(a.t - b.t) < 6) {                     // same row: through the gutter between the chips
        const dir = b.cx > a.cx ? 1 : -1;
        const x1 = dir > 0 ? a.r : a.l, x2 = dir > 0 ? b.l : b.r, xm = (x1 + x2) / 2;
        const y1 = a.cy - 10, y2 = b.cy + 10;
        pts = [[x1, y1], [xm, y1], [xm, y2], [x2, y2]];
      } else {                                           // next row: down through the row gap
        const sg = (i % 2) ? 1 : -1;
        const x1 = a.cx + sg * JOG, x2 = b.cx - sg * JOG, ym = (a.b + b.t) / 2;
        pts = [[x1, a.b], [x1, ym], [x2, ym], [x2, b.t]];
      }
      links.push({ pts, pad: [[pts[0][0], pts[0][1], 0], [pts[pts.length - 1][0], pts[pts.length - 1][1], 1]] });
    }
    // open terminal below the last chip
    const last = order[order.length - 1];
    const tx = last.cx + (order.length % 2 ? -JOG : JOG);
    links.push({ pts: [[tx, last.b], [tx, last.b + 26]], pad: [[tx, last.b, 0], [tx, last.b + 26, 1]], via: true });
    const g = mk("g", {});
    links.forEach((ln, i) => {
      const k = key(i), p = mk("path", { d: chamfer(ln.pts), class: "tr", "data-k": k });
      g.append(p);
      for (const [x, y, end] of ln.pad) {
        const ring = ln.via && end;
        g.append(mk("circle", { cx: x, cy: y, r: ring ? PAD + 1 : PAD, class: ring ? "pad via" : "pad", "data-k": k, "data-e": end ? "1" : "0" }));
      }
      ln.k = k; ln.watch = i < order.length ? (order[i] || order[order.length - 1]) : last;
    });
    svg.append(g);
    sec.prepend(svg);
    // animate each connector when the chip it leads to scrolls into view
    svg.querySelectorAll("[data-k]").forEach(e => {
      const k = e.getAttribute("data-k");
      if (e.tagName === "path") { const len = e.getTotalLength(); e.setAttribute("stroke-dasharray", len.toFixed(1)); e.dataset.len = len.toFixed(1); }
      if (still || drawn.has(k)) e.classList.add("on");
      else e.style.strokeDashoffset = e.dataset.len || "";
    });
    if (still) return;
    links.forEach(ln => {
      if (drawn.has(ln.k)) return;
      const target = ln.watch.el;
      target.__links = (target.__links || []).filter(x => x.svg.isConnected);
      target.__links.push({ svg, k: ln.k });
      io.observe(target);
    });
  }

  function reveal(entries) {
    let n = 0;
    entries.filter(e => e.isIntersecting).sort((p, q) => p.boundingClientRect.top - q.boundingClientRect.top).forEach(e => {
      io.unobserve(e.target);
      for (const { svg, k } of e.target.__links || []) {
        if (drawn.has(k)) continue;
        drawn.add(k);
        svg.querySelectorAll('[data-k="' + CSS.escape(k) + '"]').forEach(el => { el.style.transitionDelay = (el.getAttribute("data-e") === "1" ? (n * 0.22 + 0.8).toFixed(2) : n * 0.22) + "s"; el.classList.add("on"); el.style.strokeDashoffset = ""; });
        n++;
      }
      e.target.__links = [];
    });
  }

  function layout() {
    sections.forEach(build);
  }
  if (!still) io = new IntersectionObserver(reveal, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
  layout();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  addEventListener("load", layout);
  let lastW = innerWidth;
  addEventListener("resize", () => { clearTimeout(to); to = setTimeout(() => { if (innerWidth !== lastW) { lastW = innerWidth; layout(); } }, 150); });
})();
