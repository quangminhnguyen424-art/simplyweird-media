// The astronaut and the suit that grows around them. Faces +z. Origin = hips, about 3.6 tall.
import {THREE, mesh, group, box, ball, cyl, ringGeo, tube, toon, flat, lerp} from '../../lib/core.js';
const PI = Math.PI;
export const SKIN = 0xf2c9a0, UNDER = 0x4f7fd0, RUBBER = 0xe6a45a, WHITE = 0xf4f6fb, DARK = 0x23213a, GOLD = 0xffc533, PACK = 0xdfe4ee;
const cap = (r, len) => new THREE.CapsuleGeometry(r, len, 6, 16);

export const makeAstro = (parent) => {
  const root = group(parent), body = group(root);
  const own = (c, o) => toon(c, o).clone();
  const shellMats = [], shell = (geo, o) => { const m = mesh(geo, RUBBER, {...o, mat: own(RUBBER)}); shellMats.push(m.material); return m; };

  /* ---- the person in long underwear (always there, inside) ---- */
  const person = group(body);
  mesh(box(0.78, 1.15, 0.46, 0.2), UNDER, {parent: person, p: [0, 0.62, 0]});
  const head = group(body, {p: [0, 1.72, 0]});
  mesh(ball(0.36, 28, 20), SKIN, {parent: head});
  mesh(new THREE.SphereGeometry(0.375, 24, 12, 0, PI * 2, 0, PI * 0.42), 0x6b4a2f, {parent: head, r: [-0.25, 0, 0], line: 0});
  const eyes = [-0.13, 0.13].map((x) => { const e = group(head, {p: [x, 0.04, 0.33]}); mesh(ball(0.05, 12, 8), DARK, {parent: e, s: [1, 1.2, 0.5], line: 0, shadow: false}); return e; });
  const nose = mesh(ball(0.06, 12, 8), 0xe8b088, {parent: head, p: [0, -0.06, 0.36], line: 0, shadow: false, mat: own(0xe8b088)});
  const mouth = mesh(ball(0.07, 12, 8), 0x7a2f3a, {parent: head, p: [0, -0.2, 0.31], s: [1.3, 0.5, 0.4], line: 0, shadow: false});
  const tongue = mesh(ball(0.11, 14, 10), 0xff7f9c, {parent: head, p: [0, -0.26, 0.38], s: [1, 0.45, 1.2], line: 3, shadow: false});
  const sweat = [[-0.26, 0.12], [0.28, 0.02], [0.2, 0.24]].map(([x, y]) => mesh(ball(0.05, 10, 8), 0x9fe3ff, {parent: head, p: [x, y, 0.28], s: [0.8, 1.3, 0.8], line: 0, glow: 0.5, shadow: false}));
  const cheeks = mesh(ball(0.36, 28, 20), 0xff6b5a, {parent: head, s: [1.01, 1.01, 1.01], mat: own(0xff6b5a, {opacity: 0.0}), line: 0, shadow: false});
  const diaper = group(person, {p: [0, 0.08, 0]}); mesh(box(0.86, 0.5, 0.56, 0.2), 0xffffff, {parent: diaper}); mesh(box(0.3, 0.12, 0.03, 0.02), 0x9fd6ff, {parent: diaper, p: [0, 0.14, 0.29], line: 0});
  // cooling tubes
  const tubes = group(person), tubeMat = flat(0xbff3ff), tubeList = [];
  const ringT = (par, r, y, sy = 1) => { const m = mesh(ringGeo(r, 0.022, 24), 0xbff3ff, {parent: par, p: [0, y, 0], r: [PI / 2, 0, 0], s: [1, sy, 1], mat: tubeMat, line: 0, shadow: false}); tubeList.push(m); return m; };
  for (let i = 0; i < 6; i++) ringT(tubes, 0.42, 0.15 + i * 0.19, 0.62);
  const drops = [...Array(10)].map(() => mesh(ball(0.05, 8, 6), 0xffffff, {parent: tubes, mat: flat(0xffffff), line: 0, shadow: false}));

  /* ---- limbs: joints hold both the underwear limb and the suit shell ---- */
  const limb = (x, y, len, r, isArm) => {
    const j1 = group(body, {p: [x, y, 0]}), j2 = group(j1, {p: [0, -len, 0]});
    mesh(cap(r * 0.62, len - 0.1), UNDER, {parent: j1, p: [0, -len / 2, 0], line: 4}); mesh(cap(r * 0.58, len - 0.1), UNDER, {parent: j2, p: [0, -len / 2, 0], line: 4});
    const tb = group(j1), tb2 = group(j2); for (let i = 0; i < 3; i++) { ringT(tb, r * 0.66, -0.12 - i * 0.17).visible = true; ringT(tb2, r * 0.62, -0.12 - i * 0.17); }
    const bare = mesh(ball(r * 0.7, 14, 10), isArm ? SKIN : UNDER, {parent: j2, p: [0, -len, isArm ? 0 : 0.06], s: isArm ? [1, 1, 1] : [1, 0.7, 1.5], line: 4});
    const sh1 = shell(cap(r, len - 0.12), {parent: j1, p: [0, -len / 2, 0]}), sh2 = shell(cap(r * 0.95, len - 0.12), {parent: j2, p: [0, -len / 2, 0]});
    const end = isArm ? shell(ball(r * 1.15, 16, 12), {parent: j2, p: [0, -len - 0.05, 0]}) : shell(box(r * 2.3, 0.3, r * 3.4, 0.12), {parent: j2, p: [0, -len - 0.02, 0.1]});
    const pleats = group(j2); for (let i = -1; i <= 1; i++) mesh(ringGeo(r * 1.08, 0.05, 20), 0x9aa3b5, {parent: pleats, p: [0, i * 0.11, 0], r: [PI / 2, 0, 0], line: 3});
    const stripe = isArm ? null : mesh(ringGeo(r * 1.0, 0.045, 20), 0xe2473c, {parent: j1, p: [0, -len * 0.45, 0], r: [PI / 2, 0, 0], line: 0});
    return {j1, j2, sh: [sh1, sh2, end], pleats, stripe, tb: [tb, tb2], bare};
  };
  const aL = limb(-0.6, 1.12, 0.6, 0.2, true), aR = limb(0.6, 1.12, 0.6, 0.2, true), lL = limb(-0.24, 0.05, 0.72, 0.24, false), lR = limb(0.24, 0.05, 0.72, 0.24, false), limbs = [aL, aR, lL, lR];

  /* ---- 0: the naive bag ---- */
  const bag = group(body);
  const bagM = mesh(ball(1, 32, 24), 0xbfeaff, {parent: bag, p: [0, 0.55, 0], s: [1.15, 2.05, 0.95], mat: own(0xcfefff, {opacity: 0.32}), line: 0, shadow: false});
  mesh(box(0.05, 1.9, 0.03, 0.01), 0x5b6480, {parent: bag, p: [0, 0.0, 0.92], line: 0}); mesh(box(0.14, 0.2, 0.06, 0.03), 0xffd23f, {parent: bag, p: [0, 0.98, 0.9], line: 3});
  mesh(ringGeo(1.0, 0.03, 40), 0xffffff, {parent: bag, p: [0, 0.55, 0], s: [1.15, 2.05, 1], mat: flat(0xffffff, 0.7), line: 0, shadow: false});

  /* ---- 1: airtight suit ---- */
  const suit = group(body);
  const torso = shell(box(1.02, 1.3, 0.72, 0.26), {parent: suit, p: [0, 0.62, 0]});
  const neck = mesh(ringGeo(0.47, 0.07, 32), 0x9aa3b5, {parent: suit, p: [0, 1.36, 0], r: [PI / 2, 0, 0], line: 4});
  const helmet = mesh(ball(0.58, 32, 24), 0xdff4ff, {parent: suit, p: [0, 1.8, 0.02], mat: own(0xdff4ff, {opacity: 0.25}), line: 0, shadow: false});
  const helmRim = mesh(ringGeo(0.58, 0.022, 40), 0xffffff, {parent: suit, p: [0, 1.8, 0.02], mat: flat(0xffffff, 0.85), line: 0, shadow: false});
  const helmBack = mesh(new THREE.SphereGeometry(0.6, 28, 16, PI * 1.08, PI * 0.84), WHITE, {parent: suit, p: [0, 1.8, 0.02], mat: toon(WHITE, {side: THREE.DoubleSide}), line: 0});
  const shine = mesh(ball(0.07, 10, 8), 0xffffff, {parent: suit, p: [-0.28, 2.06, 0.42], s: [1.6, 0.8, 0.4], r: [0, 0, 0.6], mat: flat(0xffffff, 0.9), line: 0, shadow: false});
  /* ---- 4: white suit details ---- */
  const chest = group(suit, {p: [0, 0.8, 0.4]}); mesh(box(0.56, 0.4, 0.16, 0.05), 0xcfd6e4, {parent: chest}); [[-0.16, 0xe2473c], [0, 0xffd23f], [0.16, 0x35c26b]].forEach(([x, c]) => mesh(cyl(0.045, 0.045, 0.06, 12), c, {parent: chest, p: [x, 0.07, 0.1], r: [PI / 2, 0, 0], line: 3})); mesh(box(0.36, 0.08, 0.03, 0.01), DARK, {parent: chest, p: [0, -0.09, 0.09], line: 0});
  const patch = mesh(box(0.2, 0.14, 0.02, 0.01), 0x3f8fe0, {parent: aL.j1, p: [-0.2, -0.22, 0.02], r: [0, -PI / 2, 0], line: 3});
  /* ---- 5: backpack with the sublimator plate ---- */
  const pack = group(suit, {p: [0, 0.85, -0.58]}); mesh(box(1.06, 1.55, 0.5, 0.1), PACK, {parent: pack});
  const plate = mesh(box(0.5, 0.5, 0.06, 0.02), 0x8f99b0, {parent: pack, p: [0.54, 0.2, 0], r: [0, PI / 2, 0], line: 4}); for (let i = 0; i < 9; i++) mesh(cyl(0.03, 0.03, 0.02, 8), DARK, {parent: plate, p: [((i % 3) - 1) * 0.14, (Math.floor(i / 3) - 1) * 0.14, 0.035], r: [PI / 2, 0, 0], line: 0});
  mesh(tube([[0.3, 0.3, 0.2], [0.62, 0.2, 0.45], [0.42, -0.1, 0.78]], 0.04, 16), 0x7fb8ff, {parent: pack, line: 3}); mesh(tube([[-0.3, 0.3, 0.2], [-0.62, 0.2, 0.45], [-0.42, -0.1, 0.78]], 0.04, 16), 0xff8a8a, {parent: pack, line: 3});
  /* ---- 6: gold visor ---- */
  const visor = group(suit, {p: [0, 1.8, 0.02]});
  const visM = mesh(new THREE.SphereGeometry(0.62, 28, 16, PI * 0.08, PI * 0.84, PI * 0.2, PI * 0.5), GOLD, {parent: visor, mat: own(GOLD, {glow: 0.35, side: THREE.DoubleSide}), line: 0});
  mesh(ball(0.07, 10, 8), 0xffffff, {parent: visor, p: [-0.3, 0.22, 0.5], s: [1.8, 0.7, 0.4], r: [0, 0, 0.6], mat: flat(0xffffff, 0.9), line: 0, shadow: false});
  /* ---- 7: the foam block inside the helmet ---- */
  const block = mesh(box(0.16, 0.12, 0.12, 0.03), 0xff9ab0, {parent: suit, p: [0, 1.52, 0.44], line: 3});

  let stage = 0;
  const api = {root, body, head, eyes, nose, mouth, tongue, helmet, visor, block, pack, plate, bag, diaper, tubes, person, aL, aR, lL, lR, chest,
    /** n = how far the suit is built. under = true shows only the person in the cooling underwear. */
    parts(n, under = false) {
      stage = n; bag.visible = n === 0 && !under; suit.visible = n >= 1 && !under;
      limbs.forEach((l) => { l.sh.forEach((m) => (m.visible = n >= 1 && !under)); l.pleats.visible = n >= 3 && !under; if (l.stripe) l.stripe.visible = n >= 4 && !under; l.bare.visible = n < 1 || under; });
      shellMats.forEach((m) => m.color.set(n >= 4 ? WHITE : RUBBER)); chest.visible = patch.visible = n >= 4 && !under; helmBack.visible = n >= 4; pack.visible = n >= 5; visor.visible = n >= 6; block.visible = n >= 7;
      api.puff(n === 1 ? 1 : 0); api.under(under, false); tubeMat.color.set(0xbff3ff); drops.forEach((d) => (d.visible = false)); api.face('ok'); api.pose('rest'); api.visorUp(0); body.rotation.set(0, 0, 0); body.position.set(0, 0, 0); head.rotation.set(0, 0, 0); head.position.set(0, 1.72, 0);
    },
    /** k = 1: pumped tight like a balloon. */
    puff(k) { const s = 1 + 0.32 * k; limbs.forEach((l) => l.sh.forEach((m, i) => m.scale.set(i === 2 ? 1 + 0.15 * k : s, 1, i === 2 ? 1 + 0.15 * k : s))); torso.scale.set(1 + 0.18 * k, 1 + 0.05 * k, 1 + 0.3 * k); },
    under(on, diap = false) { tubes.visible = on; limbs.forEach((l) => l.tb.forEach((g) => (g.visible = on))); diaper.visible = on && diap; },
    /** Little white dots run along the tubes. */
    flow(t) { drops.forEach((d, i) => { const u = (t * 0.6 + i / drops.length) % 1, a = u * PI * 2 * 3, y = 0.15 + u * 0.95; d.visible = tubes.visible; d.position.set(Math.cos(a) * 0.42, y, Math.sin(a) * 0.42 * 0.62); }); },
    face(kind, t = 0) {
      tongue.visible = kind === 'tongue'; sweat.forEach((s, i) => { s.visible = kind === 'hot'; s.position.y = [0.12, 0.02, 0.24][i] - ((t * 0.5 + i * 0.3) % 0.4); }); cheeks.material.opacity = kind === 'hot' ? 0.45 : 0; cheeks.visible = kind === 'hot';
      mouth.scale.set(...(kind === 'ok' ? [1.3, 0.5, 0.4] : kind === 'happy' ? [1.6, 0.9, 0.4] : kind === 'tongue' ? [1.5, 1.3, 0.4] : kind === 'squint' ? [0.9, 0.35, 0.4] : [1.1, 1.1, 0.4]));
      eyes.forEach((e) => e.scale.set(1, kind === 'squint' ? 0.25 : kind === 'wow' || kind === 'tongue' ? 1.5 : 1, 1)); nose.material.color.set(kind === 'itch' ? 0xff5a4a : 0xe8b088); nose.scale.setScalar(kind === 'itch' ? 1.25 + 0.2 * Math.sin(t * 20) : 1);
    },
    blink(t) { if ((t % 3.1) < 0.12) eyes.forEach((e) => (e.scale.y = 0.15)); },
    /** Arms: [shoulder z-rot, elbow z-rot] for left and right; legs spread. */
    arms(l1, l2, r1, r2, fwdL = 0, fwdR = 0) { aL.j1.rotation.set(fwdL, 0, -l1); aL.j2.rotation.set(0, 0, -l2); aR.j1.rotation.set(fwdR, 0, r1); aR.j2.rotation.set(0, 0, r2); },
    legs(sp, kneeL = 0, kneeR = 0) { lL.j1.rotation.set(0, 0, -sp); lR.j1.rotation.set(0, 0, sp); lL.j2.rotation.set(kneeL, 0, 0); lR.j2.rotation.set(kneeR, 0, 0); },
    pose(name, t = 0) {
      if (name === 'rest') { api.arms(0.22, 0.15, 0.22, 0.15); api.legs(0.06); }
      else if (name === 'star') { api.arms(1.15, 0, 1.15, 0); api.legs(0.38); }
      else if (name === 'float') { api.arms(0.55 + 0.08 * Math.sin(t * 1.3), 0.5, 0.6 + 0.08 * Math.sin(t * 1.1 + 1), 0.45); api.legs(0.16, 0.25 + 0.1 * Math.sin(t), 0.1); }
      else if (name === 'wave') { api.arms(0.3, 0.2, 2.3, 0.5 + 0.4 * Math.sin(t * 9)); api.legs(0.1); }
      else if (name === 'cheer') { api.arms(2.5, 0.2, 2.5, 0.2); api.legs(0.2); }
    },
    visorUp(k) { visor.rotation.x = -1.25 * k; },
    tint(c) { shellMats.forEach((m) => m.color.set(c)); },
    tubeColor(c) { tubeMat.color.set(c); },
  };
  api.parts(0);
  return api;
};
