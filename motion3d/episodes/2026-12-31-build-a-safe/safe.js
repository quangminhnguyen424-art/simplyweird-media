// The ONE safe of the video, its room and props. Front of the safe = +z, ground y = 0, about 1 unit = 1 metre (toy scale).
// parts(n): 0 thin metal box with a key lock, 1 + anchor bolts, 2 + thick door with locking bolts, 3 + combination dial,
// 4 + false gates (wheel pack), 5 + hardplate, 6 + glass relocker, 7 + fire lining.
import {THREE, mesh, group, box, cyl, ball, ringGeo, paint, toon, rnd} from '../../lib/core.js';
const PI = Math.PI;
export const GREY = 0x56608a, DOORC = 0x66709a, STEEL = 0xc7d0de, DARK = 0x2b2940, CASH = 0x6fcf6a, GLASS = 0x9fe3ff, LINE = 0xf4f1ea;
export const SW = 1.0, SH = 1.25, SD = 0.85, T0 = 0.05;

export const makeSafe = (scene) => {
  const root = group(scene), body = group(root);
  const shell = group(body), wall = (w, h, d, p) => mesh(box(w, h, d, 0.02), GREY, {parent: shell, p, line: 3});
  wall(SW, T0, SD, [0, T0 / 2, 0]); wall(SW, T0, SD, [0, SH - T0 / 2, 0]); wall(T0, SH, SD, [-SW / 2 + T0 / 2, SH / 2, 0]); wall(T0, SH, SD, [SW / 2 - T0 / 2, SH / 2, 0]); wall(SW, SH, T0, [0, SH / 2, -SD / 2 + T0 / 2]);
  // cash bundles on the floor of the safe
  const cash = group(body, {p: [0, T0, -0.05]}), bills = [];
  for (let k = 0; k < 3; k++) for (const x of [-0.19, 0.19]) for (const z of [-0.12, 0.12]) { const b = mesh(box(0.34, 0.08, 0.2, 0.015), CASH, {parent: cash, p: [x, 0.04 + k * 0.085, z], line: 2}); mesh(box(0.08, 0.085, 0.205, 0.01), 0xf4f1ea, {parent: b, line: 0}); bills.push(b); }
  // 1 anchor bolts: heads inside on the floor, shafts down through the floor
  const anchors = group(body);
  for (const x of [-0.33, 0.33]) for (const z of [-0.26, 0.26]) { mesh(cyl(0.055, 0.055, 0.05, 6), STEEL, {parent: anchors, p: [x, T0 + 0.025, z], line: 2}); mesh(cyl(0.026, 0.026, 0.6, 10), STEEL, {parent: anchors, p: [x, -0.28, z], line: 2}); }
  // 7 fire lining: white layer inside every wall
  const lining = group(body), L = 0.07, lin = (w, h, d, p) => mesh(box(w, h, d, 0.01), LINE, {parent: lining, p, line: 2});
  lin(SW - 2 * T0, L, SD - T0, [0, T0 + L / 2, 0.02]); lin(SW - 2 * T0, L, SD - T0, [0, SH - T0 - L / 2, 0.02]); lin(L, SH - 2 * T0, SD - T0, [-SW / 2 + T0 + L / 2, SH / 2, 0.02]); lin(L, SH - 2 * T0, SD - T0, [SW / 2 - T0 - L / 2, SH / 2, 0.02]); lin(SW - 2 * T0, SH - 2 * T0, L, [0, SH / 2, -SD / 2 + T0 + L / 2]);
  // door on a hinge at the front-left edge
  const hinge = group(body, {p: [-SW / 2, 0, SD / 2]}), door = group(hinge, {p: [SW / 2, 0, 0]});
  const thin = mesh(box(SW - 0.02, SH - 0.02, 0.04, 0.015), DOORC, {parent: door, p: [0, SH / 2, 0.02], line: 3});
  const thick = mesh(box(SW - 0.02, SH - 0.02, 0.16, 0.03), DOORC, {parent: door, p: [0, SH / 2, 0.08], line: 4});
  const thickLine = mesh(box(SW - 0.16, SH - 0.16, 0.05, 0.02), LINE, {parent: door, p: [0, SH / 2, -0.025], line: 2});
  const keyhole = group(door, {p: [0.3, 0.7, 0.045]}); mesh(cyl(0.05, 0.05, 0.02, 20), GLD(), {parent: keyhole, r: [PI / 2, 0, 0], line: 2}); mesh(box(0.02, 0.06, 0.03, 0.005), DARK, {parent: keyhole, p: [0, -0.01, 0.01], line: 0});
  const handle = group(door, {p: [0.3, 0.55, 0.17]}); mesh(cyl(0.05, 0.05, 0.06, 16), STEEL, {parent: handle, r: [PI / 2, 0, 0], line: 2});
  for (const a of [0, 2.09, 4.19]) { const s = group(handle, {r: [0, 0, a]}); mesh(cyl(0.02, 0.02, 0.2, 8), STEEL, {parent: s, p: [0, 0.1, 0.03], line: 2}); mesh(ball(0.035, 10, 8), 0xe2574c, {parent: s, p: [0, 0.2, 0.03], line: 2}); }
  // 3 the dial: numbers turn, the index mark stays
  const dial = group(door, {p: [-0.08, 0.78, 0.17]}), dialRot = group(dial);
  mesh(cyl(0.15, 0.16, 0.05, 40), 0x2b2940, {parent: dialRot, r: [PI / 2, 0, 0], p: [0, 0, 0.025], line: 3});
  const face = paint(256, 256, (c) => { c.fillStyle = '#f4f1ea'; c.beginPath(); c.arc(128, 128, 126, 0, 7); c.fill(); c.fillStyle = '#2b2940'; c.font = '800 34px Baloo'; c.textAlign = 'center'; c.textBaseline = 'middle'; for (let i = 0; i < 100; i += 2) { const a = (i / 100) * 2 * PI - PI / 2, r1 = i % 10 ? 108 : 98; c.save(); c.translate(128 + Math.cos(a) * 118, 128 + Math.sin(a) * 118); c.rotate(a + PI / 2); c.fillRect(-2, 0, 4, 118 - r1 + 4); c.restore(); if (i % 20 === 0) c.fillText(String(i), 128 + Math.cos(a) * 78, 128 + Math.sin(a) * 78); } c.fillStyle = '#56608a'; c.beginPath(); c.arc(128, 128, 40, 0, 7); c.fill(); });
  mesh(new THREE.CircleGeometry(0.14, 48), 0xffffff, {parent: dialRot, p: [0, 0, 0.052], mat: new THREE.MeshBasicMaterial({map: face}), line: 0});
  mesh(cyl(0.05, 0.06, 0.06, 20), 0x56608a, {parent: dialRot, r: [PI / 2, 0, 0], p: [0, 0, 0.08], line: 2});
  mesh(new THREE.ConeGeometry(0.025, 0.05, 3), 0xe2574c, {parent: dial, p: [0, 0.19, 0.02], r: [0, 0, PI], line: 2});
  // 2 locking bolts on the right edge, slide into the frame
  const bolts = [0.3, 0.62, 0.94].map((y) => mesh(cyl(0.04, 0.04, 0.26, 14), STEEL, {parent: door, p: [SW / 2 - 0.1, y, 0.04], r: [0, 0, PI / 2], line: 2}));
  // 5 hardplate behind the dial, 6 glass plate + relocker pins, lock box on the back of the door
  const lockbox = mesh(box(0.3, 0.3, 0.08, 0.02), 0x3a3550, {parent: door, p: [-0.08, 0.78, -0.06], line: 3});
  const hard = group(door, {p: [-0.08, 0.78, -0.012]}); mesh(box(0.44, 0.44, 0.025, 0.01), 0x8b93a7, {parent: hard, line: 2});
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) mesh(ball(0.028, 10, 8), STEEL, {parent: hard, p: [-0.16 + i * 0.08, -0.16 + j * 0.08, -0.012], line: 0});
  const glass = mesh(box(0.34, 0.34, 0.012, 0.004), GLASS, {parent: door, p: [-0.08, 0.78, -0.106], opacity: 0.6, glow: 0.3});
  const shards = []; for (let i = 0; i < 9; i++) { const s = mesh(new THREE.TetrahedronGeometry(0.06), GLASS, {parent: door, p: [-0.08 + ((i % 3) - 1) * 0.1, 0.78 + (Math.floor(i / 3) - 1) * 0.1, -0.11], opacity: 0.75, glow: 0.3}); s.userData.p0 = s.position.clone(); shards.push(s); }
  const pins = [[-0.08, 1.0, 0, 1], [-0.08, 0.56, 0, -1], [-0.36, 0.78, 1, 0]].map(([x, y, h, v]) => { const p = mesh(cyl(0.025, 0.025, 0.2, 10), 0xe2574c, {parent: door, p: [x, y, -0.08], r: [0, 0, h ? PI / 2 : 0], line: 2}); p.userData = {p0: p.position.clone(), d: new THREE.Vector3(h ? -1 : 0, v, 0)}; return p; });
  const wire = mesh(cyl(0.006, 0.006, 0.22, 6), 0xe2574c, {parent: door, p: [-0.08, 0.89, -0.11], line: 0, shadow: false});

  const st = {n: 0};
  const A = {root, body, shell, door, hinge, dial, dialRot, cash, bills, anchors, lining, thick, thin, bolts, lockbox, hard, glass, shards, pins, handle, keyhole,
    parts(n) {
      st.n = n; root.scale.setScalar(n < 1 ? 0.62 : 1); anchors.visible = n >= 1;
      thin.visible = n < 2; thick.visible = n >= 2; thickLine.visible = n >= 7; bolts.forEach((b) => (b.visible = n >= 2)); handle.visible = n >= 2;
      keyhole.visible = n < 3; dial.visible = n >= 3; lockbox.visible = n >= 3; hard.visible = n >= 5; glass.visible = n >= 6; pins.forEach((p) => (p.visible = n >= 6)); wire.visible = n >= 6; shards.forEach((s) => (s.visible = false));
      lining.visible = n >= 7; A.open(0); A.bolt(n >= 2 ? 1 : 0); A.relock(0); A.spin(0); A.glow(0);
    },
    /** door open angle, 0 shut, ~1.9 wide open */
    open(a) { hinge.rotation.y = -a; },
    /** locking bolts 0 = pulled in, 1 = thrown into the frame */
    bolt(k) { bolts.forEach((b) => (b.position.x = SW / 2 - 0.13 + 0.12 * k)); },
    spin(a) { dialRot.rotation.z = a; },
    /** relocker fired: glass breaks into shards, pins shoot out */
    relock(k) { glass.visible = st.n >= 6 && k <= 0; shards.forEach((s, i) => { s.visible = k > 0 && k < 1.6; s.position.copy(s.userData.p0); s.position.y -= 0.6 * k * k * (0.6 + rnd(i) * 0.6); s.position.x += 0.15 * k * (rnd(i + 9) - 0.5); s.rotation.set(k * 4 * rnd(i), k * 3, 0); }); pins.forEach((p) => p.position.copy(p.userData.p0).addScaledVector(p.userData.d, 0.12 * Math.min(1, k * 3))); },
    glow(k) { const c = new THREE.Color(GREY).lerp(new THREE.Color(0xff5a2a), k); shell.children.forEach((m) => { m.material = toon(c.getHex()); }); thick.material = toon(new THREE.Color(DOORC).lerp(new THREE.Color(0xff5a2a), k).getHex()); },
  };
  A.parts(0); return A;
};
function GLD() { return 0xffd23f; }

