// "If you build a shopping cart, don't forget the quarter": one store + its parking lot, grandma and her grandson, the cart grows a part each round.
import {THREE, clamp, lerp, prog, ease, spring, drop, rnd, mesh, group, box, cyl, ball, ringGeo} from '../../lib/core.js';
import {makeFilm} from '../../lib/film.js';
import {makeCamper} from '../../lib/camper.js';
import {house} from '../../lib/props.js';
import {makeCart, makeChairCart, car, coin, place, cereal, WX} from './cart.js';

export const build = (st, words) => {
  const PI = Math.PI;
  const pl = st.scene('#9fd3f0', '#e8f6ff', {area: 12, dir: [4, 11, 7]}), P = place(pl);
  for (const [z, c, r] of [[-4.5, 0xf2c9a0, 0xd8574a], [-0.5, 0xbfe0c0, 0x3f6cc0], [3.5, 0xf6e0a8, 0x8a4f36]]) house(pl, [13.2, 0, z], c, r, 1, -PI / 2);
  const lab = st.scene('#5a4fa8', '#8f7be0', {area: 8}), labF = mesh(new THREE.PlaneGeometry(90, 60), 0x6a5fc0, {parent: lab, r: [-PI / 2, 0, 0], line: 0}); labF.material = labF.material.clone();
  const MOOD = Object.fromEntries(Object.entries({violet: ['#5a4fa8', '#8f7be0', 0x6a5fc0], teal: ['#1f6f8b', '#4fb3bf', 0x2f8a9c], sepia: ['#8a6a48', '#e6cfa0', 0xb89468], rose: ['#8a3560', '#e07a8f', 0xb04f72], blue: ['#2b4f9e', '#6fa0ea', 0x3f6cc0], green: ['#2f7a4a', '#8fd18a', 0x4f9a5c]}).map(([n, [a, b, f]]) => [n, {bg: st.scene(a, b).background, f}]));
  const mood = (n) => { lab.background = MOOD[n].bg; labF.material.color.set(MOOD[n].f); };

  const C = makeCart(pl), cr = C.root; cr.rotation.order = 'YXZ';
  const chair = makeChairCart(pl);
  const chairs = [...Array(28)].map(() => makeChairCart(pl).root);
  const extras = [...Array(9)].map(() => { const c = makeCart(pl); c.root.rotation.order = 'YXZ'; c.parts(7); return c; });
  const gma = makeCamper(pl, {coat: 0x9b6fd0, hat: 0xdcd6ea}), gm = gma.root; gm.scale.setScalar(0.78);
  const kid = makeCamper(pl, {coat: 0x35c26b, hat: 0x3f8fe0}), kd = kid.root; kd.scale.setScalar(0.46);
  const guy = makeCamper(pl, {coat: 0x8a4f36, hat: 0x2b2940}), gy = guy.root; gy.scale.setScalar(0.78);
  const cars = [car(pl, 0x3f8fe0), car(pl, 0xffd23f), car(pl, 0x35c26b)];
  const flakes = []; for (let i = 0; i < 26; i++) flakes.push(mesh(ball(0.035, 8, 6), 0xc9853a, {parent: pl, line: 0, shadow: false}));
  const box1 = cereal(pl);
  const rings = []; for (let i = 0; i < 4; i++) { const r = mesh(ringGeo(1, 0.03, 40), 0xffd23f, {parent: pl, r: [PI / 2, 0, 0], glow: 0.8, line: 0, shadow: false}); r.material = r.material.clone(); r.material.transparent = true; rings.push(r); }
  const coins = []; for (let i = 0; i < 22; i++) coins.push(coin(pl));
  const ex = [chair.root, ...chairs, ...extras.map((e) => e.root), gm, kd, gy, ...cars.map((c) => c.root), ...flakes, box1, ...rings, ...coins];

  const put = (s) => { if (cr.parent !== s) s.add(cr); cr.visible = true; };
  const setC = (c, x, z, ry = 0, tilt = 0, y = 0) => { c.root.visible = true; c.root.position.set(x, y + 0.4 * Math.sin(tilt), z); c.root.rotation.set(-tilt, ry, 0); };
  const atLab = (ry = 0.6) => { put(lab); setC(C, 0, 0, ry); st.sunAt(lab, 0, 1, 0); };
  const atPl = (x, z, ry = 0, tilt = 0) => { put(pl); setC(C, x, z, ry, tilt); st.sunAt(pl, x, 1, z); };
  const pose = (c, x, z, ry, o = {}) => { c.root.visible = true; c.root.position.set(x, o.y || 0, z); c.root.rotation.set(0, ry, 0); c.body.rotation.set(o.lean || 0, 0, 0); c.stand(); c.arms(o.l ?? 0.15, o.r ?? 0.15, o.fl || 0, o.fr || 0); c.head.mood(o.m || 0, o.open || 0); c.head.gaze(0, 0); c.head.blink(0); c.head.g.rotation.set(0, 0, 0); };
  /** Person behind the main cart, hands on the handle. */
  const pusher = (c, o = {}, d = 1.15) => { const ry = cr.rotation.y, x = cr.position.x - Math.sin(ry) * d, z = cr.position.z - Math.cos(ry) * d; pose(c, x, z, ry, {fl: 1.45, fr: 1.45, l: 0.12, r: 0.12, lean: 0.12, ...o}); };
  /** Grandson in the child seat, facing the pusher, legs through the gate. */
  const seated = (o = {}) => { cr.updateMatrixWorld(true); const p = cr.localToWorld(new THREE.Vector3(0, 0.66, -0.26)); pose(kid, p.x, p.z, cr.rotation.y + PI, {y: p.y, l: 0.4, r: 0.4, ...o}); kid.legs.forEach((l) => (l.rotation.x = -1.3)); C.belt.visible = cr.userData.n >= 3; };
  const ZOOM = {};
  const F = makeFilm(st, words, {zoom: ZOOM, z0: 1.45, reset: () => {
    ex.forEach((x) => (x.visible = false)); extras.forEach((e) => { if (e.root.parent !== pl) pl.add(e.root); e.roll(0); e.swing(0); e.chain.rotation.set(0, 0, 0); e.coin.scale.setScalar(1); }); C.parts(7); C.quarter.visible = false; C.chain.rotation.set(0, 0, 0); cr.visible = false;
    P.wire.visible = false; P.corral.visible = true; P.scatter(0); P.boxes.forEach((b) => (b.visible = true)); cars.forEach((c) => { c.dent.visible = false; c.root.rotation.set(0, 0, 0); });
    cars[0].root.position.set(2.4, 0, -3.2); cars[1].root.position.set(5.6, 0, -3.2); cars[2].root.position.set(7.2, 0, 3.4); cars.forEach((c) => (c.root.visible = true));
  }});
  const {L, shot, fx, hum, label, badge, O} = F, mv = (a, b, u, sh = 0, t = 0) => st.move({fov: 30, ...a}, {fov: 30, ...b}, u, sh, t);
  const pop = (o, t, a) => { const q = clamp(spring(t, a, 2.4, 8), 0, 1.2); o.visible = q > 0.02; o.scale.setScalar(Math.max(0.01, q)); };
  const mark = (ok, x, y, a, t) => O.mark(ok, x, y, 70, clamp(spring(t, a, 2.4, 8), 0, 1.2));
  const at = (dx = 0, dy = 0, dz = 0) => [cr.position.x + dx, cr.position.y + dy, cr.position.z + dz];

  /* ---------- parts strip: 7 slots, blurred until the part is named ---------- */
  const U = [L(1, 'nesting'), L(2, 'child'), L(3, 'safety'), L(4, 'casters'), L(5, 'wheel', 2), L(6, 'opposite'), L(7, 'coin')];
  const icon = (c, i) => {
    c.lineWidth = 7; c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#1b1830'; c.fillStyle = '#1b1830';
    if (i === 0) { for (const d of [-9, 9]) { c.beginPath(); c.moveTo(-24 + d, -16); c.lineTo(14 + d, -16); c.lineTo(8 + d, 12); c.lineTo(-18 + d, 12); c.closePath(); c.stroke(); } }
    else if (i === 1) { c.fillRect(-24, -6, 48, 10); c.beginPath(); c.arc(-11, 14, 7, 0, 7); c.arc(11, 14, 7, 0, 7); c.stroke(); }
    else if (i === 2) { c.strokeRect(-12, -12, 24, 24); c.fillRect(-28, -4, 16, 8); c.fillRect(12, -4, 16, 8); }
    else if (i === 3) { c.beginPath(); c.arc(0, 8, 14, 0, 7); c.stroke(); c.fillRect(-3, -22, 6, 16); c.beginPath(); c.arc(0, -22, 14, PI * 1.1, PI * 1.9); c.stroke(); }
    else if (i === 4) { c.beginPath(); c.arc(-6, 8, 15, 0, 7); c.stroke(); c.fillRect(6, -10, 20, 16); c.beginPath(); c.arc(16, -12, 7, PI, 0); c.stroke(); }
    else if (i === 5) { c.strokeRect(-16, -24, 32, 48); c.beginPath(); c.arc(-16, 24, 8, 0, 7); c.arc(16, -24, 8, 0, 7); c.fill(); }
    else { c.beginPath(); c.arc(0, 0, 24, 0, 7); c.stroke(); c.font = '800 26px Baloo'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('25', 0, 2); }
  };
  const strip = (t) => {
    const c = O.c;
    U.forEach((u, i) => {
      const x = 540 + (i - 3) * 132, y = 168, on = t >= u, k = on ? clamp(spring(t, u, 2.4, 8), 0, 1.25) : 1;
      c.save(); c.translate(x, y); c.scale(on ? 0.8 + 0.2 * k : 0.8, on ? 0.8 + 0.2 * k : 0.8);
      c.fillStyle = '#1b1830'; c.beginPath(); c.arc(0, 4, 58, 0, 7); c.fill();
      c.fillStyle = on ? '#ffd23f' : '#8f8ab0'; c.beginPath(); c.arc(0, 0, 52, 0, 7); c.fill();
      if (!on) c.filter = 'blur(7px)'; icon(c, i); c.filter = 'none';
      if (!on) { c.font = '800 54px Baloo'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText('?', 0, 4); }
      c.restore();
    });
  };
  let curT = 0;
  const end = (s) => { st.draw(s); st.vignette(); strip(curT); };

  /* ---------- 0 a folding chair with a basket ---------- */
  const chairAt = (x, z, ry = 0) => { chair.root.visible = true; chair.root.position.set(x, 0, z); chair.root.rotation.set(0, ry, 0); };
  const c0 = {p: [-1.6, 1.5, 0.6], q: [-3.2, 0.6, -1.4]};
  shot('chair', 0, (t) => { chairAt(-3.2, -1.4, 0.5); chair.basket.position.y = 0.75 + 1.4 * drop(t, L(0, 'basket'), 0.35); chair.low.visible = true; const wk = clamp(spring(t, L(0, 'wheels') - 0.1, 2.4, 8), 0, 1.2); chair.wheels.forEach((w) => w.scale.setScalar(Math.max(0.01, wk))); st.sunAt(pl, -3.2, 1, -1.4); mv(c0, {...c0, p: [-1.9, 1.3, 0.2]}, prog(t, 0, 4.4)); end(pl); });
  fx(L(0, 'basket') + 0.3, 'clank', 0.6); fx(L(0, 'wheels'), 'pop', 0.5); fx(L(0, 'wheels') + 0.12, 'pop', 0.4); fx(L(0, 'cart'), 'ding', 0.5);

  /* ---------- 1 two hundred carts, no room for cars -> nesting ---------- */
  const t1 = L(1), t1n = L(1, 'no'), t1s = L(1, 'so'), t1e = L(1, 'and', 2), t1t = L(1, "that's");
  const grid = (t, a) => chairs.forEach((c, i) => { const k = clamp(spring(t, a + i * 0.03, 2.4, 8), 0, 1.2); c.visible = k > 0.02; c.scale.setScalar(Math.max(0.01, k)); c.position.set(1.4 + (i % 7) * 1.05, 0, -3.2 + Math.floor(i / 7) * 1.9 + (i % 2) * 0.3); c.rotation.set(0, rnd(i) * 1.2 - 0.6, 0); });
  const lotCam = {p: [4.2, 9.5, 9.2], q: [4.6, 0, -0.2]};
  shot('many', t1 - 0.05, (t) => { grid(t, L(1, 'buys')); st.sunAt(pl, 4.6, 1, 0); mv(lotCam, {...lotCam, p: [4.4, 9.0, 8.6]}, prog(t, t1, 2.2)); end(pl); badge('200 CARTS', 540, 380, 110, L(1, 'two'), t, {color: '#ffd23f'}); });
  for (let i = 0; i < 6; i++) fx(L(1, 'buys') + i * 0.13, 'clank', 0.3);
  shot('cars', t1n - 0.05, (t) => { grid(t, -9); const k = ease(t, t1n - 0.1, 0.6); const cc = cars[2].root; cc.position.set(lerp(11.5, 9.2, k), 0, 0.2); cc.rotation.set(0, -PI / 2, 0); cars[0].root.visible = cars[1].root.visible = false; mv({p: [12.6, 3.0, 5.6], q: [8.2, 0.8, 0]}, {p: [12.2, 2.9, 5.2], q: [8.2, 0.8, 0]}, prog(t, t1n, 2), t > t1n + 0.5 && t < t1n + 0.8 ? 0.03 : 0, t); end(pl); mark(false, 840, 560, L(1, 'cars'), t); });
  fx(t1n + 0.5, 'screech', 0.4); fx(L(1, 'cars'), 'horn', 0.6);
  shot('gate', t1s - 0.05, (t) => { mood('violet'); atLab(-2.4); C.parts(1); C.swing(ease(t, L(1, 'swinging') - 0.1, 0.6) * (0.6 + 0.4 * Math.sin((t - t1s) * 3) ** 2)); mv({p: [-2.6, 1.9, -2.2], q: [0, 0.7, 0]}, {p: [-2.3, 1.8, -1.9], q: [0, 0.7, 0]}, prog(t, t1s, 2.3)); end(lab); badge('SWINGING GATE', 540, 380, 92, L(1, 'swinging'), t, {color: '#ffd23f'}); });
  fx(L(1, 'hang'), 'clank', 0.5); fx(L(1, 'swinging'), 'creak', 0.6);
  const nest = (t, a) => { const n = 5; extras.slice(0, n).forEach((e, i) => { e.parts(1); const zT = -0.27 * i, z0 = -1.4 * i - 0.4 * i * i; const k = ease(t, a + i * 0.35, 0.55); setC(e, -0.5, lerp(z0, zT, k), 0); }); extras.slice(0, n).forEach((e, i) => { const nxt = extras[i + 1]; const gap = nxt && i + 1 < n ? nxt.root.position.z - e.root.position.z : -9; e.swing(clamp((gap + 0.87) / 0.5)); }); };
  shot('slide', t1e - 0.05, (t) => { mood('violet'); cr.visible = false; nest(t, L(1, 'every')); mv({p: [3.2, 2.0, -1.0], q: [-0.5, 0.6, -0.9]}, {p: [2.9, 1.9, -0.9], q: [-0.5, 0.6, -0.9]}, prog(t, t1e, 2.6)); st.sunAt(lab, -0.5, 1, -1); put(lab); cr.visible = false; extras.slice(0, 5).forEach((e) => lab.add(e.root)); end(lab); badge('SLIDES IN', 540, 380, 100, L(1, 'slides'), t, {color: '#ffffff'}); });
  for (let i = 0; i < 4; i++) fx(L(1, 'every') + 0.45 + i * 0.35, 'clank', 0.5);
  shot('nesting', t1t - 0.05, (t) => { mood('violet'); cr.visible = false; extras.slice(0, 5).forEach((e) => lab.add(e.root)); nest(99, 0); mv({p: [2.4, 2.4, 1.6], q: [-0.5, 0.6, -0.6]}, {p: [2.2, 2.3, 1.4], q: [-0.5, 0.6, -0.6]}, prog(t, t1t, 1.2)); end(lab); label('NESTING', L(1, 'nesting'), t, 1200, extras[1].gate, [0, -0.2, 0], 86); });
  fx(L(1, 'nesting'), 'pop', 0.6);

  /* ---------- 2 grandma + grandson, cereal -> child seat ---------- */
  const t2 = L(2), t2a = L(2, 'and'), t2s = L(2, 'so'), t2w = L(2, 'with'), t2t = L(2, "that's");
  const aisleZ = -3.1;
  shot('grandma', t2 - 0.05, (t) => { C.parts(1); const u = ease(t, t2, 1.4); atPl(lerp(-0.6, -3.6, u), aisleZ, -PI / 2); C.roll(u * 3); pusher(gma, {m: 0.6}); gma.walk(t * 8, 0.5 * (1 - u)); pose(kid, cr.position.x + 0.2, aisleZ + 0.75, -PI / 2, {m: 0.8}); kid.walk(t * 11, 0.6 * (1 - u)); mv({p: [-2.6, 2.6, 2.8], q: [-2.8, 0.8, -3.0]}, {p: [-2.8, 2.5, 2.5], q: [-3.2, 0.8, -3.0]}, prog(t, t2, 1.8)); end(pl); badge('GRANDMA', 540, 380, 96, L(2, 'grandma'), t, {color: '#d9c2ff'}); badge('+ GRANDSON', 540, 490, 84, L(2, 'grandson'), t, {color: '#8ff07a'}); });
  hum.push({name: 'squeak', a: t2, b: t2 + 1.4, gain: 0.25});
  const cerealT = L(2, 'opening');
  shot('cereal', t2a - 0.05, (t) => { C.parts(1); atPl(-3.6, aisleZ, -PI / 2); pusher(gma, {m: t > cerealT + 0.3 ? -0.8 : 0.3, open: t > cerealT + 0.3 ? 0.6 : 0}); const kx = -4.6, kz = aisleZ - 0.65; pose(kid, kx, kz, 0.7, {r: 0.5 + 0.3 * Math.sin(t * 12), fr: 1.3, l: 0.5, fl: 1.3, m: 0.9, open: 0.3}); box1.visible = true; box1.position.set(kx + 0.2, 0.45, kz + 0.25); box1.rotation.set(0, 0.7, -0.6 * ease(t, cerealT, 0.3)); flakes.forEach((f, i) => { const u = t - cerealT - 0.15 - rnd(i) * 0.6; f.visible = u > 0; if (u > 0) f.position.set(kx + (rnd(i + 2) - 0.5) * 0.4 + (rnd(i + 5) - 0.5) * 1.2 * u, Math.max(0.03, 1.0 - 3 * u * u + 0.8 * u), kz - 0.2 + (rnd(i + 8) - 0.2) * 0.9 * u); }); mv({p: [-3.7, 1.5, -1.2], q: [-4.5, 0.7, -3.8]}, {p: [-3.8, 1.45, -1.5], q: [-4.5, 0.7, -3.8]}, prog(t, t2a, 2.2)); end(pl); badge('THE CEREAL!', 540, 380, 100, L(2, 'cereal'), t, {color: '#ff9b8a'}); mark(false, 840, 540, L(2, 'cereal') + 0.3, t); });
  fx(cerealT, 'rip', 0.7); fx(cerealT + 0.25, 'rain', 0.4); fx(L(2, 'cereal') + 0.3, 'buzzer', 0.4);
  const seatCam = {p: [-1.4, 2.0, -1.8], q: [0, 0.8, -0.3]};
  shot('seat', t2s - 0.05, (t) => { mood('sepia'); atLab(PI - 0.5); C.parts(2); C.seatOpen(ease(t, L(2, 'hang') - 0.1, 0.6)); pop(C.holes, t, L(2, 'leg') - 0.1); mv({p: [-0.9, 1.9, -2.2], q: [0, 0.8, -0.3]}, {p: [-0.8, 1.8, -1.9], q: [0, 0.8, -0.3]}, prog(t, t2s, 3)); end(lab); badge('SAME GATE', 540, 380, 96, L(2, 'same'), t, {color: '#ffffff'}); badge('2 LEG HOLES', 540, 490, 92, L(2, 'leg'), t, {color: '#ffd23f'}); });
  fx(L(2, 'hang'), 'flip', 0.6); fx(L(2, 'leg'), 'pop', 0.5); fx(L(2, 'holes'), 'pop', 0.5);
  shot('childseat', t2t - 0.05, (t) => { C.parts(2); C.belt.visible = false; atPl(-3.6, aisleZ, -PI / 2); pusher(gma, {m: 0.7}); seated({m: 0.6}); mv({p: [-6.0, 1.9, -1.6], q: [-3.9, 0.85, aisleZ]}, {p: [-5.8, 1.8, -1.8], q: [-3.9, 0.85, aisleZ]}, prog(t, t2t, 1.6)); end(pl); label('CHILD SEAT', L(2, 'child'), t, 1250, C.flap, [0, 0, 0], 80); });
  fx(L(2, 'child'), 'pop', 0.6);

  /* ---------- 3 stands up to surf -> safety belt ---------- */
  const t3 = L(3), t3a = L(3, 'and'), t3s = L(3, 'so'), t3t = L(3, "that's");
  shot('surf', t3 - 0.05, (t) => { C.parts(2); C.belt.visible = false; const u = ease(t, t3, 1.2); atPl(lerp(-3.6, -2.4, u), aisleZ + 0.6, -PI / 2 + PI); pusher(gma, {m: 0.2}); cr.updateMatrixWorld(true); const p = cr.localToWorld(new THREE.Vector3(0, 0.95 + 0.25 * ease(t, L(3, 'stands'), 0.3), -0.25)); pose(kid, p.x, p.z, cr.rotation.y + PI / 2, {y: p.y, l: 1.5, r: 1.5, m: 1, open: 0.4, lean: 0.15 * Math.sin(t * 6)}); kid.body.rotation.z = 0.2 * Math.sin(t * 5); mv({p: [-1.0, 2.0, 1.6], q: [-3.0, 1.1, -2.5]}, {p: [-1.2, 2.0, 1.3], q: [-3.0, 1.1, -2.5]}, prog(t, t3, 1.5), 0.008, t); end(pl); badge('SURF!', 540, 380, 120, L(3, 'surf'), t, {color: '#8ff07a'}); });
  fx(L(3, 'stands'), 'boing', 0.5); fx(L(3, 'surf'), 'whoosh', 0.5);
  shot('heart', t3a - 0.05, (t) => { C.parts(2); C.belt.visible = false; atPl(-2.4, aisleZ + 0.6, PI / 2); pusher(gma, {m: -1, open: 0.9, l: 0.3, r: 0.3, fl: 1.9, fr: 1.9, lean: -0.1}); const h = gma.head.g.getWorldPosition(new THREE.Vector3()); mv({p: [h.x + 2.4, h.y + 0.3, h.z + 2.0], q: [h.x, h.y - 0.3, h.z]}, {p: [h.x + 2.1, h.y + 0.25, h.z + 1.7], q: [h.x, h.y - 0.3, h.z]}, prog(t, t3a, 1.8), t > L(3, 'stops') ? 0.01 : 0, t); end(pl); badge('!!!', 540, 380, 140, L(3, 'heart'), t, {color: '#ff6b5a'}); });
  fx(L(3, 'heart'), 'sting', 0.6); fx(L(3, 'stops'), 'flatline', 0.35);
  shot('strap', t3s - 0.05, (t) => { C.parts(3); atPl(-2.4, aisleZ + 0.6, PI / 2); seated({m: -0.4, l: 0.3, r: 0.3}); pop(C.belt, t, L(3, 'strap') - 0.1); const p = C.belt.getWorldPosition(new THREE.Vector3()); mv({p: [p.x - 2.0, p.y + 1.0, p.z + 1.3], q: [p.x, p.y + 0.15, p.z]}, {p: [p.x - 1.8, p.y + 0.95, p.z + 1.15], q: [p.x, p.y + 0.15, p.z]}, prog(t, t3s, 3)); end(pl); badge('STRAP', 540, 380, 110, L(3, 'strap'), t, {color: '#ffd23f'}); });
  fx(L(3, 'strap'), 'clip', 0.7); fx(L(3, 'lap'), 'click', 0.6);
  shot('belt', t3t - 0.05, (t) => { C.parts(3); atPl(-2.4, aisleZ + 0.6, PI / 2); pusher(gma, {m: 0.8}); seated({m: -0.6, l: 0.2, r: 0.2}); kid.head.gaze(0.5, 0); const p = C.belt.getWorldPosition(new THREE.Vector3()); mv({p: [p.x - 1.3, p.y + 0.9, p.z + 1.6], q: p.toArray()}, {p: [p.x - 1.2, p.y + 0.85, p.z + 1.4], q: p.toArray()}, prog(t, t3t, 1.4)); end(pl); label('SAFETY BELT', L(3, 'safety'), t, 1250, C.belt, [0, 0, 0], 80); });
  fx(L(3, 'safety'), 'pop', 0.6);

  /* ---------- 4 four straight wheels, soup display -> casters ---------- */
  const t4 = L(4), t4a = L(4, 'and'), t4s = L(4, 'so'), t4f = L(4, 'follow'), t4t = L(4, 'those');
  shot('straight', t4 - 0.05, (t) => { C.parts(3); atPl(-2.0, -0.3, PI); C.roll(t * 4); pusher(gma, {m: 0.4}); seated({m: 0.6}); cr.updateMatrixWorld(true); const p = C.wheels[0].yaw.getWorldPosition(new THREE.Vector3()); mv({p: [p.x + 1.7, 0.35, p.z + 1.4], q: [p.x - 0.1, 0.2, p.z + 0.2]}, {p: [p.x + 1.5, 0.35, p.z + 1.2], q: [p.x - 0.1, 0.2, p.z + 0.2]}, prog(t, t4, 2.2)); end(pl); badge('4 STRAIGHT WHEELS', 540, 380, 84, L(4, 'straight'), t, {color: '#ffffff'}); });
  fx(L(4, 'four'), 'squeak', 0.4); fx(L(4, 'straight'), 'squeak', 0.4);
  const hit = L(4, 'soup');
  shot('soup', t4a - 0.05, (t) => { C.parts(3); const u = ease(t, t4a, hit - t4a); atPl(-2.2, lerp(-1.6, 0.55, u), 0, t > hit ? 0.08 * Math.exp(-6 * (t - hit)) : 0); pusher(gma, {m: t > hit ? -0.9 : -0.2, open: t > hit ? 0.7 : 0.2, lean: 0.12 + 0.3 * Math.sin(clamp((t - t4a) * 2) * PI) * (t < hit ? 1 : 0)}); gma.body.rotation.z = -0.25 * (t < hit ? 1 : 0); seated({m: t > hit ? -0.8 : 0.4, open: t > hit ? 0.5 : 0}); P.scatter(ease(t, hit, 0.7)); mv({p: [1.4, 2.4, 3.6], q: [-2.2, 0.6, 0.4]}, {p: [1.1, 2.3, 3.3], q: [-2.2, 0.6, 0.4]}, prog(t, t4a, 2.6), t > hit && t < hit + 0.5 ? 0.03 : 0, t); end(pl); badge('THE WHOLE SOUP DISPLAY', 540, 380, 72, L(4, 'whole'), t, {color: '#ff9b8a'}); mark(false, 840, 520, L(4, 'display'), t); });
  fx(L(4, 'takes'), 'squeak', 0.5); fx(hit, 'bang', 0.8); for (let i = 0; i < 6; i++) fx(hit + 0.1 + i * 0.09, i % 2 ? 'clank' : 'tink', 0.45);
  shot('swivel', t4s - 0.05, (t) => { mood('teal'); atLab(0.9); C.parts(4); const w = C.wheels[0]; w.yaw.rotation.y = 1.1 * Math.sin((t - L(4, 'swivel')) * 3) * ease(t, L(4, 'swivel') - 0.2, 0.3); C.wheels[1].yaw.rotation.y = w.yaw.rotation.y; cr.updateMatrixWorld(true); const p = w.yaw.getWorldPosition(new THREE.Vector3()); mv({p: [p.x + 0.9, 0.7, p.z + 1.3], q: [p.x, 0.12, p.z]}, {p: [p.x + 0.8, 0.6, p.z + 1.1], q: [p.x, 0.12, p.z]}, prog(t, t4s, 2)); end(lab); badge('FRONT WHEELS SWIVEL', 540, 380, 80, L(4, 'swivel'), t, {color: '#ffd23f'}); });
  fx(L(4, 'swivel'), 'ratchet', 0.5); fx(L(4, 'swivel') + 0.5, 'ratchet', 0.4);
  shot('follow', t4f - 0.05, (t) => { C.parts(4); const u = ease(t, t4f - 0.1, 1.5), a = -PI / 2 + u * PI * 0.85, R = 1.6; const x = -2.6 + R * Math.cos(a), z = -1.2 + R * Math.sin(a); atPl(x, z, a + PI); C.roll(u * 5); C.wheels[0].yaw.rotation.y = C.wheels[1].yaw.rotation.y = -0.45 * Math.sin(u * PI); pusher(gma, {m: 0.8}); gma.walk(t * 8, 0.4 * Math.sin(u * PI)); seated({m: 0.8, l: 1.2, r: 1.2}); mv({p: [x, 7.0, z + 4.2], q: [x, 0.3, z]}, {p: [x, 6.6, z + 3.9], q: [x, 0.3, z]}, prog(t, t4f, 1.8)); end(pl); if (t > L(4, 'pushes')) mark(true, 840, 520, L(4, 'pushes'), t); });
  hum.push({name: 'squeak', a: t4f, b: t4f + 1.4, gain: 0.2}); fx(L(4, 'pushes'), 'ding', 0.5);
  shot('casters', t4t - 0.05, (t) => { mood('teal'); atLab(0.9); C.parts(4); C.wheels[0].yaw.rotation.y = C.wheels[1].yaw.rotation.y = 0.6; cr.updateMatrixWorld(true); const p = C.wheels[0].yaw.getWorldPosition(new THREE.Vector3()); mv({p: [p.x + 1.4, 1.0, p.z + 1.7], q: [p.x + 0.2, 0.2, p.z]}, {p: [p.x + 1.3, 0.95, p.z + 1.5], q: [p.x + 0.2, 0.2, p.z]}, prog(t, t4t, 1.2)); end(lab); label('CASTERS', L(4, 'casters'), t, 1200, C.wheels[0].yaw, [0, -0.1, 0], 86); });
  fx(L(4, 'casters'), 'pop', 0.6);

  /* ---------- 5 pushed all the way home -> buried wire + wheel lock ---------- */
  const t5 = L(5), t5s = L(5, 'so'), t5c = L(5, 'cross'), t5t = L(5, "that's");
  shot('home', t5 - 0.05, (t) => { C.parts(4); const u = ease(t, t5, 2.4); atPl(lerp(5.0, 12.0, u), lerp(1.0, 1.6, u), PI / 2); C.roll(u * 9); pusher(guy, {m: 0.7}); guy.walk(t * 8, 0.5); mv({p: [6.4, 2.6, 7.6], q: [8.6, 0.8, 0.6]}, {p: [6.8, 2.5, 7.2], q: [9.2, 0.8, 0.6]}, prog(t, t5, 2.4)); end(pl); badge('ALL THE WAY HOME', 540, 380, 88, L(5, 'way'), t, {color: '#ffffff'}); });
  hum.push({name: 'rattle', a: t5, b: t5s, gain: 0.25});
  const wireK = (t) => ease(t, L(5, 'wire') - 0.1, 0.9);
  shot('wire', t5s - 0.05, (t) => { P.wire.visible = true; const k = wireK(t); P.wire.scale.set(1, 1, Math.max(0.01, k)); mv({p: [4.6, 12.5, 8.6], q: [5.2, 0, 0]}, {p: [4.8, 12.0, 8.0], q: [5.2, 0, 0]}, prog(t, t5s, 2.6)); st.sunAt(pl, 5, 1, 0); end(pl); badge('BURIED WIRE', 540, 380, 96, L(5, 'wire'), t, {color: '#ffd23f'}); });
  fx(L(5, 'bury'), 'dig', 0.6); fx(L(5, 'wire'), 'hum', 0.4);
  const lockT = L(5, 'locks'), crossAt = (u) => lerp(6.4, WX + 0.5, u);
  const ringsAt = (t, a, x, z) => rings.forEach((r, i) => { const u = ((t - a) * 0.9 + i / rings.length) % 1; r.visible = t > a; r.position.set(x, 0.05, z); r.scale.setScalar(0.1 + 1.4 * u); r.material.opacity = 1 - u; });
  shot('signal', t5c - 0.05, (t) => { P.wire.visible = true; C.parts(5); const stopX = WX + 0.36 - 0.0; const u = ease(t, t5c, lockT - t5c); let x = crossAt(u); if (x > stopX) x = stopX; const locked = t > lockT; atPl(x, 1.4, PI / 2, locked ? 0.06 * Math.exp(-6 * (t - lockT)) : 0); C.roll(x * 3); C.lock(0, locked); pusher(guy, {m: locked ? -0.8 : 0.6, open: locked ? 0.6 : 0, lean: locked ? 0.35 : 0.12}); guy.walk(t * 8, locked ? 0 : 0.5); ringsAt(t, L(5, 'feels') - 0.1, WX, 1.4 + 0.24); mv({p: [WX + 2.2, 1.6, 4.2], q: [WX - 0.2, 0.4, 1.4]}, {p: [WX + 2.0, 1.5, 3.9], q: [WX - 0.2, 0.4, 1.4]}, prog(t, t5c, 2.6), locked && t < lockT + 0.4 ? 0.025 : 0, t); end(pl); badge('SIGNAL', 540, 380, 100, L(5, 'signal'), t, {color: '#ffd23f'}); badge('LOCKED!', 540, 490, 100, lockT, t, {color: '#ff6b5a'}); });
  fx(L(5, 'feels'), 'beep', 0.6); fx(lockT, 'clank', 0.8); fx(lockT + 0.05, 'screech', 0.4);
  shot('wheellock', t5t - 0.05, (t) => { mood('blue'); atLab(0.6); C.parts(5); C.lock(0, true); cr.updateMatrixWorld(true); const p = C.wheels[0].yaw.getWorldPosition(new THREE.Vector3()); mv({p: [p.x + 1.2, 0.8, p.z + 1.4], q: [p.x, 0.12, p.z]}, {p: [p.x + 1.1, 0.75, p.z + 1.25], q: [p.x, 0.12, p.z]}, prog(t, t5t, 1.2)); end(lab); label('WHEEL LOCK', L(5, 'wheel', 2), t, 1200, C.wheels[0].hub, [0, 0, 0], 82); });
  fx(L(5, 'wheel', 2), 'pop', 0.6);

  /* ---------- 6 the wheelie -> two locks on opposite corners ---------- */
  const t6 = L(6), t6l = L(6, 'lifts'), t6s = L(6, 'so'), t6n = L(6, 'nice');
  const kidPush = (o = {}) => { const ry = cr.rotation.y, x = cr.position.x - Math.sin(ry) * 0.95, z = cr.position.z - Math.cos(ry) * 0.95; pose(kid, x, z, ry, {l: 0.2, r: 0.2, fl: 2.2, fr: 2.2, ...o}); };
  const wheelieRun = (t, a, b, stop) => { const u = ease(t, a, b - a); let x = lerp(5.4, 11.6, u); const tilt = stop ? 0 : 0.42 * clamp(Math.sin(clamp((x - (WX - 1.6)) / 2.4) * PI) * 1.4); if (stop && x > WX + 0.38 + 0.0) x = WX + 0.38; return {x, tilt}; };
  shot('wheelie', t6 - 0.05, (t) => { P.wire.visible = true; cars[2].root.visible = false; C.parts(5); C.belt.visible = false; const {x, tilt} = wheelieRun(t, t6 + 0.2, t6l + 1.6, false); atPl(x, -0.8, PI / 2, tilt); C.roll(x * 3); kidPush({m: 1, open: 0.3, y: 0}); kid.walk(t * 12, 0.7); mv({p: [x + 0.4, 1.7, 3.6], q: [x - 0.3, 0.5, -0.8]}, {p: [x + 0.4, 1.6, 3.3], q: [x - 0.3, 0.5, -0.8]}, prog(t, t6, 2.2)); end(pl); badge('WHEELIE!', 540, 380, 116, L(6, 'wheelie'), t, {color: '#8ff07a'}); });
  fx(L(6, 'pops'), 'boing', 0.5); hum.push({name: 'rattle', a: t6 + 0.2, b: t6s, gain: 0.25});
  shot('over', t6l - 0.05, (t) => { P.wire.visible = true; cars[2].root.visible = false; C.parts(5); C.belt.visible = false; const {x, tilt} = wheelieRun(t, t6 + 0.2, t6l + 1.6, false); atPl(x, -0.8, PI / 2, tilt); C.roll(x * 3); kidPush({m: 1, open: 0.4}); kid.walk(t * 12, 0.7); ringsAt(t, t6l, WX, -0.8 - 0.24); mv({p: [x + 1.1, 0.8, 1.6], q: [x + 0.3, 0.3, -0.8]}, {p: [x + 1.1, 0.8, 1.5], q: [x + 0.3, 0.3, -0.8]}, prog(t, t6l, 1.8)); end(pl); badge('RIGHT OVER THE WIRE', 540, 380, 80, L(6, 'over'), t, {color: '#ffffff'}); mark(false, 840, 520, L(6, 'wire') + 0.1, t); });
  fx(L(6, 'over'), 'whoosh', 0.5); fx(L(6, 'wire'), 'beep', 0.3); fx(L(6, 'wire') + 0.15, 'kids', 0.4);
  shot('two', t6s - 0.05, (t) => { mood('green'); atLab(0.0); C.parts(5); C.wheels[3].hub.material.color.set(t > L(6, 'two') - 0.1 ? 0xffd23f : 0x8b93a7); mv({p: [0.3, 3.6, 1.6], q: [0, 0.2, 0]}, {p: [0.3, 3.3, 1.4], q: [0, 0.2, 0]}, prog(t, t6s, 2.6)); end(lab); badge('OPPOSITE CORNERS', 540, 380, 86, L(6, 'opposite'), t, {color: '#ffd23f'}); if (t > L(6, 'opposite')) { for (const i of [0, 3]) { const q = st.px(C.wheels[i].hub); O.mark(true, q[0], q[1] - 110, 48, clamp(spring(t, L(6, 'opposite') + i * 0.05, 2.4, 8), 0, 1.2)); } } });
  fx(L(6, 'two'), 'pop', 0.6); fx(L(6, 'opposite'), 'ding', 0.5);
  const stop6 = L(6, 'try');
  shot('nicetry', t6n - 0.45, (t) => { P.wire.visible = true; cars[2].root.visible = false; C.parts(6); C.belt.visible = false; const u = ease(t, t6n - 0.4, stop6 - (t6n - 0.4)), x0 = lerp(6.6, WX + 0.45, u), locked = t > stop6; const tilt = locked ? 0 : 0.42 * clamp((x0 - 7) / 0.6); atPl(locked ? WX + 0.45 : x0, -0.8, PI / 2, tilt); C.roll(x0 * 3); C.lock(3, locked); C.lock(0, false); const fall = ease(t, stop6 + 0.05, 0.35); kidPush({m: locked ? -0.9 : 1, open: locked ? 0.6 : 0.2, lean: 0.4 * fall}); if (locked) { const ry = cr.rotation.y; kd.position.set(cr.position.x - Math.sin(ry) * (0.95 + 0.25 * fall), -0.18 * fall, cr.position.z); kd.rotation.set(-0.0, ry, -0.0); kid.legs.forEach((l) => (l.rotation.x = -1.4 * fall)); } else kid.walk(t * 12, 0.7); pose(gma, WX - 2.6, 0.6, PI / 2 + 0.6, {m: 0.9, l: 0.5, r: 0.5}); mv({p: [WX + 0.4, 2.0, 4.6], q: [WX - 1.0, 0.6, -0.4]}, {p: [WX + 0.3, 1.9, 4.3], q: [WX - 1.0, 0.6, -0.4]}, prog(t, t6n, 1)); end(pl); badge('NICE TRY, KID', 540, 380, 96, L(6, 'nice'), t, {color: '#d9c2ff'}); });
  fx(stop6, 'clank', 0.8); fx(stop6 + 0.3, 'thud', 0.6);

  /* ---------- 7 nobody brings them back, car doors -> coin lock ---------- */
  const t7 = L(7), t7y = L(7, 'they'), t7s = L(7, 'so'), t7k = L(7, 'key'), t7b = L(7, 'you', 2), t7t = L(7, "that's");
  const strays = (k) => extras.forEach((e, i) => { e.parts(6); setC(e, 1.4 + rnd(i + 11) * 6.4, -2.0 + rnd(i + 21) * 4.6 + (i % 3) * 0.3, rnd(i + 31) * 6.2); e.root.position.y = 0; e.root.rotation.x = 0; });
  shot('strays', t7 - 0.05, (t) => { strays(1); mv({p: [3.0, 7.5, 8.0], q: [4.6, 0, 0]}, {p: [3.4, 7.0, 7.4], q: [4.6, 0, 0]}, prog(t, t7, 1.8)); st.sunAt(pl, 4.6, 1, 0); end(pl); badge('NOBODY BRINGS THEM BACK', 540, 380, 70, L(7, 'nobody'), t, {color: '#ffffff'}); });
  hum.push({name: 'wind', a: t7, b: t7y, gain: 0.3});
  const bump = L(7, 'doors');
  shot('dent', t7y - 0.05, (t) => { strays(1); cars[1].root.visible = false; const e = extras[0]; const u = ease(t, t7y, bump - t7y); setC(e, lerp(6.4, 3.72, u), -2.9, -PI / 2); e.roll(u * 6); cars[0].dent.visible = t > bump; mv({p: [6.2, 1.7, 0.9], q: [3.6, 0.6, -2.9]}, {p: [5.9, 1.6, 0.6], q: [3.6, 0.6, -2.9]}, prog(t, t7y, 2), t > bump && t < bump + 0.3 ? 0.02 : 0, t); end(pl); badge('DING!', 540, 380, 120, bump, t, {color: '#ff6b5a'}); });
  hum.push({name: 'rattle', a: t7y, b: bump, gain: 0.25}); fx(bump, 'bang', 0.7); fx(bump + 0.2, 'alarm', 0.4);
  const chainRow = (n, z0 = 0) => extras.slice(0, n).forEach((e, i) => { e.parts(7); setC(e, 4.6, 1.2 - 0.27 * i, PI); e.chain.rotation.set(0, 0, 0); });
  shot('chain', t7s - 0.05, (t) => { chainRow(6); extras.slice(0, 6).forEach((e, i) => { const k = clamp(spring(t, L(7, 'chain') + i * 0.08, 2.4, 8), 0, 1.2); e.coin.scale.setScalar(Math.max(0.01, k)); }); mv({p: [6.6, 2.2, 3.0], q: [4.6, 0.9, 0.4]}, {p: [6.3, 2.1, 2.7], q: [4.6, 0.9, 0.4]}, prog(t, t7s, 1.8)); st.sunAt(pl, 4.6, 1, 0.5); end(pl); badge('CHAINED', 540, 380, 104, L(7, 'together'), t, {color: '#ffd23f'}); });
  for (let i = 0; i < 4; i++) fx(L(7, 'chain') + i * 0.1, 'clip', 0.4);
  shot('quarter', t7k - 0.05, (t) => { mood('rose'); atLab(PI); C.parts(7); C.quarter.visible = true; const k = ease(t, L(7, 'quarter') - 0.1, 0.4); C.quarter.position.y = 0.32 - 0.18 * k; C.quarter.visible = k < 0.98; C.chain.rotation.z = 0.6 * ease(t, L(7, 'quarter') + 0.35, 0.3); cr.updateMatrixWorld(true); const p = C.coin.getWorldPosition(new THREE.Vector3()); mv({p: [p.x + 0.5, p.y + 0.45, p.z - 1.0], q: [p.x, p.y + 0.05, p.z]}, {p: [p.x + 0.45, p.y + 0.4, p.z - 0.85], q: [p.x, p.y + 0.05, p.z]}, prog(t, t7k, 1.4)); end(lab); badge('25¢', 540, 380, 130, L(7, 'quarter'), t, {color: '#ffffff'}); });
  fx(L(7, 'quarter') + 0.25, 'coin', 0.8); fx(L(7, 'quarter') + 0.45, 'click', 0.7);
  shot('back', t7b - 0.05, (t) => { chainRow(5); const u = ease(t, t7b, L(7, 'cart') - t7b + 0.2); C.parts(7); atPl(4.6, lerp(4.2, 1.2 + 0.27, u), PI); C.roll(u * 4); pusher(gma, {m: 0.6}); const back = t > L(7, 'back', 3) - 0.1; const cn = coins[0]; cn.visible = back; if (back) { const v = t - L(7, 'back', 3) + 0.1, p = C.coin.getWorldPosition(new THREE.Vector3()); cn.position.set(p.x, p.y + 0.25 + 0.9 * v - 1.6 * v * v, p.z); cn.rotation.y = v * 9; } mv({p: [7.0, 2.4, 3.6], q: [4.6, 0.9, 1.8]}, {p: [6.8, 2.3, 3.3], q: [4.6, 0.9, 1.8]}, prog(t, t7b, 2.4)); end(pl); badge('QUARTER BACK', 540, 380, 96, L(7, 'back', 3), t, {color: '#8ff07a'}); });
  hum.push({name: 'squeak', a: t7b, b: L(7, 'cart'), gain: 0.2}); fx(L(7, 'back', 3) - 0.1, 'click', 0.6); fx(L(7, 'back', 3), 'coin', 0.8);
  shot('coinlock', t7t - 0.05, (t) => { mood('rose'); atLab(PI); C.parts(7); cr.updateMatrixWorld(true); const p = C.coin.getWorldPosition(new THREE.Vector3()); mv({p: [p.x + 0.9, p.y + 0.6, p.z - 1.6], q: p.toArray()}, {p: [p.x + 0.8, p.y + 0.55, p.z - 1.4], q: p.toArray()}, prog(t, t7t, 1.2)); end(lab); label('COIN LOCK', L(7, 'coin'), t, 1200, C.coin, [0, 0.07, 0], 86); });
  fx(L(7, 'coin'), 'pop', 0.6);

  /* ---------- 8 the grandson collects them all -> loop ---------- */
  const t8 = L(8), t8b = L(8, 'because'), t8f = L(8, 'fifty'), t8e = L(8, 'enough'), t8s = L(8, 'so');
  shot('comehome', t8 - 0.05, (t) => { cars[2].root.visible = false; extras.forEach((e, i) => { e.parts(7); const k = ease(t, t8 + i * 0.12, 0.8); setC(e, 4.6, lerp(7.5 + i * 0.6, 1.2 - 0.27 * i, k), PI); e.roll(k * 5); }); mv({p: [8.8, 3.4, 4.8], q: [4.6, 0.6, 0.8]}, {p: [8.5, 3.3, 4.5], q: [4.6, 0.6, 0.8]}, prog(t, t8, 2)); st.sunAt(pl, 4.6, 1, 0); end(pl); badge('EVERY CART COMES HOME', 540, 380, 74, L(8, 'every'), t, {color: '#8ff07a'}); });
  for (let i = 0; i < 6; i++) fx(t8 + 0.6 + i * 0.12, 'clank', 0.35);
  const n200 = (t) => Math.round(200 * ease(t, L(8, 'collects'), L(8, 'rich') - L(8, 'collects')));
  shot('collect', t8b - 0.05, (t) => { const u = ease(t, t8b, 2.6); extras.forEach((e, i) => { e.parts(7); setC(e, lerp(8.0, 2.4, u) + 0.27 * i, -0.2, -PI / 2); e.roll(u * 8); }); C.parts(7); atPl(lerp(8.0, 2.4, u) + 0.27 * 9, -0.2, -PI / 2); kidPush({m: 1, open: 0.2, lean: 0.25}); kid.walk(t * 12, 0.7); const X = lerp(8.0, 2.4, u); cars[2].root.visible = false; P.corral.visible = false; mv({p: [X + 2.0, 3.4, 7.6], q: [X + 1.7, 0.5, -0.2]}, {p: [X + 2.0, 3.3, 7.3], q: [X + 1.7, 0.5, -0.2]}, prog(t, t8b, 2.6)); end(pl); badge(`${n200(t)} CARTS`, 540, 380, 96, L(8, 'collects'), t, {color: '#ffffff'}); badge(`× 25¢`, 540, 490, 86, L(8, 'all'), t, {color: '#ffd23f'}); });
  hum.push({name: 'rattle', a: t8b, b: t8f, gain: 0.3});
  shot('rich', t8f - 0.05, (t) => { pose(kid, 3.6, 1.6, 0.3, {l: 2.6, r: 2.6, m: 1, open: 0.7}); coins.forEach((c, i) => { const v = t - t8f - rnd(i) * 0.9; c.visible = v > 0; c.position.set(3.6 + (rnd(i + 3) - 0.5) * 1.4, Math.max(0.03, 2.6 - 4 * v * v), 1.6 + (rnd(i + 7) - 0.5) * 1.2); c.rotation.set(v * 7, v * 5, 0); }); mv({p: [4.6, 1.3, 4.0], q: [3.6, 0.6, 1.6]}, {p: [4.4, 1.25, 3.7], q: [3.6, 0.6, 1.6]}, prog(t, t8f, 1.4)); st.sunAt(pl, 3.6, 1, 1.6); end(pl); badge('$50', 540, 380, 150, L(8, 'fifty'), t, {color: '#8ff07a'}); });
  for (let i = 0; i < 8; i++) fx(t8f + 0.15 + i * 0.1, 'coin', 0.35);
  shot('ownstore', t8e - 0.05, (t) => { pose(kid, -3.4, -0.8, 0.5, {l: 0.4, r: 1.4, fr: 1.2, m: 0.9}); chairAt(-2.8, -0.4, -0.6); chair.basket.position.y = 0.75 + 1.4 * drop(t, t8s + 0.1, 0.35); chair.wheels.forEach((w) => w.scale.setScalar(1)); mv({p: [-1.0, 1.7, 2.6], q: [-3.0, 0.7, -0.6]}, {p: [-1.2, 1.6, 2.3], q: [-3.0, 0.7, -0.6]}, prog(t, t8e, 2.6)); st.sunAt(pl, -3, 1, -0.6); end(pl); badge('HIS OWN STORE', 540, 380, 92, L(8, 'own'), t, {color: '#ffd23f'}); });
  fx(L(8, 'store'), 'register', 0.6);
  shot('end', t8s - 0.05, (t) => { chairAt(-3.2, -1.4, 0.5); chair.basket.position.y = 0.75 + 1.4 * drop(t, L(8, 'basket'), 0.35); chair.wheels.forEach((w) => w.scale.setScalar(1)); st.sunAt(pl, -3.2, 1, -1.4); mv({...c0, p: [-1.9, 1.3, 0.2]}, c0, prog(t, t8s, F.duration - t8s)); end(pl); });
  fx(L(8, 'basket') + 0.3, 'clank', 0.5); fx(t8s, 'whoosh', 0.4);

  hum.push({name: 'musicA', a: 0, b: F.duration, gain: 1});
  const film = F.done(), fr0 = film.frame;
  film.frame = (t) => { curT = t; fr0(t); };
  return film;
};
