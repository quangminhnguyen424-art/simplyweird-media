// The ONE ambulance (truck + box) and the long car it started as. Front = +x, curb side = +z, wheels on y 0.
import {THREE, mesh, group, box, cyl, ball, ringGeo, extrude, poly, paint, toon, clamp, lerp, rnd} from '../../lib/core.js';
import {wheel, DARK, STEEL, WINDOW} from '../../lib/truckbase.js';
import {makeSleeper} from '../../lib/camper.js';
export const RED = 0xe8483f, WHITE = 0xf7f5ef, BLUE = 0x3f8fe0, YELL = 0xffc53a, FL = 1.12, B0 = -3.15, B1 = 0.72, TOP = 3.62, HW = 1.06;
const label = (text, w, h, o = {}) => paint(w, h, (c) => { c.fillStyle = o.bg || '#f7f5ef'; c.fillRect(0, 0, w, h); if (o.mirror) { c.translate(w, 0); c.scale(-1, 1); } c.fillStyle = o.fg || '#e8483f'; c.font = `800 ${o.size || h * 0.72}px Baloo`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, w / 2, h * 0.56, w * 0.94); });
export const sign = (parent, text, w, h, o = {}) => mesh(new THREE.PlaneGeometry(w, h), 0xffffff, {parent, p: o.p, r: o.r, line: 0, shadow: false, mat: new THREE.MeshToonMaterial({map: label(text, 1024, Math.round((1024 * h) / w), o), gradientMap: toon(1).gradientMap})});

/** Wheeled stretcher with a patient. Origin on the floor; head end at +x. */
export const makeCot = (parent, o = {}) => {
  const g = group(parent), frame = group(g);
  mesh(box(2.3, 0.08, 0.72, 0.03), YELL, {parent: frame, p: [0, 0.6, 0], line: 4}); mesh(box(2.2, 0.16, 0.7, 0.07), 0x3b4a78, {parent: frame, p: [0, 0.72, 0], line: 4});
  for (const z of [-0.3, 0.3]) { mesh(cyl(0.035, 0.035, 1.35, 10), STEEL, {parent: frame, p: [0, 0.35, z], r: [0, 0, 1.2], line: 3}); mesh(cyl(0.035, 0.035, 1.35, 10), STEEL, {parent: frame, p: [0, 0.35, z], r: [0, 0, -1.2], line: 3}); for (const x of [-0.65, 0.65]) mesh(cyl(0.1, 0.1, 0.08, 16), DARK, {parent: frame, p: [x, 0.1, z], r: [Math.PI / 2, 0, 0], line: 3}); }
  const pat = group(g, {p: [0, 0.76, 0]}), sl = makeSleeper(pat); sl.root.scale.setScalar(0.72); sl.root.rotation.y = Math.PI; sl.face(-0.62);
  const cast = group(sl.root); mesh(cyl(0.2, 0.24, 1.0, 20), 0xffffff, {parent: cast, p: [1.5, 0.62, 0], r: [0, 0, -1.25]}); mesh(ball(0.1, 12, 8), 0xf2b98a, {parent: cast, p: [2.0, 0.86, 0], line: 3}); cast.visible = false;
  const straps = [-0.62, -0.1, 0.42].map((x) => mesh(ringGeo(0.42, 0.05, 30), 0xff8a3d, {parent: g, p: [x, 1.05, 0], r: [0, Math.PI / 2, 0], line: 3})); straps.forEach((s) => (s.visible = false));
  return {g, frame, pat, sl, cast, straps, head: sl.head};
};
/** Defibrillator: grey box, screen on +z. draw(t) repaints the trace, shock(k) */
export const makeDefib = (parent) => {
  const g = group(parent); mesh(box(0.8, 0.6, 0.4, 0.08), 0x3b4a78, {parent: g}); mesh(ringGeo(0.24, 0.045, 20, Math.PI), DARK, {parent: g, p: [0, 0.3, 0], line: 3});
  const scr = mesh(box(0.5, 0.36, 0.05, 0.03), 0x123a35, {parent: g, p: [-0.1, 0.04, 0.2], line: 3}); for (const [y, c] of [[0.14, 0x35c26b], [-0.02, YELL], [-0.18, RED]]) mesh(cyl(0.055, 0.055, 0.05, 16), c, {parent: g, p: [0.28, y, 0.21], r: [Math.PI / 2, 0, 0], line: 2, glow: 0.5});
  const dots = [...Array(64)].map((_, i) => mesh(ball(0.011, 6, 5), 0x7dffb0, {parent: g, p: [-0.33 + i * 0.0073, 0.04, 0.235], line: 0, glow: 1, shadow: false}));
  g.userData.trace = (t, chaos = 0) => dots.forEach((d, i) => { const u = (i / 64 * 1.6 - t * 1.3) % 1, v = ((u % 1) + 1) % 1, tri = (c, w) => Math.max(0, 1 - Math.abs(v - c) / w); d.position.y = 0.04 + (chaos ? 0.07 * Math.sin(i * 0.77 + t * 17) * Math.sin(i * 0.28 - t * 11) : 0.12 * tri(0.45, 0.06) - 0.07 * tri(0.55, 0.05) + 0.025 * tri(0.75, 0.09)); });
  void scr; g.userData.trace(0); return g;
};
/** Attendant seat, faces +x at rest. userData.belt */
export const makeSeat = (parent) => {
  const g = group(parent), rail = mesh(box(2.0, 0.07, 0.42, 0.03), STEEL, {parent, line: 3}), top = group(g); mesh(cyl(0.12, 0.16, 0.42, 18), DARK, {parent: g, p: [0, 0.22, 0], line: 4});
  mesh(box(0.72, 0.18, 0.72, 0.08), BLUE, {parent: top, p: [0.05, 0.5, 0]}); mesh(box(0.2, 1.25, 0.7, 0.09), BLUE, {parent: top, p: [-0.34, 1.1, 0]}); mesh(box(0.2, 0.3, 0.44, 0.09), BLUE, {parent: top, p: [-0.34, 1.86, 0]});
  return {g, rail, top};
};

