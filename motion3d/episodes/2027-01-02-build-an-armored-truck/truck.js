// The money van and the armored truck it turns into. Front = +x, curb side = +z, wheels on y 0.
import {THREE, mesh, group, box, cyl, ball, ringGeo, lathe, paint, toon, clamp, lerp} from '../../lib/core.js';
import {wheel, DARK, STEEL} from '../../lib/truckbase.js';
export const BLUE = 0x3f6fb5, NAVY = 0x2d4f8a, GOLD = 0xffc53a, PLATE = 0x9aa3b5, GLASS = 0x8fe0d0, WHITE = 0xf4f1ea, WOOD = 0xc98a4b, GREEN = 0x57b86a;
const PI = Math.PI;
const txt = (text, w, h, o = {}) => paint(w, h, (c) => { c.fillStyle = o.bg || '#f4f1ea'; c.fillRect(0, 0, w, h); c.fillStyle = o.fg || '#2d4f8a'; c.font = `800 ${o.size || h * 0.74}px Baloo`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, w / 2, h * 0.56, w * 0.94); });
export const sign = (parent, text, w, h, o = {}) => mesh(new THREE.PlaneGeometry(w, h), 0xffffff, {parent, p: o.p, r: o.r, line: 0, shadow: false, mat: new THREE.MeshToonMaterial({map: txt(text, 512, Math.round((512 * h) / w), o), gradientMap: toon(1).gradientMap, side: THREE.DoubleSide})});
const rivets = (parent, w, h, z, n = 4) => { for (let i = 0; i < n; i++) for (const y of [-1, 1]) mesh(ball(0.05, 8, 6), 0x6b7288, {parent, p: [-w / 2 + 0.16 + (i * (w - 0.32)) / (n - 1), y * (h / 2 - 0.14), z], line: 0, shadow: false}); };

/** Money sack with a dollar sign, sits on y 0, about 0.9 tall. */
export const bag = (parent, s = 1, o = {}) => {
  const g = group(parent, o); g.scale.setScalar(s);
  mesh(lathe([[0, 0], [0.3, 0.02], [0.42, 0.2], [0.4, 0.45], [0.22, 0.66], [0.12, 0.7], [0.2, 0.86], [0, 0.84]], 24), 0xe8cf9a, {parent: g});
  mesh(ringGeo(0.13, 0.035, 16), 0x8a5a3a, {parent: g, p: [0, 0.7, 0], r: [PI / 2, 0, 0], line: 0});
  sign(g, '$', 0.34, 0.4, {p: [0, 0.34, 0.425], bg: '#e8cf9a', fg: '#2f8a4a', size: 190}); return g;
};
/** Banded stack of bills lying flat. userData.ink(k) turns it purple. */
export const bills = (parent, n = 3, o = {}) => {
  const g = group(parent, o), ms = [];
  for (let i = 0; i < n; i++) { const m = mesh(box(0.9, 0.16, 0.44, 0.03), GREEN, {parent: g, p: [0, 0.08 + i * 0.17, 0], mat: toon(GREEN).clone()}); ms.push(m.material); mesh(box(0.2, 0.17, 0.45, 0.02), WHITE, {parent: g, p: [0, 0.08 + i * 0.17, 0], line: 0}); }
  const a = new THREE.Color(GREEN), b = new THREE.Color(0x8a3fd0); g.userData.ink = (k) => ms.forEach((m) => m.color.copy(a).lerp(b, clamp(k))); return g;
};

