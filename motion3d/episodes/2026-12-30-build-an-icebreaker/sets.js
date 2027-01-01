// Places and props for the icebreaker Short.
import {THREE, mesh, group, box, cyl, ball, ringGeo, lathe, tube, extrude, poly, toon, flat, paint, rnd, lerp, clamp} from '../../lib/core.js';
import {cloud} from '../../lib/props.js';
import {station, zAt, H, WL, RED, NAVY, YEL, STEEL, DARK, CREAM} from './ship.js';
const PI = Math.PI, ICE = 0xe3f0fa, ICE2 = 0xa9d4f2;
const tmat = (map, color = 0xffffff) => new THREE.MeshToonMaterial({map, color, gradientMap: toon(1).gradientMap});

const iceTex = () => paint(1024, 1024, (c, w, h) => {
  c.fillStyle = '#eaf4fc'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) { c.fillStyle = i % 3 ? 'rgba(130,190,240,.4)' : 'rgba(255,255,255,.9)'; c.beginPath(); c.ellipse(rnd(i) * w, rnd(i + 31) * h, 30 + rnd(i + 7) * 90, 10 + rnd(i + 3) * 26, rnd(i) * 3, 0, 7); c.fill(); }
  c.strokeStyle = 'rgba(110,170,220,.5)'; c.lineWidth = 5; c.lineCap = 'round';
  for (let i = 0; i < 16; i++) { let x = rnd(i + 80) * w, y = rnd(i + 90) * h; c.beginPath(); c.moveTo(x, y); for (let j = 0; j < 4; j++) { x += (rnd(i * 7 + j) - 0.5) * 150; y += (rnd(i * 5 + j + 2) - 0.5) * 150; c.lineTo(x, y); } c.stroke(); }
});
const floeGeo = (i, r = 0.5, th = 0.3) => { const n = 5 + (i % 3), pts = [...Array(n)].map((_, k) => { const a = (k / n) * 2 * PI + rnd(i * 9 + k) * 0.5, q = r * (0.7 + rnd(i * 5 + k) * 0.5); return [Math.cos(a) * q, Math.sin(a) * q]; }); const g = extrude(poly(pts), th, 0.03); g.rotateX(-PI / 2); g.translate(0, -th * 0.72, 0); return g; };

