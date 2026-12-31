// "If you build a forklift, don't forget the back": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, ease, spring, drop, noise, mesh, group, box, cyl, ball, arrow} from '../../lib/core.js';
import {makeFilm} from '../../lib/film.js';
import {makeCamper} from '../../lib/camper.js';
import {makeFork, warehouse, pallet, seesaw, XF, ZS} from './forklift.js';

export const build = (st, words) => {
  const PI = Math.PI;
  const wh = st.scene('#9fb4d6', '#eef2f8', {horizon: 0.6, area: 12, dir: [4, 12, 8]}), W = warehouse(wh);
  const ai = st.scene('#9fb4d6', '#eef2f8', {horizon: 0.6, area: 12, dir: [2, 14, 3]}), A = warehouse(ai, {racks: false});
  A.rack(0, 3.0, 0, 14, 2); A.rack(0, -3.0, 0, 14, 2);
  const lab = st.scene('#5a4fa8', '#8f7be0', {area: 10}), labF = mesh(new THREE.PlaneGeometry(90, 60), 0x6a5fc0, {parent: lab, r: [-PI / 2, 0, 0], line: 0}); labF.material = labF.material.clone();
  const MOOD = Object.fromEntries(Object.entries({violet: ['#5a4fa8', '#8f7be0', 0x6a5fc0], teal: ['#1f6f8b', '#4fb3bf', 0x2f8a9c], sepia: ['#8a6a48', '#e6cfa0', 0xb89468], rose: ['#8a3560', '#e07a8f', 0xb04f72], blue: ['#2b4f9e', '#6fa0ea', 0x3f6cc0], green: ['#2f7a4a', '#8fd18a', 0x4f9a5c]}).map(([n, [a, b, f]]) => [n, {bg: st.scene(a, b).background, f}]));
  const mood = (n) => { lab.background = MOOD[n].bg; labF.material.color.set(MOOD[n].f); };

  const F0 = makeFork(wh), fr = F0.root;
  const P = pallet(F0.load, 2), tall = pallet(F0.load, 4, 0x8fc0e8);
  const drv = makeCamper(F0.body, {coat: 0xff8a1f, hat: 0xffd23f}); const seatD = () => { const r = drv.root; r.position.set(-0.5, 0.62, 0); r.rotation.set(0, PI / 2, 0); r.scale.setScalar(0.5); drv.legs.forEach((l) => (l.visible = false)); drv.body.rotation.set(0, 0, 0); drv.body.position.set(0, 0, 0); drv.arms(0.4, 0.4, 1.1, 1.1); drv.head.mood(0.3); };
  const ss = seesaw(lab);
  const ex = [], keep = (o) => { ex.push(o.root || o); return o; }, move = (o, s) => { const r = o.root || o; if (r.parent !== s) s.add(r); r.visible = true; return r; };
  keep(ss);
  const ring = keep(mesh(new THREE.TorusGeometry(0.5, 0.06, 8, 32), 0xffd23f, {parent: wh, line: 2, glow: 0.9, shadow: false}));
  const arrows = {up: keep(arrow(lab, 1.4, 0x35c26b, {t: 0.09})), dn: keep(arrow(lab, 1.4, 0xff4b4b, {t: 0.09})), sw: keep(arrow(ai, 2.2, 0xff4b4b, {t: 0.12})), fk: keep(arrow(ai, 1.6, 0x35c26b, {t: 0.12}))};
  const put = (s, x = 0, z = 0, ry = 0) => { move(F0, s); fr.position.set(x, 0, z); fr.rotation.set(0, ry, 0); st.sunAt(s, x, 1, z); };
  const onFork = (which) => { P.root.visible = which === 1; tall.root.visible = which === 2; };

  const ZOOM = {cart: 1.55, forklift: 1.6, pick: 1.5, pivot: 1.0, seesaw: 1.9, bolt: 1.3, cw: 1.35, weighs: 1.6, inches: 1.3, rail: 1.25, cyl: 1.15, mast: 1.3, stroke: 1.3, chain: 1.4, ratio: 1.2, aisle: 1.3, how: 1.25, steer: 1.6, nf: 1.3, bk: 1.6, swing: 1.3, slide: 1.3, tiltback: 1.3, sideways: 1.3, jump: 1.5, deaths: 1.5, cage: 1.25, stay: 1.3, end: 1.25};
  const F = makeFilm(st, words, {zoom: ZOOM, reset: () => { ex.forEach((x) => (x.visible = false)); fr.visible = true; F0.parts(6); onFork(0); seatD(); drv.root.visible = false; P.boxes.concat(tall.boxes).forEach((b) => { b.visible = true; b.userData.p0 ??= b.position.clone(); b.position.copy(b.userData.p0); b.rotation.set(0, 0, 0); }); F0.rails.scale.setScalar(1); F0.cw.position.set(0, 0, 0); F0.guard.scale.setScalar(1); }});
  const {L, shot, fx, hum, label, badge, O} = F, end = (s) => { st.draw(s); st.vignette(); }, mv = (a, b, u, sh = 0, t = 0) => st.move({fov: 30, ...a}, {fov: 30, ...b}, u, sh, t);
  const pop = (o, t, a) => { const q = clamp(spring(t, a, 2.4, 8), 0, 1.2); o.visible = q > 0.02; o.scale.setScalar(Math.max(0.01, q)); };
  const mark = (ok, x, y, a, t) => O.mark(ok, x, y, 70, clamp(spring(t, a, 2.4, 8), 0, 1.2));
  const wp = (o, off) => o.localToWorld(new THREE.Vector3(...off));

  /* ---------- 0 a cart with forks ---------- */
  const t0a = L(0, 'and');
  shot('cart', 0, (t) => { mood('violet'); F0.parts(0); put(lab, -0.2, 0); fr.rotation.y = 0.6 + 0.12 * t; fr.position.y = 4 * drop(t, 0, 0.4); pop(F0.carriage, t, L(0, 'forks') - 0.1); mv({p: [5.5, 3.4, 8.6], q: [0.2, 0.7, 0]}, {p: [5.1, 3.2, 8], q: [0.2, 0.7, 0]}, prog(t, 0, 2.8)); end(lab); label('LITTLE CART', L(0, 'cart'), t, 1180, F0.frame, [-0.6, 0.5, 0.5], 70); });
  fx(0.35, 'thud', 0.8); fx(L(0, 'forks') - 0.1, 'clank', 0.7); fx(L(0, 'cart'), 'pop', 0.5);
  shot('forklift', t0a - 0.05, (t) => { F0.parts(0); const x = lerp(-4.5, -1.5, ease(t, t0a - 0.2, 0.9)); put(wh, x, 0.6); F0.roll(x); fr.position.y = 0.02 * Math.abs(noise(t * 8)); move(P, wh).position.set(1.3, 0, 0.6); P.root.rotation.set(0, 0, 0); mv({p: [2, 2.6, 9], q: [-0.6, 0.7, 0]}, {p: [1.6, 2.4, 8.4], q: [-0.6, 0.7, 0]}, prog(t, t0a, 1.6)); end(wh); badge('A FORKLIFT!', 540, 390, 110, L(0, 'forklift') - 0.1, t, {color: '#ffd23f'}); });
  fx(t0a, 'rumble', 0.5);

  /* ---------- 1 it tips onto its nose ---------- */
  const t1 = L(1), t1p = L(1, 'the', 2), t1s = L(1, 'like');
  const tipA = (t) => 0.2 * clamp(spring(t, L(1, 'tips'), 1.6, 7), 0, 1.15);
  shot('pick', t1 - 0.05, (t) => { F0.parts(0); put(wh, -1.0, 0.6); move(P, F0.load).position.set(0, 0, 0); P.root.rotation.set(0, 0, 0); F0.lift(0.06 * ease(t, L(1, 'pick'), 0.4)); F0.tipFwd(tipA(t)); mv({p: [1.2, 2.2, 8.4], q: [0, 0.6, 0]}, {p: [1.0, 2.0, 7.8], q: [0, 0.6, 0]}, prog(t, t1, 4), t > L(1, 'tips') + 0.3 && t < L(1, 'tips') + 0.6 ? 0.06 : 0, t); end(wh); badge('NOSE DIVE!', 540, 390, 110, L(1, 'nose'), t, {color: '#ff6b5a'}); mark(false, 840, 560, L(1, 'tips') + 0.3, t); });
  fx(L(1, 'pick'), 'hiss', 0.5); fx(L(1, 'tips') + 0.05, 'creak', 0.7); fx(L(1, 'tips') + 0.35, 'bang', 0.8);
  shot('pivot', t1p - 0.05, (t) => { F0.parts(0); put(wh, -1.0, 0.6); move(P, F0.load).position.set(0, 0, 0); F0.tipFwd(0.2); const c = new THREE.Vector3(-1.0 + XF, 0.03, 0.6 + 0.62); move(ring, wh).position.copy(c); ring.rotation.set(PI / 2, 0, 0); ring.scale.setScalar(0.7 + 0.1 * Math.sin(t * 8)); mv({p: [c.x + 1.2, 1.0, c.z + 3.4], q: [c.x, 0.35, c.z]}, {p: [c.x + 1.0, 0.9, c.z + 3.0], q: [c.x, 0.35, c.z]}, prog(t, t1p, 1.8)); end(wh); label('PIVOT', L(1, 'pivot'), t, 560, ring, [0, 0, 0], 96); });
  fx(L(1, 'pivot'), 'ding', 0.5);
  shot('seesaw', t1s - 0.05, (t) => { mood('teal'); fr.visible = false; move(ss, lab).position.set(0, 0, 0); ss.L.scale.setScalar(0.6); const a = -0.32 * ease(t, t1s + 0.3, 0.5); ss.plank.rotation.z = a; mv({p: [0, 2.6, 9.5], q: [0, 1.0, 0]}, {p: [0, 2.4, 8.8], q: [0, 1.0, 0]}, prog(t, t1s, 1.6)); end(lab); badge('SEESAW', 540, 390, 120, L(1, 'seesaw'), t, {color: '#bff5ff'}); });
  fx(t1s + 0.35, 'thud', 0.7);

  /* ---------- 2 counterweight ---------- */
  const t2 = L(2), t2t = L(2, "that's"), t2a = L(2, 'a', 2);
  shot('bolt', t2 - 0.05, (t) => { F0.parts(1); put(wh, -1.0, 0.6); move(P, F0.load).position.set(0, 0, 0); const land = L(2, 'iron') + 0.35; F0.cw.position.y = 3 * drop(t, land - 0.35, 0.35); F0.tipFwd(t < land ? 0.2 : 0.2 * (1 - clamp(spring(t, land, 1.8, 6), 0, 1.1))); mv({p: [-0.6, 2.6, 9], q: [-0.8, 0.8, 0]}, {p: [-0.8, 2.4, 8.4], q: [-0.8, 0.8, 0]}, prog(t, t2, 3)); end(wh); badge('HUGE BLOCK OF IRON', 540, 390, 88, L(2, 'block'), t, {color: '#ffd23f'}); if (t > land + 0.5) mark(true, 860, 560, land + 0.5, t); });
  fx(L(2, 'iron') + 0.35, 'slam', 0.9); fx(L(2, 'iron') + 0.6, 'thud', 0.6); fx(L(2, 'back') + 0.3, 'ding', 0.5);
  shot('cw', t2t - 0.05, (t) => { F0.parts(1); put(wh, -1.0, 0.6); move(P, F0.load).position.set(0, 0, 0); F0.lift(0.1); mv({p: [-5.2, 2.4, 4.6], q: [-2.2, 1.0, 0.6]}, {p: [-4.8, 2.3, 4.2], q: [-2.2, 1.0, 0.6]}, prog(t, t2t, 1.6)); end(wh); label('COUNTERWEIGHT', L(2, 'counterweight'), t, 520, F0.cw, [-1.3, 1.2, 0.6], 80); });
  fx(L(2, 'counterweight'), 'stamp', 0.6);
  shot('weighs', t2a - 0.05, (t) => { mood('blue'); F0.parts(1); put(lab, -0.5, 0); fr.rotation.y = 0.35; move(P, F0.load).position.set(0, 0, 0); F0.lift(0.3 * ease(t, L(2, 'lifts'), 0.8)); mv({p: [4.8, 2.6, 8.4], q: [0.1, 0.9, 0]}, {p: [4.4, 2.4, 7.8], q: [0.1, 0.9, 0]}, prog(t, t2a, 4.6)); end(lab); badge('LIFTS 5,000 LB', 540, 360, 96, L(2, 'five'), t, {color: '#bff5ff'}); badge('WEIGHS 8,000 LB', 540, 490, 96, L(2, 'eight'), t, {color: '#ffd23f'}); });
  fx(L(2, 'lifts'), 'hiss', 0.5); fx(L(2, 'five'), 'pop', 0.5); fx(L(2, 'eight'), 'stamp', 0.7);

  /* ---------- 3 mast ---------- */
  const t3 = L(3), t3s = L(3, 'so'), t3c = L(3, 'and'), t3m = L(3, "that's");
  const atRack = (n, h, z = -3.55) => { F0.parts(n); put(wh, -1, z, PI / 2); move(P, F0.load).position.set(0, 0, 0); F0.lift(h); };
  shot('inches', t3 - 0.05, (t) => { atRack(1, 0.12 * ease(t, L(3, 'lift'), 0.5)); mv({p: [5.5, 2.6, -1.2], q: [-1.4, 1.5, -5]}, {p: [5.1, 2.5, -1.4], q: [-1.4, 1.5, -5]}, prog(t, t3, 2.6)); end(wh); badge('A FEW INCHES', 540, 390, 104, L(3, 'few'), t, {color: '#ffd23f'}); mark(false, 840, 560, L(3, 'inches') + 0.3, t); });
  fx(L(3, 'lift'), 'hiss', 0.4); fx(L(3, 'inches') + 0.3, 'buzzer', 0.4);
  shot('rail', t3s - 0.05, (t) => { mood('sepia'); F0.parts(2); put(lab, -0.3, 0); fr.rotation.y = 0.5; const q = clamp(spring(t, L(3, 'rail') - 0.15, 2.4, 8), 0, 1.2); F0.rails.scale.set(1, Math.max(0.01, q), 1); F0.rails.visible = q > 0.02; mv({p: [5.8, 3.2, 7.4], q: [0.6, 1.4, 0]}, {p: [5.4, 3.0, 6.9], q: [0.6, 1.4, 0]}, prog(t, t3s, 2.2)); end(lab); label('TALL STEEL RAIL', L(3, 'rail') + 0.2, t, 520, F0.rails, [0, 2.2, 0.42], 72); });
  fx(L(3, 'rail') - 0.15, 'clank', 0.8);
  shot('cyl', t3c - 0.05, (t) => { mood('sepia'); F0.parts(2); put(lab, -0.3, 0); fr.rotation.y = 1.15; F0.lift(1.0 * ease(t, L(3, 'pushes') - 0.1, 1.4)); const c = wp(F0.rails, [0, 1.2, 0]); mv({p: [c.x + 2.0, c.y + 0.6, c.z + 3.6], q: [c.x, c.y, c.z]}, {p: [c.x + 1.8, c.y + 0.6, c.z + 3.2], q: [c.x, c.y, c.z]}, prog(t, t3c, 3)); end(lab); label('HYDRAULIC CYLINDER', L(3, 'hydraulic'), t, 1220, F0.rails, [-0.12, 0.7, 0], 66); });
  fx(L(3, 'pushes') - 0.1, 'hiss', 0.8); hum.push({name: 'hum', a: L(3, 'pushes') - 0.1, b: L(3, 'pushes') + 1.3, gain: 0.35});
  shot('mast', t3m - 0.05, (t) => { atRack(2, 1.0); mv({p: [5.5, 2.8, -1.4], q: [-1.2, 1.4, -5]}, {p: [5.0, 2.6, -1.6], q: [-1.2, 1.4, -5]}, prog(t, t3m, 1.3)); end(wh); label('MAST', t3m + 0.15, t, 520, F0.rails, [0, 2.3, 0], 96); });
  fx(t3m + 0.15, 'ding', 0.5);

  /* ---------- 4 chain over a pulley ---------- */
  const t4 = L(4), t4s = L(4, 'so'), t4p = L(4, 'push');
  shot('stroke', t4 - 0.05, (t) => { atRack(2, lerp(0.6, 1.0, ease(t, t4, 0.8))); fr.position.z = -3.55 + 0.02 * Math.sin(t * 50) * (t > L(4, 'long') && t < L(4, 'long') + 0.3 ? 1 : 0); mv({p: [6, 3.4, -1.0], q: [-1.2, 2.0, -5]}, {p: [5.5, 3.3, -1.2], q: [-1.2, 2.0, -5]}, prog(t, t4, 3)); end(wh); badge('TOP SHELF?', 540, 380, 104, L(4, 'goes'), t, {color: '#bff5ff'}); mark(false, 840, 540, L(4, 'long'), t); });
  fx(L(4, 'long'), 'clank', 0.8); fx(L(4, 'long') + 0.2, 'buzzer', 0.4);
  shot('chain', t4s - 0.05, (t) => { mood('blue'); F0.parts(3); put(lab, -0.3, 0); fr.rotation.y = 0.7; F0.chainOn = t >= L(4, 'chain'); F0.lift(0.8); pop(F0.pulley, t, L(4, 'pulley') - 0.1); const c = wp(F0.rails, [-0.12, 1.65, 0]); mv({p: [c.x + 0.6, c.y + 0.3, c.z + 3.6], q: [c.x, c.y, c.z]}, {p: [c.x + 0.5, c.y + 0.3, c.z + 3.2], q: [c.x, c.y, c.z]}, prog(t, t4s, 2.6)); end(lab); label('CHAIN', L(4, 'chain') + 0.1, t, 1200, F0.carriage, [0, 0.62, 0], 76); label('PULLEY', L(4, 'pulley'), t, 520, F0.pulley, [0, 0, 0], 76); });
  fx(L(4, 'chain'), 'rattle', 0.7); fx(L(4, 'pulley'), 'pop', 0.6);
  shot('ratio', t4p - 0.05, (t) => { mood('blue'); F0.parts(3); put(lab, -0.3, 0); fr.rotation.y = 1.45; const k = ease(t, L(4, 'push') + 0.1, 1.6); F0.lift(1.2 * k); mv({p: [2.4, 1.9, 6.4], q: [0.4, 1.4, 0]}, {p: [2.2, 1.9, 6.0], q: [0.4, 1.4, 0]}, prog(t, t4p, 3)); end(lab); label('CYLINDER: 1 INCH', L(4, 'one'), t, 520, F0.pulley, [0, 0, 0], 68); label('FORKS: 2 INCHES', L(4, 'two'), t, 1200, F0.carriage, [0.5, 0.05, 0.3], 68); });
  fx(L(4, 'push') + 0.1, 'hiss', 0.7); fx(L(4, 'push') + 0.2, 'rattle', 0.5); fx(L(4, 'two'), 'ding', 0.6);

  /* ---------- 5 rear-wheel steering ---------- */
  const t5 = L(5), t5s = L(5, 'so'), t5y = L(5, 'you', 2), t5n = L(5, 'not'), t5b = L(5, 'the', 3), t5r = L(5, 'the', 4);
  const top = {p: [0, 13, 1.2], q: [0, 0, 0]};
  shot('aisle', t5 - 0.05, (t) => { F0.parts(3); move(F0, ai); st.sunAt(ai, 0, 1, 0); const a = Math.min(0.74, 0.74 * ease(t, L(5, 'turn'), 1.0)); const R = new THREE.Vector3(-1.05, 0, 0); fr.rotation.set(0, a, 0); fr.position.copy(R.clone().negate().applyAxisAngle(new THREE.Vector3(0, 1, 0), a).add(new THREE.Vector3(-1.05, 0, 0))); fr.position.x -= 0.2; F0.steer(0); if (t > L(5, 'aisle')) fr.position.x += 0.03 * Math.sin(t * 60) * (t < L(5, 'aisle') + 0.3 ? 1 : 0); mv(top, {...top, p: [0, 12.4, 1.1]}, prog(t, t5, 2.6)); end(ai); badge('NARROW AISLE', 540, 330, 100, L(5, 'narrow'), t, {color: '#ffd23f'}); mark(false, 840, 470, L(5, 'aisle') + 0.1, t); });
  fx(L(5, 'turn'), 'rumble', 0.4); fx(L(5, 'aisle') + 0.05, 'clank', 0.9);
  shot('how', t5s - 0.05, (t) => { mood('rose'); F0.parts(3); put(lab, 0, 0); fr.rotation.y = 0.5 + 0.4 * t; mv({p: [5, 4.6, 8], q: [0, 1.0, 0]}, {p: [4.6, 4.3, 7.4], q: [0, 1.0, 0]}, prog(t, t5s, 3.4)); end(lab); badge('HOW?', 540, 380, 150, L(5, 'how'), t, {color: '#ffd23f'}); badge('TIGHT SPOT', 540, 520, 90, L(5, 'tight'), t, {color: '#ffffff'}); });
  fx(L(5, 'how'), 'boing', 0.5);
  const rearCam = (t, a) => { const c = wp(F0.body, [-1.05, 0.25, 0]), d = wp(F0.body, [-4.4, 0.36, 1.5]); mv({p: d.toArray(), q: c.toArray()}, {p: [d.x * 0.95 + c.x * 0.05, 0.36, d.z * 0.95 + c.z * 0.05], q: c.toArray()}, prog(t, a, 2)); };
  shot('steer', t5y - 0.05, (t) => { mood('green'); F0.parts(4); put(lab, 0.5, 0); fr.rotation.y = -0.3; F0.steer(0.9 * Math.sin((t - L(5, 'steer')) * 2.2) * ease(t, L(5, 'steer'), 0.3)); rearCam(t, t5y); end(lab); label('BACK WHEELS STEER', L(5, 'back'), t, 520, F0.steerG[0], [0, 0, 0], 70); });
  fx(L(5, 'steer'), 'squeak', 0.5); fx(L(5, 'back'), 'ding', 0.5);
  shot('nf', t5n - 0.05, (t) => { mood('rose'); F0.parts(4); put(lab, -0.5, 0); fr.rotation.y = -0.2; const c = wp(F0.body, [XF, 0.36, 0.5]); mv({p: [c.x + 1.6, 1.3, c.z + 2.6], q: [c.x, 0.4, c.z]}, {p: [c.x + 1.4, 1.2, c.z + 2.3], q: [c.x, 0.4, c.z]}, prog(t, t5n, 1.2)); end(lab); badge('NOT THE FRONT', 540, 380, 100, L(5, 'front') - 0.1, t, {color: '#ff6b5a'}); mark(false, 540, 560, L(5, 'front'), t); });
  fx(L(5, 'front'), 'buzzer', 0.5);
  shot('bk', t5b - 0.05, (t) => { mood('green'); F0.parts(4); put(lab, 0.5, 0); fr.rotation.y = -0.3; F0.steer(0.9 * Math.sin((t - t5b) * 3)); rearCam(t, t5b); end(lab); badge('THE BACK!', 540, 380, 140, L(5, 'back', 2), t, {color: '#8ff07a'}); mark(true, 540, 560, L(5, 'back', 2) + 0.15, t); });
  fx(t5b, 'whoosh', 0.6); fx(L(5, 'back', 2) + 0.1, 'ding', 0.7);
  shot('swing', t5r - 0.05, (t) => { F0.parts(4); move(F0, ai); st.sunAt(ai, 0, 1, 0); const k = ease(t, L(5, 'rear') - 0.1, 2.0), a = (PI / 2) * k; const c = new THREE.Vector3(XF - 0.2, 0, 0); fr.rotation.set(0, a, 0); fr.position.copy(c.clone().sub(new THREE.Vector3(XF - 0.2, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), a))); F0.steer(k < 0.98 ? -1.0 : 0); const sw = arrows.sw; move(sw, ai); const rp = wp(F0.body, [-1.7, 0.6, 0]); sw.position.copy(rp); sw.rotation.set(PI / 2, 0, -a - 0.2); sw.visible = t > L(5, 'swings') && k < 0.98; const fk = arrows.fk; move(fk, ai); const tp = wp(F0.body, [2.2, 0.6, 0]); fk.position.copy(tp); fk.rotation.set(-PI / 2, 0, PI - a + 0.4); fk.visible = t > L(5, 'forks') - 0.2 && k < 0.98; mv(top, {...top, p: [0, 12.6, 1.1]}, prog(t, t5r, 3)); end(ai); badge('REAR SWINGS WIDE', 540, 330, 92, L(5, 'swings'), t, {color: '#ff9b8a'}); if (t > L(5, 'tight', 2)) mark(true, 840, 470, L(5, 'tight', 2), t); });
  fx(L(5, 'rear') - 0.1, 'rumble', 0.5); fx(L(5, 'swings'), 'whoosh', 0.6); fx(L(5, 'tight', 2), 'ding', 0.6);

  /* ---------- 6 tilt back ---------- */
  const t6 = L(6), t6s = L(6, 'so');
  const stackAt = (t, tl) => { F0.parts(5); put(wh, -1.5, 0.6); onFork(2); move(tall, F0.load).position.set(0, 0, 0); F0.lift(1.3); F0.tilt(tl); };
  shot('slide', t6 - 0.05, (t) => { stackAt(t, -0.06); const a = L(6, 'slide'); const top2 = tall.boxes.slice(12); top2.forEach((b, i) => { const u = clamp((t - a - (i % 2) * 0.08) / 0.9); b.position.x = b.userData.p0.x + 1.6 * u * u + 0.3 * u; b.position.y = b.userData.p0.y - 3.4 * u * u * u; b.rotation.z = -1.4 * u * u; }); mv({p: [1.6, 2.8, 9.2], q: [0.6, 1.8, 0]}, {p: [1.4, 2.6, 8.6], q: [0.6, 1.8, 0]}, prog(t, t6, 3)); end(wh); badge('TALL STACK', 540, 380, 104, L(6, 'tall'), t, {color: '#bff5ff'}); mark(false, 840, 540, L(6, 'off') + 0.3, t); });
  fx(L(6, 'slide'), 'slide', 0.7); fx(L(6, 'off') + 0.4, 'crunch', 0.9); fx(L(6, 'off') + 0.55, 'thud', 0.7);
  shot('tiltback', t6s - 0.05, (t) => { const k = ease(t, L(6, 'tilt') - 0.1, 0.9); stackAt(t, 0.1 * k); const f = F0.rails; mv({p: [2.0, 2.6, 8.4], q: [0.2, 1.6, 0]}, {p: [1.8, 2.5, 7.9], q: [0.2, 1.6, 0]}, prog(t, t6s, 2)); end(wh); label('TILT BACK', L(6, 'back') - 0.1, t, 520, f, [0, 2.4, 0], 88); if (t > L(6, 'driver')) mark(true, 840, 1140, L(6, 'driver'), t); });
  fx(L(6, 'tilt') - 0.1, 'hiss', 0.6); fx(L(6, 'driver'), 'ding', 0.5);

  /* ---------- 7 tip-over: don't jump, stay in ---------- */
  const t7 = L(7), t7d = L(7, "don't"), t7t = L(7, 'tip-overs'), t7s = L(7, 'so'), t7y = L(7, 'stay');
  const sidePose = (n, a) => { F0.parts(n); put(wh, -0.6, 0.2); onFork(1); move(P, F0.load).position.set(0, 0, 0); F0.lift(0.9); drv.root.visible = true; seatD(); F0.tipSide(a); };
  const sideCam = (t, a, d = 3) => mv({p: [7.5, 3.0, 7.5], q: [0, 1.0, 0.8]}, {p: [7.0, 2.9, 7.0], q: [0, 1.0, 0.8]}, prog(t, a, d));
  shot('sideways', t7 - 0.05, (t) => { sidePose(5, 0.32 * ease(t, L(7, 'tips'), 1.2)); drv.head.mood(-0.6, 0.6); sideCam(t, t7); end(wh); badge('SIDEWAYS?!', 540, 380, 120, L(7, 'sideways'), t, {color: '#ff6b5a'}); });
  fx(L(7, 'tips'), 'creak', 0.8); fx(L(7, 'sideways'), 'groan', 0.5);
  shot('jump', t7d - 0.05, (t) => { sidePose(5, 0.32 + 0.2 * ease(t, t7d, 1.0)); const u = ease(t, t7d + 0.1, 0.7); drv.root.position.set(-0.5, 0.62 + 0.9 * Math.sin(PI * Math.min(u, 0.7) / 0.7) * 0.6, 1.6 * u); drv.arms(2.6, 2.6); drv.head.mood(-0.8, 0.8); sideCam(t, t7d, 1.2); end(wh); badge("DON'T JUMP!", 540, 380, 120, L(7, 'jump'), t, {color: '#ff6b5a'}); mark(false, 840, 540, L(7, 'jump') + 0.1, t); });
  fx(t7d + 0.1, 'whoosh', 0.6); fx(L(7, 'jump') + 0.1, 'buzzer', 0.5);
  shot('deaths', t7t - 0.05, (t) => { mood('rose'); F0.parts(5); put(lab, 0, 0); fr.rotation.y = 0.4; F0.tipSide(1.25); mv({p: [5, 3.6, 8], q: [0, 0.8, 0]}, {p: [4.6, 3.4, 7.4], q: [0, 0.8, 0]}, prog(t, t7t, 3)); end(lab); badge('#1 CAUSE', 540, 360, 150, L(7, 'top'), t, {color: '#ffd23f'}); badge('OF FORKLIFT DEATHS', 540, 500, 84, L(7, 'deaths') - 0.1, t, {color: '#ffffff'}); });
  fx(t7t, 'thud', 0.8); fx(L(7, 'top'), 'stamp', 0.7);
  shot('cage', t7s - 0.05, (t) => { mood('teal'); F0.parts(6); put(lab, 0, 0); fr.rotation.y = 0.7; drv.root.visible = true; seatD(); pop(F0.guard, t, L(7, 'cage') - 0.15); F0.belt.visible = t > L(7, 'belt') - 0.1; mv({p: [4.6, 3.8, 6.6], q: [-0.2, 1.3, 0]}, {p: [4.2, 3.6, 6.1], q: [-0.2, 1.3, 0]}, prog(t, t7s, 2.6)); end(lab); label('STEEL CAGE', L(7, 'cage'), t, 480, F0.guard, [-0.25, 2.15, 0], 76); label('SEAT BELT', L(7, 'belt'), t, 1200, F0.belt, [0, 0, 0.3], 76); });
  fx(L(7, 'cage') - 0.15, 'clank', 0.8); fx(L(7, 'belt') - 0.1, 'click', 0.8);
  shot('stay', t7y - 0.05, (t) => { const k = ease(t, t7y, 2.6); sidePose(6, 1.2 * k * k); drv.body.rotation.x = -0.45 * ease(t, L(7, 'lean'), 0.4); drv.arms(0.4, 0.4, 1.4, 1.4); drv.head.mood(0.1); sideCam(t, t7y, 3); end(wh); badge('STAY IN', 540, 300, 100, L(7, 'stay'), t, {color: '#8ff07a'}); badge('HOLD ON', 540, 420, 100, L(7, 'hold'), t, {color: '#8ff07a'}); badge('LEAN AWAY', 540, 540, 100, L(7, 'lean'), t, {color: '#8ff07a'}); });
  fx(t7y + 0.3, 'creak', 0.6); fx(t7y + 2.5, 'bang', 0.7);

  /* ---------- 8 loop ---------- */
  const t8 = L(8);
  shot('end', t8 - 0.05, (t) => { mood('violet'); F0.parts(6); put(lab, -0.2, 0); onFork(1); move(P, F0.load).position.set(0, 0, 0); F0.lift(0.5); F0.tilt(0.06); drv.root.visible = true; seatD(); fr.rotation.y = 0.6 + 0.12 * (t - t8); mv({p: [5.5, 3.4, 8.6], q: [0.2, 1.0, 0]}, {p: [5.5, 3.4, 8.6], q: [0.2, 1.0, 0]}, 0); end(lab); });
  hum.push({name: 'musicA', a: 0, b: F.duration, gain: 1});
  return F.done();
};
