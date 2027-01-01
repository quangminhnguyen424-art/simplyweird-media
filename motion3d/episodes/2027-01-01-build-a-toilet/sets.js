// Sets and extras for the toilet film: plain studios, the bathroom, the house cut open (drain, sink trap, vent), small props.
import {THREE, mesh, group, box, cyl, ball, ringGeo, lathe, extrude, poly, paint, toon, clamp} from '../../lib/core.js';
import {samp, band, sub, layer, shapeGeo, PORC, WATER, AIR, INK, STEEL, PVC, WOOD, WAX} from './toilet.js';
const HALF = Math.PI / 2;
const plane = (g, w, d, c, p, o = {}) => mesh(new THREE.PlaneGeometry(w, d), c, {parent: g, p, r: [-HALF, 0, 0], line: 0, ...o});
const tex = (map) => new THREE.MeshToonMaterial({map, gradientMap: toon(1).gradientMap});

/** Plain studio for cutaway shots: one colour, soft floor. */
export const studio = (st, top, bottom, o = {}) => { const s = st.scene(top, bottom, {area: 9, ...o}); plane(s, 200, 200, new THREE.Color(bottom).getHex(), [0, 0, 0]); return s; };

/** Tiled bathroom, floor at y 0, back wall at z -2.6. */
export const bathroom = (scene) => {
  const g = group(scene);
  const tiles = (a, b, n) => paint(512, 512, (c) => { c.fillStyle = a; c.fillRect(0, 0, 512, 512); c.strokeStyle = b; c.lineWidth = 10; for (let i = 0; i <= n; i++) { c.beginPath(); c.moveTo((i * 512) / n, 0); c.lineTo((i * 512) / n, 512); c.moveTo(0, (i * 512) / n); c.lineTo(512, (i * 512) / n); c.stroke(); } }, [6, 6]);
  plane(g, 40, 30, 0xffffff, [0, 0, 4], {mat: tex(paint(512, 512, (c) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.fillStyle = (i + j) % 2 ? '#e9eef5' : '#c9d6e6'; c.fillRect(i * 128, j * 128, 128, 128); } }, [8, 6]))});
  mesh(new THREE.PlaneGeometry(40, 9), 0xffffff, {parent: g, p: [0, 4.5, -2.6], mat: tex(tiles('#8fd3d6', '#6fbcc2', 4)), line: 0});
  mesh(new THREE.PlaneGeometry(40, 14), 0xfff3d6, {parent: g, p: [0, 16, -2.6], line: 0});
  mesh(box(40, 0.3, 0.2, 0.05), 0xf7f4ee, {parent: g, p: [0, 9.05, -2.5], line: 3});
  const win = group(g, {p: [-3.3, 6.2, -2.55]}); mesh(box(2.4, 2.4, 0.16, 0.06), 0xf7f4ee, {parent: win}); mesh(box(2.0, 2.0, 0.18, 0.03), 0x9fdcff, {parent: win, line: 0, glow: 0.4}); mesh(box(0.1, 2.0, 0.2, 0.02), 0xf7f4ee, {parent: win, line: 0}); mesh(box(2.0, 0.1, 0.2, 0.02), 0xf7f4ee, {parent: win, line: 0});
  const rail = group(g, {p: [3.4, 4.6, -2.45]}); mesh(cyl(0.06, 0.06, 2.0, 10), STEEL, {parent: rail, r: [0, 0, HALF], line: 3}); mesh(box(1.5, 1.9, 0.1, 0.05), 0xff8fa8, {parent: rail, p: [0, -0.95, 0.1]});
  mesh(box(3.0, 0.06, 1.8, 0.03), 0xffd76a, {parent: g, p: [0, 0.03, 3.0]});
  return g;
};
/** A bucket, open at the top, bottom at y 0. userData.water */
export const bucket = (parent) => {
  const g = group(parent); mesh(lathe([[0, 0], [0.5, 0], [0.68, 1.1], [0.62, 1.1], [0.46, 0.08], [0, 0.08]], 28), 0x4f8fe0, {parent: g, mat: toon(0x4f8fe0, {side: THREE.DoubleSide})});
  const water = mesh(cyl(0.6, 0.56, 0.06, 24), WATER, {parent: g, p: [0, 0.95, 0], line: 0, glow: 0.5, shadow: false}); mesh(ringGeo(0.62, 0.035, 28, Math.PI), STEEL, {parent: g, p: [0, 1.1, 0], line: 0});
  g.userData = {water}; return g;
};
/** A wall tap on a short pipe. Spout tip at [0.55, -0.12, 0]. */
export const tap = (parent) => { const g = group(parent); mesh(cyl(0.12, 0.12, 1.4, 14), STEEL, {parent: g, p: [-0.5, 0.1, 0], r: [0, 0, HALF], line: 3}); mesh(cyl(0.1, 0.1, 0.4, 12), STEEL, {parent: g, p: [0.45, -0.05, 0], line: 3}); mesh(box(0.5, 0.12, 0.14, 0.05), 0xe2574c, {parent: g, p: [0.1, 0.42, 0], line: 3}); mesh(cyl(0.05, 0.05, 0.3, 8), STEEL, {parent: g, p: [0.1, 0.27, 0], line: 3}); return g; };
/** A soybean-paste test sausage. */
export const sausage = (parent) => { const g = group(parent); mesh(cyl(0.16, 0.16, 0.6, 14), 0xc98a4b, {parent: g, r: [0, 0, HALF], line: 3}); for (const x of [-0.3, 0.3]) mesh(ball(0.16, 14, 10), 0xc98a4b, {parent: g, p: [x, 0, 0], line: 3}); return g; };
/** Floor flange (flat ring around the drain) and the wax ring that goes on it. userData.ring */
export const flange3 = (parent) => {
  const g = group(parent); mesh(cyl(0.95, 0.95, 0.08, 36), STEEL, {parent: g, p: [0, 0.04, 0], line: 3}); mesh(cyl(0.44, 0.44, 0.1, 28), AIR, {parent: g, p: [0, 0.05, 0], line: 0});
  for (const x of [-0.72, 0.72]) { mesh(cyl(0.05, 0.05, 0.5, 8), 0xd9a441, {parent: g, p: [x, 0.3, 0], line: 3}); }
  const ring = mesh(ringGeo(0.52, 0.17, 36), WAX, {parent: g, p: [0, 0.2, 0], r: [HALF, 0, 0]}); g.userData = {ring}; return g;
};
/** Clipboard for the tester. */
export const clipboard = (parent) => { const g = group(parent); mesh(box(0.5, 0.66, 0.05, 0.03), 0xa8683a, {parent: g}); mesh(box(0.42, 0.54, 0.02, 0.01), 0xffffff, {parent: g, p: [0, -0.03, 0.03], line: 0}); mesh(box(0.2, 0.08, 0.05, 0.02), STEEL, {parent: g, p: [0, 0.3, 0.03], line: 2}); return g; };
/** A power drill. */
export const drill = (parent) => { const g = group(parent); mesh(box(0.7, 0.3, 0.26, 0.08), 0xffc93f, {parent: g}); mesh(box(0.22, 0.5, 0.22, 0.06), 0x23212f, {parent: g, p: [-0.15, -0.36, 0]}); mesh(cyl(0.035, 0.02, 0.45, 8), STEEL, {parent: g, p: [0.56, 0, 0], r: [0, 0, HALF], line: 2}); return g; };