/** Arctic sea seen from the ship: the ship stays at the origin heading +x, the ice scrolls past. */
export const arctic = (scene, o = {}) => {
  const g = group(scene), tex = iceTex(); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(5, 5);
  const water = mesh(new THREE.PlaneGeometry(500, 500), o.water || 0x2f86c9, {parent: g, r: [-PI / 2, 0, 0], mat: toon(o.water || 0x2f86c9, {opacity: 0.86}), line: 0}); water.material = water.material.clone();
  mesh(new THREE.PlaneGeometry(500, 500), o.deep || 0x1d5f9c, {parent: g, r: [-PI / 2, 0, 0], p: [0, -3.2, 0], line: 0, shadow: false});
  const slab = (w, d) => { const s = group(g); const b = mesh(box(w, 0.36, d, 0.05), ICE2, {parent: s, p: [0, -0.04, 0], line: 5}); const top = mesh(new THREE.PlaneGeometry(w - 0.08, d - 0.08), 0xffffff, {parent: s, p: [0, 0.145, 0], r: [-PI / 2, 0, 0], mat: tmat(tex, 0xdbe9f5), line: 0}); top.receiveShadow = true; s.userData = {b, top}; return s; };
  const ahead = slab(60, 60), sideL = slab(120, 30), sideR = slab(120, 30);
  const cracks = [...Array(5)].map((_, i) => mesh(tube([[0, 0.16, 0], [0.5, 0.16, (rnd(i) - 0.5) * 0.5], [1.0, 0.16, (rnd(i + 3) - 0.5) * 0.7], [1.6, 0.16, (rnd(i + 5) - 0.5) * 0.5]], 0.028, 14), 0x4d86b8, {parent: g, line: 0, shadow: false, r: [0, (i - 2) * 0.5, 0]}));
  const floes = [...Array(o.floes || 34)].map((_, i) => mesh(floeGeo(i, 0.34 + rnd(i) * 0.3), ICE, {parent: g, line: 4}));
  const bergs = [...Array(9)].map((_, i) => { const s = 3 + rnd(i) * 5, b = mesh(new THREE.IcosahedronGeometry(1, 0), i % 2 ? 0xe6f4ff : 0xd4ecff, {parent: g, p: [-70 + i * 17 + rnd(i + 2) * 6, s * 0.25, -48 - rnd(i + 5) * 22], s: [s * 1.5, s, s], r: [rnd(i), rnd(i + 1) * 3, 0], line: 0, shadow: false}); b.userData.x = b.position.x; return b; });
  const clouds = o.clouds === false ? [] : [[-12, 17, -50, 3], [10, 21, -56, 3.8], [-2, 27, -60, 4.2], [24, 16, -52, 2.8]].map(([x, y, z, s]) => cloud(g, [x, y, z], s));
  const foam = [...Array(14)].map(() => mesh(ball(0.3, 10, 8), 0xffffff, {parent: g, mat: toon(0xffffff, {opacity: 0.8}), line: 0, s: [1, 0.3, 1]}));
  const api = {
    g, water, ahead, sideL, sideR, floes, cracks, bergs, foam, tex,
    /** edge: x of the unbroken ice in front; half: half-width of the channel; near: z of the cut face nearest the camera (for side views). */
    layout({edge = 2.8, half = 1.7, near = 30, far = -30, sides = true, ice = true} = {}) {
      ahead.visible = ice; sideL.visible = sideR.visible = ice && sides;
      ahead.scale.z = (near - far) / 60; ahead.position.set(edge + 30, 0, (near + far) / 2);
      sideL.position.set(edge - 60, 0, half + 15); sideR.position.set(edge - 60, 0, -half - 15); if (near < 29) sideL.visible = false;
      cracks.forEach((c) => (c.visible = false)); floes.forEach((f) => (f.visible = false)); foam.forEach((f) => (f.visible = false));
    },
    scroll(d) { tex.offset.x = (d / 12) % 1; bergs.forEach((b) => { b.position.x = ((((b.userData.x - d * 0.15 + 80) % 160) + 160) % 160) - 80; }); },
    /** chunks sliding aft along the hull and filling the channel */
    stream(d, {beam = (x) => 1.2, half = 1.7, bow = 2.5, L = 16, gap = 0.3, t = 0, n = floes.length, push = 0} = {}) {
      floes.forEach((f, i) => { if (i >= n) return; const u = (((d / L + i / n) % 1) + 1) % 1, x = bow - u * L, side = i % 2 ? 1 : -1, hb = x > -3.7 ? beam(x) : 0;
        const zIn = hb + gap + push + rnd(i + 3) * 0.22, zOut = (0.15 + rnd(i + 7) * 0.85) * (half - 0.3), k = clamp((-3.3 - x) / 2.5);
        f.visible = true; f.position.set(x, 0.02 + 0.04 * Math.sin(t * 3 + i), side * Math.min(half - 0.25, lerp(zIn, zOut, k))); f.rotation.set(0.08 * Math.sin(t * 2.3 + i), i * 1.7 + u * 3, 0.08 * Math.cos(t * 2 + i * 2)); f.scale.setScalar(1); });
    },
    wake(t, x = -3.9, on = true) { foam.forEach((f, i) => { const u = (t * 0.9 + i / foam.length) % 1; f.visible = on; f.position.set(x - u * 4, 0.03, (rnd(i) - 0.5) * (0.8 + u * 1.6)); f.scale.set(0.6 + u * 1.2, 0.25, 0.6 + u * 1.2); f.material.opacity = 0.8 * (1 - u); }); },
    crack(k, edge) { cracks.forEach((c, i) => { c.visible = k > 0.02; c.position.set(edge - 0.05, 0, (i - 2) * 0.28); c.scale.set(Math.max(0.01, k), 1, 1); }); },
  };
  api.layout(); return api;
};

