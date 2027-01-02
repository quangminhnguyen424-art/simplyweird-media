// "If you build a robot vacuum, don't forget the dog": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, outCubic, inCubic, spring, drop, squash, noise, rnd, mesh, group, box, ball, cyl, flat, toon, W, H} from '../../lib/core.js';
import {workshop} from '../../lib/props.js';
import {makeFilm} from '../../lib/film.js';
import {makeRobot} from './robot.js';
import {room, plant, picture, stairs, STEP, flatHome, FLAT, SEGS, cast, resample, curve, poop, dog, dock, sock, cable, blackRug, pit, holedFloor} from './sets.js';

export const build = (st, words) => {
  const PI = Math.PI;
  /* ---------- sets ---------- */
  const shop = st.scene('#4d8f9e', '#4d8f9e'); workshop(shop);
  const mk = (o, l = {}) => { const s = st.scene(o.wall, o.wall, {area: 11, ...l}); s.userData.g = room(s, o); return s; };
  const yellow = mk({wall: '#f7d98f', stripe: '#f2cc74', fa: '#c78a5a', fb: '#93603a', side: 3.4}, {dir: [-5, 11, 7]}); picture(yellow, [-2.6, 5.6, -4.85]);
  const blue = mk({wall: '#8cc7f0', stripe: '#7bbae6', fa: '#dcae78', fb: '#a87a48'}); picture(blue, [2.6, 6.4, -4.85], 0xf7a8c4); plant(blue, [-3.9, 0, -3.4], 1.1);
  const pink = mk({wall: '#f5b0b8', stripe: '#efa0aa', fa: '#e2b98a', fb: '#b18555', side: 3.2}, {dir: [-5, 11, 8]});
  const stair = st.scene('#8fd3c8', '#8fd3c8', {area: 13}); stairs(stair);
  const green = mk({wall: '#a9d99a', stripe: '#9bcf8b', fa: '#d9a066', fb: '#a8713f'}); picture(green, [-2.4, 6.2, -4.85], 0xffe08a); plant(green, [4.2, 0, -3.3], 1.15);
  const violet = mk({wall: '#b9a4e6', stripe: '#ad97de', fa: '#cfa06e', fb: '#9a6d42'}); picture(violet, [2.4, 6, -4.85]);
  const night = mk({wall: '#3d3f7a', stripe: '#383a70', fa: '#6f6a9c', fb: '#4d4a78'}, {hemi: 1.0, power: 1.0, sun: 0xaebcff, ground: 0x4a4a8a});
  const orange = mk({wall: '#ffc078', stripe: '#fbb466', fa: '#d8a878', fb: '#a67a50'}); picture(orange, [2.5, 6.2, -4.85]); plant(orange, [-4.2, 0, -3.4], 1.1);
  const flatS = st.scene('#5c6bc0', '#5c6bc0', {area: 13, dir: [4, 16, 6]}), F = flatHome(flatS).userData;
  const flatN = st.scene('#23264f', '#23264f', {area: 13, dir: [4, 16, 6], hemi: 0.95, power: 0.9, sun: 0xaebcff, ground: 0x4a4a8a}), FN = flatHome(flatN, {out: 0x2b2f63}).userData;
  const lab = st.scene('#2e2a66', '#5a4fa8', {area: 9});
  const pitS = st.scene('#ffc078', '#ffc078', {area: 11}); holedFloor(pitS, 6.6, 5.6, '#d8a878', '#a67a50'); pit(pitS, 6.6, 5.6); mesh(new THREE.PlaneGeometry(40, 18), 0xffc078, {parent: pitS, p: [0, 9, -5], line: 0}); mesh(box(40, 0.8, 0.24, 0.06), 0xfaf3e4, {parent: pitS, p: [0, 0.4, -4.9], line: 4});

  const r = makeRobot(shop);
  const put = (scene, x, y, z, ry = 0, s = 1.2) => { if (r.root.parent !== scene) scene.add(r.root); r.root.position.set(x, y, z); r.root.rotation.set(0, ry, 0); r.root.scale.setScalar(s); st.sunAt(scene, x, 0, z); };
  const ex = [], keep = (o) => { ex.push(o); return o; };

  /* ---------- extras ---------- */
  const crumbCol = [0xffd98a, 0xc98a4e, 0xfff0d8, 0xf28b50];
  const crumbs = (scene, n, rr = 0.09) => [...Array(n)].map((_, i) => keep(mesh(i % 3 ? box(rr * 1.7, rr * 1.3, rr * 1.5, 0.03) : ball(rr, 10, 8), crumbCol[i % 4], {parent: scene, line: 3, shadow: false, r: [i, i * 2, i * 3]})));
  const cShop = crumbs(shop, 14, 0.1), cPink = crumbs(pink, 26, 0.11), cFlat = crumbs(flatS, 46, 0.1);
  const puffs = (scene, n = 9) => [...Array(n)].map(() => keep(mesh(ball(0.3, 12, 8), 0xffffff, {parent: scene, mat: toon(0xffffff, {opacity: 0.75}), line: 0})));
  const pY = puffs(yellow), pG = puffs(green), pO = puffs(orange), pS = puffs(stair);
  const dust = (list, t, x, z, on, dir = -1) => list.forEach((m, i) => { const u = (t * 2.2 + i / list.length) % 1; m.visible = on; m.position.set(x + dir * u * 1.9, 0.25 + u * (0.4 + rnd(i) * 0.7), z + (rnd(i + 4) - 0.5) * 1.8); m.scale.setScalar(0.35 + u * 0.8); m.material.opacity = 0.7 * (1 - u); });
  const beamsOf = (scene, n, col = 0xff5fa2, rad = 0.1) => [...Array(n)].map(() => keep(mesh(ball(rad, 12, 8), col, {parent: scene, line: 3, shadow: false, glow: 0.8})));
  const toyBall = keep(mesh(ball(0.42, 28, 18), 0xff8a3d, {parent: blue}));
  const edgeBeams = beamsOf(stair, 21, 0xff5fa2, 0.075);
  // cliff sensor, blown up big, over a floor that can slide away
  const sensor = keep(group(lab)); mesh(box(5, 1.7, 2.4, 0.3), 0x343150, {parent: sensor, p: [0, 7.1, 0]}); mesh(box(5.3, 0.5, 2.7, 0.15), 0xffd23f, {parent: sensor, p: [0, 7.95, 0]});
  for (const [x, c] of [[-1.25, 0xff5fa2], [1.25, 0x8fe3ff]]) { mesh(cyl(0.72, 0.72, 0.4, 36), 0x4a4668, {parent: sensor, p: [x, 6.15, 0]}); mesh(ball(0.55, 28, 18), c, {parent: sensor, p: [x, 5.95, 0], s: [1, 0.6, 1], line: 4, glow: 0.5}); }
  const labFloor = keep(mesh(box(9, 0.7, 5, 0.08), 0xd99a5b, {parent: lab, p: [0, -0.35, 0]})), labRug = keep(blackRug(lab, 9, 5, {p: [0, -0.1, 0]})), pho = beamsOf(lab, 16, 0xff5fa2, 0.17);
  // laser fan for the flat: rays + hits
  const NR = 120, ray = [...Array(NR)].map(() => keep(mesh(box(0.05, 0.05, 1, 0.01), 0xff4b4b, {parent: flatS, mat: flat(0xff4b4b, 0.55), line: 0, shadow: false}))), hitDots = [...Array(NR)].map(() => keep(mesh(ball(0.13, 10, 8), 0xffd23f, {parent: flatS, line: 2, shadow: false, glow: 0.6})));
  const sweepBeam = keep(mesh(box(0.07, 0.07, 9, 0.02), 0xff4b4b, {parent: r.lidar, p: [0, 0.23, 4.7], mat: flat(0xff4b4b, 0.6), line: 0, shadow: false}));
  const shag = keep(group(green)); { mesh(box(9, 0.3, 6.4, 0.1), 0xe86fa8, {parent: shag, p: [0.4, 0.15, 0]}); const m = new THREE.InstancedMesh(new THREE.ConeGeometry(0.1, 0.62, 5), toon(0xf58abb), 900), mt = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(); for (let i = 0; i < 900; i++) { e.set((rnd(i) - 0.5) * 0.8, 0, (rnd(i + 5) - 0.5) * 0.8); mt.compose(new THREE.Vector3(0.4 + (rnd(i + 11) - 0.5) * 8.8, 0.5, (rnd(i + 31) - 0.5) * 6.2), q.setFromEuler(e), new THREE.Vector3(1, 0.7 + rnd(i + 3) * 0.6, 1)); m.setMatrixAt(i, mt); } shag.add(m); }
  const homeDock = keep(dock(violet, {p: [-3.0, 0, 0], r: [0, PI / 2, 0], s: 1.25})), dBeam = beamsOf(violet, 14, 0xff5fa2, 0.1);
  const miniDock = keep(dock(flatS, {p: [5.75, 0, 7.6], r: [0, -PI / 2, 0], s: 0.55}));
  const rex = keep(dog(night)), pile = keep(poop(night)), pile2 = keep(poop(orange)), rexO = keep(dog(orange, {p: [0, 0, -2.6]})), sockO = keep(sock(orange)), cableO = keep(cable(orange)), rexG = keep(dog(green));
  const smear = [...Array(16)].map((_, i) => keep(mesh(cyl(0.34, 0.34, 0.03, 16), 0x7a4a28, {parent: night, line: 0, shadow: false, s: [1.2 + rnd(i) * 0.4, 1, 0.8 + rnd(i + 3) * 0.5]})));
  const povG = keep(group(violet)); sock(povG, {p: [-1.45, 0, 0], s: 0.75}); cable(povG, {p: [1.3, 0, 0.2], s: 0.62}); poop(povG, {p: [0.1, 0, -2.3], s: 1.25});
  // a hundred and ten clay practice models
  const clay = keep(group(shop)); const clayC = [0x8a5a34, 0x9c6a40, 0x744827, 0xa87a4c]; const lump = [...Array(110)].map((_, i) => poop(clay, {col: clayC[(i * 7) % 4], p: [(i % 10 - 4.5) * 0.74, 0, 3.0 - Math.floor(i / 10) * 0.6], s: 0.44 + rnd(i) * 0.14, r: [0, rnd(i) * 6, 0]}));
  const rug = keep(blackRug(orange, 6.6, 5.6)); const sparks = [...Array(12)].map((_, i) => keep(mesh(new THREE.OctahedronGeometry(0.17, 0), 0xffffff, {parent: green, line: 3, shadow: false, glow: 0.8})));
  const hidePlant = keep(plant(orange, [0.35, 0, 2.3], 1.15));

  const film = makeFilm(st, words, {z0: 1.12, zoom: {wander: 1, pov: 1.32, rug: 1.22, hiding: 1.25, kitchen: 1, scan: 1, return: 1.1, 'whole-house-mess': 1, 'map-all': 1, bounce: 1.05, swallow: 1.05, stairs: 1.25, edge: 1.2, hundred: 1.08, night: 1.32, avoid: 1.2, slalom: 1.2, pit: 1.15}, reset: () => { ex.forEach((x) => (x.visible = false)); r.parts(0); r.root.visible = true; }});
  const {O, L, duration, shot, fx, hum, label, badge} = film, ctx = O.c;
  const end = (s) => { st.draw(s); st.vignette(); };
  const jit = (t, a = 0.012) => { r.body.position.y = a * Math.sin(t * 47); };
  const batt = (x, y, v, t, s = 1) => { const c = ctx, w = 330 * s, h = 128 * s, bl = v < 0.3 && Math.sin(t * 12) > 0; c.fillStyle = '#1b1830'; c.beginPath(); c.roundRect(x - w / 2 - 14, y - h / 2 - 14, w + 28, h + 28, 34); c.fill(); c.beginPath(); c.roundRect(x + w / 2 + 8, y - 28, 30, 56, 12); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, 22); c.fill(); c.fillStyle = v < 0.3 ? (bl ? '#ff9a9a' : '#ff4b4b') : '#35c26b'; c.beginPath(); c.roundRect(x - w / 2 + 10, y - h / 2 + 10, (w - 20) * Math.max(0.03, v), h - 20, 14); c.fill(); O.text(`${Math.round(v * 100)}%`, x, y, 84 * s); };

  /* ---------- 0 hook ---------- */
  const hookCam = [{p: [3.6, 5.4, 12.6], q: [0, 1.5, 0], fov: 33}, {p: [2.2, 3.8, 11.6], q: [0, 0.85, 0.6], fov: 34}];
  const vacIn = (t) => { r.vac.position.y = r.home.vac[1] + 2.3 * drop(t, -0.1, 0.42); const q = squash(t, 0.32, 0.22); r.vac.scale.set(1 + q * 0.5, 1 - q, 1 + q * 0.5); r.vac.rotation.z = 0.25 * drop(t, -0.1, 0.42); r.tape.forEach((g, i) => { const a = 0.55 + i * 0.28, k = clamp(spring(t, a, 2.6, 9), 0, 1.15); g.visible = k > 0.02; g.scale.setScalar(Math.max(0.01, k)); g.position.y = 0.68 + 1.6 * (1 - prog(t, a, 0.12)); }); };
  const tAnd = L(0, 'and');
  shot('hook', 0, (t) => {
    const go = ease(t, tAnd - 0.1, 1.5); r.parts(0); put(shop, lerp(-0.2, 0.2, go), 0, lerp(-0.6, 1.5, go), 0.35 - 0.3 * go, 1.15); vacIn(t); r.roll(go * 2); r.gaze(0.2, t < 0.35 ? 0.9 : 0.1); r.mood(0.3 * go); if (t > tAnd) jit(t, 0.02); r.blink(Math.max(0, 1 - Math.abs(t - 0.36) / 0.1));
    cShop.forEach((m, i) => { const x = (rnd(i) - 0.5) * 2.6, z = 1.7 + rnd(i + 5) * 1.6, front = r.root.position.z + 1.3, eaten = front > z - 0.4; m.visible = !eaten; m.position.set(x, 0.08, z); });
    st.move(...hookCam, smooth(prog(t, 0, L(1)))); end(shop);
    O.text('IF YOU BUILD A', 540, 250, 78); O.text('ROBOT VACUUM', 540, 372, 128, {color: '#FFD23F', scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2)}); badge("don't forget the dog", 540, 494, 68, 0.9, t);
  });
  fx(0.3, 'clunk', 0.9); fx(0.6, 'tape', 0.7); fx(0.88, 'tape', 0.7); fx(tAnd - 0.05, 'vacup', 0.6);

  /* ---------- 1 wall ---------- */
  const hitT = L(1, 'wall') + 0.05, WX = 3.4;
  shot('wall', L(1) - 0.05, (t) => {
    const k = prog(t, L(1) - 0.05, hitT - L(1) + 0.05), push = t > hitT, stopX = WX - 1.2 * 1.2; r.parts(0); put(yellow, lerp(-3.2, stopX, k * k * 0.6 + k * 0.4), 0, 0.6, PI / 2 - 0.5); r.roll(t * 14); const q = push ? 0.16 * Math.exp(-7 * (t - hitT)) : 0; r.body.scale.set(1 + q * 0.6, 1 + q * 0.4, 1 - q * 1.6);
    if (push) { r.body.rotation.x = -0.07 - 0.02 * Math.sin(t * 38); r.body.position.x = 0.02 * Math.sin(t * 51); } r.mood(push ? 1 : 0.2); r.gaze(0.3, 0); dust(pY, t, r.root.position.x - 1.2, 0.6, push);
    st.move({p: [-1.2, 3.8, 15], q: [0.4, 1.3, 0], fov: 34}, {p: [0.2, 3.1, 11.6], q: [1.35, 1.35, 0]}, ease(t, hitT - 0.1, 1.2), push ? 0.1 * Math.exp(-6 * (t - hitT)) : 0, t); end(yellow);
    badge('BONK!', 540, 420, 170, hitT, t, {rot: -0.06}); 
  });
  fx(hitT, 'thud', 1); fx(L(1, 'keeps'), 'strain', 0.6);

  /* ---------- 2 bump sensor ---------- */
  const tN = L(2, 'nose') - 0.05, tSw = L(2, 'switch');
  shot('nose', L(2) - 0.05, (t) => {
    r.parts(1); put(blue, 0, 0, 0, 0.45, 1.3); const d0 = drop(t, tN - 0.25, 0.3); r.bump.position.z = d0 * 3.2; r.bump.position.y = d0 * 0.6; r.springs.forEach((s) => (s.visible = t > tN - 0.05)); const j = t > tN + 0.05 ? Math.exp(-6 * (t - tN - 0.05)) * Math.cos(28 * (t - tN - 0.05)) : 0;
    // a ball bounces off the nose to show the switch
    const x = t - tSw, hitK = t > tSw ? Math.exp(-5 * x) * Math.max(0, Math.cos(16 * x)) : 0; if (t > tN + 0.05) r.squeeze(clamp(Math.abs(j) * 0.8 + hitK, 0, 1));
    const dir = [Math.sin(0.45), Math.cos(0.45)], R = 2.35, u = clamp((tSw - t) / 0.5); toyBall.visible = t > tSw - 0.5; const dist = t < tSw ? R + u * 5 : R + x * 6; toyBall.position.set(dir[0] * dist, t < tSw ? 0.6 + 1.4 * u * (1 - u) * 2 : 0.6 + Math.abs(Math.sin(x * 7)) * 1.2, dir[1] * dist); toyBall.rotation.x = t * 9;
    r.gaze(0, -0.7); r.blink(Math.max(0, 1 - Math.abs(t - tSw - 0.05) / 0.12)); st.move({p: [5.2, 4.4, 12.6], q: [0.3, 1.1, 0.4], fov: 33}, {p: [4.4, 3.2, 10.8], q: [0.4, 1.0, 0.7]}, prog(t, L(2), 2.6)); end(blue);
    badge('CLICK!', 540, 420, 140, tSw, t, {color: '#8ef06a', rot: 0.05});
  });
  fx(tN + 0.05, 'boing', 0.6); fx(tSw, 'click', 0.9);
  const tBp = L(2, 'bump'), tBk = L(2, 'back'), tTu = L(2, 'turn'), tBS = L(2, "that's");
  shot('bump', tBp - 0.45, (t) => {
    const s = 1.2, wx = 3.4 - 1.55 * s, k = clamp((t - tBp + 0.45) / 0.45), b = ease(t, tBk, 0.4), tu = ease(t, tTu, 0.45), g = Math.max(0, t - tTu - 0.4), ry = lerp(PI / 2, -0.35, tu); r.parts(1);
    put(yellow, lerp(-1.6, wx, k) - 1.5 * b - Math.sin(0.35) * 2.4 * g * 0.5, 0, -0.6 + 1.5 * g, ry, s); r.roll(t < tBp ? t * 10 : -b * 5 + g * 8); r.squeeze(t > tBp ? Math.exp(-7 * (t - tBp)) : 0); r.mood(t > tBp && t < tTu ? -0.5 : 0.2); r.blink(Math.max(0, 1 - Math.abs(t - tBp - 0.08) / 0.1));
    st.move({p: [-0.6, 8.4, 13.6], q: [0.6, 0.8, 0], fov: 34}, {p: [0, 6.2, 13.4], q: [0.3, 1.0, 0.8]}, ease(t, tBp, 2)); end(yellow);
    if (t < tBS) { const w = t < tBk - 0.05 ? ['BUMP', tBp] : t < tTu - 0.05 ? ['BACK UP', tBk] : ['TURN', tTu]; badge(w[0], 540, 400, 140, w[1], t); } label('BUMP SENSOR', tBS + 0.08, t, 400, r.bump, [0, 0.42, 1.4], 84);
  });
  fx(tBp, 'thump', 0.9); fx(tBk, 'beep', 0.4); fx(tTu, 'whirr', 0.5); fx(tBS + 0.08, 'ding', 0.55);

  /* ---------- 3-4 stairs + cliff sensors ---------- */
  const tFall = L(3, 'stairs') - 0.05;
  shot('stairs', L(3) - 0.05, (t) => {
    r.parts(1); const s = 1.05; if (t < tFall) { const k = prog(t, L(3) - 0.05, tFall - L(3) + 0.05); put(stair, lerp(-5.4, 0.1, k), 0, 0.5, PI / 2, s); r.roll(k * 9); r.mood(0.2); }
    else { const u = (t - tFall) / 0.23, i = Math.floor(u), f = u - i, x = 0.1 + (i + f) * STEP.run * 0.95, y0 = -i * STEP.rise; put(stair, x, y0 - STEP.rise * f + 2.6 * f * (1 - f) + 0.35, 0.5, PI / 2, s); r.body.position.y = 0; r.root.rotation.x = (i + f) * 1.75; r.mood(-1, 1); r.blink(0); dust(pS, t, x, 0.5, true, -0.5); pS.forEach((m) => (m.position.y += y0 - 0.8)); }
    const x = r.root.position.x, y = Math.min(0, r.root.position.y); st.move({p: [-1.4, 4.2, 17], q: [-1.6, 0.9, 0.5], fov: 34}, {p: [3.4 + x * 0.4, 1.2 + y * 0.75, 17], q: [x - 0.5, y * 0.85 + 0.4, 0.5]}, ease(t, tFall - 0.2, 0.8), t > tFall ? 0.05 : 0, t); end(stair);
    if (t > tFall) badge('NOPE NOPE NOPE', 540, 400, 104, tFall + 0.15, t, {color: '#ff6b6b', rot: -0.04});
  });
  [0, 1, 2, 3, 4].forEach((i) => fx(tFall + 0.23 * (i + 1), i % 2 ? 'clunk' : 'thump', 0.85 - i * 0.12)); fx(tFall, 'slide', 0.45);
  const tInf = L(4, 'infrared'), tLB = L(4, 'light'), tNo = L(4, 'nothing'), tCl = L(4, 'cliff'), tCS = L(4, 'those');
  shot('sensors-on', L(4, 'aim') - 0.05, (t) => {
    r.parts(2); put(green, 0, 0, 0, -0.35, 1.22); r.cliffs.forEach((g, i) => { const a = tInf - 0.3 + i * 0.16, h = drop(t, a, 0.26); g.visible = t > a; g.position.y = 0.17 + h * 1.8; const an = [-0.62, 0, 0.62][i], rr = 1.36 + h * 2.4; g.position.x = Math.sin(an) * rr; g.position.z = Math.cos(an) * rr; }); r.gaze(-0.2, -0.95); r.mood(-0.4);
    st.move({p: [-1.8, 2.5, 10.6], q: [-0.2, 1.0, 0.6], fov: 33}, {p: [-1.9, 1.5, 11], q: [-0.2, 1.35, 0.6]}, ease(t, tInf - 0.2, 0.9)); end(green);
    badge('INFRARED LIGHTS', 540, 330, 88, tInf, t, {color: '#ff9bc8'});
  });
  [0, 1, 2].forEach((i) => fx(tInf - 0.04 + i * 0.16, 'snap', 0.75)); fx(tInf + 0.5, 'beep', 0.4);
  // light goes down on the left and up on the right
  const photons = (t, swallow, gapK = 0) => pho.forEach((m, i) => { const u = (t * 1.25 + i / pho.length) % 1; m.visible = true; m.scale.setScalar(1); const y0 = 5.5; if (u < 0.5 || swallow || gapK) { const w = swallow || gapK ? u : u * 2, depth = gapK ? 13 : 5.4; m.position.set(lerp(-1.25, swallow || gapK ? -0.4 : 0, w), y0 - w * depth, 0.4); if (swallow) m.scale.setScalar(w > 0.82 ? Math.max(0.01, (1 - w) / 0.18) : 1); } else { const w = u * 2 - 1; m.position.set(lerp(0, 1.25, w), 0.1 + w * 5.4, 0.4); } });
  shot('bounce', tLB - 0.08, (t) => {
    const gone = ease(t, tNo - 0.1, 0.35); r.root.visible = false; sensor.visible = true; labFloor.visible = gone < 1; labFloor.position.set(gone * 12, -0.35, 0); photons(t, false, gone > 0.4 ? 1 : 0); st.sunAt(lab, 0, 0, 0);
    st.move({p: [1.6, 4.4, 19.5], q: [0, 3.2, 0], fov: 34}, {p: [-0.8, 4.0, 18], q: [0, 3.2, 0]}, prog(t, tLB, tCl - tLB)); end(lab);
    if (t < tNo - 0.05) { badge('LIGHT BACK', 540, 330, 100, tLB + 0.1, t, {color: '#ff9bc8'}); badge('= FLOOR', 540, 1290, 130, L(4, 'floor', 2) - 0.05, t, {color: '#8ef06a'}); } else { badge('NO LIGHT', 540, 330, 110, tNo, t, {color: '#ff6b6b'}); }
  });
  fx(tLB, 'blink', 0.5); fx(L(4, 'floor', 2), 'ding', 0.5); fx(tNo, 'whoosh', 0.5);
  shot('edge', tCl - 0.25, (t) => {
    const k = prog(t, tCl - 0.25, 0.4), x = lerp(-3.6, -1.75, 1 - (1 - k) ** 2); r.parts(2); put(stair, x, 0, 0.5, PI / 2, 1.2); r.roll(x * 3); r.body.rotation.x = 0.14 * Math.exp(-5 * Math.max(0, t - tCl - 0.12)) * (k >= 1 ? Math.cos(15 * (t - tCl - 0.12)) : 1); r.gaze(0, -1); r.mood(-1, k >= 1 ? 0.7 : 0);
    if (t > tCS) { const b = ease(t, tCS + 0.35, 0.7); r.root.position.x -= b * 0.9; }
    edgeBeams.forEach((m, i) => { const l = i % 3, u = (t * 1.1 + Math.floor(i / 3) / 7) % 1; m.visible = true; m.position.set(r.root.position.x + 1.75 + (l === 1 ? 0.05 : -0.2), 0.15 - u * (r.root.position.x > -1.9 ? 4 : 0.15), 0.5 + (l - 1) * 0.95); m.visible = r.root.position.x > -1.95 && u > 0.05 && m.position.y > -1.15 - 0 * l; });
    st.move({p: [6.4, 4.8, 13], q: [-0.4, 0.2, 0.5], fov: 34}, {p: [5.2, 3.6, 12], q: [-0.7, 0.4, 0.5]}, prog(t, tCl - 0.2, 2.4)); end(stair);
    if (t < tCS) badge('CLIFF!', 540, 400, 170, tCl, t, {color: '#ff6b6b'}); label('CLIFF SENSORS', tCS + 0.1, t, 400, r.cliffs[1], [0, 0, 0.1], 82);
  });
  fx(tCl - 0.05, 'brake', 0.7); fx(tCS + 0.1, 'ding', 0.55);

  /* ---------- 5 corner + side brush ---------- */
  const tBr = L(5, 'broom') - 0.05, tFl = L(5, 'flicks'), tSB = L(5, "that's"), CX = 3.2, CZ = -4.78;
  const spotOf = (i) => [CX - 0.25 - rnd(i) * 1.15, CZ + 0.25 + rnd(i + 9) * 1.15];
  shot('corner', L(5) - 0.05, (t) => {
    const w = Math.sin((t - L(5)) * 6.5); r.parts(2); put(pink, CX - 1.95 + 0.12 * w, 0, CZ + 2.05, 0, 1.15); r.root.rotation.y = PI * 0.76 + 0.22 * w; r.roll(t * 5); r.squeeze(0.4 + 0.4 * w); r.mood(0.8);
    cPink.forEach((m, i) => { const [x, z] = spotOf(i); m.visible = true; m.position.set(x, 0.1, z); });
    st.move({p: [0.4, 14.5, 4.6], q: [1.2, 0, -3.1], fov: 33}, {p: [0.9, 13, 2.8], q: [1.45, 0, -3.2]}, prog(t, L(5), 2.4)); end(pink);
    const p = st.px(new THREE.Vector3(CX - 0.7, 0.2, CZ + 0.7)); badge('ROUND ROBOT', 540, 300, 92, L(5, 'round'), t, {color: '#FFD23F'}); badge('SQUARE CORNER', 540, 410, 92, L(5, 'corners'), t, {color: '#ff9b9b'}); void p;
  });
  fx(L(5) + 0.1, 'thump', 0.6); fx(L(5, 'round'), 'thump', 0.5); fx(L(5, 'corners'), 'buzz', 0.5);
  shot('brush-on', L(5, 'so') - 0.05, (t) => {
    r.parts(3); put(violet, -0.25, 0, 0, 0.3, 1.2); const h = drop(t, tBr - 0.28, 0.3); r.brush.position.set(1.1 + h * 2.6, 0.13 + h * 2.2, 0.95 + h * 1.5); r.brush.visible = t > tBr - 0.28; r.brushSpin(-inCubic(clamp((t - tBr) / 1.2)) * 16); r.gaze(0.9, -0.8); st.move({p: [4, 5.6, 11.8], q: [0.4, 0.8, 0.6], fov: 33}, {p: [3.4, 4.2, 9.6], q: [0.7, 0.6, 0.9]}, ease(t, tBr - 0.2, 1)); end(violet);
  });
  fx(tBr, 'snap', 0.9); fx(tBr + 0.35, 'whirr', 0.6);
  shot('flick', tFl - 0.3, (t) => {
    r.parts(3); const ry = 2.35 - 0.62; put(pink, CX - 1.9, 0, CZ + 1.95, ry, 1.15); r.brushSpin(-t * 11); jit(t); r.mood(0.4); r.root.updateMatrixWorld(true);
    const n = r.root.localToWorld(new THREE.Vector3(0.1, 0.05, 0.9));
    cPink.forEach((m, i) => { const [x, z] = spotOf(i), a = tFl - 0.15 + (i / cPink.length) * 1.1, u = clamp((t - a) / 0.32); m.visible = u < 1; m.position.set(lerp(x, n.x, u), 0.1 + 0.9 * u * (1 - u), lerp(z, n.z, u)); });
    st.move({p: [1.6, 15.5, -0.6], q: [1.5, 0, -3.0], fov: 32}, {p: [1.3, 13.5, -0.9], q: [1.4, 0, -3.1]}, prog(t, tFl - 0.3, 3)); end(pink);
    if (t < tSB) badge('CRUMBS OUT', 540, 400, 104, L(5, 'crumbs'), t, {color: '#8ef06a'}); label('SIDE BRUSH', tSB + 0.08, t, 400, r.brush, [0, 0, 0], 88);
  });
  fx(tFl - 0.1, 'scatter', 0.7); fx(tSB + 0.08, 'ding', 0.55);

  /* ---------- 6 wander ---------- */
  const loopy = curve([[-1, 1.2], [1.2, 2.2], [1.6, 4.6], [0.2, 6.2], [-2.2, 5.0], [-2.6, 2.6], [-0.4, 1.6], [1.4, 3.4], [0.4, 5.6], [-1.8, 5.2], [-2.2, 3.0], [-0.2, 2.2], [1.0, 4.4], [-0.6, 5.8], [-2.4, 4.0], [-1.2, 1.8], [0.9, 2.6], [1.2, 5.0], [-1.0, 5.6], [-2.0, 3.4], [0.2, 2.0]], 620);
  const follow = (scene, pts, k, s = 0.42) => { const n = pts.length - 1, f = clamp(k) * n, i = Math.min(n - 1, Math.floor(f)), a = pts[i], b = pts[i + 1], u = f - i, i2 = Math.min(n, i + 6), i0 = Math.max(0, i - 2); put(scene, lerp(a[0], b[0], u), 0, lerp(a[1], b[1], u), Math.atan2(pts[i2][0] - pts[i0][0], pts[i2][1] - pts[i0][1]), s); st.sunAt(scene, 0, 0, 0); return i; };
  const grime = (F0, keepK = 0) => { F0.wipe(); F0.c.fillStyle = 'rgba(92,72,52,.38)'; F0.c.fillRect(0, 0, 1200, 1800); void keepK; };
  const erase = (F0, pts, k, w = 1.1) => { F0.c.globalCompositeOperation = 'destination-out'; F0.trail(pts, k, w, '#000'); F0.c.globalCompositeOperation = 'source-over'; };
  const flatCrumbs = (on = true, z1 = -1.6) => cFlat.forEach((m, i) => { m.visible = on; m.scale.setScalar(1.3); m.position.set(lerp(-5.5, 0.5, rnd(i)), 0.1, lerp(-6.6, z1, rnd(i + 60))); });
  const top0 = {p: [0, 30, 15.5], q: [0, 0, -0.2], fov: 38}, tSm = L(6, 'same'), tNi = L(6, 'nine'), tKi = L(6, 'kitchen');
  shot('wander', L(6) - 0.05, (t) => {
    const k = prog(t, L(6) - 0.05, tKi - L(6)); r.parts(3); follow(flatS, loopy, k); r.brushSpin(-t * 12); r.roll(t * 20); grime(F); erase(F, loopy, k); F.push(); flatCrumbs();
    st.move({p: [-0.4, 17, 14], q: [-0.4, 0, 3.4], fov: 38}, {p: [-0.2, 20, 13.5], q: [-0.2, 0, 2.6]}, prog(t, L(6), 2.6)); end(flatS);
    if (t < tSm - 0.05) badge('?', 540, 400, 200, L(6, 'lost'), t); else { badge('SAME SPOT', 540, 320, 100, tSm, t); const n = Math.min(9, 1 + Math.floor(prog(t, tSm + 0.1, tNi - tSm + 0.15) * 8.99)); O.text(`x${n}`, 540, 460, 170, {color: '#FFD23F', scale: 1 + 0.12 * Math.abs(Math.sin(t * 13))}); }
  });
  for (let i = 0; i < 8; i++) fx(tSm + 0.1 + ((tNi - tSm + 0.15) * i) / 8.99, 'tick', 0.5); fx(L(6, 'lost'), 'wobble', 0.5);
  shot('kitchen', tKi - 0.08, (t) => {
    r.root.visible = false; grime(F); erase(F, loopy, 1); F.push(); flatCrumbs(); st.sunAt(flatS, 0, 0, 0);
    st.move({p: [-2.6, 14, 6.5], q: [-2.6, 0, -3.8], fov: 36}, {p: [-2.6, 10.5, 3.4], q: [-2.6, 0, -4.4]}, ease(t, tKi - 0.05, 1.3)); end(flatS); badge('KITCHEN', 540, 340, 110, tKi, t); badge('NEVER CLEANED', 540, 460, 96, L(6, 'never') - 0.1, t, {color: '#ff6b6b'});
  });
  fx(tKi, 'whoosh', 0.45); fx(L(6, 'never'), 'buzz', 0.55);

  /* ---------- 7 lidar ---------- */
  const tLa = L(7, 'laser') - 0.1, tMe = L(7, 'measures'), tDr = L(7, 'draws'), tLi = L(7, "that's"), SX = -0.4, SZ = 2.6;
  const hits = [...Array(NR)].map((_, i) => { const a = (i / NR) * 2 * PI, d = cast(SX, SZ, a); return [SX + Math.sin(a) * d, SZ + Math.cos(a) * d, a, d]; });
  shot('lidar-on', L(7) - 0.05, (t) => {
    r.parts(4); put(blue, 0, 0, 0, 0.2, 1.3); const h = drop(t, tLa - 0.3, 0.32); r.lidar.visible = t > tLa - 0.3; r.lidar.position.y = 1.78 + h * 4; const q = squash(t, tLa + 0.02, 0.35); r.lidar.scale.set(1 + q * 0.4, 1 - q, 1 + q * 0.4); r.body.scale.y = 1 - 0.3 * q; r.gaze(0, 1); const on = L(7, 'head') - 0.1; r.lidarSpin(inCubic(clamp((t - tLa) / 1)) * 5 + Math.max(0, t - tLa - 1) * 15); void on;
    st.move({p: [3.4, 4.6, 13], q: [0, 1.5, 0], fov: 33}, {p: [2.4, 4.4, 11.2], q: [0, 1.7, 0]}, prog(t, L(7), 2)); end(blue); badge('SPINNING LASER', 540, 400, 92, tLa + 0.1, t, {color: '#ff8a8a'});
  });
  fx(tLa + 0.02, 'clunk', 0.85); fx(tLa + 0.3, 'whirr', 0.55);
  const mapPanel = (x, y, s, k, o = {}) => { // 2D floor plan drawn by the laser, k = 0..1 of the segments
    const c = ctx, w = 12.6 * s, h = 18.6 * s; c.save(); c.translate(x, y); c.fillStyle = '#1b1830'; c.beginPath(); c.roundRect(-w / 2 - 22, -h / 2 - 22, w + 44, h + 44, 40); c.fill(); c.fillStyle = o.bg || '#16335c'; c.beginPath(); c.roundRect(-w / 2 - 8, -h / 2 - 8, w + 16, h + 16, 30); c.fill();
    c.strokeStyle = 'rgba(120,190,255,.16)'; c.lineWidth = 2; for (let i = -6; i <= 6; i++) { c.beginPath(); c.moveTo(i * s, -h / 2); c.lineTo(i * s, h / 2); c.stroke(); } for (let i = -9; i <= 9; i++) { c.beginPath(); c.moveTo(-w / 2, i * s); c.lineTo(w / 2, i * s); c.stroke(); }
    const tot = SEGS.reduce((n, q) => n + Math.hypot(q[2] - q[0], q[3] - q[1]), 0); let left = tot * k; c.strokeStyle = o.col || '#8fe3ff'; c.lineWidth = s * 0.24; c.lineCap = 'round'; for (const [a, b, d, e] of SEGS) { const l = Math.hypot(d - a, e - b); if (left <= 0) break; const f = Math.min(1, left / l); c.beginPath(); c.moveTo(a * s, b * s); c.lineTo(lerp(a, d, f) * s, lerp(b, e, f) * s); c.stroke(); left -= l; }
    o.more && o.more(c, s); c.restore(); };
  const dotBot = (c, s, x, z, a, col = '#FFD23F', al = 1) => { c.save(); c.globalAlpha = al; c.translate(x * s, z * s); c.rotate(-a); c.fillStyle = '#1b1830'; c.beginPath(); c.arc(0, 0, s * 0.72, 0, 7); c.fill(); c.fillStyle = col; c.beginPath(); c.arc(0, 0, s * 0.58, 0, 7); c.fill(); c.fillStyle = '#1b1830'; c.beginPath(); c.moveTo(0, s * 0.42); c.lineTo(-s * 0.28, -s * 0.12); c.lineTo(s * 0.28, -s * 0.12); c.fill(); c.restore(); };
  shot('scan', tMe - 0.25, (t) => {
    const k = prog(t, tMe - 0.15, 1.0), n = k * NR; r.parts(4); put(flatS, SX, 0, SZ, 0.3, 0.42); st.sunAt(flatS, 0, 0, 0); r.lidarSpin(t * 15); grime(F); erase(F, loopy, 1); F.push(); flatCrumbs();
    const sp = Math.floor(t * 60) % NR; ray.forEach((m, i) => { const [x, z, a, d] = hits[i], lead = i < n; m.visible = lead && (k < 1 ? n - i < 26 : ((sp - i + NR) % NR) < 26); m.position.set((SX + x) / 2, 1.05, (SZ + z) / 2); m.rotation.y = a; m.scale.z = d; }); hitDots.forEach((m, i) => { m.visible = i < n; m.position.set(hits[i][0], 1.05, hits[i][1]); });
    const z1 = ease(t, tLi - 0.1, 0.7); st.move({p: [0, 22, 17], q: [0, 0, 1.6], fov: 38}, {p: [SX, 12, 13.5], q: [SX, 0, 2.2], fov: 36}, z1); end(flatS);
    const mk1 = ease(t, tDr - 0.2, 0.3) * (1 - z1); if (mk1 > 0.02) { ctx.save(); ctx.globalAlpha = mk1; mapPanel(800, 520, 27, prog(t, tDr - 0.1, tLi - tDr + 0.05)); ctx.restore(); }
    if (t < tDr - 0.2) badge('EVERY WALL', 540, 330, 104, tMe + 0.1, t, {color: '#ff8a8a'}); label('LIDAR', tLi + 0.08, t, 400, r.lidar, [0, 0.3, 0], 116);
  });
  fx(tMe - 0.1, 'sonar', 0.6); fx(tDr, 'scribble', 0.6); fx(tLi + 0.08, 'ding', 0.55);

  /* ---------- 8 slip + SLAM ---------- */
  const tNw = L(8, 'now'), tMa = L(8, 'so'), tSl = L(8, 'slides'), tSM = L(8, "that's"), tRe = L(8, 'really');
  shot('slip', L(8) - 0.05, (t) => {
    const x = t - L(8), s = 1.35; shag.visible = true; r.parts(4); put(green, -1.0 + x * 0.32, 0.18, 0.4, PI / 2 - 0.35, s); r.roll(t * 26); r.lidarSpin(t * 15); r.body.rotation.z = 0.03 * Math.sin(t * 21); r.body.rotation.x = -0.06 + 0.04 * Math.sin(t * 17); r.mood(1); r.brushSpin(-t * 12);
    dust(pG, t, r.root.position.x - 1.6, 0.6, true); pG.forEach((m) => { m.material.color.set(0xffc4dd); m.position.y += 0.4; });
    st.move({p: [2.8, 3.2, 13.2], q: [-0.4, 1.9, 0.2], fov: 35}, {p: [2.4, 2.4, 12], q: [-0.3, 1.9, 0.3]}, prog(t, L(8), 2)); end(green);
    const ft = Math.max(0, x) * 2.2; badge(`WHEELS SAY: ${ft.toFixed(0)} FT`, 540, 340, 88, L(8, 'wheels'), t, {color: '#ff9b9b'}); badge(`REALITY: ${(ft * 0.45).toFixed(0)} FT`, 540, 450, 88, L(8, 'slip'), t, {color: '#8ef06a'});
  });
  fx(L(8, 'wheels'), 'spinout', 0.7);
  // where the robot really is, and where it thinks it is
  const REAL = [2.6, 1.6, 1.1], scanR = [...Array(150)].map((_, i) => { const a = (i / 150) * 2 * PI, d = cast(REAL[0], REAL[1], a); return [Math.sin(a) * d, Math.cos(a) * d]; });
  const believed = (t) => { const bad = ease(t, tNw + 0.1, 0.9) * (1 - ease(t, tSl - 0.05, 0.75)); return [REAL[0] + 3.4 * bad, REAL[1] - 1.7 * bad, REAL[2] + 0.42 * bad]; };
  const drawScan = (c, s, t, al = 1) => { const [x, z, a] = believed(t), da = a - REAL[2], cs = Math.cos(da), sn = Math.sin(da); c.save(); c.globalAlpha = al; c.fillStyle = '#ff5f6b'; for (const [px, pz] of scanR) { c.beginPath(); c.arc((x + px * cs + pz * sn) * s, (z - px * sn + pz * cs) * s, s * 0.13, 0, 7); c.fill(); } c.restore(); dotBot(c, s, x, z, a); };
  const mapShot = (t) => { r.root.visible = false; st.sunAt(lab, 0, 0, 0); st.look([0, 4, 19], [0, 3, 0], 34); st.draw(lab); };
  shot('in-the-wall', tNw - 0.08, (t) => {
    mapShot(t); mapPanel(540, 880, 50 + 3 * prog(t, tNw, 2), 1, {more: (c, s) => { const [x, z, a] = believed(t); dotBot(c, s, REAL[0], REAL[1], REAL[2], '#8ef06a', 0.45 * ease(t, tNw + 0.4, 0.3)); dotBot(c, s, x, z, a); const k = clamp(spring(t, L(8, 'inside'), 2.4, 8), 0, 1.2); if (k > 0) { c.save(); c.translate(x * s, z * s); c.scale(k, k); c.strokeStyle = '#ff4b4b'; c.lineWidth = 12; c.beginPath(); c.arc(0, 0, s * 1.25, 0, 7); c.stroke(); c.restore(); } }}); st.vignette();
    badge('INSIDE THE WALL?!', 540, 270, 96, L(8, 'inside'), t, {color: '#ff6b6b'});
  });
  fx(tNw + 0.2, 'slide', 0.5); fx(L(8, 'inside'), 'buzz', 0.6);
  shot('match', tMa - 0.05, (t) => {
    mapShot(t); const ok = t > tSl + 0.7; mapPanel(540, 880, 54, 1, {bg: ok ? '#17503f' : '#16335c', more: (c, s) => drawScan(c, s, t, ease(t, tMa, 0.25))}); st.vignette();
    if (t < tSl) badge('LASER vs MAP', 540, 270, 104, L(8, 'laser') - 0.1, t, {color: '#ff9b9b'}); else badge('MATCH!', 540, 270, 150, tSl + 0.68, t, {color: '#8ef06a'});
  });
  fx(tMa + 0.1, 'sonar', 0.5); fx(tSl, 'slide', 0.55); fx(tSl + 0.7, 'ding', 0.6);
  shot('slam', tSM - 0.05, (t) => {
    r.parts(4); put(violet, 0, 0, 0, 0.12, 1.3); r.lidarSpin(t * 15); const x = t - tRe; r.gaze(0, 0); r.blink(t > tRe - 0.02 ? 0.42 : Math.max(0, 1 - Math.abs(t - tSM - 0.35) / 0.1)); r.mood(t > tRe ? 0.25 : 0); void x;
    st.move({p: [1.4, 2.8, 11.4], q: [0, 2.2, 0], fov: 35}, {p: [0.4, 2.1, 10.4], q: [0, 2.3, 0.3]}, ease(t, tSM, 1.2)); end(violet); badge('SLAM', 540, 350, 220, L(8, 'slam') - 0.05, t); badge('simultaneous localization and mapping', 540, 480, 42, L(8, 'slam') + 0.2, t, {color: '#fff'});
  });
  fx(L(8, 'slam'), 'thud', 0.9);

  /* ---------- 9 battery + dock ---------- */
  const tDi = L(9, 'dies'), tSo9 = L(9, 'so'), tFo = L(9, 'follows'), tCh = L(9, 'charger'), tAD = L(9, "that's");
  const wayHome = curve([[2.6, -3.4], [2.2, -5.4], [0.4, -5.7], [-2.6, -4.2], [-3.15, -1.6], [-2.6, 1.0], [0.4, 3.4], [1.4, 6.4], [3.2, 7.6], [4.7, 7.6]], 300);
  shot('dying', L(9) - 0.05, (t) => {
    const k = ease(t, L(9), 1.2); r.parts(4); put(flatS, 2.6 + 0.3 * k, 0, -4.2 + 0.8 * k, 0.4, 0.62); st.sunAt(flatS, 0, 0, 0); r.lidarSpin(k * 4); F.wipe(); F.push(); r.blink(0.75 * ease(t, tDi - 0.2, 0.8)); r.mood(-1); r.body.rotation.x = 0.06 * ease(t, tDi, 0.6);
    st.move({p: [0.8, 8.2, 6.5], q: [2.8, 0.5, -4.2], fov: 34}, {p: [1.4, 6, 3.4], q: [2.9, 0.6, -3.8]}, prog(t, L(9), 2)); end(flatS); batt(540, 380, lerp(0.14, 0.01, ease(t, L(9), 1.6)), t, 1.15);
  });
  fx(L(9, 'battery'), 'lowbat', 0.65); fx(tDi, 'vacdown', 0.6);
  shot('return', tSo9 - 0.05, (t) => {
    const k = smooth(prog(t, L(9, 'low') - 0.1, tFo - L(9, 'low') + 0.4)) * 0.93; r.parts(4); miniDock.visible = true; const i = follow(flatS, wayHome, k, 0.5); r.lidarSpin(t * 15); r.roll(t * 20); F.wipe(); F.c.setLineDash([30, 42]); F.trail(wayHome, 1, 0.16, '#ffffff', 0.9); F.c.setLineDash([]); F.push(); void i;
    st.move({p: [0.4, 27, 13], q: [0.2, 0, -1.4], fov: 38}, {p: [0.4, 27, 17], q: [0.2, 0, 0.6]}, prog(t, tSo9, 3)); end(flatS); const p = st.px(miniDock, [0, 0, 1.4]); O.pill('HOME', p[0] - 60, p[1] + 95, 48, {scale: clamp(spring(t, L(9, 'turns') - 0.2, 2.3, 8), 0, 1.2)}); batt(540, 300, lerp(0.2, 0.12, prog(t, tSo9, 3)), t, 0.85);
  });
  fx(L(9, 'turns'), 'whirr', 0.5);
  shot('dock', tFo - 0.05, (t) => {
    const k = prog(t, tFo, tCh - tFo + 0.1), in1 = t > tCh + 0.1, s = 1.2; homeDock.visible = true; r.parts(4); const x = lerp(4.2, -0.95, 1 - (1 - k) ** 1.6); put(violet, x, 0, 0.1 * Math.sin(k * 14) * (1 - k), -PI / 2 + 0.12 * Math.sin(k * 14) * (1 - k), s); r.roll(-x * 3); r.lidarSpin(t * (in1 ? 3 : 15)); r.squeeze(in1 ? Math.exp(-6 * (t - tCh - 0.1)) : 0); r.blink(in1 ? 0.5 + 0.4 * ease(t, tCh + 0.4, 0.5) : 0); r.mood(in1 ? 0 : 0.3);
    dBeam.forEach((m, i) => { const u = (t * 0.9 + i / dBeam.length) % 1, X = -2.4 + u * 6.4; m.visible = !in1 && X < x - 1.6; m.position.set(X, 1.25, Math.sin(i * 2.4) * u * 0.8); }); homeDock.userData.eye.scale.setScalar(1 + 0.12 * Math.sin(t * 10)); homeDock.userData.bolt.visible = in1 && Math.sin(t * 9) > -0.6;
    st.move({p: [2.6, 4.6, 14.4], q: [0.3, 1.2, 0], fov: 34}, {p: [0.2, 3.4, 13.6], q: [-1.7, 1.4, 0]}, ease(t, tFo, tCh - tFo)); end(violet);
    if (t < tCh) badge('INFRARED BEAM', 540, 400, 92, L(9, 'infrared'), t, {color: '#ff9bc8'}); if (in1) batt(800, 560, 0.1 + 0.25 * prog(t, tCh + 0.1, 2), t, 0.8); label('AUTO DOCKING', tAD + 0.08, t, 380, homeDock, [0, 1.3, 0], 84);
  });
  fx(L(9, 'infrared'), 'blink', 0.5); fx(tCh + 0.1, 'click', 0.9); fx(tAD + 0.08, 'ding', 0.6);

  /* ---------- 10 the dog ---------- */
  const tUn = L(10, 'until'), tDg = L(10, 'dog') - 0.1, tCn = L(10, 'and'), tAc = L(10, 'across');
  shot('perfect', L(10) - 0.05, (t) => {
    const x = t - L(10); r.parts(4); put(green, 0, 0.35 * Math.abs(Math.sin(x * 7)) * (x < 0.9 ? 1 : 0.4), 0, 0.2 + 0.25 * Math.sin(x * 7), 1.35); r.lidarSpin(t * 15); r.gaze(0, 0.3); r.mood(-0.1); sparks.forEach((m, i) => { const a = i * 2.4, u = (t * 1.2 + rnd(i)) % 1; m.visible = true; m.position.set(Math.cos(a) * (2.1 + rnd(i) * 0.6), 0.8 + rnd(i + 3) * 3, Math.sin(a) * 1.4 + 0.5); m.scale.setScalar(Math.sin(u * PI) * 1.3 + 0.01); m.rotation.y = t * 3; });
    st.move({p: [1, 3.2, 13], q: [0, 1.6, 0], fov: 33}, {p: [-0.4, 2.8, 11.4], q: [0, 1.6, 0]}, prog(t, L(10), 1.3)); end(green); badge('PERFECT!', 540, 400, 150, L(10, 'perfect') - 0.05, t, {color: '#8ef06a'});
  });
  fx(L(10, 'perfect'), 'ding', 0.6);
  const nightDog = (t) => { rex.visible = true; rex.position.set(0.1, 0, -1.2); rex.rotation.y = -0.75; rex.scale.setScalar(1.15); const u = rex.userData; u.tail.rotation.z = 0.5 * Math.sin(t * 9); };
  shot('night', tUn - 0.05, (t) => {
    const k = ease(t, tDg, 0.35); r.parts(4); put(night, 9, 0, 0); nightDog(t); const u = rex.userData, q = ease(t, L(10, 'accident') - 0.05, 0.4); u.head.rotation.set(0.1 * q, 0.75 * Math.sin(t * 3) * (1 - q) + 1.1 * q, 0); u.brows.forEach((b, i) => (b.rotation.z = (i ? -1 : 1) * 0.4 * q)); pile.visible = t > tDg + 0.3; pile.position.set(1.9, drop(t, tDg + 0.28, 0.25) * 1.5, 0.6); const sq = squash(t, tDg + 0.53, 0.35); pile.scale.set(1.35 * (1 + sq * 0.5), 1.35 * (1 - sq), 1.35 * (1 + sq * 0.5));
    st.move({p: [0.4, 4.2, 15.4], q: [0.3, 1.7, 0], fov: 33}, {p: [0.4, 3.4, 12.6], q: [0.3, 1.6, 0]}, prog(t, tUn, 2.4)); end(night); void k;
    const kk = clamp(spring(t, L(10, 'three') - 0.05, 2.3, 8), 0, 1.2); if (kk > 0.01) O.pill('3:00 AM', 540, 380, 110, {scale: kk, bg: '#23213a', color: '#ff5f6b'}); if (t > tDg + 0.5) badge('oops', 860, 760, 80, L(10, 'accident'), t, {rot: 0.1});
  });
  fx(L(10, 'three'), 'beep', 0.5); fx(tDg + 0.53, 'splat', 0.8); fx(L(10, 'accident') + 0.1, 'whine', 0.6);
  shot('oh-no', tCn - 0.05, (t) => {
    const k = prog(t, tCn - 0.05, tAc - tCn + 0.1), x = lerp(5.6, -2.6, k); r.parts(4); put(night, x, 0, 0.6, -PI / 2 + 0.25, 1.15); r.roll(-x * 3); r.lidarSpin(t * 15); r.brushSpin(-t * 14); r.mood(0.3); r.gaze(0, 0.2); nightDog(t); rex.position.set(0.2, 0, -2.6); rex.rotation.y = 0.35; rex.userData.head.rotation.set(0.25, clamp(x * 0.2, -0.9, 0.9), 0); rex.userData.brows.forEach((b, i) => (b.rotation.z = (i ? -1 : 1) * 0.6));
    pile.visible = x > 2.4; pile.position.set(1.0, 0, 0.7); pile.scale.setScalar(1.35); smear.forEach((m, i) => { const X = 0.9 - i * 0.42; m.visible = x + 0.9 < X; m.position.set(X, 0.03, 0.75 + 0.35 * Math.sin(i * 1.1)); });
    st.move({p: [1.8, 5.2, 14.6], q: [0.7, 1.2, 0], fov: 34}, {p: [0.2, 4.6, 13.4], q: [0, 1.2, 0]}, k); end(night); badge(t < L(10, 'cleans') ? 'NO NO NO' : 'NOOOO!', 540, 400, 140, tCn + 0.1, t, {color: '#ff6b6b', rot: 0.04 * Math.sin(t * 20)});
  });
  fx(tCn, 'vacup', 0.6); fx(L(10, 'cleans') - 0.05, 'splat', 0.9);
  const tour = curve([[4.6, 0.6], [2.4, 1.2], [1.8, 7.6], [-0.6, 7.2], [-1.0, 3.2], [-4.8, 5.2], [-5.0, 1.2], [-2.9, 0.4], [-3.2, -2.2], [-5.0, -3.2], [-3.4, -6.0], [-0.6, -6.2], [-0.4, -2.4], [-1.6, -4.6], [0.6, -5.8], [2.4, -5.4], [2.2, -8.0], [2.6, -3.0], [5.2, -2.6]], 520);
  shot('whole-house-mess', tAc - 0.08, (t) => {
    const k = 0.12 + 0.88 * outCubic(prog(t, tAc - 0.08, 1.9)); r.parts(4); follow(flatN, tour, k, 0.46); r.lidarSpin(t * 15); FN.wipe(); FN.trail(tour, k, 0.78, '#5d3517'); FN.trail(tour, k, 0.5, '#8a5429'); FN.push();
    st.move({p: [0, 26, 14], q: [0, 0, -0.6], fov: 38}, {p: [0, 30, 15.5], q: [0, 0, -0.4], fov: 38}, prog(t, tAc, 2)); end(flatN); badge('EVERYWHERE', 540, 300, 120, L(11, 'so') > t ? L(10, 'whole') : 0, t, {color: '#ff6b6b'});
  });
  fx(tAc, 'squelch', 0.75);

  /* ---------- 11 camera ---------- */
  const tCa = L(11, 'camera') - 0.05, tTe = L(11, 'and'), tOn = L(11, 'one'), tOA = L(11, "that's");
  shot('camera-on', L(11, 'give') - 0.1, (t) => {
    r.parts(5); put(shop, 0, 0, 0.4, 0.22, 1.25); const h = drop(t, tCa - 0.28, 0.3); r.cam.visible = t > tCa - 0.28; r.cam.position.set(0, 1.32 + h * 3.4, 0.78 + h * 1.2); const q = squash(t, tCa + 0.02, 0.3); r.cam.scale.set(1 + q * 0.5, 1 - q, 1 + q * 0.5); r.gaze(0, 1); r.lidarSpin(t * 15); st.move({p: [2.6, 4.2, 11.8], q: [0, 1.5, 0.3], fov: 33}, {p: [1.4, 3, 9.6], q: [0, 1.6, 0.4]}, ease(t, tCa - 0.2, 0.9)); end(shop); badge('CAMERA', 540, 400, 140, tCa + 0.05, t);
  });
  fx(tCa + 0.02, 'snap', 0.95); fx(tCa + 0.35, 'shutter', 0.55);
  const tNt = L(11, 'not');
  shot('pov', tTe - 0.05, (t) => {
    r.root.visible = false; povG.visible = true; st.sunAt(violet, 0, 0, 0); st.move({p: [0, 2.7, 9.2], q: [0, 0.8, 0], fov: 38}, {p: [0, 2.5, 7.4], q: [0, 0.75, -0.4], fov: 38}, prog(t, tTe, 1.8)); st.draw(violet);
    const c = ctx; c.fillStyle = 'rgba(10,60,50,.2)'; c.fillRect(0, 0, W, H); const L0 = 70, T = 470, R0 = 1010, B = 1340, q = 90; c.strokeStyle = '#fff'; c.lineWidth = 12; c.lineCap = 'round'; [[L0, T, 1, 1], [R0, T, -1, 1], [L0, B, 1, -1], [R0, B, -1, -1]].forEach(([X, Y, a, b]) => { c.beginPath(); c.moveTo(X + a * q, Y); c.lineTo(X, Y); c.lineTo(X, Y + b * q); c.stroke(); });
    [[povG.children[0], 'SOCK', 135, 100, tTe + 0.25, '#FFD23F', 0.25], [povG.children[1], 'CABLE', 135, 70, tTe + 0.6, '#FFD23F', 0.15], [povG.children[2], 'NOPE.', 120, 135, tNt, '#ff4b4b', 0.45]].forEach(([g, s, w, h, a, col, yy]) => { const k = clamp(spring(t, a, 2.5, 9), 0, 1.2); if (k < 0.02) return; const p = st.px(g, [s === 'SOCK' ? 0.3 : 0, yy, 0]); c.save(); c.translate(p[0], p[1]); c.scale(k, k); c.lineWidth = 20; c.strokeStyle = '#1b1830'; c.strokeRect(-w, -h, 2 * w, 2 * h); c.lineWidth = 9; c.strokeStyle = col; c.strokeRect(-w, -h, 2 * w, 2 * h); c.restore(); O.pill(s, p[0], p[1] - h - 34, 52, {scale: k, bg: col, color: col === '#ff4b4b' ? '#fff' : '#1b1830'}); });
    st.vignette(); O.text('ROBOT CAM', 540, 400, 60); if (Math.sin(t * 8) > -0.2) { c.fillStyle = '#ff4b4b'; c.beginPath(); c.arc(340, 400, 17, 0, 7); c.fill(); }
  });
  fx(tTe + 0.25, 'beep', 0.45); fx(tTe + 0.6, 'beep', 0.45); fx(tNt, 'buzz', 0.6);
  shot('hundred', tOn - 0.05, (t) => {
    r.parts(5); clay.visible = true; put(shop, 0, 0, -1.9, 0, 0.001); r.root.visible = false; const a0 = tOn + 0.05, n = 4 + 106 * ease(t, a0, L(11, 'poops') - a0 + 0.15); lump.forEach((g, i) => { g.visible = i < n; g.position.y = 0.6 * (1 - clamp((n - i) / 5)); });
    st.move({p: [0, 9.4, 9.4], q: [0, 0, 0.9], fov: 36}, {p: [0, 13.4, 11.6], q: [0, 0, -0.5], fov: 40}, ease(t, a0, L(11, 'poops') - a0 + 0.3)); end(shop); badge(`${Math.floor(clamp(n, 0, 100))}${n >= 100 ? '+' : ''}`, 540, 320, 190, a0, t); badge('FAKE POOPS', 540, 480, 110, L(11, 'fake'), t, {color: '#fff'}); if (t > L(11, 'just')) badge('(real job)', 540, 1290, 70, L(11, 'just') + 0.2, t);
  });
  for (let i = 0; i < 7; i++) fx(L(11, 'built') + i * 0.13, 'plop', 0.5);
  shot('avoid', tOA - 0.05, (t) => {
    const k = prog(t, tOA - 0.05, L(12) - tOA + 0.05), P = curve([[-3.6, -2.2], [-1.6, -0.6], [-1.5, 1.4], [0.3, 2.6], [1.0, 3.6]], 90); r.parts(5); const i = Math.min(88, Math.floor(k * 89)); put(orange, lerp(P[i][0], P[i + 1][0], k * 89 - i), 0, lerp(P[i][1], P[i + 1][1], k * 89 - i), Math.atan2(P[Math.min(89, i + 8)][0] - P[i][0], P[Math.min(89, i + 8)][1] - P[i][1]) || 0.8, 1.05); r.roll(t * 9); r.lidarSpin(t * 15); r.brushSpin(-t * 12); r.gaze(k < 0.75 ? 0.8 : 0, -0.4); r.mood(k < 0.7 ? -0.6 : 0.2);
    pile2.visible = true; pile2.position.set(1.9, 0, -0.2); pile2.scale.setScalar(1.5); st.move({p: [0.8, 7.8, 15], q: [0, 0.8, 0.8], fov: 34}, {p: [0.2, 6.6, 14.6], q: [0.1, 0.9, 1]}, k); end(orange); label('OBSTACLE AVOIDANCE', tOA + 0.08, t, 390, r.cam, [0, 0, 0.2], 72);
  });
  fx(tOA, 'whirr', 0.45); fx(tOA + 0.08, 'ding', 0.6);

  /* ---------- 12 the black rug ---------- */
  const tEx = L(12, 'except'), tRm = L(12, 'remember'), tBl = L(12, 'black', 2), tS2 = L(12, 'so'), tPi = L(12, 'bottomless');
  shot('slalom', L(12) - 0.05, (t) => {
    const k = prog(t, L(12) - 0.05, tEx - L(12) + 0.1), x = 2.2 * Math.sin(k * PI * 2.2), z = lerp(-3.4, 4.2, k); r.parts(5); put(orange, x, 0, z, Math.atan2(2.2 * 2.2 * PI * Math.cos(k * PI * 2.2), 7.6), 1.05); r.body.rotation.z = -0.12 * Math.cos(k * PI * 2.2); r.roll(t * 16); r.lidarSpin(t * 15); r.brushSpin(-t * 14); r.mood(0.9); dust(pO, t, x, z - 1.2, true, 0.2);
    pile2.visible = sockO.visible = cableO.visible = rexO.visible = true; pile2.position.set(0.1, 0, -1.4); pile2.scale.setScalar(1.2); sockO.position.set(1.9, 0, 0.6); sockO.rotation.y = 0.6; cableO.position.set(-2.4, 0, 1.6); rexO.position.set(-2.4, 0, -3); rexO.rotation.y = 0.5; rexO.userData.head.rotation.y = clamp(x * 0.25 + 0.4, -0.7, 0.9); rexO.userData.tail.rotation.z = Math.sin(t * 14) * 0.6;
    st.move({p: [0, 9.6, 16.5], q: [0, 0.6, 0], fov: 34}, {p: [0, 7.2, 16.5], q: [0, 0.9, 1]}, k); end(orange); badge('UNSTOPPABLE', 540, 390, 116, L(12, 'nothing'), t);
  });
  fx(L(12), 'vacup', 0.55); fx(L(12, 'stop'), 'whoosh', 0.6);
  const stopT = L(12, 'rug') - 0.05;
  shot('rug', tEx - 0.05, (t) => {
    const k = prog(t, tEx - 0.05, stopT - tEx + 0.05); rug.visible = true; rug.position.set(1.9, 0, 0.4); r.parts(5); const x = lerp(-5.8, -3.05, 1 - (1 - k) ** 2), q = Math.max(0, t - stopT); put(orange, x - 0.35 * ease(t, stopT + 0.25, 0.3), 0, 0.5, PI / 2 - 0.35, 1.15); r.body.rotation.x = k < 1 ? 0 : 0.16 * Math.exp(-4 * q) * Math.cos(14 * q); r.body.position.x = q > 0.3 ? 0.025 * Math.sin(t * 60) : 0; r.lidarSpin(t * 15); r.mood(k < 1 ? 0.4 : -1, k < 1 ? 0 : 0.9); r.gaze(0.2, k < 1 ? 0 : -0.7);
    st.move({p: [-0.4, 6.4, 16.5], q: [-0.4, 0.8, 0.2], fov: 35}, {p: [-0.6, 5.2, 14.5], q: [-1.3, 0.8, 0.3]}, prog(t, tEx, 1.6)); end(orange); badge('EXCEPT...', 540, 390, 130, tEx, t); 
  });
  fx(stopT - 0.05, 'brake', 0.75); fx(stopT + 0.35, 'wobble', 0.5);
  shot('recall', tRm - 0.05, (t) => {
    const b = ease(t, tRm + 0.35, 0.8); r.parts(2); put(stair, -1.75 - b * 0.8, 0, 0.5, PI / 2, 1.2); r.roll(-b * 3); r.gaze(0, -1); r.mood(-0.8, 0.5);
    edgeBeams.forEach((m, i) => { const l = i % 3, u = (t * 1.1 + Math.floor(i / 3) / 7) % 1; m.position.set(r.root.position.x + 1.75 + (l === 1 ? 0.05 : -0.2), 0.15 - u * 4, 0.5 + (l - 1) * 0.95); m.visible = r.root.position.x > -1.95 && u > 0.05 && m.position.y > -1.15; });
    st.move({p: [9.5, 1.8, 7.5], q: [-0.9, 0.5, 0.5], fov: 34}, {p: [8.4, 2.2, 8.4], q: [-1.1, 0.5, 0.5]}, prog(t, tRm, tBl - tRm)); st.draw(stair); ctx.fillStyle = 'rgba(70,40,120,0.30)'; ctx.fillRect(0, 0, 1080, 1920); st.vignette(); badge('REMEMBER?', 540, 330, 120, tRm, t);
  });
  shot('swallow', tBl - 0.06, (t) => {
    r.root.visible = false; sensor.visible = true; labRug.visible = true; photons(t, true); st.sunAt(lab, 0, 0, 0); st.move({p: [-2.2, 4.6, 19], q: [0, 3.2, 0], fov: 34}, {p: [0.6, 3.4, 16.5], q: [0, 2.9, 0]}, prog(t, tBl, tS2 - tBl)); end(lab);
    badge('BLACK EATS LIGHT', 540, 330, 96, tBl, t, {color: '#ff9bc8'}); badge('NOTHING BACK', 540, 1290, 100, L(12, 'nothing', 2), t, {color: '#ff6b6b'});
  });
  fx(tRm, 'rewind', 0.6); fx(L(12, 'swallow'), 'gulp', 0.8); fx(L(12, 'nothing', 2), 'buzz', 0.45);
  shot('pit', tS2 - 0.05, (t) => {
    r.parts(5); const sh = 0.03 * Math.sin(t * 62); put(pitS, -0.1, 0, -3.72, 0, 0.95); r.body.position.x = sh; r.lidarSpin(t * 15); r.mood(-1, 1); r.gaze(0, -1); r.body.rotation.x = 0.08 + 0.04 * Math.sin(t * 5); st.sunAt(pitS, 0, 0, 0);
    st.move({p: [0, 12.5, 11], q: [0, -0.8, -1], fov: 34}, {p: [0.5, 7.4, 8.4], q: [0, -0.7, -2], fov: 36}, ease(t, tS2, 2.2)); end(pitS); badge('BOTTOMLESS PIT', 540, 215, 100, tPi, t, {color: '#c9a4ff'});
  });
  fx(tS2 + 0.1, 'wind', 0.75); fx(tPi, 'rumble', 0.7);

  /* ---------- 13 recap + loop ---------- */
  const tTf = L(13, 'and'), tLoop = L(13, 'and', 2);
  const tidy = curve([[4.6, 0.8], [-4.8, 0.8], [-4.8, 2.4], [1.6, 2.4], [1.6, 4.4], [-4.8, 4.4], [-3.2, 0.4], [-3.2, -2.2], [-0.2, -2.4], [-0.4, -5.8], [2.2, -5.6]], 400);
  shot('map-all', L(13) - 0.05, (t) => {
    const k = prog(t, L(13) - 0.05, 1.7); r.parts(5); follow(flatS, tidy, 0.15 + 0.7 * k, 0.5); r.lidarSpin(t * 15); F.wipe(); F.c.globalAlpha = 1; F.trail(tidy, 0.15 + 0.7 * k, 1.1, '#ffffff', 0.4); F.push(); st.move({p: [3, 24, 17], q: [0, 0, 0], fov: 38}, {p: [-1, 26, 16], q: [0, 0, -0.2], fov: 38}, k); end(flatS); mapPanel(800, 480, 24, prog(t, L(13), 1.0)); badge('GENIUS.', 330, 420, 120, L(13, 'map'), t, {color: '#8ef06a'});
  });
  fx(L(13, 'map'), 'sonar', 0.5);
  shot('hiding', tTf - 0.05, (t) => {
    rug.visible = true; rug.position.set(4.6, 0, 1.2); hidePlant.visible = true; hidePlant.position.set(0.75, 0, 2.6); hidePlant.scale.setScalar(0.85); r.parts(5); const pk = 0.3 * Math.sin((t - tTf) * 4); put(orange, -0.7 + pk * 0.5, 0, 0.7, 0.75, 1.15); r.body.position.x = 0.03 * Math.sin(t * 60); r.lidarSpin(t * 15); r.mood(-1, 0.9); r.gaze(0.7, -0.2); r.blink(Math.max(0, 1 - Math.abs(t - tTf - 0.7) / 0.09));
    st.move({p: [1.0, 3.8, 14.6], q: [-0.2, 1.5, 0.6], fov: 34}, {p: [0.6, 3.2, 12.4], q: [-0.5, 1.5, 0.6]}, prog(t, tTf, 1.5)); end(orange); badge('TERRIFIED.', 540, 400, 130, L(13, 'terrified'), t, {color: '#ff6b6b'});
  });
  fx(L(13, 'terrified'), 'wobble', 0.5);
  shot('loop', tLoop - 0.05, (t) => {
    const k = smooth(prog(t, tLoop, duration - tLoop)); r.parts(0); put(shop, -0.2, 0, -0.6, 0.35, 1.15); vacIn(0); r.vac.position.y += 2.2 * (1 - k); r.gaze(0.2, 0.9); cShop.forEach((m, i) => { m.visible = true; m.position.set((rnd(i) - 0.5) * 2.6, 0.08, 1.7 + rnd(i + 5) * 1.6); });
    st.move({p: [5.4, 7, 15.5], q: [0, 1.8, 0], fov: 33}, hookCam[0], k); end(shop);
  });
  fx(tLoop, 'whoosh', 0.45);
  hum.push({name: 'vachum', a: tAnd, b: L(3), gain: 0.5}, {name: 'vachum', a: tFl - 0.3, b: tKi, gain: 0.5}, {name: 'vachum', a: L(8), b: tNw, gain: 0.5}, {name: 'vachum', a: tCn, b: L(11), gain: 0.6}, {name: 'vachum', a: tOA, b: stopT, gain: 0.5});
  void FLAT; void resample;
  return film.done();
};
