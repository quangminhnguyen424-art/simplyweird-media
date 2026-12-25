// Sets and cutaway props for the jet ski film.
import {THREE, mesh, group, box, cyl, ball, tube, paint, toon, rnd, extrude, poly} from '../../lib/core.js';
import {tree, cloud} from '../../lib/props.js';
import {rotor, setBar, DK, STEEL, WATER} from './jetski.js';

const PI = Math.PI, WOOD = 0xb9824a, LAKE = 0x35a3e3;
const plane = (g, w, d, c, p, o = {}) => mesh(new THREE.PlaneGeometry(w, d), c, {parent: g, p, r: [-PI / 2, 0, 0], line: 0, ...o});
const halfPipe = (r1, r2, h, col, o = {}) => mesh(new THREE.CylinderGeometry(r1, r2, h, 28, 1, true, PI / 2, PI), col, {mat: toon(col, {side: 2}), line: 4, ...o});

export const dock = (parent, p, len = 5) => {
  const g = group(parent, {p}); mesh(box(1.7, 0.16, len, 0.04), WOOD, {parent: g, p: [0, 0.62, 0]});
  for (let i = 0; i < len / 0.5 - 1; i++) mesh(box(1.72, 0.02, 0.03, 0.005), 0x8a5d33, {parent: g, p: [0, 0.71, -len / 2 + 0.5 + i * 0.5], line: 0});
  for (const z of [-len / 2 + 0.3, 0, len / 2 - 0.3]) for (const x of [-0.75, 0.75]) mesh(cyl(0.11, 0.11, 1.9, 12), 0x8a5d33, {parent: g, p: [x, 0.2, z], line: 4});
  return g;
};
export const buoy = (parent, p, col = 0xff8a3d) => { const g = group(parent, {p}); mesh(ball(0.3, 18, 12), col, {parent: g, p: [0, 0.1, 0], line: 4}); mesh(cyl(0.31, 0.31, 0.1, 18), 0xffffff, {parent: g, p: [0, 0.12, 0], line: 0}); mesh(cyl(0.03, 0.03, 0.5, 8), DK, {parent: g, p: [0, 0.6, 0], line: 3}); return g; };

/** Lake: water at y = 0, far shore along -z, the craft runs along +x. scroll(d) moves the world backwards by d. */
export const lake = (scene) => {
  const g = group(scene), mv = [], L = 80;
  const wt = paint(512, 512, (c, w, h) => { c.fillStyle = '#35a3e3'; c.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { c.fillStyle = i % 3 ? 'rgba(255,255,255,.16)' : 'rgba(20,90,170,.22)'; const x = rnd(i) * w, y = rnd(i + 9) * h, l = 30 + rnd(i + 5) * 70; c.beginPath(); c.roundRect(x, y, l, 7, 4); c.fill(); c.beginPath(); c.roundRect(x - w, y, l, 7, 4); c.fill(); } }, [26, 26]);
  plane(g, 300, 300, LAKE, [0, 0, 0], {mat: new THREE.MeshToonMaterial({map: wt, gradientMap: toon(1).gradientMap})});
  plane(g, 300, 30, 0x7ccc62, [0, 0.4, -62]); plane(g, 300, 3, 0xf1dfa8, [0, 0.05, -46.5]);
  for (let i = 0; i < 9; i++) mesh(ball(12, 24, 14), i % 2 ? 0x5fb457 : 0x6cc063, {parent: g, p: [-64 + i * 16, -3, -70 - rnd(i) * 10], s: [1.5, 0.75 + rnd(i + 3) * 0.5, 0.6], line: 0, shadow: false});
  for (let i = 0; i < 9; i++) mesh(ball(12, 24, 14), i % 2 ? 0x5fb457 : 0x6cc063, {parent: g, p: [-64 + i * 16, -5, 74], s: [1.5, 0.8 + rnd(i) * 0.5, 0.6], line: 0, shadow: false});
  [[-9, 15, -40, 2.6], [10, 18, -44, 3.2], [1, 23, -50, 3.6], [-19, 21, -50, 3], [22, 14, -46, 2.4]].forEach(([x, y, z, s]) => cloud(g, [x, y, z], s));
  const add = (x, m) => { m.userData.x = x; mv.push(m); return m; };
  for (let i = 0; i < 10; i++) add(i * 8 - 38, tree(g, [0, 0.3, -50 - rnd(i) * 5], 1.6 + rnd(i) * 0.8));
  for (let i = 0; i < 5; i++) add(i * 16 - 36, buoy(g, [0, 0, -6 - rnd(i) * 3], i % 2 ? 0xff8a3d : 0xe2574c));
  for (let i = 0; i < 4; i++) add(i * 20 - 30, buoy(g, [0, 0, 9 + rnd(i) * 4], 0xffc53a));
  g.userData.scroll = (d) => { mv.forEach((m) => { m.position.x = ((((m.userData.x - d + 40) % L) + L) % L) - 40; }); wt.offset.x = (d / (300 / 26)) % 1; };
  g.userData.scroll(0); return g;
};
/** Round pad for cutaway shots */
export const pad = (scene, col) => mesh(cyl(7.5, 7.5, 0.3, 64), col, {parent: scene, p: [0, -0.15, 0], line: 0, shadow: false});

