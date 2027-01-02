// Cel-shaded versions of the channel's two characters: "you" (pink hard hat) and Gus (orange beanie).
// Both stand on y=0, face +z, about 3.6 units tall at the default scale.
import {THREE, mesh, group, box, cyl, ball, ringGeo, tube, toon, flat, clamp, lerp, paint} from './core.js';

const SK = 0xe3b184, NAVY = 0x2c3a72, PINK = 0xff4f92, WHITE = 0xf7f5f2, BLACK = 0x17142a;
const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 6, 18);
const DOWN = new THREE.Vector3(0, -1, 0);

/** Shoulder + stretchy arm + mitten hand. reach(worldPoint) points it there; swing(x, z) poses it by angle. */
const arm = (parent, s, y, sleeve, skin, longSleeve) => {
  const a = group(parent, {p: [s * 0.29, y, 0]}); const fore = group(a);
  mesh(cap(0.075, 0.2), longSleeve ? sleeve : skin, {parent: fore, p: [0, -0.17, 0], line: 4});
  if (!longSleeve) mesh(cap(0.095, 0.05), sleeve, {parent: a, p: [0, -0.05, 0], line: 4}); else mesh(cap(0.092, 0.05), sleeve, {parent: a, p: [0, -0.04, 0], line: 0});
  const hand = group(a, {p: [0, -0.34, 0]}); const palm = mesh(ball(0.095, 20, 14), skin, {parent: hand, line: 4}); mesh(cap(0.032, 0.05), skin, {parent: hand, p: [-s * 0.07, 0.03, 0.05], r: [0.5, 0, s * 0.7], line: 3});
  a.rotation.order = 'ZXY';
  const u = {hand, palm, len(l) { fore.scale.y = l / 0.34; hand.position.y = -l; },
    swing(x = 0, z = 0.28) { u.len(0.34); a.quaternion.identity(); a.rotation.set(x, 0, s * z); },
    reach(w, max = 0.62) { a.parent.updateWorldMatrix(true, false); const v = a.parent.worldToLocal(w.clone ? w.clone() : new THREE.Vector3(...w)).sub(a.position), l = v.length(); a.quaternion.setFromUnitVectors(DOWN, v.normalize()); u.len(clamp(l, 0.2, max)); }};
  a.userData = u; return a;
};
/** Eyes, brows and mouth. mood(o): wide, look:[x,y], brow (raise), tilt (+ worried, - angry), mouth: smile|flat|o|sad|grit, lid 0..1 */
const face = (head, o) => {
  const g = group(head), eyes = [-1, 1].map((s) => { const e = group(g, {p: [s * o.ex, o.ey, 0.262]}); const w = mesh(ball(o.er, 24, 16), 0xffffff, {parent: e, s: [0.92, 1.1, 0.2], line: 3, shadow: false, receive: false, glow: 0.3}); const p = group(e, {p: [0, 0, o.er * 0.2]}); mesh(ball(o.er * 0.62, 20, 14), BLACK, {parent: p, s: [0.95, 1.1, 0.12], line: 0, shadow: false}); mesh(ball(o.er * 0.2, 12, 8), 0xffffff, {parent: p, p: [o.er * 0.2, o.er * 0.24, o.er * 0.1], s: [1, 1, 0.3], line: 0, shadow: false, glow: 1}); return {e, w, p}; });
  const brows = [-1, 1].map((s) => { const b = group(g, {p: [s * o.ex, o.ey + o.er * 1.55, 0.275]}); mesh(cap(o.bt, o.bw), o.bc, {parent: b, r: [0, 0, Math.PI / 2], line: o.bt > 0.02 ? 3 : 0, shadow: false}); return b; });
  const lids = o.lids ? [-1, 1].map((s) => mesh(new THREE.SphereGeometry(o.er * 1.08, 20, 10, 0, 6.3, 0, 1.25), SK, {parent: g, p: [s * o.ex, o.ey, 0.262], s: [0.94, 1.12, 0.3], line: 3, shadow: false})) : [];
  const m = {}, dark = 0x3a1420, y = o.my, z = 0.268;
  if (o.mouth) {
    const arc = (r, a, ry) => { const h = group(g, {p: [0, y, z], r: [0, 0, ry]}); mesh(new THREE.TorusGeometry(r, 0.014, 8, 24, a), dark, {parent: h, r: [0, 0, (Math.PI - a) / 2], line: 0, shadow: false}); return h; };
    m.smile = arc(0.07, 2.2, Math.PI); m.smile.position.y += 0.04; m.sad = arc(0.07, 2.0, 0); m.sad.position.y -= 0.05;
    m.flat = group(g, {p: [0, y, z]}); mesh(cap(0.013, 0.09), dark, {parent: m.flat, r: [0, 0, Math.PI / 2], line: 0, shadow: false});
    m.o = group(g, {p: [0, y - 0.02, z - 0.01]}); mesh(ball(0.062, 20, 14), dark, {parent: m.o, s: [0.85, 1.15, 0.25], line: 3, shadow: false}); mesh(ball(0.036, 14, 10), 0xf0647a, {parent: m.o, p: [0, -0.035, 0.012], s: [1, 0.6, 0.2], line: 0, shadow: false});
    m.grit = group(g, {p: [0, y - 0.01, z]}); mesh(box(0.2, 0.085, 0.02, 0.02), 0xffffff, {parent: m.grit, line: 3, shadow: false, glow: 0.3}); for (let i = -2; i <= 2; i++) mesh(box(0.008, 0.085, 0.022, 0.002), BLACK, {parent: m.grit, p: [i * 0.036, 0, 0.002], line: 0, shadow: false}); mesh(box(0.2, 0.008, 0.022, 0.002), BLACK, {parent: m.grit, p: [0, 0, 0.002], line: 0, shadow: false});
  }
  return (q = {}) => {
    const w = q.wide ?? 1, l = q.look || [0, 0], bl = q.blink ? 0.12 : 1;
    eyes.forEach(({e, p}) => { e.scale.set(w, w * bl, 1); p.position.set(l[0] * o.er * 0.34, l[1] * o.er * 0.34, o.er * 0.2); p.scale.setScalar(q.pupil ?? (w > 1.1 ? 0.72 : 1)); });
    brows.forEach((b, i) => { b.position.y = o.ey + o.er * (1.5 + (q.brow || 0) * 0.5 + (w - 1)); b.rotation.z = (i ? 1 : -1) * -(q.tilt || 0) * 0.5; });
    lids.forEach((k) => { k.visible = (q.lid ?? 0.4) > 0.02 && !q.blink; k.rotation.x = lerp(-0.9, 0.35, q.lid ?? 0.4); k.scale.set(0.94 * w, 1.12 * w, 0.3); });
    Object.entries(m).forEach(([n, x]) => (x.visible = n === (q.mouth || o.mouth)));
  };
};
const legs = (g, trouser, boot, sole) => [-1, 1].map((s) => { const l = group(g, {p: [s * 0.14, 0.38, 0]}); mesh(cyl(0.105, 0.105, 0.26, 20), trouser, {parent: l, p: [0, -0.1, 0], line: 4}); mesh(box(0.22, 0.17, 0.3, 0.07), boot, {parent: l, p: [0, -0.26, 0.035], line: 4}); mesh(box(0.23, 0.05, 0.31, 0.02), sole, {parent: l, p: [0, -0.355, 0.035], line: 3}); return l; });
const finish = (g, S, parts) => {
  g.scale.setScalar(S);
  const u = Object.assign(g.userData, parts);
  /** walk cycle phase (radians) */
  u.walk = (ph, amt = 0.55) => { u.legs.forEach((l, i) => { l.rotation.x = Math.sin(ph + i * Math.PI) * amt; l.position.y = 0.38 + Math.max(0, Math.cos(ph + i * Math.PI)) * 0.03 * (amt / 0.55); }); u.top.position.y = Math.abs(Math.sin(ph)) * 0.025; };
  u.pose = (o = {}) => { u.legs.forEach((l) => { l.rotation.x = 0; l.position.y = 0.38; }); u.top.position.set(0, o.y || 0, 0); u.top.rotation.set(o.bend || 0, o.twist || 0, o.sway || 0); u.head.rotation.set((o.nod || 0), (o.turn || 0), (o.roll || 0)); u.arms.forEach((a) => a.userData.swing()); u.face(o); };
  u.pose(); return g;
};

