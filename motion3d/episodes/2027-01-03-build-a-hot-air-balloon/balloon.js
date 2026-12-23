// Hot-air balloon that gains its parts, plus the props of the film. Basket floor = y 0, mouth = y 3, top = y 13.2.
import {THREE, mesh, group, box, cyl, ball, ringGeo, lathe, tube, paint, toon, rnd, arrow} from '../../lib/core.js';
const HALF = Math.PI / 2, DK = 0x343150, TAN = 0xe0c08c, WICK = 0xc98f4e;
const own = (c, o = {}) => new THREE.MeshToonMaterial({color: c, gradientMap: toon(1).gradientMap, ...o});
export const MOUTH = 4.2, TOP = 10.2, RMAX = 4.2, HOLE = 1.1;
const PROF = [[0.95, 0], [1.5, 1.2], [2.6, 2.9], [3.6, 4.6], [4.15, 6.2], [4.2, 7.2], [3.9, 8.3], [3.2, 9.2], [2.2, 9.85], [HOLE, TOP]];
const GORES = ['#e2574c', '#ffd23f', '#ff8a3d', '#3f8fe0'];
const stripes = () => paint(768, 64, (c) => { for (let i = 0; i < 12; i++) { c.fillStyle = GORES[i % 4]; c.fillRect(i * 64, 0, 64, 64); c.fillStyle = 'rgba(40,30,70,.35)'; c.fillRect(i * 64, 0, 3, 64); } });
const wickerTex = () => paint(256, 256, (c) => { c.fillStyle = '#c98f4e'; c.fillRect(0, 0, 256, 256); for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { c.fillStyle = (i + j) % 2 ? '#b57a3c' : '#dba560'; c.fillRect(i * 32 + 2, j * 32 + 3, 28, 26); } c.strokeStyle = '#8a5a2a'; c.lineWidth = 3; for (let j = 0; j <= 8; j++) { c.beginPath(); c.moveTo(0, j * 32); c.lineTo(256, j * 32); c.stroke(); } });
/** Thin rod between two points: set(a, b). */
export const seg = (parent, r = 0.035, col = DK) => { const m = mesh(cyl(r, r, 1, 8), col, {parent, line: 0}); const A = new THREE.Vector3(), B = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
  m.userData.set = (a, b) => { A.set(...a); B.set(...b); const d = B.clone().sub(A), l = d.length() || 0.001; m.position.copy(A).addScaledVector(d, 0.5); m.scale.set(1, l, 1); m.quaternion.setFromUnitVectors(Y, d.normalize()); }; return m; };
/** Flame: three nested cones, tip up. set(k, t) */
export const makeFlame = (parent, s = 1) => { const g = group(parent), H = [1.5, 1.1, 0.7]; const cs = [[0.36, 0xff7a2d, 0.82], [0.25, 0xffd23f, 0.92], [0.13, 0xfff6cf, 1]].map(([r, c, op], i) => { const h = H[i] * s, R = r * s; return mesh(lathe([[0, 0], [R * 0.75, h * 0.08], [R, h * 0.25], [R * 0.8, h * 0.5], [R * 0.35, h * 0.8], [0, h]], 16), c, {parent: g, line: 0, shadow: false, mat: new THREE.MeshBasicMaterial({color: c, transparent: op < 1, opacity: op, depthWrite: op >= 1})}); }); cs.forEach((c, i) => (c.renderOrder = 3 - i));
  g.userData.set = (k, t = 0) => { g.visible = k > 0.02; cs.forEach((c, i) => c.scale.set(k * (1 + 0.12 * Math.sin(t * 31 + i)), k * (1 + 0.2 * Math.sin(t * 23 + i * 2)), k * (1 + 0.12 * Math.cos(t * 27 + i)))); }; return g; };
export const basketGeo = () => box(1.5, 1.1, 1.2, 0.1);

