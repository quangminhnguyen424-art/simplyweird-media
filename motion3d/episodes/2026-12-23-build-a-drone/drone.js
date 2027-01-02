// The ONE drone of the video: a cafeteria tray with four fans that gains parts and keeps them.
import {THREE, mesh, group, box, cyl, ball, ringGeo, extrude, flat, tube} from '../../lib/core.js';
import {lettuceLeaf} from '../../lib/props.js';

export const CW = 0xff8a3d, CCW = 0x2fc4b2; // orange fans turn clockwise seen from above, teal fans counter-clockwise
const petal = (() => { const s = new THREE.Shape(); s.moveTo(0.08, -0.06); s.quadraticCurveTo(0.3, -0.24, 0.52, -0.15); s.quadraticCurveTo(0.6, 0.0, 0.5, 0.13); s.quadraticCurveTo(0.28, 0.12, 0.08, 0.06); s.closePath(); return s; })();

export const makeFan = (parent, dir) => {
  const g = group(parent), col = dir < 0 ? CW : CCW;
  mesh(cyl(0.2, 0.24, 0.2), 0x343150, {parent: g, p: [0, 0.1, 0], line: 4});
  for (const y of [0.12, 0.42]) mesh(ringGeo(0.68, 0.055, 48), 0xf4f1ea, {parent: g, p: [0, y, 0], r: [Math.PI / 2, 0, 0], line: 4});
  for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283; mesh(cyl(0.028, 0.028, 0.3, 8), 0xf4f1ea, {parent: g, p: [Math.cos(a) * 0.68, 0.27, Math.sin(a) * 0.68], line: 3}); }
  for (let i = 0; i < 4; i++) { const a = (i / 4) * 6.283 + 0.4; mesh(box(0.5, 0.05, 0.07, 0.02), 0x4a4668, {parent: g, p: [Math.cos(a) * 0.42, 0.1, Math.sin(a) * 0.42], r: [0, -a, 0], line: 3}); }
  const rot = group(g, {p: [0, 0.3, 0]});
  for (let i = 0; i < 3; i++) {
    const b = group(rot, {r: [0, (i / 3) * 6.283, 0]});
    const pitch = group(b, {r: [dir < 0 ? -Math.PI / 2 + 0.42 : -Math.PI / 2 - 0.42, 0, 0]});
    mesh(extrude(petal, 0.03, 0.012), col, {parent: pitch, line: 4, p: [0, 0, -0.015], s: [1, dir < 0 ? 1 : 1, 1]});
  }
  mesh(ball(0.13, 18, 12), 0xffd23f, {parent: rot, p: [0, 0.05, 0], s: [1, 0.8, 1], line: 4});
  const blur = new THREE.Mesh(new THREE.CircleGeometry(0.62, 40), flat(col, 0.32)); blur.rotation.x = -Math.PI / 2; blur.position.y = 0.3; g.add(blur);
  g.userData = {rot, blur, dir};
  return g;
};

