// "If you build a deep-sea sub, don't forget to drop the weights": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, spring, drop, squash, rnd, mesh, group, box, ball, cyl, ringGeo, extrude, poly, tube, toon, flat, arrow} from '../../lib/core.js';
import {makeFilm} from '../../lib/film.js';
import {makeSub, TI, IRON, DARK} from './sub.js';
import {ocean, fish, crab, pickup, stamp, balloon, bubble, foamBlock, press, cutaway, thermo, boat} from './sets.js';
import {openSea, hook} from '../2026-12-30-build-an-icebreaker/sets.js';

export const build = (st, words) => {
  const PI = Math.PI;
  /* ---------- sets ---------- */
  const surf = st.scene('#3fa4ee', '#dff5ff', {horizon: 0.55, area: 12}), S = openSea(surf), ship = boat(surf, {p: [-4.2, 0.2, -3.2], r: [0, 0.25, 0]}), hk = hook(surf);
  const dusk = st.scene('#ff9a5c', '#ffe3a8', {horizon: 0.6, area: 12, sun: 0xffd9a0, sky: 0xffe6c8, ground: 0xd9a7c8}), S2 = openSea(dusk), ship2 = boat(dusk, {p: [-4.4, 0.2, -3.4], r: [0, 0.25, 0]}); S2.sea.material = toon(0x3a6fb5);
  const sh = st.scene('#5cc0f5', '#1262b3', {area: 10, hemi: 1.7}), OS = ocean(sh, {rays: 6, snow: 30});
  const shSurf = mesh(new THREE.PlaneGeometry(200, 200), 0xbfe9ff, {parent: sh, p: [0, 7, 0], r: [PI / 2, 0, 0], mat: new THREE.MeshBasicMaterial({color: 0xc9eeff, transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false}), line: 0});
  const hull = boat(sh, {p: [-1.5, 7.3, 0]});
  const mid = st.scene('#12488f', '#04183a', {area: 10, hemi: 1.6, sky: 0xdbe9ff, ground: 0x6f8fd0}), OM = ocean(mid, {snow: 80});
  const aby = st.scene('#0a2152', '#020714', {area: 12, hemi: 1.5, sky: 0xcfdcff, ground: 0x5f7fc0, power: 1.5}), OA = ocean(aby, {snow: 70, floor: 0x33466f});
  const lab = st.scene('#5a4fa8', '#8f7be0', {area: 9});
  const labFloor = mesh(new THREE.PlaneGeometry(90, 60), 0x6a5fc0, {parent: lab, p: [0, -2.2, 0], r: [-PI / 2, 0, 0], line: 0}); labFloor.material = labFloor.material.clone();
  const MOOD = Object.fromEntries(Object.entries({trucks: ['#c0702a', '#ffc46b', 0xe08f3c], ball: ['#1f6f8b', '#4fb3bf', 0x2f8a9c], thick: ['#5a4fa8', '#8f7be0', 0x6a5fc0], cone: ['#23408f', '#6f9cf0', 0x3558b5], foam: ['#23796b', '#63c7a6', 0x36947f], bubbles: ['#8a3560', '#e07a8f', 0xb04f72], weights: ['#39445f', '#8ea0c8', 0x55648a], crew: ['#3b3a78', '#7774c8', 0x504fa0], cold: ['#2d5f9e', '#a9d4f2', 0x4b86c7], recap: ['#c0702a', '#ffc46b', 0xe08f3c]}).map(([n, [a, b, f]]) => [n, {bg: st.scene(a, b).background, f}]));
  const mood = (n) => { lab.background = MOOD[n].bg; labFloor.material.color.set(MOOD[n].f); };
  const k = makeSub(aby);
  const put = (scene, x = 0, y = 0, z = 0) => { if (k.root.parent !== scene) scene.add(k.root); k.root.position.set(x, y, z); st.sunAt(scene, x, y + 1, z); };
  /** Camera on a ball around a point. */
  const orb = (c, d, az, el = 0.12, fov = 30) => ({p: [c[0] + d * Math.sin(az) * Math.cos(el), c[1] + d * Math.sin(el), c[2] + d * Math.cos(az) * Math.cos(el)], q: c, fov});

  /* ---------- extras ---------- */
  const ex = [], keep = (o) => { ex.push(o); return o; };
  const bubsOf = (scene, n) => [...Array(n)].map((_, i) => keep(mesh(ball(0.07 + rnd(i) * 0.07, 8, 6), 0xffffff, {parent: scene, mat: flat(0xe8f6ff, 0.8), line: 0, shadow: false})));
  const bSh = bubsOf(sh, 26), bMid = bubsOf(mid, 26), bAby = bubsOf(aby, 30), bLab = bubsOf(lab, 20);
  /** Bubbles streaming up from a point. */
  const bubs = (list, t, at, on = true, w = 0.8, sp = 1) => list.forEach((m, i) => { const u = (t * 0.7 * sp + rnd(i) * 5) % 1; m.visible = on; m.position.set(at[0] + (rnd(i + 3) - 0.5) * w + 0.15 * Math.sin(t * 3 + i), at[1] + u * 5, at[2] + (rnd(i + 7) - 0.5) * w); m.scale.setScalar(0.5 + u); });
  const burst = (list, t, t0, at, pw = 3) => list.forEach((m, i) => { const u = t - t0; m.visible = u > 0 && u < 1.4; if (!m.visible) return; const a = rnd(i) * 6.28, b = rnd(i + 4) * 3.14, v = pw * (0.4 + rnd(i + 5)); m.position.set(at[0] + Math.cos(a) * Math.sin(b) * v * u, at[1] + Math.cos(b) * v * u + u * u * 1.5, at[2] + Math.sin(a) * Math.sin(b) * v * u); m.scale.setScalar(1.2 - u * 0.6); });
  const dustOf = (scene, n) => [...Array(n)].map(() => keep(mesh(ball(0.4, 10, 8), 0x8fa0c8, {parent: scene, mat: toon(0x8fa0c8, {opacity: 0.6}).clone(), line: 0, shadow: false})));
  const dustA = dustOf(aby, 10), dustB = dustOf(aby, 8);
  const dust = (list, t, t0, at, r = 2.2) => list.forEach((m, i) => { const u = (t - t0) / 1.3; m.visible = u > 0 && u < 1; if (!m.visible) return; const a = (i / list.length) * 6.28; m.position.set(at[0] + Math.cos(a) * r * u, at[1] + 0.2 + u * 0.7, at[2] + Math.sin(a) * r * u * 0.7); m.scale.setScalar(0.5 + u * 1.4); m.material.opacity = 0.6 * (1 - u); });
  const arrowsOf = (scene, n, col, len = 1.3, t = 0.12) => [...Array(n)].map(() => keep(arrow(scene, len, col, {t})));
  const redA = arrowsOf(aby, 6, 0xff4b4b), grnL = arrowsOf(lab, 8, 0x35c26b, 1.1, 0.11), bluL = arrowsOf(lab, 3, 0x6fd0ff, 1.5, 0.13), upM = arrowsOf(mid, 3, 0x35c26b, 1.8, 0.16), dnA = keep(arrow(aby, 1.8, 0xff4b4b, {t: 0.17, r: [0, 0, PI]})), upQ = keep(arrow(aby, 2.2, 0xffffff, {t: 0.14}));
  /** Arrows on a ring around c, pointing in; r0 = distance of the tips. */
  const ringIn = (list, c, r0, puls = 0, tilt = 0) => list.forEach((a, i) => { const an = (i / list.length) * PI * 2 + tilt, r = r0 + a.userData.len + puls; a.userData.len ??= 1.2; a.visible = true; a.position.set(c[0] + Math.cos(an) * (r0 + 1.25 + puls), c[1] + Math.sin(an) * (r0 + 1.25 + puls), c[2]); a.rotation.set(0, 0, an + PI / 2); });
  const fsh = keep(fish(aby)), fsh2 = keep(fish(sh, {col: 0xff8a3d})), crb = keep(crab(aby));
  const cracks = keep(group(k.root)); [[0, 0.3, 0.25], [0.1, -0.32, 0.2], [-0.3, 0.02, 0.2], [0.28, 0.1, 0.18], [-0.18, -0.25, 0.15]].forEach(([z, y, r], i) => mesh(tube([[1.03, -0.05, 0], [1.03, -0.05 + y * 0.5, z * 0.5 + 0.04], [1.02, -0.05 + y, z]], 0.014, 8), 0xffffff, {parent: cracks, line: 0, glow: 1, shadow: false}));
  // lab props
  const stp = keep(stamp(lab)), trucks = [0xe2473c, 0x3f8fe0].map((c) => keep(pickup(lab, c)));
  const seat = keep(group(lab)); for (const s of [-1, 1]) mesh(extrude(poly([[-0.7, 0.5], [0.7, 0.95], [0.7, 2.3], [-0.7, 2.3]]), 1.4, 0.03), TI, {parent: seat, p: [0, 0, -0.7], s: [1, s, 1]});
  const plug = keep(mesh(cyl(0.93, 0.5, 1.36, 36), 0x9fe3ff, {parent: lab, r: [0, 0, -PI / 2], mat: toon(0x9fe3ff, {opacity: 0.75}).clone(), line: 0})), plugRim = keep(mesh(ringGeo(0.93, 0.04, 40), 0xffffff, {parent: lab, r: [0, PI / 2, 0], line: 0, glow: 0.7, shadow: false}));
  const cut = keep(cutaway(lab)), CU = cut.userData, fblock = keep(foamBlock(lab)), bigB = [...Array(5)].map((_, i) => keep(bubble(lab, 0.35 + rnd(i) * 0.25))), prs = keep(press(lab)), bal = keep(balloon(lab)), oneB = keep(bubble(lab, 0.62));
  const co2 = [...Array(16)].map(() => keep(mesh(ball(0.3, 10, 8), 0x6b6880, {parent: lab, mat: toon(0x6b6880, {opacity: 0.7}).clone(), line: 0, shadow: false}))), clean = [...Array(8)].map(() => keep(mesh(ball(0.2, 10, 8), 0xbfeaff, {parent: lab, mat: toon(0xbfeaff, {opacity: 0.75}).clone(), line: 0, shadow: false})));
  const therm = keep(thermo(aby)), frost = keep(group(k.root)); for (let i = 0; i < 9; i++) mesh(new THREE.OctahedronGeometry(0.09 + rnd(i) * 0.05, 0), 0xe8f6ff, {parent: frost, p: [0.9 * Math.cos(i * 0.7 - 2.5) * 0.9 + 0.2, Math.sin(i * 0.7 - 2.5) * 0.9, (rnd(i) - 0.5) * 1.4], line: 2, glow: 0.5, shadow: false});
  const ringsOf = (scene, n, col) => [...Array(n)].map(() => keep(mesh(ringGeo(1, 0.05, 48), col, {parent: scene, mat: flat(col, 0.9), line: 0, shadow: false})));
  const rad = ringsOf(sh, 5, 0xffd23f), snd = ringsOf(aby, 5, 0x35e0c2), hello = ringsOf(mid, 3, 0x35e0c2), ship3 = keep(boat(mid)), midSurf = keep(mesh(new THREE.PlaneGeometry(60, 60), 0xbfe9ff, {parent: mid, r: [PI / 2, 0, 0], mat: flat(0x8fd0ff, 0.5), line: 0, shadow: false}));

  const film = makeFilm(st, words, {z0: 1.15, zoom: {hook: 1.25, loop: 1.25, seven: 1, trucks: 1.2, three: 1.3, closet: 1.35, scrubber: 1.3, hat: 1.3, heater: 1.3, titanium: 1.3, bottom: 1.3, tooheavy: 1.2}, reset: () => {
    ex.forEach((x) => (x.visible = false)); k.parts(0); hk.visible = false; CU.crew.forEach((c) => { c.hat.visible = false; c.p.position.y = -1.2; c.p.rotation.set(0, 0, 0); }); cut.position.set(0, 0, 0); cut.scale.setScalar(1); cut.rotation.set(0, 0, 0);
  }});
  const {O, L, duration, shot, fx, label, badge} = film, ctx = O.c;
  const end = (s) => { st.draw(s); st.vignette(); };
  const dark = (a) => { if (a > 0.005) { ctx.fillStyle = `rgba(1,4,14,${a})`; ctx.fillRect(0, 0, 1080, 1920); } };
  const bob = (t, a = 0.12) => a * Math.sin(t * 1.7);
  const SUBC = (x = 0, y = 0) => [x - 0.7, y + 0.25, 0];
  const surfSub = (t, sc = surf, SS = S, x = 1.2) => { SS.update(t, 0.22); put(sc, x, -0.55 + SS.h(x, 0, t, 0.22) + 0.05, 0); k.body.rotation.z = 0.05 * Math.sin(t * 1.9); k.body.rotation.x = 0.04 * Math.sin(t * 1.3); };
  const clock2d = (x, y, r, turns) => { ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#1b1830'; ctx.beginPath(); ctx.arc(0, 0, r + 12, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.strokeStyle = '#1b1830'; ctx.lineCap = 'round'; for (let i = 0; i < 12; i++) { ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(Math.sin(i * PI / 6) * r * 0.82, -Math.cos(i * PI / 6) * r * 0.82); ctx.lineTo(Math.sin(i * PI / 6) * r * 0.92, -Math.cos(i * PI / 6) * r * 0.92); ctx.stroke(); } const hand = (a, len, w, col) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(a) * len, -Math.cos(a) * len); ctx.stroke(); }; hand(turns * PI * 2 / 12, r * 0.5, 16, '#1b1830'); hand(turns * PI * 2, r * 0.76, 10, '#ff4b4b'); ctx.restore(); };

  /* ---------- 0 hook: a steel box goes into the sea ---------- */
  const tSink = L(0, 'sink');
  const hookShot = (t, u) => { k.parts(0); S.update(t, 0.2); const y = lerp(4.6, 1.7, smooth(clamp(u / 3.6))); put(surf, 1.3, y + 0.05 * Math.sin(t * 2), 0); k.body.rotation.z = 0.05 * Math.sin(t * 1.6); hk.visible = true; hk.userData.set(1.3, 13, y + 1.25); st.move({p: [10, 5.2, 15], q: [0.4, 2.6, 0], fov: 33}, {p: [9, 3.6, 14], q: [0.6, 2.0, 0], fov: 33}, smooth(clamp(u / 4))); end(surf); };
  shot('hook', 0, (t) => { hookShot(t, t); O.text('IF YOU BUILD A', 540, 250, 78); O.text('DEEP-SEA SUB', 540, 372, 128, {color: '#FFD23F', scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2)}); badge("don't forget to drop the weights", 540, 492, 56, 0.9, t); });
  fx(0.2, 'creak', 0.5); fx(1.0, 'splash', 0.4);
  shot('sink', tSink - 0.05, (t) => { k.parts(0); const u = t - tSink; OS.update(t, 0, 0, 0.8); put(sh, 0, 4.2 - u * 1.5, 0); k.body.rotation.z = 0.1 * Math.sin(t * 1.4); bubs(bSh, t, [0, k.root.position.y + 1, 0], true, 1.6, 1.3); fsh2.visible = true; fsh2.position.set(-3.4, 0.5 + 0.2 * Math.sin(t * 2), 1); fsh2.userData.swim(t);
    st.move({p: [3, 1.5, 15], q: [0, 2.6, 0], fov: 32}, {p: [3, 0.6, 14], q: [0, 1.4, 0]}, smooth(prog(t, tSink, L(1) - tSink))); end(sh); badge('SPLASH!', 540, 400, 130, tSink, t, {rot: -0.05}); });
  fx(tSink, 'splash', 1); fx(tSink + 0.3, 'bubbles', 0.7);

  /* ---------- 1 pressure: two trucks on a stamp, the box folds ---------- */
  const tPush = L(1, 'pushes'), tThats1 = L(1, "that's"), tFlat = L(1, 'flat'), tFold = L(1, 'fold');
  shot('down', L(1) - 0.05, (t) => { k.parts(0); const u = t - L(1); OM.update(t, 0, 0, 2.4); put(mid, 0, 0.3 + bob(t), 0); k.body.rotation.z = 0.08 * Math.sin(t * 1.4); bubs(bMid, t, [0, 1, 0], true, 1.2, 1.5);
    st.move(orb([0, 0.2, 0], 13, 0.35, 0.1), orb([0, 0.2, 0], 11.5, 0.2, 0.05), prog(t, L(1), tPush - L(1))); end(mid); const m = clamp(u / (L(1, 'down') - L(1) + 0.2)) * 4; O.text(m.toFixed(1) + ' MILES', 540, 380, 120, {color: '#9fe3ff'}); O.text('DOWN', 540, 490, 70); });
  fx(L(1), 'whoosh', 0.5); fx(L(1, 'down'), 'ding', 0.5);
  shot('pushes', tPush - 0.05, (t) => { k.parts(0); OA.update(t, 0, 2.5); put(aby, 0, 3 + bob(t, 0.05), 0); const p = 0.12 * Math.sin(t * 9); ringIn(redA, [0, 3, 0.2], 1.35, p); k.boxG.scale.setScalar(1 - 0.02 * (1 + Math.sin(t * 9)));
    st.move(orb([0, 3, 0], 13.5, 0.25, 0.08), orb([0, 3, 0], 12.5, 0.1, 0.05), prog(t, tPush, tThats1 - tPush)); end(aby); badge('10,000 LB', 540, 330, 120, L(1, 'ten') - 0.1, t, {color: '#ff8a8a'}); badge('on every square inch', 540, 440, 58, L(1, 'ten') + 0.2, t); });
  fx(tPush, 'strain', 0.7); fx(L(1, 'ten'), 'thud', 0.8);
  const tTwo = L(1, 'two'), tPick = L(1, 'pickup');
  shot('trucks', tThats1 - 0.05, (t) => { mood('trucks'); k.root.visible = false; stp.visible = true; stp.position.set(0, -2.18, 0); stp.rotation.y = 0.3; trucks.forEach((tr, i) => { const t0 = i ? tPick + 0.15 : tTwo - 0.05, d = drop(t, t0, 0.35); tr.visible = t > t0; tr.position.set(0, -2.1 + i * 1.22 + d * 7, 0); tr.rotation.y = 0.3 + (i ? 0.25 : 0); const q = squash(t, t0 + 0.33, 0.12); tr.scale.set(1 + q, 1 - q, 1 + q); });
    st.move({p: [5, 2.2, 10], q: [0, -0.6, 0], fov: 32}, {p: [4, 1.4, 9], q: [0, -0.7, 0]}, prog(t, tThats1, tFlat - tThats1), t > tTwo + 0.28 && t < tTwo + 0.5 ? 0.05 : 0, t); end(lab); badge('2 TRUCKS', 540, 330, 120, tPick + 0.5, t); badge('on 1 postage stamp', 540, 440, 60, L(1, 'postage') - 0.1, t); });
  fx(tTwo + 0.28, 'thud', 1); fx(tPick + 0.48, 'thud', 1); fx(L(1, 'stamp'), 'squeak', 0.6);
  shot('fold', tFlat - 0.3, (t) => { k.parts(0); OA.update(t, 0, 2.5); put(aby, 0, 3, 0); const c = ease(t, tFold - 0.15, 0.28), w = c > 0.99 ? 0.02 * Math.sin(t * 50) * Math.exp(-(t - tFold) * 4) : 0; k.boxG.scale.set(1 - 0.5 * c + w, 1 - 0.42 * c, 1 - 0.38 * c); k.body.rotation.z = 0.25 * c; ringIn(redA, [0, 3, 0.2], 1.35 - 0.55 * c, 0);
    burst(bAby, t, tFold - 0.05, [0, 3, 0], 3.5); st.move(orb([0, 3, 0], 12, 0.3, 0.1), orb([0, 3, 0], 10.5, 0.15, 0.06), prog(t, tFlat - 0.3, L(2) - tFlat + 0.3), t > tFold - 0.1 ? 0.14 * Math.exp(-5 * (t - tFold + 0.1)) : 0, t); end(aby); badge('CRUNCH', 540, 380, 150, tFold - 0.05, t, {color: '#ff8a8a', rot: -0.06}); O.mark(false, 540, 560, 64, clamp(spring(t, tFold + 0.15, 2.4, 8), 0, 1.2)); });
  fx(tFold - 0.12, 'crunch', 1); fx(tFold, 'buzz', 0.4); fx(tFold + 0.1, 'bubbles', 0.6);

  /* ---------- 2 the ball ---------- */
  const tBall = L(2, 'ball'), tIts = L(2, 'its'), tMake = L(2, 'make'), tThats2 = L(2, "that's");
  shot('ball', L(2) - 0.05, (t) => { mood('ball'); const q = clamp(spring(t, tBall - 0.1, 2.3, 7), 0, 1.25), on = t > tBall - 0.1; k.parts(on ? 1 : 0); put(lab, 0, 0, 0); if (on) k.body.scale.setScalar(Math.max(0.01, q)); else k.boxG.scale.setScalar(1 - 0.1 * Math.sin((t - L(2)) * 12) * prog(t, L(2), 0.5)); k.root.rotation.y = t * 0.6;
    st.move(orb([0, 0, 0], 12, 0.4, 0.2), orb([0, 0, 0], 10.5, 0.2, 0.15), prog(t, L(2), tIts - L(2))); end(lab); badge('A BALL', 540, 400, 150, tBall, t, {color: '#9BE564'}); });
  fx(L(2, 'build'), 'click', 0.6); fx(tBall - 0.1, 'pop', 0.9);
  shot('spread', tIts - 0.05, (t) => { mood('ball'); k.parts(1); put(lab, 0, 0, 0); k.root.rotation.y = 0.5; ringIn(grnL, [0, 0, 0.3], 1.25, 0.1 * Math.sin(t * 7), t * 0.5); k.body.scale.setScalar(1 - 0.012 * (1 + Math.sin(t * 7)));
    st.move(orb([0, 0, 0], 13, 0.1, 0.1), orb([0, 0, 0], 12, -0.1, 0.1), prog(t, tIts, tMake - tIts)); end(lab); badge('SQUEEZE SPREADS OUT', 540, 380, 78, L(2, 'spreads') - 0.1, t, {color: '#9BE564'}); O.mark(true, 540, 520, 62, clamp(spring(t, L(2, 'evenly'), 2.4, 8), 0, 1.2)); });
  fx(tIts, 'whoosh', 0.5); fx(L(2, 'evenly'), 'ding', 0.8);
  shot('titanium', tMake - 0.05, (t) => { mood('thick'); k.root.visible = false; cut.visible = true; cut.position.set(0, 0.2, 0); cut.rotation.y = lerp(-0.5, 0.15, ease(t, tMake, 1.4)); CU.can.visible = false; CU.crew.forEach((c, i) => { c.p.position.y = -1.2 + 0.08 * Math.abs(Math.sin(t * 5 + i)); });
    st.move({p: [0, 1.5, 14], q: [0, 0.1, 0], fov: 30}, {p: [0, 1.0, 12.5], q: [0, 0.1, 0]}, prog(t, tMake, tThats2 - tMake)); end(lab); badge('TITANIUM', 540, 330, 110, L(2, 'titanium') - 0.05, t, {color: '#dfe6f5'}); label('3 INCHES THICK', L(2, 'three') - 0.1, t, 470, cut, [-2.05, 0.3, 0], 58); });
  fx(tMake, 'whoosh', 0.5); fx(L(2, 'titanium'), 'clunk', 0.8); fx(L(2, 'three'), 'tick', 0.8);
  shot('sphere', tThats2 - 0.05, (t) => { k.parts(1); OM.update(t, 0, 0, 0.3); put(mid, 0.6, 0.2 + bob(t), 0); k.root.rotation.y = 0.2 * Math.sin(t * 0.8); bubs(bMid, t, [0.6, 1.2, 0], true, 0.5, 0.6);
    st.move(orb([0.6, 0.2, 0], 11.5, 0.5, 0.12), orb([0.6, 0.2, 0], 10.5, 0.3, 0.1), prog(t, tThats2, L(3) - tThats2)); end(mid); label('PRESSURE SPHERE', L(2, 'pressure') - 0.1, t, 400, k.sphere, [0, 0.6, 0.7]); });
  fx(L(2, 'pressure'), 'ding', 0.9);

  /* ---------- 3 a window that cracks ---------- */
  const tCrack = L(3, 'crack');
  shot('window', L(3) - 0.05, (t) => { const on = t > L(3, 'window') - 0.1; k.parts(on ? 2 : 1); OM.update(t, 0, 0, 0.3); put(mid, 0, 0.2 + bob(t), 0); if (on) k.win.scale.setScalar(clamp(spring(t, L(3, 'window') - 0.1, 2.4, 8), 0.01, 1.2)); else k.win.scale.setScalar(1); k.blink(t);
    st.move(orb([0.3, 0.1, 0], 10, 1.0, 0.1), orb([0.4, 0.1, 0], 8, 1.25, 0.05), prog(t, L(3), tCrack - L(3))); end(mid); badge('A WINDOW', 540, 400, 110, L(3, 'window'), t); });
  fx(L(3, 'window') - 0.1, 'pop', 0.8);
  shot('crack', tCrack - 0.12, (t) => { k.parts(2); k.win.scale.setScalar(1); OA.update(t, 0, 3); put(aby, 0, 3, 0); cracks.visible = true; cracks.scale.setScalar(clamp((t - tCrack + 0.1) * 6, 0.01, 1)); k.eyes.forEach((e) => (e.scale.y = 1.35)); burst(bAby, t, tCrack + 0.1, [1.1, 3, 0], 2);
    st.move(orb([0.5, 3, 0], 6.5, 1.3, 0.05), orb([0.5, 3, 0], 6, 1.2, 0.05), prog(t, tCrack, L(4) - tCrack), 0.1 * Math.exp(-5 * Math.max(0, t - tCrack)), t); end(aby); badge('CRACK!', 540, 380, 140, tCrack, t, {color: '#ff8a8a', rot: 0.05}); O.mark(false, 540, 560, 64, clamp(spring(t, tCrack + 0.3, 2.4, 8), 0, 1.2)); });
  fx(tCrack, 'crack', 1); fx(tCrack + 0.3, 'buzz', 0.4);

  /* ---------- 4 the cone ---------- */
  const tNow4 = L(4, 'now'), tThats4 = L(4, "that's"), tShut = L(4, 'shut');
  const coneShot = (t, x, push) => { mood('cone'); k.root.visible = false; seat.visible = plug.visible = plugRim.visible = true; plug.position.set(x, 0, 0); plugRim.position.set(x + 0.68, 0, 0); bluL.forEach((a, i) => { a.visible = push > 0; a.position.set(x + 2.9 - 0.3 * push + 0.12 * Math.sin(t * 8), (i - 1) * 0.55, 0.3); a.rotation.set(0, 0, PI / 2); }); };
  shot('cone', L(4) - 0.05, (t) => { coneShot(t, lerp(3.2, 0.12, ease(t, L(4, 'cone') - 0.2, 1.0)), 0);
    st.move({p: [1.5, 1.2, 13], q: [0.5, 0, 0], fov: 30}, {p: [1, 0.8, 12], q: [0.4, 0, 0]}, prog(t, L(4), tNow4 - L(4))); end(lab); badge('A CONE', 540, 330, 120, L(4, 'cone'), t, {color: '#9fe3ff'}); badge('wide side out', 540, 440, 62, L(4, 'wide') - 0.1, t); O.text('INSIDE', 190, 1130, 66); O.text('SEA', 900, 1130, 66, {color: '#9fe3ff'}); });
  fx(L(4, 'cut'), 'chisel', 0.6); fx(L(4, 'cone') + 0.75, 'clunk', 0.7);
  shot('tighter', tNow4 - 0.05, (t) => { const pu = ease(t, tNow4, tShut - tNow4); coneShot(t, 0.12 - 0.12 * pu, 0.3 + pu);
    st.move({p: [1.2, 0.6, 14], q: [1.0, 0, 0], fov: 30}, {p: [1.0, 0.4, 12.5], q: [0.9, 0, 0]}, prog(t, tNow4, tThats4 - tNow4)); end(lab); badge('DEEPER = TIGHTER', 540, 360, 90, L(4, 'tighter') - 0.1, t, {color: '#9BE564'}); O.mark(true, 540, 500, 62, clamp(spring(t, tShut, 2.4, 8), 0, 1.2)); });
  fx(tNow4, 'strain', 0.5); fx(L(4, 'jams'), 'thud', 0.8); fx(tShut, 'ding', 0.8);
  shot('viewport', tThats4 - 0.05, (t) => { k.parts(2); OM.update(t, 0, 0, 0.3); put(mid, 0, 0.2 + bob(t), 0); k.blink(t); bubs(bMid, t, [0, 1.2, 0], true, 0.5, 0.6);
    st.move(orb([0.2, 0.1, 0], 9.5, 0.95, 0.1), orb([0.2, 0.1, 0], 9, 0.75, 0.08), prog(t, tThats4, L(5) - tThats4)); end(mid); label('VIEWPORT', L(4, 'viewport') - 0.1, t, 420, k.win, [1.0, -0.12, 0]); });
  fx(L(4, 'viewport'), 'ding', 0.9);

  /* ---------- 5 darkness ---------- */
  const tOut = L(5, 'outside');
  shot('sunlight', L(5) - 0.05, (t) => { k.parts(2); const u = prog(t, L(5), tOut - L(5)); OS.update(t, 0, 0, 2.2); put(sh, 0, 0.6 + bob(t), 0); k.blink(t); OS.rays.forEach((r) => (r.material.opacity = 0.12 * (1 - u)));
    st.move(orb([0, 0.5, 0], 13, 0.45, 0.2), orb([0, 0.5, 0], 12, 0.3, 0.1), u); end(sh); dark(0.82 * smooth(u)); O.text((u * 0.5).toFixed(1) + ' MILE', 540, 380, 110, {color: '#9fe3ff'}); badge('sunlight: almost gone', 540, 490, 60, L(5, 'sunlight'), t); });
  fx(L(5), 'whoosh', 0.4); fx(L(5, 'gone'), 'bendup', 0.4);
  shot('black', tOut - 0.05, (t) => { k.parts(2); OS.update(t, 0, 0, 0.5); put(sh, 0, 0.6, 0); OS.rays.forEach((r) => (r.material.opacity = 0)); st.move(orb([0, 0.5, 0], 12, 0.3, 0.1), orb([0, 0.5, 0], 12, 0.3, 0.1), 0); end(sh); dark(0.97);
    const lx = 40 * Math.sin(t * 2.2), bl = ((t * 0.6) % 1) > 0.9 ? 0.12 : 1; for (const s of [-1, 1]) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(540 + s * 75, 880, 52, 62 * bl, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#1b1830'; ctx.beginPath(); ctx.ellipse(540 + s * 75 + lx * 0.5, 885, 22, 26 * bl, 0, 0, 7); ctx.fill(); } });
  fx(tOut, 'cricket', 0.5);

  /* ---------- 6 lights, but too heavy ---------- */
  const tLights = L(6, 'lights'), tBut6 = L(6, 'but');
  shot('lights', L(6) - 0.05, (t) => { k.parts(3); OA.update(t, 0, 3); put(aby, -0.3, 3 + bob(t, 0.06), 0); const on = t > tLights; k.lights(on ? 1 + 0.2 * Math.exp(-(t - tLights) * 6) : 0); k.blink(t); fsh.visible = true; const sc = on ? spring(t, tLights, 3, 5) : 0; fsh.position.set(3.0 + 0.25 * sc, 3.0 + 0.4 * Math.max(0, sc - 0.6), 0.2); fsh.rotation.y = PI; fsh.userData.swim(t); fsh.userData.eye.forEach((e) => e.scale.setScalar(on ? 1.35 : 1));
    st.move(orb([1.1, 3, 0], 18.5, 0.15, 0.1), orb([1.1, 3, 0], 17, 0.05, 0.06), prog(t, L(6), tBut6 - L(6))); end(aby); dark(on ? 0 : 0.8); badge('LIGHTS', 540, 380, 140, tLights, t, {color: '#FFD23F'}); });
  fx(L(6, 'bolt'), 'tick', 0.8); fx(tLights, 'click', 1); fx(tLights + 0.15, 'boing', 0.5);
  const tHeavy = L(6, 'heavy'), tFloat = L(6, 'float');
  shot('heavy', tBut6 - 0.05, (t) => { k.parts(3); k.lights(0.7); OA.update(t, 0, 2); const hop = (t0) => { const u = (t - t0) / 0.7; return u > 0 && u < 1 ? 0.7 * Math.sin(u * PI) : 0; }; const y = 1.27 + hop(tHeavy - 0.6) + hop(tFloat - 0.1); put(aby, 0, y, 0); dust(dustA, t, tHeavy + 0.1, [0, 0, 0]); dust(dustB, t, tFloat + 0.6, [0, 0, 0]); dnA.visible = t > tHeavy - 0.1; dnA.position.set(0.2, 5.6 + 0.15 * Math.sin(t * 6), 0);
    st.move(orb([0, 1.8, 0], 14, 0.5, 0.12), orb([0, 1.8, 0], 13, 0.35, 0.08), prog(t, tBut6, L(7) - tBut6), (t > tHeavy + 0.08 && t < tHeavy + 0.3) || (t > tFloat + 0.58 && t < tFloat + 0.8) ? 0.05 : 0, t); end(aby); badge('TOO HEAVY', 540, 330, 120, tHeavy - 0.1, t, {color: '#ff8a8a'}); O.mark(false, 540, 480, 60, clamp(spring(t, tFloat + 0.3, 2.4, 8), 0, 1.2)); });
  fx(tHeavy + 0.1, 'thud', 1); fx(tFloat + 0.6, 'thud', 1); fx(tFloat + 0.3, 'buzz', 0.4);

  /* ---------- 7 foam ---------- */
  const tFoam = L(7, 'foam'), tMade = L(7, 'made'), tBal = L(7, 'balloon'), tThese = L(7, 'these'), tThats7 = L(7, "that's"), tNothing = L(7, 'nothing');
  shot('foam', L(7) - 0.05, (t) => { mood('foam'); k.parts(4); put(lab, 0.9, -0.9, 0); const d = drop(t, tFoam - 0.35, 0.35); k.foam.position.y = d * 6; k.foam.visible = t > tFoam - 0.35; const q = squash(t, tFoam, 0.1); k.body.scale.set(1 + q, 1 - q, 1 + q); k.root.rotation.y = 0.35;
    st.move(orb([0, -0.3, 0], 15, 0.3, 0.18), orb([0, -0.4, 0], 13.5, 0.15, 0.14), prog(t, L(7), tMade - L(7))); end(lab); k.foam.position.y = 0; badge('FOAM', 540, 380, 150, tFoam, t, {color: '#FFD23F'}); });
  fx(tFoam, 'thump', 1); fx(tFoam + 0.05, 'squeak', 0.5);
  shot('bubbles', tMade - 0.05, (t) => { mood('foam'); k.root.visible = false; fblock.visible = true; fblock.position.set(0, -0.2, 0); fblock.rotation.y = 0.25 * Math.sin(t * 0.7); bigB.forEach((b, i) => { const q = clamp(spring(t, L(7, 'glass') - 0.2 + i * 0.12, 2.4, 7), 0, 1.2); b.visible = q > 0.02; b.position.set(-2 + i * 1.0, 1.6 + 0.5 * (i % 2) + 0.12 * Math.sin(t * 2 + i), 1.2); b.scale.setScalar(Math.max(0.01, q)); });
    st.move({p: [0, 1.2, 11], q: [0, 0.3, 0], fov: 30}, {p: [0.5, 0.9, 8.5], q: [0, 0.4, 0]}, prog(t, tMade, tBal - tMade)); end(lab); badge('TINY GLASS BUBBLES', 540, 330, 80, L(7, 'tiny') - 0.1, t, {color: '#9fe3ff'}); badge('locked in glue', 540, 430, 60, L(7, 'locked'), t); });
  fx(L(7, 'glass') - 0.2, 'pop', 0.6); fx(L(7, 'glass') + 0.1, 'pop', 0.6); fx(L(7, 'bubbles'), 'pop', 0.6); fx(L(7, 'locked'), 'plop', 0.7);
  const pressShot = (t, a, target, gap1, shrink) => { mood('bubbles'); k.root.visible = false; prs.visible = true; prs.position.set(0, -2.1, 0); const c = ease(t, a, 0.9), gap = lerp(2.3, gap1, c); prs.userData.top.position.y = 0.3 + gap + 0.15; target.visible = true; return {c, gap}; };
  shot('balloon', tBal - 0.3, (t) => { const {c, gap} = pressShot(t, L(7, 'shrink') - 0.2, bal, 0.12, true); const s = Math.max(0.05, 1 - c * 0.95); bal.position.set(0, -1.8, 0); bal.scale.set(1 + c * 0.25 * (1 - c), s, 1 + c * 0.25 * (1 - c)); bal.scale.multiplyScalar(lerp(1, 0.4, c));
    st.move({p: [2.5, 0.6, 11], q: [0, -1.0, 0], fov: 30}, {p: [2, 0.2, 9.5], q: [0, -1.2, 0]}, prog(t, tBal - 0.3, tThese - tBal + 0.3)); end(lab); badge('BALLOON', 540, 380, 110, tBal, t, {color: '#ff9fb5'}); O.mark(false, 540, 520, 62, clamp(spring(t, tNothing, 2.4, 8), 0, 1.2)); });
  fx(L(7, 'shrink') - 0.2, 'strain', 0.6); fx(tNothing - 0.1, 'squeak', 0.9); fx(tNothing + 0.1, 'buzz', 0.4);
  shot('take', tThese - 0.05, (t) => { const {c} = pressShot(t, tThese + 0.1, oneB, 1.22, false); oneB.position.set(0, -1.18, 0); const w = c > 0.98 ? 0.02 * Math.sin(t * 40) : 0; prs.userData.top.position.y += w;
    st.move({p: [2.5, 0.6, 11], q: [0, -1.0, 0], fov: 30}, {p: [2, 0.2, 9.5], q: [0, -1.1, 0]}, prog(t, tThese, tThats7 - tThese), c > 0.98 ? 0.02 : 0, t); end(lab); badge('GLASS BUBBLE', 540, 380, 100, tThese + 0.1, t, {color: '#9fe3ff'}); O.mark(true, 540, 520, 62, clamp(spring(t, L(7, 'take'), 2.4, 8), 0, 1.2)); });
  fx(tThese + 0.1, 'strain', 0.6); fx(tThese + 0.95, 'clunk', 0.8); fx(L(7, 'take'), 'ding', 0.9);
  shot('synt', tThats7 - 0.05, (t) => { k.parts(4); OS.update(t, 0, 0, 0.3); put(sh, 0.6, 0.6 + bob(t), 0); k.blink(t); k.spin(t * 6); k.root.rotation.y = 0.15 * Math.sin(t * 0.7);
    st.move(orb([-0.5, 0.8, 0], 15, 0.55, 0.14), orb([-0.5, 0.8, 0], 14, 0.4, 0.1), prog(t, tThats7, L(8) - tThats7)); end(sh); label('SYNTACTIC FOAM', L(7, 'syntactic') - 0.1, t, 420, k.foam, [-0.9, 1.3, 1.0]); });
  fx(L(7, 'syntactic'), 'ding', 0.9);

  /* ---------- 8 perfect: it won't go down ---------- */
  const tIt2 = L(8, 'it', 2);
  shot('perfect', L(8) - 0.05, (t) => { k.parts(4); surfSub(t); st.move({p: [9, 3.4, 14], q: [0, 0.6, 0], fov: 32}, {p: [8, 2.8, 13], q: [0, 0.6, 0]}, prog(t, L(8), tIt2 - L(8))); end(surf); badge('PERFECT.', 540, 400, 130, L(8), t, {color: '#9BE564'}); badge('it floats', 540, 520, 64, L(8, 'floats') - 0.1, t); });
  fx(L(8), 'ding', 0.8); fx(L(8, 'floats'), 'splash', 0.6);
  shot('wont', tIt2 - 0.05, (t) => { k.parts(4); OS.update(t, 0, 4, 0.2); const dip = (t0) => { const u = (t - t0) / 0.9; return u > 0 && u < 1 ? 1.5 * Math.sin(u * PI) * (1 - u * 0.3) : 0; }; const t1 = L(8, "won't"), t2 = L(8, 'down') + 0.15; put(sh, 0, 6.2 - dip(t1) - dip(t2), 0); k.body.rotation.z = 0.06 * Math.sin(t * 5); k.blink(t); fsh2.visible = true; fsh2.position.set(2.6, 2.2 + 0.15 * Math.sin(t * 2), 1.5); fsh2.rotation.set(0, PI, -0.5); fsh2.userData.swim(t); bubs(bSh, t, [0, 5, 0], true, 2, 1);
    st.move({p: [3, 0.5, 13], q: [0, 4.6, 0], fov: 32}, {p: [2.5, 0.8, 12], q: [0, 4.8, 0]}, prog(t, tIt2, L(9) - tIt2)); end(sh); badge("WON'T SINK", 540, 1060, 110, t1, t, {color: '#ff8a8a'}); O.mark(false, 540, 1200, 60, clamp(spring(t, L(8, 'all'), 2.4, 8), 0, 1.2)); });
  fx(L(8, "won't"), 'boing', 0.8); fx(L(8, 'down') + 0.15, 'boing', 0.8); fx(L(8, 'all'), 'buzz', 0.4);

  /* ---------- 9 steel weights: fall for two hours ---------- */
  const tW = L(9, 'weights'), tNo9 = L(9, 'no'), tFor9 = L(9, 'for');
  shot('weights', L(9) - 0.05, (t) => { mood('weights'); k.parts(5); put(lab, 0.9, -0.6, 0); k.root.rotation.y = 0.5; k.wt.forEach((w, i) => { const s = i ? 1 : -1, c = ease(t, tW - 0.35 + i * 0.25, 0.3); w.position.z = s * (1.12 + 3.5 * (1 - c)); }); const q = squash(t, tW + 0.2, 0.05); k.body.scale.set(1 + q, 1 - q, 1 + q);
    st.move(orb([0, -0.2, 0], 15, 0.5, 0.16), orb([0, -0.4, 0], 13, 0.7, 0.1), prog(t, L(9), tNo9 - L(9))); end(lab); label('STEEL WEIGHTS', tW, t, 400, k.wt[1], [0, 0.2, 0.2]); });
  fx(tW - 0.05, 'clunk', 1); fx(tW + 0.2, 'clunk', 1);
  shot('sinking', tNo9 - 0.05, (t) => { k.parts(5); OM.update(t, 0, 0, 2.6); put(mid, 0, 0.4 + bob(t, 0.06), 0); k.blink(t); bubs(bMid, t, [-1, 1.6, 0], true, 1.5, 1.6);
    st.move(orb([-0.6, 0.5, 0], 15, -2.2, 0.1), orb([-0.8, 0.5, 0], 13.5, -2.4, 0.06), prog(t, tNo9, tFor9 - tNo9)); end(mid); badge('NO PROPELLERS', 540, 350, 90, tNo9, t); badge('just sink', 540, 450, 64, L(9, 'sink') - 0.1, t, {color: '#9fe3ff'}); });
  fx(tNo9, 'whoosh', 0.5); fx(L(9, 'sink'), 'bubbles', 0.6);
  shot('hours', tFor9 - 0.05, (t) => { k.parts(5); k.lights(0.8); OA.update(t, 0, 5, 3); put(aby, 0, 6 + bob(t, 0.06), 0); k.blink(t); const u = prog(t, tFor9, L(10) - tFor9);
    st.move(orb([-0.6, 6, 0], 15, 0.5, 0.25), orb([-0.6, 6, 0], 14, 0.4, 0.3), u); end(aby); clock2d(540, 400, 120, smooth(u) * 2); badge('2 HOURS', 540, 610, 100, L(9, 'two') - 0.1, t, {color: '#FFD23F'}); });
  fx(tFor9, 'tick', 0.8); fx(tFor9 + 0.4, 'tick', 0.8); fx(tFor9 + 0.8, 'tick', 0.8); fx(L(9, 'hours'), 'ding', 0.6);

  /* ---------- 10 on the bottom: how do you get home? ---------- */
  const tLand = L(10, 'bottom') - 0.15, tAnd10 = L(10, 'and'), tSo10 = L(10, 'so');
  const crabAt = (t, x, z, ry = 0) => { crb.visible = true; crb.position.set(x, 0, z); crb.rotation.y = ry; crb.userData.claws.forEach((c, i) => (c.position.y = 0.36 + 0.06 * Math.sin(t * 6 + i * 2))); };
  shot('bottom', L(10) - 0.05, (t) => { k.parts(5); k.lights(0.9); OA.update(t, 0, 2); const d = 1 - ease(t, L(10) - 0.05, tLand - L(10) + 0.05); put(aby, 0, 1.27 + d * 3.2, 0); const q = squash(t, tLand, 0.06); k.body.scale.set(1 + q, 1 - q, 1 + q); dust(dustA, t, tLand, [0, 0, 0], 3); crabAt(t, 3.6, 2.2, -0.8); k.blink(t);
    st.move(orb([0, 1.6, 0], 15, 0.45, 0.16), orb([0, 1.4, 0], 13.5, 0.3, 0.1), prog(t, L(10), tAnd10 - L(10)), t > tLand && t < tLand + 0.25 ? 0.05 : 0, t); end(aby); badge('4 MILES DEEP', 540, 380, 100, L(10, 'four') - 0.1, t, {color: '#9fe3ff'}); });
  fx(tLand, 'thud', 1); fx(tLand + 0.05, 'gravel', 0.5);
  shot('tooheavy', tAnd10 - 0.05, (t) => { k.parts(5); k.lights(0.9); OA.update(t, 0, 4); put(aby, 0, 1.27, 0); upQ.visible = true; upQ.position.set(0, 3.6 + 0.2 * Math.sin(t * 4), 0); crabAt(t, 3.6, 2.2, -0.8); k.blink(t);
    st.move({p: [5, 0.6, 12], q: [0, 3.6, 0], fov: 34}, {p: [4.4, 0.5, 11], q: [0, 4.4, 0]}, prog(t, tAnd10, tSo10 - tAnd10)); end(aby); badge('TOO HEAVY', 540, 330, 110, L(10, 'heavy') - 0.1, t, {color: '#ff8a8a'}); badge('to swim up', 540, 440, 64, L(10, 'swim') - 0.1, t); });
  fx(L(10, 'heavy'), 'strain', 0.6);
  shot('question', tSo10 - 0.05, (t) => { k.parts(5); k.lights(0.9); OA.update(t, 0, 2); put(aby, 0, 1.27, 0); k.eyes.forEach((e) => { e.scale.y = 1.2; }); crabAt(t, 2.4, 2.6, -1.2);
    st.move(orb([0.4, 1.3, 0], 8.5, 1.0, 0.06), orb([0.5, 1.3, 0], 7.5, 0.85, 0.04), prog(t, tSo10, L(11) - tSo10)); end(aby); badge('?', 540, 420, 300, L(10, 'how') - 0.1, t, {rot: 0.08}); });
  fx(L(10, 'how'), 'bendup', 0.7);

  /* ---------- 11 drop the weights ---------- */
  const tDrop = L(11, 'drop') + 0.1, tThe2 = L(11, 'the', 2), tAnd11 = L(11, 'and'), tThats11 = L(11, "that's");
  const dropW = (t, t0) => k.wt.forEach((w, i) => { const s = i ? 1 : -1, u = Math.max(0, t - t0 - i * 0.12), y = Math.max(-k.root.position.y + 0.03, -0.72 - 4.2 * u * u); w.position.y = y; w.position.z = s * (1.12 + Math.min(u, 0.5) * 0.9); w.rotation.x = s * Math.min(u * 0.6, 0.25); });
  const rise = (t, t0) => 1.27 + 1.6 * Math.max(0, t - t0 - 0.2) ** 1.6;
  shot('drop', L(11) - 0.05, (t) => { k.parts(5); k.lights(0.9); OA.update(t, 0, 2); put(aby, 0, rise(t, tDrop), 0); dropW(t, tDrop); dust(dustA, t, tDrop + 0.5, [0, 0, 1.6], 1.6); dust(dustB, t, tDrop + 0.62, [0, 0, -1.6], 1.6); crabAt(t, 3.6, 2.2, -0.8); k.blink(t);
    st.move(orb([0, 1.5, 0], 14, 0.6, 0.12), orb([0, 2.2, 0], 13.5, 0.45, 0.08), prog(t, L(11), tThe2 - L(11)), t > tDrop + 0.5 && t < tDrop + 0.8 ? 0.05 : 0, t); end(aby); badge('DROP!', 540, 380, 160, tDrop - 0.1, t, {color: '#FFD23F', rot: -0.05}); });
  fx(tDrop - 0.05, 'click', 1); fx(tDrop + 0.5, 'thud', 1); fx(tDrop + 0.62, 'thud', 0.9);
  shot('stays', tThe2 - 0.05, (t) => { k.parts(5); k.lights(0.9); OA.update(t, 0, 1); put(aby, 0, rise(t, tDrop), 0); dropW(t, tDrop); const cw = ease(t, tThe2, 1.6); crabAt(t, lerp(3.6, 0.9, cw), lerp(2.2, 2.0, cw), -1.4); crb.position.y = cw > 0.98 ? 0.55 : 0;
    st.move({p: [3.5, 1.6, 8.5], q: [0, 0.4, 1.4], fov: 32}, {p: [3, 1.3, 7.5], q: [0, 0.4, 1.4]}, prog(t, tThe2, tAnd11 - tThe2)); end(aby); badge('STAYS DOWN HERE', 540, 400, 86, L(11, 'stays') - 0.1, t); });
  fx(L(11, 'stays'), 'tick', 0.7); fx(tThe2 + 1.55, 'plop', 0.7);
  shot('rise', tAnd11 - 0.05, (t) => { k.parts(5); k.wt.forEach((w) => (w.visible = false)); k.lights(0.6); const u = prog(t, tAnd11, tThats11 - tAnd11); OM.update(t, 0, 0, -3); put(mid, 0, 0.2 + bob(t, 0.06), 0); k.body.rotation.z = 0.06; k.blink(t); bubs(bMid, t, [-1, -4, 0], true, 3, 0.8); upM.forEach((a, i) => { a.visible = true; a.position.set(-2.6 + i * 1.9, 2.6 + 0.3 * Math.sin(t * 6 + i), 1.2); });
    st.move(orb([-0.6, 0.8, 0], 15.5, 0.5, -0.05), orb([-0.6, 0.8, 0], 14.5, 0.35, -0.1), u); end(mid); badge('FOAM LIFTS YOU', 540, 330, 90, L(11, 'foam') - 0.1, t, {color: '#9BE564'}); });
  fx(tAnd11, 'whoosh', 0.6); fx(L(11, 'carries'), 'bubbles', 0.7);
  shot('real', tThats11 - 0.05, (t) => { k.parts(5); k.wt.forEach((w) => (w.visible = false)); S2.update(t, 0.22); const pop = spring(t, tThats11, 1.6, 4); put(dusk, 1.2, -2.2 + 1.75 * pop + S2.h(1.2, 0, t, 0.22), 0); k.body.rotation.z = 0.05 * Math.sin(t * 1.9);
    st.move({p: [9, 3.2, 14], q: [0, 0.8, 0], fov: 32}, {p: [8, 2.6, 13], q: [0, 0.8, 0]}, prog(t, tThats11, L(12) - tThats11)); end(dusk); badge('REAL DIVE', 540, 380, 130, L(11, 'real') - 0.1, t, {rot: -0.04}); badge('research subs really do this', 540, 500, 52, L(11, 'dive'), t); });
  fx(tThats11 + 0.2, 'splash', 1); fx(L(11, 'real'), 'ding', 0.9);

  /* ---------- 12 breathing: the scrubber ---------- */
  const tSize = L(12, 'size'), tSo12 = L(12, 'so'), tThats12 = L(12, "that's");
  const crewShot = (t, fog, canOn = false) => { k.root.visible = false; cut.visible = true; cut.position.set(0, 0.2, 0); CU.can.visible = canOn; CU.blades.rotation.y = t * 20; co2.forEach((m, i) => { m.visible = i < fog * co2.length; const a = rnd(i) * 6.28, r = 1.2 * Math.sqrt(rnd(i + 3)); m.position.set(Math.cos(a) * r, 0.5 + Math.sin(a) * r * 0.8 + 0.1 * Math.sin(t * 2 + i), 0.3 + rnd(i + 9) * 0.6); m.scale.setScalar(0.8 + rnd(i + 5)); }); };
  shot('three', L(12) - 0.05, (t) => { mood('crew'); crewShot(t, prog(t, L(12, 'breathing'), tSize - L(12, 'breathing')) * 0.5); CU.crew.forEach((c, i) => { c.p.position.y = -1.2 + 0.25 * Math.max(0, Math.sin((t - L(12, 'three') - i * 0.22) * 9)) * (t > L(12, 'three') + i * 0.22 && t < L(12, 'three') + i * 0.22 + 0.35 ? 1 : 0); });
    st.move({p: [0, 1.4, 14], q: [0, 0.1, 0], fov: 30}, {p: [0, 1.0, 12.5], q: [0, 0.1, 0]}, prog(t, L(12), tSize - L(12))); end(lab); badge('3 PEOPLE', 540, 330, 110, L(12, 'three'), t); });
  fx(L(12, 'three'), 'pop', 0.6); fx(L(12, 'three') + 0.22, 'pop', 0.6); fx(L(12, 'three') + 0.44, 'pop', 0.6);
  shot('closet', tSize - 0.3, (t) => { mood('crew'); crewShot(t, 0.5 + 0.5 * prog(t, tSize, tSo12 - tSize)); CU.crew.forEach((c, i) => (c.p.rotation.z = 0.1 * Math.sin(t * 3 + i)));
    st.move({p: [1.5, 1.0, 11.5], q: [0, 0.1, 0], fov: 30}, {p: [1, 0.8, 10.5], q: [0, 0.1, 0]}, prog(t, tSize, tSo12 - tSize)); end(lab); badge('SIZE OF A CLOSET', 540, 330, 86, tSize, t, {color: '#ff9fb5'}); });
  fx(tSize, 'cough', 0.6); fx(L(12, 'closet'), 'squeak', 0.6);
  shot('fan', tSo12 - 0.05, (t) => { mood('crew'); crewShot(t, 0, true); co2.forEach((m, i) => { const u = (t * 0.7 + i / 8) % 1; m.visible = i < 8; m.position.set(1.25 - (1 - u) * 1.6, 0.45 - 0.75 - (1 - u) * 0.9, -0.9 + 0.9 * (1 - u) + 0.6); m.scale.setScalar(0.3 + (1 - u) * 0.6); }); clean.forEach((m, i) => { const u = (t * 0.7 + i / 8) % 1; m.visible = true; m.position.set(1.25 + 0.2 * Math.sin(i + t), 0.45 + 0.45 + u * 1.3, -0.9 + u * 0.6 + 0.3); m.scale.setScalar(0.5 + u * 0.8); });
    st.move({p: [2.4, 1.0, 8.5], q: [0.9, 0.3, -0.5], fov: 30}, {p: [2.2, 0.9, 7.5], q: [1.0, 0.35, -0.5]}, prog(t, tSo12, tThats12 - tSo12)); end(lab); badge('SODA LIME', 540, 330, 110, L(12, 'soda') - 0.1, t, {color: '#7dffd9'}); badge('traps the CO₂', 540, 440, 64, L(12, 'traps') - 0.1, t); });
  fx(tSo12 + 0.2, 'hum', 0.6); fx(L(12, 'soda'), 'hiss', 0.5); fx(L(12, 'traps'), 'pop', 0.6);
  shot('scrubber', tThats12 - 0.05, (t) => { mood('crew'); crewShot(t, 0, true); clean.forEach((m, i) => { const u = (t * 0.5 + i / 8) % 1; m.visible = true; m.position.set(1.25 - u * 1.5, 0.9 + u * 0.6, -0.6 + u * 0.8); m.scale.setScalar(0.5 + u); }); CU.crew.forEach((c, i) => (c.p.position.y = -1.2 + 0.12 * Math.abs(Math.sin(t * 6 + i))));
    st.move({p: [0, 1.2, 13.5], q: [0, 0.2, 0], fov: 30}, {p: [0, 1.0, 12.5], q: [0, 0.2, 0]}, prog(t, tThats12, L(13) - tThats12)); end(lab); label('SCRUBBER', L(12, 'scrubber') - 0.1, t, 400, CU.can, [0, 0.2, 0.3]); });
  fx(L(12, 'scrubber'), 'ding', 0.9);

  /* ---------- 13 talking with sound ---------- */
  const tSo13 = L(13, 'so'), tFrom = L(13, 'from'), tYour = L(13, 'your'), tShip = L(13, 'ship');
  shot('radio', L(13) - 0.05, (t) => { k.root.visible = false; OS.update(t, 0, 3, 0.2); rad.forEach((r, i) => { const u = (t * 0.8 + i / rad.length) % 1; r.visible = true; r.position.set(-1.3, 6.7 - u * 3.4, 0); r.rotation.x = PI / 2; r.scale.setScalar(0.3 + u * 2.4); r.material.opacity = 0.95 * (1 - u) ** 2; }); fsh2.visible = true; fsh2.position.set(2.6, 2.4 + 0.2 * Math.sin(t * 2), 1); fsh2.rotation.set(0, PI, -0.4); fsh2.userData.swim(t);
    st.move({p: [2, 1.2, 14], q: [-0.6, 4.8, 0], fov: 32}, {p: [1.5, 1.4, 13], q: [-0.6, 5, 0]}, prog(t, L(13), tSo13 - L(13))); end(sh); badge('RADIO', 540, 1000, 120, L(13, 'radio'), t, {color: '#FFD23F'}); O.mark(false, 540, 1150, 60, clamp(spring(t, L(13, 'barely'), 2.4, 8), 0, 1.2)); });
  fx(L(13, 'radio'), 'beep', 0.7); fx(L(13, 'barely'), 'buzz', 0.4); fx(L(13, 'radio') + 0.3, 'lowbat', 0.5);
  const pings = (list, t, c, sp = 0.8, R = 3.5) => list.forEach((r, i) => { const u = (t * sp + i / list.length) % 1; r.visible = true; r.position.set(c[0], c[1] + u * R, c[2]); r.rotation.x = PI / 2; r.scale.setScalar(0.3 + u * R * 0.7); r.material.opacity = 0.9 * (1 - u); });
  shot('sound', tSo13 - 0.05, (t) => { k.parts(6); k.lights(0.8); OA.update(t, 0, 3); put(aby, 0, 1.6 + bob(t, 0.05), 0); k.phone.scale.setScalar(clamp(spring(t, tSo13, 2.4, 7), 0.01, 1.3)); if (t > L(13, 'sound') - 0.2) pings(snd, t, [-0.35, 4.3, 0]); k.blink(t);
    st.move(orb([-0.5, 2.8, 0], 15, 0.5, 0.1), orb([-0.5, 3.2, 0], 14, 0.4, 0.05), prog(t, tSo13, tFrom - tSo13)); end(aby); label('UNDERWATER PHONE', L(13, 'sound') - 0.1, t, 330, k.phone, [0, 0.32, 0], 56); });
  fx(tSo13, 'pop', 0.7); fx(L(13, 'sound') - 0.1, 'sonar', 0.9);
  shot('seven', tFrom - 0.05, (t) => { k.parts(6); k.lights(0.5); OM.update(t, 0, 9, 0.2); put(mid, 0, 0, 0); k.root.scale.setScalar(0.55); ship3.visible = midSurf.visible = true; ship3.position.set(0, 18.2, 0); ship3.scale.setScalar(0.8); midSurf.position.y = 18; const u = prog(t, tYour, tShip - tYour + 0.3); hello.forEach((r, i) => { const v = clamp(u - i * 0.04); r.visible = t > tYour && v < 1; r.position.set(-0.2, 1.4 + v * 16.2, 0); r.rotation.x = PI / 2; r.scale.setScalar(1.1 - i * 0.25); });
    st.move({p: [0, 9, 40], q: [0, 9, 0], fov: 30}, {p: [0, 9.3, 38], q: [0, 9.3, 0]}, prog(t, tFrom, L(14) - tFrom)); end(mid); badge('DEEPEST SPOT', 300, 1250, 56, L(13, 'deepest') - 0.1, t, {color: '#9fe3ff'}); badge('almost 7 miles', 300, 1320, 48, L(13, 'deepest') + 0.2, t); if (t > tYour) { O.text('"HELLO"', 800, lerp(1180, 420, clamp(u)), 60, {color: '#7dffd9', alpha: u < 1 ? 1 : 0}); O.text((clamp(u) * 7).toFixed(1) + ' s', 800, 300, 110, {color: '#FFD23F'}); } });
  fx(tYour, 'sonar', 0.9); fx(tShip + 0.3, 'ding', 1);
  for (let i = 1; i < 7; i++) fx(tYour + (i / 7) * (tShip - tYour + 0.3), 'tick', 0.5);

  /* ---------- 14 no heater: the wool hat ---------- */
  const tOut14 = L(14, 'outside'), tSo14 = L(14, 'so'), tWool = L(14, 'wool'), tHat = L(14, 'hat');
  shot('heater', L(14) - 0.05, (t) => { mood('cold'); crewShot(t, 0, true); CU.crew.forEach((c, i) => { c.p.rotation.z = 0.06 * Math.sin(t * 38 + i * 2); });
    st.move({p: [0.6, 1.2, 12.5], q: [0, 0.1, 0], fov: 30}, {p: [0, 1.0, 11.5], q: [0, 0.1, 0]}, prog(t, L(14), tOut14 - L(14))); end(lab); badge('NO HEATER', 540, 330, 120, L(14, 'no') - 0.05, t, {color: '#9fe3ff'}); O.text('brrr', 250 + 8 * Math.sin(t * 40), 560, 60, {rot: -0.2, alpha: 0.9}); });
  fx(L(14, 'no'), 'shiver', 0.8); fx(L(14, 'heater'), 'buzz', 0.3);
  shot('freezing', tOut14 - 0.05, (t) => { k.parts(6); k.lights(0.8); OA.update(t, 0, 2); put(aby, -0.6, 1.27, 0); frost.visible = true; frost.scale.setScalar(clamp(prog(t, tOut14, 1.2), 0.01, 1)); therm.visible = true; therm.position.set(2.7, 0.2, 1.6); therm.scale.setScalar(1.25); therm.userData.set(lerp(0.7, 0.06, ease(t, tOut14, 1.5))); crabAt(t, 4.2, 2.6, -1); crb.rotation.z = 0.08 * Math.sin(t * 40);
    st.move(orb([0.6, 1.6, 0.5], 13, 0.6, 0.1), orb([0.9, 1.6, 0.5], 12, 0.5, 0.06), prog(t, tOut14, tSo14 - tOut14)); end(aby); badge('35°F', 540, 330, 130, L(14, 'almost') - 0.1, t, {color: '#9fe3ff'}); badge('almost freezing', 540, 450, 62, L(14, 'freezing') - 0.1, t); });
  fx(tOut14, 'shiver', 0.5); fx(L(14, 'freezing'), 'crack', 0.5);
  shot('hat', tSo14 - 0.05, (t) => { mood('recap'); crewShot(t, 0, true); CU.crew.forEach((c, i) => { const t0 = tWool - 0.15 + i * 0.16, q = clamp(spring(t, t0, 2.6, 7), 0, 1.3); c.hat.visible = t > t0; c.hat.scale.setScalar(Math.max(0.01, q)); c.p.rotation.z = t > t0 ? 0 : 0.06 * Math.sin(t * 38 + i * 2); c.p.position.y = -1.2 + (t > t0 + 0.3 ? 0.1 * Math.abs(Math.sin(t * 6 + i)) : 0); });
    st.move({p: [0, 1.4, 12.5], q: [0, 0.3, 0], fov: 30}, {p: [0, 1.2, 10.5], q: [0, 0.4, 0]}, prog(t, tSo14, tHat - tSo14)); end(lab); badge('LAST PIECE OF GEAR...', 540, 330, 70, L(14, 'last') - 0.1, t); });
  fx(tWool - 0.15, 'pop', 0.8); fx(tWool + 0.01, 'pop', 0.8); fx(tWool + 0.17, 'pop', 0.8);
  shot('bighat', tHat - 0.1, (t) => { k.parts(7); k.lights(0.9); OA.update(t, 0, 2); put(aby, 0, 1.6 + bob(t, 0.05), 0); k.hat.scale.setScalar(clamp(spring(t, tHat - 0.05, 2.2, 5), 0.01, 1.5) * 1.5); k.blink(t); crabAt(t, 3.4, 2.4, -0.9);
    st.move(orb([-0.5, 2.2, 0], 15, 0.55, 0.1), orb([-0.5, 2.3, 0], 13.5, 0.4, 0.06), prog(t, tHat, L(15) - tHat)); end(aby); badge('A WOOL HAT', 540, 380, 130, tHat, t, {color: '#FFD23F', rot: -0.04}); });
  fx(tHat - 0.05, 'boing', 0.9); fx(tHat + 0.15, 'ding', 0.9);

  /* ---------- 15 recap + loop ---------- */
  const tFl = L(15, 'float'), tDr = L(15, 'drop'), tAnd15 = L(15, 'and'), tBefore = L(15, 'before');
  shot('r-ball', L(15) - 0.05, (t) => { mood('ball'); k.parts(7); put(lab, 0.9, -0.5, 0); k.root.rotation.y = 0.6 + (t - L(15)) * 0.5; k.blink(t);
    st.move(orb([0, 0, 0], 15, 0.3, 0.16), orb([0, 0, 0], 14, 0.3, 0.14), prog(t, L(15), tFl - L(15))); end(lab); badge('BALL', 540, 330, 130, L(15, 'ball') - 0.1, t, {color: '#9BE564'}); badge('NOT A BOX', 540, 450, 76, L(15, 'not') - 0.1, t); });
  fx(L(15), 'whoosh', 0.6); fx(L(15, 'ball'), 'ding', 0.7);
  shot('r-foam', tFl - 0.05, (t) => { k.parts(7); surfSub(t); st.move({p: [8, 3, 13], q: [0, 1.0, 0], fov: 32}, {p: [7.4, 2.6, 12], q: [0, 1.0, 0]}, prog(t, tFl, tDr - tFl)); end(surf); badge('FLOAT ON GLASS', 540, 380, 96, tFl, t, {color: '#9fe3ff'}); });
  fx(tFl, 'whoosh', 0.6); fx(tFl + 0.2, 'splash', 0.5);
  shot('r-drop', tDr - 0.05, (t) => { k.parts(7); k.lights(0.9); OA.update(t, 0, 2); put(aby, 0, rise(t, tDr + 0.05), 0); dropW(t, tDr + 0.05); dust(dustA, t, tDr + 0.55, [0, 0, 1.6], 1.6); dust(dustB, t, tDr + 0.67, [0, 0, -1.6], 1.6); crabAt(t, 3.6, 2.2, -0.8);
    st.move(orb([0, 1.8, 0], 14.5, 0.3, 0.12), orb([0, 2.6, 0], 14, 0.2, 0.08), prog(t, tDr, tAnd15 - tDr)); end(aby); badge('DROP THE WEIGHTS', 540, 380, 90, tDr, t, {color: '#FFD23F'}); });
  fx(tDr, 'click', 0.9); fx(tDr + 0.55, 'thud', 1);
  shot('r-hat', tAnd15 - 0.05, (t) => { mood('recap'); crewShot(t, 0, true); CU.crew.forEach((c, i) => { c.hat.visible = true; c.hat.scale.setScalar(1); c.p.position.y = -1.2 + 0.14 * Math.abs(Math.sin(t * 6 + i)); });
    st.move({p: [0, 1.3, 11.5], q: [0, 0.3, 0], fov: 30}, {p: [0, 1.2, 10.5], q: [0, 0.4, 0]}, prog(t, tAnd15, tBefore - tAnd15)); end(lab); badge('PACK A HAT', 540, 330, 120, L(15, 'pack') - 0.1, t, {color: '#FFD23F'}); });
  fx(tAnd15, 'whoosh', 0.6); fx(L(15, 'hat'), 'ding', 0.8);
  shot('loop', tBefore - 0.05, (t) => { hookShot(t, t - tBefore - 0.3); });
  fx(tBefore, 'rewind', 0.7); fx(duration - 0.4, 'creak', 0.5);

  return film.done();
};
