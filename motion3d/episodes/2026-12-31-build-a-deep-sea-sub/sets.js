// Sets and props for the deep-sea sub Short.
import {THREE, mesh, group, box, ball, cyl, ringGeo, lathe, tube, toon, flat, rnd, paint} from '../../lib/core.js';
const PI = Math.PI;
const DARK = 0x23213a, STEEL = 0x8b93a7;

/** Underwater world: marine snow, optional sea floor with rocks and vents. */
export const ocean = (scene, o = {}) => {
  const snow = [...Array(o.snow ?? 70)].map((_, i) => mesh(ball(0.035 + rnd(i) * 0.03, 6, 4), 0xffffff, {parent: scene, mat: flat(0xcfe8ff, 0.55), line: 0, shadow: false}));
  const rays = [...Array(o.rays ?? 0)].map((_, i) => mesh(box(0.7 + rnd(i) * 0.8, 26, 0.02, 0.01), 0xffffff, {parent: scene, p: [-9 + i * 3.4, 6, -6 - rnd(i) * 4], r: [0, 0, 0.22], mat: flat(0xffffff, 0.1), line: 0, shadow: false}));
  let floor = null, vents = [];
  if (o.floor) {
    floor = mesh(new THREE.PlaneGeometry(160, 120), o.floor, {parent: scene, r: [-PI / 2, 0, 0], line: 0});
    for (let i = 0; i < 18; i++) { const s = 0.3 + rnd(i) * 0.9; mesh(new THREE.DodecahedronGeometry(s, 0), i % 2 ? 0x3d4f7a : 0x4a5d8c, {parent: scene, p: [(rnd(i + 3) - 0.5) * 30, s * 0.35, -3 - rnd(i + 7) * 16 + (i % 5 === 0 ? 8 : 0)], r: [rnd(i), rnd(i + 1) * 3, 0], line: 4}); }
    vents = [[-5.5, -7], [6.5, -9]].map(([x, z], j) => { const g = group(scene, {p: [x, 0, z]}); mesh(lathe([[0.9, 0], [0.6, 1.2], [0.42, 2.3], [0.3, 3.2], [0.2, 3.2], [0.0, 3.2]], 10), 0x5a4a6a, {parent: g, line: 4}); const puffs = [...Array(7)].map(() => mesh(ball(0.3, 10, 8), 0x1a1830, {parent: g, mat: toon(0x2a2740, {opacity: 0.8}).clone(), line: 0, shadow: false})); return {g, puffs}; });
  }
  return {snow, rays, floor, vents,
    /** cx, cy: where the camera subject is; v: how fast the snow streams past vertically (sub sinking = positive). */
    update(t, cx = 0, cy = 0, v = 0.15) {
      snow.forEach((m, i) => { const y = ((((rnd(i + 2) * 14 + t * v) % 14) + 14) % 14) - 7; m.position.set(cx + (rnd(i) - 0.5) * 16 + 0.3 * Math.sin(t + i), cy + y, (rnd(i + 5) - 0.5) * 10 - 1); });
      vents.forEach(({puffs}, j) => puffs.forEach((p, i) => { const u = (t * 0.35 + i / puffs.length + j * 0.3) % 1; p.position.set(0.5 * u * Math.sin(i * 2 + t), 3.2 + u * 4.5, 0); p.scale.setScalar(0.5 + u * 2.2); p.material.opacity = 0.8 * (1 - u); }));
    }};
};