/** Ordinary white delivery van. armor(k) flies steel plates on, glass(on) swaps the blind plates for thick windows. */
export const makeVan = (scene) => {
  const root = group(scene), body = group(root), wheels = [wheel(root, [1.4, 0.42, 0], 0.42, 0.78), wheel(root, [-1.4, 0.42, 0], 0.42, 0.78)];
  mesh(box(4.5, 1.0, 1.72, 0.16), WHITE, {parent: body, p: [0, 1.0, 0]}); mesh(box(3.1, 1.0, 1.68, 0.14), WHITE, {parent: body, p: [-0.68, 1.95, 0]}); mesh(box(1.0, 0.9, 1.6, 0.2), WHITE, {parent: body, p: [1.15, 1.85, 0]});
  mesh(box(0.08, 0.62, 1.36, 0.03), 0xbfe9ff, {parent: body, p: [1.66, 1.92, 0], r: [0, 0, 0.16], glow: 0.25, line: 4});
  for (const s of [1, -1]) { mesh(box(0.62, 0.55, 0.06, 0.03), 0xbfe9ff, {parent: body, p: [1.18, 1.95, 0.81 * s], glow: 0.25, line: 4}); mesh(box(0.1, 0.2, 0.3, 0.04), 0xfff1b0, {parent: body, p: [2.25, 1.0, 0.56 * s], glow: 0.7, line: 3}); mesh(box(0.06, 0.2, 0.26, 0.03), 0xff3b3b, {parent: body, p: [-2.26, 1.05, 0.6 * s], glow: 0.8, line: 0}); }
  mesh(box(0.14, 0.26, 1.8, 0.05), DARK, {parent: body, p: [2.26, 0.62, 0]}); mesh(box(0.14, 0.26, 1.8, 0.05), DARK, {parent: body, p: [-2.26, 0.62, 0]});
  const doors = [1, -1].map((s) => { const d = group(body, {p: [-2.25, 1.5, 0.84 * s]}); mesh(box(0.07, 1.86, 0.82, 0.03), WHITE, {parent: d, p: [0, 0, -0.42 * s], line: 4}); mesh(box(0.05, 0.3, 0.07, 0.02), DARK, {parent: d, p: [-0.05, -0.2, -0.72 * s], line: 0}); return d; });
  const hold = mesh(box(0.05, 1.8, 1.6, 0.02), 0x3b3a52, {parent: body, p: [-2.2, 1.5, 0], line: 0});
  /* armor plates: each has a resting place and a direction it flies in from */
  const plates = [];
  const plate = (w, h, d, p, from, n) => { const g = group(body, {p}); mesh(box(w, h, d, 0.04), PLATE, {parent: g}); if (n) for (const s of [1, -1]) rivets(g, w, h, (d / 2 + 0.01) * s, n); plates.push({g, p, from}); return g; };
  for (const s of [1, -1]) { plate(3.2, 1.86, 0.12, [-0.68, 1.52, 0.92 * s], [0, 0, 5 * s], 5); plate(1.16, 0.86, 0.12, [1.56, 0.98, 0.92 * s], [0, -3, 5 * s], 3); }
  plate(3.2, 0.12, 1.8, [-0.68, 2.52, 0], [0, 5, 0]); plate(0.12, 0.95, 1.8, [2.32, 1.0, 0], [5, 0, 0]); plate(0.12, 1.9, 1.86, [-2.34, 1.5, 0], [-5, 0, 0]);
  const blind = [plate(0.12, 0.8, 1.56, [1.74, 1.93, 0], [5, 2, 0])]; for (const s of [1, -1]) blind.push(plate(1.0, 0.86, 0.12, [1.18, 1.92, 0.92 * s], [0, 3, 5 * s], 3));
  const thick = group(body); mesh(box(0.3, 0.7, 1.46, 0.05), GLASS, {parent: thick, p: [1.78, 1.93, 0], glow: 0.3}); for (const s of [1, -1]) { mesh(box(0.74, 0.62, 0.3, 0.05), GLASS, {parent: thick, p: [1.18, 1.95, 0.9 * s], glow: 0.3}); mesh(box(1.0, 0.14, 0.14, 0.03), PLATE, {parent: thick, p: [1.18, 2.34, 0.92 * s], line: 3}); mesh(box(1.0, 0.14, 0.14, 0.03), PLATE, {parent: thick, p: [1.18, 1.56, 0.92 * s], line: 3}); }
  const api = {root, body, wheels, doors, hold,
    roll: (d) => wheels.forEach((w) => (w.userData.rot.rotation.z = -d / 0.42)),
    open: (a) => doors.forEach((d, i) => (d.rotation.y = (i ? 1 : -1) * a)),
    /** k 0..1: plates fly on one after another. */
    armor: (k) => plates.forEach((q, i) => { const u = clamp(k * (plates.length + 2) - i) , e = 1 - (1 - u) ** 3; q.g.visible = u > 0 && !(api._glass && blind.includes(q.g)); q.g.position.set(q.p[0] + q.from[0] * (1 - e), q.p[1] + q.from[1] * (1 - e), q.p[2] + q.from[2] * (1 - e)); }),
    glass: (on) => { api._glass = on; thick.visible = on; },
    /** k 0..1: body sinks on its wheels and they splay. */
    sag: (k) => { body.position.y = -0.2 * k; wheels.forEach((w) => { w.scale.set(1 + 0.12 * k, 1 - 0.14 * k, 1); w.position.y = 0.42 * (1 - 0.14 * k); }); }};
  api.armor(0); api.glass(false); return api;
};