/**
 * Jet pump cut in half: water comes up the scoop at the front (+x), through the impeller, out the nozzle at the back (-x).
 * userData: imp (rotor), bars (intake grate), flow(t, speed, on), drops[]
 */
export const pumpCut = (parent) => {
  const g = group(parent), shell = group(g), slab = (pts, col, z, d, o = {}) => mesh(extrude(poly(pts), d, 0.02), col, {parent: shell, p: [0, 0, z], ...o});
  // drawn as a slice seen from the side: steel wall, dark water passage inside it, the hull bottom, the lake below
  slab([[-2.6, 0.62], [-1.45, 1.05], [1.3, 1.05], [2.62, 0.4], [4.22, -1.78], [4.22, -2.1], [1.9, -2.1], [0.9, -1.05], [-1.45, -1.05], [-2.6, -0.62]], STEEL, -0.62, 0.3);
  slab([[-2.62, 0.38], [-1.5, 0.8], [1.2, 0.8], [2.4, 0.2], [3.95, -1.9], [3.95, -2.12], [2.2, -2.12], [1.0, -0.8], [-1.5, -0.8], [-2.62, -0.38]], 0x1d3f8f, -0.5, 0.2, {line: 0});
  mesh(box(2.6, 0.3, 1.4, 0.05), 0xf7f3ea, {parent: shell, p: [5.5, -1.95, -0.4]}); mesh(box(3.6, 0.3, 1.4, 0.05), 0xf7f3ea, {parent: shell, p: [0.12, -1.95, -0.4]});
  mesh(box(40, 26, 0.2, 0.02), 0x35a3e3, {parent: g, p: [0, -15.12, -0.9], line: 0, shadow: false});
  mesh(cyl(0.09, 0.09, 3.0, 12), DK, {parent: g, p: [1.7, 0, 0], r: [0, 0, PI / 2], line: 3});        // drive shaft, from the engine
  const imp = rotor(g, 0.74, 4, 0xffc53a, {p: [0.2, 0, 0]});
  for (let i = 0; i < 3; i++) mesh(box(0.5, 0.72, 0.05, 0.02), 0x8b93a7, {parent: shell, p: [-0.95, 0, 0], r: [i * PI / 3, 0, 0], line: 3});   // fixed vanes that straighten the flow
  const bars = group(g, {p: [3.07, -2.0, 0]}); for (let i = 0; i < 6; i++) mesh(box(0.1, 0.1, 1.3, 0.03), STEEL, {parent: bars, p: [-0.8 + i * 0.32, 0, -0.1], line: 3});
  const drops = [...Array(16)].map(() => mesh(ball(0.13, 10, 8), WATER, {parent: g, line: 0, shadow: false}));
  const path = [[3.5, -3.4], [3.2, -2.4], [2.7, -1.3], [1.8, -0.4], [0.8, 0], [-0.6, 0], [-1.6, 0], [-2.6, 0], [-5.6, 0]];
  const at = (u) => { const f = u * (path.length - 1), i = Math.min(path.length - 2, Math.floor(f)), k = f - i; return [path[i][0] + (path[i + 1][0] - path[i][0]) * k, path[i][1] + (path[i + 1][1] - path[i][1]) * k]; };
  g.userData = {imp, bars, drops, shell, flow: (t, speed = 1, on = true) => drops.forEach((m, i) => { let u = (t * 0.5 * speed + i / drops.length) % 1; u = u < 0.5 ? u * 1.1 : 0.55 + (u - 0.5) * 0.9; const [x, y] = at(Math.min(1, u)), w = u > 0.6 ? 0.1 : 0.42; m.visible = on; m.position.set(x, y + (rnd(i) - 0.5) * w, 0.15 + (rnd(i + 7) - 0.5) * w); m.scale.setScalar(u > 0.62 ? 1.25 : 0.9); })};
  return g;
};
/** junk the pump can swallow: userData.kind */
export const rock = (parent, s = 1) => mesh(new THREE.DodecahedronGeometry(0.24 * s, 0), 0x8b93a7, {parent, line: 4});
export const stick = (parent, s = 1) => mesh(box(0.8 * s, 0.09, 0.09, 0.03), 0x8a5d33, {parent, line: 4});