/** Toy anglerfish, front = +x, about 1 long. userData: {tail, lure, eye} */
export const fish = (parent, o = {}) => {
  const g = group(parent, o), col = o.col || 0x7a5cc7;
  mesh(ball(0.5, 24, 16), col, {parent: g, s: [1.15, 0.9, 0.75]}); const tail = group(g, {p: [-0.5, 0, 0]}); mesh(new THREE.ConeGeometry(0.32, 0.5, 4), col, {parent: tail, p: [-0.28, 0, 0], r: [0, 0, -PI / 2], s: [1, 1, 0.25], line: 4});
  mesh(new THREE.ConeGeometry(0.16, 0.3, 4), col, {parent: g, p: [-0.05, 0.48, 0], s: [1, 1, 0.3], line: 4});
  const eye = [-1, 1].map((s) => { const e = group(g, {p: [0.33, 0.14, s * 0.27]}); mesh(ball(0.13, 14, 10), 0xffffff, {parent: e, line: 3}); mesh(ball(0.06, 10, 8), DARK, {parent: e, p: [0.08, 0, s * 0.05], line: 0}); return e; });
  mesh(box(0.3, 0.05, 0.5, 0.02), 0xffffff, {parent: g, p: [0.42, -0.14, 0], line: 3});
  mesh(tube([[0.2, 0.4, 0], [0.5, 0.85, 0], [0.9, 0.7, 0]], 0.025, 12), DARK, {parent: g, line: 0}); const lure = mesh(ball(0.11, 12, 8), 0xfff3a0, {parent: g, p: [0.92, 0.66, 0], glow: 1, line: 3, shadow: false});
  g.userData = {tail, lure, eye, swim(t) { tail.rotation.y = 0.5 * Math.sin(t * 7); g.position.y += 0.002 * Math.sin(t * 3); }}; return g;
};
/** Little crab for the sea floor. */
export const crab = (parent, o = {}) => { const g = group(parent, o); mesh(ball(0.3, 16, 10), 0xff6b5a, {parent: g, p: [0, 0.22, 0], s: [1.3, 0.6, 1]}); const claws = [-1, 1].map((s) => mesh(ball(0.13, 10, 8), 0xff6b5a, {parent: g, p: [s * 0.45, 0.36, 0.2], line: 3})); for (const s of [-1, 1]) { mesh(ball(0.05, 8, 6), DARK, {parent: g, p: [s * 0.12, 0.46, 0.22], line: 0}); for (let i = 0; i < 3; i++) mesh(cyl(0.025, 0.025, 0.3, 6), 0xd9534a, {parent: g, p: [s * (0.36 + i * 0.03), 0.1, -0.15 + i * 0.13], r: [0, 0, s * 0.9], line: 0}); } g.userData = {claws}; return g; };

