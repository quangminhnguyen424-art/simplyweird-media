// The one suspension bridge of the film. Span along x, river flows along z, camera side is +z. parts(n) adds parts and they stay on.
import {THREE, mesh, group, box, cyl, ball, clamp, lerp, rnd, toon} from '../../lib/core.js';
import {tree, cloud} from '../../lib/props.js';

const PI = Math.PI;
export const TX = 3.2, TH = 6.7, WY = -1.6, DY = 0.15, CZ = 0.95, BX = 5.2, PX = 5.6, AX = 7.3, NP = 16, PW = (2 * BX) / NP;
export const ORG = 0xee5a3a, ORG2 = 0xd94a2e, CONC = 0xc3c7d1, WOOD = 0xc98a4b, ROPE = 0xe2c27a, STEEL = 0xcfd8e6, DARK = 0x2c2a40, ROAD = 0x6f7688, GIRD = 0x8f98ac;
const Y = new THREE.Vector3(0, 1, 0), va = new THREE.Vector3(), vb = new THREE.Vector3();
/** Stretch a unit cylinder mesh from point a to point b. */
export const link = (m, a, b, r) => { va.set(...a); vb.set(...b).sub(va); const L = vb.length() || 1e-4; m.position.copy(va).addScaledVector(vb, 0.5); m.quaternion.setFromUnitVectors(Y, vb.multiplyScalar(1 / L)); m.scale.set(r, L, r); };
export const chain = (parent, n, col, line = 3) => {
  const ms = [...Array(n)].map(() => mesh(cyl(1, 1, 1, 10), col, {parent, line}));
  return {ms, set(pts, r, c) { ms.forEach((m, i) => { m.visible = i < pts.length - 1; if (m.visible) { link(m, pts[i], pts[i + 1], r); if (c !== undefined && m.userData.c !== c) { m.material = toon(c); m.userData.c = c; } } }); }, hide() { ms.forEach((m) => (m.visible = false)); }};
};
/** Order in which the hung road pieces are placed: from both towers toward the middle. */
export const ORDER = [3, 12, 4, 11, 5, 10, 6, 9, 7, 8];

