// Sets and extras for the game controller film.
import {THREE, mesh, group, box, cyl, ball, ringGeo, tube, toon} from '../../lib/core.js';
import {cloud} from '../../lib/props.js';
const HALF = Math.PI / 2, DK = 0x343150, GOLD = 0xffc93f, STEEL = 0xc3cad8, PCB = 0x2f9e6a;
const GREEN_ = 0x35c26b;
const plane = (g, w, d, c, p, o = {}) => mesh(new THREE.PlaneGeometry(w, d), c, {parent: g, p, r: [-HALF, 0, 0], line: 0, ...o});

/** Plain studio for cutaway shots: one colour, soft floor. */
export const studio = (st, top, bottom, o = {}) => { const s = st.scene(top, bottom, {area: 8, ...o}); plane(s, 200, 200, new THREE.Color(bottom).getHex(), [0, 0, 0]); return s; };

/** The game on the TV: a side-scrolling world along x. Ground top at y 0, a cliff at x 6, the next island from x 11. */
export const gameWorld = (scene) => {
  const g = group(scene), land = (x0, x1) => { const w = x1 - x0, c = (x0 + x1) / 2; mesh(box(w, 0.6, 4.6, 0.08), 0x6fcf5a, {parent: g, p: [c, -0.3, 0]}); mesh(box(w - 0.2, 9, 4.2, 0.08), 0xb97a4a, {parent: g, p: [c, -5, 0]}); };
  land(-30, 6); land(11, 30);
  for (let i = 0; i < 9; i++) mesh(ball(3 + (i % 3), 20, 12), i % 2 ? 0x5fbf6a : 0x74d07a, {parent: g, p: [-26 + i * 7, -1.2, -9 - (i % 2) * 3], s: [1.5, 1, 0.6], line: 0, shadow: false});
  for (let i = 0; i < 6; i++) cloud(g, [-22 + i * 9, 7 + (i % 3) * 1.4, -12], 1 + (i % 2) * 0.4);
  for (let i = 0; i < 7; i++) { const b = mesh(box(0.9, 0.9, 0.9, 0.08), i % 2 ? 0xffb347 : 0xf7d35a, {parent: g, p: [-20 + i * 6.5, 3.6 + (i % 2) * 0.8, -2.5], line: 3}); b.rotation.y = 0.3; }
  const coin = mesh(cyl(0.42, 0.42, 0.1, 24), GOLD, {parent: g, p: [3, 1.7, 0], r: [HALF, 0, 0], line: 4, glow: 0.5});
  const flag = group(g, {p: [13, 0, 0]}); mesh(cyl(0.07, 0.07, 3.4, 10), 0xf4f1ea, {parent: flag, p: [0, 1.7, 0], line: 3}); mesh(box(1.1, 0.7, 0.06, 0.03), 0xe2574c, {parent: flag, p: [0.6, 3.0, 0], line: 3});
  g.userData = {coin, flag}; return g;
};
/** A race track for the crash: road along x, a brick wall at x 0. */
export const raceTrack = (scene) => {
  const g = group(scene); plane(g, 200, 200, 0x74c86a, [0, -0.02, 0]); plane(g, 200, 4.4, 0x6b7088, [0, 0, 0]);
  for (let i = 0; i < 30; i++) plane(g, 1.4, 0.16, 0xffffff, [-40 + i * 3, 0.012, 0]);
  for (const z of [-2.4, 2.4]) for (let i = 0; i < 50; i++) mesh(box(0.8, 0.18, 0.3, 0.03), i % 2 ? 0xe2574c : 0xf4f1ea, {parent: g, p: [-20 + i * 0.8, 0.09, z], line: 0});
  for (let i = 0; i < 5; i++) cloud(g, [-16 + i * 8, 7 + (i % 2), -12], 1.1);
  const bricks = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { const b = mesh(box(0.5, 0.42, 0.98, 0.04), (r + c) % 2 ? 0xd9643f : 0xe98152, {parent: g, p: [0, 0.22 + r * 0.44, -1.5 + c + (r % 2) * 0.0], line: 3}); b.userData = {r, c, h: b.position.clone()}; bricks.push(b); }
  const car = group(g); mesh(box(1.9, 0.45, 1.0, 0.14), 0xe2574c, {parent: car, p: [0, 0.48, 0]}); mesh(box(0.95, 0.42, 0.86, 0.14), 0xbfe9ff, {parent: car, p: [-0.15, 0.86, 0], line: 3}); mesh(box(0.3, 0.12, 0.9, 0.04), 0xffe14d, {parent: car, p: [0.95, 0.5, 0], line: 0, glow: 0.6});
  const wh = [[-0.6, 0.5], [0.6, 0.5], [-0.6, -0.5], [0.6, -0.5]].map(([x, z]) => mesh(cyl(0.27, 0.27, 0.22, 18), DK, {parent: car, p: [x, 0.27, z], r: [HALF, 0, 0], line: 3}));
  g.userData = {bricks, car, wh}; return g;
};
/** Inside the button: a springy metal strip above a contact pad. arm(k): 0 open, 1 touching. */
export const contacts = (parent) => {
  const g = group(parent); mesh(box(5.2, 0.3, 2.4, 0.06), PCB, {parent: g, p: [0, 0.15, 0]});
  for (const x of [-2.1, 2.1]) mesh(box(0.5, 0.06, 0.5, 0.02), GOLD, {parent: g, p: [x, 0.33, 0.7], line: 0});
  mesh(box(1.2, 0.14, 1.0, 0.04), GOLD, {parent: g, p: [1.0, 0.37, 0], line: 3});                     // fixed contact
  mesh(box(0.7, 0.5, 1.0, 0.05), DK, {parent: g, p: [-1.9, 0.55, 0], line: 3});                       // post
  const arm = group(g, {p: [-1.7, 0.86, 0]}); mesh(box(3.3, 0.1, 0.9, 0.04), STEEL, {parent: arm, p: [1.65, 0, 0], line: 3}); mesh(ball(0.2, 14, 10), GOLD, {parent: arm, p: [2.8, -0.14, 0], s: [1, 0.6, 1], line: 3});
  const spark = mesh(new THREE.OctahedronGeometry(0.28, 0), 0xffe14d, {parent: g, p: [1.1, 0.6, 0.55], line: 3, shadow: false, glow: 1.5});
  g.userData = {arm, spark, set: (k) => { arm.rotation.z = 0.2 * (1 - k) - 0.01; }}; return g;
};
/** The tiny chip, with eyes: it is the one who counts presses. */
export const chip = (parent) => {
  const g = group(parent); mesh(box(2.2, 0.5, 2.2, 0.08), 0x2b2940, {parent: g, p: [0, 0.45, 0]});
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) mesh(box(0.5, 0.1, 0.16, 0.03), STEEL, {parent: g, p: [s * 1.25, 0.2, -0.8 + i * 0.4], line: 3});
  mesh(ball(0.09, 10, 8), 0x8b93a7, {parent: g, p: [-0.8, 0.71, -0.8], line: 0});
  const eyes = [-0.38, 0.38].map((x) => { const e = group(g, {p: [x, 0.72, 0.35]}); mesh(cyl(0.27, 0.27, 0.04, 22), 0xffffff, {parent: e, line: 3}); const p = mesh(cyl(0.13, 0.13, 0.05, 16), DK, {parent: e, p: [0, 0.01, 0.05], line: 0}); return p; });
  g.userData = {look: (x, z) => eyes.forEach((p) => p.position.set(x * 0.11, 0.01, 0.05 + z * 0.1))}; return g;
};
/** Four switch domes on a board and the plastic cross that rocks on them. */
export const crossCut = (parent) => {
  const g = group(parent); mesh(cyl(2.3, 2.3, 0.2, 40), PCB, {parent: g, p: [0, 0.1, 0]});
  const domes = [[0, -1.2], [1.2, 0], [0, 1.2], [-1.2, 0]].map(([x, z]) => { mesh(cyl(0.42, 0.42, 0.04, 20), GOLD, {parent: g, p: [x, 0.22, z], line: 0}); return mesh(ball(0.36, 18, 10), 0x55516f, {parent: g, p: [x, 0.24, z], s: [1, 0.55, 1], line: 3}); });
  const cross = group(g, {p: [0, 0.7, 0]}); mesh(box(3.5, 0.4, 1.05, 0.1), 0x2b2940, {parent: cross}); mesh(box(1.05, 0.4, 3.5, 0.1), 0x2b2940, {parent: cross}); mesh(ball(0.3, 14, 10), 0x2b2940, {parent: cross, p: [0, -0.3, 0], line: 0});
  g.userData = {domes, cross}; return g;
};
/** One potentiometer, seen from the front (+z): carbon track, three legs, a wiper on the shaft. wipe(a): angle, 0 = middle. */
export const potCut = (parent) => {
  const g = group(parent); mesh(cyl(1.9, 1.9, 0.3, 44), 0xf1e6cf, {parent: g, r: [HALF, 0, 0]});
  const A = 4.6, track = mesh(ringGeo(1.35, 0.17, 60, A), 0x2b2940, {parent: g, p: [0, 0, 0.17], r: [0, 0, HALF - A / 2], line: 0}); track.scale.z = 0.4;
  for (const [x, c] of [[-0.9, GOLD], [0, STEEL], [0.9, GOLD]]) mesh(box(0.3, 1.1, 0.12, 0.04), c, {parent: g, p: [x, -2.2, 0], line: 3});
  const w = group(g, {p: [0, 0, 0.2]}); mesh(box(0.2, 1.45, 0.1, 0.04), STEEL, {parent: w, p: [0, 0.68, 0.05], line: 3}); mesh(ball(0.17, 12, 8), GOLD, {parent: w, p: [0, 1.35, 0.06], line: 3}); mesh(cyl(0.36, 0.36, 0.3, 20), 0x8b93a7, {parent: w, r: [HALF, 0, 0], line: 3});
  const dust = [...Array(16)].map((_, i) => mesh(ball(0.07 + 0.04 * (i % 3), 6, 5), 0x1b1830, {parent: g, line: 0, shadow: false}));
  const pit = [...Array(7)].map((_, i) => { const a = HALF + (i - 3) * 0.16 + 0.05, m = mesh(cyl(0.11, 0.11, 0.04, 10), 0xf1e6cf, {parent: g, p: [Math.cos(a) * 1.35, Math.sin(a) * 1.35, 0.25], r: [HALF, 0, 0], line: 0}); return m; });
  g.userData = {dust, pit, w, wipe: (a) => { w.rotation.z = -a; }, tip: (a) => [Math.sin(a) * 1.35, Math.cos(a) * 1.35]}; return g;
};
/** Hall sensor version: a magnet on the bottom of the stick swings over a sensor chip. swing(a). */
export const hallCut = (parent) => {
  const g = group(parent); mesh(box(4.4, 0.24, 2.2, 0.05), PCB, {parent: g, p: [0, 0.12, 0]});
  const sensor = group(g, {p: [0, 0.24, 0]}); mesh(box(1.0, 0.34, 0.8, 0.05), 0x2b2940, {parent: sensor, p: [0, 0.17, 0]}); for (const s of [-1, 1]) for (let i = 0; i < 2; i++) mesh(box(0.3, 0.07, 0.14, 0.02), STEEL, {parent: sensor, p: [s * 0.6, 0.05, -0.2 + i * 0.4], line: 0});
  const piv = group(g, {p: [0, 3.6, 0]}); mesh(cyl(0.16, 0.16, 2.0, 14), 0x8b93a7, {parent: piv, p: [0, -0.2, 0]}); mesh(cyl(0.75, 0.75, 0.26, 28), 0x2b2940, {parent: piv, p: [0, 1.0, 0]}); mesh(ball(0.3, 16, 10), 0x55516f, {parent: piv});
  const mag = group(piv, {p: [0, -1.5, 0]}); mesh(box(0.55, 0.6, 0.7, 0.05), 0xe2574c, {parent: mag, p: [-0.275, 0, 0]}); mesh(box(0.55, 0.6, 0.7, 0.05), 0x3f8fe0, {parent: mag, p: [0.275, 0, 0]});
  const arcs = [0.75, 1.15, 1.55].map((r, i) => { const m = mesh(ringGeo(r, 0.035, 40, Math.PI), 0xffe14d, {parent: mag, p: [0, -0.1, 0], r: [0, 0, Math.PI], line: 0, shadow: false, glow: 1.2, mat: toon(0xffe14d, {opacity: 0.8 - i * 0.2})}); m.scale.y = 0.75; return m; });
  g.userData = {piv, mag, sensor, arcs, swing: (a) => { piv.rotation.z = a; }}; return g;
};
/** A rumble motor: can on its side, shaft toward +x, a lopsided weight on the shaft. */
export const rumbleMotor = (parent, big) => {
  const g = group(parent), k = big ? 1 : 0.62; mesh(cyl(0.6 * k, 0.6 * k, 1.5 * k, 26), STEEL, {parent: g, r: [0, 0, HALF]}); mesh(cyl(0.62 * k, 0.62 * k, 0.2 * k, 26), DK, {parent: g, p: [-0.7 * k, 0, 0], r: [0, 0, HALF], line: 3});
  mesh(cyl(0.09 * k, 0.09 * k, 0.8 * k, 10), 0x8b93a7, {parent: g, p: [1.05 * k, 0, 0], r: [0, 0, HALF], line: 3});
  const rot = group(g, {p: [1.25 * k, 0, 0]}); mesh(new THREE.CylinderGeometry(big ? 0.72 : 0.34, big ? 0.72 : 0.34, big ? 0.5 : 0.26, 24, 1, false, 0, Math.PI), GOLD, {parent: rot, r: [0, 0, HALF]});
  g.userData = {rot}; return g;
};
/** Living room corner: a shelf with the console on it, a TV on the wall. console is loose so it can fly. */
export const consoleSet = (parent) => {
  const g = group(parent); mesh(new THREE.PlaneGeometry(60, 30), 0xf3d9a6, {parent: g, p: [0, 15, -4.8], line: 0}); mesh(box(60, 0.5, 0.14, 0.03), 0xfaf3e4, {parent: g, p: [0, 0.25, -4.7], line: 3}); mesh(new THREE.PlaneGeometry(7, 5), 0x5f8fd8, {parent: g, p: [-0.5, 0.02, 0.6], r: [-HALF, 0, 0], line: 0});
  mesh(box(3.2, 0.18, 1.3, 0.04), 0xa8683a, {parent: g, p: [2.4, 2.3, -3.9]}); for (const x of [1.2, 3.6]) mesh(box(0.14, 0.7, 1.1, 0.03), 0x8a5a3a, {parent: g, p: [x, 1.95, -3.9], line: 3});
  mesh(box(4.4, 2.6, 0.2, 0.08), DK, {parent: g, p: [-1.6, 4.3, -4.6]}); mesh(box(4.1, 2.3, 0.04, 0.03), 0x7ec8f5, {parent: g, p: [-1.6, 4.3, -4.48], line: 0, glow: 0.5});
  mesh(box(1.6, 0.5, 0.04, 0.03), 0x6fcf5a, {parent: g, p: [-1.6, 3.4, -4.44], line: 0, glow: 0.3}); mesh(box(0.3, 0.6, 0.04, 0.03), 0xe2574c, {parent: g, p: [-1.9, 3.95, -4.42], line: 0, glow: 0.3});
  const con = group(g, {p: [2.4, 2.39, -3.9]}); mesh(box(1.7, 0.5, 1.0, 0.1), 0xf4f1ea, {parent: con, p: [0, 0.25, 0]}); mesh(box(0.9, 0.06, 0.04, 0.02), DK, {parent: con, p: [-0.2, 0.3, 0.5], line: 0}); mesh(ball(0.06, 10, 8), 0x7dff9a, {parent: con, p: [0.6, 0.3, 0.5], line: 0, glow: 2, shadow: false});
  g.userData = {con, home: con.position.clone(), port: [-0.6, 0.2, 0.5]}; return g;
};
/** A thin rope between two points (the cable when it has to move). */
export const rope = (parent) => { const m = mesh(cyl(0.04, 0.04, 1, 8), DK, {parent, line: 3}); m.userData.link = (a, b) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A); m.position.copy(A).addScaledVector(d, 0.5); m.scale.set(1, d.length(), 1); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }; return m; };
export const battery = (parent) => { const g = group(parent); mesh(cyl(0.2, 0.2, 0.8, 18), GREEN_, {parent: g, r: [0, 0, HALF]}); mesh(cyl(0.2, 0.2, 0.18, 18), 0xf4f1ea, {parent: g, p: [0.3, 0, 0], r: [0, 0, HALF], line: 0}); mesh(cyl(0.08, 0.08, 0.1, 10), STEEL, {parent: g, p: [0.45, 0, 0], r: [0, 0, HALF], line: 3}); return g; };
export const bin = (parent) => { const g = group(parent); mesh(cyl(0.9, 0.7, 1.6, 20), 0x8b93a7, {parent: g, p: [0, 0.8, 0]}); mesh(cyl(0.95, 0.95, 0.12, 20), DK, {parent: g, p: [0, 1.62, 0], line: 3}); mesh(cyl(0.8, 0.8, 0.02, 20), 0x1b1830, {parent: g, p: [0, 1.69, 0], line: 0}); return g; };
export const priceTag = (parent, col) => { const g = group(parent); mesh(box(1.5, 0.9, 0.1, 0.12), col, {parent: g}); mesh(cyl(0.1, 0.1, 0.12, 12), 0x1b1830, {parent: g, p: [-0.55, 0, 0], r: [HALF, 0, 0], line: 0}); return g; };
