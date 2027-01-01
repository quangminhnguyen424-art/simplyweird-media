// "If you build a toilet, don't forget the roof": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, spring, drop, squash, mesh, group, box, ball, cyl, ringGeo} from '../../lib/core.js';
import {cloud} from '../../lib/props.js';
import {makeFilm} from '../../lib/film.js';
import {makeCamper} from '../../lib/camper.js';
import {makeSlice, makeHero, flushState, WEIR, FULL, EMPTY, OVF, WATER, AIR, PVC} from './toilet.js';
import {studio, bathroom, bucket, tap, sausage, flange3, clipboard, drill, makeHouse} from './sets.js';

export const build = (st, words) => {
  const PI = Math.PI, GREEN = '#7dff9a', YEL = '#ffd23f', REDC = '#ff6b6b', INKS = '#1b1830';
  /* ---------- sets ---------- */
  const bath = st.scene('#bfe3ea', '#bfe3ea', {area: 10}); bathroom(bath);
  const S = (a, b, o) => studio(st, a, b, o);
  const sTeal = S('#2a9d9a', '#1f7f86'), sNavy = S('#3b4a8c', '#2a356b'), sGold = S('#ffd76a', '#f2b93a'), sOrange = S('#f6a24a', '#e2832f'), sSky = S('#7ad0e6', '#4aa7c9'), sPink = S('#f08db4', '#d96a98');
  const sPurple = S('#6a5acd', '#4b3fa6'), sVio = S('#8a6fe0', '#6a52c4'), sGreen = S('#57c08a', '#3a9d6c'), sGrey = S('#aab4c8', '#8792aa'), sBlue = S('#6aa8f0', '#4886d6'), sMint = S('#8fe0c0', '#5cc09c');
  const sCream = S('#f6ecd2', '#e3cfa2'), sRed = S('#ef7b6c', '#d65a4f'), sLime = S('#b6e06a', '#8fc24a'), sAmber = S('#ffb85a', '#f09a3a'), sMag = S('#e86aa0', '#c94f86'), sTeal2 = S('#38b0c9', '#2590aa');
  const sWine = S('#b05a7a', '#8c4160'), sDusk = S('#44506e', '#2f3850'), sAqua = S('#4ab8a8', '#2f9888'), sPeach = S('#ff9f6b', '#f07f4a'), sIce = S('#bfe9ff', '#8fcdf0'), sPlum = S('#7a5fb0', '#5a4390');
  const sR1 = S('#ffd76a', '#f2b93a'), sR2 = S('#6aa8f0', '#4886d6'), sJob = S('#f6ecd2', '#e3cfa2'), sP1 = S('#57c08a', '#3a9d6c'), sP2 = S('#f6a24a', '#e2832f'), sFlap = S('#3b4a8c', '#2a356b'), sFloat = S('#f08db4', '#d96a98'), sHose = S('#44506e', '#2f3850');
  const mkSky = (a, b) => { const s = st.scene(a, b, {area: 14}); mesh(new THREE.PlaneGeometry(300, 300), 0x74c86a, {parent: s, p: [0, -1.5, 0], r: [-PI / 2, 0, 0], line: 0}); for (let i = 0; i < 5; i++) cloud(s, [-9 + i * 5, 9 + (i % 2) * 2.5, -8], 1.3); return s; };
  const sky1 = mkSky('#7ec8f5', '#d8f2ff'), sky2 = mkSky('#ffb88a', '#ffe9c9'), sky3 = mkSky('#6a8fe0', '#bcd6ff'), sky4 = mkSky('#58c7c0', '#d6fff4'), sky5 = mkSky('#9a8cf0', '#e6dcff');

  const T = makeSlice(sTeal), Hr = makeHero(bath), H = makeHouse(sky1);
  const C = makeCamper(bath, {hat: 0xe2574c, coat: 0x3f8fe0}), D = makeCamper(bath, {hat: 0xf4f1ea, coat: 0x35b06a});
  const ex = [], keep = (o) => { ex.push(o); return o; };
  const at = (o, scene, x, y, z, s = 1) => { if (o.parent !== scene) scene.add(o); o.visible = true; o.position.set(x, y, z); o.scale.setScalar(s); return o; };
  const who = (c, scene, x, z = 0, ry = 0) => { if (c.root.parent !== scene) scene.add(c.root); c.root.visible = true; c.root.position.set(x, 0, z); c.root.rotation.set(0, ry, 0); };
  /** the cut toilet: parts n, on a scene */
  const sl = (scene, n, o = {}) => { const {x = 0, y = 1.75, k = 1, ry = 0} = o; if (T.root.parent !== scene) scene.add(T.root); T.root.visible = true; T.parts(n); T.root.position.set(x, y, 0); T.root.rotation.set(0, ry, 0); T.root.scale.setScalar(k); st.sunAt(scene, x, 0, 0); };
  /** camera on a point of the cut toilet (its own coordinates), from distance d */
  const camS = (lx, ly, d, k, sx = 0.9) => { const s = T.root.scale.x, x = T.root.position.x + lx * s, y = T.root.position.y + ly * s; st.move({p: [x + sx, y + 0.5, d], q: [x, y, 0], fov: 30}, {p: [x + sx * 0.25, y + 0.22, d - 0.7], q: [x, y, 0]}, k); };
  const hero = (scene, n, o = {}) => { const {x = 0, y = 0, z = 0, ry = 0.35, k = 1} = o; if (Hr.root.parent !== scene) scene.add(Hr.root); Hr.root.visible = true; Hr.parts(n); Hr.root.position.set(x, y, z); Hr.root.rotation.set(0, ry, 0); Hr.root.scale.setScalar(k); st.sunAt(scene, x, 0, z); };
  const camH = (k, y = 2.0, d = 13.5, x = 0) => st.move({p: [x + 1.6, y + 1.8, d], q: [x, y, 0], fov: 32}, {p: [x + 0.8, y + 1.3, d - 1], q: [x, y, 0]}, k);
  const house = (scene, o = {}) => { const {x = -0.3, y = 1.6, k = 0.72} = o; if (H.root.parent !== scene) scene.add(H.root); H.root.visible = true; H.root.position.set(x, y, 0); H.root.scale.setScalar(k); st.sunAt(scene, x, 3, 0); };
  const camHo = (lx, ly, d, k, sx = 0.8) => { const s = H.root.scale.x, x = H.root.position.x + lx * s, y = H.root.position.y + ly * s; st.move({p: [x + sx, y + 0.4, d], q: [x, y, 0], fov: 30}, {p: [x + sx * 0.3, y + 0.2, d - 0.8], q: [x, y, 0]}, k); };

  /* ---------- extras ---------- */
  const bk = keep(bucket(sTeal)), tp = keep(tap(sGrey)), fg = keep(flange3(bath)), cb = keep(clipboard(bath)), dr = keep(drill(bath));
  const stub = keep(group(bath)); mesh(cyl(0.46, 0.46, 0.5, 24), PVC, {parent: stub, p: [0, 0.25, 0]}); mesh(cyl(0.36, 0.36, 0.06, 24), AIR, {parent: stub, p: [0, 0.5, 0], line: 0});
  const stream = keep(mesh(cyl(1, 1, 1, 12), WATER, {parent: sTeal, line: 0, glow: 0.6, shadow: false}));
  const wad = keep(group(sTeal)); for (const [x, y, r] of [[0, 0, 0.2], [0.17, 0.06, 0.15], [-0.15, 0.08, 0.14], [0.03, 0.17, 0.13]]) mesh(ball(r, 14, 10), 0xffffff, {parent: wad, p: [x, y, 0], line: 4});
  const puffs = [...Array(9)].map(() => keep(mesh(ball(0.2, 14, 10), 0x9be04a, {parent: sTeal, line: 4, glow: 0.35, shadow: false})));
  const drops = [...Array(8)].map(() => keep(mesh(ball(0.1, 10, 8), WATER, {parent: sTeal, line: 3, glow: 0.5, shadow: false})));
  const saus = [...Array(5)].map(() => keep(sausage(bath)));
  const pool = keep(mesh(new THREE.PlaneGeometry(60, 40), WATER, {parent: bath, r: [-PI / 2, 0, 0], opacity: 0.78, glow: 0.3}));
  const UPV = new THREE.Vector3(0, 1, 0);
  /** stretch the water stream between two world points */
  const pourTo = (scene, a, b, r = 0.1) => { if (stream.parent !== scene) scene.add(stream); stream.visible = true; const d = b.clone().sub(a), l = d.length(); stream.position.copy(a).addScaledVector(d, 0.5); stream.quaternion.setFromUnitVectors(UPV, d.normalize()); stream.scale.set(r, l, r); };
  const puff = (i, scene, v, s = 1) => { const p = puffs[i]; if (p.parent !== scene) scene.add(p); p.visible = s > 0.02; p.position.copy(v); p.scale.setScalar(s); };
  const dropAt = (i, scene, v, s = 1) => { const p = drops[i]; if (p.parent !== scene) scene.add(p); p.visible = s > 0.02; p.position.copy(v); p.scale.setScalar(s); };
  const along = (pts, u) => { const k = clamp(u) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(k)), f = k - i; return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]; };

  const film = makeFilm(st, words, {z0: 1, zoom: {}, reset: () => {
    ex.forEach((x) => (x.visible = false)); T.root.visible = false; Hr.root.visible = false; H.root.visible = false; H.reset();
    for (const c of [C, D]) { c.root.visible = false; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(1); c.body.rotation.set(0, 0, 0); c.body.position.set(0, 0, 0); c.stand(); c.arms(0.15, 0.15); c.head.mood(0.4); c.head.gaze(0, 0); c.head.blink(0); c.head.g.rotation.set(0, 0, 0); c.head.chill(0); }
    bk.rotation.set(0, 0, 0); fg.userData.ring.scale.set(1, 1, 1); fg.userData.ring.visible = true; wad.rotation.set(0, 0, 0);
  }});
  const {O, L, duration, shot, fx, hum, label, badge} = film, ctx = O.c;
  const end = (sc) => { T.sync(); st.draw(sc); st.vignette(); };
  /** 2D arrow between two screen points */
  const arr = (a, b, col, w = 16) => { if (!a || !b) return; const g = Math.atan2(b[1] - a[1], b[0] - a[0]), cx = Math.cos(g), sy = Math.sin(g); ctx.save(); ctx.lineCap = ctx.lineJoin = 'round';
    for (const [e, c] of [[7, INKS], [0, col]]) { ctx.strokeStyle = ctx.fillStyle = c; ctx.lineWidth = w + e * 2; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0] - cx * w * 2, b[1] - sy * w * 2); ctx.stroke();
      const h = w * 2.6 + e; ctx.lineWidth = e * 2 || 1; ctx.beginPath(); ctx.moveTo(b[0] + cx * e, b[1] + sy * e); ctx.lineTo(b[0] - cx * h * 1.3 - sy * h * 0.75, b[1] - sy * h * 1.3 + cx * h * 0.75); ctx.lineTo(b[0] - cx * h * 1.3 + sy * h * 0.75, b[1] - sy * h * 1.3 - cx * h * 0.75); ctx.closePath(); ctx.fill(); if (e) ctx.stroke(); }
    ctx.restore(); };
  /** an arrow from a to b that bobs along its own direction */
  const flow = (a, b, col, t, n = 1, w = 14) => { if (!a || !b) return; const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, o = 16 * Math.sin(t * 7); arr([a[0] + (dx / l) * o, a[1] + (dy / l) * o], [b[0] + (dx / l) * o, b[1] + (dy / l) * o], col, w); };
  const pxS = (x, y) => st.px(T.at(x, y));
  /** piecewise-linear clock: [[t, u], ...] */
  const clock = (pts) => (t) => { if (t <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) return lerp(pts[i - 1][1], pts[i][1], (t - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0])); return pts[pts.length - 1][1]; };
  const doFlush = (u, tank = true) => { const s = flushState(u, tank); T.set({bowl: s.bowl, up: s.up, da: s.da, db: s.db, run: s.run, ...(tank ? {tank: s.tank, flap: s.flap, pass: s.pass} : {})}); return s; };
  const setWad = (scene, s) => { const v = s.go > 0.01 ? T.along(s.go) : T.at(-0.55, Math.max(0.8, Math.min(s.bowl - 0.1, 1.9))); at(wad, scene, v.x, v.y, v.z, 1); wad.rotation.z = s.go * 9; wad.visible = s.go < 0.97; };
  /** gas rising along a list of slice points; stop = fraction where it is held back */
  const gas = (scene, pts, t, n = 6, stop = 1, size = 1) => { for (let i = 0; i < n; i++) { const u = (t * 0.33 + i / n) % 1, q = along(pts, Math.min(u, stop) ), hold = u > stop ? 0.06 * Math.sin(t * 9 + i * 2) : 0; puff(i, scene, T.at(q[0] + 0.08 * Math.sin(t * 5 + i * 1.7) + hold, q[1], 1.05), size * (0.55 + 0.45 * Math.sin(u * PI)) * (u > stop ? 0.9 : 1)); } };
  const UP0 = [[-0.25, -1.6], [-0.25, 0.5], [-0.45, 1.4], [-0.9, 2.6], [-0.6, 3.8], [-1.0, 5.2]];
  const UP1 = [[1.6, -1.6], [1.6, 0.2], [1.6, 0.9], [1.52, 1.35], [1.38, 1.6]];
  const bt = (t) => Math.pow(Math.max(0, Math.sin(t * 7.5)), 3);

  /* ================= 0 hook ================= */
  const tPour = L(0, 'pour'), tHave = L(0, 'have');
  shot('hook', 0, (t) => {
    const d = drop(t, 0.35, 0.4); hero(bath, 0, {y: d * 6}); Hr.bowl.scale.y = 1 - squash(t, 0.75, 0.12); at(stub, bath, 0, 0, 0); camH(smooth(prog(t, 0, tPour)), 1.5, 12.5); end(bath);
    O.text('IF YOU BUILD A', 540, 240, 76); O.text('TOILET', 540, 362, 132, {color: YEL, scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2)}); badge("don't forget the roof", 540, 486, 64, 0.8, t, {color: GREEN});
  });
  fx(0.15, 'pop', 0.5); fx(0.75, 'thud', 0.8);
  const bucketPour = (scene, t, a, big = 1) => {
    const k = ease(t, a + 0.1, 0.5), v = T.at(-2.15 + 0.5 * k, 3.5 + 0.3 * k, 1.1); at(bk, scene, v.x, v.y, v.z, 1.05); bk.rotation.z = -1.95 * k; bk.userData.water.visible = k < 0.5;
    if (k > 0.75) { bk.updateMatrixWorld(true); pourTo(scene, bk.localToWorld(new THREE.Vector3(0.55, 1.1, 0)), T.at(-0.95, Math.max(0.6, T.st.bowl - 0.05), 1.1), 0.13 * big); }
  };
  shot('pour', tPour - 0.05, (t, a) => {
    sl(sTeal, 0, {y: 1.9}); const on = t > a + 0.55; T.set({straight: on, bowl: on ? 0.72 + 0.04 * Math.sin(t * 11) : 0}); bucketPour(sTeal, t, a); camS(-0.2, 1.5, 17, prog(t, a, 2.5)); end(sTeal);
    badge('ADD WATER', 540, 320, 96, a + 0.3, t); if (on) flow(pxS(-0.25, 0.2), pxS(-0.25, -1.5), '#bfe6ff', t, 1);
  });
  fx(tPour + 0.5, 'pourw', 0.8);
  shot('have', tHave - 0.05, (t, a) => {
    hero(bath, 0, {x: 0.9}); at(stub, bath, 0.9, 0, 0); Hr.hole.visible = false; Hr.water.visible = false; who(C, bath, -1.5, 0.6, 0.5); C.arms(2.6, 0.15); C.head.mood(1, 0.5); C.body.position.y = 0.1 * Math.abs(Math.sin((t - a) * 7)); camH(prog(t, a, 2), 1.6, 12.5, -0.2); end(bath);
    badge('A TOILET!', 540, 320, 120, a + 0.2, t, {color: GREEN});
  });
  fx(tHave + 0.25, 'ding', 0.7);

  /* ================= 1 sewer gas, the trap ================= */
  const tAnd1 = L(1, 'and'), tSo1 = L(1, 'so'), tSo1b = L(1, 'so', 2), tThat1 = L(1, "that's");
  shot('gas', L(1) - 0.05, (t, a) => {
    sl(sNavy, 0, {y: 2.0}); gas(sNavy, UP0, t, 7, clamp((t - a) / 1.2 + 0.2)); camS(-0.2, 1.4, 17, prog(t, a, 3)); end(sNavy);
    label('TO THE SEWER', a + 0.5, t, 1250, T.root, [-0.25, -1.2, 0.9], 66); badge('SEWER GAS', 540, 320, 100, tAnd1 - 0.9, t, {color: '#b6f26a'});
  });
  hum.push({name: 'bubbles', a: L(1) + 0.2, b: tAnd1, gain: 0.8});
  shot('stink', tAnd1 - 0.05, (t, a) => {
    hero(bath, 0, {x: 0.9}); at(stub, bath, 0.9, 0, 0); Hr.hole.visible = true; who(C, bath, -1.4, 0.7, 0.6); C.arms(0.15, 2.3, 0, 1.3); C.head.mood(-1, 0.25); C.head.chill(0.35); C.head.g.rotation.z = 0.12 * Math.sin(t * 9); C.body.rotation.z = -0.12;
    for (let i = 0; i < 6; i++) { const u = (t * 0.45 + i / 6) % 1; puff(i, bath, new THREE.Vector3(0.9 + 0.5 * Math.sin(i * 2.1 + t * 2) * u - u * 1.2, 2.0 + u * 2.6, 0.3), 1.1 * Math.sin(u * PI)); }
    camH(prog(t, a, 2.5), 2.1, 12.5, -0.2); end(bath); badge('STINKY!', 540, 320, 120, a + 0.3, t, {color: '#b6f26a', rot: -0.05});
  });
  fx(tAnd1 + 0.2, 'wobble', 0.5); fx(tAnd1 + 0.9, 'cough', 0.6);
  shot('bend', tSo1 - 0.05, (t, a) => {
    sl(sGold, 1, {y: 2.0}); const lv = lerp(0.5, WEIR, ease(t, a + 0.7, 1.3)); T.set({bowl: lv, up: lv}); camS(0.1, 1.2, 15.5, prog(t, a, 3)); end(sGold);
    label('BEND THE WAY OUT', a + 0.35, t, 330, T.A.weir, [0, 0, 0], 70);
  });
  fx(tSo1 + 0.3, 'bendup', 0.6); fx(tSo1 + 0.8, 'pour', 0.5);
  shot('plug', tSo1b - 0.05, (t, a) => {
    sl(sOrange, 1, {y: 2.3, k: 1.5}); gas(sOrange, UP1, t, 5, 0.86, 0.85); camS(0.75, 1.15, 13, prog(t, a, 3), 0.5); end(sOrange);
    badge('A PLUG OF WATER', 540, 320, 84, a + 0.3, t); O.mark(false, ...(st.px(T.A.weir, [0.05, 0.3, 0.2]) || [0, 0]), 46, clamp(spring(t, a + 1.0, 2.4, 8), 0, 1.2));
  });
  fx(tSo1b + 1.0, 'buzz', 0.4);
  shot('trap', tThat1 - 0.05, (t, a) => {
    sl(sPurple, 1, {y: 2.0}); gas(sPurple, UP1, t, 4, 0.86, 0.8); camS(0.3, 1.1, 14, prog(t, a, 2.5)); end(sPurple); label('THE TRAP', a + 0.1, t, 330, T.A.trap, [0, 0, 0], 100);
  });
  fx(tThat1 + 0.1, 'ding', 0.7);

  /* ================= 2 the siphon ================= */
  const tYou2 = L(2, 'you'), tIt2 = L(2, 'it'), tFills = L(2, 'fills'), tAnd2 = L(2, 'and'), tThat2 = L(2, "that's");
  const ck2 = clock([[tYou2 + 0.75, 0], [tIt2, 0.42], [tFills, 0.6], [tAnd2, 0.95], [tThat2, 2.2], [tThat2 + 1.3, 3.1]]);
  shot('past', L(2) - 0.05, (t, a) => {
    sl(sPink, 1, {y: 2.0}); setWad(sPink, {go: 0, bowl: WEIR + 0.03 * Math.sin(t * 4)}); camS(-0.1, 1.2, 15.5, prog(t, a, 3)); end(sPink);
    badge('?', 760, 420, 240, a + 0.3, t, {color: YEL, rot: 0.12}); const p = st.px(wad); if (p && t > a + 0.9) arr([p[0] + 60, p[1] - 30], [p[0] + 250, p[1] - 60], '#fff', 12);
  });
  fx(L(2) + 0.3, 'twang', 0.5); fx(L(2) + 0.1, 'plop', 0.6);
  shot('dump', tYou2 - 0.05, (t, a) => {
    sl(sTeal2, 1, {y: 1.9}); const s = doFlush(ck2(t), false); setWad(sTeal2, s); bucketPour(sTeal2, t, a + 0.1, 2.1); camS(-0.2, 1.7, 17.5, prog(t, a, 3)); end(sTeal2); badge('MORE WATER. FAST!', 540, 320, 84, a + 0.25, t);
  });
  fx(tYou2 + 0.7, 'pourw', 1); fx(tYou2 + 0.75, 'splash', 0.5);
  shot('spill', tIt2 - 0.05, (t, a) => {
    sl(sLime, 1, {y: 2.3, k: 1.5}); const s = doFlush(ck2(t), false); setWad(sLime, s); camS(1.0, 1.25, 13, prog(t, a, 2.5), 0.5); end(sLime); label('OVER THE BEND', a + 0.15, t, 330, T.A.weir, [0, 0.1, 0], 76);
  });
  shot('fills', tFills - 0.05, (t, a) => {
    sl(sVio, 1, {y: 2.6, k: 1.5}); const s = doFlush(ck2(t), false); setWad(sVio, s); camS(1.45, 0.75, 13, prog(t, a, 2.5), 0.4); end(sVio); badge('PASSAGE FULL', 540, 320, 88, a + 0.2, t); flow(pxS(1.95, 1.4), pxS(1.95, 0.1), '#bfe6ff', t, 1);
  });
  fx(tFills, 'gulp', 0.7);
  shot('drag', tAnd2 - 0.05, (t, a) => {
    sl(sGreen, 1, {y: 2.0}); const s = doFlush(ck2(t), false); setWad(sGreen, s); camS(0.1, 1.2, 15.5, prog(t, a, 3)); end(sGreen);
    if (t < tThat2 - 0.2) { flow(pxS(-1.3, 1.9), pxS(-0.5, 1.0), YEL, t, 1); flow(pxS(2.05, 1.5), pxS(2.05, 0.0), YEL, t, 1); } badge('PULLED OUT!', 540, 320, 100, a + 1.0, t, {color: YEL});
  });
  fx(tAnd2 - 0.1, 'flush', 1);
  shot('siphon', tThat2 - 0.05, (t, a) => {
    sl(sAmber, 1, {y: 2.0}); const s = doFlush(ck2(t), false); camS(0.5, 1.1, 14, prog(t, a, 2.5)); end(sAmber); label('A SIPHON', a + 0.1, t, 330, T.A.weir, [0, 0, 0], 100); badge('no pump. no motor.', 540, 1255, 58, a + 0.9, t);
  });
  fx(tThat2 + 0.1, 'ding', 0.7); fx(tThat2 + 0.5, 'gurgle', 0.8);

  /* ================= 3 the tank ================= */
  const tSo3 = L(3, 'so'), tAbout = L(3, 'about'), tThat3 = L(3, "that's");
  shot('slow', L(3) - 0.05, (t, a) => {
    sl(sGrey, 1, {y: 1.9}); const lv = lerp(0.9, WEIR + 0.02, ease(t, a + 0.2, 1.6)); T.set({bowl: lv, up: lv, da: 1.2, db: lv > WEIR ? 1.56 : -9}); const v = T.at(-1.75, 3.6, 1.1); at(tp, sGrey, v.x, v.y, v.z, 1.2); pourTo(sGrey, T.at(-1.1, 3.4, 1.1), T.at(-1.1, lv, 1.1), 0.035);
    camS(-0.2, 1.7, 17, prog(t, a, 3)); end(sGrey); label('SUPPLY LINE', a + 0.3, t, 330, tp, [0, 0, 0], 76); badge('too slow', 540, 1255, 76, a + 1.3, t, {color: REDC}); O.mark(false, 850, 1250, 44, clamp(spring(t, a + 1.4, 2.4, 8), 0, 1.2));
  });
  fx(L(3) + 0.3, 'trickle', 0.6); fx(L(3) + 1.4, 'buzz', 0.4);
  shot('save', tSo3 - 0.05, (t, a) => {
    sl(sBlue, 2, {y: 1.7}); const d = drop(t, a + 0.1, 0.4); T.G.tank.position.y = d * 4; T.set({tank: lerp(EMPTY - 0.2, FULL, ease(t, a + 0.7, tAbout - a - 0.6))}); camS(0.5, 2.3, 19.5, prog(t, a, 3)); end(sBlue); badge('SAVE IT UP', 540, 300, 96, a + 0.55, t);
  });
  fx(tSo3 + 0.5, 'thud', 0.8); fx(tSo3 + 0.75, 'pour', 0.6);
  shot('gallon', tAbout - 0.05, (t, a) => {
    sl(sMag, 2, {y: 1.4, k: 1.25}); camS(1.6, 3.6, 13, prog(t, a, 3), 0.5); end(sMag); O.pill('1.6 GALLONS', 540, 330, 104, {bg: YEL, scale: clamp(spring(t, a + 0.15, 2.4, 8), 0, 1.2)}); badge('about 6 liters', 540, 460, 58, a + 0.6, t);
  });
  fx(tAbout + 0.15, 'pop', 0.7);
  shot('tank', tThat3 - 0.05, (t, a) => {
    hero(bath, 2); const d = drop(t, a + 0.05, 0.35); Hr.tank.position.y = 2.0 + d * 4; Hr.tank.scale.y = 1 - squash(t, a + 0.4, 0.1); camH(prog(t, a, 2.5), 2.2, 14); end(bath); label('THE TANK', a + 0.45, t, 330, Hr.tank, [0, 1.0, 0.45], 100);
  });
  fx(tThat3 + 0.4, 'thud', 0.8); fx(tThat3 + 0.5, 'ding', 0.6);

  /* ================= 4 the flapper ================= */
  const tA4 = L(4, 'a'), tPush = L(4, 'push'), tAnd4 = L(4, 'and'), tThat4 = L(4, "that's");
  shot('release', L(4) - 0.05, (t, a) => {
    sl(sCream, 2, {y: 1.7}); camS(0.5, 2.3, 19.5, prog(t, a, 2)); end(sCream); badge('HOW DO YOU LET IT GO?', 540, 300, 70, a + 0.1, t);
  });
  shot('flap', tA4 - 0.05, (t, a) => {
    sl(sFlap, 3, {y: 1.2, k: 1.5}); const q = clamp(spring(t, a + 0.25, 2.6, 7), 0.01, 1.3); T.G.fl.scale.setScalar(1); T.G.hinge.scale.setScalar(q); camS(1.35, 3.25, 12, prog(t, a, 3), 0.4); end(sFlap); label('RUBBER FLAP', a + 0.5, t, 330, T.A.flap, [0, 0, 0.2], 84);
  });
  fx(tA4 + 0.25, 'pop', 0.8);
  const ck4 = (t) => (t - tPush - 0.45) * 0.8;
  shot('push', tPush - 0.05, (t, a) => {
    sl(sGreen, 3, {y: 1.7}); const u = ck4(t); T.set({hand: ease(t, a + 0.15, 0.25) - ease(t, a + 0.9, 0.3)}); if (u > 0) doFlush(u); camS(0.5, 2.3, 19.5, prog(t, a, 3)); end(sGreen);
    const h = st.px(T.A.hand); if (h && t < a + 0.9) arr([h[0] - 190, h[1] - 150], [h[0] - 30, h[1] - 20], YEL, 14); badge('PUSH', 540, 300, 120, a + 0.1, t, {color: YEL});
  });
  fx(tPush + 0.2, 'click', 0.8); fx(tPush + 0.45, 'flush', 1);
  shot('floats', tAnd4 - 0.05, (t, a) => {
    sl(sFloat, 3, {y: 1.2, k: 1.5}); const lv = lerp(3.55, EMPTY, ease(t, a + 0.1, tThat4 - a - 0.5)), shut = ease(t, tThat4 - 0.45, 0.25); T.set({tank: lv, flap: 1 - shut, pass: shut < 0.9, hand: 0}); camS(1.35, 3.25, 12, prog(t, a, 3), 0.4); end(sFloat);
    badge('IT FLOATS', 540, 300, 96, a + 0.3, t); if (shut < 0.5) flow(pxS(0.95, 2.9), pxS(0.95, 3.5), '#fff', t, 1, 12);
  });
  shot('flapper', tThat4 - 0.05, (t, a) => {
    sl(sWine, 3, {y: 1.2, k: 1.5}); T.set({tank: EMPTY, flap: 0}); T.G.hinge.scale.y = 1 - squash(t, a, 0.3); camS(1.35, 3.25, 11.5, prog(t, a, 2.5), 0.4); end(sWine); label('THE FLAPPER', a + 0.1, t, 330, T.A.flap, [0, 0, 0.2], 96);
  });
  fx(tThat4 - 0.2, 'thump', 0.8); fx(tThat4 + 0.15, 'ding', 0.7);

  /* ================= 5 the fill valve ================= */
  const tSo5 = L(5, 'so'), tAnd5 = L(5, 'and', 2), tThat5 = L(5, "that's");
  shot('empty', L(5) - 0.05, (t, a) => {
    sl(sDusk, 3, {y: 1.7}); T.set({tank: EMPTY, bowl: 0.86, up: 0.86}); camS(0.5, 2.3, 19.5, prog(t, a, 3)); end(sDusk); badge('EMPTY TANK', 540, 300, 100, a + 0.15, t); badge('who refills it?', 540, 420, 62, a + 0.7, t, {color: YEL});
  });
  fx(L(5) + 0.2, 'drop', 0.5);
  const lv5 = (t) => lerp(EMPTY, FULL, ease(t, tSo5 + 0.5, tAnd5 - tSo5 - 0.3));
  shot('float', tSo5 - 0.05, (t, a) => {
    sl(sAqua, 4, {y: 0.9, k: 1.5}); T.G.fv.scale.setScalar(1); const lv = lv5(t); T.set({tank: lv, feed: t > a + 0.4, bowl: 0.86, up: 0.86}); camS(1.7, 3.65, 12, prog(t, a, 3), 0.4); end(sAqua); label('A FLOAT', a + 0.45, t, 300, T.root, [2.12, lv - 0.1, 0.95], 88);
  });
  fx(tSo5 + 0.3, 'pop', 0.7); hum.push({name: 'fillhiss', a: tSo5 + 0.4, b: tAnd5 + 0.25, gain: 1});
  shot('shuts', tAnd5 - 0.05, (t, a) => {
    sl(sPeach, 4, {y: 0.9, k: 1.5}); const on = t < a + 0.3; T.set({tank: on ? lv5(t) : FULL, feed: on, bowl: 0.86, up: 0.86}); camS(1.9, 3.9, 9.5, prog(t, a, 2), 0.3); end(sPeach); badge('SHUT!', 540, 300, 130, a + 0.3, t, {color: GREEN}); O.mark(true, 800, 300, 50, clamp(spring(t, a + 0.4, 2.4, 8), 0, 1.2));
  });
  fx(tAnd5 + 0.3, 'click', 0.9);
  shot('fillvalve', tThat5 - 0.05, (t, a) => {
    sl(sPlum, 4, {y: 1.7}); T.set({bowl: 0.86, up: 0.86}); camS(0.6, 2.4, 21, prog(t, a, 2.5)); end(sPlum); label('THE FILL VALVE', a + 0.1, t, 300, T.A.fill, [0, 0, 0.2], 90);
  });
  fx(tThat5 + 0.1, 'ding', 0.7);

  /* ================= 6 the overflow tube ================= */
  const tThe6 = L(6, 'the'), tSo6 = L(6, 'so'), tExtra = L(6, 'extra'), tThat6 = L(6, "that's");
  shot('stuck', L(6) - 0.05, (t, a) => {
    sl(sRed, 4, {y: 0.9, k: 1.5}); const k = ease(t, a + 0.1, tThe6 - a - 0.2), lv = lerp(FULL, 4.5, k); T.set({tank: lv, feed: true}); T.G.fv.position.x = 0.02 * Math.sin(t * 60); T.lid.position.y = 4.76 + 0.12 * k + 0.03 * Math.sin(t * 30) * k; T.lid.rotation.z = 0.05 * k * Math.sin(t * 13);
    camS(1.7, 3.75, 12, prog(t, a, 3), 0.4); end(sRed); badge('STUCK OPEN', 540, 300, 100, a + 0.2, t, {color: REDC});
  });
  hum.push({name: 'fillhiss', a: L(6), b: tSo6, gain: 1}); fx(L(6) + 0.2, 'buzz', 0.5);
  shot('flood', tThe6 - 0.05, (t, a) => {
    hero(bath, 3, {x: 0.7}); const k = ease(t, a, 1.8); at(pool, bath, 0, 0.02 + 0.3 * k, 0); Hr.lid.position.y = 2.03 + 0.03 * Math.sin(t * 25); who(C, bath, -1.7, 1.0, 0.7); C.arms(2.7, 2.7); C.head.mood(-1, 0.9); C.root.position.y = 0.12 * Math.abs(Math.sin(t * 10));
    for (let i = 0; i < 8; i++) { const u = (t * 1.3 + i / 8) % 1; dropAt(i, bath, Hr.root.localToWorld(new THREE.Vector3((i % 2 ? 1 : -1) * (1.08 + 0.1 * u), 4.0 - u * u * 3.9, -1.3 + ((i % 4) - 1.5) * 0.25)), 1.3); }
    camH(prog(t, a, 2.5), 2.1, 14, -0.2); end(bath); badge('FLOOD!', 540, 300, 140, a + 0.5, t, {color: REDC, rot: -0.05});
  });
  fx(tThe6 + 0.2, 'splash', 0.8); fx(tThe6 + 1.0, 'slosh', 0.7);
  shot('pipe', tSo6 - 0.05, (t, a) => {
    sl(sMint, 5, {y: 0.9, k: 1.5}); const d = drop(t, a + 0.35, 0.35); T.G.ov.position.y = d * 3; camS(1.6, 3.7, 12, prog(t, a, 3), 0.4); end(sMint); label('AN OPEN PIPE', a + 0.8, t, 300, T.A.ovf, [0, 0, 0.2], 84);
  });
  fx(tSo6 + 0.7, 'thump', 0.8);
  shot('extra', tExtra - 0.05, (t, a) => {
    sl(sSky, 5, {y: 1.7}); const lv = lerp(FULL, OVF + 0.03, ease(t, a, 0.6)), on = lv > OVF; T.set({tank: lv, feed: true, spill: on, pass: on, bowl: WEIR + (on ? 0.03 : 0), up: WEIR + 0.03, da: 1.2, db: on ? 1.6 : -9, run: on}); camS(0.5, 2.3, 19.5, prog(t, a, 3)); end(sSky);
    if (on) { flow(pxS(1.72, 4.0), pxS(1.72, 2.9), GREEN, t, 1, 12); O.mark(true, 800, 300, 50, clamp(spring(t, a + 1.0, 2.4, 8), 0, 1.2)); } badge('NO FLOOD', 500, 300, 100, a + 0.9, t, {color: GREEN});
  });
  hum.push({name: 'tricklehum', a: tExtra + 0.5, b: tThat6 + 1.2, gain: 1});
  shot('overflow', tThat6 - 0.05, (t, a) => {
    sl(sGold, 5, {y: 0.9, k: 1.5}); T.set({tank: OVF + 0.03, spill: true, pass: true, feed: true}); camS(1.6, 3.7, 11.5, prog(t, a, 2.5), 0.4); end(sGold); label('THE OVERFLOW TUBE', a + 0.1, t, 300, T.A.ovf, [0, 0, 0.2], 78);
  });
  fx(tThat6 + 0.1, 'ding', 0.7);

  /* ================= 7 the refill tube ================= */
  const tSo7 = L(7, 'so'), tWhile = L(7, 'while'), tThat7 = L(7, "that's");
  shot('dry', L(7) - 0.05, (t, a) => {
    sl(sOrange, 5, {y: 2.2, k: 1.45}); const lv = lerp(1.2, 0.84, ease(t, a, 0.8)); T.set({bowl: lv, up: lv, tank: EMPTY}); gas(sOrange, UP1, t, 3, 0.86, 0.8); camS(-0.3, 1.1, 13.5, prog(t, a, 3), 0.5); end(sOrange);
    badge('ALMOST DRY', 540, 300, 100, a + 0.4, t, {color: REDC}); label('barely sealed', a + 1.1, t, 1250, T.A.trap, [-0.1, -0.05, 0], 60);
  });
  fx(L(7) + 0.1, 'suck', 0.8); fx(L(7) + 0.8, 'gurgle', 0.7);
  shot('hose', tSo7 - 0.05, (t, a) => {
    sl(sHose, 6, {y: 0.4, k: 1.7}); T.set({tank: 3.3, feed: true, squirt: t > a + 0.9, bowl: 0.86, up: 0.86}); camS(1.9, 4.05, 9.5, prog(t, a, 3), 0.3); end(sHose); label('A TINY HOSE', a + 0.35, t, 300, T.A.ref, [0, 0, 0.2], 84);
  });
  fx(tSo7 + 0.3, 'pop', 0.7); hum.push({name: 'fillhiss', a: tSo7 + 0.8, b: tThat7 - 0.1, gain: 0.9});
  const fill7 = (t) => ease(t, tSo7 + 0.9, tThat7 - tSo7 - 1.0);
  shot('refills', tWhile - 0.05, (t, a) => {
    sl(sTeal, 6, {y: 1.7}); const k = fill7(t), b = lerp(0.86, WEIR, k); T.set({tank: lerp(EMPTY, FULL, k), feed: k < 0.99, squirt: k < 0.99, pass: k < 0.99, bowl: b, up: b}); camS(0.5, 2.3, 19.5, prog(t, a, 3)); end(sTeal);
    flow(pxS(0.0, 2.9), pxS(-0.5, 2.0), '#bfe6ff', t, 1, 12); badge('BOWL FILLS TOO', 540, 300, 84, a + 0.3, t);
  });
  shot('reftube', tThat7 - 0.05, (t, a) => {
    sl(sLime, 6, {y: 0.4, k: 1.7}); camS(1.9, 4.05, 9.5, prog(t, a, 2.5), 0.3); end(sLime); label('THE REFILL TUBE', a + 0.1, t, 300, T.A.ref, [0, 0, 0.2], 84); badge('seal is back', 540, 1255, 64, a + 0.7, t, {color: GREEN});
  });
  fx(tThat7 + 0.1, 'ding', 0.7);

  /* ================= 8 the vacuum ================= */
  const tDrops = L(8, 'drops'), tAnd8 = L(8, 'and'), tRight = L(8, 'right');
  const slug8 = clock([[L(8) + 0.2, 0], [tDrops, 0.45], [tAnd8 + 0.3, 0.6], [tRight + 0.9, 0.95], [tRight + 1.6, 1.3]]);
  const trap8 = (t) => 1 - ease(t, tRight - 0.25, 0.7);
  shot('rush', L(8) - 0.05, (t, a) => {
    house(sky1); H.slug(slug8(t)); camHo(0.4, 3.4, 19, prog(t, a, 3)); end(sky1); label('FLUSH', a + 0.1, t, 300, H.A.wc, [0, 0, 0], 84);
  });
  fx(L(8) + 0.1, 'flush', 0.9);
  shot('lowp', tDrops - 0.05, (t, a) => {
    house(sky2, {k: 1.05, y: 0.6}); H.slug(slug8(t)); camHo(1.0, 3.2, 15, prog(t, a, 3), 0.4); end(sky2); const u = slug8(t), b = st.px(H.td(Math.max(0.02, u - 0.2))), c = st.px(H.td(Math.max(0, u - 0.34)));
    badge('LOW PRESSURE', 540, 300, 90, a + 0.15, t, {color: REDC}); if (b && c) arr(c, b, REDC, 13);
  });
  fx(tDrops + 0.1, 'suck', 0.7);
  shot('suck', tAnd8 - 0.05, (t, a) => {
    house(sky3, {k: 1.6, y: -1.4, x: -1.6}); H.slug(slug8(t)); const k = trap8(t); H.trap(k); camHo(1.5, 3.7, 13, prog(t, a, 3.5), 0.3); end(sky3);
    label('SINK TRAP', a + 0.2, t, 300, H.A.trap, [0, 0, 0], 80); if (t > tRight - 0.3 && k > 0.02) flow(st.px(H.sd(0.55)), st.px(H.sd(0.95)), REDC, t * 1.6, 1, 12); if (k < 0.1) { badge('SUCKED DRY', 540, 1255, 84, tRight + 0.45, t, {color: REDC}); for (let i = 0; i < 4; i++) { const u = (t * 0.5 + i / 4) % 1; puff(i, sky3, H.sd(0.6 * (1 - u)), 0.5 + 0.3 * Math.sin(u * PI)); } }
  });
  fx(tRight - 0.2, 'gulp', 0.9); fx(tRight + 0.3, 'gurgle', 0.8);

  /* ================= 9 the question ================= */
  shot('question', L(9) - 0.05, (t, a) => {
    house(sky5); H.trap(0); for (let i = 0; i < 5; i++) { const u = (t * 0.4 + i / 5) % 1; puff(i, sky5, u < 0.6 ? H.sd(0.62 * (1 - u / 0.6)) : H.sd(0).add(new THREE.Vector3(0.3 * Math.sin(i + t), (u - 0.6) * 4, 0.2)), 0.45); }
    camHo(0.4, 3.4, 19, prog(t, a, 3)); end(sky5); badge('AIR?', 540, 310, 150, a + 0.9, t, {color: YEL}); badge('into a sewer pipe', 540, 450, 60, a + 1.5, t);
  });
  fx(L(9) + 0.9, 'twang', 0.6);

  /* ================= 10 the vent ================= */
  const tNot = L(10, 'not'), tIn = L(10, 'in', 2), tA10 = L(10, 'a', 2), tAir = L(10, 'air'), tAnd10 = L(10, 'and'), tThat10 = L(10, "that's");
  const drillShot = (t, a, x) => {
    who(C, bath, -0.9, 0.9, 0.95); C.arms(0.15, 1.45, 0, 1.45); C.root.updateMatrixWorld(true); const v = C.hands[1].getWorldPosition(new THREE.Vector3());
    at(dr, bath, v.x + 0.3 + (x ? 0 : 0.02 * Math.sin(t * 80)), v.y + 0.12, v.z + 0.2, 1.5); dr.rotation.set(0, 0.95 - PI / 2, 0);
    st.move({p: [0.9, 2.8, 10.5], q: [-0.2, 1.6, 0.9], fov: 32}, {p: [0.5, 2.5, 9.4], q: [-0.2, 1.6, 0.9]}, prog(t, a, 3)); end(bath);
  };
  shot('hole', L(10) - 0.05, (t, a) => { C.head.mood(0.8, 0.3); drillShot(t, a, false); badge('A HOLE', 540, 300, 130, a + 0.1, t); });
  fx(L(10) + 0.1, 'drillr', 0.7);
  shot('notbath', tNot - 0.05, (t, a) => { C.head.mood(-0.6, 0.4); drillShot(t, a, true); C.head.gaze(0.8, 0.3); badge('NOT HERE', 540, 300, 110, a + 0.1, t, {color: REDC}); O.mark(false, 700, 860, 130, clamp(spring(t, a + 0.15, 2.4, 8), 0, 1.2)); });
  fx(tNot + 0.15, 'buzz', 0.6);
  shot('roof', tIn - 0.05, (t, a) => {
    house(sky4, {k: 1.25, y: -6.4, x: -1.4}); H.vent(lerp(0.84, 1, clamp(spring(t, a + 0.25, 2.2, 7)))); camHo(1.6, 9.0, 13, prog(t, a, 3), 0.5); end(sky4); badge('IN THE ROOF!', 540, 300, 112, a + 0.15, t, {color: YEL, rot: -0.04});
  });
  fx(tIn + 0.25, 'popout', 0.9); fx(tIn + 0.35, 'ding', 0.6);
  shot('runs', tA10 - 0.05, (t, a) => {
    house(sky1); const k = ease(t, a + 0.3, tAir - a - 0.8); H.vent(Math.max(0.002, k)); camHo(0.6, lerp(3.2, 6.0, k), 18, prog(t, a, 3)); end(sky1); const p = st.px(H.vt(k)); if (p && k < 0.98) arr([p[0], p[1] + 20], [p[0], p[1] - 110], YEL, 14); badge('DRAIN TO ROOF', 540, 300, 84, a + 0.3, t);
  });
  fx(tA10 + 0.3, 'slide', 0.6); fx(tA10 + 0.6, 'bendup', 0.5);
  const slug10 = clock([[tAir - 0.2, 0], [tAnd10 + 0.6, 1.2]]);
  shot('air', tAir - 0.05, (t, a) => {
    house(sky2, {k: 0.95, y: 0.2}); H.vent(1); H.slug(slug10(t)); camHo(1.0, 4.6, 17, prog(t, a, 3), 0.4); end(sky2); flow(st.px(H.vt(0.95)), st.px(H.vt(0.1)), GREEN, t, 2, 13);
    badge('AIR COMES IN', 540, 300, 90, a + 0.1, t, {color: GREEN}); O.mark(true, ...(st.px(H.A.trap, [-0.75, 0, 0]) || [0, 0]), 44, clamp(spring(t, a + 0.9, 2.4, 8), 0, 1.2));
  });
  fx(tAir - 0.1, 'flush', 0.7); fx(tAir + 0.2, 'whoosh', 0.6);
  shot('smell', tAnd10 - 0.05, (t, a) => {
    house(sky3, {k: 1.0, y: -5.2, x: -1.8}); H.vent(1); for (let i = 0; i < 7; i++) { const u = (t * 0.4 + i / 7) % 1; puff(i, sky3, H.vt(1).add(new THREE.Vector3(-u * 1.7 + 0.25 * Math.sin(i * 2 + t * 3), 0.15 + u * 2.3, 0)), 0.9 * Math.sin(u * PI)); }
    camHo(1.7, 9.9, 14, prog(t, a, 3), 0.5); end(sky3); badge('SMELL GOES OUT', 540, 300, 84, a + 0.15, t, {color: '#b6f26a'}); badge('over your head', 540, 1255, 64, a + 1.0, t);
  });
  fx(tAnd10 + 0.2, 'wind', 0.6);
  shot('vent', tThat10 - 0.05, (t, a) => {
    house(sky5); H.vent(1); camHo(0.6, 5.2, 19.5, prog(t, a, 3)); end(sky5); label('THE VENT', a + 0.1, t, 260, H.A.top, [0, 0, 0], 104);
  });
  fx(tThat10 + 0.1, 'ding', 0.8);

  /* ================= 11 the wax ring ================= */
  const tSo11 = L(11, 'so'), tBetween = L(11, 'between'), tThat11 = L(11, "that's");
  shot('seal', L(11) - 0.05, (t, a) => {
    sl(sRed, 6, {y: 3.2, k: 1.15}); T.wax(false, true); for (let i = 0; i < 3; i++) { const u = (t * 0.5 + i / 3) % 1; puff(i, sRed, T.at(lerp(1.95, 3.0, u), 0.02 + 0.5 * u * u, 1.0), 0.5 * Math.sin(u * PI)); dropAt(i, sRed, T.at(lerp(-1.2, -2.0, u), 0.03, 1.0), 0.8 * Math.sin(u * PI)); }
    camS(0.3, 0.9, 16, prog(t, a, 3), 0.4); end(sRed); badge('A GAP', 540, 300, 120, a + 0.3, t, {color: REDC}); flow(pxS(-2.3, 0.75), pxS(-1.45, 0.1), REDC, t, 1, 13); flow(pxS(2.9, 0.75), pxS(2.15, 0.1), REDC, t, 1, 13);
  });
  fx(L(11) + 0.3, 'hiss', 0.5); fx(L(11) + 1.0, 'drip', 0.7);
  shot('wax', tSo11 - 0.05, (t, a) => {
    at(fg, bath, 0, 0, 0.6, 1.25); const R = fg.userData.ring, d = drop(t, a + 0.3, 0.35); R.position.y = 0.2 + d * 3; const k = ease(t, tBetween - 0.1, 0.45); hero(bath, 3, {z: 0.6, y: lerp(4.5, 0.1, k), ry: 0.5}); R.scale.set(1 + 0.25 * k, 1 + 0.25 * k, 1 - 0.55 * k);
    st.move({p: [1.4, 3.6, 10.5], q: [0, 0.9, 0.6], fov: 32}, {p: [1.0, 2.6, 9.4], q: [0, 0.8, 0.6]}, prog(t, a, 3.5)); end(bath); label('SOFT WAX', a + 0.7, t, 300, R, [0.5, 0, 0], 90);
  });
  fx(tSo11 + 0.6, 'plop', 0.8); fx(tBetween + 0.3, 'squish', 0.9);
  shot('waxring', tThat11 - 0.05, (t, a) => {
    sl(sGold, 6, {y: 3.4, k: 1.7}); T.wax(true); camS(1.6, 0.0, 12.5, prog(t, a, 2.5), 0.4); end(sGold); label('THE WAX RING', a + 0.1, t, 300, T.A.wax, [0, 0, 0.2], 96); O.mark(true, 870, 1250, 46, clamp(spring(t, a + 0.7, 2.4, 8), 0, 1.2)); badge('sealed', 660, 1250, 70, a + 0.6, t, {color: GREEN});
  });
  fx(tThat11 + 0.1, 'ding', 0.7);

  /* ================= 12 the test ================= */
  const tTesters = L(12, 'testers'), tThe12 = L(12, 'the'), tThat12 = L(12, "that's");
  const tester = (x, z, ry) => { who(D, bath, x, z, ry); at(cb, bath, x + 0.55, 1.25, z + 0.45, 1.3); cb.rotation.set(-0.5, ry, 0); D.arms(0.15, 1.0, 0, 1.1); };
  shot('prove', L(12) - 0.05, (t, a) => {
    hero(bath, 3, {x: 0.8}); tester(-1.6, 0.8, 0.6); D.head.gaze(0.7, -0.3); camH(prog(t, a, 2.5), 2.2, 14, -0.2); end(bath); badge('TEST DAY', 540, 300, 120, a + 0.15, t);
  });
  fx(L(12) + 0.15, 'pop', 0.6);
  shot('saus', tTesters - 0.05, (t, a) => {
    hero(bath, 3, {x: 0, ry: 0.2}); const n = saus.length, gap = (tThe12 - a - 0.5) / n;
    saus.forEach((s, i) => { const d = drop(t, a + 0.3 + i * gap, 0.4), in_ = t > a + 0.3 + i * gap + 0.4; at(s, bath, -0.3 + (i % 3) * 0.3, in_ ? 2.02 : 2.1 + d * 5, 0.25 + (i % 2) * 0.3 - (in_ ? 0.1 : 0), 1); s.rotation.set(0, i * 1.3, in_ ? 0 : d * 3); s.visible = d < 0.999; });
    st.move({p: [1.2, 5.6, 8.6], q: [0, 2.0, 0.1], fov: 32}, {p: [0.7, 5.2, 7.8], q: [0, 2.0, 0.1]}, prog(t, a, 4)); end(bath); label('SOYBEAN PASTE', a + 0.9, t, 300, saus[0], [0, 0, 0], 84);
  });
  for (let i = 0; i < 5; i++) fx(tTesters + 0.3 + i * ((tThe12 - tTesters - 0.5) / 5) + 0.4, 'plop', 0.8);
  shot('best', tThe12 - 0.05, (t, a) => {
    hero(bath, 3, {x: 0, ry: 0.2}); const k = ease(t, a + 0.9, 1.2); saus.forEach((s, i) => { const g = (t - a) * 6 * k + i * 1.26, r = 0.45 * (1 - k); at(s, bath, Math.cos(g) * r, 2.02 - 0.5 * k, 0.2 + Math.sin(g) * r * 1.2, 1 - 0.7 * k); s.rotation.set(0, g, 0); s.visible = k < 0.97; }); Hr.water.scale.set(1 - 0.5 * k * (1 - ease(t, a + 2.4, 0.6)), 1, 1.28 * (1 - 0.5 * k * (1 - ease(t, a + 2.4, 0.6))));
    st.move({p: [0.7, 5.2, 7.8], q: [0, 2.0, 0.1], fov: 32}, {p: [0.3, 5.6, 7.4], q: [0, 2.0, 0.1]}, prog(t, a, 4)); end(bath);
    const v = lerp(0, 2.2, ease(t, a + 0.2, 1.6)); O.pill(`${v.toFixed(1)} LB`, 540, 320, 120, {bg: v > 2.15 ? '#7dff9a' : YEL, scale: 1 + 0.08 * Math.exp(-(((t - a) * 4) % 1) * 4)}); badge('in ONE flush', 540, 470, 66, a + 1.9, t);
  });
  fx(tThe12 + 0.9, 'flush', 1); fx(tThe12 + 2.0, 'ding', 0.6);
  shot('job', tThat12 - 0.05, (t, a) => {
    hero(bath, 3, {x: 1.0}); tester(-1.2, 1.0, 0.3); D.arms(2.7, 1.0, 0, 1.1); D.head.mood(1, 0.6); D.body.position.y = 0.12 * Math.abs(Math.sin((t - a) * 8)); camH(prog(t, a, 2.5), 2.1, 12.5, -0.3); end(bath);
    badge("THAT'S A REAL JOB", 540, 300, 84, a + 0.1, t, {color: YEL}); O.mark(true, ...(st.px(cb, [0, 0, 0.1]) || [0, 0]), 40, clamp(spring(t, a + 0.5, 2.4, 8), 0, 1.2));
  });
  fx(tThat12 + 0.1, 'twang', 0.5); fx(tThat12 + 0.5, 'ding', 0.6);

  /* ================= 13 recap ================= */
  const tR2 = L(13, 'a', 2), tR3 = L(13, 'a', 3);
  shot('recap1', L(13) - 0.05, (t, a) => {
    sl(sR1, 6, {y: 2.3, k: 1.5}); T.wax(true); gas(sR1, UP1, t, 4, 0.86, 0.8); camS(0.75, 0.8, 13, prog(t, a, 2), 0.5); end(sR1); label('A BEND THAT BLOCKS THE GAS', a + 0.1, t, 300, T.A.trap, [0, 0, 0], 60);
  });
  shot('recap2', tR2 - 0.05, (t, a) => {
    sl(sR2, 6, {y: 1.7}); T.wax(true); doFlush((t - a) * 1.1 + 0.3); camS(0.5, 2.3, 19.5, prog(t, a, 2)); end(sR2); label('A SIPHON WITH NO PUMP', a + 0.1, t, 300, T.A.weir, [0, 0, 0], 66);
  });
  shot('recap3', tR3 - 0.05, (t, a) => {
    house(sky4, {k: 0.95, y: -1.6}); H.vent(1); camHo(1.0, 6.6, 17, prog(t, a, 3), 0.4); end(sky4); flow(st.px(H.vt(1.0)), st.px(H.vt(0.5)), GREEN, t, 2, 13); label('A PIPE IN THE ROOF', a + 0.1, t, 300, H.A.top, [0, 0, 0], 70);
  });
  fx(L(13), 'pop', 0.6); fx(tR2, 'pop', 0.6); fx(tR2 + 0.1, 'flush', 0.7); fx(tR3, 'pop', 0.6); fx(tR3 + 0.3, 'whoosh', 0.5);

  /* ================= 14 no wire ================= */
  const tWater = L(14, 'water'), tGrav = L(14, 'gravity');
  shot('wire', L(14) - 0.05, (t, a) => {
    hero(sJob, 3, {ry: 0.4 + 0.2 * Math.sin(t * 1.5)}); camH(prog(t, a, 2), 2.2, 14); end(sJob);
    const q = clamp(spring(t, a + 0.2, 2.4, 8), 0, 1.2); ctx.save(); ctx.translate(540, 330); ctx.scale(q, q); ctx.fillStyle = INKS; ctx.beginPath(); ctx.roundRect(-70, -50, 140, 110, 26); ctx.fill(); ctx.fillRect(-42, -100, 22, 60); ctx.fillRect(20, -100, 22, 60); ctx.lineWidth = 16; ctx.strokeStyle = INKS; ctx.beginPath(); ctx.moveTo(0, 60); ctx.bezierCurveTo(0, 150, 160, 80, 190, 170); ctx.stroke(); ctx.fillStyle = '#f4f1ea'; ctx.beginPath(); ctx.roundRect(-56, -36, 112, 82, 18); ctx.fill(); ctx.restore();
    O.mark(false, 540, 340, 110, clamp(spring(t, a + 0.6, 2.4, 8), 0, 1.2)); badge('NO WIRES', 540, 520, 90, a + 0.7, t);
  });
  fx(L(14) + 0.6, 'buzz', 0.5);
  shot('pressure', tWater - 0.05, (t, a) => {
    sl(sP1, 6, {y: 0.9, k: 1.5}); T.wax(true); const k = ease(t, a, tGrav - a); T.set({tank: lerp(EMPTY, FULL, k), feed: k < 0.98, squirt: k < 0.98}); camS(1.9, 3.3, 14, prog(t, a, 2), 0.4); end(sP1); flow(pxS(2.75, 1.4), pxS(2.3, 2.5), YEL, t, 1, 13); O.pill('WATER PRESSURE FILLS IT', 540, 300, 62, {bg: YEL, scale: clamp(spring(t, a + 0.1, 2.4, 8), 0, 1.2)});
  });
  hum.push({name: 'fillhiss', a: tWater, b: tGrav, gain: 0.9});
  shot('gravity', tGrav - 0.05, (t, a) => {
    sl(sP2, 6, {y: 1.7}); T.wax(true); doFlush((t - a - 0.1) * 0.95); camS(0.5, 2.3, 19.5, prog(t, a, 2)); end(sP2); flow([930, 520], [930, 900], YEL, t, 1, 18); O.pill('GRAVITY FLUSHES IT', 540, 300, 70, {bg: '#7dff9a', scale: clamp(spring(t, a + 0.1, 2.4, 8), 0, 1.2)});
  });
  fx(tGrav + 0.1, 'flush', 1);

  /* ================= 15 loop ================= */
  shot('loop', L(15) - 0.05, (t, a) => {
    hero(bath, 0, {y: 6 + 0.25 * Math.sin((t - a) * 3)}); at(stub, bath, 0, 0, 0); camH(0, 1.5, 12.5); end(bath);
  });
  fx(L(15) + 0.1, 'whoosh', 0.5);
  return film.done();
};
