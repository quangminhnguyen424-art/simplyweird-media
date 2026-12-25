// Rooms, flat, dog and props for the robot vacuum Short.
import {THREE, mesh, group, box, cyl, ball, ringGeo, lathe, extrude, poly, tube, paint, flat, toon, rnd, INK} from '../../lib/core.js';
import {planks} from '../../lib/props.js';
const tm = (map) => new THREE.MeshToonMaterial({map, gradientMap: toon(1).gradientMap});
const floorMat = (a, b, rep = [2, 2]) => { const t = planks(a, b, 6); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); return tm(t); };

/** Simple room: floor y=0, back wall at z=-5. o: {wall, stripe, fa, fb, side} (side = wall on the right at that x) */
export const room = (scene, o) => {
  const g = group(scene);
  mesh(new THREE.PlaneGeometry(40, 30), 0xffffff, {parent: g, p: [0, 0, 5], r: [-Math.PI / 2, 0, 0], mat: floorMat(o.fa, o.fb, [3, 2.4]), line: 0});
  const wt = () => paint(256, 256, (c) => { c.fillStyle = o.wall; c.fillRect(0, 0, 256, 256); c.fillStyle = o.stripe; c.fillRect(0, 0, 64, 256); c.fillRect(128, 0, 64, 256); }, [14, 1]);
  mesh(new THREE.PlaneGeometry(40, 18), 0xffffff, {parent: g, p: [0, 9, -5], mat: tm(wt()), line: 0});
  mesh(box(40, 0.8, 0.24, 0.06), 0xfaf3e4, {parent: g, p: [0, 0.4, -4.9], line: 4});
  if (o.side !== undefined) { const s = group(g, {p: [o.side, 0, 0]}); mesh(box(0.7, 18, 30, 0.02), 0xffffff, {parent: s, p: [0.35, 9, 3], mat: toon(new THREE.Color(o.wall).getHex())}); mesh(box(0.2, 0.8, 30, 0.05), 0xfaf3e4, {parent: s, p: [-0.05, 0.4, 3], line: 4}); }
  return g;
};
export const plant = (parent, p, s = 1) => { const g = group(parent, {p, s}); mesh(lathe([[0, 0], [0.6, 0], [0.85, 1.2], [0.75, 1.2], [0.7, 1.05], [0, 1.05]]), 0xe07a4f, {parent: g}); for (let i = 0; i < 9; i++) { const a = i * 0.7; mesh(ball(0.6, 14, 10), i % 2 ? 0x4fae4e : 0x6cc75f, {parent: g, p: [Math.cos(a) * 0.7, 2.1 + (i % 3) * 0.6, Math.sin(a) * 0.6], s: [0.4, 1.6, 0.22], r: [Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6], line: 4}); } return g; };
export const picture = (parent, p, col = 0x8fd0f0) => { const g = group(parent, {p}); mesh(box(2.4, 1.9, 0.14), 0x6b4229, {parent: g}); mesh(box(2, 1.5, 0.14), col, {parent: g, p: [0, 0, 0.05], line: 0}); mesh(ball(0.55, 20, 12), 0x5fc25a, {parent: g, p: [0.3, -0.5, 0.12], s: [1.3, 0.55, 0.08], line: 0}); mesh(ball(0.18, 16, 10), 0xffd23f, {parent: g, p: [-0.5, 0.4, 0.12], s: [1, 1, 0.2], line: 0}); return g; };

