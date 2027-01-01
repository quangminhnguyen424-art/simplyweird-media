// Toy deep-sea research sub that gains parts and keeps them. Front = +x, sphere centre = origin, radius 1.
import {THREE, mesh, group, box, ball, cyl, ringGeo, tube, toon, flat} from '../../lib/core.js';
const PI = Math.PI;
export const TI = 0xcfd6e4, STEEL = 0x8b93a7, DARK = 0x23213a, YEL = 0xffd23f, ORANGE = 0xff6b3d, GLASS = 0x16224a, IRON = 0x59607a;

export const makeSub = (scene) => {
  const root = group(scene), body = group(root);
  // 0: the naive steel box
  const boxG = group(body); mesh(box(2.1, 2.1, 2.1, 0.1), STEEL, {parent: boxG});
  for (const y of [-0.8, 0.8]) for (const z of [-0.8, 0.8]) for (const x of [-1, 1]) mesh(ball(0.07, 8, 6), IRON, {parent: boxG, p: [x * 1.06, y, z], line: 0});
  mesh(cyl(0.45, 0.45, 0.12, 24), IRON, {parent: boxG, p: [0, 1.1, 0], line: 4}); mesh(ringGeo(0.2, 0.05, 20), DARK, {parent: boxG, p: [0, 1.2, 0], r: [PI / 2, 0, 0], line: 3});
  // 1: titanium pressure sphere
  const sphere = group(body); mesh(ball(1, 40, 28), TI, {parent: sphere});
  mesh(cyl(0.42, 0.46, 0.16, 28), 0xaab3c6, {parent: sphere, p: [0, 0.97, 0], line: 4}); mesh(ringGeo(0.18, 0.045, 20), DARK, {parent: sphere, p: [0, 1.09, 0], r: [PI / 2, 0, 0], line: 3});
  // 2: viewport (front) + two small side ones, with the pilot's eyes behind the glass
  const win = group(body);
  const port = (ang, el, r) => { const g = group(win, {r: [0, -ang, el]}), th = Math.asin(r), cx = Math.cos(th); mesh(ringGeo(r + 0.03, 0.065, 28), 0x8f99b0, {parent: g, p: [cx + 0.02, 0, 0], r: [0, PI / 2, 0], line: 4}); const gl = mesh(new THREE.SphereGeometry(1.02, 28, 10, 0, PI * 2, 0, th), GLASS, {parent: g, r: [0, 0, -PI / 2], line: 0, glow: 0.35, shadow: false}); mesh(ball(r * 0.2, 10, 8), 0x9fd6ff, {parent: g, p: [1.03, r * 0.5, -r * 0.45], s: [0.3, 1, 1], line: 0, glow: 0.8, shadow: false}); return {g, gl}; };
  const front = port(0, -0.12, 0.42); port(0.95, -0.1, 0.2); port(-0.95, -0.1, 0.2);
  const eyes = [-0.13, 0.13].map((z) => { const e = group(front.g, {p: [1.035, -0.02, z]}); mesh(ball(0.085, 14, 10), 0xffffff, {parent: e, s: [0.35, 1, 1], line: 0, glow: 0.6, shadow: false}); mesh(ball(0.04, 10, 8), DARK, {parent: e, p: [0.03, 0, 0], s: [0.4, 1, 1], line: 0, shadow: false}); return e; });
  // 3: frame, skids and lights
  const frame = group(body);
  for (const z of [-0.62, 0.62]) { mesh(tube([[-1.9, -1.18, z], [0.2, -1.18, z], [1.0, -1.18, z], [1.3, -0.95, z]], 0.07, 24), DARK, {parent: frame, line: 4}); for (const x of [-1.2, 0.5]) mesh(cyl(0.05, 0.05, 0.5, 10), DARK, {parent: frame, p: [x, -0.95, z], line: 3}); }
  mesh(box(0.14, 0.14, 1.7, 0.04), DARK, {parent: frame, p: [0.72, 1.02, 0], line: 4});
  const lamps = [-0.62, -0.21, 0.21, 0.62].map((z) => { const g = group(frame, {p: [0.86, 1.02, z], r: [0, 0, -0.32]}); mesh(cyl(0.15, 0.11, 0.24, 18), IRON, {parent: g, r: [0, 0, -PI / 2], line: 4}); const lens = mesh(cyl(0.125, 0.125, 0.04, 18), 0x6b7088, {parent: g, p: [0.13, 0, 0], r: [0, 0, -PI / 2], line: 0, mat: toon(0x6b7088).clone()});
    const beam = mesh(new THREE.ConeGeometry(0.95, 6, 24, 1, true), 0xfff3a0, {parent: g, p: [3.1, 0, 0], r: [0, 0, PI / 2], mat: new THREE.MeshBasicMaterial({color: 0xfff1a8, transparent: true, opacity: 0.07, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending}), line: 0, shadow: false}); beam.renderOrder = 6; return {g, lens, beam}; });
  // 4: syntactic foam body, sail and thrusters
  const foam = group(body);
  mesh(box(3.5, 1.15, 2.0, 0.42), YEL, {parent: foam, p: [-0.95, 1.0, 0]}); mesh(box(2.1, 1.5, 1.9, 0.5), YEL, {parent: foam, p: [-1.75, 0.0, 0]});
  mesh(box(1.0, 0.75, 0.55, 0.2), ORANGE, {parent: foam, p: [-0.35, 1.85, 0]}); mesh(box(3.52, 0.14, 2.02, 0.05), ORANGE, {parent: foam, p: [-0.95, 0.62, 0], line: 0});
  const prop = group(foam, {p: [-2.95, 0.05, 0]}); mesh(ringGeo(0.4, 0.08, 28), DARK, {parent: foam, p: [-2.95, 0.05, 0], r: [0, PI / 2, 0], line: 4}); for (let i = 0; i < 3; i++) mesh(box(0.05, 0.36, 0.16, 0.02), 0xd9dee8, {parent: group(prop, {r: [(i * PI * 2) / 3, 0, 0]}), p: [0, 0.2, 0], r: [0, 0.5, 0], line: 3});
  for (const z of [-1.05, 1.05]) mesh(cyl(0.2, 0.2, 0.3, 18), DARK, {parent: foam, p: [-1.6, 1.05, z], r: [0, 0, PI / 2], line: 4});
  // 5: steel descent weights, one stack per side
  const wt = [-1, 1].map((s) => { const g = group(body, {p: [-0.2, -0.72, s * 1.12]}); for (let i = 0; i < 3; i++) mesh(box(1.0, 0.17, 0.3, 0.03), i % 2 ? 0x6b7390 : IRON, {parent: g, p: [0, i * 0.19, 0], line: 4}); mesh(box(0.12, 0.7, 0.06, 0.02), DARK, {parent: g, p: [0, 0.2, -s * 0.17], line: 3}); return g; });
  // 6: underwater telephone (transducer on the sail)
  const phone = group(body, {p: [-0.35, 2.25, 0]}); mesh(cyl(0.04, 0.04, 0.3, 10), DARK, {parent: phone, p: [0, 0.12, 0], line: 3}); mesh(ball(0.15, 16, 10), 0x35c2c2, {parent: phone, p: [0, 0.32, 0], line: 4, glow: 0.3});
  // 7: the wool hat
  const hat = group(body, {p: [-0.35, 2.2, 0]}); mesh(new THREE.SphereGeometry(0.62, 24, 14, 0, PI * 2, 0, PI / 2), 0xe2473c, {parent: hat, s: [1, 1.05, 1]}); mesh(ringGeo(0.6, 0.13, 28), 0xffffff, {parent: hat, p: [0, 0.02, 0], r: [PI / 2, 0, 0], line: 4}); mesh(ball(0.2, 14, 10), 0xffffff, {parent: hat, p: [0, 0.7, 0], line: 4});
  const api = {root, body, boxG, sphere, win, eyes, frame, lamps, foam, wt, phone, hat, prop,
    parts(n) { boxG.visible = n < 1; sphere.visible = n >= 1; win.visible = n >= 2; frame.visible = n >= 3; foam.visible = n >= 4; wt.forEach((w, i) => { w.visible = n >= 5; w.position.set(-0.2, -0.72, (i ? 1 : -1) * 1.12); w.rotation.set(0, 0, 0); }); phone.visible = n >= 6; hat.visible = n >= 7; hat.scale.setScalar(1);
      body.position.set(0, 0, 0); body.rotation.set(0, 0, 0); body.scale.set(1, 1, 1); root.rotation.set(0, 0, 0); root.scale.setScalar(1); root.visible = true; boxG.scale.set(1, 1, 1); api.lights(0); eyes.forEach((e) => (e.scale.y = 1)); },
    lights(k) { lamps.forEach((l) => { l.beam.visible = k > 0.02; l.beam.material.opacity = 0.07 * k; l.lens.material.color.set(k > 0.02 ? 0xfff3a0 : 0x6b7088); l.lens.material.emissive.set(k > 0.02 ? 0xfff3a0 : 0x000000); l.lens.material.emissiveIntensity = k; }); },
    blink(t) { const u = (t * 0.45) % 1; eyes.forEach((e) => (e.scale.y = u > 0.94 ? 0.15 : 1)); },
    spin(a) { prop.rotation.x = a; }};
  api.parts(0); return api;
};
