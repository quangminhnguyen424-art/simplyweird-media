import * as K from './kit.js';
const {THREE, C, mat, steel, box, cyl, ball, group, mesh, clamp, lerp, pr, pop, stage, cam, look, mix3} = K;
const yard = (s) => { s.add(K.ground()); K.trees(s, [[-5, -9], [-7, -14, 1.4], [6, -16, 1.3], [-9, -5, 1.1], [9, -22, 1.6], [-4, -19, 1.2]]); [[-6.5, -20, 0x5b9bd8, 0xd9483b], [7, -26, 0xf0b24a, 0x8a4bb0], [-11, -12, 0xf58aa8, 0x3f7fe0]].forEach(([x, z, a, b]) => { const h = K.house(a, b, 1.6); h.position.set(x, 0, z); s.add(h); }); };
const straight = (u) => [0, 4 - u, 0];
const Y = 0.09 + K.RAILH; // rail top

/** put a wheelset on two contact radii: rolls so both treads touch, dx = sideways shift */
function seat(w, dx, slope) { const ro = K.R0 + slope * dx, ri = K.R0 - slope * dx, f = Math.atan((ro - ri) / K.GAUGE); return {lift: Y + K.R0, tilt: -f, ro, ri}; }
const RAD = 7, S0 = 2.2;
const curve = K.arcFn(RAD, S0);
// curve turns right (+x): the LEFT wheel (-x, teal) is on the OUTSIDE rail
const OUTC = C.teal, INC = C.org;
function curveStage(r, o = {}) { const s = stage(r, {span: 6.5, target: [2, 0, -4], ...o}); yard(s); const len = S0 + RAD * Math.PI / 2 + 16; const tr = K.track(s, (u) => curve2(u - 8), len); K.trees(s, [[7.5, -3.2, 1.3], [5.6, 1.6, 1.2], [3.2, 4.6, 1.1], [-3.4, -7.5, 1.4], [-2.6, -11, 1.2]]); const hh = K.house(0xf0b24a, 0xd9483b, 1.25); hh.position.set(6.4, 0, 1.6); hh.rotation.y = -0.3; s.add(hh); return {s, tr}; }
// straight, quarter turn, straight
const Q = RAD * Math.PI / 2;
const curve2 = (u) => (u < S0 + Q ? curve(u) : [RAD + (u - S0 - Q), -S0 - RAD, -Math.PI / 2]);
const side = (u, o) => { const [x, z, h] = curve2(u); return [x + Math.cos(h) * o, z - Math.sin(h) * o]; };
const path = (o, a, b, n = 160) => Array.from({length: n + 1}, (_, i) => side(lerp(a, b, i / n), o));

