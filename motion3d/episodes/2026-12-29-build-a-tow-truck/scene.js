// "If you build a tow truck, don't forget to move over": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, ease, outCubic, spring, drop, noise, rnd, mesh, group, box, ball, cyl, flat} from '../../lib/core.js';
import {makeFilm} from '../../lib/film.js';
import {makeCamper} from '../../lib/camper.js';
import {highway} from '../2026-12-24-build-a-concrete-truck/sets.js';
import {makeTow, tiltCar, bigRig, oldCar, drivetrain, rope} from './tow.js';

export const build = (st, words) => {
  const PI = Math.PI;
  const road = st.scene('#3fa4ee', '#dff5ff', {horizon: 0.55, area: 16}), roadG = highway(road);
  const wreck = st.scene('#4bb0ee', '#e6f7ff', {horizon: 0.55, area: 20}), wreckG = highway(wreck, {houses: false});
  const dusk = st.scene('#1b2350', '#d9826a', {horizon: 0.6, area: 18, hemi: 0.7, power: 0.8, dir: [-8, 5, 7], sun: 0xffc09a}), duskG = highway(dusk);
  const old = st.scene('#7a5a3c', '#e8d2a4', {horizon: 0.6, area: 14, sun: 0xffe2b0});
  mesh(new THREE.PlaneGeometry(120, 90), 0xc9a877, {parent: old, r: [-PI / 2, 0, 0], p: [0, 0, -20], line: 0});
  mesh(new THREE.PlaneGeometry(120, 2.2), 0xb39062, {parent: old, r: [-PI / 2, 0, 0], p: [0, 0.01, 0], line: 0});
  const ditch = mesh(box(5, 1.2, 4, 0.2), 0x6f5236, {parent: old, p: [-7.2, -0.55, 0.3], line: 0}); mesh(new THREE.PlaneGeometry(4.6, 3.6), 0x5a4128, {parent: old, r: [-PI / 2, 0, 0], p: [-7.2, 0.06, 0.3], line: 0});
  for (let i = 0; i < 7; i++) mesh(ball(0.5 + rnd(i) * 0.4, 12, 8), 0x8a9a4a, {parent: old, p: [-9.8 + i * 1.0, 0.1, -1.9 + rnd(i + 2) * 0.4], s: [1, 0.6, 1], line: 3});
  const lab = st.scene('#5a4fa8', '#8f7be0', {area: 10}), labF = mesh(new THREE.PlaneGeometry(90, 60), 0x6a5fc0, {parent: lab, r: [-PI / 2, 0, 0], line: 0}); labF.material = labF.material.clone();
  const MOOD = Object.fromEntries(Object.entries({violet: ['#5a4fa8', '#8f7be0', 0x6a5fc0], teal: ['#1f6f8b', '#4fb3bf', 0x2f8a9c], sepia: ['#8a6a48', '#e6cfa0', 0xb89468], rose: ['#8a3560', '#e07a8f', 0xb04f72], blue: ['#2b4f9e', '#6fa0ea', 0x3f6cc0]}).map(([n, [a, b, f]]) => [n, {bg: st.scene(a, b).background, f}]));
  const mood = (n) => { lab.background = MOOD[n].bg; labF.material.color.set(MOOD[n].f); };

  const tow = makeTow(road), tr = tow.root;
  const ex = [], keep = (o) => { ex.push(o.root || o); return o; }, move = (o, s) => { const r = o.root || o; if (r.parent !== s) s.add(r); r.visible = true; return r; };
  const put = (s, x = 0, z = 0.4, ry = 0) => { move(tow, s); tr.position.set(x, 0, z); tr.rotation.set(0, ry, 0); st.sunAt(s, x - 2, 1, z); };
  const cars = [0x57b8e8, 0x35c26b, 0xe86fa8, 0xffc53a, 0x8f6fe0].map((c) => keep(tiltCar(road, c)));
  const carAt = (i, s, x, z, ry = 0, a = 0) => { const c = cars[i], r = move(c, s); r.position.set(x, 0, z); r.rotation.set(0, ry, 0); c.tilt(a); return c; };
  const rig = keep(bigRig(wreck));
  const oc = keep(oldCar(old)), fc = keep(tiltCar(old, 0x3a3550)), ochain = keep(rope(0.04));
  const guy = keep(makeCamper(old, {coat: 0x6a5f8a, hat: 0x3a2a1a}));
  const op = keep(makeCamper(dusk, {coat: 0xff8a1f, hat: 0xffd23f}));
  const dt = keep(drivetrain(lab));
  const sparks = [...Array(14)].map((_, i) => keep(mesh(ball(0.06, 8, 6), i % 2 ? 0xffd23f : 0xff7a2a, {parent: road, line: 0, shadow: false, glow: 1})));
  const scratches = [...Array(5)].map(() => keep(mesh(box(0.5, 0.025, 0.02, 0.005), 0xffffff, {parent: road, line: 0, shadow: false, glow: 0.8})));
  const spray = (s, at, t, a, n = 14, sp = 2.2) => sparks.forEach((m, i) => { if (i >= n) return; if (m.parent !== s) s.add(m); const u = ((t - a) * 1.8 + rnd(i)) % 1; m.visible = t > a; m.position.set(at[0] + (rnd(i + 3) - 0.3) * sp * u, at[1] + (rnd(i + 7) * 1.6 - 0.9 * u) * u, at[2] + (rnd(i + 11) - 0.5) * sp * u); m.scale.setScalar(1 - u); });

  const ZOOM = {hook: 1.3, tow: 1.3, began: 1.25, bolted: 1.15, drag: 1.25, scratch: 1.0, fork: 1.2, lift: 1.2, wlroad: 1.35, awd: 1.2, towit: 1.2, wreckd: 1.15, tilt: 1.3, flatbed: 1.3, winch: 1.3, rig: 1.35, crane: 1.45, legs: 1.3, rotator: 1.45, lift75: 1.5, traffic: 1.3, deadly: 1.2, states: 1.3, lights: 1.45, moveover: 1.35, end: 1.35};
  const F = makeFilm(st, words, {zoom: ZOOM, reset: () => { ex.forEach((x) => (x.visible = false)); tr.visible = true; tow.parts(4); tr.scale.setScalar(1); tow.body.position.set(0, 0, 0); tow.body.rotation.set(0, 0, 0); }});
  const {L, shot, fx, hum, label, badge} = F, end = (s) => { st.draw(s); st.vignette(); }, mv = (a, b, u, sh = 0, t = 0) => st.move({fov: 30, ...a}, {fov: 30, ...b}, u, sh, t);
  const drive = (G, t, v = 8) => { G.userData.scroll(t * v); tow.roll(t * v); tow.body.position.y = 0.03 * Math.abs(noise(t * 6)); };
  const pop = (o, t, a) => { const q = clamp(spring(t, a, 2.4, 8), 0, 1.2); o.visible = q > 0.02; o.scale.setScalar(Math.max(0.01, q)); };

  /* ---------- 0 hook and chain ---------- */
  const t0a = L(0, 'and', 2);
  shot('hook', 0, (t) => { mood('violet'); tow.parts(0); put(lab, 0.6, 0); tr.rotation.y = 0.5 + 0.12 * t; tr.position.y = 5 * drop(t, 0, 0.4); pop(tow.boom, t, L(0, 'hook') + 0.1); if (t > L(0, 'chain')) tow.hang(lab); mv({p: [11, 6.4, 21], q: [0.4, 1.6, 0]}, {p: [10.4, 6, 20], q: [0.4, 1.6, 0]}, prog(t, 0, 2.6)); end(lab); });
  fx(0.35, 'thud', 0.8); fx(L(0, 'hook') + 0.1, 'clank', 0.6); fx(L(0, 'chain'), 'rattle', 0.6);
  shot('tow', t0a - 0.05, (t) => { tow.parts(0); put(road, 2); drive(roadG, t, 7); carAt(0, road, 2 - 3.4 - 2.4, 0.4, 0, 0.22); tow.hang(road, cars[0].front().toArray()); mv({p: [10, 3.0, 14], q: [-1.5, 1.4, 0]}, {p: [9, 2.7, 13], q: [-1.3, 1.4, 0]}, prog(t, t0a, 1.6)); end(road); badge('A TOW TRUCK!', 540, 390, 104, L(0, 'tow') - 0.1, t, {color: '#ffd23f'}); });
  fx(t0a, 'rumble', 0.5);

  /* ---------- 1 the first one, Tennessee ---------- */
  const t1 = L(1), t1b = L(1, 'bolted'), t1a = L(1, 'after');
  const friend = (k) => { const r = move(fc, old); const x = lerp(-6.4, -3.6, k); r.position.set(x, lerp(-0.62, 0, k), 0.3); r.rotation.set(0, 0, lerp(-0.42, 0, k)); fc.tilt(lerp(0.3, 0, k)); };
  const mech = (x, z, ry) => { const r = move(guy, old); r.position.set(x, 0, z); r.rotation.set(0, ry, 0); r.scale.setScalar(0.62); guy.stand(); guy.arms(0.2, 0.2); guy.head.mood(0.4); };
  shot('began', t1 - 0.05, (t) => { tr.visible = false; friend(0); move(oc, old).position.set(-0.6, 0, 0.3); oc.rig.visible = false; mech(-2.6, 2.2, 0.4); guy.arms(0.2, lerp(0.2, 2.4, ease(t, L(1, 'mechanic'), 0.4))); mv({p: [-1, 6, 20], q: [-3.4, 0.6, 0]}, {p: [-1.4, 5.6, 19], q: [-3.4, 0.6, 0]}, prog(t, t1, 3)); end(old); badge('TENNESSEE', 540, 380, 112, L(1, 'tennessee'), t, {color: '#fff1c0'}); });
  fx(L(1, 'tennessee'), 'stamp', 0.6);
  shot('bolted', t1b - 0.05, (t) => { tr.visible = false; friend(0); move(oc, old).position.set(1.2, 0, 0.3); oc.rig.visible = true; oc.poles.forEach((p, i) => pop(p, t, L(1, 'poles') - 0.2 + i * 0.22)); pop(oc.pul, t, L(1, 'pulley')); const a = oc.tip(); if (t > L(1, 'chain')) { const k = ease(t, L(1, 'chain'), 0.5); ochain.userData.set(old, [a.x, a.y - 0.15, a.z], [a.x - 0.1, a.y - 0.2 - 1.3 * k, a.z]); } mech(2.6, 2.6, -0.5); mv({p: [6.5, 4.4, 10.5], q: [0.6, 1.4, 0]}, {p: [6, 4.1, 9.8], q: [0.6, 1.5, 0]}, prog(t, t1b, 4)); end(old); label('HIS CADILLAC', L(1, 'cadillac'), t, 470, oc.root, [0.5, 2.0, 0], 76); });
  for (const w of ['poles', 'pulley']) fx(L(1, w) - 0.1, 'pop', 0.6); fx(L(1, 'chain'), 'rattle', 0.6);
  shot('drag', t1a - 0.05, (t) => { tr.visible = false; const k = ease(t, L(1, 'drag'), 1.6); friend(k); move(oc, old).position.set(1.2, 0, 0.3); oc.rig.visible = true; const a = oc.tip(), f = fc.front(); ochain.userData.set(old, [a.x, a.y - 0.15, a.z], [f.x, f.y, f.z]); mech(-0.2, 2.4, -0.2); guy.arms(1.2, 1.2, 0.8, 0.8); guy.head.mood(0.2, 0.6 * Math.abs(Math.sin(t * 5))); mv({p: [-2, 6, 20], q: [-3.4, 0.6, 0]}, {p: [-2.4, 5.6, 19], q: [-3.2, 0.6, 0]}, prog(t, t1a, 2.4)); end(old); });
  fx(L(1, 'drag'), 'creak', 0.6); fx(L(1, 'drag') + 0.8, 'ratchet', 0.5); fx(L(1, 'ditch'), 'thud', 0.6);

  /* ---------- 2 wheel lift ---------- */
  const t2 = L(2), t2s = L(2, 'so'), t2l = L(2, 'and'), t2t = L(2, "that's");
  shot('scratch', t2 - 0.05, (t) => { tow.parts(0); put(road, 2); roadG.userData.scroll(0); const c = carAt(0, road, 2 - 3.4 - 2.4, 0.4, 0, 0.2); const f = c.front(); tow.hang(road, f.toArray()); const sc = L(2, 'scratches'); c.root.position.y = 0.02 * Math.sin(t * 40) * (t > sc ? 1 : 0); spray(road, [f.x, f.y - 0.1, f.z + 0.7], t, sc - 0.05, 14, 1.4); scratches.forEach((m, i) => { if (m.parent !== road) road.add(m); m.visible = t > sc + i * 0.12; m.position.set(f.x - 0.15 - i * 0.05, f.y - 0.05 - i * 0.07, f.z + 0.72); m.rotation.set(0, 0, 0.3 - i * 0.12); }); mv({p: [f.x + 1.2, 1.6, f.z + 3.6], q: [f.x - 0.2, f.y, f.z]}, {p: [f.x + 1.0, 1.5, f.z + 3.2], q: [f.x - 0.2, f.y, f.z]}, prog(t, t2, 2.2)); end(road); badge('SCRAAATCH', 540, 380, 116, sc, t, {color: '#ff6b5a'}); });
  fx(L(2, 'scratches'), 'scrape', 0.8);
  const wl = (t, e, h) => { tow.parts(1); put(road, 2); roadG.userData.scroll(0); const yx = tow.forkAt(e, h); const a = Math.asin(clamp(h / 1.6, 0, 0.6)); carAt(0, road, yx - 1.6 * Math.cos(a) - 0.25, 0.4, 0, a); };
  shot('fork', t2s - 0.05, (t) => { wl(t, ease(t, L(2, 'slide'), 1.2), 0); mv({p: [-3, 1.6, 7.5], q: [-1.6, 0.4, 0]}, {p: [-2.6, 1.5, 7], q: [-1.6, 0.4, 0]}, prog(t, t2s, 2.3)); end(road); label('METAL FORK', L(2, 'fork'), t, 560, tow.fork, [-1.3, 0, 0.9], 72); });
  fx(L(2, 'slide'), 'slide', 0.7); fx(L(2, 'tires') - 0.1, 'clank', 0.6);
  shot('lift', t2l - 0.05, (t) => { wl(t, 1, 0.55 * ease(t, L(2, 'lift'), 1.0)); mv({p: [2, 2.6, 11], q: [-2.2, 0.9, 0]}, {p: [1.6, 2.4, 10.2], q: [-2.2, 0.9, 0]}, prog(t, t2l, 2.4)); end(road); });
  fx(L(2, 'lift'), 'hiss', 0.6);
  shot('wlroad', t2t - 0.05, (t) => { tow.parts(1); put(road, 2); drive(roadG, t, 7); const yx = tow.forkAt(1, 0.55), a = Math.asin(0.55 / 1.6); carAt(0, road, yx - 1.6 * Math.cos(a) - 0.25, 0.4, 0, a); mv({p: [10, 3.2, 14], q: [-1.6, 1.4, 0]}, {p: [9.2, 3.0, 13.2], q: [-1.4, 1.4, 0]}, prog(t, t2t, 1.8)); end(road); label('WHEEL LIFT', t2t, t, 560, tow.fork, [-1.3, 0.2, 0.9], 84); });
  fx(t2t + 0.05, 'ding', 0.5);

  /* ---------- 3 all-wheel drive, flatbed ---------- */
  const t3 = L(3), t3w = L(3, 'tow'), t3x = L(3, 'wreck'), t3s = L(3, 'so'), t3t = L(3, "that's"), t3n = L(3, 'a', 2);
  const diagram = (t, lift, spin) => { tr.visible = false; move(dt, lab).position.set(0, 0, 0); dt.root.rotation.set(0, 0.25, 0); dt.front.position.y = lift; dt.W.forEach((w, i) => (w.rotation.z = -(i < 2 ? (lift > 0.05 ? 0 : spin) : spin))); };
  shot('awd', t3 - 0.05, (t) => { mood('teal'); diagram(t, 0, t * 4); dt.diff.material.color.set(0xffd23f); mv({p: [0, 10, 8], q: [0, 0.3, 0]}, {p: [0, 9.4, 7.4], q: [0, 0.3, 0]}, prog(t, t3, 2.6)); end(lab); badge('ALL-WHEEL DRIVE', 540, 380, 100, L(3, 'all-wheel'), t, {color: '#bff5ff'}); label('ALL 4 WHEELS PUSH', L(3, 'drive') + 0.3, t, 1180, dt.diff, [0, 0.5, 0], 60); });
  fx(L(3, 'all-wheel'), 'hum', 0.5);
  shot('towit', t3w - 0.05, (t) => { mood('teal'); diagram(t, 0.8 * ease(t, t3w + 0.1, 0.5), t * 9); mv({p: [-3, 4, 6.5], q: [0, 0.5, 0]}, {p: [-2.6, 3.8, 6], q: [0, 0.5, 0]}, prog(t, t3w, 2.4)); end(lab); badge('2 WHEELS DOWN', 540, 380, 104, L(3, 'two'), t, {color: '#ffd23f'}); });
  fx(t3w + 0.1, 'hiss', 0.5); fx(L(3, 'road') - 0.2, 'rumble', 0.5);
  shot('wreckd', t3x - 0.05, (t) => { mood('rose'); diagram(t, 0.8, t * 9); const k = t > t3x + 0.1; dt.diff.material.color.set(k ? 0xff3b3b : 0xffd23f); dt.diff.position.x = k ? 0.05 * Math.sin(t * 70) : 0; spray(lab, [0, 0.8, 0], t, t3x + 0.1, 14, 2.6); mv({p: [1.6, 3.2, 4.4], q: [0, 0.4, 0]}, {p: [1.3, 3.0, 4], q: [0, 0.4, 0]}, prog(t, t3x, 1.6), k ? 0.12 : 0, t); end(lab); badge('WRECKED', 540, 380, 130, L(3, 'drivetrain'), t, {color: '#ff6b5a'}); });
  fx(t3x + 0.1, 'crunch', 0.9); fx(t3x + 0.5, 'groan', 0.6);
  const fb = (t, k, u) => { tow.parts(2); put(road, 2); roadG.userData.scroll(0); tow.bedPose(k); tow.onBed(cars[1], u); move(cars[1], road); cars[1].root.position.z = 0.4; return cars[1]; };
  shot('tilt', t3s - 0.05, (t) => { fb(t, ease(t, L(3, 'tilts') - 0.1, 1.1), -2.6); mv({p: [5, 2.6, 13], q: [-2.4, 1.0, 0]}, {p: [4.4, 2.4, 12.2], q: [-2.4, 1.0, 0]}, prog(t, t3s, 3)); end(road); });
  fx(L(3, 'tilts') - 0.1, 'hiss', 0.7); fx(L(3, 'ground'), 'thud', 0.6);
  shot('flatbed', t3t - 0.05, (t) => { fb(t, 1, -2.6); mv({p: [-9, 3.6, 11], q: [-1.5, 0.8, 0]}, {p: [-8.4, 3.4, 10.2], q: [-1.5, 0.8, 0]}, prog(t, t3t, 1.4)); end(road); label('FLATBED', t3t + 0.1, t, 560, tow.bed, [2.6, 0.3, 0.9], 90); });
  fx(t3t + 0.1, 'ding', 0.5);
  shot('winch', t3n - 0.05, (t) => { const u = lerp(-2.6, 3.0, ease(t, L(3, 'winch'), 1.5)); const c = fb(t, 1 - ease(t, L(3, 'up') + 0.15, 0.6) * 0, u); tow.winchTo(road, c.front().toArray()); tow.winch.rotation.y = t * 8; mv({p: [6, 3.2, 12], q: [-2.2, 0.9, 0]}, {p: [5.4, 3, 11.4], q: [-2, 1.0, 0]}, prog(t, t3n, 1.8)); end(road); label('WINCH', L(3, 'winch'), t, 520, tow.winch, [0, 0.3, 0], 70); });
  fx(L(3, 'winch'), 'ratchet', 0.7);

  /* ---------- 4 rotator ---------- */
  const t4 = L(4), t4s = L(4, 'so'), t4l = L(4, 'with'), t4t = L(4, "that's"), t4m = L(4, 'some');
  const wr = (t, k = 1) => { move(rig, wreck); rig.root.position.set(-5.5, 0, -0.4); rig.root.rotation.set(0, 0, 0); rig.side(k); };
  shot('rig', t4 - 0.05, (t) => { tr.visible = false; wr(t); wreckG.userData.scroll(0); mv({p: [2, 7, 18], q: [-7, 1.2, 0]}, {p: [1, 6.4, 16.6], q: [-7, 1.2, 0]}, prog(t, t4, 3)); end(wreck); badge('UH-OH', 540, 380, 130, L(4, 'side'), t, {color: '#ffd23f'}); });
  fx(L(4, 'lying'), 'groan', 0.5);
  const rot = (t, n, y, p, legs, to) => { tow.parts(n); move(tow, wreck); tr.position.set(4.2, 0, 2.4); tr.rotation.set(0, 0, 0); st.sunAt(wreck, 0, 1, 0); wreckG.userData.scroll(0); wr(t); tow.legs(legs); tow.crane(wreck, y, p, to); };
  shot('crane', t4s - 0.05, (t) => { const u = ease(t, L(4, 'swings') - 0.1, 1.4); rot(t, 3, u * 2 * PI, 0.35, 0); pop(tow.turret, t, L(4, 'crane') - 0.15); mv({p: [15, 7, 20], q: [2, 2.4, 0]}, {p: [14, 6.6, 19], q: [2, 2.4, 0]}, prog(t, t4s, 3)); end(wreck); badge('FULL CIRCLE', 540, 380, 116, L(4, 'circle'), t, {color: '#ffd23f'}); });
  fx(L(4, 'crane') - 0.15, 'pop', 0.6); fx(L(4, 'swings'), 'whoosh', 0.6); hum.push({name: 'hum', a: L(4, 'swings'), b: L(4, 'circle') + 0.5, gain: 0.4});
  shot('legs', t4l - 0.05, (t) => { const k = ease(t, L(4, 'legs') - 0.1, 0.6), d = ease(t, L(4, 'push') - 0.1, 0.5); rot(t, 3, 0, 0.35, 0); tow.legs(k, d); mv({p: [11, 2.2, 13], q: [3.2, 0.8, 2.4]}, {p: [10.4, 2.1, 12.2], q: [3.2, 0.8, 2.4]}, prog(t, t4l, 2.6)); end(wreck); label('OUTRIGGERS', L(4, 'push') + 0.2, t, 1220, tow.outs[0].pad, [0, 0, 0], 64); badge("DON'T TIP!", 540, 380, 110, L(4, 'tip'), t, {color: '#ffd23f'}); });
  fx(L(4, 'legs'), 'slide', 0.6); for (const d of [0, 0.12, 0.24, 0.36]) fx(L(4, 'push') + 0.35 + d, 'thud', 0.5);
  const reach = (k) => { const p = rig.inner.localToWorld(new THREE.Vector3(-3, 0.2, -1.25)); return [p.x, p.y + 0.1, p.z]; };
  shot('rotator', t4t - 0.05, (t) => { const y = PI - 0.25 * ease(t, t4t, 1); rot(t, 3, y, 0.42, 1, reach(1)); mv({p: [9, 5, 16], q: [-1.5, 2.2, 0]}, {p: [8.4, 4.8, 15], q: [-1.5, 2.2, 0]}, prog(t, t4t, 1.4)); end(wreck); label('ROTATOR', t4t + 0.1, t, 470, tow.pitch, [-2, 0.6, 0], 92); });
  fx(t4t + 0.1, 'ding', 0.5);
  shot('lift75', t4m - 0.05, (t) => { const k = 1 - ease(t, L(4, 'lift') - 0.1, 1.8); wr(t, k); const p = 0.42 + 0.25 * (1 - k); rot(t, 3, PI - 0.25, p, 1, null); wr(t, k); tow.crane(wreck, PI - 0.25, p, reach(k)); tow.body.rotation.x = 0.02 * Math.sin(t * 3) * k; mv({p: [6, 4.5, 19], q: [-2.5, 2.2, 0]}, {p: [5.4, 4.3, 18], q: [-2.5, 2.2, 0]}, prog(t, t4m, 2.4)); end(wreck); badge('75 TONS', 540, 380, 140, L(4, 'seventy-five'), t, {color: '#ffd23f'}); });
  fx(L(4, 'lift'), 'creak', 0.7); fx(L(4, 'lift') + 1.8, 'thud', 0.8);

  /* ---------- 5 traffic, move over ---------- */
  const t5 = L(5), t5w = L(5, 'towing'), t5s = L(5, 'so'), t5l = L(5, 'see'), t5m = L(5, 'slow');
  const shoulder = (t) => { tow.parts(4); move(tow, dusk); tr.position.set(1, 0, 4.4); tr.rotation.set(0, 0, 0); st.sunAt(dusk, 0, 1, 2); duskG.userData.scroll(0); tow.flash(t); const r = move(op, dusk); r.position.set(-4.0, 0, 3.4); r.rotation.set(0, -0.9, 0); r.scale.setScalar(0.62); op.stand(); op.arms(0.25, 0.25); op.head.mood(-0.2); };
  const zoomBy = (t, a, lane, v, n = 3, gap = 22) => { for (let i = 0; i < n; i++) { const x = 40 - (((t - a) * v + i * gap) % (n * gap)); carAt(i + 1, dusk, x, lane, PI); } };
  shot('traffic', t5 - 0.05, (t) => { shoulder(t); zoomBy(t, t5, 2.0, 26); mv({p: [10, 3, 14], q: [-1, 1.2, 1]}, {p: [9.2, 2.8, 13], q: [-1, 1.2, 1]}, prog(t, t5, 3)); end(dusk); badge('THE TRAFFIC', 540, 380, 110, L(5, 'traffic'), t, {color: '#ffd23f'}); });
  for (const d of [0, 0.85, 1.7, 2.55]) fx(t5 + 0.5 + d, 'car', 0.6);
  shot('deadly', t5w - 0.05, (t) => { shoulder(t); op.head.mood(-0.6, 0.3); zoomBy(t, t5w, 2.0, 26); mv({p: [-7, 1.6, 9], q: [-3.4, 1.0, 2.6]}, {p: [-6.6, 1.5, 8.4], q: [-3.4, 1.0, 2.6]}, prog(t, t5w, 3), 0.04, t); end(dusk); badge('ONE OF THE', 540, 330, 80, L(5, 'deadliest') - 0.2, t, {color: '#ffffff'}); badge('DEADLIEST JOBS', 540, 430, 104, L(5, 'deadliest'), t, {color: '#ff6b5a'}); });
  for (const d of [0.4, 1.25, 2.1]) fx(t5w + d, 'whoosh', 0.6);
  shot('states', t5s - 0.05, (t) => { shoulder(t); zoomBy(t, t5s, lerp(2.0, -0.6, 1), 18); mv({p: [1, 22, 12], q: [-1, 0, 1]}, {p: [1, 21, 11], q: [-1, 0, 1]}, prog(t, t5s, 2)); end(dusk); badge('ALL 50 STATES', 540, 380, 108, L(5, 'every'), t, {color: '#bff5ff'}); });
  fx(L(5, 'law'), 'stamp', 0.6);
  shot('lights', t5l - 0.05, (t) => { shoulder(t); mv({p: [7.5, 4.6, 11], q: [3.2, 2.6, 4.4]}, {p: [7.1, 4.4, 10.4], q: [3.2, 2.6, 4.4]}, prog(t, t5l, 1.5)); end(dusk); });
  fx(t5l + 0.1, 'beep', 0.4); fx(t5l + 0.6, 'beep', 0.4);
  shot('moveover', t5m - 0.05, (t) => { shoulder(t); op.head.mood(0.7); const u = ease(t, t5m, 1.4); for (let i = 0; i < 2; i++) { const x = 26 - i * 11 - (t - t5m) * lerp(16, 6, u); const c = carAt(i + 1, dusk, Math.max(x, -30), lerp(2.0, -0.6, ease(t, t5m + 0.3 + i * 0.2, 1.0)), PI); c.root.rotation.y = PI - 0.18 * Math.sin(PI * ease(t, t5m + 0.3 + i * 0.2, 1.0)); } mv({p: [12, 6, 15], q: [2, 0.8, 1.6]}, {p: [11.4, 5.6, 14.2], q: [2, 0.8, 1.6]}, prog(t, t5m, 2)); end(dusk); badge('MOVE OVER', 540, 380, 120, L(5, 'move'), t, {color: '#8ff07a'}); });
  fx(t5m + 0.1, 'screech', 0.3); fx(L(5, 'move'), 'ding', 0.6);

  /* ---------- 6 loop ---------- */
  const t6 = L(6);
  shot('end', t6 - 0.05, (t) => { mood('violet'); tow.parts(4); put(lab, 0.6, 0); tow.flash(t); tow.crane(lab, 0, 0.35); tow.forkAt(0.3); tr.rotation.y = 0.55 + 0.15 * (t - t6); mv({p: [12, 7, 22], q: [-1, 2, 0]}, {p: [12, 7, 22], q: [-1, 2, 0]}, 0); end(lab); });
  hum.push({name: 'musicA', a: 0, b: F.duration, gain: 1});
  return F.done();
};