/** Toy pickup truck, about 2 long, front = +x. */
export const pickup = (parent, col = 0xe2473c, o = {}) => { const g = group(parent, o); mesh(box(2.0, 0.42, 0.95, 0.1), col, {parent: g, p: [0, 0.5, 0]}); mesh(box(0.8, 0.5, 0.9, 0.14), col, {parent: g, p: [0.15, 0.93, 0]}); mesh(box(0.5, 0.3, 0.92, 0.05), 0x9fd6ff, {parent: g, p: [0.2, 0.97, 0], line: 0, glow: 0.2}); mesh(box(0.8, 0.08, 0.8, 0.02), DARK, {parent: g, p: [-0.6, 0.73, 0], line: 0}); for (const x of [-0.62, 0.62]) for (const z of [-0.45, 0.45]) mesh(cyl(0.25, 0.25, 0.2, 18), DARK, {parent: g, p: [x, 0.25, z], r: [PI / 2, 0, 0], line: 4}); mesh(box(0.06, 0.14, 0.7, 0.02), 0xfff3a0, {parent: g, p: [1.0, 0.52, 0], line: 0, glow: 0.6}); return g; };
/** Postage stamp lying flat, about 1.6 wide. */
export const stamp = (parent, o = {}) => { const g = group(parent, o); const tx = paint(256, 256, (c) => { c.fillStyle = '#fff7e6'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#3f8fe0'; c.fillRect(26, 26, 204, 204); c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(128, 150, 56, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = '800 46px Baloo, sans-serif'; c.textAlign = 'center'; c.fillText('1 in²', 128, 76); }); const m = new THREE.MeshBasicMaterial({map: tx}); mesh(box(1.7, 0.05, 1.7, 0.02), 0xfff7e6, {parent: g, p: [0, 0.025, 0], line: 4}); const top = mesh(new THREE.PlaneGeometry(1.6, 1.6), 0xffffff, {parent: g, p: [0, 0.055, 0], r: [-PI / 2, 0, 0], mat: m, line: 0, shadow: false}); return g; };
/** Party balloon with a string. */
export const balloon = (parent, col = 0xff4b6e, o = {}) => { const g = group(parent, o); const b = mesh(ball(0.6, 24, 16), col, {parent: g, p: [0, 0.75, 0], s: [1, 1.18, 1]}); mesh(new THREE.ConeGeometry(0.09, 0.14, 10), col, {parent: g, p: [0, 0.02, 0], line: 3}); g.userData = {b}; return g; };
/** Glass micro-bubble, drawn big. */
export const bubble = (parent, r = 0.5, o = {}) => { const g = group(parent, o); mesh(ball(r, 24, 16), 0xbfeaff, {parent: g, mat: toon(0xbfeaff, {opacity: 0.5}).clone(), line: 0}); mesh(ringGeo(r, r * 0.045, 40), 0xffffff, {parent: g, line: 0, glow: 0.8, shadow: false}); mesh(ball(r * 0.16, 10, 8), 0xffffff, {parent: g, p: [-r * 0.4, r * 0.45, r * 0.6], line: 0, glow: 1, shadow: false}); return g; };
/** Block of syntactic foam: white block with glass bubbles showing on the cut face (+z). */
export const foamBlock = (parent, o = {}) => { const g = group(parent, o); mesh(box(2.6, 1.6, 1.0, 0.1), 0xfff1c9, {parent: g}); for (let i = 0; i < 46; i++) mesh(ball(0.07 + rnd(i) * 0.07, 10, 8), 0xbfeaff, {parent: g, p: [(rnd(i + 1) - 0.5) * 2.3, (rnd(i + 2) - 0.5) * 1.35, 0.5], s: [1, 1, 0.3], line: 2, glow: 0.35, shadow: false}); return g; };
/** Press plates that squeeze something between them (top comes down). */
export const press = (parent, o = {}) => { const g = group(parent, o); const base = mesh(box(2.2, 0.3, 1.8, 0.06), STEEL, {parent: g, p: [0, 0.15, 0]}); const top = group(g); mesh(box(2.2, 0.3, 1.8, 0.06), STEEL, {parent: top}); mesh(cyl(0.2, 0.2, 3, 16), 0x6b7390, {parent: top, p: [0, 1.65, 0], line: 4}); g.userData = {top}; return g; };

/** Sphere cut open toward the camera (+z) with three toy people inside. userData: {crew, can, fan, shell} */
export const cutaway = (parent, o = {}) => {
  const g = group(parent, o), R = 2;
  mesh(new THREE.SphereGeometry(R, 40, 28, PI, PI), 0xcfd6e4, {parent: g, mat: toon(0x394066, {side: THREE.BackSide}), line: 0}); mesh(new THREE.SphereGeometry(R + 0.14, 40, 28, PI, PI), 0xcfd6e4, {parent: g});
  mesh(ringGeo(R + 0.07, 0.085, 60), 0xe9edf5, {parent: g, line: 4}); mesh(cyl(1.55, 1.55, 0.1, 30, 1), 0x59607a, {parent: g, p: [0, -1.25, -0.5], s: [1, 1, 0.75], line: 3});
  const crew = [[-0.85, 0xff8a3d], [0.0, 0x3f8fe0], [0.85, 0x5fc25a]].map(([x, col], i) => { const p = group(g, {p: [x, -1.2, -0.35 - (i === 1 ? 0.35 : 0)]}); mesh(ball(0.34, 18, 12), col, {parent: p, p: [0, 0.42, 0], s: [1, 1.25, 0.9]}); const head = group(p, {p: [0, 1.08, 0]}); mesh(ball(0.3, 20, 14), 0xffd7b0, {parent: head}); for (const s of [-1, 1]) mesh(ball(0.045, 8, 6), DARK, {parent: head, p: [s * 0.11, 0.03, 0.27], line: 0});
    const hat = group(head, {p: [0, 0.15, 0]}); mesh(new THREE.SphereGeometry(0.32, 18, 10, 0, PI * 2, 0, PI / 2), [0xe2473c, 0xffd23f, 0x7a5cc7][i], {parent: hat, line: 4}); mesh(ringGeo(0.31, 0.07, 22), 0xffffff, {parent: hat, r: [PI / 2, 0, 0], line: 3}); mesh(ball(0.1, 10, 8), 0xffffff, {parent: hat, p: [0, 0.36, 0], line: 3}); hat.visible = false; return {p, head, hat}; });
  const can = group(g, {p: [1.25, 0.45, -0.9]}); mesh(cyl(0.3, 0.3, 0.7, 20), 0x35c2c2, {parent: can, line: 4}); mesh(cyl(0.31, 0.31, 0.16, 20), 0xffffff, {parent: can, p: [0, 0.05, 0], line: 0}); const fan = group(can, {p: [0, -0.48, 0]}); mesh(cyl(0.3, 0.3, 0.14, 20), DARK, {parent: fan, line: 4}); const blades = group(fan, {p: [0, -0.09, 0]}); for (let i = 0; i < 3; i++) mesh(box(0.26, 0.03, 0.1, 0.01), 0xffffff, {parent: group(blades, {r: [0, (i * PI * 2) / 3, 0]}), p: [0.13, 0, 0], line: 0});
  g.userData = {crew, can, fan, blades}; return g;
};
/** Thermometer, 2.4 tall. userData.set(k) fills it 0..1 */
export const thermo = (parent, o = {}) => { const g = group(parent, o); mesh(box(0.5, 2.4, 0.12, 0.1), 0xffffff, {parent: g, p: [0, 1.3, 0]}); mesh(ball(0.3, 18, 12), 0x3f8fe0, {parent: g, p: [0, 0.25, 0.06], line: 4}); const col = mesh(box(0.16, 1, 0.06, 0.03), 0x3f8fe0, {parent: g, p: [0, 0.5, 0.08], line: 0}); for (let i = 0; i < 6; i++) mesh(box(0.14, 0.025, 0.02, 0.005), DARK, {parent: g, p: [0.13, 0.75 + i * 0.3, 0.07], line: 0}); g.userData = {set(k) { col.scale.y = 0.15 + 1.75 * k; col.position.y = 0.4 + (0.15 + 1.75 * k) / 2; col.material = toon(k > 0.5 ? 0xff4b4b : 0x3f8fe0); }}; return g; };
/** Small support ship seen from under or above. */
export const boat = (parent, o = {}) => { const g = group(parent, o); mesh(box(4.2, 0.8, 1.5, 0.3), 0xe2473c, {parent: g, p: [0, 0.1, 0]}); mesh(box(4.25, 0.3, 1.55, 0.1), 0xffffff, {parent: g, p: [0, 0.55, 0], line: 4}); mesh(box(1.2, 0.8, 1.1, 0.12), 0xffffff, {parent: g, p: [-0.9, 1.1, 0]}); mesh(box(0.9, 0.25, 1.12, 0.04), 0x9fd6ff, {parent: g, p: [-0.8, 1.2, 0], line: 0, glow: 0.2}); mesh(cyl(0.05, 0.05, 1.9, 8), DARK, {parent: g, p: [1.3, 1.4, 0], r: [0, 0, -0.5], line: 3}); const dish = mesh(ball(0.16, 12, 8), 0x35c2c2, {parent: g, p: [0.2, -0.42, 0], line: 3, glow: 0.3}); g.userData = {dish}; return g; };