export const makeBalloon = (parent) => {
  const G = group(parent), basket = group(G), wt = wickerTex();
  const bk = mesh(basketGeo(), WICK, {parent: basket, p: [0, 0.55, 0], mat: own(0xffffff, {map: wt})});
  mesh(box(1.62, 0.16, 1.32, 0.07), 0x8a5a3a, {parent: basket, p: [0, 1.1, 0]});
  mesh(box(1.56, 0.12, 1.26, 0.05), 0x8a5a3a, {parent: basket, p: [0, 0.06, 0]});
  const C = [[-0.68, -0.53], [0.68, -0.53], [0.68, 0.53], [-0.68, 0.53]];
  const frame = group(G), ups = C.map(([x, z]) => mesh(cyl(0.04, 0.04, 1.25, 8), 0xc3cad8, {parent: frame, p: [x * 0.92, 1.75, z * 0.92], line: 3}));
  mesh(box(1.3, 0.07, 1.05, 0.03), 0xc3cad8, {parent: frame, p: [0, 2.36, 0], line: 3});
  const burner = group(G, {p: [0, 2.36, 0]});
  for (const x of [-0.24, 0.24]) { mesh(cyl(0.17, 0.2, 0.36, 16), 0x8b93a7, {parent: burner, p: [x, 0.2, 0]}); mesh(ringGeo(0.15, 0.035, 20), 0x4a4668, {parent: burner, p: [x, 0.38, 0], r: [HALF, 0, 0], line: 0}); }
  mesh(box(0.1, 0.1, 0.4, 0.03), 0xe2574c, {parent: burner, p: [0, 0.02, 0.5], line: 3});
  const flame = makeFlame(burner, 1.25); flame.position.y = 0.4;
  const tanks = [[-0.5, 0.36], [0.5, 0.36]].map(([x, z]) => { const t = group(basket, {p: [x, 0.7, z]}); mesh(cyl(0.2, 0.2, 0.95, 16), 0xf4f1ea, {parent: t}); mesh(ball(0.2, 14, 8), 0xf4f1ea, {parent: t, p: [0, 0.47, 0], s: [1, 0.6, 1]}); mesh(cyl(0.07, 0.07, 0.16, 10), 0xe2574c, {parent: t, p: [0, 0.64, 0], line: 3}); return t; });
  const env = group(G, {p: [0, MOUTH, 0]}), tex = stripes();
  const striped = own(0xffffff, {map: tex, side: THREE.DoubleSide}), plain = own(TAN, {side: THREE.DoubleSide});
  const envMesh = mesh(lathe(PROF, 48), 0xffffff, {parent: env, mat: striped, line: 5});
  const cap = mesh(new THREE.SphereGeometry(HOLE * 1.6, 28, 8, 0, Math.PI * 2, 0, 0.72), 0xe2574c, {parent: env, p: [0, TOP - HOLE * 1.6 * Math.cos(0.72) - 0.02, 0], mat: own(0xe2574c, {side: THREE.DoubleSide})});
  const disc = group(env, {p: [0, TOP - 0.12, 0]});
  mesh(new THREE.SphereGeometry(2.6, 28, 8, 0, Math.PI * 2, 0, 0.56), 0xf4f1ea, {parent: disc, p: [0, -2.6 * Math.cos(0.56) - 0.05, 0], mat: own(0xf4f1ea, {side: THREE.DoubleSide}), line: 3});
  mesh(ringGeo(1.36, 0.06, 36), 0x35c26b, {parent: disc, p: [0, -0.08, 0], r: [HALF, 0, 0], line: 0});
  const holeRim = mesh(ringGeo(HOLE, 0.07, 36), DK, {parent: env, p: [0, TOP, 0], r: [HALF, 0, 0], line: 0});
  const skirt = mesh(lathe([[1.12, -0.85], [0.95, 0]], 32), 0x6b5b3a, {parent: env, mat: own(0x8a7a45, {side: THREE.DoubleSide}), line: 4});
  const cables = C.map(() => seg(G, 0.025, DK)), rope = seg(G, 0.035, 0xe2574c);
  const st = {n: 4, size: 1, vent: 0, lay: 1, down: 0};
  const fit = () => { const s = st.size; env.scale.set(s * st.lay, s, s); env.position.set(st.down * (0.75 - RMAX * s * st.lay), 2.0 + 1.2 * Math.min(1, Math.max(0, (s - 0.34) / 0.66)) + s, 0);
    const my = env.position.y - (st.n >= 3 ? 0.85 * s : 0), mr = (st.n >= 3 ? 1.12 : 0.95) * s; cables.forEach((c, i) => c.userData.set([C[i][0] * 0.92, st.n >= 2 ? 2.38 : 1.15, C[i][1] * 0.92], [env.position.x + C[i][0] * mr * st.lay, my, C[i][1] * mr]));
    disc.position.y = TOP - 0.12 - st.vent * 1.5; rope.userData.set([env.position.x + 0.3, env.position.y + (TOP - 0.2 - st.vent * 1.5) * s, 0], [0.3, 1.25 - st.vent * 0.5, 0.25]); };
  const dark = mesh(cyl(HOLE * 1.25, HOLE * 1.25, 0.05, 28), 0x1c1a33, {parent: env, p: [0, TOP - 0.45, 0], line: 0, mat: new THREE.MeshBasicMaterial({color: 0x1c1a33})}); dark.visible = false;
  const api = {G, basket, bk, frame, cables, dark, burner, flame, tanks, env, envMesh, cap, disc, skirt, rope, holeRim,
    /** 0 paper bag + basket, 1 big striped envelope, 2 burner + tanks, 3 skirt, 4 parachute valve */
    parts: (n) => { st.n = n; envMesh.material = n >= 1 ? striped : plain; cap.material.color.set(n >= 1 ? 0xe2574c : TAN); frame.visible = burner.visible = n >= 2; tanks.forEach((t) => (t.visible = n >= 2)); skirt.visible = n >= 3; cap.visible = n < 4; disc.visible = rope.visible = holeRim.visible = n >= 4; if (n < 1) st.size = 0.34; else if (st.size < 0.5) st.size = 1; api.flame.userData.set(0); fit(); },
    size: (k) => { st.size = k; fit(); }, vent: (k) => { st.vent = k; fit(); }, lay: (k, down = 1) => { st.lay = k; st.down = down; fit(); },
    fire: (k, t) => flame.userData.set(k, t), state: st};
  api.parts(4); return api;
};

