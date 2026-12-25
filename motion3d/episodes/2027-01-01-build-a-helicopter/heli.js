// The ONE helicopter of the video: a lawn chair that gains parts and keeps them.
// Front = +x, the pilot's right = +z, ground = y 0. The rotor turns counter-clockwise seen from above.
import {THREE, mesh, group, box, cyl, ball, ringGeo, tube, toon} from '../../lib/core.js';
export const RED = 0xe2574c, YEL = 0xffd23f, DARK = 0x343150, STEEL = 0xc3cad8, ORANGE = 0xff8a3d, GREEN = 0x35c26b, BLUE = 0x3f8fe0, CREAM = 0xf4f1ea, TEAL = 0x22b8a6;
export const RR = 2.6, MAST = 3.0, MX = -0.05, SEAT = 0.98;   // rotor radius, hub height, mast x, top of the seat
const HALF = Math.PI / 2, own = (c) => new THREE.MeshToonMaterial({color: c, gradientMap: toon(1).gradientMap});

export const makeHeli = (scene) => {
  const root = group(scene), body = group(root); root.rotation.order = 'YZX';
  /* skids and deck */
  for (const s of [1, -1]) {
    mesh(cyl(0.055, 0.055, 2.3, 10), STEEL, {parent: body, p: [0.05, 0.06, 0.58 * s], r: [0, 0, HALF], line: 4});
    mesh(tube([[1.2, 0.06, 0.58 * s], [1.42, 0.12, 0.58 * s], [1.52, 0.32, 0.58 * s]], 0.055, 8), STEEL, {parent: body, line: 4});
    for (const x of [-0.6, 0.7]) mesh(cyl(0.04, 0.04, 0.52, 8), STEEL, {parent: body, p: [x, 0.31, 0.5 * s], r: [0.3 * s, 0, 0], line: 3});
  }
  mesh(box(1.9, 0.1, 0.9, 0.04), DARK, {parent: body, p: [0.05, 0.58, 0]});
  /* the lawn chair */
  const chair = group(body, {p: [0.5, 0.63, 0]});
  mesh(box(0.74, 0.07, 0.78, 0.03), BLUE, {parent: chair, p: [0, 0.31, 0]});
  const back = group(chair, {p: [-0.38, 0.33, 0], r: [0, 0, 0.2]}); mesh(box(0.07, 0.95, 0.78, 0.03), BLUE, {parent: back, p: [0, 0.47, 0]});
  for (const z of [-0.22, 0.22]) { mesh(box(0.745, 0.075, 0.13, 0.01), CREAM, {parent: chair, p: [0, 0.31, z], line: 0}); mesh(box(0.075, 0.955, 0.13, 0.01), CREAM, {parent: back, p: [0, 0.47, z], line: 0}); }
  for (const z of [-0.41, 0.41]) { for (const x of [-0.3, 0.3]) mesh(cyl(0.03, 0.03, 0.32, 8), STEEL, {parent: chair, p: [x, 0.14, z], line: 3}); mesh(box(0.7, 0.05, 0.07, 0.02), STEEL, {parent: chair, p: [0, 0.58, z], line: 3}); mesh(cyl(0.025, 0.025, 0.26, 8), STEEL, {parent: chair, p: [0.3, 0.44, z], line: 0}); }
  /* engine behind the seat */
  const engine = group(body, {p: [-0.55, 0.63, 0]});
  mesh(box(0.72, 0.72, 0.74, 0.1), RED, {parent: engine, p: [0, 0.36, 0]});
  for (let i = 0; i < 4; i++) mesh(box(0.74, 0.04, 0.76, 0.01), 0xc9443b, {parent: engine, p: [0, 0.16 + i * 0.13, 0], line: 0});
  const pipe = mesh(tube([[-0.36, 0.3, 0.2], [-0.6, 0.32, 0.2], [-0.7, 0.55, 0.2]], 0.055, 10), DARK, {parent: engine, line: 3});
  const lamp = mesh(ball(0.07, 12, 8), 0x8ef06a, {parent: engine, p: [0.2, 0.74, 0.25], line: 3, mat: new THREE.MeshToonMaterial({color: 0x8ef06a, gradientMap: toon(1).gradientMap, emissive: 0x8ef06a, emissiveIntensity: 0.9})});
  mesh(box(0.34, 0.3, 0.34, 0.06), DARK, {parent: body, p: [MX, 1.48, 0]});                          // gearbox
  mesh(cyl(0.065, 0.065, MAST - 1.6, 12), STEEL, {parent: body, p: [MX, (MAST + 1.6) / 2, 0]});      // mast
  /* main rotor: tilt (the disc leans) > spin > per blade: azimuth > flap > pitch */
  const rotor = group(body, {p: [MX, MAST, 0]}), tilt = group(rotor), spin = group(tilt);
  mesh(cyl(0.2, 0.22, 0.2, 20), DARK, {parent: spin}); mesh(ball(0.15, 16, 10), RED, {parent: spin, p: [0, 0.12, 0], line: 3});
  const blades = [0, 1, 2].map((i) => {
    const az = group(spin, {r: [0, i * 2.0944, 0]}), flap = group(az, {p: [0.24, 0, 0]}), pit = group(flap), m = own(YEL);
    mesh(box(0.34, 0.09, 0.12, 0.03), STEEL, {parent: pit, p: [0.17, 0, 0], line: 3});
    const b = mesh(box(RR - 0.55, 0.05, 0.36, 0.02), YEL, {parent: pit, p: [0.3 + (RR - 0.55) / 2, 0, 0], mat: m});
    mesh(box(0.3, 0.055, 0.365, 0.02), RED, {parent: pit, p: [RR - 0.4, 0, 0], line: 0});
    const hinge = group(az, {p: [0.24, 0, 0]}); mesh(box(0.17, 0.2, 0.26, 0.04), GREEN, {parent: hinge, line: 3}); mesh(cyl(0.045, 0.045, 0.32, 10), DARK, {parent: hinge, r: [HALF, 0, 0], line: 0});
    const horn = mesh(box(0.05, 0.05, 0.2, 0.015), DARK, {parent: pit, p: [0.2, 0, -0.14], line: 0});
    return {az, flap, pit, b, m, hinge, horn};
  });
  /* 1: tail boom and tail rotor */
  const tail = group(body, {p: [-0.85, 1.05, 0]});
  mesh(tube([[0, 0, 0], [-1.3, 0.22, 0], [-2.65, 0.5, 0]], 0.085, 12), STEEL, {parent: tail});
  mesh(box(0.5, 0.75, 0.06, 0.02), RED, {parent: tail, p: [-2.75, 0.8, 0], r: [0, 0, -0.35], line: 4});
  mesh(box(0.2, 0.2, 0.22, 0.05), DARK, {parent: tail, p: [-2.65, 0.5, 0.05], line: 3});
  const trot = group(tail, {p: [-2.65, 0.5, 0.2]});
  mesh(cyl(0.07, 0.07, 0.1, 12), DARK, {parent: trot, r: [HALF, 0, 0], line: 3}); for (const a of [0, Math.PI]) mesh(box(0.52, 0.16, 0.03, 0.01), ORANGE, {parent: group(trot, {r: [0, 0, a]}), p: [0.3, 0, 0], line: 3});
  /* 2: collective lever on the pilot's left */
  const coll = group(body, {p: [0.2, 0.86, -0.55]}); mesh(box(0.14, 0.12, 0.1, 0.03), DARK, {parent: coll, line: 3});
  const collArm = group(coll); mesh(cyl(0.035, 0.035, 0.6, 10), STEEL, {parent: collArm, p: [0.3, 0, 0], r: [0, 0, HALF], line: 3}); mesh(cyl(0.06, 0.06, 0.24, 12), GREEN, {parent: collArm, p: [0.58, 0, 0], r: [0, 0, HALF], line: 3});
  /* 3: swashplate under the hub + the stick between the knees */
  const swash = group(body, {p: [MX, MAST - 0.62, 0]}), swT = group(swash);
  mesh(cyl(0.36, 0.36, 0.08, 28), BLUE, {parent: swT, line: 4}); const swUp = group(swT, {p: [0, 0.1, 0]}); mesh(cyl(0.31, 0.31, 0.08, 28), ORANGE, {parent: swUp, line: 4});
  const links = [0, 1, 2].map((i) => mesh(cyl(0.022, 0.022, 0.5, 8), DARK, {parent: group(swUp, {r: [0, i * 2.0944, 0]}), p: [0.2, 0.28, -0.14], line: 0}));
  const rods = [[0.3, 0.2], [0.3, -0.2], [-0.32, 0]].map(([x, z]) => mesh(cyl(0.022, 0.022, 0.75, 8), DARK, {parent: swash, p: [x, -0.42, z], line: 0}));
  const stick = group(body, {p: [0.98, 0.64, 0]}); mesh(cyl(0.03, 0.03, 0.62, 10), STEEL, {parent: stick, p: [0, 0.31, 0], line: 3}); mesh(cyl(0.05, 0.05, 0.2, 12), DARK, {parent: stick, p: [0, 0.66, 0], line: 3});
  /* 5: the one-way clutch between engine and gearbox */
  const fw = group(body, {p: [-0.3, 1.36, 0]}); mesh(cyl(0.15, 0.15, 0.2, 20), GREEN, {parent: fw, r: [0, 0, 0.9], line: 4}); mesh(ringGeo(0.15, 0.03, 20), YEL, {parent: fw, r: [HALF, 0.9, 0], line: 0});

  let ang = 0;
  const api = {
    root, body, chair, engine, lamp, pipe, rotor, tilt, spinG: spin, blades, tail, trot, coll, collArm, swash, swT, swUp, stick, fw,
    /** n = parts fitted: 0 chair + engine + rotor, 1 tail rotor, 2 collective lever, 3 swashplate + stick, 4 flapping hinges, 5 freewheel */
    parts(n) {
      tail.visible = n >= 1; tail.scale.setScalar(1); tail.position.set(-0.85, 1.05, 0); tail.rotation.set(0, 0, 0);
      coll.visible = n >= 2; coll.scale.setScalar(1); swash.visible = stick.visible = n >= 3; swash.scale.setScalar(1); swash.position.set(MX, MAST - 0.62, 0); stick.scale.setScalar(1); stick.rotation.set(0, 0, 0);
      blades.forEach((b) => { b.hinge.visible = n >= 4; b.hinge.scale.setScalar(1); b.hinge.position.set(0.24, 0, 0); b.flap.rotation.set(0, 0, 0); b.pit.rotation.set(0, 0, 0); b.m.color.set(YEL); b.m.emissive.set(0); b.horn.visible = n >= 3; });
      fw.visible = n >= 5; fw.scale.setScalar(1); lamp.material.color.set(0x8ef06a); lamp.material.emissive.set(0x8ef06a);
      rotor.position.set(MX, MAST, 0); rotor.scale.setScalar(1); tilt.rotation.set(0, 0, 0); swT.rotation.set(0, 0, 0); api.spin(0); api.lever(0.3); trot.rotation.set(0, 0, 0);
      body.position.set(0, 0, 0); body.rotation.set(0, 0, 0); engine.position.set(-0.55, 0.63, 0); root.position.set(0, 0, 0); root.rotation.set(0, 0, 0); root.scale.setScalar(1); root.visible = true;
    },
    /** rotor angle in radians (a = 0: blade 0 points forward) */
    spin(a) { ang = a; spin.rotation.y = a; swUp.rotation.y = a; },
    tspin(a) { trot.rotation.z = a; },
    /** azimuth of blade i in the helicopter's frame: 0 = forward, HALF = pilot's left */
    az(i) { return ang + i * 2.0944; },
    /** blade pitch: all together (coll) plus once-around (cyc, biggest where the blade points at angle `at`) */
    pitch(c = 0.12, cyc = 0, at = 0) { blades.forEach((b, i) => (b.pit.rotation.x = c + cyc * Math.cos(api.az(i) - at))); },
    /** flap(i => angle): tip up is positive */
    flap(fn) { blades.forEach((b, i) => (b.flap.rotation.z = fn(api.az(i), i))); },
    /** the whole disc leans: fwd > 0 nose down, side > 0 toward the pilot's right; the swashplate leans with it */
    lean(fwd = 0, side = 0) { tilt.rotation.set(side, 0, -fwd); swT.rotation.set(side * 1.3, 0, -fwd * 1.3); },
    /** collective lever, 0 down .. 1 up */
    lever(k) { collArm.rotation.z = 0.05 + 0.6 * k; },
    cyclic(fwd = 0, side = 0) { stick.rotation.set(side * 0.4, 0, -fwd * 0.4); },
    tint(i, c, glow = 0) { blades[i].m.color.set(c); blades[i].m.emissive.set(c); blades[i].m.emissiveIntensity = glow; },
    hub(v = new THREE.Vector3()) { return rotor.localToWorld(v.set(0, 0, 0)); },
  };
  api.parts(0); return api;
};
