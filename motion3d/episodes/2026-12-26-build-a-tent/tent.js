// The ONE tent of the video. It starts as a bedsheet on a rope and keeps every part it gains.
import {THREE, mesh, group, box, cyl, ball, toon, paint, lerp, clamp, INK} from '../../lib/core.js';
const PI = Math.PI;
export const R = 2.5, HH = 2.75;
/* cloth shapes: (u,v) in [-1,1]^2 -> point. The ridge / rope runs along x. */
export const sheetShape = (sag = 0, hw = 2.25, hd = 1.75, top = 2.75) => (u, v) => { const s = sag * (1 - u * u), a = Math.abs(v); return [u * hw, top * (1 - a) * (1 - 0.62 * s) - 0.9 * sag * Math.sin(a * PI) * (1 - u * u) * 0.35 + 0.02, v * hd * (1 - 0.25 * sag * Math.sin(a * PI))]; };
export const domeShape = (rad = R, h = HH) => (u, v) => { const r = Math.max(Math.abs(u), Math.abs(v)); if (r < 1e-5) return [0, h, 0]; const l = Math.hypot(u, v), k = r * r, dx = lerp(u / l, u / r, k), dz = lerp(v / l, v / r, k), s = Math.sin((r * PI) / 2) ** 0.92; return [rad * s * dx, h * Math.cos((r * PI) / 2) ** 0.9, rad * s * dz]; };
export const mix = (A, B, k) => (u, v) => { const a = A(u, v), b = B(u, v); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)]; };
export const flutter = (S, t, amp, sp = 13) => (u, v) => { const p = S(u, v), r = Math.max(Math.abs(u), Math.abs(v)), w = amp * r * Math.sin(5 * u + 7 * v - t * sp) + amp * 0.5 * r * Math.sin(11 * v - 4 * u - t * sp * 1.6); const n = [u, 0.6, v], l = Math.hypot(...n); return [p[0] + (w * n[0]) / l, Math.max(0.02, p[1] + (w * n[1]) / l), p[2] + (w * n[2]) / l]; };
/** Storm: wind from -x flattens and leans the dome. */
export const press = (S, k) => (u, v) => { const p = S(u, v), h = p[1] / HH; return [p[0] + k * (1.5 * h * h + 0.55 * Math.max(0, -u) * h), p[1] * (1 - 0.5 * k * h), p[2]]; };

