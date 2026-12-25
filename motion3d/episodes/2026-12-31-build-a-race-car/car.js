// The ONE race car of the video: a plain open-wheel single-seater, no team colours. Nose points to +x, the driver's right is +z.
import {THREE, mesh, group, box, cyl, ball, ringGeo, toon, clamp} from '../../lib/core.js';

export const STEEL = 0xb9c2d3, GREY = 0x8b93a7, DARK = 0x343150, TIRE = 0x2b2940, RED = 0xe2574c, YELL = 0xffc53a, TEAL = 0x2ec4b6, WHITE = 0xf7f3ea, WOOD = 0xc98a4e, PURPLE = 0x7a5fd6;
export const WB = 1.55, TZ = 0.92, RR = 0.4, FR = 0.37;
const PI = Math.PI, X = new THREE.Vector3(1, 0, 0), V = new THREE.Vector3(), V2 = new THREE.Vector3();
export const setBar = (m, a, b) => { V.set(...a); V2.set(...b).sub(V); const l = V2.length() || 0.001; m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(X, V2.normalize()); m.scale.set(l, 1, 1); };
const glowMat = (c) => new THREE.MeshToonMaterial({color: c, emissive: 0x000000, gradientMap: toon(1).gradientMap});

export const wheel = (parent, r, w, hub, p) => {
  const g = group(parent, {p}), rot = group(g), tireMat = glowMat(TIRE);
  mesh(cyl(r, r, w, 40), TIRE, {parent: rot, r: [PI / 2, 0, 0], line: 5, mat: tireMat});
  mesh(cyl(r * 0.56, r * 0.56, w + 0.05, 28), hub, {parent: rot, r: [PI / 2, 0, 0], line: 3});
  mesh(cyl(r * 0.18, r * 0.18, w + 0.1, 16), DARK, {parent: rot, r: [PI / 2, 0, 0], line: 0});
  for (let i = 0; i < 5; i++) mesh(box(r * 0.1, r * 0.4, w + 0.07, 0.02), DARK, {parent: rot, p: [Math.cos(i * 1.257) * r * 0.32, Math.sin(i * 1.257) * r * 0.32, 0], r: [0, 0, i * 1.257 - PI / 2], line: 0});
  const tread = group(rot), n = 12, blocks = [];
  for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const a = (i + (s > 0 ? 0.5 : 0)) * 2 * PI / n; blocks.push(mesh(box(0.13, 0.09, w * 0.4, 0.02), 0x403d5e, {parent: tread, p: [Math.cos(a) * (r + 0.02), Math.sin(a) * (r + 0.02), s * w * 0.26], r: [0, 0, a + PI / 2], line: 3})); }
  const blanket = mesh(cyl(r + 0.07, r + 0.07, w + 0.1, 28), 0xff7a3d, {parent: g, r: [PI / 2, 0, 0], line: 4, mat: glowMat(0xff7a3d)}); mesh(cyl(r + 0.075, r + 0.075, 0.08, 28), DARK, {parent: blanket, line: 0});
  g.userData = {rot, tread, blocks, r, tireMat, blanket}; return g;
};

/** One wing element in its CORRECT (upside-down) attitude: nose down, flap up at the back. */
const wingEl = (parent, chord, span, col) => { const g = group(parent); mesh(box(chord, 0.06, span, 0.025), col, {parent: g, r: [0, 0, -0.16]}); mesh(box(chord * 0.5, 0.05, span, 0.02), WHITE, {parent: g, p: [-chord * 0.62, 0.11, 0], r: [0, 0, -0.62], line: 3}); return g; };