/** Harbour with a quay and a crane. Ship floats at the origin. */
export const harbor = (scene) => {
  const g = group(scene);
  mesh(new THREE.PlaneGeometry(400, 400), 0x3f9fdc, {parent: g, r: [-PI / 2, 0, 0], mat: toon(0x3f9fdc, {opacity: 0.88}), line: 0});
  mesh(new THREE.PlaneGeometry(400, 400), 0x2a78b8, {parent: g, r: [-PI / 2, 0, 0], p: [0, -3, 0], line: 0, shadow: false});
  mesh(box(80, 3, 16, 0.08), 0xc9ced9, {parent: g, p: [0, -0.9, -10.3]}); mesh(box(80, 0.12, 0.5, 0.03), YEL, {parent: g, p: [0, 0.62, -2.7], line: 0});
  for (let i = 0; i < 9; i++) { mesh(cyl(0.16, 0.2, 0.4, 12), DARK, {parent: g, p: [-12 + i * 3, 0.8, -3.1], line: 4}); mesh(ringGeo(0.42, 0.15, 14), DARK, {parent: g, p: [-13.5 + i * 3, -0.1, -2.25], line: 3}); }
  // gantry crane
  const cr = group(g, {p: [-0.55, 0.6, -5.2]});
  for (const x of [-1.6, 1.6]) { mesh(box(0.4, 8.5, 0.4, 0.05), YEL, {parent: cr, p: [x, 4.25, 0]}); mesh(box(0.4, 8.5, 0.4, 0.05), YEL, {parent: cr, p: [x, 4.25, -2.6]}); mesh(box(0.3, 0.3, 3, 0.05), YEL, {parent: cr, p: [x, 5.5, -1.3], line: 4}); }
  mesh(box(3.6, 0.5, 0.5, 0.05), YEL, {parent: cr, p: [0, 8.6, 0]}); mesh(box(0.7, 0.6, 9.5, 0.06), YEL, {parent: cr, p: [0, 9.0, 1.6]}); mesh(box(1.2, 1.1, 1.3, 0.1), CREAM, {parent: cr, p: [0, 8.2, -1.6]}); mesh(box(1.0, 0.5, 0.06, 0.02), 0x2c3e6b, {parent: cr, p: [0, 8.3, -0.93], line: 0});
  const trolley = mesh(box(0.9, 0.3, 0.9, 0.05), DARK, {parent: cr, p: [0, 8.6, 5.2], line: 4});
  // sheds, container stacks, hills
  [[-9, 0x8fb7d9], [9.5, 0xe8b16b]].forEach(([x, c]) => { mesh(box(6, 3.2, 4.5, 0.08), c, {parent: g, p: [x, 2.2, -12]}); mesh(box(6.4, 0.5, 5, 0.08), 0xd8574a, {parent: g, p: [x, 4.0, -12]}); });
  const cols = [0x4f8fe0, 0x5fc25a, 0xf5c33b, 0xe86fa8, 0xff8a3d]; for (let i = 0; i < 14; i++) mesh(box(2.2, 0.95, 0.95, 0.04), cols[i % 5], {parent: g, p: [3.2 + (i % 4) * 2.35, 1.1 + Math.floor(i / 8) * 1.0, -6.2 - (Math.floor(i / 4) % 2) * 1.1], line: 4});
  for (let i = 0; i < 8; i++) mesh(ball(12, 24, 14), i % 2 ? 0x5fb457 : 0x6cc063, {parent: g, p: [-60 + i * 17, -3, -44 - rnd(i) * 10], s: [1.5, 0.8 + rnd(i + 3) * 0.5, 0.6], line: 0, shadow: false});
  [[-10, 16, -36, 2.8], [9, 19, -40, 3.3], [0, 24, -46, 3.8]].forEach(([x, y, z, s]) => cloud(g, [x, y, z], s));
  return {g, trolley, hookAt: [-0.55, 9.0, 0]};
};
/** Crane hook on a cable: top at y=top, hook at y. */
export const hook = (parent) => { const g = group(parent), cable = mesh(cyl(0.035, 0.035, 1, 8), DARK, {parent: g, line: 3}); const h = group(g); mesh(box(0.34, 0.3, 0.34, 0.05), YEL, {parent: h, p: [0, 0.15, 0], line: 4}); mesh(ringGeo(0.17, 0.05, 16, PI * 1.4), DARK, {parent: h, p: [0, -0.16, 0], r: [0, 0, -2.4], line: 3}); g.userData.set = (x, top, y, z = 0) => { g.position.set(x, 0, z); cable.scale.y = Math.max(0.01, top - y - 0.3); cable.position.y = (top + y + 0.3) / 2; h.position.y = y; }; return g; };