export const makeDrone = (scene) => {
  const d = group(scene), body = group(d);
  // tray
  mesh(box(3.1, 0.12, 2.2, 0.06), 0x3f8fe0, {parent: body});
  for (const s of [1, -1]) { mesh(box(3.3, 0.16, 0.14, 0.06), 0x57a6f2, {parent: body, p: [0, 0.1, 1.12 * s]}); mesh(box(0.14, 0.16, 2.3, 0.06), 0x57a6f2, {parent: body, p: [1.6 * s, 0.1, 0]}); }
  // battery is there from the start (motors need power)
  const bat = group(body, {p: [0, 0.24, -0.62]}); mesh(box(0.95, 0.34, 0.5, 0.07), 0xffd23f, {parent: bat}); mesh(box(0.1, 0.36, 0.52, 0.03), 0x2c2a40, {parent: bat, p: [0.28, 0, 0], line: 0}); mesh(box(0.13, 0.17, 0.26), 0xc7d0de, {parent: bat, p: [0.53, 0, 0], line: 4});
  // fans: index 0 front-left, 1 front-right, 2 back-right, 3 back-left (front = +z)
  const spots = [[-1.42, 0.9], [1.42, 0.9], [1.42, -0.9], [-1.42, -0.9]];
  const mounts = spots.map(([x, z]) => group(body, {p: [x, 0.1, z]}));
  const cw = mounts.map((m) => makeFan(m, -1)), ccw = mounts.map((m) => makeFan(m, 1));
  const tape = spots.map(([x, z]) => {
    const t = group(body, {p: [x * 0.6, 0.2, z * 0.72], r: [0, Math.atan2(z, -x) + Math.PI, 0]});
    mesh(box(0.62, 0.05, 0.2, 0.02), 0xc3cad8, {parent: t, line: 4, r: [0, 0, 0.12]}); return t;
  });
  // flight controller
  const chip = group(body, {p: [0, 0.13, 0.12]});
  mesh(box(0.8, 0.07, 0.8, 0.03), 0x2fa866, {parent: chip}); mesh(box(0.4, 0.13, 0.4, 0.03), 0x23213a, {parent: chip, p: [0, 0.09, 0], line: 4});
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { mesh(box(0.045, 0.03, 0.13, 0.01), 0xf2d27a, {parent: chip, p: [-0.15 + i * 0.1, 0.05, s * 0.26], line: 0}); mesh(box(0.13, 0.03, 0.045, 0.01), 0xf2d27a, {parent: chip, p: [s * 0.26, 0.05, -0.15 + i * 0.1], line: 0}); }
  const led = mesh(ball(0.05, 10, 8), 0x7dff9a, {parent: chip, p: [0.31, 0.06, 0.31], line: 0, glow: 1});
  spots.forEach(([x, z], i) => mesh(tube([[Math.sign(x) * 0.36, 0.05, Math.sign(z) * 0.3], [x * 0.5, 0.17, z * 0.42 - 0.05], [x * 0.78, 0.04, z * 0.85 - 0.12]], 0.028, 20), [0xe2574c, 0xffd23f][i % 2], {parent: chip, line: 3}));
  // GPS puck on a short mast
  const gps = group(body, {p: [0, 0.42, -0.62]}); mesh(cyl(0.05, 0.05, 0.42), 0x343150, {parent: gps, p: [0, 0.2, 0], line: 4}); mesh(cyl(0.34, 0.38, 0.17), 0xf4f1ea, {parent: gps, p: [0, 0.48, 0]}); mesh(cyl(0.2, 0.2, 0.03), 0xe2574c, {parent: gps, p: [0, 0.58, 0], line: 3});
  // downward camera
  const down = group(body, {p: [0, -0.06, 0]}); mesh(box(0.7, 0.26, 0.6, 0.08), 0x343150, {parent: down, p: [0, -0.13, 0]}); mesh(cyl(0.2, 0.2, 0.12), 0x23213a, {parent: down, p: [0, -0.3, 0], line: 4}); mesh(ball(0.15, 18, 12), 0x64c8ff, {parent: down, p: [0, -0.33, 0], line: 0, glow: 0.4});
  // two front eyes
  const eyes = group(body, {p: [0, 0.32, 1.24]});
  mesh(box(1.12, 0.3, 0.2, 0.09), 0x343150, {parent: eyes, p: [0, -0.12, -0.05]});
  const lids = [-0.31, 0.31].map((x) => {
    const e = group(eyes, {p: [x, 0.02, 0.05]});
    mesh(cyl(0.27, 0.27, 0.2), 0xf4f1ea, {parent: e, r: [Math.PI / 2, 0, 0]});
    const pupil = group(e, {p: [0, 0, 0.1]}); mesh(cyl(0.17, 0.17, 0.05), 0x23213a, {parent: pupil, r: [Math.PI / 2, 0, 0], line: 0}); mesh(ball(0.055, 10, 8), 0xffffff, {parent: pupil, p: [-0.06, 0.07, 0.03], line: 0, glow: 1, shadow: false});
    const lid = mesh(cyl(0.275, 0.275, 0.26), 0x57a6f2, {parent: e, p: [0, 0, 0.02], r: [Math.PI / 2, 0, 0], line: 4}); mesh(box(0.42, 0.02, 0.045, 0.01), 0x1b1830, {parent: lid, p: [0, 0.135, 0.07], line: 0}); return {e, pupil, lid};
  });
  const leaf = lettuceLeaf(body, 0.62);
  const api = {
    root: d, body, mounts, cw, ccw, tape, chip, led, gps, down, eyes, lids, leaf, bat, spots,
    /** Reset the pose. n = upgrades fitted: 0 bare, 1 mirrored fans, 2 chip, 3 GPS, 4 floor camera, 5 eyes. */
    parts(n, leafOn = n > 0) {
      mounts.forEach((m, i) => { const teal = n >= 1 && i % 2 === 1; cw[i].visible = !teal; ccw[i].visible = teal; m.position.set(spots[i][0], 0.1, spots[i][1]); m.scale.setScalar(1); m.rotation.set(0, 0, 0); });
      tape.forEach((x) => { x.visible = true; x.scale.setScalar(1); });
      [chip, gps, down, eyes].forEach((g, i) => { g.visible = n >= i + 2; g.scale.setScalar(1); });
      chip.position.set(0, 0.13, 0.12); gps.position.set(0, 0.42, -0.62); down.position.set(0, -0.06, 0); eyes.position.set(0, 0.32, 1.24);
      leaf.visible = leafOn; leaf.position.set(-0.7, 0.24, 0.1); leaf.rotation.set(-1.35, 0.15, 0.7);
      api.blink(0); api.gaze(0, 0);
      for (const g of [body, d]) { g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); g.scale.setScalar(1); }
      d.visible = true;
    },
    /** Blade angle after t seconds at v turns/s; the two pairs can differ. */
    blades(t, vCW = 5.3, vCCW = 5.3) {
      mounts.forEach((_, i) => [cw[i], ccw[i]].forEach((f) => { const v = f.userData.dir < 0 ? vCW : vCCW; f.userData.rot.rotation.y = f.userData.dir * t * v * 6.283; f.userData.blur.visible = v > 2; f.userData.blur.material.opacity = Math.min(0.5, v * 0.06); }));
    },
    blink(k) { lids.forEach((l) => { l.lid.visible = k > 0.02; l.lid.scale.set(1, 1, Math.max(0.02, k)); l.lid.position.y = 0.27 * (1 - k); }); },
    gaze(x, y) { lids.forEach((l) => l.pupil.position.set(x * 0.08, y * 0.08, 0.1)); },
  };
  api.parts(0); return api;
};
