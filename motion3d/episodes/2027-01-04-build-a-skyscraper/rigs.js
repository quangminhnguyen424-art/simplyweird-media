// Cutaway props for the skyscraper film. Each rig is a group that a shot drops into a plain studio.
import {THREE, clamp, lerp, rnd, mesh, group, box, ball, cyl, arrow} from '../../lib/core.js';
import {worker} from '../2026-12-24-build-a-concrete-truck/sets.js';
import {STEEL, GLASS, CONC, SLAB, BRICK, DARK, RED, GRN, BLUE, link} from './tower.js';

const PI = Math.PI;
export const rigs = (keep) => {
  /* slice through an old brick tower: the lower the wall, the thicker it has to be */
  const wall = (() => {
    const g = keep(group(null)), NF = 16, H = 0.5, rows = [];
    for (let j = 0; j < NF; j++) { const th = lerp(1.0, 0.25, j / (NF - 1)), r = group(g, {p: [0, j * H, 0]});
      for (const s of [-1, 1]) mesh(box(th, H, 0.7, 0.03), j % 2 ? BRICK : 0xa8492f, {parent: r, p: [s * (2.1 - th / 2), H / 2, 0], line: 3});
      mesh(box(4.2 - 2 * th, 0.07, 0.6, 0.01), 0xc9a36a, {parent: r, p: [0, 0.04, 0], line: 2}); rows.push(r); }
    const ar = [-1, 1].map((s) => arrow(g, 1, RED, {t: 0.12, p: [s * 1.6, 0, 0.5], r: [0, 0, PI]}));
    const man = worker(g); man.scale.setScalar(0.5); man.position.set(-0.55, 0.08, 0.2); man.rotation.y = -0.5;
    return {g, man, set(n, push = 0) { rows.forEach((r, j) => (r.visible = j < n)); const top = Math.min(NF, Math.ceil(n)) * H; ar.forEach((m) => { m.visible = push > 0.05; m.position.y = top + 0.3 + 1.6 * push; m.scale.set(1, Math.max(0.05, 1.6 * push), 1); }); }};
  })();

  /* slice through the ground: soft soil over rock, a building base, and piles */
  const soil = (() => {
    const g = keep(group(null));
    mesh(box(11, 3.2, 0.6, 0.02), 0x7d8296, {parent: g, p: [0, -5.4, 0], line: 0}); mesh(box(11, 3.8, 0.6, 0.02), 0xb9854f, {parent: g, p: [0, -1.9, 0], line: 0}); mesh(box(11, 0.14, 0.64, 0.02), 0x7ccc62, {parent: g, p: [0, 0.05, 0], line: 0});
    for (let i = 0; i < 14; i++) mesh(ball(0.16 + rnd(i) * 0.16, 8, 6), 0x6a6f84, {parent: g, p: [-5 + rnd(i * 3) * 10, -4.2 - rnd(i * 7) * 2.4, 0.3], line: 0, shadow: false});
    for (let i = 0; i < 12; i++) mesh(ball(0.08 + rnd(i) * 0.1, 8, 6), 0xa3723f, {parent: g, p: [-5 + rnd(i * 5) * 10, -0.5 - rnd(i * 9) * 2.9, 0.3], line: 0, shadow: false});
    const b = group(g, {p: [0, 0, 0.45]}); mesh(box(3.2, 6.5, 0.9, 0.05), GLASS, {parent: b, p: [0, 3.5, 0], line: 4}); for (let i = 0; i < 9; i++) mesh(box(3.26, 0.08, 0.94, 0.01), SLAB, {parent: b, p: [0, 0.6 + i * 0.7, 0], line: 0});
    for (const s of [-1, 1]) mesh(box(0.14, 6.5, 0.94, 0.02), STEEL, {parent: b, p: [s * 1.6, 3.5, 0], line: 3}); mesh(box(3.8, 0.4, 1.1, 0.05), CONC, {parent: b, p: [0, 0.06, 0], line: 4});
    const piles = [-1.35, -0.45, 0.45, 1.35].map((x) => mesh(cyl(0.14, 0.14, 1, 12), CONC, {parent: b, p: [x, 0, 0.1], line: 3}));
    const grip = piles.map((p, i) => [-1, 1].map((s) => arrow(b, 0.5, GRN, {t: 0.06})));
    const down = arrow(g, 1.6, RED, {t: 0.14, p: [0, 9.2, 0.5], r: [0, 0, PI]});
    return {g, b, set(o) { b.position.y = -(o.sink || 0); b.rotation.z = o.tilt || 0; down.visible = !!o.push; down.position.y = 8.9 - (o.sink || 0) + 0.2 * Math.sin((o.push || 0) * 9);
      piles.forEach((p, i) => { const len = (o.len ? o.len[i % o.len.length] : 0); p.visible = len > 0.03; p.scale.y = Math.max(0.01, len); p.position.y = -0.1 - len / 2;
        grip[i].forEach((a, k) => { const s = k ? 1 : -1, on = (o.grip || 0) > 0.05 && len > 0.5 && len < 3.4; a.visible = on; a.position.set(p.position.x + s * 0.75, -0.3 - len * (0.3 + 0.4 * k), 0.15); a.rotation.z = s * PI / 2; a.scale.setScalar(clamp(o.grip || 0)); }); }); }};
  })();

  /* a sponge under a weight */
  const sponge = (() => {
    const g = keep(group(null)), sp = mesh(box(3, 1.4, 1.8, 0.2), 0xffd23f, {parent: g, line: 4}); for (let i = 0; i < 12; i++) mesh(ball(0.1 + rnd(i) * 0.08, 8, 6), 0xd9a81f, {parent: sp, p: [-1.3 + rnd(i * 3) * 2.6, -0.5 + rnd(i * 5), 0.9], line: 0, shadow: false});
    const w = mesh(box(1.6, 1.6, 1.4, 0.1), 0x8b93a7, {parent: g, line: 4}); mesh(box(0.9, 0.4, 0.05, 0.02), DARK, {parent: w, p: [0, 0, 0.71], line: 0});
    return {g, set(k, fall) { const sq = 1 - 0.55 * k; sp.scale.set(1 + 0.25 * k, sq, 1 + 0.1 * k); sp.position.y = 0.7 * sq; w.position.y = 1.4 * sq + 0.8 + fall; }};
  })();

  /* a ruler held at the bottom bends when you push its top */
  const ruler = (() => {
    const g = keep(group(null)), NS = 18, seg = [...Array(NS)].map((_, i) => { const m = mesh(box(0.9, 0.5, 0.08, 0.02), 0xffd23f, {parent: g, line: 3}); mesh(box(0.3 + (i % 2) * 0.2, 0.03, 0.02, 0.005), DARK, {parent: m, p: [-0.3 + (i % 2) * 0.1, 0, 0.05], line: 0}); return m; });
    mesh(box(2.4, 0.9, 1.2, 0.1), 0x8b93a7, {parent: g, p: [0, 0.45, 0], line: 4}); const push = arrow(g, 1.8, RED, {t: 0.13, r: [0, 0, -PI / 2]});
    return {g, set(bend, k) { seg.forEach((m, i) => { const u = (i + 0.5) / NS; m.position.set(bend * u * u, 0.9 + i * 0.5 + 0.25, 0); m.rotation.z = -Math.atan(2 * bend * u / (NS * 0.5)); }); push.visible = k > 0.05; push.position.set(bend - 2.6 - 0.3 * k, 0.9 + NS * 0.5 - 0.5, 0.2); push.scale.set(1, Math.max(0.05, k), 1); }};
  })();

  /* a zig-zag staircase that never ends */
  const stairs = (() => {
    const g = keep(group(null)), NFl = 7, W = 2.2, RISE = 1.1;
    for (let f = 0; f < NFl; f++) for (let s = 0; s < 7; s++) { const v = (s + 0.5) / 7, x = (f % 2 ? 1 - v : v) * W - W / 2; mesh(box(W / 7 + 0.03, 0.12, 0.9, 0.02), s % 2 ? 0xdfe5ef : 0xc7d0de, {parent: g, p: [x, (f + v) * RISE, 0], line: 3}); }
    for (let f = 0; f <= NFl; f++) mesh(box(0.5, 0.1, 0.9, 0.02), 0xb9bec9, {parent: g, p: [(f % 2 ? 1 : -1) * (W / 2 + 0.25), f * RISE - 0.02, 0], line: 3});
    mesh(box(W + 1.4, NFl * RISE + 1.5, 0.1, 0.02), 0x4a4f6a, {parent: g, p: [0, NFl * RISE / 2, -0.55], line: 0});
    return {g, at(u) { const f = Math.min(NFl - 1, Math.floor(u * NFl)), v = u * NFl - f; return [(f % 2 ? 1 - v : v) * W - W / 2, (f + v) * RISE + 0.06, 0.1, f % 2 ? -PI / 2 : PI / 2]; }};
  })();

  /* one floor from the inside: sprinklers, a desk, a hanging lamp */
  const room = (() => {
    const g = keep(group(null)), sh = group(g);
    mesh(box(7.4, 0.16, 3, 0.03), SLAB, {parent: sh, p: [0, -0.08, 0], line: 3}); mesh(box(7.4, 0.16, 3, 0.03), SLAB, {parent: sh, p: [0, 2.9, 0], line: 3}); mesh(box(7.4, 2.9, 0.1, 0.02), 0xbfe3f7, {parent: sh, p: [0, 1.41, -1.5], line: 0});
    for (let i = 0; i < 4; i++) mesh(box(0.1, 2.9, 0.14, 0.02), 0xeef0f5, {parent: sh, p: [-3 + i * 2, 1.41, -1.42], line: 0}); for (const s of [-1, 1]) mesh(box(0.2, 2.9, 0.2, 0.03), STEEL, {parent: sh, p: [s * 3.5, 1.41, 1.2], line: 3});
    const heads = [-2.2, 0, 2.2].map((x) => { const h = mesh(cyl(0.05, 0.05, 0.22, 8), 0xd94848, {parent: sh, p: [x, 2.72, 0.3], line: 3}); mesh(cyl(0.14, 0.14, 0.03, 12), 0xdfe5ef, {parent: h, p: [0, -0.12, 0], line: 2}); return h; });
    const pipe = mesh(cyl(0.05, 0.05, 6.4, 8), 0xd94848, {parent: sh, p: [0, 2.78, 0.3], r: [0, 0, PI / 2], line: 3});
    const drops = [...Array(36)].map((_, i) => mesh(ball(0.05, 6, 5), 0xbfe6ff, {parent: sh, line: 0, shadow: false}));
    const desk = group(sh, {p: [0.4, 0, 0.3]}); mesh(box(2.2, 0.1, 1, 0.03), 0xc9a36a, {parent: desk, p: [0, 0.9, 0], line: 3}); for (const s of [-1, 1]) mesh(box(0.1, 0.9, 0.8, 0.02), 0x8a5a3a, {parent: desk, p: [s * 1, 0.45, 0], line: 3});
    const cup = group(desk, {p: [0.55, 0.95, 0.2]}); mesh(cyl(0.13, 0.1, 0.24, 16), 0xffffff, {parent: cup, p: [0, 0.12, 0], line: 3}); const tea = mesh(cyl(0.11, 0.11, 0.02, 16), 0x6b3f22, {parent: cup, p: [0, 0.245, 0], line: 0});
    const lamp = group(sh, {p: [-1.6, 2.82, 0.3]}); mesh(cyl(0.012, 0.012, 0.9, 6), DARK, {parent: lamp, p: [0, -0.45, 0], line: 0}); mesh(cyl(0.08, 0.3, 0.28, 16), 0xff8a3d, {parent: lamp, p: [0, -1.0, 0], line: 3});
    const smoke = [...Array(8)].map((_, i) => mesh(ball(0.16 + rnd(i) * 0.12, 12, 8), 0xb4bacb, {parent: sh, line: 0, shadow: false}));
    return {g, sh, desk, cup, set(o) { sh.rotation.z = o.tilt || 0; desk.visible = lamp.visible = !o.fire; heads.forEach((h) => (h.visible = !!o.fire)); pipe.visible = !!o.fire; lamp.rotation.z = -(o.tilt || 0) * 5; tea.rotation.z = -(o.tilt || 0) * 6;
      drops.forEach((m, i) => { const on = o.spray !== undefined, u = on ? ((o.spray * 1.6 + rnd(i)) % 1) : 0, a = rnd(i * 3) * 6.28, r = 0.2 + rnd(i * 7) * 1.0; m.visible = on; m.position.set([-2.2, 0, 2.2][i % 3] + Math.cos(a) * r * u, 2.6 - 2.6 * u * u, 0.3 + Math.sin(a) * r * u * 0.7); });
      smoke.forEach((m, i) => { const on = o.smoke !== undefined, u = on ? clamp(1 - o.smoke * 0.6 - rnd(i) * 0.2, 0, 1) : 0; m.visible = on && u > 0.05; m.position.set(-1.5 + rnd(i * 3) * 3, 0.5 + rnd(i * 5) * 0.9 + 0.1 * Math.sin((o.smoke || 0) * 5 + i), 0.6 + rnd(i) * 0.5); m.scale.setScalar(u); }); }};
  })();

  /* big coffee cup: the coffee stays level while the building leans */
  const coffee = (() => {
    const g = keep(group(null)), tb = mesh(box(6, 0.3, 3, 0.05), 0xc9a36a, {parent: g, p: [0, -0.15, 0], line: 3}), cup = group(g);
    mesh(cyl(1.0, 0.8, 1.7, 32), 0xffffff, {parent: cup, p: [0, 0.85, 0], line: 4}); mesh(new THREE.TorusGeometry(0.42, 0.11, 10, 24, PI), 0xffffff, {parent: cup, p: [1.0, 0.9, 0], r: [0, 0, -PI / 2], line: 4});
    const tea = mesh(cyl(0.9, 0.9, 0.04, 32), 0x6b3f22, {parent: cup, p: [0, 1.71, 0], line: 0}); const rim = mesh(new THREE.TorusGeometry(0.95, 0.06, 8, 32), 0xffffff, {parent: cup, p: [0, 1.7, 0], r: [PI / 2, 0, 0], line: 3});
    return {g, set(lean) { g.rotation.z = lean; tea.rotation.z = -lean * 1.0; tea.scale.x = 1 / Math.cos(lean * 0.9); }};
  })();

  /* stair shaft: a fan pushes fresh air in, so smoke at the doors stays out */
  const shaft = (() => {
    const g = keep(group(null)); for (const s of [-1, 1]) for (let j = 0; j < 4; j++) mesh(box(0.3, 1.5, 1.4, 0.03), CONC, {parent: g, p: [s * 1.5, 0.75 + j * 2.4, 0], line: 3}); for (const s of [-1, 1]) for (let j = 0; j < 4; j++) mesh(box(0.3, 0.9, 1.4, 0.03), s < 0 ? CONC : 0x8a5a3a, {parent: g, p: [s * 1.5, 1.95 + j * 2.4, s < 0 ? 0 : 0], line: 3});
    mesh(box(3.3, 9.6, 0.1, 0.02), 0x4a4f6a, {parent: g, p: [0, 4.8, -0.7], line: 0});
    for (let f = 0; f < 8; f++) for (let s = 0; s < 5; s++) { const v = (s + 0.5) / 5; mesh(box(0.52, 0.1, 0.9, 0.02), 0xdfe5ef, {parent: g, p: [(f % 2 ? 1 - v : v) * 2.4 - 1.2, (f + v) * 1.2, -0.1], line: 2}); }
    const fan = group(g, {p: [0, 10.2, 0.2]}); mesh(box(2.2, 1.0, 1.4, 0.1), 0x2f6fd0, {parent: fan, line: 4}); const bl = group(fan, {p: [0, 0, 0.72]}); for (let k = 0; k < 4; k++) mesh(box(0.8, 0.2, 0.04, 0.02), 0xdfe5ef, {parent: bl, r: [0, 0, k * PI / 2], p: [0.38 * Math.cos(k * PI / 2), 0.38 * Math.sin(k * PI / 2), 0], line: 2});
    const air = [...Array(5)].map(() => arrow(g, 1.1, GRN, {t: 0.09, r: [0, 0, PI]})), out = [...Array(4)].map(() => arrow(g, 0.8, GRN, {t: 0.07, r: [0, 0, -PI / 2]}));
    const smoke = [...Array(12)].map((_, i) => mesh(ball(0.3 + rnd(i) * 0.25, 12, 8), 0x6f7488, {parent: g, line: 0, shadow: false}));
    return {g, set(t, on) { bl.rotation.z = t * 14 * on; air.forEach((m, i) => { m.visible = on > 0.1; m.position.set(-0.6 + (i % 3) * 0.6, 9.6 - ((t * 3 + i * 1.9) % 8.4), 0.55); m.scale.setScalar(on); });
      out.forEach((m, j) => { m.visible = on > 0.5; m.position.set(1.35 + 0.25 * Math.sin(t * 8 + j), 1.95 + j * 2.4, 0.5); });
      smoke.forEach((m, i) => { const j = i % 4, push = 1.2 * on; m.position.set(2.3 + push + rnd(i) * 1.6 + 0.15 * Math.sin(t * 3 + i), 1.6 + j * 2.4 + rnd(i * 3) * 0.9, 0.2 + rnd(i * 5) * 0.5); }); }};
  })();

  /* fire truck with a ladder */
  const truck = (() => {
    const g = keep(group(null)); mesh(box(2.6, 0.7, 1.0, 0.1), 0xd93636, {parent: g, p: [0, 0.65, 0], line: 4}); mesh(box(0.8, 0.6, 0.96, 0.12), 0xd93636, {parent: g, p: [0.95, 1.2, 0], line: 4}); mesh(box(0.5, 0.36, 0.98, 0.05), 0xbfe9ff, {parent: g, p: [1.05, 1.25, 0], line: 0});
    for (const x of [-0.85, 0.85]) for (const z of [-0.5, 0.5]) mesh(cyl(0.3, 0.3, 0.22, 16), DARK, {parent: g, p: [x, 0.3, z], r: [PI / 2, 0, 0], line: 3});
    const piv = group(g, {p: [-0.8, 1.05, 0]}), lad = group(piv); for (const z of [-0.2, 0.2]) mesh(box(1, 0.06, 0.06, 0.01), 0xdfe5ef, {parent: lad, p: [0.5, 0, z], line: 2}); for (let i = 0; i < 9; i++) mesh(box(0.03, 0.04, 0.4, 0.01), 0xdfe5ef, {parent: lad, p: [0.08 + i * 0.105, 0, 0], line: 0});
    return {g, tip: lad, set(ang, len) { piv.rotation.z = ang; lad.scale.x = Math.max(0.3, len); }};
  })();
  return {wall, soil, sponge, ruler, stairs, room, coffee, shaft, truck};
};