/** Wheel pack seen big for the false-gates cutaway: 3 wheels, each with one true gate and fake ones. */
export const wheelPack = (parent) => {
  const g = group(parent), wheels = [];
  for (let i = 0; i < 3; i++) {
    const w = group(g, {p: [0, 0, -i * 0.32]}), rot = group(w);
    mesh(cyl(1, 1, 0.16, 64), [0xffd23f, 0xff9b3d, 0x57b8e8][i], {parent: rot, r: [PI / 2, 0, 0], line: 4});
    mesh(cyl(0.18, 0.18, 0.2, 24), 0x56608a, {parent: rot, r: [PI / 2, 0, 0], line: 3});
    const gate = mesh(box(0.22, 0.26, 0.2, 0.02), 0x1b1830, {parent: rot, p: [0, 0.92, 0], line: 0});
    const fakes = [0.9, 2.2, 3.6, 5.0].map((a) => { const f = mesh(box(0.2, 0.12, 0.2, 0.02), 0x1b1830, {parent: rot, p: [Math.sin(a) * 0.97, Math.cos(a) * 0.97, 0], r: [0, 0, -a], line: 0}); return f; });
    wheels.push({w, rot, gate, fakes});
  }
  mesh(cyl(0.08, 0.08, 1.2, 12), STEEL, {parent: g, r: [PI / 2, 0, 0], p: [0, 0, -0.3], line: 2});
  const fence = mesh(box(0.14, 0.5, 1.0, 0.03), 0xe2574c, {parent: g, p: [0, 1.32, -0.32], line: 3});
  return {root: g, wheels, fence, fakes: (on) => wheels.forEach((w) => w.fakes.forEach((f) => (f.visible = on)))};
};

