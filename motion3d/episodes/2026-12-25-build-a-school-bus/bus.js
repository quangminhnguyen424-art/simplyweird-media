// The ONE school bus of the video: a gray box on wheels that gains yellow paint, a stop arm, crossview mirrors and a crossing arm.
// Front points to +x, door (curb) side is +z, driver side is -z. Ground y = 0. 1 unit is about 1 metre.
import {THREE, mesh, group, box, cyl, ball, ringGeo, extrude, poly, paint, flat} from '../../lib/core.js';
import {wheel} from '../../lib/truckbase.js';
export const YELLOW = 0xffb81c, GRAY = 0x8e95a6, BLACK = 0x23213a, WINDOW = 0xbfe9ff, RED = 0xe8342f, AMBER = 0xffa52a;
export const FRONT = 5.75, EYE = [4.0, 2.95, -0.55], HOOD = [5.6, 1.95];
const PI = Math.PI;

const textPlane = (parent, s, w, h, o = {}) => {
  const tx = paint(512, Math.round(512 * h / w), (c, W, H) => { c.fillStyle = o.bg || '#ffb81c'; c.fillRect(0, 0, W, H); c.strokeStyle = '#23213a'; c.lineWidth = 14; c.strokeRect(7, 7, W - 14, H - 14); c.fillStyle = o.col || '#23213a'; c.font = `800 ${Math.round(H * 0.62)}px Baloo`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, W / 2, H * 0.56); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({map: tx, side: THREE.DoubleSide})); parent.add(m); return m;
};
const octagon = (r) => poly([...Array(8)].map((_, i) => [r * Math.cos(PI / 8 + (i * PI) / 4), r * Math.sin(PI / 8 + (i * PI) / 4)]));