export const makeYou = (parent, S = 2.3) => {
  const g = group(parent), lg = legs(g, NAVY, 0x4f7bb0, 0x2c3a72), top = group(g);
  mesh(ball(0.3, 32, 22), WHITE, {parent: top, p: [0, 0.72, 0], s: [0.98, 0.72, 0.84], line: 4});
  mesh(ball(0.32, 32, 24), NAVY, {parent: top, p: [0, 0.54, 0], s: [1, 0.86, 0.9], line: 4});
  mesh(box(0.3, 0.26, 0.06, 0.03), NAVY, {parent: top, p: [0, 0.74, 0.225], r: [-0.2, 0, 0], line: 3}); for (const s of [-1, 1]) mesh(box(0.07, 0.34, 0.05, 0.02), NAVY, {parent: top, p: [s * 0.15, 0.84, 0.17], r: [-0.55, 0, s * -0.1], line: 3});
  mesh(box(0.2, 0.15, 0.03, 0.02), PINK, {parent: top, p: [0, 0.68, 0.27], r: [-0.1, 0, 0], line: 3});
  const arms = [-1, 1].map((s) => arm(top, s, 0.82, WHITE, SK, false));
  const head = group(top, {p: [0, 1.18, 0]}); const skull = mesh(box(0.64, 0.54, 0.54, 0.15), SK, {parent: head, line: 5, receive: false});
  const hat = group(head, {p: [0, 0.17, 0]}); mesh(new THREE.SphereGeometry(0.365, 36, 18, 0, 6.2832, 0, Math.PI / 2), PINK, {parent: hat, s: [1, 0.95, 0.95], line: 5}); mesh(cyl(0.41, 0.42, 0.05, 40), PINK, {parent: hat, p: [0, 0.005, 0.035], line: 4}); for (const x of [-0.11, 0.11]) mesh(new THREE.TorusGeometry(0.345, 0.018, 8, 30, Math.PI), 0xe03a7c, {parent: hat, p: [x, 0, 0], r: [0, Math.PI / 2, 0], line: 0, s: [0.95, 0.99, 1]});
  const ant = group(hat, {p: [0, 0.33, 0]}); mesh(tube([[0, 0, 0], [0, 0.1, 0], [0.08, 0.2, 0], [0.1, 0.31, 0], [0.01, 0.39, 0], [-0.09, 0.34, 0], [-0.1, 0.27, 0]], 0.026, 40), NAVY, {parent: ant, line: 4}); mesh(ball(0.052, 18, 12), 0xffd23f, {parent: ant, p: [-0.1, 0.24, 0], line: 4});
  const soot = [[-0.18, 0.02, 0.09], [0.2, -0.12, 0.1], [0.02, -0.2, 0.07], [0.24, 0.1, 0.05]].map(([x, y, r]) => mesh(ball(r, 16, 10), 0x4a3f4a, {parent: head, p: [x, y, 0.268], s: [1.2, 0.8, 0.06], line: 0, shadow: false}));
  const f = face(head, {ex: 0.145, ey: -0.02, er: 0.085, bc: 0x5b3a2c, bt: 0.013, bw: 0.08, my: -0.165, mouth: 'smile'});
  finish(g, S, {top, head, arms, legs: lg, face: f, hat, ant, skull, soot}); soot.forEach((m) => (m.visible = false)); return g;
};