export const scenes = {
  // one wheelset on straight track, both wheels locked together
  axle(r, D) {
    const s = stage(r, {span: 3}); yard(s); K.track(s, straight, 26); const w = K.wheelset({slope: 0}); s.add(w);
    const lock = group(box(0.3, 0.25, 0.14, mat(C.yel, {metalness: 0.3, roughness: 0.25}), 0, 0, 0, 0.05)); const sh = mesh(new THREE.TorusGeometry(0.09, 0.028, 12, 30, Math.PI), steel(0xd5dbe6), 0, 0.12, 0); lock.add(sh, ball(0.03, mat(C.ink), 0, 0, 0.07)); s.add(lock);
    const c = cam(40); const T = D * 0.42;
    return {scene: s, cam: c, at(t) { const z = 1.6 - t * 0.6; w.position.set(0, Y + K.R0, z); w.userData.spin.rotation.x = -(1.6 - z) / K.R0; const k = pop(t, T); lock.scale.setScalar(Math.max(0.001, k * 1.35)); lock.position.set(0, Y + K.R0 + lerp(1, 0.25, pr(t, T, T + 0.45)), z + 0.05); sh.position.y = lerp(0.2, 0.12, pr(t, T + 0.45, T + 0.6)); look(c, mix3([2.4, 2.1, z + 5.2], [-1.4, 1.9, z + 5.1], pr(t, 0, D)), [0, 0.75, z]); }};
  },
  // birds-eye: outside rail is longer
  rails(r, D) {
    const {s} = curveStage(r); const a = K.ribbon(path(-K.GAUGE / 2, S0, S0 + Q), 0.17, K.flat(0x19d3c0), Y + 0.012), b = K.ribbon(path(K.GAUGE / 2, S0, S0 + Q), 0.17, K.flat(0xff8a2a), Y + 0.012); s.add(a, b);
    const w = K.wheelset({slope: 0}); s.add(w); const c = cam(38); const y = K.you(); y.position.set(4.6, 0, -4.4); y.scale.setScalar(1.7); y.rotation.y = 0.2; s.add(y);
    return {scene: s, cam: c, at(t) { const k = pr(t, D * 0.18, D * 0.8), u = S0 + Q * k; const [x, z, h] = curve2(u); w.position.set(x, Y + K.R0, z); w.rotation.y = h; w.userData.spin.rotation.x = -u / K.R0; a.userData.show(k); b.userData.show(k); y.userData.head.rotation.y = -0.6 + k * 0.9; look(c, mix3([2.3, 18, 3.6], [2.5, 19.2, 1.6], pr(t, 0, D)), [2.4, 0, -3.9]); }};
  },
  // flat wheelset in the curve: outer wheel is dragged, sparks and scrape marks
  slip(r, D) {
    const {s} = curveStage(r); const w = K.wheelset({slope: 0}); s.add(w); const sp = K.sparks(90), sp2 = K.sparks(40); s.add(sp, sp2); const mark = K.ribbon(path(-K.GAUGE / 2, S0, S0 + Q), 0.06, K.flat(0x2a2230), Y + 0.008); s.add(mark);
    const c = cam(42); const ring = group(); for (let i = 0; i < 3; i++) ring.add(new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.018, 8, 40), K.flat(0xff4040, {transparent: true}))); s.add(ring);
    return {scene: s, cam: c, at(t) { const u = S0 + 1.2 + t * 0.95, [x, z, h] = curve2(u); const j = Math.sin(t * 70) * 0.012; w.position.set(x + j, Y + K.R0 + Math.abs(j) * 0.5, z); w.rotation.y = h + j * 0.8; w.userData.spin.rotation.x = -u / K.R0; const p = side(u, -K.GAUGE / 2); mark.userData.show((u - S0) / Q); const f = [Math.sin(h), Math.cos(h)]; sp.userData.at(t, [p[0], Y + 0.02, p[1]], [f[0] * 1.4, 0.7, f[1] * 1.4], 1, 2.0);
      const q = side(u, K.GAUGE / 2); sp2.userData.at(t + 0.2, [q[0], Y + 0.02, q[1]], [f[0], 0.5, f[1]], 0.6, 1.2);
      ring.children.forEach((o, i) => { const k = (t * 1.6 + i / 3) % 1; o.position.set(p[0], Y + 0.5, p[1]); o.scale.setScalar(0.6 + k * 3.4); o.material.opacity = (1 - k) * 0.8; o.quaternion.copy(c.quaternion); });
      const b = side(u - 0.4, -3.1); look(c, [b[0] + f[0] * 3.3, 1.8, b[1] + f[1] * 3.3 + Math.sin(t * 60) * 0.008], [x - 0.15, 0.5, z]); }};
  },
  // thicker lips: flange pressed into the rail
  flange(r, D) {
    const {s} = curveStage(r); const w = K.wheelset({slope: 0, fl: 0.07}); s.add(w); const sp = K.sparks(110, 0xffb020); s.add(sp); const c = cam(36); let last = -1;
    return {scene: s, cam: c, at(t) { const g = pr(t, 0.5, 1.3), key = Math.round(g * 12); if (key !== last) { w.userData.set(0, 0.07 + key / 12 * 0.1, 0.045 + key / 12 * 0.05); last = key; } const mv = Math.max(0, t - D * 0.36), u = S0 + 1.2 + mv * 0.9, [x, z, h] = curve2(u), n = [Math.cos(h), -Math.sin(h)], push = -0.075 * pr(mv, 0, 0.4), j = mv > 0 ? Math.sin(t * 80) * 0.008 : 0; w.position.set(x + n[0] * (push + j), Y + K.R0, z + n[1] * (push + j)); w.rotation.y = h; w.userData.spin.rotation.x = -u / K.R0;
      const p = side(u, -K.GAUGE / 2 + 0.06), f = [Math.sin(h), Math.cos(h)]; sp.userData.at(t, [p[0], Y, p[1]], [f[0] * 1.2 + n[0] * 0.8, 0.8, f[1] * 1.2 + n[1] * 0.8], mv > 0 ? pr(mv, 0.1, 0.4) : 0.0001, 2.2);
      const e = side(u + 0.1, 1.5 - 0.5 * pr(t, 0, D)); look(c, [e[0] + f[0] * 3.9, 1.7, e[1] + f[1] * 3.9], [lerp(x, p[0], 0.75), 0.42, lerp(z, p[1], 0.75)]); }};
  },
  // paper cup on its side: a cone rolls around its own apex
  cup(r, D) {
    const s = stage(r, {span: 3.4, fog: [0xffc592, 14, 40]}); const fl = K.ground(0xc58a54); s.add(fl); for (let i = -9; i < 10; i++) { const l = box(0.02, 0.01, 40, mat(0x8a5a34, {clearcoat: 0}), i * 0.8, 0, -8, 0.004); l.castShadow = false; s.add(l); }
    const wall = box(30, 9, 0.3, mat(0x7fb7d8, {roughness: 0.9, clearcoat: 0}), 0, 4.5, -5); s.add(wall, box(30, 0.4, 0.4, mat(0xf4ead8), 0, 0.2, -4.9)); const desk = box(3.4, 0.22, 1.3, mat(0x9a6238), -2.6, 1.9, -3.9); s.add(desk, box(0.2, 1.8, 0.2, mat(0x7a4a28), -1.1, 0.9, -3.5)); const g = K.gus(); g.scale.setScalar(1.55); g.position.set(1.0, 0, -3.3); s.add(g);
    // cup: big radius a at the open end, small radius b at the base, side length L -> apex distance
    const a = 0.42, b = 0.27, H = 1.0, L = Math.hypot(H, a - b), ap = a * L / (a - b), th = Math.asin((a - b) / L); const cup = cupMesh(a, b, H); const hold = group(cup); const piv = group(hold); s.add(piv);
    // cup axis along +x from apex, lying so the lower side is on the floor
    cup.rotation.z = -Math.PI / 2; const K0 = 0.6; // scale of the picture so the circle fits
    const AP = [0, -0.7]; piv.position.set(AP[0], 0, AP[1]); piv.scale.setScalar(K0);
    const ringPts = (rad, n = 260) => Array.from({length: n + 1}, (_, i) => { const q = -i / n * Math.PI * 2 + 0.9; return [AP[0] + Math.cos(q) * rad, AP[1] - Math.sin(q) * rad]; });
    const R1 = K.ribbon(ringPts(ap * K0 * 0.985), 0.07, K.flat(0x19d3c0), 0.012), R2 = K.ribbon(ringPts((ap - L) * K0 * 1.02), 0.07, K.flat(0xff8a2a), 0.012); s.add(R1, R2);
    const c = cam(44); const om = Math.PI * 2 / (D * 0.8);
    return {scene: s, cam: c, at(t) { const m = Math.max(0, t - 0.35), q = 0.9 - om * m; // heading of the contact line, turning clockwise from above
      piv.rotation.y = q; hold.position.set(0, 0, 0); hold.rotation.set(0, 0, th); const mid = (ap * Math.cos(th)) - H / 2; cup.position.set(mid, 0, 0);
      cup.rotation.set(0, 0, 0); cup.rotation.order = 'ZXY'; cup.rotation.z = -Math.PI / 2; cup.rotation.y = -om * m / Math.sin(th) * -1;
      R1.userData.show(om * m / (Math.PI * 2)); R2.userData.show(om * m / (Math.PI * 2)); g.userData.head.rotation.y = Math.sin(q + 1.2) * 0.5; g.userData.head.rotation.x = 0.35; look(c, mix3([0.2, 6.6, 5.4], [-0.2, 7.2, 4.6], pr(t, 0, D)), [0, 0.1, -0.95]); }};
  },
  // lathe: flat wheel becomes a cone
  cone(r, D) {
    const s = stage(r, {span: 2.6, sky: ['#3b6fb5', '#f7cfa4', '#eab07c'], fog: [0xeab07c, 9, 30]}); s.add(K.ground(0x8b7f78)); for (let i = 0; i < 5; i++) { const sh = box(1.2, 2.6 + (i % 2) * 0.7, 0.8, mat([0x3f7fe0, 0xf0b24a, 0x4ea68f, 0xd9483b, 0x6b5fb0][i]), -4 + i * 2, 1.3, -5.5); s.add(sh); }
    const base = box(3.4, 0.5, 1.2, mat(0x2f6f8f), 0, 0.25, 0, 0.1), p1 = box(0.4, 1.5, 0.8, mat(0x2f6f8f), -1.45, 1, 0, 0.1), p2 = box(0.4, 1.5, 0.8, mat(0x2f6f8f), 1.45, 1, 0, 0.1); s.add(base, p1, p2); const w = K.wheelset({slope: 0, dots: true}); w.position.set(0, 1.35, 0); s.add(w);
    const mkTool = () => { const g = group(box(0.1, 0.1, 0.7, steel(0xe8edf5), 0, 0, 0.35, 0.02), box(0.34, 0.26, 0.4, mat(C.red), 0, 0, 0.8, 0.05)); s.add(g); return g; }; const tA = mkTool(), tB = mkTool(); const sA = K.sparks(50), sB = K.sparks(50); s.add(sA, sB); const c = cam(36); let last = -1;
    // guide lines that show the slope
    const ln = (sx) => { const o = box(0.62, 0.022, 0.022, K.flat(0xfff04a), 0, 0, 0, 0.008); s.add(o); o.userData.sx = sx; return o; }; const l1 = ln(-1), l2 = ln(1);
    return {scene: s, cam: c, at(t) { const k = pr(t, 0.5, D * 0.55), sl = 0.32 * k, key = Math.round(k * 24); if (key !== last) { w.userData.set(0.32 * key / 24, 0.07); last = key; } w.userData.spin.rotation.x = t * 9; const x = 0.1 * Math.cos(t * 5), cut = k > 0.001 && k < 0.999 ? 1 : 0, back = pr(t, D * 0.55, D * 0.7) * 0.9;
      [[tA, sA, -1], [tB, sB, 1]].forEach(([o, q, sx]) => { const px = sx * (K.GAUGE / 2 + x * 0.9); o.position.set(px, 1.35, K.R0 - sx * sl * (px - sx * K.GAUGE / 2) + back + (cut ? 0 : 0.03)); q.userData.at(t, [px, 1.35, K.R0 + 0.03], [0, -0.4, 1], cut || 0.0001, 1.5); });
      const gk = pr(t, D * 0.6, D * 0.75); [l1, l2].forEach((o) => { const sx = o.userData.sx; o.visible = gk > 0.01; o.scale.x = gk; o.position.set(sx * K.GAUGE / 2, 1.35 + K.R0 + 0.05, 0.12); o.rotation.z = -sx * Math.atan(0.32); }); look(c, mix3([0.9, 2.9, 7.4], [-0.3, 2.3, 6.3], pr(t, 0, D)), [0, 1.35, 0]); }};
  },
  // front view: the wheelset drifts outward, contact rings change size
  steer(r, D) {
    const s = stage(r, {span: 3, sun: [4, 8, 7]}); yard(s); K.track(s, straight, 26); const sl = 0.34, w = K.wheelset({slope: sl, dots: false}); s.add(w); const tor = (col) => { const o = new THREE.Mesh(new THREE.TorusGeometry(1, 0.045, 10, 90), K.flat(col)); o.rotation.y = Math.PI / 2; const g = group(o); g.children[0].castShadow = false; w.add(g); return g; }; const rO = tor(0x19f0dc), rI = tor(0xffa53a);
    const c = cam(34), z = 0.6; const arr = group(box(0.7, 0.12, 0.05, K.flat(0xffffff), 0.1, 0, 0, 0.02)); const tip = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.28, 4), K.flat(0xffffff)); tip.rotation.z = Math.PI / 2; tip.position.x = -0.38; arr.add(tip); s.add(arr);
    return {scene: s, cam: c, at(t) { const k = pr(t, 0.6, D * 0.42), dx = -0.085 * k, m = seat(w, dx, sl); const ro = K.R0 + sl * 0.085 * k, ri = K.R0 - sl * 0.085 * k; w.position.set(dx, m.lift, z); w.rotation.z = -Math.atan((ro - ri) / K.GAUGE); w.userData.spin.rotation.x = -t * 1.6;
      // contact ring positions in wheel space: treads touch the rail heads at x = -GAUGE/2 and +GAUGE/2
      const gk = pop(t, D * 0.42), gi = pop(t, D * 0.68); rO.position.x = -K.GAUGE / 2 - dx; rI.position.x = K.GAUGE / 2 - dx; const e = 1.012; rO.scale.set(1, ro * e, ro * e); rI.scale.set(1, ri * e, ri * e); rO.visible = gk > 0.02; rI.visible = gi > 0.02; const puls = 1 + 0.02 * Math.sin(t * 10); rO.scale.multiplyScalar(gk ? puls : 1);
      arr.position.set(0.1 - t * 0.12, 1.65, z); arr.visible = t < D * 0.45; arr.scale.setScalar(pop(t, 0.2) || 0.001); look(c, mix3([0.3, 1.15, 7.6], [-0.1, 1.0, 6.6], pr(t, 0, D)), [0, 0.78, z]); }};
  },
  // coned wheelset rolls round the curve with no sparks; dots prove equal turns
  roll(r, D) {
    const {s} = curveStage(r); const sl = 0.4, dy = K.R0 * K.GAUGE / 2 / RAD / sl; const w = K.wheelset({slope: sl}); s.add(w); const a = K.ribbon(path(-K.GAUGE / 2, 0.2, S0 + Q + 2), 0.15, K.flat(0x19d3c0), Y + 0.012), b = K.ribbon(path(K.GAUGE / 2, 0.2, S0 + Q + 2), 0.15, K.flat(0xff8a2a), Y + 0.012); s.add(a, b); const y = K.you(); y.position.set(3.4, 0, -5.0); y.scale.setScalar(1.15); y.rotation.y = -0.4; s.add(y); const c = cam(44);
    return {scene: s, cam: c, at(t) { const u = 1.4 + t * (Q + 0.6) / D, [x, z, h] = curve2(u), k = pr(u, S0 - 0.8, S0 + 0.4), d = -dy * k; w.position.set(x + Math.cos(h) * d, Y + K.R0, z - Math.sin(h) * d); w.rotation.order = 'YXZ'; w.rotation.y = h; w.rotation.z = -Math.atan(2 * sl * dy * k / K.GAUGE); w.userData.spin.rotation.x = -u / K.R0; a.userData.show((u - 0.2) / (S0 + Q + 1.8)); b.userData.show((u - 0.2) / (S0 + Q + 1.8)); y.userData.arms.forEach((o, i) => { o.rotation.z = (i ? 1 : -1) * (2.4 + 0.3 * Math.sin(t * 12)); }); y.position.y = Math.abs(Math.sin(t * 6)) * 0.12; const e = side(u + 0.6, -0.7), f = [Math.sin(h), Math.cos(h)]; look(c, [e[0] - 1.6 + f[0] * 4.4, 3.6, e[1] + f[1] * 4.4], [x + 0.1, 0.55, z - 0.3]); }};
  },
  // contrast: a car swivels its front wheels
  car(r, D) {
    const s = stage(r, {span: 6, target: [0, 0, -2]}); yard(s); const F = (u) => (u < 3 ? [0, 3 - u, 0] : [9 - 9 * Math.cos((u - 3) / 9), -9 * Math.sin((u - 3) / 9), -(u - 3) / 9]); const pts = Array.from({length: 90}, (_, i) => F(i * 0.2 - 4)); s.add(K.ribbon(pts, 3.6, mat(C.road, {roughness: 0.95, clearcoat: 0}), 0.02)); for (let u = -4; u < 14; u += 1.2) s.add(K.ribbon([F(u), F(u + 0.3), F(u + 0.6)], 0.1, K.flat(0xfff1c0), 0.03)); const a = K.toyCar(); s.add(a); const c = cam(40);
    return {scene: s, cam: c, at(t) { const u = 1.6 + t * 1.5, [x, z, h] = F(u), st = -0.42 * pr(t, 0.15, 0.9); a.position.set(x, 0.02, z); a.rotation.y = h; a.userData.wh.forEach((w, i) => { w.rotation.y = i < 2 ? st : 0; w.rotation.x = -u / 0.33; }); look(c, [x - 1.1, 4.4, z - 6.0], [x, 0.4, z - 0.3]); }};
  },
  // contrast: the contact circle on the outside wheel grows as it drifts
  size(r, D) {
    const s = stage(r, {span: 2.4, sun: [-4, 7, 6]}); yard(s); K.track(s, straight, 26); const sl = 0.4, w = K.wheelset({slope: sl}); s.add(w); const o = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 12, 90), K.flat(0x19f0dc)); o.rotation.y = Math.PI / 2; const g = group(o); w.add(g); const c = cam(36), z = 0.4;
    return {scene: s, cam: c, at(t) { const k = 0.5 - 0.5 * Math.cos(clamp(t / D * 1.15) * Math.PI), dx = lerp(0.07, -0.085, k), ro = K.R0 - sl * dx, ri = K.R0 + sl * dx; w.position.set(dx, Y + K.R0, z); w.rotation.z = -Math.atan((ro - ri) / K.GAUGE); w.userData.spin.rotation.x = -t * 2; g.position.x = -K.GAUGE / 2 - dx; g.scale.set(1, ro * 1.02, ro * 1.02); look(c, mix3([-2.6, 1.5, 4.4], [-2.1, 1.35, 4.0], pr(t, 0, D)), [-0.45, 0.72, z]); }};
  },
};
function cupMesh(a, b, H) {
  const pts = [[b - 0.03, -H / 2 + 0.05], [b, -H / 2], [a, H / 2 - 0.03], [a + 0.035, H / 2], [a, H / 2 + 0.03], [a - 0.03, H / 2 - 0.02], [b - 0.03, -H / 2 + 0.05], [0.001, -H / 2 + 0.05]].map(([x, y]) => new THREE.Vector2(x, y));
  const g = group(mesh(new THREE.LatheGeometry(pts, 72), mat(0xfff7ea, {roughness: 0.6, side: THREE.DoubleSide}))); const m = 0.5, r1 = lerp(b, a, 0.3) + 0.006, r2 = lerp(b, a, 0.68) + 0.006; g.add(cyl(r2, r1, 0.38 * H, mat(C.pink), 0, -0.01 * H, 0, 72)); for (let i = 0; i < 6; i++) { const q = i / 6 * 6.2832; const d = ball(0.055, mat(0xffffff), Math.cos(q) * lerp(r1, r2, 0.5), 0, Math.sin(q) * lerp(r1, r2, 0.5)); d.scale.setScalar(0.9); g.add(d); } return g;
}