const NA = 24, NR = 24;
/** One cloth of four panels (0 front +z, 1 right +x, 2 back, 3 left); the front has a door cut out of clean grid lines. */
const DA = [6, 18], DR = 10;
export const makeCloth = (parent, mats) => {
  const g = group(parent), uvOf = [(a, r) => [a * r, r], (a, r) => [r, a * r], (a, r) => [-a * r, -r], (a, r) => [-r, -a * r]];
  const mk = (pi, door) => {
    const pts = [], idx = [], uv = [];
    for (let i = 0; i <= NR; i++) for (let j = 0; j <= NA; j++) { const r = i / NR, a = (j / NA) * 2 - 1, [u, v] = uvOf[pi](a, r); pts.push([u, v]); uv.push(u * 0.5 + 0.5, v * 0.5 + 0.5); }
    for (let i = 0; i < NR; i++) for (let j = 0; j < NA; j++) { const inD = pi === 0 && j >= DA[0] && j < DA[1] && i >= DR; if (pi === 0 && inD !== door) continue; const q = i * (NA + 1) + j; idx.push(q, q + NA + 1, q + 1, q + 1, q + NA + 1, q + NA + 2); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts.length * 3), 3)); geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uv), 2)); geo.setIndex(idx);
    const m = new THREE.Mesh(geo, mats[pi % 2]); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; g.add(m); m.userData.pts = pts; return m;
  };
  const panels = [mk(0, false), mk(1), mk(2), mk(3)], door = mk(0, true), all = [...panels, door];
  return {g, panels, door, set: (S) => all.forEach((m) => { const p = m.geometry.attributes.position; m.userData.pts.forEach(([u, v], i) => { const q = S(u, v); p.setXYZ(i, q[0], q[1], q[2]); }); p.needsUpdate = true; m.geometry.computeVertexNormals(); }),
    mats: (a, b = a) => { [a, b, a, b].forEach((m, i) => (panels[i].material = m)); door.material = a; }};
};
/** Bendable rod or rope: n short cylinders laid along a list of points. */
export const makeChain = (parent, n, r, color, o = {}) => {
  const g = group(parent), Y = new THREE.Vector3(0, 1, 0), a = new THREE.Vector3(), b = new THREE.Vector3(), geo = cyl(r, r, 1, 10);
  const seg = [...Array(n)].map(() => mesh(geo, color, {parent: g, line: 4, ...o}));
  g.userData.set = (f) => { a.set(...f(0)); seg.forEach((m, i) => { b.set(...f((i + 1) / n)); const d = b.clone().sub(a), l = d.length() || 1e-4; m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(Y, d.divideScalar(l)); m.scale.set(1, l * 1.06, 1); a.copy(b); }); };
  return g;
};
const tm = (o) => new THREE.MeshToonMaterial({gradientMap: toon(1).gradientMap, side: THREE.DoubleSide, ...o});
export const MATS = () => {
  const sheetT = paint(1024, 1024, (c) => { c.fillStyle = '#fdf6ec'; c.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#8fc7f2' : '#fdf6ec'; c.fillRect(i * 64, 0, 64, 1024); } c.fillStyle = '#f58abb'; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.beginPath(); c.arc(96 + i * 128, 64 + j * 128 + (i % 2) * 64, 19, 0, 7); c.fill(); } });
  const rip = (a, b) => paint(1024, 1024, (c) => { c.fillStyle = a; c.fillRect(0, 0, 1024, 1024); c.strokeStyle = b; c.lineWidth = 4; for (let i = 0; i <= 24; i++) { c.beginPath(); c.moveTo(i * 43, 0); c.lineTo(i * 43, 1024); c.moveTo(0, i * 43); c.lineTo(1024, i * 43); c.stroke(); } });
  const net = paint(64, 64, (c) => { c.clearRect(0, 0, 64, 64); c.strokeStyle = '#ffffff'; c.lineWidth = 9; c.strokeRect(0, 0, 64, 64); }, [44, 44]);
  return {sheet: tm({map: sheetT}), wet: tm({map: sheetT, color: 0x8fa3c4}), nylonA: tm({map: rip('#ff9a3d', '#f28a2c')}), nylonB: tm({map: rip('#ffc23d', '#f0b02c')}), inner: tm({map: rip('#fff3da', '#eadcc0')}), innerSee: tm({color: 0xfff3da, transparent: true, opacity: 0.5, depthWrite: false}), net: new THREE.MeshBasicMaterial({map: net, transparent: true, side: THREE.DoubleSide, depthWrite: false})};
};
export const makePeg = (parent, o = {}) => { const g = group(parent, o); mesh(cyl(0.075, 0.03, 1.1, 14), 0xc3cad8, {parent: g, p: [0, 0.55, 0], line: 4}); mesh(cyl(0.16, 0.16, 0.13, 20), 0xe2574c, {parent: g, p: [0, 1.12, 0], line: 4}); return g; };

export const makeTent = (scene) => {
  const M = MATS(), root = group(scene), fly = makeCloth(root, [M.sheet, M.sheet]), inner = makeCloth(root, [M.inner, M.inner]);
  const poles = [1, -1].map((s) => Object.assign(makeChain(root, 26, 0.075, 0x57e08a), {s}));
  const hemF = makeChain(root, 48, 0.03, INK, {line: 0}), doorEdge = makeChain(root, 36, 0.05, 0xfff3da, {line: 3});
  const pegs = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => makePeg(root));
  // bathtub floor: a tray whose rim can fold up
  const tubG = new THREE.BufferGeometry(), sq = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; tubG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(8 * 3), 3)); tubG.setIndex([0, 2, 1, 0, 3, 2, ...[0, 1, 2, 3].flatMap((i) => { const j = (i + 1) % 4; return [i, j, i + 4, j, j + 4, i + 4]; })]);
  const tub = new THREE.Mesh(tubG, tm({color: 0x4fb8c9, flatShading: true})); tub.receiveShadow = true; tub.frustumCulled = false; root.add(tub); const rim = makeChain(root, 32, 0.045, 0x2f8ea0, {line: 3});
  const setTub = (k, rad = 2.12, y = 0.05) => { const p = tubG.attributes.position, h = 0.55 * Math.sin((k * PI) / 2), out = 0.55 * Math.cos((k * PI) / 2); sq.forEach(([x, z], i) => { p.setXYZ(i, x * rad, y, z * rad); p.setXYZ(i + 4, x * (rad + out), y + h, z * (rad + out)); }); p.needsUpdate = true; tubG.computeVertexNormals(); const e = rad + out; rim.userData.set((q) => { const f = q * 4, i = Math.min(3, Math.floor(f)), j = (i + 1) % 4, w = f - i; return [lerp(sq[i][0], sq[j][0], w) * e, y + h, lerp(sq[i][1], sq[j][1], w) * e]; }); };
  const guys = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => Object.assign(makeChain(root, 14, 0.035, 0xffffff, {line: 3}), {x, z, peg: makePeg(root)}));
  const T = {root, M, fly, inner, poles, pegs, tub, rim, guys, hemF, doorEdge, setTub, S: null};
  /** Redraw the outer cloth and everything that hangs on it. */
  T.shape = (S, o = {}) => {
    T.S = S; fly.set(S);
    poles.forEach((p) => { if (p.visible) p.userData.set((q) => { const d = q * 2 - 1, a = S(d, p.s * d), n = [d, 0.7, p.s * d], l = Math.hypot(...n); return a.map((x, i) => x + (0.06 * n[i]) / l); }); });
    if (hemF.visible) hemF.userData.set((q) => { const f = (q * 4) % 4, i = Math.floor(f), w = (f - i) * 2 - 1; return S(...[[w, 1], [1, -w], [-w, -1], [-1, w]][i]); });
    if (doorEdge.visible) doorEdge.userData.set((q) => { const r0 = DR / NR; const f = q * 3; const [a, r] = f < 1 ? [-0.5, lerp(1, r0, f)] : f < 2 ? [lerp(-0.5, 0.5, f - 1), r0] : [0.5, lerp(r0, 1, f - 2)]; const p = S(a * r, r); return [p[0], p[1] + 0.01, p[2] + 0.03]; });
    pegs.forEach((g, i) => { const [x, z] = [[-1, -1], [1, -1], [-1, 1], [1, 1]][i], c = S(x, z); g.position.set(c[0] + x * 0.32, -0.62, c[2] + z * 0.25); g.rotation.set(z * -0.35, 0, x * 0.35); g.scale.setScalar(0.8); });
  };
  T.guy = (k, S = T.S) => guys.forEach((g) => { g.visible = g.peg.visible = k > 0.01; if (!g.visible) return; const a = S(g.x * 0.56, g.z * 0.56), b = [g.x * 4.1, 0.12, g.z * 3.7]; g.userData.set((q) => { const w = q * k; return [lerp(a[0], b[0], w), lerp(a[1], b[1], w) - 0.12 * Math.sin(q * PI), lerp(a[2], b[2], w)]; }); g.peg.position.set(b[0] + g.x * 0.05, -0.55, b[2]); g.peg.rotation.set(-g.z * 0.3, 0, g.x * 0.4); g.peg.scale.setScalar(0.72); g.peg.visible = k > 0.9; });
  /** stage 0 sheet, 1 pegs, 2 dome, 3 nylon, 4 double wall, 5 bathtub floor, (6 pad is separate) 7 net, 8 guy lines */
  T.stage = (n) => {
    fly.g.visible = true; fly.g.position.set(0, 0, 0); fly.g.rotation.set(0, 0, 0); fly.g.scale.setScalar(1); inner.g.position.set(0, 0, 0); inner.g.visible = n >= 4; poles.forEach((p) => (p.visible = n >= 2)); hemF.visible = true; hemF.position.set(0, 0, 0); pegs.forEach((p) => (p.visible = n >= 1));
    tub.visible = rim.visible = n >= 5; if (n >= 5) setTub(1); if (n >= 3) fly.mats(M.nylonA, M.nylonB); else fly.mats(M.sheet); inner.mats(M.inner);
    [...fly.panels, fly.door, ...inner.panels, inner.door].forEach((m) => { m.visible = true; m.castShadow = true; }); doorEdge.visible = n >= 2; if (n >= 7) { fly.door.visible = false; inner.door.material = M.net; } if (n < 8) guys.forEach((g) => (g.visible = g.peg.visible = false));
    if (n >= 4) inner.set(domeShape(R * 0.87, HH * 0.86)); root.position.set(0, 0, 0); root.rotation.set(0, 0, 0); root.scale.setScalar(1);
  };
  /** Open the front so the camera sees inside. */
  T.cut = (on = true) => { [fly.panels[0], fly.door, inner.panels[0], inner.door].forEach((m) => (m.visible = !on)); if (on) doorEdge.visible = false; };
  return T;
};
