// The bomb technician and the suit that grows around them. Faces +z. Origin = ground under the feet, about 3.7 tall.
import {THREE, mesh, group, box, ball, cyl, ringGeo, toon, flat} from '../../lib/core.js';
const PI = Math.PI;
export const SKIN = 0xf2c9a0, SHIRT = 0x4f7fd0, OLIVE = 0x6f7d45, OLIVE2 = 0x55633a, PLATE = 0x3f4a35, PILLOW = 0xfdf6e6, DARK = 0x23213a, ICE = 0xbff3ff;
const cap = (r, len) => new THREE.CapsuleGeometry(r, len, 6, 16);

/**
 * parts(n): 0 = pillows and a cooking pot, 1 = fabric suit + helmet, 2 = hard plates, 3 = collar, 4 = spine guard, 5 = helmet fan.
 * The hands are bare skin at every stage: that is the point of the film.
 */
export const makeTech = (parent) => {
  const root = group(parent), body = group(root, {p: [0, 1.5, 0]});
  const own = (c, o) => toon(c, o).clone();

  /* ---- the person ---- */
  const person = group(body);
  mesh(box(0.8, 1.15, 0.48, 0.2), SHIRT, {parent: person, p: [0, 0.62, 0]});
  const head = group(body, {p: [0, 1.74, 0]});
  mesh(ball(0.38, 28, 20), SKIN, {parent: head});
  mesh(new THREE.SphereGeometry(0.395, 24, 12, 0, PI * 2, 0, PI * 0.42), 0x4a3524, {parent: head, r: [-0.25, 0, 0], line: 0});
  const eyes = [-0.14, 0.14].map((x) => { const e = group(head, {p: [x, 0.04, 0.35]}); mesh(ball(0.055, 12, 8), DARK, {parent: e, s: [1, 1.2, 0.5], line: 0, shadow: false}); return e; });
  mesh(ball(0.065, 12, 8), 0xe8b088, {parent: head, p: [0, -0.06, 0.38], line: 0, shadow: false});
  const mouth = mesh(ball(0.07, 12, 8), 0x7a2f3a, {parent: head, p: [0, -0.2, 0.33], s: [1.3, 0.5, 0.4], line: 0, shadow: false});
  const sweat = [[-0.27, 0.12], [0.29, 0.02], [0.2, 0.24]].map(([x, y]) => mesh(ball(0.05, 10, 8), 0x9fe3ff, {parent: head, p: [x, y, 0.3], s: [0.8, 1.3, 0.8], line: 0, glow: 0.5, shadow: false}));
  const cheeks = mesh(ball(0.38, 28, 20), 0xff6b5a, {parent: head, s: [1.01, 1.01, 1.01], mat: own(0xff6b5a, {opacity: 0}), line: 0, shadow: false});
  /* cooling vest: thin tubes on the shirt */
  const tubes = group(person), tubeMat = flat(ICE);
  for (let i = 0; i < 6; i++) mesh(ringGeo(0.43, 0.025, 24), ICE, {parent: tubes, p: [0, 0.15 + i * 0.19, 0], r: [PI / 2, 0, 0], s: [1, 0.64, 1], mat: tubeMat, line: 0, shadow: false});
  const pump = group(tubes, {p: [0.3, 0.2, -0.3]}); mesh(box(0.3, 0.36, 0.2, 0.05), 0x8fa0b8, {parent: pump}); mesh(box(0.2, 0.12, 0.06, 0.02), 0x7fd0ff, {parent: pump, p: [0, 0.06, -0.11], line: 0, glow: 0.4});
  const drops = [...Array(10)].map(() => mesh(ball(0.05, 8, 6), 0xffffff, {parent: tubes, mat: flat(0xffffff), line: 0, shadow: false}));

  /* ---- limbs ---- */
  const shells = [], pads = [];
  const limb = (x, y, len, r, isArm) => {
    const j1 = group(body, {p: [x, y, 0]}), j2 = group(j1, {p: [0, -len, 0]});
    mesh(cap(r * 0.62, len - 0.1), isArm ? SKIN : 0x3d4a6b, {parent: j1, p: [0, -len / 2, 0], line: 4}); mesh(cap(r * 0.58, len - 0.1), isArm ? SKIN : 0x3d4a6b, {parent: j2, p: [0, -len / 2, 0], line: 4});
    shells.push(mesh(cap(r, len - 0.12), OLIVE, {parent: j1, p: [0, -len / 2, 0]}), mesh(cap(r * 0.95, len - 0.12), OLIVE, {parent: j2, p: [0, -len / 2, 0]}));
    pads.push(mesh(cap(r * 1.25, len - 0.3), PILLOW, {parent: j1, p: [0, -len / 2, 0]}), mesh(cap(r * 1.2, len - 0.3), PILLOW, {parent: j2, p: [0, -len / 2, 0]}));
    let hand = null, glove = null, cuff = null;
    if (isArm) {
      hand = group(j2, {p: [0, -len - 0.02, 0]}); mesh(ball(r * 0.78, 14, 10), SKIN, {parent: hand, s: [1, 1.1, 0.8], line: 4});
      for (let i = 0; i < 4; i++) mesh(cap(0.035, 0.09), SKIN, {parent: hand, p: [(i - 1.5) * 0.07, -0.19, 0.02], line: 3}); mesh(cap(0.038, 0.07), SKIN, {parent: hand, p: [x < 0 ? 0.16 : -0.16, -0.04, 0.06], r: [0, 0, x < 0 ? 0.9 : -0.9], line: 3});
      glove = mesh(ball(r * 1.5, 16, 12), PLATE, {parent: j2, p: [0, -len - 0.1, 0], s: [1, 1.15, 0.9]});
      cuff = mesh(cyl(r * 1.08, r * 1.08, 0.12, 20), OLIVE2, {parent: j2, p: [0, -len + 0.12, 0], line: 3});
    } else shells.push(mesh(box(r * 2.4, 0.32, r * 3.6, 0.12), DARK, {parent: j2, p: [0, -len - 0.02, 0.1]}));
    return {j1, j2, hand, glove, cuff};
  };
  const aL = limb(-0.62, 1.12, 0.6, 0.2, true), aR = limb(0.62, 1.12, 0.6, 0.2, true), lL = limb(-0.24, 0.05, 0.72, 0.24, false), lR = limb(0.24, 0.05, 0.72, 0.24, false);
  const shoes = [lL, lR].map((l) => mesh(box(0.4, 0.26, 0.7, 0.1), 0x8a5a3c, {parent: l.j2, p: [0, -0.72, 0.1]}));

  /* ---- 0: pillows, rope and a cooking pot ---- */
  const naive = group(body);
  mesh(box(1.25, 1.3, 0.5, 0.24), PILLOW, {parent: naive, p: [0, 0.62, 0.34]}); mesh(box(1.25, 1.3, 0.5, 0.24), 0xf3e6c8, {parent: naive, p: [0, 0.62, -0.34]});
  for (const y of [0.3, 0.95]) mesh(ringGeo(0.62, 0.04, 28), 0xb5894f, {parent: naive, p: [0, y, 0], r: [PI / 2, 0, 0], s: [1, 0.95, 1], line: 3});
  const pot = group(naive, {p: [0, 2.06, 0]}); mesh(cyl(0.46, 0.44, 0.44, 28), 0xaab3c2, {parent: pot}); for (const s of [1, -1]) mesh(box(0.22, 0.06, 0.14, 0.02), DARK, {parent: pot, p: [0.55 * s, 0.1, 0]});

  /* ---- 1: fabric suit + helmet with a clear visor ---- */
  const suit = group(body);
  shells.push(mesh(box(1.06, 1.34, 0.74, 0.26), OLIVE, {parent: suit, p: [0, 0.62, 0]}), mesh(box(0.98, 0.5, 0.7, 0.2), OLIVE2, {parent: suit, p: [0, -0.02, 0]}));
  const helmet = group(suit, {p: [0, 1.8, 0]});
  mesh(new THREE.SphereGeometry(0.6, 32, 20, 0, PI * 2, 0, PI * 0.3), OLIVE2, {parent: helmet, mat: toon(OLIVE2, {side: THREE.DoubleSide})});
  mesh(new THREE.SphereGeometry(0.6, 28, 16, PI * 0.95, PI * 1.1, PI * 0.28, PI * 0.5), OLIVE2, {parent: helmet, mat: toon(OLIVE2, {side: THREE.DoubleSide}), line: 0});
  const visor = mesh(new THREE.SphereGeometry(0.585, 28, 16, PI * 0.1, PI * 0.8, PI * 0.28, PI * 0.42), 0xdff4ff, {parent: helmet, mat: own(0xdff4ff, {opacity: 0.28, side: THREE.DoubleSide}), line: 0, shadow: false});
  mesh(ball(0.06, 10, 8), 0xffffff, {parent: helmet, p: [-0.26, 0.2, 0.5], s: [1.7, 0.7, 0.4], r: [0, 0, 0.6], mat: flat(0xffffff, 0.9), line: 0, shadow: false});
  /* ---- 2: hard plates ---- */
  const plates = group(suit);
  const chest = mesh(box(0.96, 0.86, 0.2, 0.08), PLATE, {parent: plates, p: [0, 0.82, 0.42]}); mesh(box(0.6, 0.12, 0.04, 0.02), 0x566349, {parent: chest, p: [0, 0.2, 0.11], line: 0});
  const groin = mesh(box(0.7, 0.5, 0.18, 0.08), PLATE, {parent: plates, p: [0, 0.08, 0.4]});
  const thigh = [lL, lR].map((l) => mesh(box(0.4, 0.5, 0.14, 0.06), PLATE, {parent: l.j1, p: [0, -0.34, 0.24]}));
  /* ---- 3: tall collar ---- */
  const collar = mesh(new THREE.CylinderGeometry(0.68, 0.56, 0.46, 28, 1, true, 0.75, PI * 2 - 1.5), PLATE, {parent: suit, p: [0, 1.4, 0.02], mat: toon(PLATE, {side: THREE.DoubleSide})});
  const chin = mesh(box(0.62, 0.34, 0.16, 0.07), PLATE, {parent: suit, p: [0, 1.27, 0.56], r: [-0.25, 0, 0]});
  /* ---- 4: spine guard ---- */
  const spine = group(suit, {p: [0, 0, -0.42]}); for (let i = 0; i < 6; i++) mesh(box(0.34 - (i === 5 ? 0.06 : 0), 0.2, 0.16, 0.05), i % 2 ? 0x566349 : PLATE, {parent: spine, p: [0, 0.05 + i * 0.23, 0]});
  mesh(box(0.5, 0.36, 0.14, 0.08), 0x566349, {parent: spine, p: [0, 1.62, 0.04]});
  /* ---- 5: helmet fan ---- */
  const fan = group(helmet, {p: [0.54, 0.16, 0.2], r: [0, 1.15, 0]}); mesh(cyl(0.16, 0.16, 0.1, 20), DARK, {parent: fan, r: [PI / 2, 0, 0]}); const blades = group(fan, {p: [0, 0, 0.06]}); for (let i = 0; i < 3; i++) mesh(box(0.24, 0.07, 0.02, 0.01), 0xffd23f, {parent: blades, r: [0, 0, i * PI / 3], line: 0, shadow: false});

  const api = {root, body, head, person, pads, shoes, helmet, visor, chest, groin, collar, chin, spine, fan, pot, naive, tubes, pump, aL, aR, lL, lR, plates,
    parts(n, under = false) {
      naive.visible = n === 0 && !under; pads.forEach((p) => (p.visible = n === 0 && !under)); suit.visible = n >= 1 && !under; shells.forEach((m) => (m.visible = n >= 1 && !under));
      plates.visible = n >= 2; thigh.forEach((m) => (m.visible = n >= 2 && !under)); collar.visible = chin.visible = n >= 3; spine.visible = n >= 4; fan.visible = n >= 5; shoes.forEach((s) => (s.visible = n < 1 || under));
      [aL, aR].forEach((a) => { a.cuff.visible = n >= 1 && !under; a.glove.visible = false; a.hand.visible = true; a.hand.scale.setScalar(1); });
      api.cool(under); api.face('ok'); api.fog(0); api.arms(0.22, 0.15, 0.22, 0.15); api.legs(0.06); body.rotation.set(0, 0, 0); body.position.set(0, 1.5, 0); head.rotation.set(0, 0, 0); helmet.position.set(0, 1.8, 0); chest.position.set(0, 0.82, 0.42); chest.rotation.set(0, 0, 0);
    },
    cool(on) { tubes.visible = on; drops.forEach((d) => (d.visible = false)); },
    flow(t) { drops.forEach((d, i) => { const u = (t * 0.6 + i / drops.length) % 1, a = u * PI * 6; d.visible = tubes.visible; d.position.set(Math.cos(a) * 0.43, 0.15 + u * 0.95, Math.sin(a) * 0.43 * 0.64); }); },
    gloves(on) { [aL, aR].forEach((a) => { a.glove.visible = on; a.hand.visible = !on; }); },
    fog(k) { visor.material.opacity = 0.28 + 0.62 * k; visor.material.color.set(k > 0.02 ? 0xf2f6fa : 0xdff4ff); },
    spin(t) { blades.rotation.z = t * 30; },
    face(kind, t = 0) {
      sweat.forEach((s, i) => { s.visible = kind === 'hot'; s.position.y = [0.12, 0.02, 0.24][i] - ((t * 0.5 + i * 0.3) % 0.4); }); cheeks.material.opacity = kind === 'hot' ? 0.45 : 0; cheeks.visible = kind === 'hot';
      mouth.scale.set(...(kind === 'ok' ? [1.3, 0.5, 0.4] : kind === 'happy' ? [1.6, 0.9, 0.4] : kind === 'squint' ? [0.9, 0.35, 0.4] : [1.1, 1.1, 0.4]));
      eyes.forEach((e) => e.scale.set(1, kind === 'squint' ? 0.25 : kind === 'wow' || kind === 'hot' ? 1.45 : 1, 1));
    },
    blink(t) { if ((t % 3.1) < 0.12) eyes.forEach((e) => (e.scale.y = 0.15)); },
    /** Arms: [shoulder z-rot, elbow z-rot] left and right, then how far each swings forward. */
    arms(l1, l2, r1, r2, fwdL = 0, fwdR = 0) { aL.j1.rotation.set(-fwdL, 0, -l1); aL.j2.rotation.set(0, 0, -l2); aR.j1.rotation.set(-fwdR, 0, r1); aR.j2.rotation.set(0, 0, r2); },
    legs(sp, kneeL = 0, kneeR = 0) { lL.j1.rotation.set(0, 0, -sp); lR.j1.rotation.set(0, 0, sp); lL.j2.rotation.set(kneeL, 0, 0); lR.j2.rotation.set(kneeR, 0, 0); },
    /** Heavy waddle. ph = phase, amp 0..1. */
    walk(ph, amp = 1) { const s = Math.sin(ph) * 0.5 * amp; lL.j1.rotation.set(-s, 0, -0.06); lR.j1.rotation.set(s, 0, 0.06); lL.j2.rotation.set(Math.max(0, -s) * 0.8, 0, 0); lR.j2.rotation.set(Math.max(0, s) * 0.8, 0, 0); aL.j1.rotation.x = -s * 0.6; aR.j1.rotation.x = s * 0.6; body.position.y = 1.5 + Math.abs(Math.cos(ph)) * 0.06 * amp; body.rotation.z = Math.sin(ph) * 0.05 * amp; },
  };
  api.parts(0);
  return api;
};