/** Camp fire on the ground. */
export const campfire = (parent) => { const g = group(parent); for (let i = 0; i < 4; i++) mesh(cyl(0.11, 0.11, 1.1, 8), 0x8a5a3a, {parent: g, p: [0, 0.12, 0], r: [HALF, i * 0.8, 0]}); for (let i = 0; i < 7; i++) mesh(ball(0.14, 8, 6), 0x8b8fa3, {parent: g, p: [Math.cos(i * 0.9) * 0.62, 0.08, Math.sin(i * 0.9) * 0.62], line: 3}); const f = makeFlame(g, 0.8); f.position.y = 0.15; g.userData = {f}; return g; };
/** Field: grass, far trees, a dirt road in front (z = 5). */
export const field = (st) => { const s = st.scene('#58b4f5', '#dff3ff', {area: 18}); mesh(new THREE.PlaneGeometry(400, 400), 0x7ccc62, {parent: s, r: [-HALF, 0, 0], line: 0}); mesh(new THREE.PlaneGeometry(400, 2.4), 0xd9b98a, {parent: s, p: [0, 0.02, 5.2], r: [-HALF, 0, 0], line: 0}); return s; };
/** Seven-storey building, 11.9 tall. */
export const building = (parent) => { const g = group(parent), t = paint(256, 512, (c) => { c.fillStyle = '#f2c9a0'; c.fillRect(0, 0, 256, 512); for (let j = 0; j < 7; j++) for (let i = 0; i < 3; i++) { c.fillStyle = '#6fb6e8'; c.fillRect(28 + i * 76, 22 + j * 72, 48, 44); c.strokeStyle = '#343150'; c.lineWidth = 4; c.strokeRect(28 + i * 76, 22 + j * 72, 48, 44); } });
  mesh(box(4.6, 11.9, 4, 0.08), 0xffffff, {parent: g, p: [0, 5.95, 0], mat: own(0xffffff, {map: t})}); mesh(box(4.9, 0.3, 4.3, 0.05), 0xd8574a, {parent: g, p: [0, 12, 0]}); return g; };
