// Cutaway props for the suspension bridge film. Each rig is a group that a shot drops into a plain studio (floor at y = -4).
import {THREE, clamp, lerp, rnd, mesh, group, box, ball, cyl, ringGeo, toon, arrow, paint} from '../../lib/core.js';
import {worker} from '../2026-12-24-build-a-concrete-truck/sets.js';
import {chain, ORG, ORG2, CONC, ROPE, STEEL, DARK, ROAD, GIRD} from './bridge.js';

const PI = Math.PI, RED = 0xff4b4b, GRN = 0x35c26b, RUST = 0xb5562a;
export const rigs = (keep) => {
  /* rope with a weight: the flatter the rope, the bigger the pull on its ends */
  const rope = (() => {
    const g = keep(group(null)), HX = 2.6, HY = 5.8, ch = chain(g, 2, ROPE);
    for (const s of [-1, 1]) { mesh(box(0.34, 10, 0.34, 0.06), 0x8a5a3a, {parent: g, p: [s * (HX + 0.1), HY - 4.8, -0.1]}); mesh(ball(0.2, 14, 10), DARK, {parent: g, p: [s * HX, HY, 0.1]}); }
    const w = group(g); mesh(box(1, 1, 1, 0.14), 0x8b93a7, {parent: w, p: [0, -0.85, 0]}); mesh(ringGeo(0.17, 0.05, 16), DARK, {parent: w, p: [0, -0.22, 0]});
    const ar = [RED, GRN].map((c) => [-1, 1].map(() => arrow(g, 1, c, {t: 0.12})));
    return {g, set(sag, k, col, wy = 0) {
      ch.set([[-HX, HY, 0], [0, HY - sag, 0], [HX, HY, 0]], 0.07); w.position.set(0, HY - sag + wy, 0);
      const len = clamp(0.4 / (sag / Math.hypot(HX, sag)), 0.75, 2.5) * k;
      ar.forEach((pair, ci) => pair.forEach((m, i) => { const s = i ? 1 : -1; m.visible = (ci ? GRN : RED) === col && len > 0.08; m.position.set(s * HX, HY, 0.45); m.rotation.z = Math.atan2(-sag, -s * HX) - PI / 2; m.scale.set(1, Math.max(0.05, len), 1); }));
    }};
  })();

  /* slice through the river: water, soft mud, firm ground; a tower stub and the caisson */
  const cais = (() => {
    const g = keep(group(null));
    mesh(box(11, 3.5, 0.6, 0.02), 0x7d8296, {parent: g, p: [0, -2.25, 0], line: 0}); mesh(box(11, 2.5, 0.6, 0.02), 0x8a5a3a, {parent: g, p: [0, 0.75, 0], line: 0}); mesh(box(11, 2, 0.5, 0.02), 0x57b8e8, {parent: g, p: [0, 3, 0], line: 0}); mesh(box(11, 0.1, 0.52, 0.02), 0xdff3ff, {parent: g, p: [0, 4, 0], line: 0});
    for (let i = 0; i < 14; i++) mesh(ball(0.16 + rnd(i) * 0.16, 8, 6), 0x6a6f84, {parent: g, p: [-5 + rnd(i * 3) * 10, -0.9 - rnd(i * 7) * 2.6, 0.3], line: 0, shadow: false}); for (let i = 0; i < 10; i++) mesh(ball(0.1 + rnd(i) * 0.1, 8, 6), 0x9c6a44, {parent: g, p: [-5 + rnd(i * 5) * 10, 1.7 - rnd(i * 9) * 1.9, 0.3], line: 0, shadow: false});
    const stub = group(g); mesh(box(1.1, 4, 0.8, 0.08), ORG, {parent: stub, p: [0, 2, 0.5]}); mesh(box(1.5, 0.3, 0.9, 0.06), ORG2, {parent: stub, p: [0, 3.2, 0.5]}); mesh(box(1.5, 0.3, 0.9, 0.06), ORG2, {parent: stub, p: [0, 0.6, 0.5]});
    const bx = group(g, {p: [0, 0, 0.5]}); mesh(box(2.8, 5.2, 0.1, 0.02), 0x343a56, {parent: bx, p: [0, 2.6, -0.14], line: 0}); for (const s of [-1, 1]) mesh(box(0.32, 5.2, 0.9, 0.05), CONC, {parent: bx, p: [s * 1.56, 2.6, 0]});
    const fill = mesh(box(2.8, 1, 0.6, 0.02), 0xaeb3c0, {parent: bx, line: 3});
    const crew = [-1, 1].map((s) => { const w = worker(bx, s < 0 ? 0xff8a3d : 0x4f9be8); w.scale.setScalar(0.62); w.position.set(s * 0.62, 0.02, 0.1); w.rotation.y = -s * 0.5; return w; });
    const spoil = [...Array(6)].map((_, i) => mesh(ball(0.2 + rnd(i) * 0.1, 10, 8), 0x8a5a3a, {parent: bx, line: 3, shadow: false}));
    return {g, box: bx, set(o) {
      stub.visible = !!o.stub; if (o.stub) { stub.position.set(o.stub[0], o.stub[1], 0); stub.rotation.z = o.stub[2]; }
      bx.visible = o.box !== null && o.box !== undefined; if (!bx.visible) return; bx.position.y = o.box; const f = o.fill || 0; fill.visible = f > 0.01; fill.scale.y = Math.max(0.01, 5.2 * f); fill.position.set(0, 2.6 * f, -0.02);
      crew.forEach((w, i) => { w.visible = !!o.crew; const u = w.userData, s = Math.sin((o.dig || 0) * 11 + i * 2); u.armL.rotation.set(-1.0 + 0.6 * s, 0, 0); u.armR.rotation.set(-1.0 + 0.6 * s, 0, 0); u.top.rotation.x = 0.3 + 0.15 * s; });
      spoil.forEach((m, i) => { const on = o.spoil !== undefined && o.spoil >= 0, u = on ? ((o.spoil * 1.3 + i / 6) % 1) : 0; m.visible = on; m.position.set((i % 2 ? 0.25 : -0.25), 0.6 + 6.5 * u, 0.25); });
    }};
  })();

  /* clothesline: every wet thing you hang pulls the poles together */
  const line = (() => {
    const g = keep(group(null)), ch = chain(g, 12, 0xf7f3ea), PXX = 2.5, PYY = 5.3, LEN = PYY + 4;
    const poles = [-1, 1].map((s) => { const p = group(g, {p: [s * PXX, -4, 0]}); mesh(cyl(0.11, 0.14, LEN, 12), 0x8b93a7, {parent: p, p: [0, LEN / 2, 0]}); mesh(box(0.9, 0.12, 0.12, 0.04), 0x8b93a7, {parent: p, p: [0, LEN - 0.05, 0]}); return p; });
    const cols = [0x57b8e8, 0xf5c33b, 0xe86fa8, 0x5fc25a], items = cols.map((c, i) => { const m = group(g); mesh(box(0.85, 1.5 - (i % 2) * 0.3, 0.1, 0.05), c, {parent: m, p: [0, -0.8 + (i % 2) * 0.15, 0]}); for (const x of [-0.25, 0.25]) mesh(box(0.1, 0.22, 0.16, 0.03), 0xc98a4b, {parent: m, p: [x, -0.05, 0], line: 3}); return m; });
    return {g, set(nf, t) {
      const n = clamp(nf, 0, 4), a = 0.013 * n, tx = PXX - LEN * Math.sin(a), ty = -4 + LEN * Math.cos(a), sag = 0.35 + 0.33 * n; poles.forEach((p, i) => (p.rotation.z = (i ? 1 : -1) * a));
      const y = (x) => ty - sag * (1 - (x / tx) ** 2), pts = []; for (let i = 0; i <= 12; i++) { const x = -tx + (2 * tx * i) / 12; pts.push([x, y(x), 0]); } ch.set(pts, 0.035);
      items.forEach((m, i) => { const d = clamp(nf - i); m.visible = d > 0; const x = -1.5 + i * 1.0; m.position.set(x, y(x) + (1 - d) ** 2 * 3, 0.05); m.rotation.z = 0.06 * Math.sin(t * 3 + i); });
    }};
  })();

  /* one bridge wire next to a pencil */
  const pencil = keep(group(null));
  { const p = group(pencil, {p: [-1.15, 3, 0]}); mesh(cyl(0.42, 0.42, 4.4, 6), 0xffc53a, {parent: p}); mesh(new THREE.ConeGeometry(0.42, 0.9, 6), 0xf2d2a0, {parent: p, p: [0, -2.65, 0], r: [PI, 0, 0]}); mesh(new THREE.ConeGeometry(0.14, 0.3, 6), DARK, {parent: p, p: [0, -2.96, 0], r: [PI, 0, 0], line: 3}); mesh(cyl(0.44, 0.44, 0.4, 16), 0xc7d0de, {parent: p, p: [0, 2.35, 0]}); mesh(cyl(0.4, 0.4, 0.5, 16), 0xf28bb8, {parent: p, p: [0, 2.75, 0]});
    const w = group(pencil, {p: [1.15, 3, 0]}); mesh(cyl(0.29, 0.29, 6.2, 24), STEEL, {parent: w}); mesh(cyl(0.2, 0.2, 0.02, 20), 0xf7f9ff, {parent: w, p: [0, 3.11, 0], line: 0, glow: 0.4}); }

  /* cross-section of a main cable */
  const xsec = (() => {
    const g = keep(group(null)), c0 = group(g, {p: [0, 3, 0]}), dots = [];
    for (let q = -5; q <= 5; q++) for (let r = -5; r <= 5; r++) { if (Math.abs(q + r) > 5) continue; const m = mesh(cyl(0.155, 0.155, 0.5, 14), STEEL, {parent: c0, r: [PI / 2, 0, 0], line: 3}); dots.push({m, x: q + r / 2, y: r * 0.866, j: dots.length}); }
    const ring = mesh(ringGeo(1, 0.14, 48), 0xffd23f, {parent: c0, p: [0, 0, 0.1]}), wrap = mesh(ringGeo(1, 0.11, 48), ORG, {parent: c0, p: [0, 0, 0.12]});
    const rain = [...Array(9)].map((_, i) => mesh(ball(0.12, 10, 8), 0x6fc3ff, {parent: c0, line: 3, shadow: false, glow: 0.3}));
    const steel = toon(STEEL), rusty = toon(RUST), rusty2 = toon(0xd98b4a);
    return {g, wrap, set(o) {
      const s = lerp(0.46, 0.335, o.tight); dots.forEach((d) => { const j = (1 - o.tight) * 0.14; d.m.position.set(d.x * s + (rnd(d.j) - 0.5) * j, d.y * s + (rnd(d.j + 50) - 0.5) * j, 0); const rr = Math.hypot(d.x, d.y) / 5.2, ru = (o.rust || 0) * 1.25 - rr * 0.9 - rnd(d.j * 3) * 0.25; d.m.material = ru > 0.2 ? rusty : ru > 0 ? rusty2 : steel; });
      ring.visible = !!o.ring; ring.scale.setScalar(5.4 * s + 0.28); wrap.visible = (o.wrap || 0) > 0.01; wrap.scale.setScalar(lerp(3.4, 2.02, clamp(o.wrap || 0, 0, 1.12)));
      rain.forEach((m, i) => { const on = o.rain !== undefined, u = on ? o.rain - i * 0.22 : -1; m.visible = on && u > 0; if (!m.visible) return; const x0 = -1.6 + i * 0.4, top = Math.sqrt(Math.max(0, 1.85 ** 2 - x0 ** 2)), tx = dots[(i * 9 + 4) % dots.length]; let x = x0, y;
        if (u < 0.45) y = lerp(6, top, (u / 0.45) ** 2); else { const k = clamp((u - 0.45) / 0.9); x = lerp(x0, tx.x * s + s * 0.5, k); y = lerp(top, tx.y * s + s * 0.29, k); } m.position.set(x, y, 0.3); m.scale.setScalar(u < 0.45 ? 1 : lerp(1, 0.6, clamp((u - 0.45) / 0.9))); });
    }};
  })();

  /* slice across the road: thin deck with solid sides, then the stiffening truss under it */
  const deck = (() => {
    const g = keep(group(null)), pv = group(g, {p: [0, 2.6, 0]}), HW = 1.6;
    mesh(box(2 * HW, 0.16, 1.4, 0.03), ROAD, {parent: pv}); mesh(box(0.4, 0.012, 1.4, 0.004), 0xffd23f, {parent: pv, p: [0, 0.09, 0], line: 0});
    const sides = [-1, 1].map((s) => mesh(box(0.14, 0.7, 1.4, 0.03), GIRD, {parent: pv, p: [s * HW, 0, 0]}));
    const tr = group(pv, {p: [0, -0.1, 0]}); for (const z of [-0.62, 0.62]) { mesh(box(2 * HW, 0.13, 0.13, 0.03), ORG2, {parent: tr, p: [0, -1.5, z], line: 4}); for (const s of [-1, 1]) { mesh(box(0.12, 1.5, 0.12, 0.03), ORG2, {parent: tr, p: [s * (HW - 0.08), -0.75, z], line: 4}); const d = mesh(box(0.1, Math.hypot(HW, 1.4), 0.1, 0.03), ORG, {parent: tr, p: [s * HW / 2, -0.75, z], line: 4}); d.rotation.z = s * Math.atan2(HW, 1.4); } mesh(box(0.12, 1.5, 0.12, 0.03), ORG2, {parent: tr, p: [0, -0.75, z], line: 4}); }
    const cabs = [-1, 1].map((s) => mesh(cyl(0.26, 0.26, 1.4, 24), STEEL, {parent: g, p: [s * (HW + 0.15), 5.9, 0], r: [PI / 2, 0, 0]})), hang = [-1, 1].map(() => chain(g, 1, DARK));
    const ws = [RED, GRN].map((c) => [...Array(6)].map(() => { const m = arrow(g, 1.2, c, {t: 0.085}); m.rotation.z = -PI / 2; return m; }));
    return {g, side: sides[0], set(o) {
      pv.rotation.z = o.rock; tr.visible = o.truss > 0.01; tr.scale.y = Math.max(0.01, o.truss);
      hang.forEach((h, i) => { const s = i ? 1 : -1, c = Math.cos(o.rock), sn = Math.sin(o.rock); h.set([[s * (HW + 0.15), 5.65, 0], [s * HW * c, 2.6 + s * HW * sn + 0.35, 0]], 0.045); });
      ws.forEach((list, ci) => list.forEach((m, i) => { const on = o.wind >= 0 && (ci ? GRN : RED) === o.col, y = o.through ? [0.75, 1.3, 1.85, 1.0, 1.55, 3.6][i] : [3.15, 2.6, 2.05, 2.9, 2.3, 1.75][i], x = -5.6 + ((o.wind * 5 + i * 1.6) % 9.6); m.visible = on && (o.through ? x < 3.4 : x < -HW - 1.35); m.position.set(x, y, o.through ? 0 : 0.75); }));
    }};
  })();

  /* a length of wrapped cable with dry air pumped through it */
  const air = (() => {
    const g = keep(group(null)), Y0 = 3.0;
    mesh(cyl(0.75, 0.75, 9, 28), ORG, {parent: g, p: [0, Y0, 0], r: [0, 0, PI / 2]}); for (let i = 0; i < 6; i++) mesh(cyl(0.79, 0.79, 0.1, 28), ORG2, {parent: g, p: [-3.5 + i * 1.4, Y0, 0], r: [0, 0, PI / 2], line: 0});
    mesh(cyl(0.98, 0.98, 0.8, 28), 0x3f8fe0, {parent: g, p: [-2.5, Y0, 0], r: [0, 0, PI / 2]}); mesh(cyl(0.98, 0.98, 0.6, 28), 0x8b93a7, {parent: g, p: [2.6, Y0, 0], r: [0, 0, PI / 2]}); mesh(cyl(0.2, 0.2, 0.7, 14), 0x8b93a7, {parent: g, p: [2.6, Y0 - 1.2, 0]});
    const unit = group(g, {p: [-2.5, -1.0, 0.2]}); mesh(box(2.0, 1.7, 1.3, 0.14), 0x3f8fe0, {parent: unit}); mesh(cyl(0.55, 0.55, 0.08, 28), 0xeaf4ff, {parent: unit, p: [0, 0.1, 0.67], r: [PI / 2, 0, 0], line: 3}); const fan = group(unit, {p: [0, 0.1, 0.73]}); for (let i = 0; i < 3; i++) mesh(box(0.16, 0.95, 0.03, 0.02), DARK, {parent: fan, r: [0, 0, (i * PI) / 3], line: 0});
    mesh(cyl(0.2, 0.2, 2.5, 14), 0x6fc3ff, {parent: g, p: [-2.5, Y0 - 1.9, 0]});
    const puffs = [...Array(8)].map(() => { const m = arrow(g, 0.9, 0xdff3ff, {t: 0.07}); m.rotation.z = -PI / 2; return m; });
    const wet = [...Array(5)].map((_, i) => mesh(ball(0.13, 10, 8), 0x6fc3ff, {parent: g, line: 3, shadow: false}));
    return {g, set(u) { fan.rotation.z = u * 14; puffs.forEach((m, i) => { const k = ((u * 0.55 + i / 8) % 1); m.position.set(-2.1 + 4.4 * k, Y0 + (i % 2 ? 1.05 : -1.05) * 0 + (i % 2 ? 0.95 : -0.95), 0.2); m.visible = u > 0.2; }); wet.forEach((m, i) => { const k = ((u * 0.8 + i / 5) % 1); m.visible = u > 1.0; m.position.set(2.6 + (rnd(i) - 0.5) * 0.3, Y0 - 1.6 - 3.2 * k * k, 0); }); }};
  })();

  /* humidity dial */
  const gauge = (() => {
    const g = keep(group(null)), c0 = group(g, {p: [0, 3, 0]}), A = 2.1;
    mesh(cyl(2.75, 2.75, 0.4, 48), DARK, {parent: c0, r: [PI / 2, 0, 0]});
    const tex = paint(1024, 1024, (c) => { c.fillStyle = '#fbf7ee'; c.beginPath(); c.arc(512, 512, 512, 0, 7); c.fill(); const ang = (p) => -PI / 2 + ((p - 50) / 50) * A;
      for (const [a, b, col] of [[0, 40, '#35c26b'], [40, 60, '#f5c33b'], [60, 100, '#ff4b4b']]) { c.strokeStyle = col; c.lineWidth = 90; c.beginPath(); c.arc(512, 512, 400, ang(a), ang(b)); c.stroke(); }
      c.fillStyle = '#1b1830'; c.font = '800 78px Baloo'; c.textAlign = 'center'; c.textBaseline = 'middle'; for (const p of [0, 20, 40, 60, 80, 100]) { const a = ang(p); c.fillText(String(p), 512 + Math.cos(a) * 285, 512 + Math.sin(a) * 285); } c.font = '800 70px Baloo'; c.fillText('% HUMIDITY', 512, 800); });
    mesh(new THREE.CircleGeometry(2.5, 48), 0xffffff, {parent: c0, p: [0, 0, 0.21], mat: new THREE.MeshBasicMaterial({map: tex}), line: 0, shadow: false});
    const nd = group(c0, {p: [0, 0, 0.3]}); mesh(box(0.14, 2.1, 0.08, 0.03), 0x1b1830, {parent: nd, p: [0, 0.85, 0], line: 0}); mesh(cyl(0.24, 0.24, 0.14, 20), 0xff4b4b, {parent: nd, r: [PI / 2, 0, 0], line: 3});
    return {g, set(p) { nd.rotation.z = -((p - 50) / 50) * A; }};
  })();
  return {rope, cais, line, pencil, xsec, deck, air, gauge};
};