/** Open sea with moving waves. */
export const openSea = (scene) => {
  const geo = new THREE.PlaneGeometry(160, 160, 64, 64); geo.rotateX(-PI / 2); const p = geo.attributes.position, base = Float32Array.from(p.array);
  const sea = mesh(geo, 0x2a7fc4, {parent: scene, line: 0}); sea.frustumCulled = false; sea.castShadow = false;
  const h = (x, z, t, a) => a * (Math.sin(0.42 * z + 1.9 * t) * 0.7 + 0.3 * Math.sin(0.23 * x + 0.61 * z + 1.3 * t) + 0.2 * Math.sin(0.9 * z - 0.4 * x + 2.6 * t));
  const caps = [...Array(22)].map(() => mesh(ball(0.5, 10, 8), 0xffffff, {parent: scene, mat: toon(0xffffff, {opacity: 0.85}), line: 0}));
  [[-12, 17, -50, 3], [10, 21, -56, 3.8], [22, 16, -52, 2.8]].forEach(([x, y, z, s]) => cloud(scene, [x, y, z], s));
  return {sea, h, caps, update(t, a) { for (let i = 0; i < p.count; i++) p.setY(i, h(base[i * 3], base[i * 3 + 2], t, a)); p.needsUpdate = true; geo.computeVertexNormals(); caps.forEach((c, i) => { const x = (rnd(i) - 0.5) * 30, ph = (0.42 * 0 + 1.9 * t), z = (((rnd(i + 9) * 15 - (1.9 / 0.42) * t * 1) % 30) + 30) % 30 - 15; c.position.set(x, h(x, z, t, a) + 0.05, z); c.scale.set(1.6, 0.25, 0.5); c.visible = h(x, z, t, 1) > 0.55; void ph; }); }};
};