/** Garden hose on a lawn: the free end whips around. userData.set(a, on): a = angle of the jet */
export const hose = (parent) => {
  const g = group(parent); mesh(tube([[-3.2, 0.08, 1.6], [-2.2, 0.08, 0.2], [-1.2, 0.08, 1.0], [-0.3, 0.08, 0.1], [0, 0.3, 0]], 0.09, 60), 0x3fae5a, {parent: g});
  mesh(cyl(0.12, 0.12, 0.5, 12), 0xb9c2d3, {parent: g, p: [-3.3, 0.25, 1.75], line: 4}); mesh(box(0.34, 0.06, 0.08, 0.02), 0xe2574c, {parent: g, p: [-3.3, 0.52, 1.75], line: 3});
  const end = mesh(box(1, 0.18, 0.18, 0.08), 0x3fae5a, {parent: g}), nozzle = group(g), jet = group(nozzle);
  mesh(cyl(0.07, 0.13, 0.36, 12), 0xffc53a, {parent: nozzle, r: [0, 0, -PI / 2], line: 4}); mesh(cyl(0.3, 0.07, 1, 14), 0xe9f8ff, {parent: jet, p: [0.5, 0, 0], r: [0, 0, -PI / 2], line: 0, shadow: false, mat: toon(0xe9f8ff, {opacity: 0.88})});
  g.userData = {jet, nozzle, set: (a, on = true) => { const tip = [1.25 * Math.cos(a + PI) * -1, 0.55, 1.25 * Math.sin(a)]; const p = [-(tip[0]) * 0 + 1.2 * Math.cos(a), 0.55, 1.2 * Math.sin(a)]; setBar(end, [0, 0.3, 0], p); nozzle.position.set(...p); nozzle.rotation.set(0, -a, 0.12); jet.position.set(0.2, 0, 0); jet.visible = on; jet.scale.set(on ? 2.6 : 0.01, 1, 1); }};
  g.userData.set(0); return g;
};

