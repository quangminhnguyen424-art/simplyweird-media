// The ONE controller of the video. Face = +z, up = +y. Gains parts and keeps them.
import {THREE, mesh, group, box, cyl, ball, ringGeo, tube} from '../../lib/core.js';
export const BLUE = 0x3f8fe0, DARK = 0x343150, INK2 = 0x2b2940, STEEL = 0xc3cad8, RED = 0xe2574c, YEL = 0xffd23f, GREEN = 0x35c26b, SKIN = 0xf2b98a;
const HALF = Math.PI / 2;
export const BTN = [0.74, 0.06], DPAD = [-0.8, 0.2], STICK = [-0.28, -0.24];

export const makePad = (scene) => {
  const root = group(scene), body = group(root);
  mesh(box(2.4, 1.2, 0.44, 0.2), BLUE, {parent: body});
  mesh(box(2.08, 0.9, 0.06, 0.03), 0x62adf2, {parent: body, p: [0, 0.02, 0.2], line: 0});
  /* grips: the motors live in here */
  const grips = [-1, 1].map((sx) => { const g = group(body, {p: [sx * 0.98, -0.42, -0.02], r: [0, 0, sx * 0.24]}); mesh(box(0.64, 1.15, 0.48, 0.24), BLUE, {parent: g, p: [0, -0.22, 0]}); return g; });
  /* the first button */
  const btn = group(body, {p: [BTN[0], BTN[1], 0.22]}); mesh(cyl(0.23, 0.23, 0.05, 28), DARK, {parent: btn, r: [HALF, 0, 0], line: 0});
  const cap = mesh(cyl(0.17, 0.18, 0.14, 28), RED, {parent: btn, p: [0, 0, 0.08], r: [HALF, 0, 0], line: 3});
  /* D-pad */
  const dpad = group(body, {p: [DPAD[0], DPAD[1], 0.22]}); mesh(cyl(0.33, 0.33, 0.04, 30), DARK, {parent: dpad, r: [HALF, 0, 0], line: 0});
  const cross = group(dpad, {p: [0, 0, 0.07]}); mesh(box(0.54, 0.18, 0.11, 0.03), INK2, {parent: cross, line: 3}); mesh(box(0.18, 0.54, 0.11, 0.03), INK2, {parent: cross, line: 3});
  /* analog stick */
  const stick = group(body, {p: [STICK[0], STICK[1], 0.2]}); mesh(cyl(0.29, 0.29, 0.05, 30), DARK, {parent: stick, r: [HALF, 0, 0], line: 0});
  const dz = mesh(ringGeo(0.33, 0.04, 40), GREEN, {parent: stick, p: [0, 0, 0.05], line: 0, glow: 1.2, shadow: false});
  const lever = group(stick); mesh(cyl(0.07, 0.09, 0.24, 14), INK2, {parent: lever, p: [0, 0, 0.13], r: [HALF, 0, 0], line: 0});
  mesh(cyl(0.21, 0.21, 0.08, 30), INK2, {parent: lever, p: [0, 0, 0.28], r: [HALF, 0, 0], line: 3}); mesh(cyl(0.15, 0.15, 0.02, 24), 0x4a4668, {parent: lever, p: [0, 0, 0.325], r: [HALF, 0, 0], line: 0});
  const hall = mesh(ringGeo(0.21, 0.035, 32), RED, {parent: lever, p: [0, 0, 0.28], line: 0, glow: 0.5, shadow: false});
  /* cable (until it goes wireless) and the wireless light */
  const cable = mesh(tube([[0, 0.55, 0], [0, 1.0, -0.05], [0.25, 1.7, -0.3], [0.1, 2.6, -0.9], [-0.2, 3.6, -2.2], [-0.3, 4.6, -4]], 0.045), DARK, {parent: root, line: 3});
  const plugB = mesh(box(0.22, 0.2, 0.2, 0.04), DARK, {parent: root, p: [0, 0.62, 0], line: 3});
  const led = mesh(ball(0.055, 12, 8), 0x7dff9a, {parent: body, p: [0, 0.4, 0.23], line: 0, glow: 2, shadow: false});
  /* the player's thumb: tip at the group origin */
  const thumb = group(body); { const f = group(thumb, {r: [2.15, 0, 0]}); mesh(cyl(0.17, 0.2, 1.5, 18), SKIN, {parent: f, p: [0, 0.75, 0]}); mesh(ball(0.17, 18, 12), SKIN, {parent: f, line: 3}); mesh(box(0.2, 0.22, 0.05, 0.04), 0xffe3cf, {parent: f, p: [0, 0.1, -0.15], line: 0}); }
  let stage = 0;
  const api = {root, body, grips, btn, cap, dpad, cross, stick, lever, dz, hall, cable, led, thumb,
    /** 0 one button + cable · 2 D-pad · 3 wireless · 4 grips with rumble motors · 5 analog stick · 9 dead zone · 11 Hall sensor */
    parts(n) {
      stage = n; dpad.visible = n >= 2; cable.visible = plugB.visible = n < 3; led.visible = n >= 3; grips.forEach((g) => { g.visible = n >= 4; g.scale.setScalar(1); });
      stick.visible = n >= 5; dz.visible = n >= 9; hall.visible = n >= 11; thumb.visible = false; api.press(0); api.rock(0, 0); api.tilt(0, 0); body.position.set(0, 0, 0); body.rotation.set(0, 0, 0); dpad.scale.setScalar(1); stick.scale.setScalar(1); led.scale.setScalar(1); dz.scale.setScalar(1); hall.scale.setScalar(1);
    },
    press(k) { cap.position.z = 0.08 - 0.07 * k; },
    rock(x, y) { cross.rotation.set(-y * 0.22, x * 0.22, 0); },
    tilt(x, y) { lever.rotation.set(-y * 0.5, x * 0.5, 0); },
    /** put the thumb tip on a spot of the face (pad units), lift = distance above it */
    thumbAt(x, y, lift = 0, z = 0.33) { thumb.visible = true; thumb.position.set(x, y, z + lift); },
    shake(t, amp = 0.05, f = 30) { body.position.set(Math.sin(t * f) * amp, Math.cos(t * f * 1.3) * amp * 0.7, 0); body.rotation.z = Math.sin(t * f * 0.9) * amp * 0.5; },
    get stage() { return stage; }};
  api.parts(0); return api;
};