export const makeAmbulance = (scene) => {
  const root = group(scene), body = group(root), wheels = [wheel(root, [2.5, 0.5, 0], 0.5, 0.94), wheel(root, [-1.7, 0.5, 0], 0.5, 0.94)];
  const chassis = group(body); for (const s of [1, -1]) mesh(box(6.3, 0.2, 0.16, 0.03), DARK, {parent: chassis, p: [0, 0.88, 0.45 * s]});
  /* cab: two copies so the old truck can be swapped for a new one */
  const cabs = [[WHITE, RED], [0x9a8f7d, 0x7d5a4a]].map(([col, trim], ci) => {
    const c = group(body, {p: [0, 0, 0]});
    mesh(box(1.45, 0.95, 1.95, 0.14), col, {parent: c, p: [1.45, 1.35, 0]}); mesh(extrude(poly([[0, 0], [1.28, 0], [0.95, 0.88], [0.12, 0.98], [0, 0.98]]), 1.72, 0.05), col, {parent: c, p: [0.78, 1.72, -0.86]});
    mesh(box(1.35, 0.72, 1.9, 0.16), col, {parent: c, p: [2.75, 1.24, 0]}); mesh(box(4.2 - 1.55, 0.18, 1.99, 0.03), trim, {parent: c, p: [2.05, 1.12, 0], line: 0});
    const ws = mesh(box(0.07, 0.86, 1.5, 0.03), WINDOW, {parent: c, p: [1.97, 2.15, 0], r: [0, 0, 0.36], glow: 0.25, line: 3}); void ws;
    for (const s of [1, -1]) { mesh(box(0.78, 0.55, 0.06, 0.05), WINDOW, {parent: c, p: [1.3, 2.18, 0.92 * s], glow: 0.25, line: 3}); mesh(box(0.1, 0.24, 0.34, 0.06), ci ? 0x777777 : 0xfff1b0, {parent: c, p: [3.42, 1.3, 0.7 * s], glow: ci ? 0 : 0.7, line: 3}); mesh(box(0.08, 0.34, 0.24, 0.05), DARK, {parent: c, p: [1.98, 1.85, 1.12 * s], line: 3}); }
    mesh(box(0.08, 0.34, 0.85, 0.04), DARK, {parent: c, p: [3.42, 1.28, 0], line: 3}); mesh(box(0.24, 0.26, 2.0, 0.08), ci ? 0x8a8f9c : 0xd9dfeb, {parent: c, p: [3.5, 0.82, 0]});
    if (ci) for (let i = 0; i < 7; i++) mesh(ball(0.1 + rnd(i) * 0.1, 10, 8), 0xb4562f, {parent: c, p: [1 + rnd(i + 2) * 2.3, 1.05 + rnd(i + 5) * 0.4, 0.97], s: [1, 1, 0.2], line: 0});
    return c;
  });
  const nameF = sign(cabs[0], 'AMBULANCE', 1.62, 0.36, {mirror: true, p: [3.3, 1.62, 0], r: [0, Math.PI / 2, 0]}); nameF.rotation.set(-Math.PI / 2, 0, Math.PI / 2); nameF.position.set(2.86, 1.625, 0);
  const plate = group(cabs[0], {p: [3.22, 1.72, 0]}); plate.rotation.z = 0.5; sign(plate, 'AMBULANCE', 1.7, 0.44, {mirror: true, p: [0.045, 0, 0], r: [0, Math.PI / 2, 0]}); mesh(box(0.06, 0.5, 1.78, 0.03), WHITE, {parent: plate, line: 3}); nameF.visible = false;
  /* module */
  const mod = group(body), len = B1 - B0, mid = (B0 + B1) / 2, hy = (FL + TOP) / 2, h = TOP - FL;
  mesh(box(len, 0.14, 2.12, 0.04), 0xc9c4b6, {parent: mod, p: [mid, FL - 0.05, 0]}); mesh(box(len, h, 0.1, 0.04), 0xe6e1d4, {parent: mod, p: [mid, hy, -HW]}); mesh(box(0.1, h, 2.1, 0.04), 0xdcd6c7, {parent: mod, p: [B1, hy, 0]}); const roof = mesh(box(len + 0.1, 0.14, 2.24, 0.06), WHITE, {parent: mod, p: [mid, TOP, 0]});
  const near = group(mod); mesh(box(len, h, 0.1, 0.05), WHITE, {parent: near, p: [mid, hy, HW]}); mesh(box(len, 0.36, 0.04, 0.02), RED, {parent: near, p: [mid, FL + 0.72, HW + 0.06], line: 0}); sign(near, 'AMBULANCE', 2.5, 0.52, {p: [mid - 0.35, FL + 1.75, HW + 0.065], fg: '#2f6fd0'});
  mesh(box(0.72, 1.9, 0.05, 0.06), 0xeeeadf, {parent: near, p: [B1 - 0.62, FL + 1.12, HW + 0.05], line: 3}); mesh(box(0.42, 0.5, 0.05, 0.05), WINDOW, {parent: near, p: [B1 - 0.62, FL + 1.65, HW + 0.08], line: 3, glow: 0.2}); mesh(box(0.72, 0.36, 0.03, 0.02), RED, {parent: near, p: [B1 - 0.62, FL + 0.72, HW + 0.085], line: 0});
  const doors = [1, -1].map((s) => { const d = group(mod, {p: [B0, 0, s * HW]}); mesh(box(0.1, h, HW - 0.02, 0.04), WHITE, {parent: d, p: [0, hy, -s * HW / 2]}); mesh(box(0.05, 0.62, 0.62, 0.05), WINDOW, {parent: d, p: [-0.05, FL + 1.75, -s * HW / 2], line: 3, glow: 0.2}); mesh(box(0.04, 0.36, HW - 0.04, 0.02), RED, {parent: d, p: [-0.05, FL + 0.72, -s * HW / 2], line: 0}); mesh(box(0.08, 0.3, 0.06, 0.02), DARK, {parent: d, p: [-0.08, FL + 1.1, -s * (HW - 0.12)], line: 0}); return d; });
  const lights = group(mod), lamps = []; for (const x of [B0 + 0.35, B1 - 0.35]) lamps.push([mesh(box(0.42, 0.2, 0.1, 0.05), RED, {parent: lights, p: [x, TOP - 0.28, HW + 0.07], line: 3, glow: 0.8}), x > 0 ? 1 : 0]); for (const z of [-0.6, 0, 0.6]) lamps.push([mesh(box(0.12, 0.24, 0.44, 0.05), z ? RED : 0xffffff, {parent: lights, p: [B1 + 0.09, TOP - 0.3, z], line: 3, glow: 0.8}), z > 0 ? 1 : 0]); for (const z of [-0.8, 0.8]) lamps.push([mesh(box(0.1, 0.24, 0.3, 0.05), RED, {parent: lights, p: [B0 - 0.09, TOP - 0.28, z], line: 3, glow: 0.8}), z > 0 ? 1 : 0]);
  /* gear on the far wall */
  const gear = group(mod), shelf = mesh(box(1.35, 0.08, 0.5, 0.03), STEEL, {parent: gear, p: [-1.35, FL + 1.32, -HW + 0.32], line: 3});
  const oxy = group(gear, {p: [-2.72, FL, -0.7]}); mesh(cyl(0.2, 0.2, 1.25, 24), 0x35c26b, {parent: oxy, p: [0, 0.68, 0]}); mesh(ball(0.2, 20, 12), 0x35c26b, {parent: oxy, p: [0, 1.3, 0]}); mesh(cyl(0.06, 0.06, 0.24, 12), STEEL, {parent: oxy, p: [0, 1.56, 0], line: 3}); mesh(box(0.2, 0.08, 0.08, 0.03), DARK, {parent: oxy, p: [0, 1.68, 0], line: 3});
  const cab = group(gear, {p: [0.02, FL + 1.72, -HW + 0.3]}); mesh(box(1.05, 0.95, 0.42, 0.06), 0xffffff, {parent: cab}); mesh(box(0.04, 0.85, 0.02, 0.01), DARK, {parent: cab, p: [0, 0, 0.22], line: 0}); [RED, YELL, BLUE, 0x35c26b, 0xe86fa8, YELL].forEach((c, i) => { mesh(cyl(0.09, 0.09, 0.22, 14), c, {parent: cab, p: [-0.36 + (i % 3) * 0.36 + (i % 3 === 1 ? 0.08 : 0), i < 3 ? 0.18 : -0.24, 0.27], line: 3}); mesh(cyl(0.095, 0.095, 0.06, 14), 0xffffff, {parent: cab, p: [-0.36 + (i % 3) * 0.36 + (i % 3 === 1 ? 0.08 : 0), (i < 3 ? 0.18 : -0.24) + 0.13, 0.27], line: 3}); });
  const defib = makeDefib(gear); defib.position.set(-1.35, FL + 1.68, -HW + 0.36);
  /* cot + mount */
  const mount = group(mod, {p: [-1.2, FL, 0]}); mesh(box(1.9, 0.07, 0.2, 0.03), STEEL, {parent: mount, p: [0, 0.05, 0.34], line: 3}); const jaws = [-1, 1].map((s) => mesh(box(0.14, 0.42, 0.26, 0.05), RED, {parent: mount, p: [s * 0.65, 0.2, 0.42], line: 4}));
  const cot = makeCot(mod); cot.g.position.set(-1.2, FL, 0);
  /* suspension at the rear axle */
  const leaf = group(root, {p: [-1.7, 0.62, 0]}); for (const z of [0.72]) for (let i = 0; i < 3; i++) mesh(box(2.1 - i * 0.42, 0.07, 0.18, 0.03), 0x8a8f9c, {parent: leaf, p: [0, 0.16 - i * 0.08, z], line: 3});
  const airs = [-2.45, -0.95].map((x) => { const g = group(root, {p: [x, 0.5, 0.78]}); for (let i = 0; i < 3; i++) mesh(cyl(0.24, 0.24, 0.12, 24), 0x3b4a78, {parent: g, p: [0, i * 0.12, 0], line: 4}); mesh(cyl(0.16, 0.16, 0.06, 20), STEEL, {parent: g, p: [0, 0.36, 0], line: 3}); return g; });
  /* low siren and invisible light */
  const rumb = group(body, {p: [3.35, 0.45, 0]}); for (const z of [-0.45, 0.45]) { mesh(cyl(0.21, 0.15, 0.2, 28), 0x4a4868, {parent: rumb, p: [0.2, 0, z], r: [0, 0, -Math.PI / 2]}); mesh(cyl(0.15, 0.08, 0.06, 24), YELL, {parent: rumb, p: [0.31, 0, z], r: [0, 0, -Math.PI / 2], line: 3}); } mesh(box(0.3, 0.5, 1.6, 0.06), DARK, {parent: rumb})
  const emit = group(mod, {p: [B1 - 0.1, TOP + 0.2, 0]}); mesh(box(0.34, 0.28, 0.5, 0.08), DARK, {parent: emit}); const eye = mesh(box(0.06, 0.18, 0.38, 0.04), 0xb48cff, {parent: emit, p: [0.18, 0, 0], line: 3, glow: 0.9});
  const seat = makeSeat(mod); seat.rail.position.set(-0.5, FL + 0.03, -0.42);
  const api = {root, body, wheels, cabs, chassis, mod, near, roof, doors, lights, gear, shelf, oxy, cabinet: cab, defib, mount, jaws, cot, leaf, airs, rumb, emit, eye, seat, plate,
    roll: (d) => wheels.forEach((w) => (w.userData.rot.rotation.z = -d / 0.5)),
    blink: (t) => lamps.forEach(([m, k]) => { const on = Math.floor(t * 7) % 2 === k; m.material.emissiveIntensity = on ? 1.4 : 0.05; m.scale.setScalar(on ? 1.12 : 1); }),
    doorsOpen: (k) => doors.forEach((d, i) => (d.rotation.y = (i ? 1 : -1) * -1.9 * k)),
    /** 0 bare truck, 1 +box, 2 +gear, 3 +mount, 4 +air bags, 5 +name, 6 +low siren, 7 +light, 8 +seat */
    parts(n, open = false) {
      root.visible = true; body.position.set(0, 0, 0); body.rotation.set(0, 0, 0); body.scale.setScalar(1); cabs[0].visible = true; cabs[1].visible = false; cabs.forEach((c) => c.position.set(0, 0, 0)); chassis.position.set(0, 0, 0); mod.visible = n >= 1; mod.position.set(0, 0, 0); mod.rotation.set(0, 0, 0); near.visible = !open; lamps[0][0].visible = lamps[1][0].visible = !open; doors.forEach((d) => (d.visible = !open)); api.doorsOpen(0);
      gear.visible = n >= 2; [oxy, cab, defib, shelf].forEach((x) => x.scale.setScalar(1)); mount.visible = n >= 3; mount.scale.setScalar(1); jaws.forEach((j, i) => { j.rotation.z = 0; j.position.x = (i ? 1 : -1) * 0.65; });
      cot.g.visible = open; cot.g.position.set(-1.2, FL, 0); cot.g.rotation.set(0, 0, 0); cot.pat.position.set(0, 0.76, 0); cot.pat.rotation.set(0, 0, 0); cot.pat.visible = true; cot.cast.visible = false; cot.straps.forEach((s) => { s.visible = n >= 4; s.scale.setScalar(1); });
      leaf.visible = n < 4; leaf.position.set(-1.7, 0.62, 0); airs.forEach((a) => { a.visible = n >= 4; a.scale.setScalar(1); }); plate.visible = n >= 5; plate.scale.setScalar(1); rumb.visible = n >= 6; rumb.scale.setScalar(1); emit.visible = n >= 7; seat.g.visible = seat.rail.visible = n >= 8 && open; seat.g.position.set(0.2, FL, -0.42); seat.top.rotation.y = 0; wheels.forEach((w, i) => { w.position.set(i ? -1.7 : 2.5, 0.5, 0); w.rotation.set(0, 0, 0); });
    }};
  void clamp; void lerp; return api;
};