/** Engine with a cooling jacket: userData.block (tint for heat), flow(t, on), hot(k 0..1) */
export const engineCut = (parent) => {
  const g = group(parent), blockMat = new THREE.MeshToonMaterial({color: 0x8b93a7, gradientMap: toon(1).gradientMap});
  mesh(box(2.4, 1.3, 1.2, 0.12), 0x8b93a7, {parent: g, p: [0, 0.2, 0], mat: blockMat}); mesh(box(2.5, 0.3, 1.3, 0.08), DK, {parent: g, p: [0, -0.55, 0]});
  for (let i = 0; i < 3; i++) { mesh(cyl(0.3, 0.3, 0.42, 18), DK, {parent: g, p: [-0.75 + i * 0.75, 1.0, 0]}); mesh(cyl(0.07, 0.07, 0.3, 8), 0xf7f3ea, {parent: g, p: [-0.75 + i * 0.75, 1.32, 0], line: 3}); }
  const loop = [[3.2, -1.9, 0.7], [2.2, -1.2, 0.72], [1.35, -0.2, 0.72], [0.9, 0.55, 0.72], [0, 0.2, 0.74], [-0.9, 0.55, 0.72], [-1.4, -0.1, 0.72], [-2.1, -0.4, 0.72], [-3.1, -0.3, 0.9], [-3.9, -1.2, 1.1]];
  mesh(tube(loop, 0.13, 80), 0x2d6fd0, {parent: g, line: 4});
  const curve = new THREE.CatmullRomCurve3(loop.map((p) => new THREE.Vector3(...p))), V = new THREE.Vector3();
  const cold = new THREE.Color(WATER), warm = new THREE.Color(0xffa04a);
  const drops = [...Array(14)].map(() => mesh(ball(0.17, 10, 8), WATER, {parent: g, line: 0, shadow: false, mat: new THREE.MeshToonMaterial({color: WATER, gradientMap: toon(1).gradientMap})}));
  const c0 = new THREE.Color(0x8b93a7), c1 = new THREE.Color(0xff5a3c);
  const ex = [[-1.2, 0.5, -0.1], [-2.2, 0.9, -0.1], [-3.3, 0.6, -0.1], [-4.2, -0.4, -0.1], [-5.0, -1.5, -0.1]], pipe = group(g); mesh(tube(ex, 0.2, 60), 0x5b5f73, {parent: pipe, line: 4});
  const exC = new THREE.CatmullRomCurve3(ex.map((p) => new THREE.Vector3(...p))), exDrops = [...Array(8)].map(() => mesh(ball(0.16, 10, 8), WATER, {parent: pipe, line: 0, shadow: false}));
  pipe.visible = false;
  g.userData = {pipe, back: (t, k) => exDrops.forEach((m, i) => { const u = 1 - ((t * 0.5 + i / exDrops.length) % 1); exC.getPoint(u, V); m.visible = u > 1 - k; m.position.set(V.x, V.y + 0.05, V.z + 0.3); }), flow: (t, on = true) => drops.forEach((m, i) => { const u = (t * 0.45 + i / drops.length) % 1; curve.getPoint(u, V); m.visible = on; m.position.set(V.x, V.y, V.z + 0.12); m.material.color.copy(cold).lerp(warm, Math.min(1, Math.max(0, (u - 0.3) * 3))); }), hot: (k) => blockMat.color.copy(c0).lerp(c1, k)};
  g.userData.hot(0); return g;
};

/** Someone in the water, head and shoulders out. userData: arms, head. Faces +x. */
export const swimmer = (parent, vest = 0xe2574c, hair = 0x6b4229) => {
  const g = group(parent), SK = 0xf2c29b; mesh(box(0.36, 0.5, 0.54, 0.14), vest, {parent: g, p: [0, 0.08, 0], line: 4});
  const head = group(g, {p: [0.02, 0.6, 0]}); mesh(ball(0.3, 24, 16), SK, {parent: head, line: 4}); mesh(new THREE.SphereGeometry(0.32, 24, 12, 0, 6.3, 0, 1.35), hair, {parent: head, p: [-0.03, 0.03, 0], line: 4, mat: toon(hair, {side: 2})});
  for (const s of [-1, 1]) mesh(ball(0.042, 10, 8), DK, {parent: head, p: [0.28, -0.02, s * 0.11], line: 0}); mesh(box(0.03, 0.1, 0.1, 0.01), DK, {parent: head, p: [0.275, -0.15, 0], line: 0});
  const arms = [1, -1].map((sd) => { const a = group(g, {p: [0, 0.26, sd * 0.33]}); mesh(box(0.15, 0.5, 0.15, 0.06), SK, {parent: a, p: [0, 0.25, 0], line: 4}); mesh(ball(0.1, 12, 8), SK, {parent: a, p: [0, 0.54, 0], line: 4}); return a; });
  g.userData = {arms, head}; return g;
};
/** Old car tyre, for the "no road" gag */
export const tyre = (parent, p) => { const g = group(parent, {p}); mesh(new THREE.TorusGeometry(0.42, 0.2, 10, 24), DK, {parent: g, line: 4}); mesh(cyl(0.24, 0.24, 0.16, 16), STEEL, {parent: g, r: [PI / 2, 0, 0], line: 3}); return g; };
/** A little computer chip */
export const chip = (parent, p) => { const g = group(parent, {p}); mesh(box(0.9, 0.16, 0.9, 0.04), 0x2c2a40, {parent: g}); mesh(box(0.5, 0.18, 0.5, 0.03), 0x35c26b, {parent: g, p: [0, 0.02, 0], line: 0}); for (let i = 0; i < 4; i++) for (const s of [1, -1]) { mesh(box(0.12, 0.05, 0.08, 0.01), 0xffc53a, {parent: g, p: [s * 0.5, -0.02, -0.3 + i * 0.2], line: 0}); mesh(box(0.08, 0.05, 0.12, 0.01), 0xffc53a, {parent: g, p: [-0.3 + i * 0.2, -0.02, s * 0.5], line: 0}); } return g; };
