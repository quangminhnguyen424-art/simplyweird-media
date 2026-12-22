// The ONE robot of the video: a round toy car with a vacuum taped on, gaining parts and keeping them. Front = +z, floor = y 0.
import {THREE, mesh, group, box, cyl, ball, ringGeo, lathe, tube, flat, toon} from '../../lib/core.js';
const RED = 0xe2574c, DARK = 0x343150, CREAM = 0xf4f1ea, BLUE = 0x3f8fe0, SILVER = 0xc3cad8;

export const makeRobot = (scene) => {
  const root = group(scene), body = group(root);
  root.rotation.order = 'YXZ'; body.rotation.order = 'YXZ';
  // toy car: a round chassis on four chunky wheels
  const car = group(body);
  mesh(lathe([[0, 0.2], [1.05, 0.2], [1.2, 0.3], [1.2, 0.56], [1.08, 0.68], [0, 0.68]], 56), RED, {parent: car});
  mesh(cyl(1.215, 1.215, 0.09, 56), CREAM, {parent: car, p: [0, 0.42, 0], line: 0});
  const wheels = [[-1, 0.62], [1, 0.62], [-1, -0.62], [1, -0.62]].map(([s, z]) => { const w = group(car, {p: [s * 0.99, 0.3, z]}); mesh(cyl(0.3, 0.3, 0.3, 28), DARK, {parent: w, r: [0, 0, Math.PI / 2]}); mesh(cyl(0.15, 0.15, 0.33, 18), 0xffd23f, {parent: w, r: [0, 0, Math.PI / 2], line: 3}); for (let i = 0; i < 3; i++) mesh(box(0.34, 0.05, 0.24, 0.01), DARK, {parent: w, r: [(i * Math.PI) / 3, 0, 0], line: 0}); return w; });
  // headlight eyes on the bonnet
  const eyes = group(car, {p: [0, 0.86, 0.86]});
  const lids = [-0.33, 0.33].map((x) => {
    const e = group(eyes, {p: [x, 0, 0]});
    mesh(cyl(0.3, 0.3, 0.22, 32), CREAM, {parent: e, r: [Math.PI / 2, 0, 0]});
    const pupil = group(e, {p: [0, 0, 0.115]}); mesh(cyl(0.17, 0.17, 0.03, 28), 0x23213a, {parent: pupil, r: [Math.PI / 2, 0, 0], line: 0}); mesh(ball(0.055, 10, 8), 0xffffff, {parent: pupil, p: [-0.06, 0.07, 0.02], line: 0, glow: 1, shadow: false});
    const lid = mesh(cyl(0.31, 0.31, 0.28, 32), RED, {parent: e, r: [Math.PI / 2, 0, 0], p: [0, 0, 0.02], line: 4});
    const brow = mesh(box(0.5, 0.11, 0.14, 0.05), DARK, {parent: e, p: [0, 0.42, 0.08], line: 3});
    return {e, pupil, lid, brow, s: Math.sign(x)};
  });
  // vacuum: a drum with a lid, a handle and a hose that dives under the car
  const vac = group(body, {p: [0, 0.68, -0.22]});
  mesh(cyl(0.74, 0.8, 0.72, 44), BLUE, {parent: vac, p: [0, 0.36, 0]});
  mesh(cyl(0.815, 0.815, 0.1, 44), DARK, {parent: vac, p: [0, 0.7, 0], line: 3});
  mesh(lathe([[0, 0], [0.76, 0], [0.76, 0.06], [0.6, 0.27], [0.3, 0.4], [0, 0.42]], 44), CREAM, {parent: vac, p: [0, 0.74, 0]});
  const handle = mesh(ringGeo(0.24, 0.055, 24, Math.PI), DARK, {parent: vac, p: [0, 1.12, 0], line: 4});
  mesh(tube([[-0.7, 0.45, 0.1], [-1.15, 0.5, 0.05], [-1.42, 0.2, 0.25], [-1.36, -0.25, 0.6], [-1.05, -0.5, 0.85]], 0.13, 50), DARK, {parent: vac});
  mesh(box(0.5, 0.15, 0.36, 0.05), DARK, {parent: vac, p: [-0.98, -0.57, 0.95], line: 4});
  const tape = [0, 1].map((i) => { const g = group(body, {p: [0, 0.68, -0.22], r: [0, i ? -0.65 : 0.65, 0]}); for (const s of [-1, 1]) { mesh(box(0.05, 0.78, 0.3, 0.02), SILVER, {parent: g, p: [s * 0.84, 0.36, 0], r: [0, 0, s * 0.06], line: 4}); mesh(box(0.62, 0.05, 0.3, 0.02), SILVER, {parent: g, p: [s * 0.58, 0.95, 0], r: [0, 0, -s * 0.52], line: 4}); mesh(box(0.42, 0.05, 0.3, 0.02), SILVER, {parent: g, p: [s * 0.98, 0.02, 0], line: 4}); } return g; });
  // 1 springy nose
  const bump = group(body);
  const arc = new THREE.TorusGeometry(1.38, 0.17, 14, 60, Math.PI * 0.86);
  mesh(arc, 0xffd23f, {parent: bump, p: [0, 0.42, 0], r: [Math.PI / 2, 0, Math.PI * 0.07], s: [1, 1, 1.25]});
  const springs = [-0.55, 0, 0.55].map((a) => { const g = group(body, {p: [Math.sin(a) * 1.17, 0.42, Math.cos(a) * 1.17], r: [0, a, 0]}); const pts = [...Array(26)].map((_, i) => [Math.cos(i * 1.2) * 0.1, Math.sin(i * 1.2) * 0.1, (i / 25) * 0.2]); mesh(tube(pts, 0.024, 80), SILVER, {parent: g, line: 2}); return g; });
  // 2 cliff sensors: three little eyes under the nose
  const cliff = group(body), cliffs = [-0.62, 0, 0.62].map((a) => { const g = group(cliff, {p: [Math.sin(a) * 1.36, 0.17, Math.cos(a) * 1.36], r: [0, a, 0]}); mesh(box(0.34, 0.18, 0.26, 0.05), DARK, {parent: g, line: 4}); mesh(ball(0.075, 14, 10), 0xff5fa2, {parent: g, p: [0, 0.0, 0.12], line: 0, glow: 0.9}); return g; });
  // 3 side brush
  const brush = group(body, {p: [1.1, 0.13, 0.95]}), bristles = group(brush); mesh(cyl(0.17, 0.17, 0.13, 20), DARK, {parent: brush, line: 4});
  for (let i = 0; i < 3; i++) { const g = group(bristles, {r: [0, (i / 3) * 6.283, 0]}); for (let j = -2; j <= 2; j++) mesh(tube([[0.1, 0, j * 0.035], [0.45, -0.02, j * 0.06], [0.82, -0.09, j * 0.085 + 0.06]], 0.022, 10), 0x8ef06a, {parent: g, line: 2.5}); }
  // 4 lidar on the head
  const lidar = group(body, {p: [0, 1.78, -0.22]}), spin = group(lidar); mesh(cyl(0.4, 0.46, 0.14, 36), DARK, {parent: lidar, p: [0, 0.02, 0]}); mesh(cyl(0.34, 0.34, 0.3, 36), 0x4a4668, {parent: spin, p: [0, 0.23, 0]}); mesh(cyl(0.38, 0.38, 0.09, 36), 0xffd23f, {parent: spin, p: [0, 0.42, 0], line: 4}); mesh(box(0.3, 0.16, 0.1, 0.03), 0xff4b4b, {parent: spin, p: [0, 0.23, 0.31], line: 3, glow: 0.9});
  // 5 camera between the eyes
  const cam = group(body, {p: [0, 1.46, 0.66]}); mesh(box(0.56, 0.42, 0.34, 0.1), 0x2fc4b2, {parent: cam}); mesh(cyl(0.17, 0.17, 0.12, 28), 0x23213a, {parent: cam, p: [0, 0, 0.2], r: [Math.PI / 2, 0, 0], line: 4}); mesh(ball(0.12, 18, 12), 0x64c8ff, {parent: cam, p: [0, 0, 0.23], s: [1, 1, 0.5], line: 0, glow: 0.4}); mesh(ball(0.035, 8, 6), 0xffffff, {parent: cam, p: [-0.04, 0.05, 0.29], line: 0, glow: 1}); mesh(ball(0.04, 8, 6), 0xff4b4b, {parent: cam, p: [0.2, 0.13, 0.18], line: 0, glow: 1});
  const home = {vac: [0, 0.68, -0.22], brush: [1.1, 0.13, 0.95], lidar: [0, 1.78, -0.22], cam: [0, 1.46, 0.66], bump: [0, 0, 0], cliff: [0, 0, 0]};
  const G = {vac, bump, cliff, brush, lidar, cam};
  const api = {
    root, body, car, eyes, lids, wheels, vac, tape, bump, springs, cliff, cliffs, brush, lidar, cam, home, G,
    /** Reset pose. n = parts fitted: 0 bare, 1 nose, 2 cliff sensors, 3 side brush, 4 lidar, 5 camera. */
    parts(n) {
      Object.entries(G).forEach(([k, g]) => { g.position.set(...home[k]); g.scale.setScalar(1); g.rotation.set(0, 0, 0); g.visible = true; });
      [bump, cliff, brush, lidar, cam].forEach((g, i) => (g.visible = n > i)); springs.forEach((s) => { s.visible = n > 0; s.scale.setScalar(1); });
      handle.visible = n < 4; tape.forEach((x) => { x.visible = true; x.scale.setScalar(1); });
      for (const g of [root, body]) { g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); g.scale.setScalar(1); }
      cliffs.forEach((g, i) => { const a = [-0.62, 0, 0.62][i]; g.position.set(Math.sin(a) * 1.36, 0.17, Math.cos(a) * 1.36); g.visible = true; });
      root.visible = true; api.blink(0); api.gaze(0, 0); api.mood(0);
    },
    roll(d) { wheels.forEach((w) => (w.rotation.x = d / 0.3)); },
    brushSpin(a) { bristles.rotation.y = a; }, lidarSpin(a) { spin.rotation.y = a; },
    /** k 0..1 squeezes the springy nose towards the car */
    squeeze(k) { bump.position.z = -0.14 * k; springs.forEach((s) => (s.scale.z = 1 - 0.75 * k)); },
    blink(k) { lids.forEach((l) => { l.lid.visible = k > 0.02; l.lid.scale.set(1, 1, Math.max(0.02, k)); l.lid.position.y = 0.3 * (1 - k); }); },
    gaze(x, y) { lids.forEach((l) => l.pupil.position.set(x * 0.11, y * 0.11, 0.115)); },
    /** -1 scared or sad, 0 calm, 1 determined; wide 0..1 shrinks the pupils */
    mood(m, wide = 0) { lids.forEach((l) => { l.brow.rotation.z = l.s * 0.45 * m; l.brow.position.y = 0.42 + 0.1 * Math.max(0, -m) + 0.08 * wide; l.pupil.scale.setScalar(1 - 0.45 * wide); }); },
  };
  api.parts(0); return api;
};