export const makeBridge = (scene) => {
  const root = group(scene), S = {}, H = TH - WY;
  /* towers */
  const towers = [-1, 1].map((s) => {
    const piv = group(root, {p: [s * TX, WY, 0]}), g = group(piv);
    for (const z of [-CZ, CZ]) mesh(box(0.5, H, 0.5, 0.06), ORG, {parent: g, p: [0, H / 2, z]});
    for (const y of [0.55, 4.3, 6.3, H - 0.3]) mesh(box(0.4, 0.42, 2 * CZ, 0.05), ORG2, {parent: g, p: [0, y, 0]});
    for (const z of [-CZ, CZ]) mesh(box(0.75, 0.2, 0.62, 0.08), DARK, {parent: g, p: [0, H + 0.06, z]});
    const base = mesh(box(1.6, 1.0, 3.3, 0.14), CONC, {parent: piv, p: [0, 0.2, 0]});
    return {piv, g, base, s};
  });
  /* naive posts on the banks */
  const posts = []; for (const s of [-1, 1]) for (const z of [-CZ, CZ]) { const p = group(root, {p: [s * PX, 0, z]}); mesh(cyl(0.11, 0.13, 1.5, 12), 0x8a5a3a, {parent: p, p: [0, 0.75, 0]}); posts.push({p, s}); }
  /* small piers under the side spans */
  const piers = [-1, 1].map((s) => mesh(box(0.5, 1.9, 1.5, 0.08), CONC, {parent: root, p: [s * 4.2, WY + 0.75, 0]}));
  /* anchorages */
  const anchors = [-1, 1].map((s) => { const g = group(root, {p: [s * (AX + 0.75), 0, 0]}); mesh(box(2.3, 1.7, 3.3, 0.16), CONC, {parent: g, p: [0, 0.85, 0]}); mesh(box(1.5, 0.5, 2.9, 0.1), 0xaeb3c0, {parent: g, p: [0.15 * s, 1.9, 0]}); return g; });
  /* cables: [side][main, left span, right span] */
  const cab = [-1, 1].map(() => [chain(root, 24, ROPE), chain(root, 6, ROPE), chain(root, 6, ROPE)]);
  /* road pieces and their hangers */
  const pieces = [...Array(NP)].map((_, i) => {
    const x = -BX + PW / 2 + i * PW, g = group(root);
    const plank = group(g); mesh(box(PW - 0.07, 0.1, 1.7, 0.03), WOOD, {parent: plank, p: [0, -0.05, 0]}); mesh(box(PW - 0.07, 0.012, 0.06, 0.004), 0x9c6532, {parent: plank, p: [0, 0.004, 0.3], line: 0});
    const steel = group(g); mesh(box(PW - 0.012, 0.1, 1.7, 0.02), ROAD, {parent: steel, p: [0, -0.05, 0]}); for (const z of [-0.86, 0.86]) mesh(box(PW - 0.012, 0.3, 0.07, 0.02), GIRD, {parent: steel, p: [0, -0.06, z], line: 4}); mesh(box(PW * 0.5, 0.012, 0.07, 0.004), 0xffd23f, {parent: steel, p: [0, 0.006, 0], line: 0});
    const truss = group(g, {p: [0, -0.12, 0]});
    for (const z of [-0.82, 0.82]) { mesh(box(PW, 0.09, 0.09, 0.02), ORG2, {parent: truss, p: [0, -0.72, z], line: 3}); mesh(box(0.07, 0.72, 0.07, 0.02), ORG2, {parent: truss, p: [-PW / 2 + 0.04, -0.36, z], line: 3}); const d = mesh(box(0.06, Math.hypot(PW, 0.7), 0.06, 0.02), ORG, {parent: truss, p: [0, -0.36, z], line: 3}); d.rotation.z = (i % 2 ? 1 : -1) * Math.atan2(PW, 0.7); }
    mesh(box(0.07, 0.07, 1.64, 0.02), ORG2, {parent: truss, p: [-PW / 2 + 0.04, -0.72, 0], line: 3});
    const hang = [-1, 1].map(() => mesh(cyl(1, 1, 1, 8), ROPE, {parent: root, line: 3}));
    return {i, x, g, plank, steel, truss, hang, main: Math.abs(x) < TX, ord: ORDER.indexOf(i)};
  });
  /* sliding joints at the towers and the dry-air unit */
  const joints = [-1, 1].map((s) => mesh(box(0.14, 0.03, 1.66, 0.01), 0xffd23f, {parent: root, p: [s * (TX + 0.05), DY + 0.012, 0], line: 3}));
  const dry = group(root, {p: [-TX, WY + 0.7, 1.25]}); mesh(box(0.8, 0.7, 0.6, 0.08), 0x3f8fe0, {parent: dry, p: [0, 0.35, 0]}); mesh(cyl(0.22, 0.22, 0.06, 20), 0xeaf4ff, {parent: dry, p: [0, 0.38, 0.31], r: [PI / 2, 0, 0], line: 3}); const fan = mesh(box(0.36, 0.07, 0.03, 0.01), DARK, {parent: dry, p: [0, 0.38, 0.35], line: 0});
  const duct = chain(root, 3, 0x6fc3ff);
  const rollers = [-1, 1].map((s) => mesh(cyl(0.07, 0.07, 1.5, 12), 0xffd23f, {parent: root, p: [s * (TX - 0.3), -0.8, 0], r: [PI / 2, 0, 0], line: 3}));

  const top = (s) => [s * (TX - H * Math.sin(S.lean)), WY + H * Math.cos(S.lean) * S.rise + 0.16];
  /** Height of the cable centre line at x. */
  const cy = (x) => {
    if (S.n === 0) return 1.3 - S.sag0 * (1 - (x / PX) ** 2);
    const [tx, ty] = top(1), ax = Math.abs(x);
    if (ax <= tx) return ty - (ty - S.low) * (1 - (ax / tx) ** 2);
    const k = (ax - tx) / (AX - tx); return lerp(ty, 1.0, k) - 0.3 * 4 * k * (1 - k);
  };
  const th = (x) => (Math.abs(x) < TX ? S.twist * Math.sin((PI * x) / TX) : 0), sw = (x) => (Math.abs(x) < TX ? S.sway * Math.cos((PI * x) / (2 * TX)) : 0), bob = (x) => (Math.abs(x) < TX ? S.bob * Math.cos((PI * x) / (2 * TX)) : 0);
  const cpt = (x, c) => [x, cy(x) + c * CZ * Math.sin(th(x)) * 0.7 + bob(x) * 0.5, c * CZ + sw(x)];
  const upd = () => {
    const n = S.n, r = n < 4 ? 0.045 : S.thick, col = n < 4 ? ROPE : n < 8 ? STEEL : S.wrap > 0.5 ? ORG : STEEL;
    towers.forEach((t) => { t.piv.visible = n >= 1; t.piv.rotation.z = t.s * S.lean; t.g.scale.y = Math.max(0.001, S.rise); t.base.visible = n >= 2; });
    posts.forEach((p) => { p.p.visible = n === 0; p.p.rotation.z = -p.s * S.post; p.p.position.y = S.rip * 0.9; p.p.position.x = p.s * (PX - S.rip * 1.4); });
    piers.forEach((p) => (p.visible = n >= 1)); anchors.forEach((a, i) => { a.visible = n >= 3 && S.adrop < 0.99; a.position.y = S.adrop * 9; });
    joints.forEach((j) => (j.visible = n >= 7)); rollers.forEach((j) => (j.visible = n >= 7)); dry.visible = n >= 8; fan.rotation.z = S.fan;
    if (n >= 8) duct.set([[-TX, WY + 1.4, 1.25], [-TX + 0.02, 1.6, 1.22], [-TX + 0.3, 3.2, 1.0], [-TX + 0.75, cy(-TX + 0.75), CZ]], 0.05); else duct.hide();
    const [tx] = top(1), x0 = n === 0 ? PX - S.rip * 1.4 : tx;
    [-1, 1].forEach((c, ci) => {
      const m = 24, k = Math.round(m * clamp(S.draw)), pts = []; for (let i = 0; i <= k; i++) { const x = -x0 + (2 * x0 * i) / m; pts.push(cpt(x, c)); }
            cab[ci][0].set(pts, r, col);
      [-1, 1].forEach((s, si) => { if (n < 3) return cab[ci][1 + si].hide(); const q = [], kk = Math.round(6 * clamp(S.sdraw)); for (let i = 0; i <= kk; i++) q.push(cpt(s * lerp(tx, AX, i / 6), c)); cab[ci][1 + si].set(q, r, col); });
    });
    pieces.forEach((p) => {
      const x = p.x, g = p.g; let y, rz = 0, rx = 0, z = 0, show = true, hung = n === 0 || p.main, lift = 0;
      if (n === 0) { y = cy(x) - 0.85; rz = Math.atan((2 * S.sag0 * x) / PX ** 2); show = p.i < S.plankN; const d = clamp(S.plankN - p.i); y += (1 - d) ** 2 * 2.5; }
      else { y = DY; if (p.main) { y -= S.dip * (1 - (x / TX) ** 2); y += bob(x); rx = th(x); z = sw(x); } }
      if (n >= 5 && p.main) { const d = S.deckK - p.ord; show = d > 0; lift = clamp(d); y -= (1 - lift) ** 2 * 3.2; }
      if (S.fall > 0 && n === 0) { y -= S.fall * S.fall * 7 * (0.6 + 0.4 * rnd(p.i)); rz += S.fall * (rnd(p.i + 5) - 0.5) * 3; }
      let broke = false; if (S.brk > 0 && Math.abs(x) < S.brkW) { const b = Math.max(0, S.brk - Math.abs(x) * 0.12); if (b > 0) { broke = true; y -= b * b * 9; rx += b * (rnd(p.i) - 0.5) * 5; rz += b * (rnd(p.i + 9) - 0.5) * 3; } }
      g.visible = show && y > WY - 0.6; g.position.set(x + (p.main ? (S.grow * x) / TX : 0), y, z); g.rotation.set(rx, 0, rz);
      p.plank.visible = n < 5; p.steel.visible = n >= 5; p.truss.visible = n >= 6; p.truss.scale.y = Math.max(0.001, S.trussK);
      p.hang.forEach((h, ci) => { const c = ci ? 1 : -1; h.visible = show && hung && !broke && lift >= 0.999 * (n >= 5 && p.main ? 1 : 0) && S.draw > (x + x0) / (2 * x0) && S.fall <= 0; if (!h.visible) return;
        const a = cpt(x, c), b = [x, y + c * CZ * Math.sin(rx), z + c * CZ * Math.cos(rx)]; link(h, a, b, n < 5 ? 0.025 : 0.03); const hc = n < 5 ? ROPE : DARK; if (h.userData.c !== hc) { h.material = toon(hc); h.userData.c = hc; } });
    });
  };
  const api = {root, S, towers, anchors, pieces, dry, cy, cpt, top, upd,
    /** Reset to stage n with everything at rest. */
    parts(n) { Object.assign(S, {n, sag0: 0.45, lean: 0, rise: 1, low: 1.35, thick: 0.14, twist: 0, sway: 0, bob: 0, dip: 0, draw: 1, sdraw: 1, plankN: NP, deckK: 99, trussK: 1, brk: 0, brkW: 1.75, post: 0, rip: 0, fall: 0, adrop: 0, fan: 0, wrap: 1, grow: 0}); root.visible = true; upd(); return api; },
    /** Change state values, then re-pose. */
    set(o) { Object.assign(S, o); upd(); return api; },
  };
  return api.parts(0);
};

