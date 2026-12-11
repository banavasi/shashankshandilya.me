/**
 * Orbital mark, B2 "Elastic Bulge (Snappy)". Zero dependencies, ES module, SSR-safe at import.
 *
 *   import { mountOrbital } from "./orbital-b2.js";
 *   const logo = mountOrbital(document.querySelector(".orbital-b2"));
 *   logo.trigger();   // break out now
 *   logo.destroy();   // remove listeners and stop the loop (call on unmount)
 *
 * Anatomy: ring = body, centre disc = eye, terracotta dot = electron.
 * Behaviour: eased orbit, breathing, glances, blinks (sometimes double), eye follows the cursor.
 * Every 3.5-5s (first at ~2s), or on click / trigger(), it shoves a random spot on the solid wall:
 * angle = electron + 90..270 deg, at least 45 deg from the previous pick. That side of the ring pops out,
 * the mark spins up, then springs back. prefers-reduced-motion: static resting pose, no loop, no break-out.
 */
const C = 32, ELEC_BASE = -45, R_ELEC = 21, DEG = Math.PI / 180;
const RING_D = "M55.64 23.86A25 25 0 1 1 40.14 8.36L37.53 15.93A17 17 0 1 0 48.07 26.47Z";
const EYE_REST = [3.4, -3.4];
const CFG = { k: 150, c: 13, eyeR: 6.5, range: 640, blink: [1.8, 4.8], blinkDur: 0.18, blinkDepth: 0.9, wob: 6,
  w: 0.12, p: 0.16, h: 0.28, kp: 430, cp: 24, kr: 380, cr: 9 };
export const VIEWBOX = "-14 -14 92 92";

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rand = (a, b) => a + Math.random() * (b - a);
const angDiff = (a, b) => Math.abs(((a - b + 540) % 360) - 180);

/** SVG markup for the animated mark. Pass label to expose it to screen readers; otherwise it is decorative. */
export function markup(label) {
  const a11y = label ? 'role="img" aria-label="' + label + '"' : 'aria-hidden="true" focusable="false"';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + VIEWBOX + '" fill="currentColor" ' + a11y + '>' +
    '<g data-p="all"><g data-p="spin"><path data-p="ring" d="' + RING_D + '"/></g>' +
    '<g data-p="eye" transform="translate(' + (C + EYE_REST[0]) + ' ' + (C + EYE_REST[1]) + ')"><g data-p="lid"><circle r="7.5"/></g></g>' +
    '<g data-p="orb" transform="translate(32 32) rotate(-45) translate(21 0)"><circle class="a" r="5.5"/></g></g></svg>';
}

function ringPath(A, c0, s) {
  const g = (deg) => { const d = ((deg - c0 + 540) % 360) - 180; return Math.exp(-(d / s) * (d / s)); };
  const pt = (r, a) => (C + r * Math.cos(a * DEG)).toFixed(2) + " " + (C + r * Math.sin(a * DEG)).toFixed(2);
  let d = "M" + pt(25 + A * g(-19), -19);
  for (let a = -17; a <= 289; a += 2) d += "L" + pt(25 + A * g(a), a);
  d += "L" + pt(25 + A * g(289), 289) + "L" + pt(17 + 0.5 * A * g(289), 289);
  for (let a = 287; a >= -19; a -= 2) d += "L" + pt(17 + 0.5 * A * g(a), a);
  return d + "Z";
}

// One shared pointer listener for all mounted marks.
const pointer = { x: 0, y: 0, t: -1e9 };
let pointerUsers = 0;
const onMove = (e) => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.t = performance.now() / 1000; };
const onLeave = () => { pointer.t = -1e9; };
function pointerAttach() { if (pointerUsers++ === 0) { addEventListener("pointermove", onMove, { passive: true }); document.documentElement.addEventListener("pointerleave", onLeave); } }
function pointerDetach() { if (--pointerUsers === 0) { removeEventListener("pointermove", onMove); document.documentElement.removeEventListener("pointerleave", onLeave); } }

/**
 * Mount on a wrapper element (class "orbital-b2"). If it has no <svg>, one is injected.
 * opts: { tracking = true, reduced = auto from prefers-reduced-motion, label }
 * returns { trigger, setTracking, setReduced, destroy }
 */