export const makeGus = (parent, S = 2.3) => {
  const LIME = 0xc9f02c, BR = 0x8a5a34, GREY = 0xb3b4be, ORG = 0xff8a2b;
  const g = group(parent), lg = legs(g, 0x3b4150, 0xb0672f, 0x6b3a22), top = group(g);
  mesh(ball(0.33, 32, 24), BR, {parent: top, p: [0, 0.62, 0], s: [1, 1.06, 0.88], line: 4});
  mesh(new THREE.SphereGeometry(0.345, 40, 24, Math.PI / 2 + 0.3, Math.PI * 2 - 0.6, 0.45, 1.75), LIME, {parent: top, p: [0, 0.62, 0], s: [1, 1.05, 0.9], line: 4, mat: toon(LIME, {side: THREE.DoubleSide})});
  mesh(new THREE.TorusGeometry(0.347, 0.026, 8, 60, Math.PI * 2 - 0.62), 0xe9edf2, {parent: top, p: [0, 0.56, 0], r: [Math.PI / 2, 0, Math.PI / 2 + 0.31], s: [0.9, 1, 1.2], line: 0});
  mesh(box(0.13, 0.05, 0.02, 0.01), WHITE, {parent: top, p: [0.17, 0.74, 0.262], r: [-0.25, 0.4, 0], line: 3});
  const arms = [-1, 1].map((s) => arm(top, s, 0.84, BR, SK, true));
  const head = group(top, {p: [0, 1.22, 0]}); const skull = mesh(box(0.66, 0.54, 0.54, 0.15), SK, {parent: head, line: 5, receive: false});
  mesh(ball(0.062, 18, 12), 0xd99a6c, {parent: head, p: [0, -0.055, 0.29], s: [1.15, 0.9, 0.8], line: 3});
  const mus = [-1, 1].map((s) => { const m = group(head, {p: [s * 0.03, -0.12, 0.3]}); [[0.035, 0.0, 0.056], [0.09, -0.02, 0.052], [0.14, -0.052, 0.042], [0.178, -0.092, 0.028]].forEach(([x, y, r]) => mesh(ball(r, 18, 12), GREY, {parent: m, p: [s * x, y, 0], s: [1.15, 1, 0.75], line: 4})); return m; });
  const hat = group(head, {p: [0, 0.19, 0]}); const rib = paint(512, 64, (c) => { c.fillStyle = '#ff8a2b'; c.fillRect(0, 0, 512, 64); c.fillStyle = '#ee7418'; for (let i = 0; i < 32; i++) c.fillRect(i * 16, 0, 5, 64); });
  const rm = new THREE.MeshToonMaterial({map: rib, gradientMap: toon(1).gradientMap}); mesh(new THREE.SphereGeometry(0.36, 40, 20, 0, 6.2832, 0, Math.PI / 2), ORG, {parent: hat, p: [0, 0.06, 0], s: [1, 0.92, 0.95], line: 5, mat: rm}); const cr = rib.clone(); mesh(new THREE.CylinderGeometry(0.385, 0.395, 0.16, 48, 1, false), ORG, {parent: hat, p: [0, 0.03, 0], s: [1, 1, 0.92], line: 5, mat: new THREE.MeshToonMaterial({map: cr, gradientMap: toon(1).gradientMap})});
  const f = face(head, {ex: 0.15, ey: 0.03, er: 0.075, bc: GREY, bt: 0.026, bw: 0.09, my: -0.2, lids: true});
  finish(g, S, {top, head, arms, legs: lg, face: f, hat, mus, skull}); return g;
};