export const makeBus = (scene) => {
  const root = group(scene), body = group(root);
  const wheels = [4.55, -2.7].map((x) => wheel(root, [x, 0.55, 0], 0.55, 1.02));
  const paintMats = [];
  const P = (geo, o) => { const m = mesh(geo, GRAY, {parent: body, ...o}); m.material = m.material.clone(); paintMats.push(m.material); return m; };
  // box, roof and hood (all painted)
  P(box(9.0, 2.25, 2.3, 0.32), {p: [-0.25, 2.05, 0]});
  P(box(1.3, 1.05, 2.0, 0.22), {p: [4.95, 1.42, 0]});
  mesh(box(9.1, 0.32, 2.36, 0.08), BLACK, {parent: body, p: [-0.25, 0.98, 0], line: 3});
  mesh(box(0.22, 0.38, 2.3, 0.06), BLACK, {parent: body, p: [FRONT - 0.05, 0.95, 0], line: 3});
  mesh(box(0.3, 0.32, 2.3, 0.06), BLACK, {parent: body, p: [-4.8, 0.95, 0], line: 3});
  for (const s of [1, -1]) mesh(box(1.1, 0.22, 0.12, 0.05), 0xfff1b0, {parent: body, p: [5.4, 1.55, s * 0.82], glow: 0.6, line: 3, s: [0.25, 1, 1.6]});
  // rub rails (black stripes, shown once painted)
  const rails = group(body); for (const y of [1.45, 1.85]) for (const s of [1, -1]) mesh(box(8.9, 0.07, 0.05, 0.02), BLACK, {parent: rails, p: [-0.3, y, s * 1.16], line: 0});
  // windows
  for (const s of [1, -1]) for (let i = 0; i < 8; i++) { const x = -4.0 + i * 0.95; if (s > 0 && x > 3.2) continue; mesh(box(0.74, 0.66, 0.06, 0.04), WINDOW, {parent: body, p: [x, 2.5, s * 1.16], glow: 0.25, line: 3}); }
  mesh(box(0.06, 0.8, 1.9, 0.04), WINDOW, {parent: body, p: [4.22, 2.5, 0], glow: 0.25, line: 4});
  mesh(box(0.06, 1.1, 1.4, 0.04), WINDOW, {parent: body, p: [-4.76, 2.35, 0], glow: 0.2, line: 4});
  // driver window (slides down), door (folds open)
  const dwin = mesh(box(0.7, 0.62, 0.05, 0.03), WINDOW, {parent: body, p: [3.75, 2.5, -1.17], glow: 0.3, line: 3});
  const door = group(body, {p: [3.42, 0, 1.17]}); const leaves = [0, 1].map((i) => { const h = group(door, {p: [i * 0.78, 0, 0]}); mesh(box(0.38, 1.95, 0.05, 0.03), 0x9fd6f2, {parent: h, p: [i ? -0.19 : 0.19, 2.08, 0], glow: 0.2, line: 3}); return h; });
  // signs
  const signF = textPlane(body, 'SCHOOL BUS', 1.7, 0.36); signF.position.set(4.28, 3.0, 0); signF.rotation.y = PI / 2;
  const signB = textPlane(body, 'SCHOOL BUS', 1.7, 0.36); signB.position.set(-4.78, 3.0, 0); signB.rotation.y = -PI / 2;
  // flashing lights (red outside, amber inside) front and back
  const lights = [];
  for (const [x, ry] of [[4.25, PI / 2], [-4.78, -PI / 2]]) for (const z of [-0.85, -0.55, 0.55, 0.85]) { const red = Math.abs(z) > 0.7; const m = mesh(cyl(0.12, 0.12, 0.08, 20), red ? RED : AMBER, {parent: body, p: [x + (x > 0 ? 0.03 : -0.03), 3.05, z], r: [0, 0, PI / 2], line: 3}); m.material = m.material.clone(); m.material.emissive = new THREE.Color(red ? RED : AMBER); m.userData.red = red; lights.push(m); }
  // stop arm on the driver side: hinge at the front, folds flat against the side
  const arm = group(body, {p: [3.05, 2.2, -1.2]}); const oct = group(arm, {p: [-0.5, 0, 0]});
  mesh(extrude(octagon(0.46), 0.05, 0.02), RED, {parent: oct, r: [0, 0, 0], line: 4});
  const st = textPlane(oct, 'STOP', 0.6, 0.24, {bg: '#e8342f', col: '#ffffff'}); st.position.set(0, 0, 0.08); const st2 = textPlane(oct, 'STOP', 0.6, 0.24, {bg: '#e8342f', col: '#ffffff'}); st2.position.set(0, 0, -0.03); st2.rotation.y = PI;
  // crossview mirrors on the front corners of the hood
  const mirrors = [1, -1].map((s) => { const g = group(body, {p: [5.45, 1.95, s * 1.0]}); mesh(cyl(0.03, 0.03, 0.75, 8), BLACK, {parent: g, p: [0.12, 0.35, s * 0.1], r: [s * -0.25, 0, -0.3], line: 2}); mesh(ball(0.26, 20, 14), BLACK, {parent: g, p: [0.28, 0.75, s * 0.2], s: [0.55, 1, 1], line: 3}); mesh(ball(0.21, 20, 14), 0xcfefff, {parent: g, p: [0.4, 0.75, s * 0.2], s: [0.3, 0.9, 0.9], glow: 0.5, line: 0}); return g; });
  // crossing arm on the curb side of the bumper: folded along the bumper (toward -z), swings out to +x
  const cross = group(body, {p: [FRONT + 0.1, 0.95, 1.05]}); const bar = group(cross); mesh(cyl(0.05, 0.05, 1.9, 10), YELLOW, {parent: bar, p: [0.95, 0, 0], r: [0, 0, PI / 2], line: 3}); mesh(cyl(0.05, 0.05, 1.9, 10), YELLOW, {parent: bar, p: [0.95, 0.22, 0], r: [0, 0, PI / 2], line: 3}); mesh(box(0.12, 0.34, 0.12, 0.04), BLACK, {parent: bar, p: [1.9, 0.11, 0], line: 3}); mesh(box(0.16, 0.36, 0.16, 0.04), BLACK, {parent: cross, p: [0, 0.11, 0], line: 3});

  const B = {root, body, wheels, rails, lights, arm, oct, mirrors, cross, door, leaves, dwin, signF, signB,
    roll(d) { wheels.forEach((w) => (w.userData.rot.rotation.z = -d / 0.55)); },
    paint(k) { const c = new THREE.Color(GRAY).lerp(new THREE.Color(YELLOW), k); paintMats.forEach((m) => m.color.copy(c)); rails.visible = signF.visible = signB.visible = k > 0.5; },
    /** 0 gray box, 1 yellow, 2 + stop arm and lights, 3 + mirrors, 4 + crossing arm */
    parts(n) { B.paint(n >= 1 ? 1 : 0); arm.visible = n >= 2; lights.forEach((l) => (l.visible = n >= 2)); mirrors.forEach((m) => (m.visible = n >= 3)); cross.visible = n >= 4; B.stopArm(0); B.crossArm(0); B.doors(0); B.flash(-1); dwin.position.y = 2.5; },
    stopArm(k) { arm.rotation.y = -(PI / 2) * k; },
    crossArm(k) { cross.rotation.y = (PI / 2) * (1 - k); },
    doors(k) { leaves[0].rotation.y = -1.45 * k; leaves[1].rotation.y = 1.45 * k; },
    flash(t) { lights.forEach((l, i) => { const on = t >= 0 && l.userData.red && Math.floor(t * 3 + (i % 2) * 0.5) % 2 === 0; l.material.emissiveIntensity = on ? 1.6 : 0.05; }); },
  };
  B.parts(0); return B;
};

