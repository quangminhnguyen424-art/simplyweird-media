// Second half of the excavator film: swing bearing, twisted hoses, swivel joint, 811, hand digging, loop.
import {THREE, clamp, lerp, prog, smooth, ease, outCubic, spring, drop, noise, rnd, mesh, group, box, ball, cyl, ringGeo, flat, toon, arrow, spinArrow, paint, tube} from '../../lib/core.js';
import {cloud} from '../../lib/props.js';
import {YEL, YEL2, DARK, STEEL, IRON, DIRT, HY} from './digger.js';
import {studio, plane, dumpTruck, phone, flag, gear} from './sets.js';

export const part2 = ({st, F, k, put, keep, keys, dig, mark, idle, blobs, spray, stand, you, gs, chunks, end, hook, hookCam, job, yard, labA, labC, labE, labF, V3}) => {
  const PI = Math.PI, {O, L, shot, fx, label, badge, duration} = F, HC = [0xff6b5e, 0x58b9f0, 0xffd23f, 0x7ed957];
  const dyn = (m, pts, r, n = 36) => { m.geometry.dispose(); m.geometry = tube(pts, r, n); };
  const CARRY = [0.72, -1.3, -3.15];

  /* 9. turning the whole machine, then the swing bearing */
  const truck = keep(dumpTruck(yard));
  const parkTruck = (h = 0.25) => { truck.visible = true; truck.position.set(0.6, 0, -5.9); truck.userData.heap.scale.set(1.45 * h, 0.6 * h, 0.9 * h); truck.userData.heap.visible = h > 0.05; };
  shot('dumpside', L(9) - 0.06, (t, a) => {
    k.parts(5); put(yard); k.arm(...CARRY); k.load(1.25); parkTruck(); const u = clamp((t - L(9, 'you', 2)) / 2.6), th = -(PI / 2) * (Math.floor(u * 4) + smooth(clamp(((u * 4) % 1) * 1.8))) / 4; k.root.rotation.y = u >= 1 ? -PI / 2 : th; k.crawl(th * 2.2); k.house.rotation.z = 0.02 * Math.sin(t * 20) * (u > 0 && u < 1 ? 1 : 0);
    st.move({p: [-5, 19, 14], q: [-0.6, 0, -2.2], fov: 36}, {p: [-4, 17, 12.5], q: [-0.4, 0, -2.4], fov: 36}, smooth(prog(t, a, 4))); end(yard); badge('TURN IT ALL?', 540, 420, 112, L(9, 'turn') - 0.1, t, {color: '#ff8a8a'});
  });
  fx(L(9), 'engine', 0.5); for (let i = 0; i < 4; i++) fx(L(9, 'you', 2) + i * 0.65, 'tracks', 0.6); fx(L(9, 'machine'), 'buzz', 0.4);
  const brg = keep(group(k.under, {p: [0, 1.13, 0]})); mesh(ringGeo(1.02, 0.09, 48), STEEL, {parent: brg, r: [PI / 2, 0, 0], line: 4}); const balls = group(brg); for (let i = 0; i < 16; i++) mesh(ball(0.15, 14, 10), 0xe9edf5, {parent: balls, p: [Math.cos(i * 0.3927) * 1.02, 0.19, Math.sin(i * 0.3927) * 1.02], line: 3});
  const race2 = keep(mesh(ringGeo(1.02, 0.09, 48), STEEL, {parent: k.house, p: [0, -0.07, 0], r: [PI / 2, 0, 0], line: 4}));
  shot('ballring', L(9, 'so') - 0.06, (t, a) => {
    k.parts(6); put(labE); k.arm(0.75, -1.35, -3.1); brg.visible = race2.visible = true; const dn = ease(t, L(9, 'sit') - 0.1, 0.7); k.house.position.y = HY + 0.42 + 1.5 * (1 - dn) + 0.04 * Math.sin(t * 3); const sw = 0.5 * Math.sin((t - a) * 1.6) * dn; k.swing(sw); balls.rotation.y = sw / 2; st.sunAt(labE, 0, 1, 0);
    st.move({p: [-8.5, 5.4, 15], q: [-0.4, 1.9, 0], fov: 34}, {p: [-5.2, 3.2, 9.5], q: [0, 1.5, 0], fov: 34}, smooth(prog(t, a, 3.2))); end(labE); label('GIANT BALL BEARING', L(9, 'giant') - 0.12, t, 420, brg, [-0.7, 0.2, -0.75], 58);
  });
  fx(L(9, 'so'), 'whoosh', 0.4); fx(L(9, 'sit') + 0.55, 'clang', 0.7); fx(L(9, 'giant'), 'bearing', 0.7);
  const rg = keep(gear(k.under, 1.02, 44, IRON, 0.14)); rg.position.y = 1.03; const pin = keep(group(k.house, {p: [-0.02, 0, -1.3]})), pg = gear(pin, 0.2, 8, 0xff8a3d, 0.2); pg.position.y = -0.11; mesh(cyl(0.17, 0.17, 0.62, 16), 0xff8a3d, {parent: pin, p: [0, 0.55, 0]}); mesh(cyl(0.2, 0.2, 0.1, 16), DARK, {parent: pin, p: [0, 0.88, 0], line: 3});
  const swingMotor = (a) => { rg.visible = pin.visible = true; k.swing(a); pg.rotation.y = a * (1.02 / 0.2) + 0.2; };
  shot('motor', L(9, 'and') - 0.06, (t, a) => {
    k.parts(6); put(labE); k.arm(0.75, -1.35, -3.1); k.ring.visible = false; swingMotor(0.35 * Math.sin((t - a) * 2.4)); st.sunAt(labE, 0, 1, 0);
    st.move({p: [-3.2, 1.5, 6.4], q: [0, 1.1, 1.2], fov: 34}, {p: [-2.4, 1.3, 5.2], q: [0, 1.05, 1.25], fov: 34}, smooth(prog(t, a, 2))); end(labE); label('SWING MOTOR', L(9, 'motor') - 0.12, t, 430, pin, [0, 0.7, 0], 58);
  });
  fx(L(9, 'and'), 'motor', 0.8); fx(L(9, 'motor') - 0.1, 'pop', 0.5);
  const dumpU = (t, a) => clamp((t - a - 1.25) / 0.7);
  shot('swing', L(9, "that's") - 0.06, (t, a) => {
    k.parts(6); put(yard); idle(t); const s = smooth(clamp((t - a) / 1.2)), d = dumpU(t, a); k.swing(-(PI / 2) * s); k.arm(CARRY[0], CARRY[1] + 0.25 * d, CARRY[2] + 1.9 * d); k.load(1.25 * (1 - d)); parkTruck(0.25 + 0.75 * d); const p = k.edge(0.6, -0.4); spray(chunks.yard, p, t, (b) => b > a + 1.3 && b < a + 2.0, [0, 0.5, 0], 1.2, 0.5);
    st.move({p: [-10.5, 7.4, 17], q: [-0.2, 1.9, -2.6], fov: 34}, {p: [-9, 6.2, 15], q: [0, 1.9, -2.6], fov: 34}, smooth(prog(t, a, 2.6))); end(yard); label('SWING BEARING', L(9, 'swing') - 0.15, t, 430, k.ring, [0, 0, 0.9]);
  });
  fx(L(9, "that's"), 'motor', 0.8); fx(L(9, "that's") + 1.3, 'dump', 0.8); fx(L(9, 'swing') - 0.15, 'pop', 0.5);

  /* 10. keep spinning: the hoses twist */
  shot('perfect', L(10) - 0.06, (t, a) => {
    k.parts(6); put(yard); idle(t); parkTruck(1); k.swing(-(PI / 2) * (1 - smooth(clamp((t - a) / 1.1)))); k.arm(0.72, -1.05, -1.25); const u = stand(yard, -5.6, 1.6, -0.4); u.armR.rotation.z = 2.7; u.head.rotation.z = 0.1 * Math.sin(t * 7);
    st.move({p: [-12, 4, 18], q: [-1.2, 2.4, -1.5], fov: 34}, {p: [-11, 3.4, 16.5], q: [-1.2, 2.4, -1.5], fov: 34}, smooth(prog(t, a, 1.6))); end(yard); badge('PERFECT.', 540, 420, 140, a + 0.1, t, {color: '#8ef06a'}); mark(true, 540, 600, a + 0.35, t, 66);
  });
  fx(L(10) + 0.1, 'ding', 0.6); fx(L(10) + 0.1, 'motor', 0.5);
  const sA = keep(spinArrow(yard, 3.4, 0xffd23f, -1, {t: 0.16, arc: PI * 1.5, p: [0, 3.9, 0]}));
  shot('keepspin', L(10, 'until') - 0.06, (t, a) => {
    k.parts(6); put(yard); const sp = -((t - a) * 2.2 + 1.6 * (t - a) ** 2); k.swing(sp); k.arm(0.72, -1.05, -1.25); sA.visible = true; sA.userData.turn(-sp);
    st.move({p: [-0.3, 25, 9], q: [-0.3, 1, 0.6], fov: 36}, {p: [-0.3, 21, 7], q: [-0.3, 1, 0.5], fov: 36}, smooth(prog(t, a, 2))); end(yard); badge('AND AGAIN...', 540, 420, 112, L(10, 'keep') - 0.1, t);
  });
  fx(L(10, 'until'), 'motor', 0.8); fx(L(10, 'spinning'), 'whirl', 0.6);
  // schematic: pump on the turning top, track motors on the fixed bottom, four hoses between
  const sch = keep(group(labF)); mesh(box(3.6, 0.5, 2.6, 0.12), DARK, {parent: sch, p: [0, 0.75, 0]}); for (const s of [1, -1]) { mesh(box(4.6, 0.9, 0.7, 0.3), 0x4a4866, {parent: sch, p: [0, 0.5, s * 1.65]}); const mt = group(sch, {p: [1.75, 0.55, s * 1.2]}); mesh(cyl(0.42, 0.42, 0.5, 20), 0x4f9be8, {parent: mt, r: [PI / 2, 0, 0]}); mesh(cyl(0.2, 0.2, 0.7, 12), 0xbfe9ff, {parent: mt, r: [PI / 2, 0, 0], line: 3}); sch.userData['m' + s] = mt; }
  const top = group(sch, {p: [0, 3.5, 0]}); mesh(cyl(2.2, 2.2, 0.3, 40), YEL, {parent: top}); mesh(box(1.5, 0.9, 1.1, 0.14), 0xe2574c, {parent: top, p: [-0.7, 0.6, 0.3]}); mesh(cyl(0.3, 0.3, 0.5, 16), 0xe9edf5, {parent: top, p: [0.25, 0.55, 0.3], r: [0, 0, PI / 2], line: 3}); mesh(box(1.2, 1.3, 1.0, 0.14), YEL2, {parent: top, p: [0.9, 0.8, -0.9]}); const mk = mesh(box(0.5, 0.2, 0.2, 0.05), DARK, {parent: top, p: [-2.0, 0.25, 0], line: 3});
  const hoses = HC.map((c) => mesh(tube([[0, 0, 0], [0, 1, 0]], 0.1, 4), c, {parent: sch, line: 0})), hoses2 = HC.map((c) => mesh(tube([[0, 0, 0], [0, 1, 0]], 0.1, 4), c, {parent: sch, line: 0})), oilB = blobs(labF, 26, [0xff9a2e, 0xffb347], 0.14);
  /** th = how far the top has turned; rip 0..1 tears the hoses in the middle. */
  const twist = (th, t, rip = 0, vis = 1) => {
    top.rotation.y = th; const pinch = Math.min(1, Math.abs(th) / 7), path = (i, s) => { const ang = th * s + i * PI / 2 + 0.6, r = 0.62 * (1 - 0.72 * pinch * Math.sin(PI * s) ** 0.7), fl = rip * (s > 0.5 ? 1 : -1) * 0.5 * Math.sin(t * 13 + i) * Math.abs(s - 0.5); return [Math.cos(ang) * r + fl, 1.0 + 2.35 * s, -Math.sin(ang) * r + fl * 0.6]; };
    hoses.forEach((h, i) => { h.visible = vis > 0.02; const s1 = rip ? 0.44 - 0.1 * rip : 1; dyn(h, [...Array(18)].map((_, j) => path(i, (s1 * j) / 17)), 0.11 * vis); hoses2[i].visible = rip > 0 && vis > 0.02; if (rip) dyn(hoses2[i], [...Array(10)].map((_, j) => path(i, 0.56 + 0.1 * rip + ((0.44 - 0.1 * rip) * j) / 9)), 0.11 * vis); });
  };
  const schCam = (t, a, len, c0, c1) => st.move(c0, c1, smooth(prog(t, a, len)));
  shot('pump', L(10, 'the') - 0.06, (t, a) => {
    k.root.visible = false; sch.visible = true; twist(0.25 * Math.sin((t - a) * 2), t); st.sunAt(labF, 0, 2, 0); schCam(t, a, 2, {p: [-5, 6.2, 19], q: [0, 2.9, 0], fov: 32}, {p: [-3.6, 5.4, 16], q: [0, 3.2, 0], fov: 32}); end(labF); label('PUMP', L(10, 'pump') - 0.12, t, 400, top, [-0.7, 1.0, 0.8]);
  });
  fx(L(10, 'the'), 'whoosh', 0.35); fx(L(10, 'pump') - 0.1, 'pop', 0.5); fx(L(10, 'pump'), 'pump', 0.5);
  shot('motors', L(10, 'the', 2) - 0.06, (t, a) => {
    k.root.visible = false; sch.visible = true; twist(0.25 * Math.sin((t - a) * 2 + 1), t); st.sunAt(labF, 0, 2, 0); schCam(t, a, 2, {p: [6.5, 2.6, 13], q: [0.5, 1.5, 0], fov: 32}, {p: [5.6, 2.2, 11.5], q: [0.6, 1.3, 0], fov: 32}); end(labF); label('TRACK MOTORS', L(10, 'track') - 0.12, t, 430, sch.userData.m1, [0, 0, 0.4]);
  });
  fx(L(10, 'track') - 0.1, 'pop', 0.5); fx(L(10, 'down'), 'tracks', 0.5);
  const TW = (t) => 7.5 * ease(t, L(10, 'and') + 0.1, L(10, 'rips') - L(10, 'and')) + 0.0;
  shot('twist', L(10, 'and') - 0.06, (t, a) => {
    k.root.visible = false; sch.visible = true; twist(TW(t), t); st.sunAt(labF, 0, 2, 0); schCam(t, a, 2.2, {p: [-2.5, 4.6, 14.5], q: [0, 2.3, 0], fov: 32}, {p: [-1.6, 3.6, 10.5], q: [0, 2.2, 0], fov: 32}); end(labF); badge('TWIST', 540, 400, 130, L(10, 'twists') - 0.1, t, {color: '#ff8a8a', rot: 0.1 * Math.sin(t * 5)});
  });
  fx(L(10, 'and'), 'motor', 0.6); fx(L(10, 'twists') - 0.1, 'creak', 0.9); fx(L(10, 'twists') + 0.4, 'strain', 0.7);
  const towel = keep(group(labC)), tg = new THREE.CylinderGeometry(0.62, 0.62, 5.4, 22, 40), tb = tg.attributes.position.array.slice(), tm = new THREE.Mesh(tg, new THREE.MeshToonMaterial({gradientMap: toon(1).gradientMap, map: paint(256, 256, (c) => { c.fillStyle = '#fff6e8'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#58b9f0'; for (let i = 0; i < 4; i++) c.fillRect(i * 64, 0, 30, 256); }, [3, 1])})); tm.rotation.z = PI / 2; tm.castShadow = true; towel.add(tm);
  const fists = [-1, 1].map((s) => mesh(ball(0.78, 20, 14), 0xf2c29b, {parent: towel, p: [s * 2.75, 0, 0], s: [0.9, 1, 1]})), dropsW = blobs(labC, 16, 0x8fdcff, 0.12);
  shot('towel', L(10, 'like') - 0.06, (t, a) => {
    k.root.visible = false; towel.visible = true; towel.position.set(0, 4, 0); const th = 5.5 * ease(t, a, 1.5), p = tg.attributes.position; for (let i = 0; i < p.count; i++) { const x = tb[i * 3], y = tb[i * 3 + 1], z = tb[i * 3 + 2], u = y / 5.4, an = th * u, q = 1 - 0.5 * Math.min(1, th / 5) * Math.cos(PI * u) ** 2; p.setXYZ(i, (x * Math.cos(an) - z * Math.sin(an)) * q, y, (x * Math.sin(an) + z * Math.cos(an)) * q); } p.needsUpdate = true; tg.computeVertexNormals(); fists.forEach((f, i) => (f.rotation.x = (i ? 1 : -1) * th / 2));
    dropsW.forEach((m, i) => { const u = ((t * 1.3 + rnd(i)) % 1); m.visible = t > a + 0.4; m.position.set((rnd(i + 4) - 0.5) * 3.4, 3.5 - 4.5 * u * u, 0.2); }); st.sunAt(labC, 0, 3, 0);
    st.move({p: [1.5, 4.6, 16], q: [0, 3.0, 0], fov: 32}, {p: [1, 4.3, 14], q: [0, 3.0, 0], fov: 32}, smooth(prog(t, a, 1.5))); end(labC);
  });
  fx(L(10, 'like'), 'wring', 0.8); fx(L(10, 'towel'), 'trickle', 0.6);
  shot('rip', L(10, 'until', 2) - 0.06, (t, a) => {
    k.root.visible = false; sch.visible = true; const h = L(10, 'rips') - 0.05, r = clamp((t - h) / 0.25); twist(TW(t) + Math.max(0, t - h) * 5, t, r); st.sunAt(labF, 0, 2, 0); spray(oilB, V3(0, 2.2, 0.2), t, (b) => b > h, [0, 3.2, 1.2], 5.5, 0.8);
    st.move({p: [3.4, 4.0, 13], q: [0, 2.3, 0], fov: 32}, {p: [2.6, 3.4, 11.5], q: [0, 2.3, 0], fov: 32}, smooth(prog(t, a, 1.6)), t > h ? 0.06 * Math.exp(-3 * (t - h)) : 0, t); end(labF); mark(false, 540, 420, h + 0.1, t, 95);
  });
  fx(L(10, 'rips') - 0.05, 'snapbig', 1); fx(L(10, 'rips'), 'splash', 0.8); fx(L(10, 'rips') + 0.25, 'buzz', 0.5);

  /* 11. the question */
  shot('question', L(11) - 0.06, (t, a) => {
    k.parts(6); put(yard); k.arm(0.72, -1.05, -1.25); k.swing(-(t - a) * 1.5); sA.visible = true; sA.scale.setScalar(0.55); sA.position.set(0, 3.6, 0); sA.userData.turn((t - a) * 1.5);
    st.move({p: [-7.5, 2.8, 12], q: [-0.2, 1.7, 0], fov: 34}, {p: [-6.4, 2.4, 10.6], q: [-0.1, 1.5, 0], fov: 34}, smooth(prog(t, a, 3.2))); end(yard); sA.scale.setScalar(1); sA.position.set(0, 3.9, 0);
    const q = clamp(spring(t, L(11, 'how') - 0.1, 2, 6), 0, 1.25); if (q > 0.02) O.text('?', 540, 470, 380, {scale: q, color: '#FFD23F', rot: 0.12 * Math.sin(t * 4)}); badge('TURN FOREVER', 540, 720, 92, L(11, 'turn') - 0.1, t);
  });
  fx(L(11), 'motor', 0.6); fx(L(11, 'how'), 'question', 0.7); fx(L(11, 'forever'), 'whirl', 0.5);

  /* 12. the swivel joint */
  shot('nohose', L(12) - 0.06, (t, a) => {
    k.root.visible = false; sch.visible = true; const g = ease(t, L(12, 'stop') - 0.05, 0.6); twist(0, t, 0, 1 - g); st.sunAt(labF, 0, 2, 0); schCam(t, a, 2, {p: [-4.2, 5.4, 17], q: [0, 2.6, 0], fov: 32}, {p: [-3.2, 4.6, 14.5], q: [0, 2.5, 0], fov: 32}); end(labF);
    const p = st.px(V3(0, 2.2, 0)), q = clamp(spring(t, L(12, 'across') - 0.1, 2.2, 7), 0, 1.2); if (q > 0.02) { const c = st.c; c.save(); c.setLineDash([26, 22]); c.lineWidth = 12; c.strokeStyle = '#FFD23F'; c.beginPath(); c.arc(p[0], p[1], 150 * q, 0, 7); c.stroke(); c.restore(); } badge('NO HOSES HERE', 540, 620, 100, L(12, 'hoses') - 0.1, t);
  });
  fx(L(12, 'stop'), 'rewind', 0.6); fx(L(12, 'across'), 'pop', 0.5);
  const labG = studio(st, '#3b3a78', '#7774c8', 0x504fa0), sw = keep(group(labG)), GY = [1.55, 2.25, 2.95, 3.65];
  const shaftG = group(sw); mesh(cyl(0.6, 0.6, 4.7, 32), STEEL, {parent: shaftG, p: [0, 2.55, 0]}); mesh(cyl(0.85, 0.85, 0.22, 32), IRON, {parent: shaftG, p: [0, 0.2, 0]}); mesh(cyl(0.08, 0.08, 1.5, 8), DARK, {parent: shaftG, p: [0, 4.92, 0.0], r: [0, 0, PI / 2], line: 3});
  const grooves = GY.map((y, i) => mesh(ringGeo(0.62, 0.13, 40), HC[i], {parent: shaftG, p: [0, y, 0], r: [PI / 2, 0, 0], glow: 0.45, line: 3})), seals = [1.2, 1.9, 2.6, 3.3, 4.0].map((y) => mesh(ringGeo(0.64, 0.055, 36), 0x1b1830, {parent: shaftG, p: [0, y, 0], r: [PI / 2, 0, 0], line: 0}));
  const outs = HC.map((c, i) => { const g = group(shaftG, {p: [0, 0.62, 0], r: [0, i * PI / 2 + 0.5, 0]}); mesh(cyl(0.16, 0.16, 0.9, 14), c, {parent: g, p: [1.05, 0, 0], r: [0, 0, PI / 2], glow: 0.3, line: 3}); return g; });
  const sleeve = group(sw); { const m = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 3.1, 44, 1, true, PI / 2, PI), new THREE.MeshToonMaterial({color: 0xffc53a, gradientMap: toon(1).gradientMap, side: THREE.DoubleSide})); m.position.y = 2.6; sleeve.add(m); for (const s of [1, -1]) mesh(box(0.2, 3.1, 0.12, 0.03), YEL2, {parent: sleeve, p: [s * 1.02, 2.6, 0], line: 4}); for (const y of [1.05, 4.15]) mesh(ringGeo(1.0, 0.07, 44, PI), YEL2, {parent: sleeve, p: [0, y, 0], r: [PI / 2, 0, 0], line: 3}); }
  const ports = GY.map((y, i) => mesh(cyl(0.16, 0.16, 1.1, 14), HC[i], {parent: sleeve, p: [-1.6, y, -0.1], r: [0, 0, PI / 2], glow: 0.3, line: 3})), dots = HC.flatMap((c, i) => [0, 1, 2, 3].map((j) => ({i, j, m: mesh(ball(0.12, 10, 8), 0xffffff, {parent: sw, line: 2, glow: 0.9, shadow: false})})));
  /** an = shaft angle; g = how many grooves are live (0..4), flow = oil running, sl = sleeve drop 0..1 */
  const swivel = (an, t, g = 4, flow = 1, sl = 1, sealK = 1) => {
    sw.visible = true; shaftG.rotation.y = an; sleeve.position.y = 7 * (1 - sl); sleeve.visible = sl > 0.01; grooves.forEach((m, i) => { const s = clamp(spring(g - i, 0, 1.6, 5), 0, 1.25); m.visible = s > 0.02; m.scale.setScalar(Math.max(0.01, s)); outs[i].visible = ports[i].visible = s > 0.5; }); seals.forEach((m) => { m.visible = sealK > 0.02; m.scale.setScalar(Math.max(0.01, sealK)); });
    dots.forEach(({i, j, m}) => { const u = (t * 0.9 + j / 4 + i * 0.13) % 1; m.visible = flow > 0 && g > i + 0.6; if (j % 2) m.position.set(lerp(-2.2, -0.75, u), GY[i], 0.1); else { const a2 = an + i * PI / 2 + 0.5, r = lerp(0.6, 1.6, u); m.position.set(Math.cos(a2) * r, 0.62, -Math.sin(a2) * r); } });
  };
  shot('shaft', L(12, 'a') - 0.06, (t, a) => {
    k.root.visible = false; swivel((t - a) * 2.2, t, 0, 0, 1 - drop(t, L(12, 'inside') - 0.55, 0.5), 0); st.sunAt(labG, 0, 2, 0);
    st.move({p: [3.5, 4.6, 19], q: [0, 2.9, 0], fov: 32}, {p: [2.6, 4.2, 16.5], q: [0, 2.8, 0], fov: 32}, smooth(prog(t, a, 2.4)), 0.04 * Math.exp(-8 * Math.max(0, t - L(12, 'inside') + 0.05)) * (t > L(12, 'inside') - 0.05 ? 1 : 0), t); end(labG); label('SHAFT', L(12, 'shaft') - 0.12, t, 400, shaftG, [0, 4.6, 0.6]); if (t > L(12, 'sleeve') - 0.12) label('SLEEVE', L(12, 'sleeve') - 0.12, t, 560, sleeve, [1.02, 3.4, 0.1]);
  });
  fx(L(12, 'a'), 'whirl', 0.5); fx(L(12, 'inside') - 0.05, 'clang', 0.8);
  shot('groove', L(12, 'and') - 0.06, (t, a) => {
    k.root.visible = false; const g = clamp((t - (L(12, 'every') - 0.1)) / 0.28, 0, 4.6); swivel((t - a) * 0.5, t, g, 1, 1, clamp(spring(t, L(12, 'sealed') - 0.1, 2.4, 7), 0, 1.15)); st.sunAt(labG, 0, 2, 0);
    st.move({p: [-2.6, 3.6, 12.5], q: [-0.35, 2.6, 0], fov: 32}, {p: [-2.0, 3.2, 11], q: [-0.35, 2.6, 0], fov: 32}, smooth(prog(t, a, 3.4))); end(labG); badge('1 LINE = 1 GROOVE', 540, 380, 92, L(12, 'own') - 0.1, t); if (t > L(12, 'sealed') - 0.12) label('SEALS', L(12, 'sealed') - 0.12, t, 1180, seals[2], [0.66, 0, 0.1], 56);
  });
  for (let i = 0; i < 4; i++) fx(L(12, 'every') - 0.1 + i * 0.28, 'plop', 0.6); fx(L(12, 'sealed') - 0.1, 'tick', 0.6); fx(L(12, 'groove'), 'pump', 0.5);
  shot('angle', L(12, 'any') - 0.06, (t, a) => {
    k.root.visible = false; swivel(0.6 + (t - a) * 3.6, t); st.sunAt(labG, 0, 2, 0);
    st.move({p: [0.5, 6.2, 17.5], q: [0, 2.5, 0], fov: 32}, {p: [0.2, 5.6, 16], q: [0, 2.5, 0], fov: 32}, smooth(prog(t, a, 2))); end(labG); badge('ANY ANGLE', 540, 380, 120, L(12, 'any') - 0.05, t); badge('SAME GROOVE', 540, 510, 96, L(12, 'same') - 0.1, t, {color: '#8ef06a'});
  });
  fx(L(12, 'any'), 'whirl', 0.6); fx(L(12, 'same'), 'ding', 0.5);
  const mini = keep(group(yard));
  shot('swivel', L(12, "that's") - 0.06, (t, a) => {
    k.parts(7); put(yard); idle(t); const d = (t - a) * 1.1; k.root.position.x = -d + 1; k.crawl(d); k.swing(-(t - a) * 2.4); k.arm(0.72, -1.05, -1.25); st.sunAt(yard, -d, 1, 0);
    st.move({p: [-11 - d, 4.2, 19], q: [-0.6 - d, 2.2, 0], fov: 34}, {p: [-10 - d, 3.6, 17.5], q: [-0.4 - d, 2.1, 0], fov: 34}, smooth(prog(t, a, 2.2))); end(yard); label('SWIVEL JOINT', L(12, 'swivel') - 0.15, t, 430, k.post, [0, 0.1, -0.6]); mark(true, 870, 610, L(12, 'joint'), t, 60); void mini;
  });
  fx(L(12, "that's"), 'motor', 0.7); fx(L(12, "that's") + 0.2, 'tracks', 0.6); fx(L(12, 'swivel') - 0.15, 'pop', 0.5); fx(L(12, 'joint'), 'ding', 0.5);

  /* 13. what is under the ground */
  const ug = st.scene('#3fa4ee', '#dff5ff', {horizon: 0.5, area: 15}), GX = [-3.1, -0.7, 2.2], GYs = [-1.35, -2.3, -3.4], GC = [0xffd23f, 0xff4b4b, 0x4f9be8];
  mesh(box(40, 8, 14, 0.05), 0xd9a066, {parent: ug, p: [0, -4, -7], line: 0}); plane(ug, 300, 200, 0x7ccc62, [0, -0.03, -100]); for (let i = 0; i < 5; i++) mesh(box(40, 0.5 + rnd(i) * 0.5, 0.04, 0.01), [0x8a5a3a, 0x7a4b2c, 0x9a6238, 0x6e4526, 0x8a5a3a][i], {parent: ug, p: [0, -0.6 - i * 1.55, 0.02], line: 0, shadow: false}); mesh(box(40, 8, 0.02, 0.01), 0xa06a40, {parent: ug, p: [0, -4, 0.0], line: 0, shadow: false}); mesh(box(40, 0.22, 0.06, 0.02), 0x6fbf55, {parent: ug, p: [0, -0.09, 0.03], line: 0});
  for (let i = 0; i < 14; i++) mesh(ball(0.2 + rnd(i) * 0.25, 10, 8), 0x7a6a5a, {parent: ug, p: [(rnd(i + 2) - 0.5) * 16, -0.7 - rnd(i + 7) * 5, 0.0], s: [1, 0.7, 0.2], line: 3, shadow: false}); plane(ug, 80, 30, 0x4f8f4a, [0, -8, 14]);
  for (let i = 0; i < 9; i++) mesh(ball(12, 24, 14), i % 2 ? 0x5fb457 : 0x6cc063, {parent: ug, p: [-64 + i * 16, -4, -62], s: [1.5, 0.8 + rnd(i) * 0.4, 0.6], line: 0, shadow: false}); [[-9, 15, -34, 2.6], [10, 18, -38, 3.2], [1, 23, -44, 3.6]].forEach(([x, y, z, s]) => cloud(ug, [x, y, z], s));
  const pipes = GX.map((x, i) => { const g = group(ug, {p: [x, GYs[i], 0]}); if (i === 1) for (const [dx, dy] of [[-0.14, 0], [0.14, 0], [0, 0.23]]) mesh(cyl(0.13, 0.13, 13, 14), GC[i], {parent: g, p: [dx, dy, -6.2], r: [PI / 2, 0, 0], glow: 0.3}); else mesh(cyl(i ? 0.42 : 0.27, i ? 0.42 : 0.27, 13, 22), GC[i], {parent: g, p: [0, 0, -6.2], r: [PI / 2, 0, 0], glow: 0.3}); return g; });
  const lines = GX.map((x, i) => keep(mesh(box(0.16, 0.02, 1, 0.005), GC[i], {parent: ug, p: [x, 0.012, -3], line: 0, shadow: false, glow: 0.4}))), flags = GX.flatMap((x, i) => [0, 1, 2].map((j) => { const f = keep(flag(ug, GC[i])); f.position.set(x, 0, -1.0 - j * 2.2); f.userData.i = i; f.userData.j = j; return f; }));
  const zone = keep(mesh(new THREE.PlaneGeometry(1.5, 7), 0xffd23f, {parent: ug, p: [GX[0], 0.02, -3.5], r: [-PI / 2, 0, 0], mat: flat(0xffd23f, 0.3), line: 0, shadow: false}));
  /** painted lines: n = how many lines are down (0..3, fractions grow the line) */
  const marks = (n) => { lines.forEach((m, i) => { const q = clamp(n - i); m.visible = q > 0.01; m.scale.z = Math.max(0.01, 6.8 * q); m.position.z = -0.1 - 3.4 * q; }); flags.forEach((f) => { f.visible = n - f.userData.i > (f.userData.j + 0.5) / 3; }); };
  const ugM = (pose = [0.5, -0.85, -1.5]) => { k.parts(7); put(ug, 5.2, 0, -3); k.arm(...pose); };
  const fold = keep(mesh(box(0.1, 0.34, 1.14, 0.04), 0xe2574c, {parent: k.bucket, p: [0.62, 0.52, 0], r: [0, 0, -0.2], line: 3}));
  shot('cantsee', L(13) - 0.06, (t, a) => {
    ugM([0.5 - 0.16 * ease(t, a, 2), -0.85, -1.5 - 0.3 * Math.sin((t - a) * 5) * Math.exp(-(t - a))]); idle(t);
    st.move({p: [-5.5, 2.8, 9], q: [-0.6, 1.5, -3], fov: 34}, {p: [-4.8, 2.3, 8], q: [-0.5, 1.3, -3], fov: 34}, smooth(prog(t, a, 2))); end(ug); badge("CAN'T SEE", 540, 420, 130, L(13, "can't") - 0.1, t);
  });
  fx(L(13), 'hyd', 0.6); fx(L(13, "can't"), 'question', 0.6);
  shot('under', L(13, 'and') - 0.06, (t, a) => {
    ugM([0.34, -0.85, -1.5 + 0.08 * Math.sin(t * 3)]); const c = smooth(prog(t, a, 1.1));
    st.move({p: [0.5, 3.5, 20], q: [-0.4, 1.0, 0], fov: 34}, {p: [0.2, -1.2, 21.5], q: [-0.4, -1.3, 0], fov: 34}, c); end(ug);
    [['GAS', 'gas'], ['POWER', 'power'], ['WATER', 'water']].forEach(([s, w], i) => { const q = clamp(spring(t, L(13, w) - 0.12, 2.4, 8), 0, 1.2); if (q > 0.02) { const p = st.px(pipes[i], [0, 0, 0.3]); O.pill(s, Math.min(p[0], 900), p[1] + (i === 2 ? -110 : 105), 58, {scale: q, bg: ['#FFD23F', '#ff6b5e', '#6db6ff'][i]}); } }); badge('DOWN THERE...', 540, 300, 96, L(13, 'down') - 0.1, t);
  });
  fx(L(13, 'and'), 'whoosh', 0.5); for (const w of ['gas', 'power', 'water']) fx(L(13, w) - 0.12, 'pop', 0.55); fx(L(13, 'gas'), 'hiss', 0.4); fx(L(13, 'power'), 'zap', 0.5); fx(L(13, 'water'), 'trickle', 0.5);
  const ph = keep(phone(labA, '811', paint));
  shot('call', L(13, 'so') - 0.06, (t, a) => {
    k.root.visible = false; ph.visible = true; const r = t > L(13, 'call') - 0.1 ? 0.07 * Math.sin(t * 60) * (Math.sin(t * 9) > 0 ? 1 : 0.2) : 0; ph.position.set(0, 4 + 5 * drop(t, a - 0.1, 0.4), 0); ph.rotation.set(-0.12, 0.25 * Math.sin((t - a) * 1.5), r); ph.scale.setScalar(1.25); st.sunAt(labA, 0, 3, 0);
    st.move({p: [0, 4.6, 22], q: [0, 3.9, 0], fov: 32}, {p: [0, 4.4, 19.5], q: [0, 3.9, 0], fov: 32}, smooth(prog(t, a, 2.4))); end(labA); badge('BEFORE YOU DIG', 540, 330, 100, L(13, 'before') - 0.1, t); badge('CALL 811', 540, 1150, 130, L(13, 'eight') - 0.1, t, {color: '#FFD23F'});
  });
  fx(L(13, 'so'), 'whoosh', 0.4); fx(L(13, 'call'), 'ring', 0.8);
  const can = keep(group(you.userData.armR, {p: [0, -0.62, 0.05]})); mesh(cyl(0.09, 0.09, 0.3, 12), 0xe9edf5, {parent: can, line: 3}); mesh(cyl(0.05, 0.05, 0.08, 8), 0xff4b4b, {parent: can, p: [0, -0.18, 0], line: 0});
  shot('paint', L(13, 'and', 3) - 0.06, (t, a) => {
    ugM([0.75, -1.35, -3.1]); const n = clamp((t - a - 0.15) / 0.75, 0, 3), i = Math.min(2, Math.floor(n)), q = n - i; marks(n); const u = stand(ug, GX[i] + 0.45, -0.3 - 6.6 * (n >= 3 ? 1 : q), PI); can.visible = true; u.armR.rotation.set(0.5, 0, 0.3); you.position.y = 0.06 * Math.abs(Math.sin(t * 14)); u.top.rotation.x = 0.25;
    st.move({p: [-7.5, 6.5, 9.5], q: [-0.4, 0.3, -3.2], fov: 34}, {p: [-6.5, 5.5, 8.5], q: [-0.4, 0.3, -3.2], fov: 34}, smooth(prog(t, a, 2.4))); end(ug); badge('PAINT THE GROUND', 540, 400, 92, L(13, 'paint') - 0.1, t);
  });
  for (let i = 0; i < 3; i++) fx(L(13, 'and', 3) + 0.15 + i * 0.75, 'spraycan', 0.8);
  shot('where', L(13, 'where') - 0.06, (t, a) => {
    ugM([0.75, -1.35, -3.1]); marks(3);
    st.move({p: [-0.4, 17, 1.5], q: [-0.4, 0, -3.4], fov: 34}, {p: [-0.4, 14.5, 1.2], q: [-0.4, 0, -3.4], fov: 34}, smooth(prog(t, a, 1.6))); end(ug); badge('WHERE', 540, 420, 150, a + 0.05, t, {color: '#8ef06a'}); mark(true, 540, 620, L(13, 'lines') - 0.05, t, 64);
  });
  fx(L(13, 'where'), 'pop', 0.6); fx(L(13, 'lines'), 'ding', 0.5);
  shot('deep', L(13, 'not') - 0.06, (t, a) => {
    ugM([0.75, -1.35, -3.1]); marks(3);
    st.move({p: [0.2, -0.4, 22], q: [-0.4, -1.5, 0], fov: 34}, {p: [0.2, -0.8, 20], q: [-0.4, -1.7, 0], fov: 34}, smooth(prog(t, a, 1.8))); end(ug);
    const c = st.c; GX.forEach((x, i) => { const q = clamp(spring(t, L(13, 'how') - 0.15 + i * 0.12, 2.2, 7), 0, 1.15); if (q < 0.02) return; const p0 = st.px(V3(x, 0, 0.1)), p1 = st.px(V3(x, GYs[i] + 0.35, 0.1)); c.save(); c.lineCap = 'round'; for (const [w, col] of [[20, '#1b1830'], [8, '#ffffff']]) { c.strokeStyle = col; c.lineWidth = w; c.setLineDash([2, 26]); c.beginPath(); c.moveTo(p0[0], p0[1] + 10); c.lineTo(p0[0], lerp(p0[1], p1[1], Math.min(1, q))); c.stroke(); } c.restore(); O.text('?', p0[0] + 62, (p0[1] + p1[1]) / 2, 110, {scale: q, color: '#FFD23F'}); }); badge('HOW DEEP', 540, 360, 130, L(13, 'how') - 0.1, t, {color: '#ff8a8a'}); mark(false, 540, 540, L(13, 'deep') - 0.05, t, 64);
  });
  fx(L(13, 'not'), 'whoosh', 0.4); fx(L(13, 'how'), 'question', 0.6); fx(L(13, 'deep'), 'buzz', 0.5);

  /* 14. park the bucket, dig by hand */
  shot('marks', L(14) - 0.06, (t, a) => {
    ugM([0.75, -1.35, -3.1]); marks(3); zone.visible = true; zone.material.opacity = 0.28 + 0.14 * Math.sin(t * 7);
    st.move({p: [-8.5, 3.2, 6], q: [-2.6, 0.2, -3], fov: 34}, {p: [-7.6, 2.6, 5.2], q: [-2.6, 0.2, -3], fov: 34}, smooth(prog(t, a, 2))); end(ug); badge('NEXT TO THE MARKS', 540, 420, 90, L(14, 'next') - 0.1, t);
  });
  fx(L(14), 'whoosh', 0.4); fx(L(14, 'marks'), 'beep', 0.5);
  const PARK = [[0, 0.75, -1.35, -3.1, 0], [1, 0.02, -0.72, -1.42, 0]];
  shot('park', L(14, 'most') - 0.06, (t, a) => {
    ugM(); marks(3); zone.visible = true; zone.material.opacity = 0.3; const u = clamp((t - L(14, 'park') + 0.5) / 0.9); dig(u, PARK); k.root.position.x = 6.6; st.sunAt(ug, 4, 1, -3); idle(t);
    st.move({p: [-1, 6.5, 24], q: [3.4, 2.2, -3], fov: 34}, {p: [0, 5.5, 22], q: [3.4, 2.0, -3], fov: 34}, smooth(prog(t, a, 3)), u >= 1 ? 0.04 * Math.exp(-7 * (t - L(14, 'park') - 0.4)) : 0, t); end(ug); badge('PARK THE BUCKET', 540, 420, 96, L(14, 'park') - 0.1, t);
  });
  fx(L(14, 'most'), 'hyd', 0.7); fx(L(14, 'park') + 0.4, 'thump', 0.7);
  const handDig = (t, x, z, ry) => { const u = stand(ug, x, z, ry); gs.visible = true; const w = Math.sin(t * 7); u.armR.rotation.set(-0.9 + 0.5 * w, 0, 0.25); u.armL.rotation.set(-0.7 + 0.3 * w, 0, -0.4); u.top.rotation.x = 0.3 + 0.12 * w; gs.rotation.set(0.5, 0, 0); gs.position.set(0, -0.6, 0.25); return u; };
  shot('hand', L(14, 'and') - 0.06, (t, a) => {
    ugM(); marks(3); dig(1, PARK); k.root.position.x = 6.6; zone.visible = true; zone.material.opacity = 0.3; handDig(t, GX[0] + 0.75, -1.6, -PI / 2); spray(chunks.job.slice(0, 8).map((m) => { if (m.parent !== ug) ug.add(m); return m; }), V3(GX[0] + 0.3, 0.1, -1.6), t, () => true, [1.2, 2.6, 1.2], 1.2, 0.9); st.sunAt(ug, 0, 1, -2);
    st.move({p: [-6.5, 2.6, 7.5], q: [-1.6, 1.1, -2], fov: 34}, {p: [-5.6, 2.1, 6.2], q: [-1.9, 1.0, -1.9], fov: 34}, smooth(prog(t, a, 2))); end(ug); badge('DIG BY HAND', 540, 420, 118, L(14, 'dig') - 0.1, t);
  });
  for (let i = 0; i < 3; i++) fx(L(14, 'and') + 0.2 + i * 0.6, 'spade', 0.7);
  shot('shovel', L(14, 'with') - 0.06, (t, a) => {
    k.root.visible = false; const u = stand(labA, 0, 0, 0, 2.2); gs.visible = true; const w = clamp(spring(t, a + 0.05, 2, 6), 0, 1.2); u.armR.rotation.set(0, 0, 2.7 * w); gs.rotation.set(0, 0, PI); gs.position.set(0, -0.9, 0.1); u.head.rotation.z = 0.1 * Math.sin(t * 6); u.armL.rotation.set(0, 0, -0.5); st.sunAt(labA, 0, 2, 0);
    st.move({p: [1.2, 3.4, 15], q: [0.5, 3.2, 0], fov: 32}, {p: [0.8, 3.2, 13], q: [0.5, 3.2, 0], fov: 32}, smooth(prog(t, a, 1.6))); end(labA); badge('WITH A SHOVEL.', 540, 330, 110, L(14, 'shovel') - 0.15, t);
  });
  fx(L(14, 'with'), 'pop', 0.5); fx(L(14, 'shovel'), 'ding', 0.6);

  /* 15. loop back to the tractor */
  const tL = L(15), camU = [{p: [-6.4, 2.6, 9.5], q: [-3.2, 1.5, 3.6], fov: 33}, hookCam[0]];
  shot('loop', tL - 0.06, (t) => {
    hook(0); const u = stand(job, -3.2, 3.6, -0.5), q = smooth(prog(t, tL + 0.5, duration - tL - 0.6)), toss = clamp((t - (tL + 0.9)) / 0.5); gs.visible = toss < 1; u.armR.rotation.set(0, 0, 0.12 + 2.2 * (1 - toss) * (toss > 0 ? 1 : 0.35)); gs.rotation.set(0, 0, PI + toss * 9); gs.position.set(toss * 3, -0.9 + toss * 6, 0.1); u.head.rotation.x = -0.5 * q; u.head.rotation.y = 0.6 * (1 - q);
    st.move(...camU, q); end(job); const c = clamp(spring(t, L(15, 'wonder') - 0.1, 2, 6), 0, 1.2) * (1 - prog(t, duration - 0.5, 0.3)); if (c > 0.02) O.text('...', 540, 430, 200, {scale: c});
  });
  fx(tL, 'question', 0.5); fx(tL + 0.9, 'whoosh', 0.5);
  F.hum.push({name: 'idle', a: L(0, 'and'), b: L(2) - 0.1, gain: 0.5}, {name: 'idle', a: L(5), b: L(8) - 0.1, gain: 0.5}, {name: 'idle', a: L(9, "that's"), b: L(10, 'the') - 0.1, gain: 0.5});
};