export function mountOrbital(host, opts) {
  const o = Object.assign({ tracking: true, reduced: null, label: "" }, opts || {});
  let svg = host.querySelector("svg");
  if (!svg) { host.insertAdjacentHTML("afterbegin", markup(o.label)); svg = host.querySelector("svg"); }
  const q = (n) => svg.querySelector('[data-p="' + n + '"]');
  const all = q("all"), spin = q("spin"), ring = q("ring"), orb = q("orb"), eye = q("eye"), lid = q("lid");
  const mq = matchMedia("(prefers-reduced-motion: reduce)");
  const st = { th: 0, ex: EYE_REST[0], ey: EYE_REST[1], vx: 0, vy: 0, last: 0, raf: 0, dead: false, visible: true,
    nextBlink: 0, blinkAt: -1, dbl: false, nextGaze: 0, until: 0, mode: "elec", gang: 0,
    phase: "idle", pt: 0, nextBO: 0, forced: false, bo: 0, bov: 0, ramp: 0, off: 180, lastOff: -999, lastD: "" };

  const reduced = () => (o.reduced === null ? mq.matches : !!o.reduced);

  function pose(P) {
    const f = (n) => n.toFixed(3), fd = P.fdeg;
    spin.setAttribute("transform", "translate(32 32) rotate(" + f(fd) + ") translate(" + f(P.shift) + " 0) scale(" + f(P.fsx) + " " + f(P.fsy) + ") rotate(" + f(-fd) + ") translate(-32 -32) rotate(" + f(P.th) + " 32 32)");
    const d = Math.abs(P.bump) > 0.001 ? ringPath(P.bump, P.c0, P.bw) : RING_D;
    if (d !== st.lastD) { ring.setAttribute("d", d); st.lastD = d; }
    orb.setAttribute("transform", "translate(32 32) rotate(" + f(P.edeg) + ") translate(" + f(R_ELEC + P.dr) + " 0) scale(" + f(P.osx) + " " + f(P.osy) + ")");
    eye.setAttribute("transform", "translate(" + f(C + P.ex) + " " + f(C + P.ey) + ") rotate(" + f(P.ang) + ") scale(" + f(P.esx) + " " + f(P.esy) + ") rotate(" + f(-P.ang) + ")");
    lid.setAttribute("transform", "scale(1 " + f(P.lid) + ")");
    all.setAttribute("transform", "translate(0 " + f(P.ty) + ") translate(32 32) scale(" + P.sc.toFixed(4) + ") translate(-32 -32)");
  }
  const REST = { th: 0, fdeg: ELEC_BASE, shift: 0, fsx: 1, fsy: 1, bump: 0, c0: ELEC_BASE, bw: 30, edeg: ELEC_BASE, dr: 0, osx: 1, osy: 1,
    ex: EYE_REST[0], ey: EYE_REST[1], ang: 0, esx: 1, esy: 1, lid: 1, sc: 1, ty: 0 };

  function tick(now) {
    if (st.dead || reduced()) return;
    const t = now / 1000, dt = st.last ? Math.min(0.05, t - st.last) : 0.016;
    st.last = t;
    const wob = CFG.wob * Math.sin(t * 2 * Math.PI / 3.1) * Math.cos(t * 2 * Math.PI / 5.3) * (1 - clamp(st.bo, 0, 1));

    // break-out state machine: wind -> push -> hold -> release -> idle
    if (!st.nextBO) st.nextBO = t + 2;
    const el = t - st.pt;
    if (st.phase === "idle" && (st.forced || t > st.nextBO)) {
      st.phase = "wind"; st.pt = t; st.forced = false;
      let off = wob + rand(90, 270);
      for (let n = 0; n < 30 && angDiff(off, st.lastOff) < 45; n++) off = wob + rand(90, 270);
      st.off = off; st.lastOff = off;
    } else if (st.phase === "wind" && el > CFG.w) { st.phase = "push"; st.pt = t; }
    else if (st.phase === "push" && el > CFG.p) { st.phase = "hold"; st.pt = t; }
    else if (st.phase === "hold" && el > CFG.h) { st.phase = "release"; st.pt = t; st.blinkAt = t; st.dbl = false; }
    else if (st.phase === "release" && el > 1.0) { st.phase = "idle"; st.nextBO = t + rand(3.5, 5); }
    let tgt = 0, k = 230, c = 12;
    if (st.phase === "wind") { tgt = -0.16; k = 200; c = 20; }
    else if (st.phase === "push") { tgt = 1; k = CFG.kp; c = CFG.cp; }
    else if (st.phase === "hold") { tgt = 1 + 0.03 * Math.sin(t * 55); k = CFG.kp; c = CFG.cp; }
    else if (st.phase === "release") { tgt = 0; k = CFG.kr; c = CFG.cr; }
    st.bov += ((tgt - st.bo) * k - st.bov * c) * dt;
    st.bo += st.bov * dt;
    if (st.phase === "idle" && Math.abs(st.bo) < 0.002 && Math.abs(st.bov) < 0.02) { st.bo = 0; st.bov = 0; }
    st.ramp += ((st.phase === "wind" || st.phase === "push" || st.phase === "hold" ? 1 : 0) - st.ramp) * (1 - Math.exp(-dt * 6));
    const bo = st.bo;

    // orbit
    const w = 0.5 + 0.5 * Math.sin(t * 2 * Math.PI / 7.5);
    st.th += (24 + 26 * w * w) * (1 + 1.4 * st.ramp) * dt;
    const gdeg = ELEC_BASE + st.th, edeg = gdeg + wob, dirD = gdeg + st.off;

    // gaze: electron -> glances -> cursor -> locked on the break-out spot
    let gx = Math.cos(edeg * DEG), gy = Math.sin(edeg * DEG);
    if (t > st.nextGaze) {
      const r = Math.random(), d = rand(0.45, 0.9);
      st.mode = r < 0.45 ? "fwd" : r < 0.72 ? "away" : "elec"; st.gang = rand(0, 6.283);
      st.until = t + d; st.nextGaze = t + d + rand(1.6, 3.4);
    }
    if (t > st.until) st.mode = "elec";
    if (st.mode === "fwd") { gx = 0; gy = 0; }
    if (st.mode === "away") { gx = 0.7 * Math.cos(st.gang); gy = 0.7 * Math.sin(st.gang); }
    const locked = st.phase !== "idle" && st.phase !== "release";
    if (o.tracking && t - pointer.t < 4 && !locked) {
      const r = svg.getBoundingClientRect();
      const dx = pointer.x - (r.left + r.width / 2), dy = pointer.y - (r.top + r.height / 2), dist = Math.hypot(dx, dy);
      if (dist < CFG.range && dist > 0.5) {
        const amp = Math.max(0.35, Math.min(1, dist / Math.max(40, r.width * 0.8)));
        gx = dx / dist * amp; gy = dy / dist * amp;
      }
    }
    if (locked) { gx = Math.cos(dirD * DEG); gy = Math.sin(dirD * DEG); }
    st.vx += ((gx * CFG.eyeR - st.ex) * CFG.k - st.vx * CFG.c) * dt;
    st.vy += ((gy * CFG.eyeR - st.ey) * CFG.k - st.vy * CFG.c) * dt;
    st.ex += st.vx * dt; st.ey += st.vy * dt;

    // blink
    if (!st.nextBlink) st.nextBlink = t + rand(CFG.blink[0], CFG.blink[1]);
    if (st.blinkAt < 0 && t > st.nextBlink) { st.blinkAt = t; st.dbl = Math.random() < 0.25; }
    let lidS = 1;
    if (st.blinkAt >= 0) {
      const p = (t - st.blinkAt) / CFG.blinkDur;
      if (p >= 1) {
        if (st.dbl) { st.dbl = false; st.blinkAt = t; } else { st.blinkAt = -1; st.nextBlink = t + rand(CFG.blink[0], CFG.blink[1]); }
      } else lidS = 1 - CFG.blinkDepth * Math.sin(Math.PI * p);
    }

    const ux = Math.cos(dirD * DEG), uy = Math.sin(dirD * DEG), br = 2 * Math.PI / 4.4;
    pose({ th: st.th, fdeg: dirD, shift: 3 * bo, fsx: 1 + 0.08 * bo, fsy: 1 - 0.03 * bo, bump: 5 * bo, c0: ELEC_BASE + st.off, bw: 30,
      edeg: edeg, dr: 2.5 * bo, osx: 1 + 0.25 * bo, osy: 1 - 0.1 * bo,
      ex: st.ex + ux * 3.5 * bo, ey: st.ey + uy * 3.5 * bo, ang: dirD, esx: 1 + 0.4 * bo, esy: 1 - 0.2 * bo, lid: lidS,
      sc: 1 + 0.018 * Math.sin(t * br), ty: 0.55 * Math.sin(t * br - 0.7) });
    st.raf = requestAnimationFrame(tick);
  }

  function stop() { cancelAnimationFrame(st.raf); st.raf = 0; }
  function apply() {
    stop(); st.last = 0;
    if (reduced()) { pose(REST); st.phase = "idle"; st.bo = 0; st.bov = 0; st.forced = false; }
    else if (st.visible && !document.hidden) st.raf = requestAnimationFrame(tick);
  }
  const onClick = () => api.trigger();
  const onMq = () => apply();
  const onVis = () => apply();
  const io = typeof IntersectionObserver === "function" ? new IntersectionObserver((es) => { st.visible = es[es.length - 1].isIntersecting; apply(); }) : null;
  pointerAttach();
  host.addEventListener("click", onClick);
  if (mq.addEventListener) mq.addEventListener("change", onMq);
  document.addEventListener("visibilitychange", onVis);
  if (io) io.observe(host);
  apply();

  const api = {
    trigger() { if (!reduced() && st.phase === "idle") st.forced = true; },
    setTracking(on) { o.tracking = !!on; },
    setReduced(on) { o.reduced = on === null || on === undefined ? null : !!on; apply(); },
    destroy() {
      if (st.dead) return;
      st.dead = true; stop(); pointerDetach();
      host.removeEventListener("click", onClick);
      if (mq.removeEventListener) mq.removeEventListener("change", onMq);
      document.removeEventListener("visibilitychange", onVis);
      if (io) io.disconnect();
    },
  };
  return api;
}