/** The armored truck. Panels are separate so the roof and the near wall can come off. */
export const makeTruck = (scene, o = {}) => {
  const C = o.col || BLUE, C2 = o.trim || NAVY;
  const root = group(scene), body = group(root), wheels = [wheel(root, [2.35, 0.56, 0], 0.56, 0.9), wheel(root, [-1.85, 0.56, 0], 0.56, 0.9)];
  /* frame, brakes, springs */
  const frame = group(body); for (const s of [1, -1]) mesh(box(6.7, 0.22, 0.18, 0.03), DARK, {parent: frame, p: [0.1, 0.95, 0.45 * s]}); for (const x of [-3, -1.85, 0.3, 2.35]) mesh(box(0.18, 0.18, 0.9, 0.03), DARK, {parent: frame, p: [x, 0.95, 0], line: 3});
  mesh(box(0.3, 0.44, 2.3, 0.08), STEEL, {parent: frame, p: [3.6, 0.8, 0]}); mesh(box(0.3, 0.26, 2.2, 0.06), DARK, {parent: frame, p: [-3.42, 0.8, 0]});
  const discs = [], springs = [];
  for (const x of [2.35, -1.85]) for (const s of [1, -1]) { discs.push(mesh(cyl(0.4, 0.4, 0.08, 28), 0xd9dfeb, {parent: frame, p: [x, 0.56, 0.62 * s], r: [PI / 2, 0, 0], line: 3, mat: toon(0xd9dfeb).clone()})); const sp = group(frame, {p: [x, 0.76, 0.45 * s]}); for (let i = 0; i < 4; i++) mesh(ringGeo(0.15, 0.04, 16), GOLD, {parent: sp, p: [0, i * 0.075 - 0.1, 0], r: [PI / 2, 0, 0], line: 3}); springs.push(sp); }
  const engine = mesh(box(0.9, 0.6, 1.2, 0.1), 0x6b7288, {parent: frame, p: [2.95, 1.35, 0]});
  /* shell */
  const shell = group(body), near = group(shell), roof = group(shell), cargo = group(body), cabin = group(body);
  mesh(box(1.05, 0.9, 2.04, 0.12), C, {parent: shell, p: [3.05, 1.52, 0]}); mesh(box(0.08, 0.5, 1.3, 0.03), DARK, {parent: shell, p: [3.58, 1.5, 0], line: 3}); for (const s of [1, -1]) mesh(box(0.1, 0.24, 0.34, 0.05), 0xfff1b0, {parent: shell, p: [3.58, 1.5, 0.8 * s], glow: 0.7, line: 3});
  const floorW = mesh(box(5.9, 0.14, 2.0, 0.03), WOOD, {parent: body, p: [-0.35, 1.13, 0]}), floorS = mesh(box(5.9, 0.16, 2.0, 0.03), PLATE, {parent: body, p: [-0.35, 1.13, 0]});
  for (let i = 0; i < 7; i++) mesh(box(0.03, 0.15, 2.0, 0.01), 0x9c5f33, {parent: floorW, p: [-2.5 + i * 0.84, 0, 0], line: 0, shadow: false});
  mesh(box(5.9, 2.26, 0.14, 0.04), C, {parent: shell, p: [-0.35, 2.3, -1.0]});
  mesh(box(5.9, 2.26, 0.14, 0.04), C, {parent: near, p: [-0.35, 2.3, 1.0]}); mesh(box(5.92, 0.3, 0.05, 0.02), GOLD, {parent: near, p: [-0.35, 1.72, 1.08], line: 0}); mesh(box(0.74, 0.6, 0.12, 0.04), GLASS, {parent: near, p: [1.85, 2.72, 1.06], glow: 0.3}); mesh(box(0.6, 0.26, 0.12, 0.04), GLASS, {parent: near, p: [-1.2, 2.86, 1.06], glow: 0.3}); mesh(box(0.05, 1.9, 0.05, 0.02), C2, {parent: near, p: [1.25, 2.3, 1.08], line: 0});
  const badge = group(near, {p: [-1.2, 2.3, 1.08]}); mesh(cyl(0.44, 0.44, 0.04, 30), GOLD, {parent: badge, r: [PI / 2, 0, 0], line: 3}); sign(badge, '$', 0.5, 0.56, {p: [0, 0, 0.03], bg: '#ffc53a', fg: '#2d4f8a', size: 250});
  mesh(box(6.0, 0.16, 2.16, 0.05), C2, {parent: roof, p: [-0.35, 3.5, 0]}); mesh(box(0.7, 0.16, 0.7, 0.06), PLATE, {parent: roof, p: [-1.4, 3.64, 0], line: 3}); for (const z of [-0.5, 0, 0.5]) mesh(ball(0.08, 10, 8), 0xffa52a, {parent: roof, p: [2.4, 3.62, z], line: 3, glow: 0.6});
  mesh(box(0.14, 1.0, 2.0, 0.04), C, {parent: shell, p: [2.6, 1.66, 0]}); mesh(box(0.14, 0.2, 2.0, 0.04), C, {parent: shell, p: [2.6, 3.32, 0]}); for (const s of [1, -1]) mesh(box(0.16, 1.2, 0.16, 0.04), C, {parent: shell, p: [2.6, 2.72, 0.93 * s], line: 3});
  mesh(box(0.2, 1.1, 1.74, 0.04), GLASS, {parent: shell, p: [2.6, 2.7, 0], glow: 0.3});
  const doors = [1, -1].map((s) => { const d = group(shell, {p: [-3.3, 2.3, 1.0 * s]}); mesh(box(0.14, 2.2, 0.98, 0.04), C, {parent: d, p: [0, 0, -0.5 * s]}); mesh(box(0.05, 0.34, 0.5, 0.02), GLASS, {parent: d, p: [-0.08, 0.6, -0.5 * s], line: 3, glow: 0.3}); return d; });
  const lock = group(doors[0], {p: [-0.1, -0.2, -0.92]}); mesh(box(0.14, 0.4, 0.3, 0.05), PLATE, {parent: lock, line: 3}); const lamp = mesh(ball(0.07, 12, 8), 0xff3b3b, {parent: lock, p: [-0.08, 0.08, 0], line: 0, mat: toon(0xff3b3b, {glow: 0.9}).clone()}); const bolt = mesh(box(0.1, 0.1, 0.34, 0.03), GOLD, {parent: lock, p: [0.02, -0.08, 0], line: 3});
  /* inside */
  const bulk = group(body, {p: [1.05, 2.3, 0]}); mesh(box(0.16, 2.2, 1.86, 0.04), PLATE, {parent: bulk}); rivets(group(bulk, {r: [0, PI / 2, 0]}), 1.86, 2.2, 0.09, 4); rivets(group(bulk, {r: [0, -PI / 2, 0]}), 1.86, 2.2, 0.09, 4);
  mesh(box(0.6, 0.14, 0.62, 0.05), 0x3b3a52, {parent: cabin, p: [1.75, 1.62, 0]}); mesh(box(0.16, 0.9, 0.62, 0.06), 0x3b3a52, {parent: cabin, p: [1.42, 2.0, 0]}); mesh(box(0.3, 0.5, 1.8, 0.08), 0x4a4668, {parent: cabin, p: [2.38, 1.9, 0]}); mesh(ringGeo(0.24, 0.05, 20), DARK, {parent: cabin, p: [2.12, 2.25, 0], r: [0, PI / 2, 0.5], line: 3});
  const button = mesh(cyl(0.11, 0.11, 0.1, 18), 0x35c26b, {parent: cabin, p: [2.3, 2.2, 0.55], line: 3, mat: toon(0x35c26b, {glow: 0.6}).clone()});
  for (const y of [1.9, 2.75]) mesh(box(3.6, 0.08, 0.55, 0.02), PLATE, {parent: cargo, p: [-1.2, y, -0.62], line: 3});
  const bags = []; [[-2.6, 1.2, 0.2, 1], [-1.9, 1.2, -0.2, 1.1], [-0.6, 1.2, 0.3, 1], [-2.7, 1.94, -0.6, 0.72], [-1.9, 1.94, -0.6, 0.72], [-1.1, 1.94, -0.6, 0.72], [-0.2, 1.94, -0.6, 0.72], [-2.3, 2.79, -0.6, 0.66], [-0.7, 2.79, -0.6, 0.66]].forEach(([x, y, z, s]) => bags.push(bag(cargo, s, {p: [x, y, z]})));
  const api = {root, body, wheels, frame, shell, near, roof, cargo, cabin, bulk, doors, lock, lamp, bolt, button, discs, springs, engine, floorW, floorS, bags,
    roll: (d) => wheels.forEach((w) => (w.userData.rot.rotation.z = -d / 0.56)),
    /** cutaway: 0 closed, 1 roof and near wall off */
    cut: (on) => { near.visible = roof.visible = !on; },
    bare: (on) => { shell.visible = cargo.visible = cabin.visible = !on; floorS.visible = floorW.visible = !on; if (on) bulk.visible = false; },
    open: (a) => doors.forEach((d, i) => (d.rotation.y = (i ? 1 : -1) * a)),
    locked: (on) => { lamp.material.color.set(on ? 0xff3b3b : 0x35c26b); lamp.material.emissive.set(on ? 0xff3b3b : 0x35c26b); bolt.position.z = on ? 0.14 : 0; },
    floor: (steel) => { floorS.visible = steel; floorW.visible = !steel; },
    /** k 0..1: tyres squashed flat */
    flat: (k) => { wheels.forEach((w) => { w.scale.set(1 + 0.1 * k, 1 - 0.2 * k, 1); w.position.y = 0.56 * (1 - 0.2 * k); }); body.position.y = -0.11 * k; },
    reset: () => { api.cut(false); api.bare(false); api.open(0); api.locked(true); api.floor(true); api.flat(0); bulk.visible = true; shell.position.set(0, 0, 0); body.rotation.set(0, 0, 0); root.rotation.set(0, 0, 0); root.scale.setScalar(1); discs.forEach((d) => d.material.emissiveIntensity = 0); cargo.visible = true; lock.visible = true; }};
  api.reset(); void lerp; return api;
};