/** Inflator fan on a stand, blows along +x. spin(a) */
export const fan = (parent) => { const g = group(parent); mesh(box(0.9, 0.5, 0.9, 0.08), 0xe2574c, {parent: g, p: [-0.2, 0.35, 0]}); mesh(ringGeo(0.95, 0.09, 36), DK, {parent: g, p: [0.3, 1.2, 0], r: [0, HALF, 0]}); mesh(ringGeo(0.95, 0.05, 36), DK, {parent: g, p: [0.5, 1.2, 0], r: [0, HALF, 0], line: 0});
  const rot = group(g, {p: [0.4, 1.2, 0]}); for (let i = 0; i < 3; i++) mesh(box(0.05, 0.8, 0.3, 0.02), 0xf4f1ea, {parent: group(rot, {r: [i * 2.094, 0, 0]}), p: [0, 0.42, 0], r: [0, 0.5, 0], line: 3}); mesh(cyl(0.14, 0.14, 0.3, 12), 0xffd23f, {parent: rot, r: [0, 0, HALF]});
  for (const z of [-0.5, 0.5]) mesh(cyl(0.2, 0.2, 0.12, 14), DK, {parent: g, p: [-0.2, 0.2, z], r: [HALF, 0, 0], line: 3}); g.userData = {rot}; return g; };
/** Chase truck with a trailer, nose toward +x. wheels turn with roll(a). */
export const truck = (parent) => { const g = group(parent), ws = [];
  const wheel = (x, z) => { const w = group(g, {p: [x, 0.36, z]}); mesh(cyl(0.36, 0.36, 0.26, 18), DK, {parent: w, r: [HALF, 0, 0]}); mesh(box(0.5, 0.08, 0.28, 0.02), 0xc3cad8, {parent: w, line: 0}); ws.push(w); };
  mesh(box(3.3, 0.6, 1.5, 0.1), 0xe2574c, {parent: g, p: [0, 0.75, 0]}); mesh(box(1.3, 0.7, 1.4, 0.14), 0xe2574c, {parent: g, p: [0.35, 1.35, 0]}); mesh(box(1.0, 0.45, 1.42, 0.08), 0xbfe6ff, {parent: g, p: [0.4, 1.4, 0], line: 0}); mesh(box(0.12, 0.2, 1.2, 0.04), 0xffd23f, {parent: g, p: [1.66, 0.8, 0], line: 3});
  for (const x of [-1.0, 1.05]) for (const z of [-0.75, 0.75]) wheel(x, z);
  mesh(box(0.9, 0.08, 0.08, 0.02), DK, {parent: g, p: [-2.0, 0.5, 0], line: 0}); mesh(box(2.4, 0.16, 1.5, 0.05), 0x8b93a7, {parent: g, p: [-3.6, 0.55, 0]}); for (const z of [-0.74, 0.74]) mesh(box(2.4, 0.4, 0.07, 0.02), 0x8b93a7, {parent: g, p: [-3.6, 0.8, z], line: 3}); for (const z of [-0.8, 0.8]) wheel(-3.6, z);
  g.userData = {roll: (a) => ws.forEach((w) => (w.rotation.z = -a))}; return g; };