/** Big hardplate slab with steel balls for the drill cutaway, plus a drill. */
export const plateBig = (parent) => {
  const g = group(parent); mesh(box(3, 2, 0.3, 0.05), 0x8b93a7, {parent: g, line: 4});
  for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) mesh(ball(0.16, 16, 12), STEEL, {parent: g, p: [-1.26 + i * 0.36 + (j % 2) * 0.18, -0.72 + j * 0.36, 0.12], line: 2});
  return g;
};
export const makeDrill = (parent) => {
  const g = group(parent), bodyD = group(g);
  mesh(box(0.5, 0.22, 0.2, 0.06), 0xff8a1f, {parent: bodyD, p: [-0.3, 0, 0], line: 3}); mesh(box(0.16, 0.34, 0.16, 0.05), 0x2b2940, {parent: bodyD, p: [-0.42, -0.24, 0], line: 3});
  const chuck = group(g, {p: [-0.02, 0, 0]}); mesh(cyl(0.07, 0.06, 0.12, 16), 0x2b2940, {parent: chuck, r: [0, 0, PI / 2], line: 2});
  const bit = mesh(cyl(0.022, 0.012, 0.34, 10), STEEL, {parent: chuck, p: [0.22, 0, 0], r: [0, 0, PI / 2], line: 2});
  const tip = mesh(cyl(0.022, 0.012, 0.12, 10), STEEL, {parent: g, p: [0.3, 0, 0], r: [0, 0, PI / 2], line: 2}); tip.visible = false;
  return {root: g, chuck, bit, tip};
};
export const crowbar = (parent) => { const g = group(parent); mesh(cyl(0.03, 0.03, 0.9, 10), 0xe2574c, {parent: g, p: [0, 0.45, 0], line: 2}); mesh(new THREE.TorusGeometry(0.08, 0.03, 8, 16, PI), 0xe2574c, {parent: g, p: [0.08, 0.9, 0], line: 2}); mesh(box(0.12, 0.03, 0.06, 0.01), 0xe2574c, {parent: g, p: [0.06, 0, 0], r: [0, 0, 0.3], line: 2}); return g; };
export const keyObj = (parent) => { const g = group(parent); mesh(ringGeo(0.06, 0.02, 20), 0xffd23f, {parent: g, line: 2}); mesh(box(0.16, 0.03, 0.02, 0.005), 0xffd23f, {parent: g, p: [0.13, 0, 0], line: 2}); mesh(box(0.03, 0.05, 0.02, 0.005), 0xffd23f, {parent: g, p: [0.18, -0.03, 0], line: 2}); return g; };