/** A slice of the hull seen from the front (beam along x, cut face towards +z). egg 0..1. */
export const hullSlice = (parent, o = {}) => {
  const g = group(parent), D = o.depth || 1.2; let shell, room; const st = (egg) => station(0, 1, egg);
  const pts = (egg, sc = 1, off = 0) => { const s = st(egg), a = []; for (let j = 0; j <= 14; j++) { const y = H * Math.pow(j / 14, 1.5); a.push([zAt(s, y) * sc, off + y * sc]); } const r = a.slice().reverse().map(([x, y]) => [-x, y]); return [...a, ...r.slice(0, -1)]; };
  const inner = group(g, {p: [0, 0, D + 0.05]});
  const set = (egg) => { if (shell) { g.remove(shell); shell.geometry.dispose(); inner.remove(room); room.geometry.dispose(); } const ge = extrude(poly(pts(egg)), D, 0.02); shell = mesh(ge, RED, {parent: g, p: [0, -WL, 0]}); const gi = new THREE.ShapeGeometry(poly(pts(egg, 0.86, H * 0.09))); room = mesh(gi, 0x4a3550, {parent: inner, p: [0, -WL, 0], line: 0, shadow: false}); room.renderOrder = 1; g.userData.egg = egg; };
  set(o.egg ?? 0);
  const bot = mesh(box(1.5, 0.08, D + 0.06, 0.02), NAVY, {parent: g, p: [0, -WL + 0.02, D / 2], line: 0}); void bot;
  mesh(box(2.2, 0.1, D + 0.04, 0.03), 0xd9b98a, {parent: g, p: [0, H - WL + 0.02, D / 2], line: 4});
  // heeling tanks drawn on the cut face
  const tanks = group(g, {p: [0, 0, D + 0.1]}), tk = [-1, 1].map((s) => { const t = group(tanks, {p: [s * 0.6, 0.02, 0]}); mesh(box(0.56, 1.0, 0.06, 0.08), 0x1d2a4f, {parent: t, line: 4}); const w = mesh(box(0.48, 0.92, 0.07, 0.04), 0x4db8ff, {parent: t, line: 0, glow: 0.25}); return {t, w}; });
  const pipe = mesh(box(0.9, 0.12, 0.06, 0.03), 0x1d2a4f, {parent: tanks, p: [0, -0.4, 0], line: 3}), flow = mesh(box(0.86, 0.07, 0.07, 0.02), 0x4db8ff, {parent: tanks, p: [0, -0.4, 0], line: 0, glow: 0.3}), pump = mesh(cyl(0.17, 0.17, 0.08, 20), YEL, {parent: tanks, p: [0, -0.4, 0.02], r: [PI / 2, 0, 0], line: 4}), vane = mesh(box(0.26, 0.05, 0.03, 0.01), DARK, {parent: pump, p: [0, 0.05, 0], line: 0});
  /** a: share of the water in the left tank (0..1) */
  const fill = (a, spin = 0) => { tk.forEach(({w}, i) => { const f = clamp(i ? 1 - a : a, 0.04, 1); w.scale.y = f; w.position.y = -0.46 * (1 - f); }); vane.rotation.y = spin; };
  tanks.visible = false; fill(0.5);
  return {g, set, tanks, fill, pipe, flow, pump, tk};
};