/** Basketball with a string and two paper clips under it. */
export const clipBall = (parent) => { const g = group(parent); mesh(ball(1.2, 32, 20), 0xff8a3d, {parent: g}); for (const r of [[0, 0, 0], [HALF, 0, 0], [0, HALF, 0.5], [0, HALF, -0.5]]) mesh(ringGeo(1.21, 0.035, 40), DK, {parent: g, r, line: 0, s: r[2] ? [1, 1, 0.75] : [1, 1, 1]});
  mesh(cyl(0.02, 0.02, 1.3, 6), 0xf4f1ea, {parent: g, p: [0, -1.85, 0], line: 0});
  const clip = (x, rz) => { const c = group(g, {p: [x, -2.9, 0], r: [0, 0, rz]}); mesh(tube([[-0.14, 0.38, 0], [-0.14, -0.3, 0], [0, -0.42, 0], [0.14, -0.3, 0], [0.14, 0.3, 0], [0.02, 0.4, 0], [-0.07, 0.3, 0], [-0.07, -0.18, 0], [0, -0.26, 0], [0.07, -0.18, 0], [0.07, 0.2, 0]], 0.028, 60), 0xc3cad8, {parent: c, line: 3}); return c; };
  g.userData = {clips: [clip(-0.16, 0.25), clip(0.2, -0.3)]}; return g; };
/** Cutaway of the crown, open to the camera: hole, parachute panel, its lines and the red rope. set(k): 0 shut, 1 pulled open. */
export const bigTop = (parent) => { const g = group(parent), S = 1.25, pts = PROF.slice(5).map(([r, y]) => new THREE.Vector2(r * S, (y - TOP) * S));
  mesh(new THREE.LatheGeometry(pts, 40, HALF, Math.PI), 0xffffff, {parent: g, mat: own(0xffffff, {map: stripes(), side: THREE.DoubleSide}), line: 5});
  const d = group(g); mesh(new THREE.SphereGeometry(2.6 * S, 32, 8, 0, Math.PI * 2, 0, 0.56), 0xf4f1ea, {parent: d, p: [0, -2.6 * S * Math.cos(0.56) - 0.1, 0], mat: own(0xf4f1ea, {side: THREE.DoubleSide}), line: 4}); mesh(ringGeo(1.38 * S, 0.08, 40), 0x35c26b, {parent: d, p: [0, -0.16, 0], r: [HALF, 0, 0], line: 0});
  const knot = [0, -3.1, 0]; for (let i = 0; i < 8; i++) seg(d, 0.03, DK).userData.set([Math.cos(i * 0.785) * 1.38 * S, -0.2, Math.sin(i * 0.785) * 1.38 * S], knot); mesh(ball(0.12, 10, 8), 0xe2574c, {parent: d, p: knot, line: 3}); mesh(cyl(0.05, 0.05, 6, 8), 0xe2574c, {parent: d, p: [0, -6.1, 0], line: 3});
  const ups = [-0.8, 0, 0.8].map((x) => arrow(g, 1.5, 0x35c26b, {p: [x, -3.4, 0.9], t: 0.13}));
  const puffs = [...Array(7)].map(() => mesh(ball(0.34, 12, 8), 0xffe9c2, {parent: g, mat: own(0xffd9a0, {transparent: true, opacity: 0.85, depthWrite: false}), line: 0, shadow: false}));
  g.userData = {d, ups, puffs, set: (k) => (d.position.y = -k * 1.9)}; return g; };
/** Puffs that fade on their own. */
export const puffs = (parent, n, col = 0xffffff) => [...Array(n)].map(() => mesh(ball(0.3, 12, 8), col, {parent, mat: own(col, {transparent: true, opacity: 0.8, depthWrite: false}), line: 0, shadow: false}));
/** Big wicker basket for the close-up. */
export const bigBasket = (parent) => { const g = group(parent), t = wickerTex(); t.repeat.set(2, 2); t.wrapS = t.wrapT = THREE.RepeatWrapping; const b = mesh(box(4.4, 3.2, 3.4, 0.25), WICK, {parent: g, p: [0, 1.6, 0], mat: own(0xffffff, {map: t})}); const rim = mesh(box(4.7, 0.4, 3.7, 0.18), 0x8a5a3a, {parent: g, p: [0, 3.2, 0]}); g.userData = {b, rim}; return g; };