/** Landing at y=0 for x<0, steps go down to +x. */
export const STEP = {run: 1.75, rise: 1.15, n: 9};
export const stairs = (scene) => {
  const g = group(scene), {run, rise, n} = STEP;
  mesh(box(20, 1, 6.5, 0.05), 0xd99a5b, {parent: g, p: [-10, -0.5, 0.5], mat: undefined});
  for (let i = 0; i < n; i++) { mesh(box(run + 0.1, 14, 6.5, 0.04), i % 2 ? 0xc98a4e : 0xd99a5b, {parent: g, p: [run * (i + 0.5), -(i + 1) * rise - 7, 0.5]}); mesh(box(run + 0.05, 0.08, 3.4, 0.03), 0xc94f5d, {parent: g, p: [run * (i + 0.5), -(i + 1) * rise + 0.03, 0.5], line: 3}); }
  mesh(box(8, 0.08, 3.4, 0.03), 0xc94f5d, {parent: g, p: [-4.05, 0.03, 0.5], line: 3});
  mesh(new THREE.PlaneGeometry(70, 60), 0xffffff, {parent: g, p: [0, 2, -2.9], mat: tm(paint(256, 256, (c) => { c.fillStyle = '#8fd3c8'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#80c7bc'; c.fillRect(0, 0, 128, 256); }, [22, 1])), line: 0});
  const a = Math.atan2(-rise, run);
  mesh(cyl(0.13, 0.13, 20), 0x8a5a3a, {parent: g, p: [9.2, 3.2 - 9.2 * rise / run, -2.4], r: [0, 0, a + Math.PI / 2]}); mesh(cyl(0.13, 0.13, 12), 0x8a5a3a, {parent: g, p: [-5.9, 3.2, -2.4], r: [0, 0, Math.PI / 2]});
  for (let i = -5; i < n; i++) mesh(cyl(0.07, 0.07, 3.3), 0xfaf3e4, {parent: g, p: [run * (i + 0.5), (i < 0 ? 1.6 : 1.6 - (i + 0.75) * rise), -2.4], line: 3});
  picture(g, [-3.5, 6, -2.8], 0xf7a8c4); picture(g, [4.6, 4.6, -2.8]);
  return g;
};

/* ---------- the flat, seen from above (robot radius about 0.55) ---------- */
export const FLAT = {x0: -6, x1: 6, z0: -9, z1: 9};
const boxes = [ // furniture footprints [x, z, w, d]
  [-3.9, 7.7, 3.6, 1.7], [3.9, 4.6, 2.2, 2.6], [-3.2, -7.9, 5, 1.6], [4.6, -6.6, 2.2, 3.6]];
export const SEGS = (() => {
  const s = [], rect = (x0, z0, x1, z1) => s.push([x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]);
  rect(FLAT.x0, FLAT.z0, FLAT.x1, FLAT.z1);
  s.push([-6, -1, -4.4, -1], [-1.9, -1, 6, -1], [1, -1, 1, -4.4], [1, -7, 1, -9]);
  boxes.forEach(([x, z, w, d]) => rect(x - w / 2, z - d / 2, x + w / 2, z + d / 2)); return s;
})();
/** Distance from (x,z) along angle a to the nearest wall. */
export const cast = (x, z, a) => { const dx = Math.sin(a), dz = Math.cos(a); let best = 40; for (const [x1, z1, x2, z2] of SEGS) { const ex = x2 - x1, ez = z2 - z1, det = dx * -ez + ex * dz; if (Math.abs(det) < 1e-9) continue; const u = ((x1 - x) * -ez + ex * (z1 - z)) / det, v = (dx * (z1 - z) - dz * (x1 - x)) / det; if (u > 0.01 && v >= -1e-6 && v <= 1 + 1e-6 && u < best) best = u; } return best; };

export const flatHome = (scene, o = {}) => {
  const g = group(scene), H = 1.3, WALL = 0xf7ecd6;
  const zone = (x0, z0, x1, z1, mat) => mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), 0xffffff, {parent: g, p: [(x0 + x1) / 2, 0, (z0 + z1) / 2], r: [-Math.PI / 2, 0, 0], mat, line: 0});
  mesh(new THREE.PlaneGeometry(120, 120), o.out || 0x5c6bc0, {parent: g, p: [0, -0.32, 0], r: [-Math.PI / 2, 0, 0], line: 0});
  mesh(box(12.8, 0.3, 18.8, 0.05), 0x8a6a4a, {parent: g, p: [0, -0.16, 0]});
  zone(-6, -1, 6, 9, floorMat('#d9a066', '#a8713f', [1.4, 1.2]));
  const tiles = paint(256, 256, (c) => { c.fillStyle = '#eef6f7'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#bfdfe6'; c.fillRect(0, 0, 128, 128); c.fillRect(128, 128, 128, 128); }, [4, 4]);
  zone(-6, -9, 1, -1, tm(tiles)); zone(1, -9, 6, -1, floorMat('#c9b3e6', '#a58fca', [1, 1]));
  const wall = (x1, z1, x2, z2) => { const w = Math.abs(x2 - x1) + 0.3, d = Math.abs(z2 - z1) + 0.3; mesh(box(w, H, d, 0.03), WALL, {parent: g, p: [(x1 + x2) / 2, H / 2, (z1 + z2) / 2]}); };
  wall(-6.15, -9.15, 6.15, -9.15); wall(-6.15, 9.15, 6.15, 9.15); wall(-6.15, -9.15, -6.15, 9.15); wall(6.15, -9.15, 6.15, 9.15);
  wall(-6, -1, -4.4, -1); wall(-1.9, -1, 6, -1); wall(1, -1, 1, -4.4); wall(1, -7, 1, -9);
  // living room: couch + table; kitchen: counter; bedroom: bed
  const c = group(g, {p: [-3.9, 0, 7.7]}); mesh(box(3.6, 0.6, 1.7, 0.15), 0x4f7fd0, {parent: c, p: [0, 0.35, 0]}); mesh(box(3.6, 1.1, 0.5, 0.18), 0x4573c2, {parent: c, p: [0, 0.6, 0.6]}); for (const x of [-1.6, 1.6]) mesh(box(0.45, 0.9, 1.7, 0.16), 0x4573c2, {parent: c, p: [x, 0.5, 0]}); mesh(box(0.7, 0.6, 0.25, 0.1), 0xf5c33b, {parent: c, p: [0.9, 0.9, 0.2], r: [-0.4, 0.2, 0]});
  const tb = group(g, {p: [3.9, 0, 4.6]}); mesh(box(2.2, 0.8, 2.6, 0.1), 0xb87a45, {parent: tb, p: [0, 0.45, 0]}); mesh(cyl(0.3, 0.22, 0.4), 0xff8a3d, {parent: tb, p: [0.4, 1.05, -0.5]}); mesh(ball(0.36, 14, 10), 0x5fc25a, {parent: tb, p: [0.4, 1.45, -0.5]});
  const k = group(g, {p: [-3.2, 0, -7.9]}); mesh(box(5, 1, 1.6, 0.05), 0xf4f1ea, {parent: k, p: [0, 0.5, 0]}); mesh(box(5.1, 0.12, 1.7, 0.03), 0x6b7288, {parent: k, p: [0, 1.04, 0]}); mesh(box(1.1, 0.06, 0.8, 0.02), 0xaad4e8, {parent: k, p: [1.4, 1.12, 0], line: 3}); for (const [x, z] of [[-1.7, -0.35], [-1.1, -0.35], [-1.7, 0.35], [-1.1, 0.35]]) mesh(cyl(0.22, 0.22, 0.05), 0x23213a, {parent: k, p: [x, 1.13, z], line: 2});
  const b = group(g, {p: [4.6, 0, -6.6]}); mesh(box(2.2, 0.6, 3.6, 0.12), 0x8a5a3a, {parent: b, p: [0, 0.35, 0]}); mesh(box(2.1, 0.4, 3.5, 0.16), 0xffffff, {parent: b, p: [0, 0.75, 0]}); mesh(box(2.2, 0.3, 2.3, 0.12), 0xe86fa8, {parent: b, p: [0, 0.92, 0.65]}); mesh(box(1.5, 0.3, 0.7, 0.14), 0xffffff, {parent: b, p: [0, 1.0, -1.2]});
  // floor layer that can be painted (dirt, clean trail, smears): 1200x1800 px over 12x18
  const cv = document.createElement('canvas'); cv.width = 1200; cv.height = 1800; const cx = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  mesh(new THREE.PlaneGeometry(12, 18), 0xffffff, {parent: g, p: [0, 0.02, 0], r: [-Math.PI / 2, 0, 0], mat: new THREE.MeshBasicMaterial({map: tex, transparent: true, depthWrite: false}), line: 0, shadow: false, receive: false});
  const X = (x) => (x + 6) * 100, Z = (z) => (z + 9) * 100;
  g.userData = {c: cx, X, Z, wipe: () => cx.clearRect(0, 0, 1200, 1800), push: () => { tex.needsUpdate = true; },
    /** stroke a path [[x,z],...] up to fraction k */
    trail(pts, k, w, col, alpha = 1) { const n = Math.max(1, Math.floor(k * (pts.length - 1))); cx.save(); cx.globalAlpha = alpha; cx.strokeStyle = col; cx.lineWidth = w * 100; cx.lineCap = cx.lineJoin = 'round'; cx.beginPath(); cx.moveTo(X(pts[0][0]), Z(pts[0][1])); for (let i = 1; i <= n; i++) cx.lineTo(X(pts[i][0]), Z(pts[i][1])); cx.stroke(); cx.restore(); }};
  return g;
};

/** Evenly resample a polyline. */
export const resample = (pts, step = 0.1) => { const out = [pts[0]]; for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(d / step)); for (let j = 1; j <= n; j++) out.push([a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]); } return out; };
/** Rounded path through way-points. */
export const curve = (pts, n = 160) => new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'catmullrom', 0.35).getSpacedPoints(n).map((v) => [v.x, v.z]);

/** Friendly swirl, soft-serve style. */
export const poop = (parent, o = {}) => {
  const g = group(parent, o), col = o.col || 0x8a5a34;
  [[0.5, 0.16, 0.17], [0.36, 0.14, 0.42], [0.22, 0.12, 0.63]].forEach(([r, t, y]) => mesh(new THREE.TorusGeometry(r * 0.72, t * 1.45, 12, 28), col, {parent: g, p: [0, y, 0], r: [Math.PI / 2, 0, 0], line: 4}));
  mesh(new THREE.ConeGeometry(0.17, 0.34, 18), col, {parent: g, p: [0.03, 0.86, 0], r: [0, 0, -0.2], line: 4}); mesh(cyl(0.42, 0.42, 0.3, 20), col, {parent: g, p: [0, 0.2, 0], line: 0});
  return g;
};
export const dog = (parent, o = {}) => {
  const g = group(parent, o), col = 0xe0a45e, dark = 0x9a6234;
  mesh(box(1.15, 1.05, 2.1, 0.38), col, {parent: g, p: [0, 1.35, 0]});
  const legs = [[-0.36, 0.72], [0.36, 0.72], [-0.36, -0.72], [0.36, -0.72]].map(([x, z]) => { const l = group(g, {p: [x, 1.05, z]}); mesh(box(0.34, 1.1, 0.36, 0.12), col, {parent: l, p: [0, -0.5, 0]}); mesh(box(0.36, 0.24, 0.46, 0.1), 0xffffff, {parent: l, p: [0, -0.93, 0.05], line: 4}); return l; });
  const head = group(g, {p: [0, 2.15, 1.15]}); mesh(box(1.25, 1.1, 1.05, 0.34), col, {parent: head}); mesh(box(0.72, 0.5, 0.6, 0.2), 0xfff0d8, {parent: head, p: [0, -0.2, 0.62]}); mesh(ball(0.16, 16, 10), 0x23213a, {parent: head, p: [0, 0.02, 0.92], s: [1.2, 0.85, 0.8], line: 0});
  const ears = [-1, 1].map((s) => { const e = group(head, {p: [s * 0.62, 0.38, 0]}); mesh(box(0.24, 0.85, 0.52, 0.12), dark, {parent: e, p: [s * 0.08, -0.32, 0]}); return e; });
  const eyes = [-1, 1].map((s) => mesh(ball(0.11, 14, 10), 0x23213a, {parent: head, p: [s * 0.32, 0.18, 0.52], line: 0})); const brows = [-1, 1].map((s) => mesh(box(0.26, 0.07, 0.06, 0.03), dark, {parent: head, p: [s * 0.32, 0.4, 0.54], line: 0}));
  mesh(ringGeo(0.55, 0.09, 28), 0xe2574c, {parent: g, p: [0, 1.75, 0.85], r: [1.1, 0, 0], line: 4});
  const tail = group(g, {p: [0, 1.75, -1.0]}); mesh(tube([[0, 0, 0], [0, 0.35, -0.3], [0, 0.85, -0.3]], 0.13, 16), col, {parent: tail});
  g.userData = {head, legs, tail, ears, eyes, brows}; return g;
};
export const dock = (parent, o = {}) => { const g = group(parent, o); mesh(box(2.2, 1.5, 0.6, 0.16), 0x343150, {parent: g, p: [0, 0.75, -0.3]}); mesh(box(2.2, 0.14, 1.5, 0.05), 0x4a4668, {parent: g, p: [0, 0.07, 0.6]}); for (const x of [-0.45, 0.45]) mesh(box(0.35, 0.05, 0.7, 0.02), 0xffd23f, {parent: g, p: [x, 0.15, 0.7], line: 3}); const eye = mesh(ball(0.2, 18, 12), 0xff5fa2, {parent: g, p: [0, 1.0, 0.03], s: [1.6, 0.8, 0.5], line: 4, glow: 0.8}); const bolt = mesh(extrude(poly([[0.05, 0.3], [-0.17, -0.04], [-0.02, -0.04], [-0.07, -0.3], [0.17, 0.06], [0.02, 0.06]]), 0.04, 0.01), 0x8ef06a, {parent: g, p: [0.75, 1.1, 0.01], line: 3, glow: 0.6}); g.userData = {eye, bolt}; return g; };
export const sock = (parent, o = {}) => { const g = group(parent, o); mesh(tube([[0, 0.24, -0.9], [0, 0.26, -0.2], [0.05, 0.26, 0.3], [0.5, 0.24, 0.62], [0.85, 0.22, 0.65]], 0.25, 40), 0xf4f1ea, {parent: g}); mesh(ball(0.26, 18, 12), 0xe2574c, {parent: g, p: [0.86, 0.22, 0.65], line: 4}); mesh(cyl(0.275, 0.275, 0.24, 24), 0xe2574c, {parent: g, p: [0, 0.24, -0.78], r: [Math.PI / 2, 0, 0], line: 4}); mesh(cyl(0.27, 0.27, 0.1, 24), 0x3f8fe0, {parent: g, p: [0, 0.255, -0.4], r: [Math.PI / 2, 0, 0], line: 0}); return g; };
export const cable = (parent, o = {}) => { const g = group(parent, o); mesh(tube([[-1.4, 0.09, 0.3], [-0.7, 0.09, -0.5], [0.1, 0.09, -0.1], [-0.25, 0.14, 0.6], [-0.7, 0.1, 0.1], [0.1, 0.1, -0.6], [0.9, 0.09, 0.1]], 0.075, 90), 0x23213a, {parent: g, line: 3}); mesh(box(0.5, 0.26, 0.34, 0.08), 0xf4f1ea, {parent: g, p: [1.1, 0.14, 0.2], r: [0, -0.5, 0]}); for (const s of [-0.08, 0.08]) mesh(box(0.24, 0.05, 0.05, 0.01), 0xffd23f, {parent: g, p: [1.42 + s * 0.4, 0.14, 0.37 + s], r: [0, -0.5, 0], line: 2}); return g; };
/** Fluffy black rug, top at y=0.12 */
export const blackRug = (parent, w = 6, d = 5, o = {}) => {
  const g = group(parent, o); mesh(box(w, 0.12, d, 0.05), 0x25222f, {parent: g, p: [0, 0.06, 0]});
  const geo = new THREE.ConeGeometry(0.07, 0.24, 5), m = new THREE.InstancedMesh(geo, toon(0x322e40), 900), mt = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  for (let i = 0; i < 900; i++) { e.set((rnd(i) - 0.5) * 0.9, 0, (rnd(i + 7) - 0.5) * 0.9); mt.compose(new THREE.Vector3((rnd(i + 11) - 0.5) * (w - 0.1), 0.2, (rnd(i + 31) - 0.5) * (d - 0.1)), q.setFromEuler(e), new THREE.Vector3(1, 0.7 + rnd(i + 3) * 0.6, 1)); m.setMatrixAt(i, mt); } g.add(m);
  for (const s of [-1, 1]) for (let i = 0; i < Math.round(d / 0.28); i++) mesh(box(0.42, 0.05, 0.08, 0.02), 0x4a4558, {parent: g, p: [s * (w / 2 + 0.2), 0.05, -d / 2 + 0.14 + i * 0.28], line: 0});
  return g;
};
/** Bottomless pit the size of the rug: glowing rim, walls fading to black, stars. */
export const pit = (parent, w = 6, d = 5) => {
  const g = group(parent);
  const grad = paint(8, 256, (c) => { const q = c.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, '#6a3fb0'); q.addColorStop(0.35, '#2a1a5a'); q.addColorStop(1, '#070512'); c.fillStyle = q; c.fillRect(0, 0, 8, 256); });
  const mt = new THREE.MeshBasicMaterial({map: grad, side: THREE.DoubleSide}), D = 26;
  for (const s of [-1, 1]) { const a = new THREE.Mesh(new THREE.PlaneGeometry(d, D), mt); a.rotation.y = s * Math.PI / 2; a.position.set(s * w / 2, -D / 2, 0); g.add(a); const b = new THREE.Mesh(new THREE.PlaneGeometry(w, D), mt); b.position.set(0, -D / 2, s * d / 2); g.add(b); }
  const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), flat(0x070512)); f.rotation.x = -Math.PI / 2; f.position.y = -D; g.add(f);
  const stars = [...Array(26)].map((_, i) => mesh(ball(0.05 + rnd(i) * 0.05, 8, 6), 0xffffff, {parent: g, p: [(rnd(i + 2) - 0.5) * w * 0.9, -4 - rnd(i + 5) * 18, (rnd(i + 8) - 0.5) * d * 0.9], line: 0, shadow: false, receive: false, mat: flat(0xffffff)}));
  g.userData = {stars}; return g;
};
/** Floor with a rectangular hole (w x d around the origin). */
export const holedFloor = (scene, w, d, a, b) => { const g = group(scene), m = floorMat(a, b, [1, 1]); const slab = (x0, z0, x1, z1) => { const t = m.map.clone(); t.repeat.set((x1 - x0) / 13, (z1 - z0) / 13); t.offset.set(x0 / 13, -z1 / 13); t.needsUpdate = true; mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), 0xffffff, {parent: g, p: [(x0 + x1) / 2, 0, (z0 + z1) / 2], r: [-Math.PI / 2, 0, 0], mat: tm(t), line: 0}); }; slab(-20, -5, -w / 2, 20); slab(w / 2, -5, 20, 20); slab(-w / 2, -5, w / 2, -d / 2); slab(-w / 2, d / 2, w / 2, 20); return g; };
export {tm, INK};