const plane = (g, w, d, c, p, o = {}) => mesh(new THREE.PlaneGeometry(w, d), c, {parent: g, p, r: [-PI / 2, 0, 0], line: 0, ...o});
/** River between two green banks; road runs off both ends of the bridge. */
export const river = (scene, o = {}) => {
  const g = group(scene); plane(g, 400, 300, o.water || 0x3fa9e8, [0, WY, -60]);
  for (let i = 0; i < 16; i++) plane(g, 1.6 + rnd(i) * 2, 0.07, 0xbfe6ff, [(rnd(i + 3) - 0.5) * 9.5, WY + 0.01, 6 - rnd(i + 7) * 26], {shadow: false});
  for (const s of [-1, 1]) { mesh(box(70, 7, 160, 0.5), 0x7ccc62, {parent: g, p: [s * (BX + 35), -3.5, -50], line: 4}); mesh(box(0.5, 1.5, 160, 0.1), 0xc9a36a, {parent: g, p: [s * (BX + 0.1), -0.9, -50], line: 0}); plane(g, 70, 1.7, 0x8d93a8, [s * (BX + 35), 0.015, 0]); for (let i = 0; i < 12; i++) plane(g, 0.6, 0.07, 0xffffff, [s * (BX + 0.8 + i * 1.5), 0.02, 0]);
    for (let i = 0; i < 6; i++) tree(g, [s * (7 + rnd(i + s) * 13), 0, -6 - rnd(i * 3 + s) * 16], 1.1 + rnd(i) * 0.6); }
  for (let i = 0; i < 9; i++) mesh(ball(12, 24, 14), i % 2 ? 0x5fb457 : 0x6cc063, {parent: g, p: [-64 + i * 16, -4, -95 - rnd(i) * 10], s: [1.5, 0.8 + rnd(i + 3) * 0.5, 0.6], line: 0, shadow: false});
  [[-12, 17, -50, 3], [11, 21, -56, 3.6], [1, 26, -62, 4], [-24, 23, -60, 3.2], [26, 16, -56, 2.8]].forEach(([x, y, z, s]) => cloud(g, [x, y, z], s));
  return g;
};
/** Little freighter, bow toward +z. */
export const ship = (parent) => { const g = group(parent); mesh(box(1.1, 0.6, 3.6, 0.2), 0x3b5a9a, {parent: g, p: [0, 0.2, 0]}); mesh(box(1.0, 0.12, 3.5, 0.04), 0xe9edf5, {parent: g, p: [0, 0.55, 0], line: 3}); mesh(box(0.8, 0.8, 0.8, 0.1), 0xf7f3ea, {parent: g, p: [0, 1.0, -1.1]}); mesh(cyl(0.16, 0.16, 0.6, 12), 0xe2574c, {parent: g, p: [0, 1.6, -1.2]}); for (let i = 0; i < 3; i++) mesh(box(0.7, 0.4, 0.6, 0.04), [0xff8a3d, 0x57b8e8, 0xf5c33b][i], {parent: g, p: [0, 0.82, -0.2 + i * 0.7], line: 3}); return g; };