/* ---------- the house, cut open ---------- */
const TD = samp([[-1.6, 3.3], [-1.6, 2.85], [-1.3, 2.64], [0, 2.56], [1.9, 2.47], [2.35, 2.42], [2.5, 2.15], [2.5, 1.0], [2.5, -0.25], [2.75, -0.72], [3.7, -0.86]], 120);
const SD = samp([[0.9, 4.6], [0.9, 4.05], [0.93, 3.84], [1.1, 3.72], [1.27, 3.84], [1.3, 4.08], [1.42, 4.2], [1.7, 4.16], [1.88, 3.95], [1.9, 3.3], [1.9, 2.75], [1.95, 2.52]], 100);
const VT = [...Array(41)].map((_, i) => [2.5, 2.3 + (i / 40) * 7.5]);
const iBot = SD.reduce((b, p, i) => (i < 45 && p[1] < SD[b][1] ? i : b), 0), iCr = SD.reduce((b, p, i) => (i > iBot && i < 70 && p[1] > SD[b][1] ? i : b), iBot + 1);
const yW = SD[iCr][1] - 0.09, i0 = SD.findIndex((p) => p[1] <= yW);
export const makeHouse = (scene) => {
  const root = group(scene), Z = 0.5, dyn = [];
  mesh(box(6.6, 8, 0.6, 0.05), 0xf6e7c8, {parent: root, p: [0, 4, 0]});
  mesh(extrude(poly([[-3.9, 8], [3.9, 8], [0, 10.4]]), 0.8, 0.04), 0xd8574a, {parent: root, p: [0, 0, -0.4]});
  mesh(box(6.6, 0.3, 0.84, 0.03), WOOD, {parent: root, p: [0, 3.15, 0]});
  mesh(box(9.4, 1.5, 0.9, 0.05), 0x8a6a4a, {parent: root, p: [0.4, -0.76, 0]}); mesh(box(9.4, 0.16, 0.96, 0.05), 0x6cc063, {parent: root, p: [0.4, 0.02, 0], line: 3});
  layer(shapeGeo([[-2.6, 0.1], [-1.5, 0.1], [-1.5, 2.2], [-2.6, 2.2]]), 0xa8683a, Z - 0.1, root); layer(shapeGeo([[-0.6, 1.0], [0.8, 1.0], [0.8, 2.2], [-0.6, 2.2]]), 0x9fdcff, Z - 0.1, root);
  layer(shapeGeo([[-0.9, 5.4], [0.3, 5.4], [0.3, 6.8], [-0.9, 6.8]]), 0x9fdcff, Z - 0.1, root);
  /* the fixtures upstairs */
  const wc = group(root, {p: [-1.6, 3.3, 0.7]}); mesh(lathe([[0, 0], [0.26, 0], [0.22, 0.3], [0.42, 0.62], [0.44, 0.72], [0, 0.72]], 20), PORC, {parent: wc, line: 4}); mesh(box(0.34, 0.8, 0.7, 0.06), PORC, {parent: wc, p: [-0.52, 0.95, 0], line: 4}); mesh(box(0.4, 0.14, 0.5, 0.05), PORC, {parent: wc, p: [-0.3, 0.62, 0], line: 4});
  const sink = group(root, {p: [0.9, 4.6, 0.7]}); mesh(box(1.1, 0.32, 0.7, 0.1), PORC, {parent: sink, p: [0, 0.16, 0], line: 4}); mesh(cyl(0.05, 0.05, 0.4, 8), STEEL, {parent: sink, p: [0.38, 0.5, 0], line: 3}); mesh(box(0.3, 0.07, 0.08, 0.03), STEEL, {parent: sink, p: [0.26, 0.7, 0], line: 3});
  /* pipes */
  const pipe = (pts, w, par = root) => { const g = group(par); layer(band(pts, w + 0.14), INK, Z, g); layer(band(pts, w + 0.08), PVC, Z + 0.012, g); layer(band(pts, w), AIR, Z + 0.024, g); return g; };
  pipe(TD, 0.3); pipe(SD, 0.16);
  const cap = layer(shapeGeo([[2.28, 2.5], [2.72, 2.5], [2.72, 2.62], [2.28, 2.62]]), INK, Z + 0.05, root);
  const vent = group(root); let vk = -1;
  const W = (w) => { const m = layer(new THREE.BufferGeometry(), WATER, Z + 0.04, root); m.userData.w = w; dyn.push(m); return m; };
  const slug = W(0.3), trapW = W(0.16), sewer = W(0.3);
  const put = (m, pts) => { m.geometry.dispose(); m.geometry = band(pts, m.userData.w); m.visible = true; };
  const P = (pts, u) => { const k = clamp(u) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(k)), f = k - i; return root.localToWorld(new THREE.Vector3(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f, Z + 0.3)); };
  const anchor = (x, y) => group(root, {p: [x, y, Z + 0.1]});
  const api = {root, cap, A: {trap: anchor(1.1, 3.78), tee: anchor(2.5, 2.4), top: anchor(2.5, 9.8), mid: anchor(2.5, 6.2), wc: anchor(-1.6, 4.0), sink: anchor(0.9, 4.9), stack: anchor(2.5, 1.0), sewer: anchor(3.2, -0.8)},
    /** k 0..1: how much of the vent pipe is built (0 = none, stack is capped) */
    vent(k) { cap.visible = k <= 0.001; vent.visible = k > 0.001; if (k > 0.001 && Math.abs(k - vk) > 0.004) { vk = k; vent.clear(); pipe(sub(VT, 0, k), 0.2, vent); } },
    /** a slug of flush water, head at u (0 toilet .. 1 sewer) */
    slug(u, len = 0.16) { if (u <= 0 || u - len >= 1) { slug.visible = false; return; } put(slug, sub(TD, u - len, u)); },
    /** k 1 = sink trap full, 0 = sucked dry */
    trap(k) { if (k <= 0.03) { trapW.visible = false; return; } const a = Math.round(i0 + (iCr - i0) * (1 - k)); put(trapW, SD.slice(a, iCr + 1)); },
    sewer(on) { if (on) put(sewer, sub(TD, 0.82, 1)); else sewer.visible = false; },
    td: (u) => P(TD, u), sd: (u) => P(SD, u), vt: (u) => P(VT, u),
    reset() { api.vent(0); api.slug(0); api.trap(1); api.sewer(true); }};
  api.reset(); return api;
};