/** The one room: floor y = 0, back wall z = -3. Front door + mat on the left, kitchen with stove on the right, safe in the middle. */
export const room = (scene) => {
  const g = group(scene);
  const fl = paint(512, 512, (c) => { c.fillStyle = '#c78a5a'; c.fillRect(0, 0, 512, 512); c.strokeStyle = '#93603a'; c.lineWidth = 6; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(0, i * 64); c.lineTo(512, i * 64); c.stroke(); } }, [6, 6]);
  mesh(new THREE.PlaneGeometry(16, 12), 0xffffff, {parent: g, r: [-PI / 2, 0, 0], p: [0, 0, 2], mat: new THREE.MeshToonMaterial({map: fl, gradientMap: toon(1).gradientMap}), line: 0});
  const wp = paint(256, 256, (c) => { c.fillStyle = '#a7c7e7'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#98bbe0'; c.fillRect(0, 0, 128, 256); }, [8, 1]);
  mesh(new THREE.PlaneGeometry(16, 8), 0xffffff, {parent: g, p: [0, 4, -3], mat: new THREE.MeshToonMaterial({map: wp, gradientMap: toon(1).gradientMap}), line: 0});
  mesh(box(16, 0.3, 0.1), 0xfaf3e4, {parent: g, p: [0, 0.15, -2.95], line: 2});
  // front door + doormat
  const frontDoor = group(g, {p: [-3.4, 0, -2.95]}); mesh(box(1.5, 3.0, 0.12, 0.03), 0x8a4f36, {parent: frontDoor, p: [0, 1.5, 0], line: 4}); mesh(ball(0.07, 12, 8), 0xffd23f, {parent: frontDoor, p: [0.55, 1.4, 0.1], line: 2});
  const mat = group(g, {p: [-3.4, 0, -1.9]}), matTop = mesh(box(1.4, 0.04, 0.85, 0.01), 0x6b8f3a, {parent: mat, p: [0, 0.02, 0], line: 3});
  mesh(box(1.1, 0.045, 0.06, 0.005), 0xd8e8a0, {parent: mat, p: [0, 0.025, 0], line: 0});
  // window (shows day or night)
  const win = mesh(box(1.6, 1.3, 0.06, 0.02), 0xbfe9ff, {parent: g, p: [-1.4, 3.0, -2.95], line: 3, glow: 0.3}); win.material = win.material.clone();
  // kitchen on the right
  const k = group(g, {p: [3.4, 0, -2.4]});
  mesh(box(2.8, 1.2, 1.1, 0.04), 0xf2e2b8, {parent: k, p: [0, 0.6, 0], line: 4}); mesh(box(2.9, 0.1, 1.2, 0.03), 0x3a3550, {parent: k, p: [0, 1.25, 0], line: 3});
  mesh(box(1.0, 0.7, 0.05, 0.02), 0x2b2940, {parent: k, p: [0.6, 0.55, 0.56], line: 2}); for (const x of [0.3, 0.9]) mesh(cyl(0.2, 0.2, 0.03, 24), 0x2b2940, {parent: k, p: [x, 1.31, 0], line: 2});
  const pan = group(k, {p: [0.6, 1.33, 0]}); mesh(cyl(0.42, 0.36, 0.12, 24), 0x56608a, {parent: pan, p: [0, 0.06, 0], line: 3});
  const turkey = group(pan, {p: [0, 0.3, 0]}); mesh(ball(0.32, 20, 14), 0xc9853a, {parent: turkey, s: [1.2, 0.8, 1], line: 3}); for (const s of [1, -1]) mesh(cyl(0.05, 0.08, 0.3, 10), 0xc9853a, {parent: turkey, p: [0.3, 0.1, s * 0.14], r: [0, 0, -1.1], line: 2});
  mesh(box(0.6, 1.4, 0.5, 0.04), 0xf4f1ea, {parent: k, p: [-0.9, 2.6, -0.3], line: 3});
  // flames: cones that flicker, grow from the stove towards the safe
  const flames = []; for (let i = 0; i < 26; i++) { const f = mesh(new THREE.ConeGeometry(0.22 + rnd(i) * 0.2, 0.9 + rnd(i + 4) * 0.8, 10), i % 3 ? 0xff8a1f : 0xffd23f, {parent: g, p: [3.9 - i * 0.22, 0, -2.2 + ((i * 7) % 5) * 0.22], glow: 0.9, line: 0, shadow: false}); f.userData.i = i; flames.push(f); }
  const steam = []; for (let i = 0; i < 14; i++) steam.push(mesh(ball(0.14, 12, 10), 0xffffff, {parent: g, glow: 0.4, line: 0, shadow: false, opacity: 0.8}));
  const fire = (t, reach) => flames.forEach((f, i) => { const on = i / flames.length < reach; f.visible = on; if (on) { const k2 = 0.75 + 0.35 * Math.sin(t * 13 + i * 2.1); f.scale.set(1, k2, 1); f.position.y = (0.9 + rnd(i + 4) * 0.8) * k2 / 2 + (i < 6 ? 1.3 : 0); } });
  return {root: g, frontDoor, mat, matTop, win, pan, turkey, flames, fire, steam};
};
