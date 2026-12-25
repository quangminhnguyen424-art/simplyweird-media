// Tunnel boring machine (soft-ground EPB shield) that gains parts. Axis along x, digs toward +x. R = bore radius.
import {THREE, mesh, group, box, ball, cyl, ringGeo, tube, toon, rnd} from '../../lib/core.js';

export const R = 2.2, RING = 1.9, SEGW = 1.0;
export const STEEL = 0x8fa0b8, STEEL2 = 0x6f7f99, DARK = 0x2a2740, YEL = 0xffc93c, ORANGE = 0xf08a3c, CONC = 0xd9dce4, MUCK = 0x8a5a3a, GROUT = 0xf3e2b8, WHITE = 0xf4f1ea, GREEN = 0x3fae6a;
const PI = Math.PI;
/** Back half (z < 0) of a tube whose axis is x. */
export const shell = (r, len, col, o = {}) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 44, 1, true, PI / 2, PI).rotateZ(PI / 2), new THREE.MeshToonMaterial({color: col, gradientMap: toon(1).gradientMap, side: THREE.DoubleSide, transparent: o.opacity !== undefined, opacity: o.opacity ?? 1})); if (o.parent) o.parent.add(m); if (o.p) m.position.set(...o.p); return m; };
const xr = [0, 0, PI / 2];