/** 1960s long car that worked as ambulance and hearse. Tail at -x. */
export const makeLongCar = (scene) => {
  const root = group(scene), body = group(root), wheels = [wheel(root, [2.25, 0.42, 0], 0.42, 0.86), wheel(root, [-2.0, 0.42, 0], 0.42, 0.86)], tint = [];
  const P = (geo, o) => { const m = mesh(geo, WHITE, {parent: body, ...o}); m.material = m.material.clone(); tint.push(m); return m; };
  P(box(6.7, 0.62, 1.86, 0.2), {p: [0, 0.78, 0]}); P(box(4.3, 0.16, 1.7, 0.07), {p: [-0.95, 1.98, 0]}); for (const s of [1, -1]) P(extrude(poly([[0, 0], [1.0, 0], [0.4, 0.36]]), 0.06, 0.03), {p: [-3.3, 1.02, s * 0.86 - 0.03]});
  const near = group(body); mesh(box(4.0, 0.78, 0.06, 0.05), WINDOW, {parent: near, p: [-0.98, 1.5, 0.8], glow: 0.2, line: 4}); for (const x of [-2.1, -0.4, 0.55]) { const m = mesh(box(0.14, 0.8, 0.1, 0.03), WHITE, {parent: near, p: [x, 1.5, 0.82], line: 3}); m.material = m.material.clone(); tint.push(m); }
  mesh(box(4.0, 0.78, 0.06, 0.05), WINDOW, {parent: body, p: [-0.98, 1.5, -0.8], glow: 0.2, line: 4}); mesh(box(0.08, 0.86, 1.5, 0.04), WINDOW, {parent: body, p: [1.18, 1.46, 0], r: [0, 0, 0.42], glow: 0.25, line: 4});
  const hatch = group(body, {p: [-3.05, 1.98, 0]}); mesh(box(0.08, 0.86, 1.5, 0.04), WINDOW, {parent: hatch, p: [-0.02, -0.48, 0], glow: 0.25, line: 4});
  for (const s of [1, -1]) { mesh(ball(0.17, 18, 12), 0xfff1b0, {parent: body, p: [3.3, 0.9, 0.62 * s], glow: 0.7, line: 3}); mesh(cyl(0.08, 0.1, 0.24, 12), 0xff3b3b, {parent: body, p: [-3.36, 1.14, 0.84 * s], r: [0, 0, 1.57], line: 3, glow: 0.6}); mesh(box(0.05, 0.05, 0.04, 0.02), STEEL, {parent: body, p: [0, 1, 0.94 * s], line: 0}); mesh(box(6.2, 0.06, 0.04, 0.02), STEEL, {parent: body, p: [0, 0.8, 0.94 * s], line: 0}); }
  mesh(box(0.16, 0.2, 1.9, 0.08), STEEL, {parent: body, p: [3.42, 0.56, 0]}); mesh(box(0.16, 0.2, 1.9, 0.08), STEEL, {parent: body, p: [-3.42, 0.56, 0]});
  const bc = group(body, {p: [0.6, 2.06, 0]}); mesh(cyl(0.2, 0.24, 0.12, 20), DARK, {parent: bc, line: 3}); const lamp = mesh(ball(0.2, 20, 12), 0xff3b3b, {parent: bc, p: [0, 0.14, 0], line: 3, glow: 0.9});
  const name = sign(near, 'AMBULANCE', 1.55, 0.34, {p: [-1.25, 1.48, 0.86], fg: '#e8483f'});
  return {root, body, near, hatch, bc, lamp, name, wheels, roll: (d) => wheels.forEach((w) => (w.userData.rot.rotation.z = -d / 0.42)), color: (c) => tint.forEach((m) => m.material.color.set(c))};
};
