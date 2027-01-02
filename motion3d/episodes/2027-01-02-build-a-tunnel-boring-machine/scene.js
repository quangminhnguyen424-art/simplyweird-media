// "If you build a tunnel boring machine, don't forget the rings": cut to the voice. One world seen in section, plus cutaway studios.
import {THREE, clamp, lerp, prog, smooth, ease, spring, drop, rnd, mesh, group, box, ball, cyl, ringGeo, extrude, poly} from '../../lib/core.js';
import {makeFilm} from '../../lib/film.js';
import {tree, house, cloud} from '../../lib/props.js';
import {worker} from '../2026-12-24-build-a-concrete-truck/sets.js';
import {studio} from '../2026-12-31-build-an-excavator/sets.js';
import {makeBorer, shell, R, RING, SEGW, STEEL, STEEL2, DARK, YEL, ORANGE, CONC, MUCK, GROUT, WHITE, GREEN} from './borer.js';

export const build = (st, words) => {
  const PI = Math.PI, SUR = 5.2, SOIL = 0xdba869, SOIL2 = 0xc08a4c, WET = 0x5f86a8;
  const ZB = 1.55, V = (x, y, z, qx, qy, qz, fov = 34) => ({p: [qx + (x - qx) * ZB, qy + (y - qy) * ZB + 0.6, qz + (z - qz) * ZB], q: [qx, qy + 0.5, qz], fov});
  /* ---------- the world in section: street on top, soil wall behind, soil still to dig ahead ---------- */
  const dig = st.scene('#3fa4ee', '#dff5ff', {horizon: 0.5, area: 16});
  mesh(box(160, SUR + 9, 10, 0.02), SOIL, {parent: dig, p: [0, (SUR - 9) / 2, -7.4], line: 0});
  for (let i = 0; i < 5; i++) mesh(box(160, 0.16 + 0.1 * rnd(i), 0.04, 0.01), SOIL2, {parent: dig, p: [0, -5.5 + i * 2.3 + rnd(i + 3), -2.38], line: 0, shadow: false});
  for (let i = 0; i < 40; i++) mesh(ball(0.14 + 0.16 * rnd(i), 8, 6), i % 3 ? SOIL2 : 0x8f8f9a, {parent: dig, p: [-40 + i * 2.1 + rnd(i) * 1.5, -6 + rnd(i + 7) * 10.6, -2.36], s: [1, 0.7, 0.2], line: 0, shadow: false});
  mesh(box(160, 0.36, 10, 0.02), 0x62b84f, {parent: dig, p: [0, SUR + 0.02, -7.4], line: 0});
  mesh(box(160, 0.06, 2.2, 0.01), 0x5a5d6e, {parent: dig, p: [0, SUR + 0.2, -4.2], line: 0});
  mesh(box(160, 6, 9, 0.02), 0xb57c42, {parent: dig, p: [0, -R - 3, 2.1], line: 0});
  const town = group(dig); const homes = [];
  for (let i = 0; i < 9; i++) { const h = group(town, {p: [-34 + i * 8.5, SUR + 0.2, -7.2]}); house(h, [0, 0, 0], [0xf2c9a0, 0xf4f1ea, 0xbfe3f5][i % 3], [0xd8574a, 0x4f7fd8, 0x5aa867][i % 3], 1.15); homes.push(h); tree(town, [-30 + i * 8.5, SUR + 0.2, -8.6], 1.0 + 0.3 * rnd(i)); }
  for (let i = 0; i < 5; i++) cloud(dig, [-30 + i * 15, 13 + 2 * rnd(i), -16], 1.3);
  const bore = mesh(box(1, 2 * R, 0.04, 0.01), 0x6b4a3a, {parent: dig, line: 0, shadow: false});
  const face = group(dig); mesh(box(1, R + SUR, 5.4, 0.02), 0xcf9a5c, {parent: face, p: [0.5, (SUR - R) / 2, 0.35], line: 0}); mesh(box(1, 0.36, 5.4, 0.02), 0x62b84f, {parent: face, p: [0.5, SUR + 0.02, 0.35], line: 0});
  const k = makeBorer(dig);
  /** Soil ahead starts at x; the dark bored hole on the back wall runs from x0 up to it. */
  const ground = (x, x0 = -60) => { face.position.x = x; face.scale.x = 70; bore.scale.x = Math.max(0.01, x - x0); bore.position.set((x + x0) / 2, 0, -2.34); };
  const at = (x) => { k.root.position.x = x; ground(x + 0.2); st.sunAt(dig, x - 2, 0, 0); };
  /* concrete rings and grout live in the world, not on the machine */
  const rings = [...Array(16)].map(() => { const g = group(dig); shell(RING, SEGW - 0.05, CONC, {parent: g}); for (const y of [RING, -RING]) mesh(box(SEGW - 0.05, 0.12, 0.12, 0.02), 0xaab0bd, {parent: g, p: [0, y, 0], line: 3}); mesh(ringGeo(RING, 0.05, 36, PI), 0x8d93a3, {parent: g, p: [SEGW / 2 - 0.03, 0, 0], r: [0, PI / 2, PI / 2], line: 0}); return g; });
  /** n rings, the newest with its front edge at x; pop scales the newest in. */
  const ringsAt = (n, x, pop = 1) => rings.forEach((g, i) => { g.visible = i < n; g.position.set(x - SEGW / 2 - i * SEGW, 0, 0); g.scale.setScalar(i === 0 ? Math.max(0.01, pop) : 1); });
  const grout = [1, -1].map((s) => mesh(box(1, R - RING, 0.06, 0.01), GROUT, {parent: dig, p: [0, s * (R + RING) / 2, -2.3], line: 0, shadow: false}));
  const groutTo = (x0, x1) => grout.forEach((m) => { m.visible = x1 > x0 + 0.02; m.scale.x = Math.max(0.01, x1 - x0); m.position.x = (x0 + x1) / 2; });
  /** Thrust cycle c: push one ring width, pull the rods back, set the next ring. Returns the push fraction. */
  const cycle = (X0, c, base = 3) => { const n = Math.floor(c), f = c - n, e = f < 0.55 ? smooth(f / 0.55) : 1 - smooth(clamp((f - 0.55) / 0.15)); at(X0 + (n + (f < 0.55 ? e : 1)) * SEGW); k.ram(e); const built = f > 0.74; ringsAt(base + n + (built ? 1 : 0), X0 + (n + (built ? 1 : 0)) * SEGW - 4.85, built ? clamp(spring(f, 0.74, 9, 14), 0, 1.15) : 1); k.arm.rotation.x = c * PI * 2 * 3; return f < 0.55 ? e : 1; };

  const ex = [], keep = (o) => { ex.push(o); return o; };
  const F = makeFilm(st, words, {z0: 1, reset: () => { ex.forEach((o) => (o.visible = false)); k.root.visible = true; if (k.root.parent !== dig) dig.add(k.root); rings.forEach((g) => (g.visible = false)); grout.forEach((g) => (g.visible = false)); homes.forEach((h) => { h.position.y = SUR + 0.2; h.rotation.z = 0; }); k.tools.scale.setScalar(1); k.shield.position.set(0, 0, 0); k.head.position.set(0, 0, 0); k.fill.material.color.set(MUCK); }});
  const {O, L, shot, fx, label, badge} = F;
  const end = (s) => { st.draw(s); st.vignette(); };
  const mark = (ok, x, y, k0, t, r = 70) => O.mark(ok, x, y, r, clamp(spring(t, k0, 2.4, 8), 0, 1.2));
  const blobs = (scene, n, col, r = 0.16) => [...Array(n)].map((_, i) => keep(mesh(ball(r * (0.7 + rnd(i) * 0.6), 10, 8), Array.isArray(col) ? col[i % col.length] : col, {parent: scene, line: 3, shadow: false})));
  const spray = (list, a, t, on, v = [2, 4, 0], sp = 1.2, cyc = 0.9, floor = -R) => list.forEach((m, i) => { const u = (((t / cyc + rnd(i * 7)) % 1) + 1) % 1 * cyc, born = t - u; m.visible = on(born); m.position.set(a[0] + (v[0] + (rnd(i) - 0.5) * sp) * u, a[1] + (v[1] + (rnd(i + 3) - 0.5) * sp) * u - 6 * u * u, a[2] + (v[2] + (rnd(i + 5) - 0.5) * sp) * u); if (m.position.y < floor) m.visible = false; });
  /** 2D arrow on the picture. */
  const arrow = (x0, y0, x1, y1, col, q = 1, w = 22) => { if (q <= 0.02) return; const c = st.c, ex1 = lerp(x0, x1, Math.min(1, q)), ey1 = lerp(y0, y1, Math.min(1, q)), a = Math.atan2(y1 - y0, x1 - x0); c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; for (const [cc, ww] of [['#1b1830', w + 14], [col, w]]) { c.strokeStyle = cc; c.fillStyle = cc; c.lineWidth = ww; c.beginPath(); c.moveTo(x0, y0); c.lineTo(ex1, ey1); c.stroke(); c.beginPath(); const h = w * 2.4 + (ww - w) * 0.6; c.moveTo(ex1 + Math.cos(a) * h, ey1 + Math.sin(a) * h); c.lineTo(ex1 + Math.cos(a + 2.4) * h, ey1 + Math.sin(a + 2.4) * h); c.lineTo(ex1 + Math.cos(a - 2.4) * h, ey1 + Math.sin(a - 2.4) * h); c.closePath(); c.fill(); } c.restore(); };
  const gauge = (x, y, r, v, q = 1) => { if (q <= 0.02) return; const c = st.c; c.save(); c.translate(x, y); c.scale(q, q); c.fillStyle = '#1b1830'; c.beginPath(); c.arc(0, 0, r + 12, 0, 7); c.fill(); c.fillStyle = '#fffaf0'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); for (let i = 0; i <= 8; i++) { const a = PI * 0.8 + (i / 8) * PI * 1.4; c.strokeStyle = i > 5 ? '#e5484d' : '#1b1830'; c.lineWidth = 8; c.beginPath(); c.moveTo(Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78); c.lineTo(Math.cos(a) * r * 0.93, Math.sin(a) * r * 0.93); c.stroke(); } const a = PI * 0.8 + clamp(v) * PI * 1.4; c.strokeStyle = '#e5484d'; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72); c.stroke(); c.fillStyle = '#1b1830'; c.beginPath(); c.arc(0, 0, 13, 0, 7); c.fill(); c.restore(); };

  /* ---------- cast and props ---------- */
  const you = keep(worker(dig)), mate = keep(worker(dig, 0x4f9be8));
  const stand = (w, scene, x, y, z, ry = 0, s = 0.62) => { if (w.parent !== scene) scene.add(w); w.visible = true; w.position.set(x, y, z); w.rotation.set(0, ry, 0); w.scale.setScalar(s); const u = w.userData; u.top.rotation.set(0, 0, 0); u.head.rotation.set(0, 0, 0); u.armL.rotation.set(0, 0, -0.12); u.armR.rotation.set(0, 0, 0.12); return u; };
  const cheer = (u, t, on = true) => { u.armL.rotation.z = -0.12 - 2.5 * (on ? 1 : 0); u.armR.rotation.z = 0.12 + 2.5 * (on ? 1 : 0); return on ? 0.14 * Math.abs(Math.sin(t * 9)) : 0; };
  const dust = blobs(dig, 14, [SOIL, SOIL2, 0xe0b07a], 0.17), heap = blobs(dig, 16, [SOIL, SOIL2, MUCK], 0.3), rocks = blobs(dig, 16, [SOIL, SOIL2, 0x8f8f9a], 0.34), soup = blobs(dig, 18, [WET, 0x7a6a5a, 0x86a8c4], 0.3), bub = blobs(dig, 10, 0xdff5ff, 0.1);
  const labA = studio(st, '#23796b', '#63c7a6', 0x36947f), labB = studio(st, '#5a4fa8', '#8f7be0', 0x6a5fc0), labC = studio(st, '#8a3560', '#e07a8f', 0xb04f72);
  /* ring demo for the erector: six segments, axis toward the camera */
  const demo = keep(group(labB, {p: [0, 3.6, 0]})); mesh(cyl(2.75, 2.75, 1.2, 44), STEEL, {parent: demo, p: [0, 0, -0.4], r: [PI / 2, 0, 0], mat: new THREE.MeshToonMaterial({color: STEEL, side: THREE.BackSide})}); mesh(ringGeo(2.75, 0.09, 44), DARK, {parent: demo, p: [0, 0, 0.2], line: 0});
  const segs = [...Array(6)].map((_, i) => { const a0 = -PI / 6 + 0.03, a1 = PI / 6 - 0.03, pts = []; for (let j = 0; j <= 10; j++) { const a = lerp(a0, a1, j / 10); pts.push([Math.cos(a) * 2.6, Math.sin(a) * 2.6]); } for (let j = 10; j >= 0; j--) { const a = lerp(a0, a1, j / 10); pts.push([Math.cos(a) * 2.2, Math.sin(a) * 2.2]); } const piv = group(demo, {r: [0, 0, -PI / 2 + (i % 2 ? -1 : 1) * Math.ceil(i / 2) * PI / 3]}); const m = mesh(extrude(poly(pts), 0.9, 0.03), i === 5 ? 0xf1d9a0 : CONC, {parent: piv, p: [0, 0, -0.45]}); return {piv, m}; });
  const dArm = group(demo); mesh(cyl(0.42, 0.42, 0.5, 20), DARK, {parent: dArm, r: [PI / 2, 0, 0]}); const dBar = mesh(box(1.5, 0.3, 0.3, 0.05), YEL, {parent: dArm, p: [0.9, 0, 0]}); const dPad = mesh(box(0.2, 0.9, 0.6, 0.04), DARK, {parent: dArm, p: [1.72, 0, 0]});
  /** Segments 0..n-1 are in; segment n travels out on the arm by fraction f. */
  const erect = (c) => { const n = Math.floor(c), f = smooth(clamp((c - n) / 0.7)); segs.forEach(({piv, m}, i) => { m.visible = i < n || (i === n && c - n > 0.02); m.position.x = i === n ? -1.3 * (1 - f) : 0; }); const cur = segs[Math.min(5, n)].piv.rotation.z, prev = n > 0 ? segs[n - 1].piv.rotation.z : cur; dArm.rotation.z = n >= 6 ? cur + (c - 6) * 2 : lerp(prev, cur, smooth(clamp((c - n) / 0.3))); const ext = n >= 6 ? 0 : f; dBar.scale.x = 0.55 + 0.45 * ext; dBar.position.x = 0.9 * (0.55 + 0.45 * ext); dPad.position.x = 0.9 + 0.82 * ext; };

  /* 0. hook: a giant steel wheel spins against the dirt */
  const X0 = -2;
  const hook = (t, x = X0) => { k.parts(0); at(x + 0.02 * Math.sin(t * 40)); k.spin(t * 3.2); spray(dust, [x + 0.1, -0.6, 1.2], t, () => true, [-2.2, 3.4, 1.2], 2.2, 0.7); };
  shot('hook', 0, (t) => { hook(t); st.move(V(-9, 2.4, 13, -1, 1.2, 0, 38), V(-7.5, 1.8, 11.5, -1, 0.9, 0, 37), smooth(prog(t, 0, 2.6)), 0.05, t); end(dig);
    O.text('IF YOU BUILD A', 540, 250, 74); O.text('TUNNEL BORING', 540, 355, 112, {scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2), color: '#FFD23F'}); O.text('MACHINE', 540, 465, 112, {color: '#FFD23F'}); badge("don't forget the rings", 540, 575, 62, 0.9, t); });
  fx(0.05, 'engine', 0.6); fx(0.3, 'gravel', 0.5); fx(1.4, 'gravel', 0.4);
  shot('hero', L(0, 'and') - 0.05, (t, a) => { hook(t); const u = stand(you, dig, X0 - 4.4, -R, 1.6, 1.2); you.position.y = -R + cheer(u, t, t > L(0, 'tunnel') - 0.1); st.move(V(-12, 0.4, 10, -3, -0.2, 0, 36), V(-11, 0.1, 9, -3, -0.3, 0, 36), smooth(prog(t, a, 2.5)), 0.03, t); end(dig); mark(true, 860, 520, L(0, 'boring'), t, 64); });
  fx(L(0, 'tunnel'), 'ding', 0.4);

  /* 1. cutterhead */
  shot('smooth', L(1) - 0.06, (t, a) => { k.parts(0); at(X0); k.spin(t * 5); st.move(V(4, 1.5, 9, -0.6, 0, 0.3, 34), V(3.2, 1.0, 8, -0.6, 0, 0.3, 34), smooth(prog(t, a, 2))); ground(60); end(dig); badge("WON'T CUT", 540, 300, 118, L(1, "won't") - 0.1, t, {color: '#ff8a8a'}); mark(false, 540, 470, L(1, 'cut'), t, 80); });
  fx(L(1), 'spinout', 0.5); fx(L(1, 'cut'), 'buzz', 0.5);
  shot('tools', L(1, 'so') - 0.05, (t, a) => { k.parts(1); at(X0); ground(60); k.spin(0.3 + 0.2 * Math.sin(t * 2)); k.tools.scale.setScalar(clamp(spring(t, L(1, 'fit') - 0.1, 2.6, 7), 0.01, 1.2)); st.move(V(6, 1.8, 7.5, -1.8, 0, 0.2, 34), V(5.2, 1.2, 6.5, -1.8, 0, 0.2, 34), smooth(prog(t, a, 2.4))); end(dig); badge('CUTTING TOOLS', 540, 300, 100, L(1, 'cutting') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(1, 'fit') - 0.1, 'clang', 0.7); fx(L(1, 'cutting'), 'ratchet', 0.5);
  shot('openings', L(1, 'and') - 0.05, (t, a) => { k.parts(1); at(X0); ground(60); k.spin(t * 0.8); st.move(V(5.5, 0.4, 5.5, -1.9, 0.3, 0.4, 32), V(5, 0.2, 5, -1.9, 0.3, 0.4, 32), smooth(prog(t, a, 2))); end(dig); badge('OPENINGS', 540, 300, 110, L(1, 'openings') - 0.1, t); });
  fx(L(1, 'openings'), 'pop', 0.5);
  shot('cutterhead', L(1, "that's") - 0.05, (t, a) => { k.parts(1); at(X0 + 0.5 * (t - a)); k.spin(t * 2.4); spray(dust, [k.root.position.x - 0.4, -0.5, 1.0], t, () => true, [-2.4, 3.2, 1.4], 2.2, 0.7); st.move(V(-9, 2.2, 11, -1.6, 0.4, 0, 36), V(-8, 1.8, 10, -1.6, 0.3, 0, 36), smooth(prog(t, a, 2)), 0.03, t); end(dig); label('CUTTERHEAD', L(1, 'cutterhead') - 0.1, t, 330, k.head, [0, 1.2, 1.2]); mark(true, 860, 560, L(1, 'cutterhead') + 0.2, t, 60); });
  fx(L(1, "that's"), 'gravel', 0.5); fx(L(1, 'cutterhead'), 'ding', 0.5);

  /* 2. screw conveyor */
  const pile = (t, a, x) => heap.forEach((m, i) => { const q = clamp(spring(t, a + i * 0.09, 2.4, 9), 0, 1.1); m.visible = q > 0.02; m.scale.setScalar(q * 1.3); m.position.set(x - 0.7 - rnd(i) * 2.4, -R + 0.2 + rnd(i + 2) * (1.5 - rnd(i) * 1.2), -0.6 + rnd(i + 4) * 2.4); });
  shot('pile', L(2) - 0.06, (t, a) => { k.parts(1); at(X0 + 1.4); k.spin(t * 2.4); pile(t, a, X0 + 1.4); st.move(V(-9, 1.4, 9, -1.6, -0.8, 0.4, 34), V(-8, 0.8, 8, -1.6, -0.9, 0.4, 34), smooth(prog(t, a, 2.4))); end(dig); badge('NOWHERE TO GO', 540, 300, 100, L(2, 'nowhere') - 0.1, t, {color: '#ff8a8a'}); mark(false, 860, 470, L(2, 'go'), t, 64); });
  for (let i = 0; i < 3; i++) fx(L(2) + 0.2 + i * 0.5, 'plop', 0.5); fx(L(2, 'go'), 'buzz', 0.45);
  shot('chamber', L(2, 'so') - 0.05, (t, a) => { k.parts(2); at(X0 + 1.4); k.spin(t * 2); k.screw(t, 0); spray(heap, [X0 + 1.0, 1.0, 0.2], t, () => true, [-0.5, -0.5, 0], 1.4, 0.6); st.move(V(-7, 1.8, 9, 0, -0.3, 0.2, 34), V(-6, 1.2, 8, 0.2, -0.4, 0.2, 34), smooth(prog(t, a, 2.6))); end(dig); label('CHAMBER', L(2, 'chamber') - 0.1, t, 330, k.bulk, [0.4, 1.3, 1.0]); });
  fx(L(2, 'so'), 'whoosh', 0.4); fx(L(2, 'falls'), 'gravel', 0.45); fx(L(2, 'chamber'), 'pop', 0.5);
  shot('screw', L(2, 'and') - 0.05, (t, a) => { k.parts(2); at(X0 + 1.4); k.spin(t * 2); k.screw(t); st.move(V(-4, 1.2, 8.5, -3.2, -0.9, 0.5, 34), V(-5.5, 0.9, 7.5, -4, -0.7, 0.5, 34), smooth(prog(t, a, 3.2))); end(dig); badge('GIANT SCREW', 540, 300, 110, L(2, 'giant') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(2, 'giant'), 'ratchet', 0.5); fx(L(2, 'carries'), 'gravel', 0.4);
  shot('conveyor', L(2, "that's") - 0.05, (t, a) => { k.parts(2); at(X0 + 1.4); k.spin(t * 2); k.screw(t); st.move(V(-16, 2.4, 12, -5, -0.4, 0, 36), V(-15, 2.0, 11, -5, -0.4, 0, 36), smooth(prog(t, a, 2))); end(dig); label('SCREW CONVEYOR', L(2, 'screw') - 0.1, t, 330, k.sc, [-2.6, 0.5, 0.3], 56); mark(true, 860, 560, L(2, 'conveyor'), t, 60); });
  fx(L(2, 'conveyor'), 'ding', 0.5);

  /* 3. earth pressure balance */
  shot('wet', L(3) - 0.06, (t, a) => { k.parts(2); at(X0 + 2.2); k.spin(t * 1.2); k.screw(t, 0.4); const x = X0 + 2.2; spray(soup, [x + 0.2, 0.6, 0.4], t, (b) => b > L(3, 'it') - 0.3, [-3.2, 0.6, 0.6], 2.6, 1.0); st.move(V(7, 2.2, 9.5, 0, 0.2, 0.2, 36), V(-3, 1.6, 10.5, -2, -0.2, 0.2, 36), smooth(prog(t, a, 3.4))); end(dig); badge('SOFT, WET GROUND', 540, 300, 92, L(3, 'soft') - 0.1, t, {color: '#8fd0ff'}); });
  fx(L(3, 'wet'), 'trickle', 0.5); fx(L(3, 'it') - 0.2, 'splash', 0.7);
  shot('soup', L(3, 'it') - 0.05, (t, a) => { k.parts(2); const x = X0 + 2.2; at(x); k.spin(t * 0.6); k.screw(t, 0.3); spray(soup, [x - 0.3, 0.8, 0.5], t, () => true, [-3.4, 0.8, 0.8], 2.8, 1.0); const u = stand(you, dig, x - 6.5 - 1.5 * prog(t, a, 1.6), -R, 1.5, -1.3); u.armL.rotation.z = -2.6; u.armR.rotation.z = 2.6; st.move(V(-13, 1.2, 9, -4, -0.6, 0.4, 36), V(-12, 0.8, 8.2, -4, -0.7, 0.4, 36), smooth(prog(t, a, 1.6)), 0.03, t); end(dig); badge('LIKE SOUP', 540, 300, 118, L(3, 'soup') - 0.12, t, {color: '#ff8a8a'}); mark(false, 540, 470, L(3, 'soup') + 0.15, t, 80); });
  fx(L(3, 'soup'), 'slosh', 0.7); fx(L(3, 'soup') + 0.2, 'buzz', 0.45);
  shot('full', L(3, 'so') - 0.05, (t, a) => { k.parts(2); at(X0 + 2.2); k.fill.visible = true; const q = clamp(spring(t, L(3, 'full') - 0.3, 2.4, 8), 0.01, 1.1); k.fill.scale.set(q, 1, q); k.spin(t * 1.6); k.screw(t, 0.3); st.move(V(-6, 2.0, 8, 0.6, 0.1, 0.3, 34), V(-5, 1.5, 7, 0.8, 0, 0.3, 34), smooth(prog(t, a, 2.4))); end(dig); badge('KEEP IT FULL', 540, 300, 112, L(3, 'full') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(3, 'full') - 0.2, 'thump', 0.7); fx(L(3, 'so'), 'whoosh', 0.4);
  shot('gate', L(3, 'and') - 0.05, (t, a) => { k.parts(2); at(X0 + 2.2); k.fill.visible = true; k.spin(t * 1.6); const slow = t < L(3, 'lets') ? 0.25 : 1; k.screw(a + (t - a) * slow, 0.5 + 0.5 * slow); st.move(V(-5, 0.8, 8, -3.4, -0.8, 0.5, 34), V(-6.5, 0.5, 7.2, -4.2, -0.6, 0.5, 34), smooth(prog(t, a, 3))); end(dig); const p = st.px(k.sc, [-2.6, 0, 0]); O.pill(slow < 1 ? 'SLOW' : 'FAST', p[0], p[1] - 230, 70, {bg: slow < 1 ? '#8fd0ff' : '#7CFC8A', scale: clamp(spring(t, slow < 1 ? a + 0.3 : L(3, 'lets'), 2.6, 8), 0, 1.2)}); badge('SCREW SPEED', 540, 300, 104, L(3, 'control') - 0.1, t); });
  fx(L(3, 'control'), 'click', 0.5); fx(L(3, 'lets'), 'ratchet', 0.5);
  shot('pressure', L(3, 'that', 2) - 0.05, (t, a) => { k.parts(2); const x = X0 + 2.2; at(x); k.fill.visible = true; k.spin(t * 1.6); k.screw(t, 0.6); st.move(V(x + 0.5, 1.2, 12, x + 0.5, 0.6, 0, 34), V(x + 0.5, 1.0, 11, x + 0.5, 0.5, 0, 34), smooth(prog(t, a, 2.4))); end(dig); const p = st.px(k.head, [0.2, 0, 2.2]), q = clamp(spring(t, a + 0.2, 2.4, 8), 0, 1.1), b = 6 * Math.sin(t * 5); arrow(p[0] + 400, p[1], p[0] + 70 + b, p[1], '#ff6b6b', q); arrow(p[0] - 400, p[1], p[0] - 70 - b, p[1], '#7CFC8A', q); badge('GROUND', p[0] + 270, p[1] - 90, 60, a + 0.3, t, {color: '#ff8a8a'}); badge('CHAMBER', p[0] - 270, p[1] - 90, 60, a + 0.45, t, {color: '#7CFC8A'}); badge('PRESSURE ON THE FACE', 540, 300, 84, L(3, 'pressure') - 0.1, t); });
  fx(L(3, 'pressure'), 'strain', 0.5);
  shot('epb', L(3, "that's") - 0.05, (t, a) => { k.parts(2); const x = X0 + 2.2 + 0.5 * (t - a); at(x); k.fill.visible = true; k.spin(t * 2.2); k.screw(t); st.move(V(-12, 2.6, 12, -2.5, 0, 0, 36), V(-11, 2.2, 11, -2.5, 0, 0, 36), smooth(prog(t, a, 2.4))); end(dig); badge('EARTH PRESSURE', 540, 290, 96, L(3, 'earth') - 0.1, t, {color: '#FFD23F'}); badge('BALANCE', 540, 400, 96, L(3, 'balance') - 0.1, t, {color: '#FFD23F'}); mark(true, 540, 560, L(3, 'balance') + 0.2, t, 70); });
  fx(L(3, 'earth'), 'pop', 0.5); fx(L(3, 'balance') + 0.2, 'ding', 0.5);

  /* 4. shield */
  const X1 = X0 + 4;
  shot('holdup', L(4) - 0.06, (t, a) => { k.parts(2); at(X1); k.spin(t * 2); k.screw(t); st.move(V(-9, -1.6, 9, -1.5, 1.8, 0, 40), V(-8, -1.9, 8.4, -1.5, 2.6, 0, 40), smooth(prog(t, a, 2.6))); end(dig); const q = clamp(spring(t, L(4, 'holding') - 0.1, 2, 6), 0, 1.2); if (q > 0.02) O.text('?', 540, 420, 330, {scale: q, color: '#FFD23F', rot: 0.12 * Math.sin(t * 4)}); });
  fx(L(4, "what's"), 'question', 0.5); fx(L(4, 'ground'), 'creak', 0.5);
  shot('nothing', L(4, 'nothing') - 0.05, (t, a) => { k.parts(2); at(X1); k.spin(t * 2); k.screw(t); rocks.forEach((m, i) => { m.visible = i < 5; const u = Math.max(0, t - a - i * 0.12); m.position.set(X1 - 1.5 - i * 0.9, 2.6 - 3.5 * u * u, 0.4 * (i % 3 - 1)); if (m.position.y < -R + 0.2) m.position.y = -R + 0.2; }); st.move(V(-6, 2.6, 10, -2.6, 1.4, 0, 36), V(-6, 2.3, 9.4, -2.6, 1.3, 0, 36), smooth(prog(t, a, 1)), 0.04, t); end(dig); badge('NOTHING', 540, 300, 130, a + 0.05, t, {color: '#ff8a8a'}); });
  fx(L(4, 'nothing'), 'crack', 0.6);
  shot('ceiling', L(4, 'and') - 0.05, (t, a) => { k.parts(2); at(X1); k.screw(t, 0.2); rocks.forEach((m, i) => { const u = Math.max(0, t - a - 0.15 - rnd(i) * 0.7); m.visible = true; const y0 = 3.2 + rnd(i + 2) * 1.5, yf = i % 2 ? -R + 0.25 : (rnd(i + 5) > 0.5 ? 1.2 : -0.2); m.position.set(X1 - 1 - rnd(i + 1) * 6.5, Math.max(yf, y0 - 7 * u * u), -0.8 + rnd(i + 3) * 2.2); m.scale.setScalar(1.2); }); const u = stand(you, dig, X1 - 9 - 2.5 * prog(t, a, 1.8), -R, 1.6, -1.3); u.armL.rotation.z = -2.6; u.armR.rotation.z = 2.6; you.position.y = -R + 0.12 * Math.abs(Math.sin(t * 14)); st.move(V(-14, 0.8, 11, -5, 0.3, 0, 36), V(-13, 0.4, 10, -5, 0.1, 0, 36), smooth(prog(t, a, 2)), 0.1 * Math.exp(-2 * Math.max(0, t - a - 0.4)), t); end(dig); badge('THERE GOES THE CEILING', 540, 300, 78, L(4, 'ceiling') - 0.4, t, {color: '#ff8a8a'}); mark(false, 540, 450, L(4, 'ceiling'), t, 76); });
  fx(L(4, 'and') + 0.1, 'rumble', 0.8); fx(L(4, 'there') + 0.2, 'crash', 0.7); fx(L(4, 'ceiling'), 'gravel', 0.6);
  shot('shell', L(4, 'so') - 0.05, (t, a) => { k.parts(3); at(X1); k.spin(t * 1.5); k.screw(t); const d = 1 - ease(t, L(4, 'put') - 0.2, 0.9); k.shield.position.x = -9 * d; st.move(V(-13, 3, 13, -4, 0, 0, 36), V(-11.5, 2.4, 12, -4, 0, 0, 36), smooth(prog(t, a, 3))); end(dig); badge('STEEL SHELL', 540, 300, 112, L(4, 'steel') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(4, 'put') - 0.2, 'slide', 0.6); fx(L(4, 'put') + 0.7, 'clang', 0.8);
  shot('shield', L(4, "that's") - 0.05, (t, a) => { k.parts(3); at(X1 + 0.5 * (t - a)); k.spin(t * 2.2); k.screw(t); rocks.forEach((m, i) => { m.visible = i < 6; const u = ((t * 0.9 + rnd(i)) % 1); m.position.set(k.root.position.x - 1.5 - i * 0.9, 2.9 - 0.6 * u, -0.4); m.scale.setScalar(0.7 * (1 - u)); }); const u = stand(you, dig, X1 - 5.2, -R + 0.05, 0.9, 1.3); you.position.y = -R + 0.05 + cheer(u, t); st.move(V(-9, 1.0, 9.5, -3.6, 0.2, 0, 36), V(-8.4, 0.8, 9, -3.6, 0.2, 0, 36), smooth(prog(t, a, 2))); end(dig); label('SHIELD', L(4, 'shield') - 0.1, t, 330, k.shield, [-3, R, 0]); mark(true, 860, 560, L(4, 'shield') + 0.2, t, 60); });
  fx(L(4, 'shield'), 'ding', 0.5); fx(L(4, "that's"), 'tick', 0.4);

  /* 5. nothing to push against */
  shot('force', L(5) - 0.06, (t, a) => { k.parts(3); at(X1 + 1); k.spin(t * 3.5); k.screw(t, 0.2); st.move(V(X1 + 1, 1.6, 13, X1 - 1, 0.6, 0, 34), V(X1 + 1, 1.3, 12, X1 - 1, 0.5, 0, 34), smooth(prog(t, a, 3))); end(dig); const p = st.px(k.head, [0, 0, 2.2]), q = clamp(spring(t, L(5, 'force') - 0.2, 2.4, 8), 0, 1.1); arrow(p[0] - 520, p[1] - 330, p[0] - 110 + 10 * Math.sin(t * 6), p[1] - 330, '#FFD23F', q, 30); badge("SPINNING ISN'T ENOUGH", 540, 300, 80, L(5, 'spinning') - 0.05, t); badge('PUSH!', p[0] - 330, p[1] - 440, 84, L(5, 'force') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(5), 'spinout', 0.5); fx(L(5, 'force'), 'strain', 0.6);
  shot('nopush', L(5, 'and') - 0.05, (t, a) => { k.parts(3); const sl = 1.6 * ease(t, L(5, "there's") - 0.1, 1.4); k.root.position.x = X1 + 1 - sl; ground(X1 + 1.2); st.sunAt(dig, X1 - 2, 0, 0); k.spin(t * 3.5); const u = stand(you, dig, X1 - 8.2 - sl, -R + 0.05, 0.6, 1.4); u.top.rotation.x = 0; u.armL.rotation.x = -1.4; u.armR.rotation.x = -1.4; you.rotation.z = -0.25; st.move(V(-13, 1.4, 11, -5, 0, 0, 36), V(-12.5, 1.1, 10.4, -5.5, 0, 0, 36), smooth(prog(t, a, 3))); end(dig); badge('NOTHING TO PUSH ON', 540, 300, 86, L(5, 'nothing') - 0.1, t, {color: '#ff8a8a'}); mark(false, 540, 450, L(5, 'against') - 0.1, t, 76); });
  fx(L(5, "there's"), 'slide', 0.6); fx(L(5, 'against'), 'buzz', 0.45);
  shot('question', L(5, 'so') - 0.05, (t, a) => { k.parts(3); at(X1 - 0.6); k.spin(t * 1.2); st.move(V(-15, 0.6, 9, -7.5, 0.3, 0, 38), V(-14, 0.4, 8.4, -7.5, 0.3, 0, 38), smooth(prog(t, a, 2))); end(dig); const q = clamp(spring(t, L(5, 'what') - 0.1, 2, 6), 0, 1.25); if (q > 0.02) O.text('?', 540, 440, 380, {scale: q, color: '#FFD23F', rot: 0.12 * Math.sin(t * 4)}); });
  fx(L(5, 'so'), 'question', 0.5);

  /* 6. rings: the segment erector */
  shot('asyougo', L(6) - 0.06, (t, a) => { k.parts(4); cycle(X1 - 0.6, (t - a) * 0.45 + 0.75, 1); k.spin(t * 2.2); k.screw(t); st.move(V(-17, 1.6, 10, -8, 0, 0, 38), V(-16, 1.2, 9, -8, 0, 0, 38), smooth(prog(t, a, 2.2))); end(dig); badge('BUILD THE TUNNEL', 540, 290, 92, L(6, 'build') - 0.1, t, {color: '#FFD23F'}); badge('AS YOU GO', 540, 395, 92, L(6, 'as') - 0.1, t); });
  fx(L(6), 'whoosh', 0.5); fx(L(6, 'tunnel'), 'thump', 0.6);
  const E0 = L(6, 'inside') - 0.05, E1 = L(6, "that's") - 0.05, eRate = 5.6 / (E1 - E0 - 0.3);
  shot('erect', E0, (t, a) => { k.root.visible = false; demo.visible = true; erect(clamp((t - a - 0.2) * eRate, 0, 5.99)); st.sunAt(labB, 0, 3, 0); st.move(V(1.5, 4.2, 15, 0, 3.6, 0, 34), V(-1.2, 3.9, 13.5, 0, 3.6, 0, 34), smooth(prog(t, a, E1 - E0))); end(labB); badge('CONCRETE SEGMENTS', 540, 300, 88, L(6, 'curved') - 0.1, t); badge('INTO A RING', 540, 1180, 96, L(6, 'ring') - 0.3, t, {color: '#FFD23F'}); });
  for (let i = 0; i < 6; i++) fx(E0 + 0.2 + (i + 0.7) / eRate, 'thump', 0.55); fx(E0 + 0.1, 'hyd', 0.4);
  shot('erector', E1, (t, a) => { k.root.visible = false; demo.visible = true; erect(6 + (t - a) * 0.4); st.sunAt(labB, 0, 3, 0); st.move(V(-4, 4.6, 12, 0, 3.6, 0, 34), V(-3.4, 4.4, 11.4, 0, 3.6, 0, 34), smooth(prog(t, a, 2))); end(labB); label('SEGMENT ERECTOR', L(6, 'segment') - 0.1, t, 300, dArm, [0.9, 0, 0.3], 56); mark(true, 860, 520, L(6, 'erector'), t, 60); });
  fx(L(6, 'erector'), 'ding', 0.5);

  /* 7. thrust cylinders push off the ring */
  const X2 = X1 + 1;
  shot('rams', L(7) - 0.06, (t, a) => { k.parts(4); const e = cycle(X2, 0.02 + 0.5 * ease(t, L(7, 'press') - 0.2, 2.2), 2); k.spin(t * 2.2); k.screw(t); const x = k.root.position.x; st.move(V(x - 12, 1.2, 6, x - 5, 0.3, -0.4, 36), V(x - 11, 0.9, 5.4, x - 5, 0.3, -0.4, 36), smooth(prog(t, a, 3))); end(dig); badge('PRESS ON THE RING', 540, 300, 88, L(7, 'press') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(7, 'hydraulic'), 'hyd', 0.6); fx(L(7, 'ring'), 'thump', 0.6);
  shot('push', L(7, 'and') - 0.05, (t, a) => { k.parts(4); cycle(X2, 0.52 + (t - a) * 0.42, 2); k.spin(t * 2.4); k.screw(t); const x = X2 + 1.2; st.move(V(x - 2, 2.0, 15, x - 4, 0.6, 0, 36), V(x - 0.5, 1.6, 14, x - 3.4, 0.5, 0, 36), smooth(prog(t, a, 4))); end(dig); const p = st.px(k.rams, [-4.6, 0, 2.2]); arrow(p[0] - 20, p[1] + 330, p[0] + 300, p[1] + 330, '#7CFC8A', clamp(spring(t, L(7, 'forward') - 0.3, 2.4, 8), 0, 1.1), 26); badge('OFF ITS OWN TUNNEL', 540, 300, 84, L(7, 'against') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(7, 'pushes'), 'hyd', 0.6); fx(L(7, 'forward'), 'gravel', 0.5); fx(L(7, 'tunnel'), 'thump', 0.6);
  shot('thrust', L(7, 'those') - 0.05, (t, a) => { k.parts(4); cycle(X2, 2.05 + (t - a) * 0.42, 2); k.spin(t * 2.4); k.screw(t); const x = k.root.position.x; st.move(V(x - 9, 2.2, 7.5, x - 4.2, 0.4, 0, 36), V(x - 8.4, 1.9, 7, x - 4.2, 0.4, 0, 36), smooth(prog(t, a, 2))); end(dig); label('THRUST CYLINDERS', L(7, 'thrust') - 0.1, t, 300, k.rams, [-3.5, 1.55, -0.5], 56); mark(true, 860, 520, L(7, 'cylinders'), t, 60); });
  fx(L(7, 'cylinders'), 'ding', 0.5); fx(L(7, 'those'), 'hyd', 0.4);

  /* 8. the gap and the grout */
  const X3 = X2 + 4, tailOf = (x) => x - 0.3 - k.SH;
  shot('smaller', L(8) - 0.06, (t, a) => { k.parts(4); at(X3); k.ram(0); ringsAt(8, X3 - 4.85); k.spin(t * 2); k.screw(t); const x = tailOf(X3); st.move(V(x - 6, 0.5, 9, x - 1, 0, 0, 36), V(x - 5, 0.4, 8, x - 1, 0, 0, 36), smooth(prog(t, a, 3))); end(dig); const p0 = st.px(new THREE.Vector3(x - 2, RING, -2.3)), p1 = st.px(new THREE.Vector3(x - 2, R, -2.3)); const q = clamp(spring(t, L(8, 'smaller') - 0.1, 2.4, 8), 0, 1.1); arrow(p1[0], p1[1] - 190, p1[0], p1[1] - 8, '#ff6b6b', q, 18); arrow(p0[0], p0[1] + 190, p0[0], p0[1] + 8, '#ff6b6b', q, 18); badge('RING < HOLE', 540, 300, 110, L(8, 'smaller') - 0.1, t, {color: '#ff8a8a'}); });
  fx(L(8, 'smaller'), 'pop', 0.5);
  shot('gap', L(8, 'as') - 0.05, (t, a) => { k.parts(4); cycle(X3, 0.02 + (t - a) * 0.4, 8); k.spin(t * 2); k.screw(t); const x = tailOf(X3); st.move(V(x + 1, 3.4, 8, x + 0.5, 1.9, -1, 34), V(x + 2, 3.2, 7.4, x + 1.2, 1.9, -1, 34), smooth(prog(t, a, 2.6))); end(dig); label('GAP', L(8, 'gap') - 0.1, t, 330, null, null); const p = st.px(new THREE.Vector3(x - 0.6, (R + RING) / 2, -2.3)); if (t > L(8, 'gap') - 0.1) arrow(540, 400, p[0], p[1] - 14, '#FFD23F', clamp(spring(t, L(8, 'gap') - 0.1, 2.4, 8), 0, 1), 14); });
  fx(L(8, 'gap'), 'pop', 0.5); fx(L(8, 'as'), 'hyd', 0.4);
  shot('sink', L(8, 'and') - 0.05, (t, a) => { k.parts(4); at(X3 + 1.4); ringsAt(9, X3 + 1.4 - 4.85); const s = ease(t, L(8, 'street') - 0.2, 1.6), h = homes[4]; h.position.y = SUR + 0.2 - 0.55 * s; h.rotation.z = -0.16 * s; st.move(V(2, SUR + 3.4, 12, 0, SUR + 1.2, -6, 36), V(1.4, SUR + 3, 11, 0, SUR + 1.0, -6, 36), smooth(prog(t, a, 3)), 0.02 * s, t); end(dig); badge('THE STREET CAN SINK', 540, 300, 84, L(8, 'street') - 0.1, t, {color: '#ff8a8a'}); mark(false, 540, 450, L(8, 'sink') - 0.05, t, 76); const p = st.px(h, [0, 3.4, 0]); arrow(p[0] + 170, p[1] - 150, p[0] + 170, p[1] + 60, '#ff6b6b', clamp(spring(t, L(8, 'sink') - 0.3, 2.4, 8), 0, 1.1), 20); });
  fx(L(8, 'street'), 'creak', 0.7); fx(L(8, 'sink'), 'crack', 0.6);
  shot('grout', L(8, 'so') - 0.05, (t, a) => { k.parts(4); const x0 = tailOf(X3 + 1.4); at(X3 + 1.4); ringsAt(9, X3 + 1.4 - 4.85); k.spin(t * 2); k.screw(t); groutTo(x0 - 12, x0 - 12 + 12 * ease(t, L(8, 'fill') - 0.1, 2.0)); st.move(V(x0 - 7, 3.2, 9, x0 - 3, 1.4, -1, 34), V(x0 - 4, 3.0, 8.4, x0 - 1.5, 1.5, -1, 34), smooth(prog(t, a, 3))); end(dig); badge('FILL IT WITH GROUT', 540, 300, 88, L(8, 'fill') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(8, 'fill'), 'pour', 0.6); fx(L(8, 'grout'), 'slosh', 0.5);
  shot('tailvoid', L(8, "that's") - 0.05, (t, a) => { k.parts(4); const x0 = tailOf(X3 + 1.4); at(X3 + 1.4); ringsAt(9, X3 + 1.4 - 4.85); groutTo(x0 - 12, x0); k.spin(t * 2); st.move(V(0, SUR + 2.2, 15, x0 + 1, 2.6, -3, 38), V(0, SUR + 1.8, 14, x0 + 1, 2.4, -3, 38), smooth(prog(t, a, 2.4))); end(dig); badge('TAIL VOID GROUTING', 540, 300, 86, L(8, 'tail') - 0.1, t, {color: '#FFD23F'}); mark(true, 540, 440, L(8, 'grouting'), t, 70); });
  fx(L(8, 'grouting'), 'ding', 0.5);

  /* 9. changing the tools under compressed air */
  const X4 = X3 + 3, worn = (on) => k.tools.traverse((m) => { if (m.isMesh && m.material && m.material.color && m.geometry.type !== 'BufferGeometry') { const c = m.material.color.getHex(); if (!m.userData.c0) m.userData.c0 = c; if (m.userData.c0 === YEL) m.material.color.set(on ? 0x8a7a6a : YEL); } });
  const full = (x, n = 10) => { at(x); k.ram(0.3); ringsAt(n, x - 4.85 - 0.3); groutTo(x - 40, tailOf(x)); };
  shot('wear', L(9) - 0.06, (t, a) => { k.parts(5); full(X4); ground(60); worn(t > L(9, 'wear') - 0.1); k.spin(0.4 + 0.3 * Math.sin(t * 3)); st.move(V(X4 + 7, 1.4, 7, X4, 0.2, 0.4, 34), V(X4 + 6, 1.0, 6.2, X4, 0.2, 0.4, 34), smooth(prog(t, a, 2.6))); end(dig); badge('TOOLS WEAR OUT', 540, 300, 100, L(9, 'wear') - 0.1, t, {color: '#ff8a8a'}); mark(false, 860, 470, L(9, 'out'), t, 60); });
  fx(L(9, 'wear'), 'scrape', 0.6); fx(L(9, 'out'), 'buzz', 0.4);
  shot('inside', L(9, 'and') - 0.05, (t, a) => { k.parts(5); full(X4); worn(true); k.fill.visible = true; k.spin(t * 0.5); st.move(V(X4 - 5, 1.6, 9, X4 - 0.6, 0.6, 0, 34), V(X4 - 4, 1.2, 8, X4 - 0.6, 0.5, 0, 34), smooth(prog(t, a, 2.6))); end(dig); gauge(540, 420, 170, 0.2 + 0.65 * ease(t, a + 0.2, 0.9) + 0.01 * Math.sin(t * 40), clamp(spring(t, a + 0.1, 2.4, 8), 0, 1.2)); badge('PRESSURIZED', 540, 690, 100, L(9, 'pressurized') - 0.1, t, {color: '#ff8a8a'}); });
  fx(L(9, 'pressurized'), 'hiss', 0.6);
  shot('airlock', L(9, 'so') - 0.05, (t, a) => { k.parts(5); full(X4); worn(true); const go = ease(t, L(9, 'go') - 0.2, 1.8), u = stand(you, dig, X4 - 5.6 + 2.4 * go, -0.35, 0.9, 1.5, 0.5); you.position.y = -0.35 + 0.05 * Math.abs(Math.sin(t * 10)) * (go < 1 ? 1 : 0); you.visible = go < 0.97; const v = stand(mate, dig, X4 - 6.8 + 2.4 * go, -0.35, 0.9, 1.5, 0.5); mesh; st.move(V(X4 - 9, 1.8, 7, X4 - 3, 0.5, 0.6, 34), V(X4 - 7.5, 1.4, 6, X4 - 2.6, 0.6, 0.6, 34), smooth(prog(t, a, 3))); end(dig); label('AIRLOCK', L(9, 'airlock') - 0.1, t, 330, k.lock, [0, 0.62, 0]); badge('SOMETIMES', 540, 470, 70, L(9, 'sometimes') - 0.1, t); });
  fx(L(9, 'go'), 'tick', 0.4); fx(L(9, 'airlock'), 'hiss', 0.6); fx(L(9, 'airlock') + 0.3, 'clang', 0.5);
  shot('change', L(9, 'and', 2) - 0.05, (t, a) => { k.parts(5); full(X4); ground(60); k.spin(0.1); const c0 = L(9, 'compressed') - 0.2; worn(t < c0); const u = stand(you, dig, X4 + 1.0, -1.3, 1.1, 2.6, 0.55); u.armR.rotation.x = -1.6 + 0.5 * Math.sin(t * 12); u.armL.rotation.x = -1.2; bub.forEach((m, i) => { const q = ((t * 0.7 + rnd(i)) % 1); m.visible = true; m.position.set(X4 + 0.8 + rnd(i + 1) * 1.6, -1.6 + q * 3.2, 0.6 + rnd(i + 2) * 1.4); m.scale.setScalar(0.6 + q); }); st.move(V(X4 + 6.5, 0.4, 6.5, X4 + 0.4, -0.3, 0.6, 34), V(X4 + 5.6, 0.2, 5.8, X4 + 0.4, -0.3, 0.6, 34), smooth(prog(t, a, 3))); end(dig); badge('COMPRESSED AIR', 540, 300, 100, L(9, 'compressed') - 0.1, t, {color: '#8fd0ff'}); mark(true, 860, 470, c0 + 0.3, t, 60); });
  fx(L(9, 'change'), 'ratchet', 0.6); fx(L(9, 'compressed'), 'hiss', 0.5); fx(L(9, 'compressed') + 0.2, 'clang', 0.5);
  shot('realjob', L(9, "that's") - 0.05, (t, a) => { k.parts(5); full(X4); ground(60); worn(false); const u = stand(you, dig, X4 + 1.3, -1.3, 1.3, 1.0, 0.75); you.position.y = -1.3 + cheer(u, t); st.move(V(X4 + 5, 0, 5, X4 + 1, -0.3, 1, 32), V(X4 + 4.6, -0.1, 4.6, X4 + 1, -0.3, 1, 32), smooth(prog(t, a, 2))); end(dig); badge("THAT'S A REAL JOB", 540, 300, 88, L(9, 'real') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(9, 'real'), 'boing', 0.5);

  /* 10. it cannot back out */
  const X5 = X4 + 3;
  shot('perfect', L(10) - 0.06, (t, a) => { k.parts(5); cycle(X5, 0.02 + (t - a) * 0.45, 12); groutTo(-60, tailOf(k.root.position.x)); k.spin(t * 2.4); k.screw(t); st.move(V(X5 - 6, SUR + 3, 20, X5 - 4, 1.6, 0, 38), V(X5 - 5, SUR + 2.4, 18.5, X5 - 4, 1.5, 0, 38), smooth(prog(t, a, 2.4))); end(dig); badge('PERFECT.', 540, 300, 130, L(10) - 0.02, t, {color: '#7CFC8A'}); mark(true, 540, 450, L(10) + 0.25, t, 60); });
  fx(L(10), 'ding', 0.6); fx(L(10) + 0.2, 'engine', 0.4);
  shot('done', L(10, 'until') - 0.05, (t, a) => { k.parts(5); full(X5 + 1, 14); const s = ease(t, L(10, 'done') - 0.3, 0.5); k.spin(a * 2.4 + (t - a) * 2.4 * (1 - s)); k.screw(t, 1 - s); st.move(V(X5 - 12, 0.8, 9, X5 - 5, 0, 0, 36), V(X5 - 11, 0.6, 8.4, X5 - 5, 0, 0, 36), smooth(prog(t, a, 2))); end(dig); badge('TUNNEL DONE', 540, 300, 110, L(10, 'done') - 0.1, t); });
  fx(L(10, 'done'), 'brake', 0.5);
  shot('wider', L(10, 'because') - 0.05, (t, a) => { k.parts(5); full(X5 + 1, 14); ground(60); st.move(V(X5 + 10, 0.6, 5, X5 - 2, 0, 0, 40), V(X5 + 9, 0.5, 4.4, X5 - 2, 0, 0, 40), smooth(prog(t, a, 3))); end(dig); const a0 = st.px(new THREE.Vector3(X5 + 1.25, R, 0)), a1 = st.px(new THREE.Vector3(X5 + 1.25, -R, 0)), q = clamp(spring(t, L(10, 'wider') - 0.2, 2.4, 8), 0, 1.1); arrow(a0[0] - 250, (a0[1] + a1[1]) / 2, a0[0] - 250, a0[1], '#ff6b6b', q, 18); arrow(a0[0] - 250, (a0[1] + a1[1]) / 2, a0[0] - 250, a1[1], '#ff6b6b', q, 18); badge('CUTTERHEAD > TUNNEL', 540, 300, 80, L(10, 'wider') - 0.1, t, {color: '#ff8a8a'}); });
  fx(L(10, 'wider'), 'pop', 0.5);
  shot('noback', L(10, 'you') - 0.05, (t, a) => { k.parts(5); const b = 0.35 * Math.abs(Math.sin((t - a) * 6)) * Math.exp(-1.2 * (t - a)); full(X5 + 1, 14); k.head.position.x = -b; st.move(V(X5 - 8, 2.6, 9, X5 - 2, 0.6, 0, 34), V(X5 - 7.4, 2.3, 8.4, X5 - 2, 0.6, 0, 34), smooth(prog(t, a, 2)), 0.05 * Math.exp(-2 * (t - a)), t); end(dig); badge("CAN'T BACK OUT", 540, 300, 104, L(10, 'back') - 0.2, t, {color: '#ff8a8a'}); mark(false, 540, 450, L(10, 'out'), t, 76); });
  fx(L(10, 'you') + 0.1, 'clang', 0.7); fx(L(10, 'back'), 'clang', 0.5); fx(L(10, 'out'), 'buzz', 0.45);

  /* 11. lift it out, take it apart, or bury it */
  const hookG = keep(group(dig)); mesh(cyl(0.05, 0.05, 14, 6), DARK, {parent: hookG, p: [0, 7, 0], line: 0}); mesh(box(0.7, 0.5, 0.5, 0.08), YEL, {parent: hookG, p: [0, 0, 0]});
  shot('shaft', L(11) - 0.06, (t, a) => { k.parts(5); full(X5 + 1, 14); ground(60); const up = ease(t, L(11, 'lift') - 0.1, 2.4); k.head.position.set(1.4 * Math.min(1, up * 3), 7 * Math.max(0, up - 0.25), 0); hookG.visible = true; hookG.position.set(X5 + 1 + k.head.position.x, k.head.position.y + R + 0.2, 0); st.move(V(X5 + 4, 3, 17, X5 + 1.5, 2.6, 0, 38), V(X5 + 4, 4, 16, X5 + 1.5, 3.4, 0, 38), smooth(prog(t, a, 2.6))); end(dig); badge('LIFT IT OUT', 540, 300, 110, L(11, 'lift') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(11, 'lift'), 'ratchet', 0.6); fx(L(11, 'shaft'), 'whoosh', 0.4);
  shot('apart', L(11, 'or') - 0.05, (t, a) => { k.parts(5); full(X5 + 1, 14); ground(60); const e = ease(t, L(11, 'take') - 0.1, 1.2); k.head.position.set(2.2 * e, 0, 0); k.shield.position.set(0, 2.6 * e, -1.2 * e); k.sc.position.y = -1.45 - 0; k.lock.position.y = 0.75 + 1.6 * e; k.rams.position.x = -1.6 * e; st.move(V(X5 - 3, 2.4, 16, X5 - 2.5, 0.8, 0, 36), V(X5 - 2.5, 2, 15, X5 - 2.5, 0.8, 0, 36), smooth(prog(t, a, 2.2))); end(dig); k.lock.position.y = 0.75; k.rams.position.x = 0; badge('TAKE IT APART', 540, 300, 104, L(11, 'take') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(11, 'take'), 'ratchet', 0.6); fx(L(11, 'apart'), 'pop', 0.5); fx(L(11, 'apart') + 0.2, 'clang', 0.5);
  shot('bury', L(11, 'or', 2) - 0.05, (t, a) => { k.parts(5); const d = ease(t, L(11, 'steer') - 0.1, 2.6), x = X5 + 1 + 5 * d; k.root.position.set(x, -4.6 * d * d, 0); k.root.rotation.z = -0.55 * smooth(clamp(d * 1.6)); ground(60); st.sunAt(dig, X5, 0, 0); ringsAt(14, X5 + 1 - 5.15); groutTo(-60, tailOf(X5 + 1)); k.spin(t * 2.4); st.move(V(X5 + 1, 2, 15, X5 + 2, -0.8, 0, 38), V(X5 + 3, 1.6, 14, X5 + 4, -1.6, 0, 38), smooth(prog(t, a, 3.4))); end(dig); badge('CHANNEL TUNNEL', 540, 290, 92, L(11, 'channel') - 0.1, t); badge('STEER IT DOWN', 540, 395, 92, L(11, 'steer') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(11, 'steer'), 'gravel', 0.6); fx(L(11, 'down'), 'rumble', 0.6);
  shot('buried', L(11, 'bury') - 0.25, (t, a) => { k.parts(5); k.root.position.set(X5 + 6, -4.6, 0); k.root.rotation.z = -0.55; k.root.visible = false; ground(60); ringsAt(14, X5 + 1 - 5.15); groutTo(-60, tailOf(X5 + 1)); heap.forEach((m, i) => { const q = clamp(spring(t, a + 0.1 + i * 0.04, 2.4, 9), 0, 1.1); m.visible = true; m.scale.setScalar(q * 2.4); m.position.set(X5 + 2.5 + rnd(i) * 6, -R + 0.25 + rnd(i + 2) * 0.7, -1.2 + rnd(i + 4) * 3); }); st.move(V(X5 + 3, 1.6, 14, X5 + 4.5, -1.6, 0, 38), V(X5 + 3, 1.4, 13.4, X5 + 4.5, -1.6, 0, 38), smooth(prog(t, a, 1.6))); end(dig); badge('AND BURY IT', 540, 300, 118, L(11, 'bury') - 0.1, t, {color: '#ff8a8a'}); });
  fx(L(11, 'bury'), 'thump', 0.8); fx(L(11, 'bury') + 0.15, 'gravel', 0.6);

  /* 12. loop back to the bare wheel */
  shot('norings', L(12) - 0.06, (t, a) => { k.parts(3); at(X0 + 1); k.spin(t * 3.4); st.move(V(-10, 1.6, 12, -2.5, 0.6, 0, 37), V(-9.4, 1.5, 11.6, -2.2, 0.7, 0, 37), smooth(prog(t, a, 2))); end(dig); badge('NO RINGS?', 540, 300, 118, L(12, 'without') - 0.05, t, {color: '#ff8a8a'}); });
  fx(L(12), 'rewind', 0.6);
  shot('loop', L(12, 'all') - 0.05, (t, a) => { hook(t); st.move(V(-10, 2.6, 13.6, -1, 1.2, 0, 38), V(-9, 2.4, 13, -1, 1.2, 0, 38), smooth(prog(t, a, 1.6)), 0.04, t); end(dig); const q = clamp(spring(t, L(12, 'is') - 0.1, 2.4, 8), 0, 1.2); if (q > 0.02) O.pill('...', 540, 420, 90, {scale: q, bg: '#1b1830'}); });
  fx(L(12, 'all'), 'engine', 0.5); fx(L(12, 'is'), 'gravel', 0.4);
  return F.done();
};