/** Tall padded bus seat, facing +x. */
export const seat = (parent, p, col = 0x3f6cc0) => { const g = group(parent, {p}); mesh(box(0.7, 0.22, 1.0, 0.08), col, {parent: g, p: [0, 0.6, 0]}); const back = mesh(box(0.22, 1.25, 1.0, 0.1), col, {parent: g, p: [-0.36, 1.2, 0]}); mesh(box(0.1, 0.6, 0.1, 0.03), BLACK, {parent: g, p: [0, 0.3, 0.4], line: 2}); mesh(box(0.1, 0.6, 0.1, 0.03), BLACK, {parent: g, p: [0, 0.3, -0.4], line: 2}); g.userData.back = back; return g; };

/** Egg carton with 6 eggs. */
export const carton = (parent, p) => { const g = group(parent, {p}); mesh(box(2.4, 0.32, 1.2, 0.08), 0xc9b28c, {parent: g, p: [0, 0.16, 0]}); for (let i = 0; i < 3; i++) for (const z of [-0.3, 0.3]) { mesh(cyl(0.3, 0.22, 0.3, 18), 0xb89f78, {parent: g, p: [-0.8 + i * 0.8, 0.42, z], line: 3}); mesh(ball(0.26, 18, 14), 0xfff4e2, {parent: g, p: [-0.8 + i * 0.8, 0.72, z], s: [1, 1.3, 1]}); } return g; };

/** Railroad track along z at x, with ties; crossbuck sign beside the road. */
export const tracks = (parent, x) => { const g = group(parent); for (let i = 0; i < 90; i++) mesh(box(2.2, 0.12, 0.34, 0.03), 0x8a5a3a, {parent: g, p: [x, 0.06, -60 + i * 1.0], line: 2}); for (const dx of [-0.72, 0.72]) mesh(box(0.12, 0.16, 120, 0.03), 0x9aa3b8, {parent: g, p: [x + dx, 0.2, 0], line: 2});
  const sign = group(g, {p: [x - 2.2, 0, 3.6]}); mesh(cyl(0.08, 0.08, 3.4, 12), 0xd9dfeb, {parent: sign, p: [0, 1.7, 0]}); for (const r of [0.6, -0.6]) mesh(box(1.9, 0.3, 0.06, 0.03), 0xffffff, {parent: sign, p: [0, 3.1, 0.06], r: [0, PI / 2, r], line: 3}); return g; };

/** Train along z: locomotive + cars, front at z = 0 of the group, moving toward +z. */
export const train = (parent) => { const g = group(parent); mesh(box(2.6, 2.8, 7, 0.3), 0x3f6cc0, {parent: g, p: [0, 2.0, -3.5]}); mesh(box(2.4, 1.1, 2.5, 0.25), 0x2b4f8f, {parent: g, p: [0, 3.9, -5.3]}); mesh(box(1.8, 0.7, 0.1, 0.05), WINDOW, {parent: g, p: [0, 3.0, 0.02], glow: 0.3}); mesh(ball(0.28, 16, 12), 0xfff1b0, {parent: g, p: [0, 1.6, 0.05], glow: 1});
  for (let i = 1; i < 6; i++) mesh(box(2.6, 2.6, 7.6, 0.25), [0xe2574c, 0xf5c33b, 0x35a58c][i % 3], {parent: g, p: [0, 1.9, -3.5 - i * 8]}); for (let i = 0; i < 12; i++) for (const s of [-1, 1]) mesh(cyl(0.42, 0.42, 0.2, 20), BLACK, {parent: g, p: [s * 1.2, 0.5, -1 - i * 4], r: [0, 0, PI / 2], line: 2}); return g; };
