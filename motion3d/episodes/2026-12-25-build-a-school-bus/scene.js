// "If you build a school bus, don't forget to stop and listen": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, outCubic, inCubic, spring, drop, squash, noise, rnd, mesh, group, box, ball, cyl, ringGeo, arrow, flat} from '../../lib/core.js';
import {makeFilm} from '../../lib/film.js';
import {makeCamper} from '../../lib/camper.js';
import {highway, car} from '../2026-12-24-build-a-concrete-truck/sets.js';
import {makeBus, seat, carton, tracks, train, YELLOW, GRAY, FRONT, EYE, HOOD} from './bus.js';

export const build = (st, words) => {
  const PI = Math.PI;
  const road = st.scene('#3fa4ee', '#dff5ff', {horizon: 0.55, area: 14}), roadG = highway(road);
  const dawn = st.scene('#141a3c', '#c86a5a', {horizon: 0.62, area: 14, hemi: 0.45, power: 0.35, dir: [-9, 3, 7], sun: 0xffb08a}), dawnG = highway(dawn);
  const stopS = st.scene('#4bb0ee', '#e6f7ff', {horizon: 0.55, area: 16}), stopG = highway(stopS, {houses: false});
  const rail = st.scene('#5ab4ee', '#eaf7ff', {horizon: 0.55, area: 18}), railG = highway(rail, {houses: false}); tracks(rail, 14);
  const lab = st.scene('#5a4fa8', '#8f7be0', {area: 10}), labF = mesh(new THREE.PlaneGeometry(90, 60), 0x6a5fc0, {parent: lab, r: [-PI / 2, 0, 0], line: 0}); labF.material = labF.material.clone();
  const MOOD = Object.fromEntries(Object.entries({violet: ['#5a4fa8', '#8f7be0', 0x6a5fc0], teal: ['#1f6f8b', '#4fb3bf', 0x2f8a9c], sepia: ['#8a6a48', '#e6cfa0', 0xb89468], rose: ['#8a3560', '#e07a8f', 0xb04f72], blue: ['#2b4f9e', '#6fa0ea', 0x3f6cc0]}).map(([n, [a, b, f]]) => [n, {bg: st.scene(a, b).background, f}]));
  const mood = (n) => { lab.background = MOOD[n].bg; labF.material.color.set(MOOD[n].f); };

  const bus = makeBus(road);
  const ex = [], keep = (o) => { ex.push(o.root || o); return o; }, move = (o, s) => { const r = o.root || o; if (r.parent !== s) s.add(r); r.visible = true; return r; };
  const put = (s, x = 0, z = 0.4, ry = 0) => { move(bus, s); bus.root.position.set(x, 0, z); bus.root.rotation.set(0, ry, 0); st.sunAt(s, x, 1, z); };
  const KC = [[0xff6b8a, 0x35c26b], [0x3f8fe0, 0xffc53a], [0x35a58c, 0xe8483f], [0xffa52a, 0x6a4fb8], [0xe86fa8, 0x2f6fd0], [0x8f6fe0, 0xffd23f]];
  const kids = KC.map(([coat, hat]) => keep(makeCamper(road, {coat, hat})));
  const kid = (i, s, x, z, ry = 0, sc = 0.52) => { const k = kids[i], r = move(k, s); r.position.set(x, 0, z); r.rotation.set(0, ry, 0); r.scale.setScalar(sc); k.stand(); k.arms(); k.body.rotation.set(0, 0, 0); k.head.mood(0.6); k.head.gaze(0, 0); k.head.blink(0); return k; };
  const cars = [0x57b8e8, 0xe2574c, 0x35c26b, 0xe86fa8].map((c) => keep(car(road, c, [0, 0, 0])));
  const carAt = (i, s, x, z, ry) => { const r = move(cars[i], s); r.position.set(x, 0, z); r.rotation.set(0, ry, 0); r.scale.setScalar(1); return r; };
  // seats diorama, carton, extras
  const cabin = keep(group(lab)); const rows = [...Array(4)].map((_, i) => [1, -1].map((s) => seat(cabin, [-2.4 + i * 1.45, 0, s * 0.75], s > 0 ? 0x3f6cc0 : 0x2f8a9c)));
  mesh(box(6.8, 0.12, 3.4, 0.04), 0x4a4668, {parent: cabin, p: [-0.3, -0.05, 0], line: 3});
  const cart = keep(carton(lab, [0, 0, 0]));
  const zone = keep(mesh(new THREE.PlaneGeometry(3.0, 2.6), 0xff4b4b, {parent: road, opacity: 0.45, line: 0, r: [-PI / 2, 0, 0]}));
  const green = keep(mesh(new THREE.PlaneGeometry(10.6, 2.4), 0x35c26b, {parent: rail, opacity: 0.45, line: 0, r: [-PI / 2, 0, 0], p: [3.7, 0.03, 0.4]}));
  const sightM = flat(0xffd23f, 0.95), sight = [0, 1].map(() => keep(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 8), sightM)));
  const beam = (m, s, a, b) => { if (m.parent !== s) s.add(m); m.visible = true; const A = new THREE.Vector3(...a), D = new THREE.Vector3(...b).sub(A), l = D.length(); m.position.copy(A).addScaledVector(D, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); m.scale.set(1, l, 1); };
  const trn = keep(train(rail));
  const rings = [...Array(4)].map(() => keep(mesh(ringGeo(1, 0.05, 40), 0xffffff, {parent: rail, line: 0, shadow: false, glow: 0.8})));
  const puffs = [...Array(10)].map((_, i) => keep(mesh(ball(0.35, 14, 10), YELLOW, {parent: road, line: 3, shadow: false})));

  const ZOOM = {hook: 1.45, box: 1.35, early: 1.3, dawn: 1.3, paint: 1.3, y1939: 1.3, easy: 1.3, zoom: 1.35, arm: 1.5, legal: 1.75, front: 1.2, hidden: 1.15, mirrors: 1.15, cross: 1.2, gate: 1.2, belts: 1.2, crash: 1.2, carton: 1.2, compart: 1.25, tracks: 1.35, train: 1.35, stopz: 1.35, listen: 1.25, quiet: 1.25, nosight: 1.35, safer: 1.35, end: 1.45};
  const F = makeFilm(st, words, {zoom: ZOOM, reset: () => { ex.forEach((x) => (x.visible = false)); bus.root.visible = true; bus.parts(4); bus.root.scale.setScalar(1); bus.body.position.set(0, 0, 0); bus.body.rotation.set(0, 0, 0); }});
  const {O, L, duration, shot, fx, hum, label, badge} = F, end = (s) => { st.draw(s); st.vignette(); }, mv = (a, b, u, sh = 0, t = 0) => st.move({fov: 30, ...a}, {fov: 30, ...b}, u, sh, t);
  const drive = (G, t, v = 8) => { G.userData.scroll(t * v); bus.roll(t * v); bus.body.position.y = 0.03 * Math.abs(noise(t * 6)); };

  /* ---------- 0 thirty seats in a box ---------- */
  const t0h = L(0, 'and');
  shot('hook', 0, (t) => { mood('violet'); bus.parts(0); put(lab, 0, 0, 0.5); bus.root.rotation.y = 0.55 + 0.15 * t; move(cabin, lab).position.set(-0.4, 6 * drop(t, 0.5, 0.45) + 0.9, 0); cabin.rotation.y = bus.root.rotation.y; cabin.visible = t < 1.0; const q = squash(t, 1.05, 0.07); bus.body.scale.set(1 + q * 0.3, 1 - q, 1); mv({p: [11, 7.2, 21], q: [0, 1.8, 0]}, {p: [10, 6.6, 19.5], q: [0, 1.8, 0]}, smooth(prog(t, 0, t0h))); end(lab); O.text('IF YOU BUILD A', 540, 225, 76); O.text('SCHOOL BUS', 540, 345, 132, {color: '#FFD23F', scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2)}); badge("don't forget to listen", 540, 465, 70, 0.7, t, {color: '#8fe3ff'}); if (t > 1.1) badge('30 SEATS', 540, 1180, 90, 1.1, t, {color: '#ffffff'}); });
  fx(1.05, 'thud', 0.8);
  shot('box', t0h - 0.05, (t) => { bus.parts(0); put(road); drive(roadG, t, 7); mv({p: [11, 3.2, 13], q: [0.6, 1.6, 0]}, {p: [9.6, 2.8, 12], q: [0.8, 1.6, 0]}, prog(t, t0h, 1.5)); end(road); badge('A SCHOOL BUS!', 540, 390, 104, L(0, 'school') - 0.1, t, {color: '#8ff07a'}); });
  fx(t0h, 'rumble', 0.5);

  /* ---------- 1 yellow ---------- */
  const t1 = L(1), t1d = L(1, 'and'), t1s = L(1, 'so'), t1y = L(1, 'in'), t1b = L(1, 'because');
  shot('early', t1 - 0.05, (t) => { bus.parts(0); put(dawn, -3); drive(dawnG, t, 6); mv({p: [12, 3.6, 16], q: [0, 1.6, 0]}, {p: [11, 3.2, 15], q: [0, 1.6, 0]}, prog(t, t1, 1.6)); end(dawn); badge('6:45 AM', 540, 390, 120, t1 + 0.3, t, {color: '#ffd9a0'}); });
  shot('dawn', t1d - 0.05, (t) => { bus.parts(0); put(dawn, -1); drive(dawnG, t, 6); const k = carAt(0, dawn, 9 - (t - t1d) * 3, -1.75, PI); mv({p: [-4, 2.2, 15], q: [4, 1.6, 0]}, {p: [-3.4, 2.0, 14], q: [4, 1.6, 0]}, prog(t, t1d, 2.4)); end(dawn); badge('WHERE IS IT?', 540, 390, 104, L(1, 'disappears') - 0.1, t, {color: '#cfc8ff'}); });
  fx(L(1, 'disappears'), 'whoosh', 0.5);
  shot('paint', t1s - 0.05, (t) => { mood('blue'); put(lab, 0, 0); bus.parts(0); const u = ease(t, L(1, 'yellow') - 0.2, 0.7); bus.paint(u); bus.rails.visible = bus.signF.visible = t > L(1, 'black'); bus.root.rotation.y = 0.5 + 0.12 * (t - t1s); puffs.forEach((m, i) => { m.visible = u > 0.02 && u < 0.98; if (m.parent !== lab) lab.add(m); m.position.set(-4.5 + u * 10 + (rnd(i) - 0.5), 1.2 + rnd(i + 3) * 2.4, 1.4); m.scale.setScalar(0.5 + rnd(i + 7)); }); mv({p: [9, 4.2, 16], q: [0, 1.8, 0]}, {p: [8, 3.8, 15], q: [0, 1.8, 0]}, prog(t, t1s, 2.6)); end(lab); badge('YELLOW', 540, 390, 130, L(1, 'yellow'), t, {color: '#FFD23F'}); if (t > L(1, 'black')) label('BLACK LETTERS', L(1, 'black'), t, 1180, bus.signF, [0, 0, 0], 66); });
  fx(L(1, 'yellow') - 0.1, 'spray', 0.7);
  shot('y1939', t1y - 0.05, (t) => { mood('sepia'); put(lab, 0, 0); bus.parts(1); bus.root.rotation.y = 0.9 + 0.25 * (t - t1y); mv({p: [0, 4.6, 19], q: [0, 1.8, 0]}, {p: [0, 4.2, 17.4], q: [0, 1.8, 0]}, prog(t, t1y, 3.5)); end(lab); badge('1939', 540, 390, 150, t1y + 0.1, t, {color: '#ffe7a8'}); badge('school officials chose it', 540, 520, 62, L(1, 'officials'), t, {color: '#ffffff'}); });
  fx(t1y + 0.1, 'stamp', 0.7);
  shot('easy', t1b - 0.05, (t) => { bus.parts(1); put(dawn, -1); drive(dawnG, t, 6); carAt(0, dawn, 9 - (t - t1b) * 3, -1.75, PI); mv({p: [-4, 2.2, 15], q: [4, 1.6, 0]}, {p: [-3.2, 2.0, 13.8], q: [4, 1.6, 0]}, prog(t, t1b, 3)); end(dawn); badge('THERE IT IS', 540, 390, 104, L(1, 'easiest'), t, {color: '#FFD23F'}); });
  fx(L(1, 'easiest'), 'ding', 0.6);

  /* ---------- 2 stop arm ---------- */
  const t2 = L(2), t2s = L(2, 'so'), t2l = L(2, 'in');
  const stopScene = (t, k, n = 2, ry = 0) => { const m = ry ? -1 : 1; bus.parts(n); put(stopS, 0, 0.4, ry); stopG.userData.scroll(0); bus.stopArm(k); bus.flash(k > 0.5 ? t : -1); bus.doors(1); const a = kid(0, stopS, m * 3.9, m * 2.0 + (ry ? 0.8 : 0), 0.2 + ry), b = kid(1, stopS, m * 2.7, m * 2.6 + (ry ? 0.8 : 0), -0.4 + ry); a.walk(t * 8, 0.4); };
  shot('zoom', t2 - 0.05, (t) => { stopScene(t, 0, 1); for (let i = 0; i < 2; i++) carAt(i, stopS, 14 - ((t - t2) * 16 + i * 14) % 30, -1.75, PI); mv({p: [10, 4.8, 15], q: [1, 1.2, 0]}, {p: [9, 4.4, 14], q: [1, 1.2, 0]}, prog(t, t2, 2.5)); end(stopS); badge('ZOOM!', 540, 390, 130, L(2, 'zooming') - 0.05, t, {color: '#ff9a90'}); });
  fx(L(2, 'zooming') - 0.2, 'carpass', 0.7);
  shot('arm', t2s - 0.05, (t) => { stopScene(t, ease(t, L(2, 'swings') - 0.1, 0.5), 2, PI); mv({p: [-12, 3.6, 8.5], q: [-2.6, 2.0, 1.2]}, {p: [-11, 3.3, 7.8], q: [-2.8, 2.0, 1.2]}, prog(t, t2s, 3)); end(stopS); label('STOP ARM', L(2, "that's"), t, 520, bus.oct, [0, 0, 0], 84); });
  fx(L(2, 'swings'), 'clunk', 0.8); fx(L(2, 'swings') + 0.6, 'beep', 0.4);
  shot('legal', t2l - 0.05, (t) => { stopScene(t, 1); const s1 = Math.max(7.6, 20 - (t - t2l) * 14), s2 = Math.min(-7.4, -20 + (t - t2l) * 14); carAt(0, stopS, s1, -1.75, PI); carAt(1, stopS, s2, 0.6, 0); mv({p: [0, 19, 21], q: [0, 0, 0]}, {p: [0, 18, 19.6], q: [0, 0, 0]}, prog(t, t2l, 2)); end(stopS); badge('EVERY STATE:', 540, 380, 86, L(2, 'every'), t, {color: '#ffffff'}); badge("DON'T PASS", 540, 480, 110, L(2, 'passing'), t, {color: '#ff9a90'}); });
  fx(L(2, 'passing'), 'brake', 0.6);

  /* ---------- 3 the front, mirrors ---------- */
  const t3 = L(3), t3h = L(3, 'a'), t3s = L(3, 'so');
  const front = (t, n, kx = 6.5) => { bus.parts(n); put(road, 0, 0); roadG.userData.scroll(0); zone.visible = true; if (zone.parent !== road) road.add(zone); zone.position.set(FRONT + 1.55, 0.03, 0); const k = kid(2, road, kx, 0.1, -PI / 2, 0.5); return k; };
  shot('front', t3 - 0.05, (t) => { front(t, 2, 6.4).head.mood(0.3); zone.material.opacity = 0.25 + 0.25 * Math.abs(Math.sin(t * 4)); mv({p: [14, 7, 9], q: [5, 0.5, 0]}, {p: [13, 6.2, 8.4], q: [5.5, 0.5, 0]}, prog(t, t3, 2.5)); end(road); label('DANGER ZONE', L(3, 'bumper'), t, 420, zone, [0, 0, 0], 78); });
  fx(L(3, 'deadliest'), 'beep', 0.5);
  shot('hidden', t3h - 0.05, (t) => { const k = front(t, 2, 6.4); const g = EYE, tip = [HOOD[0], HOOD[1], -0.2]; const far = [HOOD[0] + (HOOD[1] / (g[1] - HOOD[1])) * (HOOD[0] - g[0]), 0, -0.05 + 0.15]; beam(sight[0], road, g, far.map((v, i) => i === 0 ? v : i === 1 ? v + 0.02 : v)); k.head.mood(-0.2); mv({p: [5.5, 3.2, 11], q: [5.8, 1.4, 0]}, {p: [5.6, 3.0, 9.8], q: [6, 1.3, 0]}, prog(t, t3h, 2.4)); end(road); badge('HIDDEN', 540, 390, 130, L(3, 'hidden'), t, {color: '#ff9a90'}); O.mark(false, 540, 520, 46, clamp(spring(t, L(3, 'driver'), 2.4, 8), 0, 1.2)); });
  fx(L(3, 'hidden'), 'buzz', 0.5);
  shot('mirrors', t3s - 0.05, (t) => { const k = front(t, 2, 6.4); bus.mirrors.forEach((m, i) => { const q = clamp(spring(t, L(3, 'mirrors') - 0.2 + i * 0.15, 2.3, 8), 0, 1.2); m.visible = q > 0.02; m.scale.setScalar(Math.max(0.01, q)); }); if (t > L(3, 'those')) { const m = bus.mirrors[1].localToWorld(new THREE.Vector3(0.4, 0.75, -0.2)); beam(sight[0], road, EYE, [m.x, m.y, m.z]); beam(sight[1], road, [m.x, m.y, m.z], [6.4, 0.6, 0.1]); } mv({p: [10.5, 5.4, -9], q: [4.8, 1.6, 0]}, {p: [9.6, 4.9, -8], q: [5.0, 1.6, 0]}, prog(t, t3s, 3.4)); end(road); label('CROSSVIEW MIRRORS', L(3, 'those'), t, 420, bus.mirrors[1], [0.3, 0.75, -0.2], 70); });
  fx(L(3, 'mirrors') - 0.15, 'pop', 0.6); fx(L(3, 'mirrors') + 0.05, 'pop', 0.6); fx(L(3, 'those'), 'ding', 0.5);

  /* ---------- 4 crossing arm ---------- */
  const t4 = L(4), t4s = L(4, 'so'), t4t = L(4, "that's");
  shot('gate', t4 - 0.05, (t) => { front(t, 4, 9.2); bus.crossArm(ease(t, L(4, 'swings') - 0.1, 0.7)); bus.flash(t); mv({p: [12, 6, 10], q: [5.8, 0.6, 0]}, {p: [11, 5.4, 9.2], q: [6.2, 0.6, 0]}, prog(t, t4, 2)); end(road); });
  fx(L(4, 'swings'), 'clunk', 0.7);
  shot('cross', t4s - 0.05, (t) => { const u = prog(t, t4s, 2.6), path = [[3.6, 2.2], [7.0, 2.2], [8.3, 1.2], [8.3, -2.4]], f = u * 3, i = Math.min(2, Math.floor(f)), w = f - i, x = lerp(path[i][0], path[i + 1][0], w), z = lerp(path[i][1], path[i + 1][1], w); bus.parts(4); put(road, 0, 0); zone.visible = false; bus.crossArm(1); bus.flash(t); const k = kid(2, road, x, z, Math.atan2(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1])); k.walk(t * 9, 0.5); if (t > L(4, 'see') - 0.1) { beam(sight[0], road, EYE, [x, 1.05, z]); } mv({p: [5.6, 3.3, 10.5], q: [6.2, 1.2, 0]}, {p: [5.8, 3.1, 9.6], q: [6.4, 1.1, 0]}, prog(t, t4s, 3)); end(road); if (t > L(4, 'see')) O.mark(true, 540, 440, 46, clamp(spring(t, L(4, 'see'), 2.4, 8), 0, 1.2)); });
  fx(L(4, 'see'), 'ding', 0.5);
  shot('xarm', t4t - 0.05, (t) => { bus.parts(4); put(road, 0, 0); bus.crossArm(1); bus.flash(t); mv({p: [9.4, 2.4, 5.6], q: [6.4, 1.0, 0.8]}, {p: [9.0, 2.2, 5.0], q: [6.4, 1.0, 0.8]}, prog(t, t4t, 1.2)); end(road); label('CROSSING ARM', t4t + 0.05, t, 420, bus.cross, [1.6, 0.1, 0], 80); });
  fx(t4t + 0.05, 'ding', 0.5);

  /* ---------- 5 compartmentalization ---------- */
  const t5 = L(5), t5s = L(5, 'so'), t5b = L(5, 'because'), t5l = L(5, 'like'), t5t = L(5, "that's");
  const seated = (n = 6) => { for (let i = 0; i < n; i++) { const r = Math.floor(i / 2), s = i % 2 ? -1 : 1, k = kid(i, lab, -2.25 + (r + 1) * 1.45 - 1.45 + 0.05, s * 0.75, PI / 2, 0.5); k.root.position.y = 0.38; k.legs.forEach((l) => (l.rotation.x = -1.3)); } };
  shot('belts', t5 - 0.05, (t) => { mood('teal'); bus.root.visible = false; move(cabin, lab).position.set(0, 0, 0); cabin.rotation.set(0, 0, 0); seated(); mv({p: [5, 6.5, 8], q: [-0.4, 0.8, 0]}, {p: [4.4, 6, 7.2], q: [-0.4, 0.8, 0]}, prog(t, t5, 2)); end(lab); badge('NO SEAT BELTS?', 540, 400, 104, L(5, 'no'), t, {color: '#ff9a90'}); });
  shot('crash', t5s - 0.05, (t) => { mood('rose'); bus.root.visible = false; move(cabin, lab).position.set(0, 0, 0); cabin.rotation.set(0, 0, 0); seated(); const c = L(5, 'crash') + 0.05, a = t - c, lurch = a > 0 ? 0.32 * Math.sin(clamp(a / 0.5) * PI) : 0; kids.forEach((k) => { k.root.position.x += lurch; k.body.rotation.z = -lurch * 0.8; k.head.mood(-0.5, 0.4); }); cabin.position.x = a > 0 ? -0.15 * Math.exp(-a * 5) * Math.sin(a * 30) : 0; mv({p: [0.5, 2.6, 9.5], q: [-0.2, 1.0, 0]}, {p: [0.4, 2.5, 8.8], q: [-0.2, 1.0, 0]}, prog(t, t5s, 2.5), a > 0 && a < 0.4 ? 0.08 : 0, t); end(lab); badge('CRASH!', 540, 400, 130, c, t, {color: '#ff9a90'}); });
  fx(L(5, 'crash') + 0.05, 'crunch', 0.8);
  shot('padded', t5b - 0.05, (t) => { mood('teal'); bus.root.visible = false; move(cabin, lab).position.set(0, 0, 0); cabin.rotation.set(0, 0, 0); seated(); rows.flat().forEach((s, i) => { const q = 1 + 0.12 * Math.max(0, Math.sin((t - L(5, 'tall') - (i % 4) * 0.08) * 8)) * Math.exp(-Math.max(0, t - L(5, 'tall')) * 2); s.userData.back.scale.set(1, q, 1); }); mv({p: [6, 3.2, 6.5], q: [-0.5, 1.0, 0]}, {p: [5.4, 3.0, 5.6], q: [-0.5, 1.0, 0]}, prog(t, t5b, 3)); end(lab); const w = t < L(5, 'padded') - 0.1 ? 'TALL' : t < L(5, 'packed') - 0.1 ? 'PADDED' : 'CLOSE'; badge(w, 540, 400, 130, L(5, w === 'TALL' ? 'tall' : w === 'PADDED' ? 'padded' : 'packed') - 0.1, t, {color: '#8ff07a'}); });
  for (const w of ['tall', 'padded', 'packed']) fx(L(5, w), 'pop', 0.6);
  shot('carton', t5l - 0.05, (t) => { mood('violet'); bus.root.visible = false; move(cart, lab).position.set(0, 0.3, 0); cart.rotation.y = 0.4 + 0.2 * (t - t5l); mv({p: [0, 3.2, 5.6], q: [0, 0.5, 0]}, {p: [0, 3.0, 5.0], q: [0, 0.5, 0]}, prog(t, t5l, 1.8)); end(lab); });
  fx(L(5, 'eggs'), 'boing', 0.4);
  shot('compart', t5t - 0.05, (t) => { mood('teal'); bus.root.visible = false; move(cabin, lab).position.set(0, 0, 0); cabin.rotation.set(0, 0, 0); seated(); mv({p: [0, 9, 0.01], q: [-0.4, 0, 0]}, {p: [0, 8.4, 0.01], q: [-0.4, 0, 0]}, prog(t, t5t, 1.6)); end(lab); badge('COMPART-', 540, 380, 110, t5t + 0.1, t, {color: '#FFD23F'}); badge('MENTALIZATION', 540, 490, 100, t5t + 0.25, t, {color: '#FFD23F'}); });
  fx(t5t + 0.1, 'ding', 0.6);

  /* ---------- 6 railroad ---------- */
  const t6 = L(6), t6a = L(6, 'and'), t6s = L(6, 'so');
  const railBus = (t, x = 1.2, n = 4) => { bus.parts(n); put(rail, x, 0.4); railG.userData.scroll(0); };
  shot('tracks', t6 - 0.05, (t) => { railBus(t, lerp(-6, -2, outCubic(prog(t, t6, 1.8)))); bus.roll(t * 3); mv({p: [-8, 5, 16], q: [6, 1.2, 0]}, {p: [-7, 4.6, 15], q: [7, 1.2, 0]}, prog(t, t6, 1.8)); end(rail); badge('RAILROAD TRACKS', 540, 400, 92, L(6, 'railroad'), t, {color: '#FFD23F'}); });
  shot('train', t6a - 0.05, (t) => { railBus(t, -2); trn.visible = true; trn.position.set(14, 0, -40 + (t - t6a) * 26); mv({p: [2, 3, 15], q: [14, 2.2, 0]}, {p: [3, 3, 14], q: [14, 2.2, 0]}, prog(t, t6a, 2.2)); end(rail); badge("CAN'T STOP", 540, 400, 120, L(6, 'stop'), t, {color: '#ff9a90'}); });
  fx(t6a, 'trainhorn', 0.8); hum.push({name: 'train', a: t6a, b: t6s + 0.4, gain: 0.6});
  shot('stopz', t6s - 0.05, (t) => { const x = lerp(-2, 1.2, outCubic(prog(t, t6s, 0.9))); railBus(t, x); bus.roll(x * 1.0); bus.body.rotation.z = -0.02 * Math.exp(-Math.max(0, t - t6s - 0.9) * 6) * (t > t6s + 0.9 ? 1 : 0); bus.flash(t); green.visible = t > L(6, 'between') - 0.1; mv({p: [6, 15, 16], q: [7, 0, 0]}, {p: [6, 14.5, 15.4], q: [7, 0, 0]}, prog(t, t6s, 3)); end(rail); badge('15-50 FEET', 540, 400, 120, L(6, 'between'), t, {color: '#8ff07a'}); badge('from the rails', 540, 510, 66, L(6, 'from'), t, {color: '#ffffff'}); });
  fx(t6s + 0.1, 'brake', 0.6);

  /* ---------- 7 listen ---------- */
  const t7 = L(7), t7a = L(7, 'asks'), t7e = L(7, 'even');
  const waves = (t, k) => rings.forEach((r, i) => { const u = (t * 0.7 + i / 4) % 1; r.visible = k; if (r.parent !== rail) rail.add(r); r.position.set(5.2, 2.2, 1.8); r.rotation.set(0, PI / 2, 0); r.scale.setScalar(0.4 + u * 2.6); r.material.opacity = 1 - u; r.material.transparent = true; });
  shot('listen', t7 - 0.05, (t) => { railBus(t, 1.2); bus.flash(t); bus.doors(ease(t, L(7, 'opens') - 0.1, 0.5)); bus.dwin.position.y = 2.5 - 0.55 * ease(t, L(7, 'window') - 0.1, 0.5); mv({p: [9, 3.4, 12], q: [3.8, 2.0, 0]}, {p: [8.2, 3.1, 11], q: [3.8, 2.0, 0]}, prog(t, t7, 2.2)); end(rail); const w = t < L(7, 'window') - 0.1 ? 'DOOR OPEN' : t < L(7, 'turns') - 0.1 ? 'WINDOW DOWN' : 'RADIO OFF'; badge(w, 540, 400, 104, w === 'DOOR OPEN' ? L(7, 'opens') : w === 'WINDOW DOWN' ? L(7, 'window') : L(7, 'turns'), t, {color: '#8fe3ff'}); });
  fx(L(7, 'opens'), 'hiss', 0.6); fx(L(7, 'turns') + 0.2, 'click', 0.6);
  shot('quiet', t7a - 0.05, (t) => { railBus(t, 1.2); bus.flash(t); bus.doors(1); waves(t, t > L(7, 'listens') - 0.1); mv({p: [7, 2.6, 9], q: [6, 2.0, 0]}, {p: [6.6, 2.5, 8.4], q: [6.5, 2.0, 0]}, prog(t, t7a, 1.8)); end(rail); badge(t < L(7, 'listens') - 0.1 ? 'SHHH...' : 'LISTEN', 540, 400, 130, t < L(7, 'listens') - 0.1 ? L(7, 'quiet') - 0.2 : L(7, 'listens'), t, {color: '#ffffff'}); });
  shot('nosight', t7e - 0.05, (t) => { railBus(t, 1.2); bus.doors(1); mv({p: [16, 6, 18], q: [14, 1, -4]}, {p: [15.4, 5.6, 17], q: [14, 1, -6]}, prog(t, t7e, 1.6)); end(rail); badge('STILL STOP', 540, 400, 120, L(7, 'no') - 0.1, t, {color: '#FFD23F'}); });

  /* ---------- 8 safer, loop ---------- */
  const t8 = L(8), t8n = L(8, 'not');
  shot('safer', t8 - 0.05, (t) => { bus.parts(4); put(road); drive(roadG, t, 8); kids.slice(0, 1).forEach(() => 0); mv({p: [12, 3.4, 13], q: [0.6, 1.8, 0]}, {p: [10.6, 3.0, 12.2], q: [0.8, 1.8, 0]}, prog(t, t8, 4)); end(road); badge('~8x SAFER', 540, 400, 130, L(8, 'eight') - 0.1, t, {color: '#8ff07a'}); badge('than a car (NHTSA)', 540, 520, 62, L(8, 'car') - 0.2, t, {color: '#ffffff'}); });
  fx(L(8, 'safer'), 'ding', 0.6);
  shot('end', t8n - 0.05, (t) => { mood('violet'); bus.parts(4); put(lab, 0, 0); bus.root.rotation.y = 0.55 + 0.15 * (t - t8n); mv({p: [11, 7.2, 21], q: [0, 1.8, 0]}, {p: [11, 7.2, 21], q: [0, 1.8, 0]}, 0); end(lab); });
  hum.push({name: 'musicA', a: 0, b: duration, gain: 1});
  return F.done();
};