export const makeCar = (scene, C = {}) => {
  const body = C.body ?? TEAL, trim = C.trim ?? YELL, suit = C.suit ?? WHITE;
  const T = group(scene); T.rotation.order = 'YXZ'; const B = group(T);
  /* tub, nose, engine, floor */
  mesh(box(3.0, 0.05, 1.3, 0.02), DARK, {parent: B, p: [-0.1, 0.2, 0], line: 3});
  mesh(box(2.5, 0.36, 0.64, 0.12), body, {parent: B, p: [0.2, 0.43, 0]});
  mesh(box(1.25, 0.24, 0.4, 0.1), body, {parent: B, p: [1.85, 0.38, 0]}); mesh(box(0.42, 0.16, 0.3, 0.07), trim, {parent: B, p: [2.52, 0.33, 0]});
  for (const s of [1, -1]) { mesh(box(1.45, 0.3, 0.36, 0.1), body, {parent: B, p: [-0.35, 0.4, s * 0.5]}); mesh(box(0.1, 0.2, 0.26, 0.03), DARK, {parent: B, p: [0.38, 0.4, s * 0.5], line: 0}); }
  mesh(box(0.7, 0.1, 0.44, 0.04), DARK, {parent: B, p: [0.5, 0.6, 0], line: 0});                                    // cockpit opening
  const eng = group(B, {p: [-1.0, 0.62, 0]}); mesh(box(1.0, 0.44, 0.58, 0.08), GREY, {parent: eng}); mesh(box(0.8, 0.1, 0.62, 0.03), DARK, {parent: eng, p: [0, 0.2, 0], line: 3});
  for (let i = 0; i < 3; i++) for (const s of [1, -1]) { mesh(cyl(0.09, 0.07, 0.24, 12), STEEL, {parent: eng, p: [-0.3 + i * 0.3, 0.36, s * 0.15], line: 3}); }
  for (const s of [1, -1]) mesh(cyl(0.07, 0.07, 0.7, 10), DARK, {parent: eng, p: [-0.62, -0.1, s * 0.2], r: [0, 0, PI / 2], line: 3});     // exhausts
  mesh(box(0.5, 0.3, 0.3, 0.08), body, {parent: B, p: [-0.28, 0.74, 0]});                                             // roll hoop / air box
  /* wheels on wishbones */
  const anchor = [[WB, 0.42, 0.3], [WB, 0.42, -0.3], [-WB, 0.42, 0.34], [-WB, 0.42, -0.34]];
  const home = [[WB, FR, TZ], [WB, FR, -TZ], [-WB, RR, TZ], [-WB, RR, -TZ]];                                         // front right, front left, rear right, rear left
  const steer = home.map((p, i) => group(T, {p})), wheels = steer.map((g, i) => wheel(g, i < 2 ? FR : RR, i < 2 ? 0.4 : 0.52, trim, [0, 0, 0]));
  const arms = home.map((p, i) => [0.16, -0.16].map((dx) => { const m = mesh(box(1, 0.04, 0.05, 0.015), DARK, {parent: T, line: 3}); return [m, dx]; }));
  /* 1: wings */
  const fw = group(B, {p: [2.62, 0.24, 0]}), fwIn = group(fw); wingEl(fwIn, 0.5, 2.0, body); for (const s of [1, -1]) mesh(box(0.62, 0.26, 0.05, 0.02), trim, {parent: fwIn, p: [-0.05, 0.05, s * 1.0]});
  const rw = group(B, {p: [-1.95, 1.12, 0]}), rwIn = group(rw); wingEl(rwIn, 0.55, 1.44, body); for (const s of [1, -1]) mesh(box(0.74, 0.5, 0.05, 0.02), trim, {parent: rwIn, p: [-0.05, 0.02, s * 0.72]});
  const posts = group(B); for (const s of [1, -1]) mesh(box(0.1, 0.62, 0.05, 0.02), DARK, {parent: posts, p: [-1.9, 0.8, s * 0.2], line: 3});
  /* 4: carbon brake discs, seen from inside the front wheels */
  const discMat = glowMat(0x4a4860), discs = [0, 1].map((i) => mesh(cyl(0.27, 0.27, 0.06, 28), 0x4a4860, {parent: steer[i], p: [0, 0, (i ? 1 : -1) * 0.26], r: [PI / 2, 0, 0], line: 4, mat: discMat}));
  const cals = [0, 1].map((i) => mesh(box(0.16, 0.14, 0.12, 0.03), RED, {parent: steer[i], p: [0, 0.22, (i ? 1 : -1) * 0.26], line: 3}));
  /* 5: the plank */
  const plank = mesh(box(2.7, 0.07, 0.36, 0.02), WOOD, {parent: B, p: [0, 0.145, 0]}); for (let i = 0; i < 5; i++) mesh(cyl(0.035, 0.035, 0.03, 8), STEEL, {parent: plank, p: [-1.1 + i * 0.55, -0.04, 0], line: 0});
  /* 6: wheel tethers */
  const teth = home.map(() => mesh(box(1, 0.05, 0.05, 0.02), YELL, {parent: T, line: 3}));
  /* driver */
  const dr = group(B, {p: [0.42, 0.46, 0]}); mesh(box(0.34, 0.36, 0.46, 0.1), suit, {parent: dr, p: [-0.02, 0.06, 0], line: 4});
  const head = group(dr, {p: [0, 0.3, 0]}); mesh(ball(0.21, 24, 16), RED, {parent: head, p: [0, 0.12, 0], line: 4}); mesh(box(0.1, 0.1, 0.32, 0.04), DARK, {parent: head, p: [0.16, 0.13, 0], line: 0}); mesh(box(0.3, 0.035, 0.035, 0.01), WHITE, {parent: head, p: [-0.02, 0.33, 0], line: 0});
  const swh = mesh(box(0.05, 0.16, 0.3, 0.03), DARK, {parent: B, p: [0.82, 0.68, 0], line: 3});
  /* 7: halo */
  const halo = group(B, {p: [0.5, 1.16, 0]}); mesh(ringGeo(0.36, 0.045, 28, PI * 1.25), 0x5b5f73, {parent: halo, r: [PI / 2, 0, -PI * 0.625], line: 4}); const pil = mesh(box(1, 0.07, 0.07, 0.03), 0x5b5f73, {parent: halo, line: 4}); setBar(pil, [0.36, 0, 0], [0.66, -0.5, 0]);
  /* 8: head and neck restraint */
  const hans = group(dr, {p: [0, 0.3, 0]}); mesh(box(0.14, 0.2, 0.36, 0.04), YELL, {parent: hans, p: [-0.2, 0.04, 0], line: 3}); for (const s of [1, -1]) mesh(box(0.34, 0.06, 0.09, 0.02), YELL, {parent: hans, p: [-0.06, -0.06, s * 0.16], line: 3});
  const straps = [1, -1].map((s) => mesh(box(1, 0.035, 0.035, 0.01), DARK, {parent: dr, line: 0}));

  let N = 0;
  const pose = (o = {}) => {
    const ride = o.ride || 0, st = o.steer || 0;
    B.position.y = -ride; T.rotation.z = o.pitch || 0; if (o.roll !== undefined) T.rotation.x = o.roll;
    fwIn.rotation.x = rwIn.rotation.x = PI * (1 - clamp(o.wings ?? 1));
    home.forEach((p, i) => {
      const off = o.off && o.off[0] === i ? o.off[1] : [0, 0, 0], q = [p[0] + off[0], p[1] + off[1], p[2] + off[2]], g = steer[i]; g.position.set(...q); g.rotation.y = i < 2 ? -st : 0; g.rotation.x = o.off && o.off[0] === i ? (o.off[2] || 0) : 0;
      wheels[i].userData.rot.rotation.z = -(o.spin || 0) / (i < 2 ? FR : RR) * (o.off && o.off[0] === i ? 0.3 : 1);
      const gone = Math.hypot(...off) > 0.3; arms[i].forEach(([m, dx]) => { m.visible = !gone; setBar(m, [anchor[i][0] + dx, anchor[i][1] - ride, anchor[i][2]], [q[0] + dx * 0.4, q[1], q[2] - Math.sign(q[2]) * 0.2]); });
      teth[i].visible = N >= 6; setBar(teth[i], [anchor[i][0], anchor[i][1] + 0.06 - ride, anchor[i][2]], [q[0], q[1] + 0.05, q[2] - Math.sign(p[2]) * 0.24]);
      const w = wheels[i].userData, bl = clamp(o.blanket || 0); w.blanket.visible = bl > 0.01; w.blanket.scale.set(1, 1, 1).multiplyScalar(0.6 + 0.4 * bl); w.blanket.material.emissive.setHex(0xff3300).multiplyScalar(0.5 * (o.heat || 0));
      w.tireMat.color.setHex(o.cold ? 0x3d5f9a : TIRE); w.tread.visible = N < 2 && !o.bald;
    });
    discMat.emissive.setRGB(1, 0.35, 0.05).multiplyScalar(clamp(o.glow || 0)); discMat.color.setHex(0x4a4860).lerp(new THREE.Color(0xffa040), clamp(o.glow || 0));
    head.rotation.z = -(o.head || 0); const hp = [Math.sin(o.head || 0) * 0.12, 0.3 + 0.12, 0];
    straps.forEach((m, i) => { m.visible = N >= 8; setBar(m, [-0.2, 0.42, (i ? -1 : 1) * 0.14], [hp[0] - 0.1, hp[1] + 0.02, (i ? -1 : 1) * 0.19]); });
  };
  const parts = (n) => { N = n; fw.visible = rw.visible = posts.visible = n >= 1; discs.forEach((m) => (m.visible = n >= 4)); cals.forEach((m) => (m.visible = n >= 4)); plank.visible = n >= 5; halo.visible = n >= 7; hans.visible = n >= 8; dr.visible = true; T.visible = true; eng.position.y = 0.62; wheels.forEach((w) => { w.scale.setScalar(1); w.userData.blocks.forEach((b) => b.scale.setScalar(1)); }); pose(); };
  parts(0);
  return {root: T, B, eng, wheels, steer, fw, rw, fwIn, rwIn, discs, plank, teth, halo, hans, dr, head, parts, pose, home};
};