export const makeBorer = (scene) => {
  const root = group(scene), st = {n: 0};
  /* cutterhead: smooth wheel first, then spokes, tools and openings */
  const head = group(root, {p: [0, 0, 0]});
  const disc = mesh(cyl(R, R, 0.42, 48), STEEL, {parent: head, r: xr, line: 6});
  const hub = mesh(cyl(0.5, 0.42, 0.3, 24), STEEL2, {parent: head, p: [0.3, 0, 0], r: [0, 0, -PI / 2]});
  const tools = group(head);
  for (let i = 0; i < 6; i++) { const a = (i / 6) * PI * 2, sp = group(tools, {r: [a, 0, 0]});
    mesh(box(0.2, 1.75, 0.5, 0.04), ORANGE, {parent: sp, p: [0.28, 1.2, 0], line: 3});
    for (let j = 0; j < 4; j++) mesh(box(0.22, 0.2, 0.3, 0.03), YEL, {parent: sp, p: [0.42, 0.55 + j * 0.45, 0.02], line: 3});
    mesh(box(0.3, 1.2, 0.34, 0.05), DARK, {parent: sp, p: [0.14, 1.3, 0.72], r: [0.42, 0, 0], line: 0}); }
  for (let i = 0; i < 12; i++) { const a = (i / 12) * PI * 2 + 0.26; mesh(box(0.3, 0.26, 0.2, 0.03), YEL, {parent: tools, p: [0.26, Math.cos(a) * (R - 0.08), Math.sin(a) * (R - 0.08)], r: [a, 0, 0], line: 3}); }
  /* drive behind the wheel, on a sled in the naive version */
  const drive = group(root);
  mesh(cyl(0.95, 0.95, 1.5, 28), ORANGE, {parent: drive, p: [-1.25, 0, 0], r: xr}); mesh(cyl(0.34, 0.34, 0.8, 16), DARK, {parent: drive, p: [-0.45, 0, 0], r: xr});
  for (let i = 0; i < 5; i++) { const a = (i / 5) * PI * 2; mesh(cyl(0.2, 0.2, 0.7, 12), WHITE, {parent: drive, p: [-2.2, 0.6 * Math.cos(a), 0.6 * Math.sin(a)], r: xr, line: 3}); }
  const sled = group(root); for (const z of [-0.8, 0.8]) { mesh(box(4.2, 0.22, 0.3, 0.06), DARK, {parent: sled, p: [-1.6, -R + 0.11, z]}); mesh(box(0.24, R - 1.0, 0.24, 0.04), STEEL2, {parent: sled, p: [-1.3, -(R + 0.9) / 2, z], line: 3}); }
  /* screw conveyor: sloping cut-open tube with a turning spiral, and a belt behind it */
  const sc = group(root, {p: [-0.75, -1.45, 0.55], r: [0, 0, -0.33]}); // local -x runs up and back
  const SL = 5.2; shell(0.42, SL, STEEL2, {parent: sc, p: [-SL / 2, 0, 0]}); for (const x of [0, -SL]) mesh(ringGeo(0.43, 0.06, 24), DARK, {parent: sc, p: [x, 0, 0], r: [0, PI / 2, 0], line: 3});
  const spiral = group(sc); mesh(cyl(0.09, 0.09, SL, 10), DARK, {parent: spiral, p: [-SL / 2, 0, 0], r: xr, line: 0});
  { const pts = []; for (let i = 0; i <= 120; i++) { const u = i / 120, a = u * PI * 2 * 7; pts.push([-u * SL, 0.3 * Math.cos(a), 0.3 * Math.sin(a)]); } mesh(tube(pts, 0.075, 240), YEL, {parent: spiral, line: 0}); }
  const gate = mesh(box(0.2, 0.16, 0.8, 0.03), DARK, {parent: sc, p: [-SL + 0.1, -0.5, 0]});
  const belt = group(root); mesh(box(9, 0.14, 0.8, 0.05), DARK, {parent: belt, p: [-10.2, -0.42, 0.55]}); for (let i = 0; i < 6; i++) mesh(cyl(0.12, 0.12, 0.9, 10), STEEL2, {parent: belt, p: [-6 - i * 1.6, -0.55, 0.55], r: [PI / 2, 0, 0], line: 3});
  const scMuck = [...Array(9)].map((_, i) => mesh(ball(0.2 + 0.08 * rnd(i), 10, 8), i % 2 ? MUCK : 0x6f4630, {parent: sc, line: 3, shadow: false}));
  const beltMuck = [...Array(8)].map((_, i) => mesh(ball(0.2 + 0.08 * rnd(i + 9), 10, 8), i % 2 ? MUCK : 0x6f4630, {parent: belt, line: 3, shadow: false}));
  /* excavation chamber: bulkhead and the dirt held between it and the wheel */
  const bulk = mesh(cyl(R - 0.12, R - 0.12, 0.14, 44), STEEL2, {parent: root, p: [-1.05, 0, -0.02], r: xr, opacity: 0.55});
  const fill = mesh(cyl(R - 0.2, R - 0.2, 0.62, 40), MUCK, {parent: root, p: [-0.62, 0, 0], r: xr, opacity: 0.85});
  /* shield: back half of a steel tube, open toward the camera */
  const SH = 7.2, shield = group(root); shell(R, SH, STEEL, {parent: shield, p: [-0.3 - SH / 2, 0, 0]});
  for (const y of [R, -R]) mesh(box(SH, 0.14, 0.14, 0.03), DARK, {parent: shield, p: [-0.3 - SH / 2, y, 0], line: 3});
  for (const x of [-0.3, -0.3 - SH]) mesh(ringGeo(R, 0.07, 44, PI), DARK, {parent: shield, p: [x, 0, 0], r: [0, PI / 2, PI / 2], line: 3});
  /* thrust cylinders: bodies fixed in the shield, rods reach back to the last ring */
  const rams = group(root), ramRods = [];
  for (const [y, z] of [[1.55, -0.5], [0.3, -1.6], [-1.3, -1.05], [1.3, 0.75], [-1.5, 0.5]]) { mesh(cyl(0.2, 0.2, 1.7, 14), ORANGE, {parent: rams, p: [-3.5, y, z], r: xr, line: 4}); const rod = group(rams, {p: [-4.35, y, z]}); const bar = mesh(cyl(0.1, 0.1, 1, 10), WHITE, {parent: rod, p: [-0.5, 0, 0], r: xr, line: 3}); const shoe = mesh(box(0.16, 0.42, 0.42, 0.04), DARK, {parent: rod, p: [-1, 0, 0]}); ramRods.push({bar, shoe}); }
  /* segment erector: an arm that turns about the axis */
  const er = group(root, {p: [-5.6, 0, 0]}); mesh(cyl(0.36, 0.36, 0.5, 18), DARK, {parent: er, r: xr}); const arm = group(er); mesh(box(0.3, 1.25, 0.3, 0.05), YEL, {parent: arm, p: [0, 0.72, 0]}); mesh(box(0.7, 0.16, 0.5, 0.04), DARK, {parent: arm, p: [0, 1.38, 0]});
  /* airlock on the bulkhead */
  const lock = group(root, {p: [-2.2, 0.75, 0.9]}); mesh(cyl(0.62, 0.62, 1.7, 22), WHITE, {parent: lock, r: xr}); mesh(cyl(0.42, 0.42, 0.08, 20), GREEN, {parent: lock, p: [-0.88, 0, 0], r: xr, line: 3}); mesh(cyl(0.2, 0.2, 0.06, 14), 0x9fd8ff, {parent: lock, p: [-0.2, 0, 0.6], r: [PI / 2, 0, 0], line: 3});

  const api = {root, st, head, disc, hub, tools, drive, sled, sc, spiral, gate, belt, scMuck, beltMuck, bulk, fill, shield, rams, ramRods, er, arm, lock, SH, SL,
    /** Stage n: 0 smooth wheel on a sled, 1 cutterhead, 2 screw + chamber, 3 shield, 4 erector + thrust cylinders, 5 airlock */
    parts(n) { st.n = n; tools.visible = n >= 1; sled.visible = n < 3; for (const o of [sc, belt, bulk]) o.visible = n >= 2; fill.visible = false; shield.visible = n >= 3; rams.visible = er.visible = n >= 4; lock.visible = n >= 5; scMuck.forEach((m) => (m.visible = false)); beltMuck.forEach((m) => (m.visible = false)); api.ram(0); root.rotation.set(0, 0, 0); root.position.set(0, 0, 0); return api; },
    spin(a) { head.rotation.x = a; },
    /** Spiral turns; dirt rides up the screw and back along the belt. flow 0..1 */
    screw(t, flow = 1) { spiral.rotation.x = -t * 5; scMuck.forEach((m, i) => { const u = ((t * 0.35 + i / 9) % 1 + 1) % 1; m.visible = flow > rnd(i + 20); m.position.set(-u * SL, -0.1, 0.1); }); beltMuck.forEach((m, i) => { const u = ((t * 0.3 + i / 8) % 1 + 1) % 1; m.visible = flow > rnd(i + 40); m.position.set(-5.9 - u * 8.6, -0.2, 0.55); }); },
    /** Rod length e (0 = retracted, 1 = one ring width further) */
    ram(e) { ramRods.forEach(({bar, shoe}) => { const len = 0.5 + e * SEGW; bar.scale.y = len; bar.position.x = -len / 2; shoe.position.x = -len; }); },
    tailX() { return root.position.x - 0.3 - SH; } };
  return api.parts(0);
};