/** 1927 armored car: boxy, dark, wooden floor. */
export const makeOld = (scene) => {
  const root = group(scene), body = group(root), OLD = 0x4a5a4a, wheels = [1.5, -1.4].map((x) => wheel(root, [x, 0.5, 0], 0.5, 0.82));
  mesh(box(3.6, 1.9, 1.7, 0.06), OLD, {parent: body, p: [-0.5, 1.9, 0]}); mesh(box(1.3, 0.9, 1.5, 0.08), OLD, {parent: body, p: [1.9, 1.35, 0]}); mesh(box(0.1, 0.5, 1.2, 0.03), 0xbfe9ff, {parent: body, p: [1.32, 2.35, 0], glow: 0.2, line: 3});
  mesh(box(3.7, 0.12, 1.8, 0.04), 0x39463a, {parent: body, p: [-0.5, 2.9, 0]}); for (const s of [1, -1]) { rivets(group(body, {p: [-0.5, 1.9, 0]}), 3.6, 1.9, 0.86 * s, 6); mesh(box(0.5, 0.22, 0.05, 0.02), 0x23213a, {parent: body, p: [-0.5, 2.3, 0.87 * s], line: 0}); }
  const floor = group(body, {p: [-0.2, 0.9, 0]}); for (let i = 0; i < 6; i++) mesh(box(0.82, 0.12, 1.7, 0.03), i % 2 ? WOOD : 0xd99a5b, {parent: floor, p: [-2.1 + i * 0.84, 0, 0], line: 3});
  wheels.forEach((w) => body.add(w)); /* wheels ride with the body so the whole car can flip */
  return {root, body, wheels, floor, roll: (d) => wheels.forEach((w) => (w.userData.rot.rotation.z = -d / 0.5))};
};
