// The ONE smartwatch of the video. Screen faces +z, straps run along y, the arm (when worn) runs along x.
import {THREE, mesh, group, box, cyl, ball, ringGeo} from '../../lib/core.js';
export const ORANGE = 0xff8a3d, CASE = 0x3a3852, INK2 = 0x23212f, SKIN = 0xf2b98a, GREEN = 0x35e06b, COPPER = 0xd98a4a, GOLD = 0xffc93f, STEEL = 0xc3cad8;
const HALF = Math.PI / 2;

export const makeWatch = (scene) => {
  const root = group(scene), head = group(root);
  mesh(box(1.3, 1.5, 0.4, 0.26), CASE, {parent: head});
  mesh(box(1.08, 1.28, 0.05, 0.02), INK2, {parent: head, p: [0, 0, 0.19], line: 0});
  /* the lit watch face */
  const face = group(head, {p: [0, 0, 0.225]});
  mesh(box(1.04, 1.24, 0.01, 0.005), 0x2f6fe0, {parent: face, line: 0, glow: 0.9, shadow: false});
  mesh(ringGeo(0.34, 0.035, 40), 0xffffff, {parent: face, p: [0, 0.12, 0.012], line: 0, glow: 1, shadow: false});
  mesh(box(0.05, 0.24, 0.02, 0.01), 0xffffff, {parent: face, p: [0, 0.23, 0.014], line: 0, glow: 1, shadow: false});
  mesh(box(0.2, 0.05, 0.02, 0.01), 0xffd23f, {parent: face, p: [0.09, 0.12, 0.014], line: 0, glow: 1, shadow: false});
  mesh(box(0.5, 0.09, 0.02, 0.02), 0x7dff9a, {parent: face, p: [0, -0.42, 0.012], line: 0, glow: 1, shadow: false});
  /* alarm face (fall alert) */
  const alarm = group(head, {p: [0, 0, 0.232]}); mesh(box(1.04, 1.24, 0.01, 0.005), 0xe2574c, {parent: alarm, line: 0, glow: 1, shadow: false});
  mesh(box(0.12, 0.5, 0.02, 0.03), 0xffffff, {parent: alarm, p: [0, 0.12, 0.012], line: 0, glow: 1, shadow: false}); mesh(box(0.13, 0.13, 0.02, 0.03), 0xffffff, {parent: alarm, p: [0, -0.3, 0.012], line: 0, glow: 1, shadow: false});
  mesh(cyl(0.11, 0.11, 0.14, 16), ORANGE, {parent: head, p: [0.69, 0.3, 0], r: [0, 0, HALF], line: 3});
  const slots = [0.13, -0.13].map((y) => mesh(box(0.05, 0.17, 0.16, 0.02), INK2, {parent: head, p: [-0.655, y - 0.2, 0], line: 0}));
  const port = mesh(box(0.36, 0.06, 0.17, 0.03), INK2, {parent: head, p: [0, -0.755, 0], line: 0});
  /* the back: sensor dome, charging coil, green light, light detector */
  const back = group(head, {p: [0, 0, -0.2]});
  mesh(cyl(0.5, 0.46, 0.07, 36), 0x55526e, {parent: back, p: [0, 0, -0.03], r: [HALF, 0, 0], line: 3});
  const coil = mesh(ringGeo(0.36, 0.045, 40), COPPER, {parent: back, p: [0, 0, -0.07], line: 0, glow: 0.3});
  const led = group(back, {p: [-0.13, 0, -0.085]}); mesh(box(0.16, 0.16, 0.05, 0.03), 0x1f7a44, {parent: led, line: 2});
  const ledOn = mesh(box(0.16, 0.16, 0.05, 0.03), GREEN, {parent: led, p: [0, 0, -0.005], line: 0, glow: 2.4, shadow: false});
  const halo = mesh(ringGeo(0.17, 0.028, 32), 0x8dffb0, {parent: led, p: [0, 0, -0.01], line: 0, glow: 2, shadow: false});
  const pd = group(back, {p: [0.13, 0, -0.085]}); mesh(box(0.2, 0.2, 0.04, 0.03), GOLD, {parent: pd, line: 2}); mesh(box(0.13, 0.13, 0.05, 0.02), 0x15131f, {parent: pd, p: [0, 0, -0.005], line: 0});
  /* straps lying open (off the wrist) */
  const flat = group(root);
  mesh(box(0.92, 1.5, 0.1, 0.05), ORANGE, {parent: flat, p: [0, 1.4, -0.3], r: [-0.3, 0, 0]}); mesh(box(0.92, 1.5, 0.1, 0.05), ORANGE, {parent: flat, p: [0, -1.4, -0.3], r: [0.3, 0, 0]});
  /* worn: band around the wrist and the arm (hand toward +x) */
  const worn = group(root, {p: [0, 0, -0.74]});
  const band = mesh(ringGeo(0.62, 0.06, 48), ORANGE, {parent: worn, r: [0, HALF, 0], s: [1, 1, 7]});
  const arm = group(worn);
  mesh(cyl(0.6, 0.5, 5, 28), SKIN, {parent: arm, p: [-2.2, 0, 0], r: [0, 0, HALF]}); mesh(cyl(0.5, 0.47, 1, 24), SKIN, {parent: arm, p: [0.6, 0, 0], r: [0, 0, HALF], line: 0});
  mesh(ball(0.62, 22, 14), SKIN, {parent: arm, p: [1.5, 0, 0], s: [1.2, 0.95, 0.5]}); mesh(ball(0.22, 14, 10), SKIN, {parent: arm, p: [1.15, 0.62, 0.05], s: [1.5, 0.8, 0.8]});
  mesh(cyl(0.68, 0.64, 1.8, 28), 0x3f8fe0, {parent: arm, p: [-3.9, 0, 0], r: [0, 0, HALF]});
  const tat = group(arm, {p: [-1.5, 0, 0.56]}); for (const a of [0, 0.8, -0.8]) mesh(box(0.9, 0.16, 0.04, 0.03), 0x2b3a6b, {parent: tat, r: [0, 0, a], line: 0}); mesh(ringGeo(0.3, 0.07, 24), 0x2b3a6b, {parent: tat, line: 0});
  const api = {root, head, face, alarm, back, coil, led, pd, port, slots, flat, worn, band, arm, tat,
    /** 0 bare (port, no sensors) · 3 green light · 5 light detector · 7 charging coil, port gone */
    parts(n) { port.visible = n < 7; coil.visible = n >= 7; led.visible = n >= 3; pd.visible = n >= 5; api.screen(1); api.green(0); api.wear(false); tat.visible = false; alarm.visible = false; head.position.set(0, 0, 0); head.rotation.set(0, 0, 0); led.scale.setScalar(1); pd.scale.setScalar(1); coil.scale.setScalar(1); },
    screen(k) { face.visible = k > 0.05; },
    green(k) { ledOn.visible = halo.visible = k > 0.02; halo.scale.setScalar(0.75 + k * 0.45); },
    wear(on, withArm = on) { flat.visible = !on; worn.visible = on; arm.visible = withArm; }};
  api.parts(0); return api;
};