/* ---------- small props ---------- */
export const cracker = (parent) => { const g = group(parent); const tx = paint(256, 256, (c) => { c.fillStyle = '#f2c887'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#d99a4e'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.beginPath(); c.arc(40 + i * 59, 40 + j * 59, 9, 0, 7); c.fill(); } c.strokeStyle = '#e0aa62'; c.lineWidth = 12; c.strokeRect(6, 6, 244, 244); });
  const half = (s) => { const h = group(g); const m = mesh(box(1.1, 0.16, 2.2, 0.04), 0xf2c887, {parent: h, p: [s * 0.55, 0, 0]}); const top = mesh(new THREE.PlaneGeometry(1.06, 2.16), 0xffffff, {parent: m, p: [0, 0.085, 0], r: [-PI / 2, 0, 0], mat: tmat(tx), line: 0}); tx.wrapS = THREE.RepeatWrapping; void top; return h; };
  const a = half(-1), b = half(1); g.userData = {a, b}; return g; };
export const nutcracker = (parent) => { const g = group(parent), arm = (s) => { const a = group(g, {p: [-1.9, 0, 0]}); mesh(box(3.9, 0.26, 0.5, 0.1), STEEL, {parent: a, p: [1.95, s * 0.17, 0]}); mesh(box(1.5, 0.32, 0.56, 0.14), 0xe2574c, {parent: a, p: [3.5, s * 0.17, 0], line: 4}); for (let i = 0; i < 4; i++) mesh(box(0.1, 0.1, 0.5, 0.02), DARK, {parent: a, p: [0.75 + i * 0.22, s * 0.02, 0], line: 0}); return a; }; const up = arm(1), dn = arm(-1); mesh(cyl(0.2, 0.2, 0.62, 16), DARK, {parent: g, p: [-1.9, 0, 0], r: [PI / 2, 0, 0], line: 4});
  const nut = group(g, {p: [-0.85, 0, 0]}); const halves = [-1, 1].map((s) => { const h = group(nut); mesh(new THREE.SphereGeometry(0.42, 20, 14, 0, PI), 0xb07a45, {parent: h, r: [0, s > 0 ? 0 : PI, 0], s: [1, 0.9, 1.1], mat: toon(0xb07a45, {side: 2})}); return h; }); mesh(ball(0.26, 14, 10), 0xe9c48f, {parent: nut, line: 3});
  g.userData = {up, dn, nut, halves}; return g; };
export const apple = (parent, o = {}) => { const g = group(parent, o); mesh(lathe([[0, 0.08], [0.3, 0], [0.62, 0.25], [0.7, 0.62], [0.6, 0.98], [0.34, 1.14], [0.1, 1.06], [0, 1.0]], 36), 0xe2473c, {parent: g}); mesh(cyl(0.03, 0.045, 0.34, 8), 0x7a4b34, {parent: g, p: [0.03, 1.2, 0], r: [0, 0, -0.2], line: 3}); mesh(ball(0.2, 14, 10), 0x5fc25a, {parent: g, p: [0.24, 1.3, 0], s: [1.3, 0.3, 0.7], r: [0, 0, 0.5], line: 3}); mesh(ball(0.1, 10, 8), 0xffffff, {parent: g, p: [-0.34, 0.82, 0.46], s: [1, 1.6, 0.4], line: 0, glow: 0.7}); return g; };
export const barrel = (parent, o = {}) => { const g = group(parent, o); mesh(cyl(0.34, 0.34, 0.9, 20), o.col || 0x4f8fe0, {parent: g, p: [0, 0.45, 0]}); for (const y of [0.12, 0.45, 0.78]) mesh(cyl(0.355, 0.355, 0.06, 20), 0x2f5fa8, {parent: g, p: [0, y, 0], line: 0}); return g; };
export const kitchenScale = (parent, o = {}) => { const g = group(parent, o); mesh(box(1.9, 0.5, 1.5, 0.14), CREAM, {parent: g, p: [0, 0.25, 0]}); const pan = mesh(cyl(1.0, 0.9, 0.1, 36), STEEL, {parent: g, p: [0, 0.62, 0]}); mesh(box(0.9, 0.26, 0.04, 0.05), 0x23213a, {parent: g, p: [0, 0.24, 0.755], line: 3}); g.userData = {pan}; return g; };
export const gasPump = (parent, o = {}) => { const g = group(parent, o); mesh(box(1.0, 0.2, 0.7, 0.04), STEEL, {parent: g, p: [0, 0.1, 0]}); mesh(box(0.8, 1.6, 0.5, 0.1), 0xe2473c, {parent: g, p: [0, 1.0, 0]}); mesh(box(0.56, 0.4, 0.04, 0.04), 0x23213a, {parent: g, p: [0, 1.4, 0.26], line: 3}); mesh(box(0.9, 0.26, 0.56, 0.08), CREAM, {parent: g, p: [0, 1.92, 0]}); mesh(tube([[0.4, 1.2, 0.1], [0.75, 1.3, 0.2], [0.8, 0.6, 0.25], [0.5, 0.5, 0.28], [0.45, 0.95, 0.28]], 0.04, 24), DARK, {parent: g, line: 3}); mesh(box(0.14, 0.3, 0.1, 0.03), STEEL, {parent: g, p: [0.45, 1.05, 0.28], line: 3}); mesh(ball(0.5, 16, 10), 0xffffff, {parent: g, p: [0, 2.05, 0], s: [1, 0.35, 0.7], line: 4}); mesh(ball(0.5, 16, 10), 0xffffff, {parent: g, p: [-0.5, 0.12, 0.3], s: [1, 0.35, 0.9], line: 4}); return g; };
export const northPole = (parent, o = {}) => { const g = group(parent, o); for (let i = 0; i < 7; i++) mesh(cyl(0.13, 0.13, 0.4, 14), i % 2 ? 0xffffff : 0xe2473c, {parent: g, p: [0, 0.2 + i * 0.4, 0], line: i ? 0 : 4}); mesh(cyl(0.135, 0.135, 2.8, 14), 0xffffff, {parent: g, p: [0, 1.4, 0], mat: flat(0xffffff, 0)}); mesh(ball(0.26, 18, 12), YEL, {parent: g, p: [0, 3.0, 0]}); mesh(ball(0.6, 16, 10), 0xffffff, {parent: g, p: [0, 0.05, 0], s: [1, 0.3, 1], line: 4}); return g; };
export const towTruck = (parent, o = {}) => { const g = group(parent, o); mesh(box(2.3, 0.3, 1.05, 0.06), DARK, {parent: g, p: [0, 0.42, 0]}); mesh(box(0.85, 0.85, 1.05, 0.12), YEL, {parent: g, p: [0.72, 0.95, 0]}); mesh(box(0.06, 0.4, 0.85, 0.02), 0x8fd0f0, {parent: g, p: [1.14, 1.08, 0], line: 0, glow: 0.2}); mesh(box(1.3, 0.24, 1.0, 0.05), YEL, {parent: g, p: [-0.5, 0.68, 0], line: 4}); mesh(box(1.7, 0.12, 0.14, 0.04), DARK, {parent: g, p: [-0.75, 1.25, 0], r: [0, 0, -0.5], line: 4}); mesh(cyl(0.02, 0.02, 0.6, 6), DARK, {parent: g, p: [-1.48, 1.36, 0], line: 0}); mesh(ringGeo(0.09, 0.03, 10, PI * 1.4), STEEL, {parent: g, p: [-1.48, 1.0, 0], line: 3}); mesh(ball(0.1, 10, 8), 0xff8a3d, {parent: g, p: [0.72, 1.46, 0], line: 3, glow: 1});
  const wheels = [[0.72, 0.5], [0.72, -0.5], [-0.7, 0.5], [-0.7, -0.5]].map(([x, z]) => mesh(cyl(0.27, 0.27, 0.22, 18), 0x23213a, {parent: g, p: [x, 0.27, z], r: [PI / 2, 0, 0], line: 4})); g.userData = {wheels}; return g; };
/** Toy polar bear, front = +x, about 1.2 high. */
export const bear = (parent, o = {}) => { const g = group(parent, o), W = 0xffffff, b = group(g); mesh(ball(0.5, 24, 16), W, {parent: b, p: [0, 0.55, 0], s: [1.35, 0.95, 1]});
  const legs = [[0.42, 0.26], [0.42, -0.26], [-0.42, 0.26], [-0.42, -0.26]].map(([x, z]) => mesh(cyl(0.15, 0.17, 0.4, 12), W, {parent: b, p: [x, 0.2, z]}));
  const head = group(b, {p: [0.66, 0.92, 0]}); mesh(ball(0.34, 22, 14), W, {parent: head}); mesh(ball(0.17, 14, 10), 0xf4f1ea, {parent: head, p: [0.27, -0.07, 0], s: [1.2, 0.8, 0.9], line: 3}); mesh(ball(0.06, 10, 8), 0x23213a, {parent: head, p: [0.46, -0.03, 0], line: 0});
  for (const z of [-0.2, 0.2]) { mesh(ball(0.11, 10, 8), W, {parent: head, p: [-0.05, 0.3, z], line: 3}); } const eyes = [-0.14, 0.14].map((z) => mesh(ball(0.045, 10, 8), 0x23213a, {parent: head, p: [0.27, 0.1, z], line: 0})); mesh(ball(0.1, 10, 8), W, {parent: b, p: [-0.68, 0.62, 0], line: 3});
  g.userData = {b, head, legs, eyes}; return g; };
export const mug = (parent, o = {}) => { const g = group(parent, o); mesh(lathe([[0, 0], [0.3, 0], [0.32, 0.6], [0.27, 0.6], [0.25, 0.08], [0, 0.08]], 24), 0x3f8fe0, {parent: g}); mesh(cyl(0.26, 0.26, 0.04, 20), 0x6b4229, {parent: g, p: [0, 0.5, 0], line: 0}); mesh(ringGeo(0.17, 0.05, 14, PI), 0x3f8fe0, {parent: g, p: [0.3, 0.32, 0], r: [0, 0, -PI / 2], line: 3}); return g; };
export const bigEngine = (parent) => { const g = group(parent); mesh(box(1.4, 0.62, 0.95, 0.08), 0xff8a3d, {parent: g, p: [0, 0.31, 0]}); for (const x of [-0.48, -0.16, 0.16, 0.48]) { mesh(cyl(0.13, 0.13, 0.34, 16), STEEL, {parent: g, p: [x, 0.79, 0], line: 4}); mesh(cyl(0.16, 0.16, 0.08, 16), DARK, {parent: g, p: [x, 0.98, 0], line: 3}); } return g; };
export const spoon = (parent, o = {}) => { const g = group(parent, o); mesh(ball(0.6, 24, 16), STEEL, {parent: g, s: [1.25, 0.28, 0.85]}); mesh(box(2.0, 0.09, 0.2, 0.04), STEEL, {parent: g, p: [-1.6, 0.06, 0]}); return g; };
export const ridge = (parent, o = {}) => { const g = group(parent, o), bl = [...Array(46)].map((_, i) => { const a = rnd(i) * 2 - 1, hgt = (1 - a * a) * 1.5 * rnd(i + 20), m = mesh(box(0.7 + rnd(i + 2) * 0.6, 0.3, 0.6 + rnd(i + 4) * 0.5, 0.04), i % 3 ? ICE : ICE2, {parent: g, p: [a * 1.5, 0.1 + hgt, (rnd(i + 9) - 0.5) * 9], r: [(rnd(i + 1) - 0.5) * 1.3, rnd(i + 6) * 3, (rnd(i + 8) - 0.5) * 1.3], line: 4}); m.userData.p = m.position.clone(); return m; }); const keel = [...Array(20)].map((_, i) => { const a = rnd(i + 40) * 2 - 1, m = mesh(box(0.7, 0.3, 0.7, 0.04), ICE2, {parent: g, p: [a * 1.2, -0.3 - (1 - a * a) * 1.3 * rnd(i + 60), (rnd(i + 70) - 0.5) * 9], r: [rnd(i) * 2, rnd(i + 6) * 3, rnd(i + 8)], line: 4}); m.userData.p = m.position.clone(); return m; }); g.userData = {bl, keel}; return g; };
export const sandBlock = (parent) => { const g = group(parent); const tx = paint(256, 256, (c) => { c.fillStyle = '#c98f55'; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 900; i++) { c.fillStyle = i % 2 ? '#a8713f' : '#e3b684'; c.fillRect(rnd(i) * 256, rnd(i + 1000) * 256, 3, 3); } }, [3, 2]); const sheet = mesh(box(5.5, 0.06, 3.4, 0.02), 0xc98f55, {parent: g, p: [0, 0.03, 0], mat: tmat(tx)}); const blk = group(g); mesh(box(1.5, 0.6, 1.0, 0.1), RED, {parent: blk, p: [0, 0.38, 0]}); mesh(box(1.52, 0.18, 1.02, 0.05), NAVY, {parent: blk, p: [0, 0.16, 0], line: 0}); g.userData = {sheet, blk}; return g; };
