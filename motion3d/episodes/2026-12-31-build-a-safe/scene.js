// "If you build a safe, don't forget the glass": one room, one thief, the safe grows a part each round.
import {THREE, clamp, lerp, prog, ease, spring, drop, noise, rnd, mesh, group, box, cyl, ball} from '../../lib/core.js';
import {makeFilm} from '../../lib/film.js';
import {makeCamper} from '../../lib/camper.js';
import {makeSafe, wheelPack, plateBig, makeDrill, crowbar, keyObj, room, SW, SH, SD} from './safe.js';

export const build = (st, words) => {
  const PI = Math.PI;
  const rm = st.scene('#a7c7e7', '#e8f0fa', {area: 9, dir: [3, 10, 7]}), R = room(rm);
  const lab = st.scene('#5a4fa8', '#8f7be0', {area: 8}), labF = mesh(new THREE.PlaneGeometry(90, 60), 0x6a5fc0, {parent: lab, r: [-PI / 2, 0, 0], line: 0}); labF.material = labF.material.clone();
  const MOOD = Object.fromEntries(Object.entries({violet: ['#5a4fa8', '#8f7be0', 0x6a5fc0], teal: ['#1f6f8b', '#4fb3bf', 0x2f8a9c], sepia: ['#8a6a48', '#e6cfa0', 0xb89468], rose: ['#8a3560', '#e07a8f', 0xb04f72], blue: ['#2b4f9e', '#6fa0ea', 0x3f6cc0], green: ['#2f7a4a', '#8fd18a', 0x4f9a5c]}).map(([n, [a, b, f]]) => [n, {bg: st.scene(a, b).background, f}]));
  const mood = (n) => { lab.background = MOOD[n].bg; labF.material.color.set(MOOD[n].f); };

  const S = makeSafe(rm), sr = S.root, SZ = -2.2;
  const thief = makeCamper(rm, {coat: 0x2b2940, hat: 0x3a3550}), th = thief.root; th.scale.setScalar(0.78);
  const mask = mesh(box(1.16, 0.2, 0.5, 0.08), 0x1b1830, {parent: thief.head.g, p: [0, 0.04, 0.3], line: 0}); mask.renderOrder = 1;
  const owner = makeCamper(rm, {coat: 0x3f8fe0, hat: 0xe2574c}), ow = owner.root; ow.scale.setScalar(0.78);
  const bar = crowbar(rm), drill = makeDrill(rm), key = keyObj(rm), wp = wheelPack(lab), hp = plateBig(lab);
  const slab = mesh(box(2.2, 0.8, 1.7, 0.04), 0xaab0c0, {parent: lab, p: [0, -0.4, 0], opacity: 0.45});
  const bitsPile = group(rm, {p: [0.9, 0, -1.2]}); for (let i = 0; i < 9; i++) mesh(cyl(0.02, 0.012, 0.2, 8), 0xc7d0de, {parent: bitsPile, p: [rnd(i) * 0.5 - 0.25, 0.02, rnd(i + 3) * 0.4 - 0.2], r: [PI / 2, rnd(i + 7) * 3, 0], line: 2});
  const sparks = []; for (let i = 0; i < 16; i++) sparks.push(mesh(ball(0.035, 8, 6), 0xffd23f, {parent: lab, glow: 1, line: 0, shadow: false}));
  const ex = [th, ow, bar, drill.root, key, wp.root, hp, slab, bitsPile, ...sparks, ...R.steam];
  const put = (s) => { if (sr.parent !== s) s.add(sr); sr.visible = true; };
  const atRoom = (x = 0, z = SZ, ry = 0) => { put(rm); sr.position.set(x, 0, z); sr.rotation.set(0, ry, 0); st.sunAt(rm, x, 1, z); };
  const atLab = (ry = 0.5) => { put(lab); sr.position.set(0, 0, 0); sr.rotation.set(0, ry, 0); st.sunAt(lab, 0, 1, 0); };
  const pose = (c, x, z, ry, o = {}) => { c.root.visible = true; c.root.position.set(x, o.y || 0, z); c.root.rotation.set(0, ry, 0); c.body.rotation.set(o.lean || 0, 0, 0); c.stand(); c.arms(o.l ?? 0.15, o.r ?? 0.15, o.fl || 0, o.fr || 0); c.head.mood(o.m || 0, o.open || 0); c.head.gaze(0, 0); c.head.blink(0); c.head.g.rotation.set(0, 0, 0); };
  const FX = -0.72, FZ = SZ + 0.78, FR = PI * 0.75, front = (c, o = {}) => pose(c, FX, FZ, FR, o);
  const hand = (c, i = 1) => c.hands[i].getWorldPosition(new THREE.Vector3());

  const ZOOM = {};
  const F = makeFilm(st, words, {zoom: ZOOM, z0: 1.45, reset: () => {
    ex.forEach((x) => (x.visible = false)); S.parts(7); S.bills.forEach((b) => { b.userData.p0 ??= b.position.clone(); b.position.copy(b.userData.p0); b.visible = true; });
    S.anchors.position.set(0, 0, 0); S.lining.scale.setScalar(1); S.dial.scale.setScalar(1); S.thick.scale.setScalar(1); S.hard.scale.setScalar(1);
    R.fire(0, 0); R.win.material.color.set(0xbfe9ff); R.mat.rotation.set(0, 0, 0); R.mat.position.y = 0; wp.fakes(true); wp.wheels.forEach((w) => (w.rot.rotation.z = 0)); drill.tip.visible = false; drill.bit.visible = true; drill.bit.scale.set(1, 1, 1); drill.root.scale.setScalar(1); drill.root.children[0].visible = true; key.scale.setScalar(1); hp.scale.setScalar(1);
  }});
  const {L, shot, fx, hum, label, badge, O} = F, mv = (a, b, u, sh = 0, t = 0) => st.move({fov: 30, ...a}, {fov: 30, ...b}, u, sh, t);
  const pop = (o, t, a) => { const q = clamp(spring(t, a, 2.4, 8), 0, 1.2); o.visible = q > 0.02; o.scale.setScalar(Math.max(0.01, q)); };
  const mark = (ok, x, y, a, t) => O.mark(ok, x, y, 70, clamp(spring(t, a, 2.4, 8), 0, 1.2));
  const sfront = (dx = 0, dy = 0, dz = 0) => [sr.position.x + dx, dy, sr.position.z + dz];

  /* ---------- parts strip: 7 slots, blurred until the part is named ---------- */
  const U = [L(1, 'anchor'), L(2, 'locking'), L(3, 'combination'), L(4, 'false'), L(5, 'hardplate'), L(6, 'relocker'), L(7, 'fire', 2)];
  const icon = (c, i) => {
    c.lineWidth = 7; c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#1b1830'; c.fillStyle = '#1b1830';
    if (i === 0) { c.fillRect(-14, -26, 28, 12); c.fillRect(-5, -14, 10, 38); }
    else if (i === 1) { for (const y of [-16, 0, 16]) c.fillRect(-26, y - 4, 40, 8); c.fillRect(16, -26, 8, 52); }
    else if (i === 2) { c.beginPath(); c.arc(0, 0, 24, 0, 7); c.stroke(); c.beginPath(); c.moveTo(0, -24); c.lineTo(0, -10); c.stroke(); }
    else if (i === 3) { c.beginPath(); c.arc(0, 2, 24, -PI / 2 + 0.35, 1.5 * PI - 0.35); c.stroke(); c.fillRect(-4, -30, 8, 12); }
    else if (i === 4) { for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { c.beginPath(); c.arc(-16 + a * 16, -16 + b * 16, 6, 0, 7); c.fill(); } }
    else if (i === 5) { c.strokeRect(-22, -22, 44, 44); c.beginPath(); c.moveTo(-10, -22); c.lineTo(2, -2); c.lineTo(-8, 8); c.lineTo(6, 22); c.stroke(); }
    else { c.beginPath(); c.moveTo(0, -28); c.bezierCurveTo(22, -6, 20, 24, 0, 24); c.bezierCurveTo(-20, 24, -22, -6, 0, -28); c.fill(); }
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
  const end = (s) => { st.draw(s); st.vignette(); strip(curT); };
  let curT = 0;

  /* ---------- 0 a metal box ---------- */
  const t0 = 0, t0a = L(0, 'and');
  const boxCam = {p: [1.6, 1.3, SZ + 2.6], q: [0, 0.35, SZ]};
  shot('box', t0, (t) => { S.parts(0); atRoom(); S.open(lerp(1.9, 0, ease(t, t0a, 0.35))); S.bills.forEach((b, i) => { b.position.y = b.userData.p0.y + 1.6 * drop(t, 0.05 + i * 0.07, 0.3); }); mv(boxCam, {...boxCam, p: [1.3, 1.1, SZ + 2.1]}, prog(t, 0, 3.1)); end(rm); });
  fx(0.3, 'coins', 0.6); fx(0.75, 'thud', 0.5); fx(t0a + 0.3, 'slam', 0.8); fx(L(0, 'safe'), 'ding', 0.5);

  /* ---------- 1 carried away -> anchor bolts ---------- */
  const t1 = L(1), t1h = L(1, 'he'), t1s = L(1, 'so'), t1t = L(1, 'those');
  const wide = {p: [0.8, 3.0, 5.2], q: [-0.6, 1.0, -2]};
  shot('thief', t1 - 0.05, (t) => { S.parts(0); atRoom(); const u = ease(t, t1, 1.4); pose(thief, lerp(-3.4, -0.1, u), lerp(-1.9, -1.2, u), lerp(PI / 2, PI, u)); thief.walk(t * 9, 0.6 * (1 - u)); thief.head.mood(0.6); mv(wide, {...wide, p: [0.6, 2.8, 4.8]}, prog(t, t1, 2)); end(rm); });
  fx(t1, 'door', 0.6);
  shot('walk', t1h - 0.05, (t) => { S.parts(0); const u = ease(t, L(1, 'walks'), 1.3), lift = ease(t, L(1, 'picks'), 0.4); const x = lerp(-0.1, -3.4, u), z = lerp(-1.2, -1.9, u); pose(thief, x, z, lerp(PI, -PI / 2 + 2 * PI, ease(t, L(1, 'walks'), 0.3)) , {fl: 1.3 * lift, fr: 1.3 * lift, m: 0.8, open: 0.4}); thief.walk(t * 9, u > 0.02 && u < 0.98 ? 0.6 : 0); if (lift < 0.5) atRoom(); else { put(rm); const hp2 = th.localToWorld(new THREE.Vector3(0, 0.7, 0.75)); sr.position.set(hp2.x, hp2.y - 0.35, hp2.z); sr.rotation.set(0, th.rotation.y + PI, 0); } mv({p: [1.2, 2.2, 3.4], q: [-1.2, 0.9, -1.8]}, {p: [0.4, 2.2, 3.4], q: [-2.2, 0.9, -1.8]}, prog(t, t1h, 2)); end(rm); mark(false, 840, 560, L(1, 'out') + 0.1, t); });
  fx(L(1, 'picks'), 'grunt', 0.5); fx(L(1, 'out'), 'door', 0.5); fx(L(1, 'out') + 0.15, 'buzzer', 0.4);
  shot('bolt', t1s - 0.05, (t) => { S.parts(1); atRoom(); S.open(1.9); S.bills.forEach((b) => (b.visible = false)); S.anchors.position.y = 1.4 * drop(t, L(1, 'bolt') - 0.1, 0.35); mv({p: [0.9, 2.1, SZ + 2.4], q: [0, 0.2, SZ]}, {p: [0.7, 1.9, SZ + 2.1], q: [0, 0.2, SZ]}, prog(t, t1s, 3.4)); end(rm); badge('CONCRETE FLOOR', 540, 380, 90, L(1, 'concrete'), t, {color: '#ffd23f'}); badge('FROM THE INSIDE', 540, 500, 84, L(1, 'inside'), t, {color: '#ffffff'}); });
  fx(L(1, 'bolt') + 0.25, 'clank', 0.8); fx(L(1, 'concrete'), 'ratchet', 0.7); fx(L(1, 'inside'), 'ratchet', 0.6);
  shot('anchor', t1t - 0.05, (t) => { mood('violet'); S.parts(1); atLab(0.5); S.open(1.9); slab.visible = true; mv({p: [2.6, 1.4, 3.6], q: [0, 0.1, 0]}, {p: [2.3, 1.3, 3.2], q: [0, 0.1, 0]}, prog(t, t1t, 2)); end(lab); label('ANCHOR BOLTS', L(1, 'anchor'), t, 1200, S.anchors, [0.33, -0.3, 0.26], 74); });
  fx(L(1, 'anchor'), 'pop', 0.6);

  /* ---------- 2 crowbar -> thick door + locking bolts ---------- */
  const t2 = L(2), t2p = L(2, 'peels'), t2s = L(2, 'so'), t2w = L(2, 'with'), t2t = L(2, 'those');
  const barAt = (k) => { bar.visible = true; const d = S.door.localToWorld(new THREE.Vector3(SW / 2 - 0.02, 0.7, 0.05)); bar.position.copy(d); bar.rotation.set(0, 0, -0.9 - 0.6 * k); };
  shot('crowbar', t2 - 0.05, (t) => { S.parts(1); atRoom(); pose(thief, 0.95, SZ + 0.8, -PI / 2 - 0.5, {r: 1.4, fr: 1.0, m: 0.7}); const u = ease(t, L(2, 'crowbar') - 0.2, 0.5); barAt(0); bar.position.y += 1.2 * (1 - u); mv({p: [-2.2, 2.3, SZ + 4.2], q: [0.5, 1.1, SZ + 0.3]}, {p: [-2.0, 2.2, SZ + 3.9], q: [0.5, 1.1, SZ + 0.3]}, prog(t, t2, 2)); end(rm); });
  fx(L(2, 'crowbar'), 'clank', 0.7);
  shot('peel', t2p - 0.05, (t) => { S.parts(1); atRoom(); const k = ease(t, t2p + 0.1, 0.9); S.open(1.3 * k); barAt(k); pose(thief, 0.95, SZ + 0.8, -PI / 2 - 0.5, {r: 1.4, fr: 1.0 + 0.5 * k, m: 0.9, open: 0.5, lean: -0.2 * k}); mv({p: [-1.8, 1.7, SZ + 3.3], q: [0.5, 0.8, SZ + 0.2]}, {p: [-1.6, 1.6, SZ + 3.0], q: [0.5, 0.8, SZ + 0.2]}, prog(t, t2p, 2.8), t > t2p + 0.1 && t < t2p + 1 ? 0.025 : 0, t); end(rm); badge('LIKE A CAN OF TUNA', 540, 380, 80, L(2, 'can'), t, {color: '#ff9b8a'}); mark(false, 840, 540, L(2, 'tuna'), t); });
  fx(t2p + 0.1, 'creak', 0.8); fx(t2p + 0.5, 'scrape', 0.7); fx(L(2, 'tuna'), 'buzzer', 0.4);
  shot('thick', t2s - 0.05, (t) => { mood('sepia'); S.parts(2); atLab(0.45); S.bolt(1); pop(S.thick, t, L(2, 'thick') - 0.15); mv({p: [2.4, 1.8, 3.6], q: [0, 0.6, 0]}, {p: [2.2, 1.7, 3.2], q: [0, 0.6, 0]}, prog(t, t2s, 1.8)); end(lab); badge('THICK DOOR', 540, 380, 104, L(2, 'thick'), t, {color: '#ffd23f'}); });
  fx(L(2, 'thick') - 0.15, 'slam', 0.8);
  shot('bars', t2w - 0.05, (t) => { mood('sepia'); S.parts(2); atLab(-0.35); S.open(0.5 * (1 - ease(t, L(2, 'slide') - 0.4, 0.5))); S.bolt(ease(t, L(2, 'into'), 0.4)); const c = S.door.localToWorld(new THREE.Vector3(SW / 2, 0.62, 0)); mv({p: [c.x + 1.6, c.y + 0.9, c.z + 1.6], q: c.toArray()}, {p: [c.x + 1.4, c.y + 0.8, c.z + 1.4], q: c.toArray()}, prog(t, t2w, 3)); end(lab); badge('STEEL BARS', 540, 380, 100, L(2, 'bars'), t, {color: '#ffffff'}); });
  fx(L(2, 'slide') - 0.4, 'creak', 0.4); fx(L(2, 'into'), 'clank', 0.8); fx(L(2, 'frame'), 'clank', 0.6);
  shot('locking', t2t - 0.05, (t) => { S.parts(2); atRoom(); S.open(0.35); S.bolt(1); mv({p: [1.8, 1.7, SZ + 2.2], q: [0.3, 0.6, SZ]}, {p: [1.6, 1.6, SZ + 2.0], q: [0.3, 0.6, SZ]}, prog(t, t2t, 1.4)); end(rm); label('LOCKING BOLTS', L(2, 'locking'), t, 1200, S.bolts[1], [0, -0.12, 0], 74); });
  fx(L(2, 'locking'), 'pop', 0.6);

  /* ---------- 3 key under the mat -> combination dial ---------- */
  const t3 = L(3), t3s = L(3, 'so'), t3y = L(3, 'you'), t3t = L(3, "that's");
  const matCam = {p: [-2.3, 3.2, 5.4], q: [-3.6, 0.7, -1.8]};
  shot('mat', t3 - 0.05, (t) => { S.parts(2); atRoom(); if (key.parent !== rm) rm.add(key); const u = ease(t, L(3, 'checks'), 0.4); R.mat.rotation.x = -0.9 * u; R.mat.position.y = 0.3 * u; pose(thief, -4.25, -1.55, PI * 0.62, {lean: 0.5, l: 0.3, r: 0.6, fr: 1.0 * u, m: 0.7}); key.visible = true; key.position.set(-3.3, 0.03, -1.8); key.rotation.set(-PI / 2, 0, 0.4); if (t > L(3, 'first')) { const h = hand(thief); key.position.copy(h); key.rotation.set(0, 0, 0.5); } mv(matCam, {...matCam, p: [-2.4, 3.0, 4.9]}, prog(t, t3, 3)); end(rm); badge('UNDER THE DOORMAT', 540, 380, 80, L(3, 'doormat'), t, {color: '#ffd23f'}); });
  fx(L(3, 'checks'), 'swipe', 0.6); fx(L(3, 'first'), 'tink', 0.7);
  shot('nokey', t3s - 0.05, (t) => { mood('rose'); sr.visible = false; key.visible = true; if (key.parent !== lab) lab.add(key); key.position.set(-0.3, 1.0, 0); key.rotation.set(0, 0, 0.3 + 0.1 * Math.sin(t * 3)); key.scale.setScalar(4); mv({p: [0, 1.0, 3.4], q: [0, 1.0, 0]}, {p: [0, 1.0, 3.1], q: [0, 1.0, 0]}, prog(t, t3s, 1.8)); end(lab); badge('NO MORE KEY', 540, 380, 104, L(3, 'no'), t, {color: '#ffffff'}); mark(false, 540, 1100, L(3, 'key', 2) - 0.1, t); });
  fx(L(3, 'key', 2) - 0.1, 'buzzer', 0.5);
  const dialCam = (t, a) => { const d = S.dial.getWorldPosition(new THREE.Vector3()); mv({p: [d.x + 0.5, d.y + 0.25, d.z + 1.5], q: d.toArray()}, {p: [d.x + 0.4, d.y + 0.2, d.z + 1.25], q: d.toArray()}, prog(t, a, 3)); };
  const turns = [[L(3, 'three'), 1.4], [L(3, 'secret'), -2.2], [L(3, 'numbers'), 1.0]];
  const dialAng = (t) => turns.reduce((a, [s, d]) => a + d * ease(t, s, 0.45), 0);
  shot('dial', t3y - 0.05, (t) => { S.parts(3); atRoom(); key.scale.setScalar(1); pop(S.dial, t, L(3, 'dial') - 0.15); S.spin(dialAng(t)); sr.updateMatrixWorld(true); dialCam(t, t3y); end(rm); badge('3 SECRET NUMBERS', 540, 380, 88, L(3, 'three'), t, {color: '#ffd23f'}); });
  fx(L(3, 'dial') - 0.1, 'pop', 0.6); turns.forEach(([s]) => { fx(s, 'ratchet', 0.4); fx(s + 0.45, 'click', 0.6); });
  shot('combo', t3t - 0.05, (t) => { S.parts(3); atRoom(); S.spin(dialAng(t)); mv({p: [1.4, 1.5, SZ + 2.4], q: [0, 0.7, SZ]}, {p: [1.2, 1.4, SZ + 2.1], q: [0, 0.7, SZ]}, prog(t, t3t, 1.4)); end(rm); label('COMBINATION LOCK', L(3, 'combination'), t, 1200, S.dial, [0, 0, 0.05], 70); });
  fx(L(3, 'combination'), 'pop', 0.6);

  /* ---------- 4 listening -> false gates ---------- */
  const t4 = L(4), t4a = L(4, 'and'), t4s = L(4, 'so'), t4h = L(4, 'he', 2), t4t = L(4, 'those');
  const earPose = (o = {}) => { pose(thief, -0.78, SZ + 0.55, 0.15, {lean: 0.1, l: 0.3, r: 1.2, fr: 0.3, ...o}); thief.head.g.rotation.set(0, 1.0, 0.35); };
  shot('ear', t4 - 0.05, (t) => { S.parts(3); atRoom(); S.spin(0.4 * Math.sin((t - t4) * 1.6)); earPose({m: 0.3}); thief.head.gaze(-0.6, 0); mv({p: [0.9, 1.8, SZ + 4.4], q: [-0.4, 1.0, SZ + 0.4]}, {p: [0.8, 1.75, SZ + 4.1], q: [-0.4, 1.0, SZ + 0.4]}, prog(t, t4, 1.8)); end(rm); badge('LISTENING...', 540, 380, 96, L(4, 'ear'), t, {color: '#bff5ff'}); });
  fx(t4 + 0.2, 'tick', 0.5); fx(t4 + 0.8, 'tick', 0.5); fx(t4 + 1.3, 'tick', 0.5);
  const wheelCam = {p: [3.4, 2.4, 6.4], q: [0, 1.1, -0.3]};
  const spinW = (t, a) => wp.wheels.forEach((w, i) => (w.rot.rotation.z = a * (1 + i * 0.25)));
  shot('wheels', t4a - 0.05, (t) => { mood('blue'); sr.visible = false; wp.root.visible = true; wp.root.position.set(0, 1.2, 0); wp.fakes(false); spinW(t, 0.9 * (1 - ease(t, t4a, 1.4))); mv(wheelCam, {...wheelCam, p: [3.1, 2.3, 6.0]}, prog(t, t4a, 2)); end(lab); label('NOTCHES', L(4, 'notches'), t, 520, wp.wheels[0].gate, [0, 0, 0.1], 84); });
  fx(L(4, 'notches'), 'tick', 0.7); fx(L(4, 'inside'), 'click', 0.6);
  shot('fake', t4s - 0.05, (t) => { mood('blue'); sr.visible = false; wp.root.visible = true; wp.root.position.set(0, 1.2, 0); wp.wheels.forEach((w, i) => w.fakes.forEach((f, j) => { f.visible = t > L(4, 'fake') - 0.1 + (i * 4 + j) * 0.05; })); spinW(t, 0.3 * Math.sin((t - t4s) * 1.4)); mv(wheelCam, {...wheelCam, p: [2.9, 2.3, 5.7]}, prog(t, t4s, 2.2)); end(lab); badge('FAKE NOTCHES', 540, 380, 100, L(4, 'fake'), t, {color: '#ffd23f'}); });
  for (let i = 0; i < 6; i++) fx(L(4, 'fake') - 0.1 + i * 0.12, 'snip', 0.35);
  shot('wrong', t4h - 0.05, (t) => { S.parts(4); atRoom(); S.spin(0.25); const w = t > L(4, 'wrong') - 0.05; earPose({m: w ? -0.7 : 0.8, open: w ? 0.5 : 0}); thief.head.gaze(-0.5, 0); mv({p: [0.5, 1.6, SZ + 3.6], q: [-0.6, 1.2, SZ + 0.5]}, {p: [0.45, 1.55, SZ + 3.3], q: [-0.6, 1.2, SZ + 0.5]}, prog(t, t4h, 2)); end(rm); badge('FOUND ONE!', 540, 380, 100, L(4, 'finds'), t, {color: '#8ff07a'}); mark(false, 840, 560, L(4, 'wrong'), t); });
  fx(L(4, 'finds') + 0.2, 'ding', 0.4); fx(L(4, 'wrong'), 'buzzer', 0.6);
  shot('gates', t4t - 0.05, (t) => { mood('teal'); sr.visible = false; wp.root.visible = true; wp.root.position.set(0, 1.2, 0); spinW(t, 0.15); mv({p: [-2.8, 2.6, 5.8], q: [0, 1.1, -0.3]}, {p: [-2.6, 2.5, 5.4], q: [0, 1.1, -0.3]}, prog(t, t4t, 1.6)); end(lab); label('FALSE GATES', L(4, 'false'), t, 1200, wp.wheels[0].fakes[1], [0, 0, 0.1], 76); });
  fx(L(4, 'false'), 'pop', 0.6);

  /* ---------- 5 the drill -> hardplate ---------- */
  const t5 = L(5), t5s = L(5, 'so'), t5b = L(5, 'the'), t5t = L(5, "that's");
  const drillAt = (k) => { drill.root.visible = true; if (drill.root.parent !== rm) rm.add(drill.root); const d = S.dial.localToWorld(new THREE.Vector3(0.12, 0.05, 0.12 + 0.5 * (1 - k))); drill.root.position.copy(d); drill.root.rotation.set(0, PI / 2, 0); };
  shot('mad', t5 - 0.05, (t) => { S.parts(4); atRoom(); const k = ease(t, L(5, 'drill') - 0.1, 0.5); front(thief, {m: -0.9, r: 0.5, fr: 1.2, l: 0.3}); drillAt(k); drill.root.position.lerp(hand(thief), 1 - k); drill.chuck.rotation.x = t * 30 * k; mv({p: [2.4, 1.9, SZ + 3.4], q: [-0.2, 1.0, SZ + 0.3]}, {p: [2.2, 1.8, SZ + 3.1], q: [-0.2, 1.0, SZ + 0.3]}, prog(t, t5, 2)); end(rm); badge('MAD', 540, 380, 130, L(5, 'mad'), t, {color: '#ff6b5a'}); });
  fx(L(5, 'mad'), 'grunt', 0.5); fx(L(5, 'drill'), 'saw', 0.6);
  shot('plate', t5s - 0.05, (t) => { mood('green'); sr.visible = false; pop(hp, t, L(5, 'plate') - 0.15); hp.position.set(0, 1.4, 0); hp.rotation.set(0, 0.3, 0); mv({p: [2.4, 2.4, 6.8], q: [0, 1.4, 0]}, {p: [2.2, 2.3, 6.4], q: [0, 1.4, 0]}, prog(t, t5s, 2.4)); end(lab); badge('HARD STEEL BALLS', 540, 380, 88, L(5, 'balls') - 0.2, t, {color: '#ffd23f'}); });
  fx(L(5, 'plate') - 0.15, 'clank', 0.8); fx(L(5, 'balls') - 0.2, 'pops', 0.6);
  shot('skate', t5b - 0.05, (t) => { mood('green'); sr.visible = false; hp.visible = true; hp.scale.setScalar(1); hp.position.set(0, 1.4, 0); hp.rotation.set(0, 0.3, 0); const D = drill.root; D.visible = true; if (D.parent !== lab) lab.add(D); D.scale.setScalar(3); const sk = Math.sin(t * 9) * 0.25 * ease(t, L(5, 'skates'), 0.2); const snapped = t > L(5, 'snaps'); D.position.copy(hp.localToWorld(new THREE.Vector3(0.18 + sk, 0.1 + 0.4 * Math.cos(t * 7) * 0.2, 1.3))); D.rotation.set(0, PI / 2 + 0.3, 0.05 * Math.sin(t * 40)); drill.chuck.rotation.x = t * 40; drill.bit.visible = true; drill.bit.scale.set(1, snapped ? 0.35 : 1, 1); drill.tip.visible = snapped; if (snapped) { const u = t - L(5, 'snaps'); drill.tip.position.set(0.32, -2.2 * u * u, 0.1 * u); drill.tip.rotation.set(u * 6, 0, PI / 2 + u * 4); } sparks.forEach((s, i) => { const u = ((t * 2.2 + rnd(i)) % 1); s.visible = !snapped && t > L(5, 'skates') - 0.1; const o = hp.localToWorld(new THREE.Vector3(0.18 + sk, 0.1, 0.3)); s.position.set(o.x + (rnd(i + 2) - 0.5) * 1.8 * u, o.y + 1.2 * u - 2.4 * u * u, o.z + 0.6 * u); }); mv({p: [5.6, 2.4, 4.4], q: [0.3, 1.4, 0.4]}, {p: [5.3, 2.3, 4.1], q: [0.3, 1.4, 0.4]}, prog(t, t5b, 2.5), snapped ? 0 : 0.02, t); end(lab); badge('SKATES', 540, 340, 96, L(5, 'skates'), t, {color: '#ffffff'}); badge('SCREAMS', 540, 450, 96, L(5, 'screams'), t, {color: '#ffd23f'}); badge('SNAPS!', 540, 560, 110, L(5, 'snaps'), t, {color: '#ff6b5a'}); });
  hum.push({name: 'saw', a: L(5, 'skates') - 0.1, b: L(5, 'snaps'), gain: 0.5}); fx(L(5, 'screams'), 'screech', 0.5); fx(L(5, 'snaps'), 'snap', 0.9); fx(L(5, 'snaps') + 0.5, 'tink', 0.6);
  shot('hardplate', t5t - 0.05, (t) => { mood('green'); S.parts(5); atLab(-2.6); S.open(1.6); const p = S.hard.getWorldPosition(new THREE.Vector3()); mv({p: [p.x - 1.2, p.y + 0.6, p.z + 1.6], q: p.toArray()}, {p: [p.x - 1.0, p.y + 0.5, p.z + 1.4], q: p.toArray()}, prog(t, t5t, 1.4)); end(lab); label('HARDPLATE', L(5, 'hardplate'), t, 1200, S.hard, [0, 0, -0.02], 80); });
  fx(L(5, 'hardplate'), 'pop', 0.6);

  /* ---------- 6 all night -> glass relocker ---------- */
  const t6 = L(6), t6h = L(6, 'he', 2), t6p = L(6, 'hidden'), t6a = L(6, 'and', 3), t6e = L(6, 'even'), t6t = L(6, "that's");
  const crack = L(6, 'cracks');
  shot('night', t6 - 0.05, (t) => { S.parts(5); atRoom(); R.win.material.color.set(0x23305a); bitsPile.visible = true; const k = ease(t, t6, 0.5); front(thief, {m: -0.4, r: 0.5, fr: 1.2, l: 0.3}); thief.head.blink(0.5); drillAt(1); drill.chuck.rotation.x = t * 30; mv({p: [2.6, 2.3, SZ + 4.0], q: [-0.3, 1.0, SZ]}, {p: [2.4, 2.2, SZ + 3.7], q: [-0.3, 1.0, SZ]}, prog(t, t6, 2.1)); end(rm); badge('ALL NIGHT', 540, 380, 104, L(6, 'night'), t, {color: '#bff5ff'}); });
  hum.push({name: 'saw', a: t6, b: t6h + 0.5, gain: 0.35});
  const backCam = (t, a, d = 2) => { sr.updateMatrixWorld(true); const p = S.lockbox.getWorldPosition(new THREE.Vector3()), c1 = S.door.localToWorld(new THREE.Vector3(0.3, 1.25, -1.9)), c2 = S.door.localToWorld(new THREE.Vector3(0.25, 1.2, -1.6)); mv({p: c1.toArray(), q: p.toArray()}, {p: c2.toArray(), q: p.toArray()}, prog(t, a, d)); };
  const backPose = () => { S.parts(6); atLab(0.2); S.open(1.9); };
  shot('glass', t6h - 0.05, (t) => { mood('rose'); backPose(); S.relock(t < crack ? 0 : Math.min(0.08, (t - crack) * 0.3)); const D = drill.root; D.visible = true; if (D.parent !== lab) lab.add(D); D.scale.setScalar(1); const bp = S.lockbox.localToWorld(new THREE.Vector3(0.05, 0.05, -0.05 - 0.15 * ease(t, t6h, 0.8))); D.position.copy(bp); D.rotation.set(0, -PI / 2, 0); drill.chuck.rotation.x = t * 30; drill.root.children[0].visible = false; backCam(t, t6h); end(lab); badge('GLASS', 540, 380, 110, L(6, 'glass'), t, {color: '#bff5ff'}); });
  fx(crack, 'crack', 0.8); fx(crack + 0.15, 'shatter', 0.6);
  shot('pins', t6p - 0.05, (t) => { mood('rose'); backPose(); S.relock(0.2 + ease(t, L(6, 'snap'), 0.25) * 1.2); backCam(t, t6p); end(lab); label('PINS', L(6, 'pins'), t, 1200, S.pins[0], [0, 0.1, 0], 84); badge('SNAP!', 540, 380, 120, L(6, 'snap'), t, {color: '#ff6b5a'}); });
  fx(L(6, 'snap'), 'snap', 0.8); fx(L(6, 'snap') + 0.08, 'clank', 0.7);
  shot('locked', t6a - 0.05, (t) => { S.parts(6); atRoom(); R.win.material.color.set(0x23305a); bitsPile.visible = true; const tug = Math.sin((t - t6a) * 14) * 0.08; front(thief, {m: -0.9, open: 0.4, r: 0.4, fr: 1.4, l: 0.4, fl: 1.4, lean: -0.25 + tug}); mv({p: [2.3, 1.8, SZ + 3.2], q: [-0.3, 0.9, SZ]}, {p: [2.1, 1.7, SZ + 2.9], q: [-0.3, 0.9, SZ]}, prog(t, t6a, 2), 0.01, t); end(rm); badge('LOCKED FOR GOOD', 540, 380, 88, L(6, 'locks'), t, {color: '#ff6b5a'}); });
  fx(L(6, 'locks'), 'rattle', 0.7); fx(L(6, 'good'), 'clank', 0.6);
  shot('owner', t6e - 0.05, (t) => { S.parts(6); atRoom(); front(owner, {r: 0.4, fr: 1.3, m: t > L(6, "won't") ? -0.7 : 0.4, open: t > L(6, "won't") ? 0.4 : 0}); S.spin(dialAng(L(3, 'numbers') + 1) + 1.2 * ease(t, t6e, 1.5)); dialCam(t, t6e); end(rm); badge('YOUR NUMBERS', 540, 380, 96, L(6, 'numbers'), t, {color: '#ffd23f'}); mark(false, 840, 540, L(6, "won't"), t); });
  fx(t6e + 0.2, 'ratchet', 0.4); fx(L(6, "won't"), 'buzzer', 0.6);
  shot('relocker', t6t - 0.05, (t) => { mood('violet'); backPose(); S.relock(1.6); backCam(t, t6t, 1.2); end(lab); label('RELOCKER', L(6, 'relocker'), t, 1200, S.glass, [0, 0, 0], 84); });
  fx(L(6, 'relocker'), 'pop', 0.6);

  /* ---------- 7 kitchen fire -> fire lining ---------- */
  const t7 = L(7), t7a = L(7, 'and'), t7y = L(7, 'your'), t7s = L(7, 'so'), t7f = L(7, 'fire'), t7t = L(7, "that's");
  shot('turkey', t7 - 0.05, (t) => { S.parts(6); atRoom(); pose(owner, 2.7, -1.1, PI + 0.5, {r: 0.6, fr: 1.2, m: t > L(7, 'burn') + 0.4 ? -0.8 : 0.5, open: t > L(7, 'burn') + 0.4 ? 0.7 : 0}); R.fire(t, 0.22 * ease(t, L(7, 'turkey') + 0.2, 0.6)); mv({p: [5.4, 2.9, 2.6], q: [3.1, 1.3, -2.0]}, {p: [5.2, 2.8, 2.3], q: [3.1, 1.3, -2.0]}, prog(t, t7, 1.5)); end(rm); });
  fx(L(7, 'burn'), 'sizzle', 0.6); fx(L(7, 'turkey') + 0.2, 'fire', 0.6);
  shot('kitchen', t7a - 0.05, (t) => { S.parts(6); atRoom(); R.fire(t, 0.22 + 0.78 * ease(t, t7a + 0.2, 1.2)); S.glow(0.5 * ease(t, L(7, 'up'), 0.6)); pose(owner, 1.2, 0.6, 0.3, {l: 2.6, r: 2.6, m: -0.8, open: 0.8}); mv({p: [0.6, 3.2, 5.6], q: [0.6, 1.0, -2]}, {p: [0.4, 3.0, 5.2], q: [0.6, 1.0, -2]}, prog(t, t7a, 1.8)); end(rm); badge('WHOLE KITCHEN', 540, 380, 96, L(7, 'kitchen'), t, {color: '#ff9b8a'}); });
  hum.push({name: 'crackle', a: t7a, b: t7f + 3.5, gain: 0.45}); fx(L(7, 'up'), 'burst', 0.6);
  shot('toast', t7y - 0.05, (t) => { S.parts(6); atRoom(); R.fire(t, 1); S.glow(0.5 + 0.4 * ease(t, t7y, 1.2)); mv({p: [1.3, 1.3, SZ + 2.4], q: [0, 0.6, SZ]}, {p: [1.1, 1.2, SZ + 2.0], q: [0, 0.6, SZ]}, prog(t, t7y, 2.2)); end(rm); badge('TOAST?', 540, 380, 130, L(7, 'toast'), t, {color: '#ff6b5a'}); });
  fx(L(7, 'toast'), 'groan', 0.5);
  shot('lining', t7s - 0.05, (t) => { mood('teal'); S.parts(7); atLab(0.4); S.open(1.6); S.bills.forEach((b) => (b.visible = false)); pop(S.lining, t, L(7, 'plaster') - 0.15); mv({p: [1.2, 1.9, 2.6], q: [0, 0.6, 0]}, {p: [1.0, 1.8, 2.3], q: [0, 0.6, 0]}, prog(t, t7s, 3)); end(lab); badge('PLASTER', 540, 360, 100, L(7, 'plaster'), t, {color: '#ffffff'}); badge('HOLDS WATER', 540, 480, 96, L(7, 'water'), t, {color: '#bff5ff'}); });
  fx(L(7, 'plaster') - 0.15, 'squish', 0.7); fx(L(7, 'water'), 'drip', 0.7);
  shot('steam', t7f - 0.05, (t) => { S.parts(7); atRoom(); R.fire(t, 1); S.glow(0.6); R.steam.forEach((s, i) => { const u = ((t - t7f) * 0.6 + rnd(i)) % 1; s.visible = t > t7f + 0.3; s.position.set((rnd(i + 1) - 0.5) * 1.0, 0.6 + 1.4 * u + (i % 3) * 0.2, SZ + 0.45 + 0.2 * rnd(i + 5)); s.scale.setScalar(0.6 + 1.4 * u); }); mv({p: [1.4, 1.6, SZ + 2.8], q: [0, 0.9, SZ]}, {p: [1.2, 1.5, SZ + 2.4], q: [0, 0.9, SZ]}, prog(t, t7f, 3.6)); end(rm); badge('STEAM', 540, 360, 110, L(7, 'steam'), t, {color: '#ffffff'}); badge('INSIDE STAYS COOLER', 540, 480, 80, L(7, 'stays'), t, {color: '#8ff07a'}); if (t > L(7, 'cooler')) mark(true, 540, 600, L(7, 'cooler'), t); });
  hum.push({name: 'steam', a: t7f + 0.3, b: t7t + 0.2, gain: 0.5}); fx(L(7, 'cooler'), 'ding', 0.6);
  shot('fireline', t7t - 0.05, (t) => { mood('teal'); S.parts(7); atLab(0.4); S.open(1.6); S.bills.forEach((b) => (b.visible = false)); mv({p: [1.0, 1.8, 2.3], q: [0, 0.6, 0]}, {p: [0.9, 1.75, 2.1], q: [0, 0.6, 0]}, prog(t, t7t, 1.4)); end(lab); label('FIRE LINING', L(7, 'fire', 2), t, 1200, S.lining.children[2], [0, 0, 0], 80); });
  fx(L(7, 'fire', 2), 'pop', 0.6);

  /* ---------- 8 nobody, including you -> loop ---------- */
  const t8 = L(8), t8i = L(8, 'including'), t8f = L(8, 'forgot'), t8s = L(8, 'so');
  const tryCam = {p: [2.4, 1.9, SZ + 3.4], q: [-0.25, 0.9, SZ]};
  shot('carry', t8 - 0.05, (t) => { S.parts(7); atRoom(); front(thief, {m: -0.8, open: 0.6, l: 0.5, r: 0.5, fl: 1.3, fr: 1.3, lean: 0.3 + 0.05 * Math.sin(t * 30)}); mv(tryCam, tryCam, 0); end(rm); badge('CARRY IT?', 540, 380, 100, L(8, 'carry'), t, {color: '#ffffff'}); mark(false, 840, 540, L(8, 'carry') + 0.25, t); });
  fx(L(8, 'carry'), 'grunt', 0.6);
  shot('pry', L(8, 'pry') - 0.05, (t) => { S.parts(7); atRoom(); pose(thief, 0.95, SZ + 0.8, -PI / 2 - 0.5, {r: 1.4, fr: 1.0, m: -0.6}); barAt(0.1 * Math.sin(t * 40)); mv({p: [-2.2, 2.0, SZ + 3.6], q: [0.4, 0.9, SZ + 0.2]}, {p: [-2.2, 2.0, SZ + 3.6], q: [0.4, 0.9, SZ + 0.2]}, 0); end(rm); badge('PRY IT?', 540, 380, 100, L(8, 'pry'), t, {color: '#ffffff'}); mark(false, 840, 540, L(8, 'pry') + 0.2, t); });
  fx(L(8, 'pry'), 'clank', 0.7);
  shot('hear', L(8, 'hear') - 0.05, (t) => { S.parts(7); atRoom(); earPose({m: -0.5}); mv(tryCam, tryCam, 0); end(rm); badge('HEAR IT?', 540, 380, 100, L(8, 'hear'), t, {color: '#ffffff'}); mark(false, 840, 540, L(8, 'hear') + 0.2, t); });
  fx(L(8, 'hear') + 0.1, 'tick', 0.5);
  shot('drillit', L(8, 'drill') - 0.05, (t) => { S.parts(7); atRoom(); front(thief, {m: -0.9, r: 0.5, fr: 1.2, l: 0.3}); drillAt(1); drill.chuck.rotation.x = t * 30; drill.bit.scale.set(1, 0.35, 1); mv(tryCam, tryCam, 0); end(rm); badge('DRILL IT?', 540, 380, 100, L(8, 'drill'), t, {color: '#ffffff'}); mark(false, 840, 540, L(8, 'drill') + 0.25, t); });
  fx(L(8, 'drill'), 'snap', 0.7);
  shot('you', t8i - 0.05, (t) => { S.parts(7); atRoom(); front(owner, {r: 0.4, fr: 1.3, m: 0.6}); S.spin(0.5 * Math.sin(t * 2)); mv({p: [2.3, 1.8, SZ + 3.1], q: [-0.3, 1.0, SZ]}, {p: [2.1, 1.7, SZ + 2.8], q: [-0.3, 1.0, SZ]}, prog(t, t8i, 1.4)); end(rm); badge('INCLUDING YOU', 540, 380, 96, L(8, 'including'), t, {color: '#ffd23f'}); });
  shot('forgot', t8f - 0.2, (t) => { S.parts(7); atRoom(); front(owner, {l: 2.4, r: 0.3, m: -0.6, open: 0.3}); owner.head.g.rotation.set(0, 0, 0.15 * Math.sin(t * 4)); mv({p: [2.3, 1.7, SZ + 1.8], q: [FX, 1.25, FZ]}, {p: [2.1, 1.65, SZ + 1.7], q: [FX, 1.25, FZ]}, prog(t, t8f, 1.4)); end(rm); badge('???', 540, 380, 140, L(8, 'numbers'), t, {color: '#ffffff'}); });
  fx(L(8, 'numbers'), 'boing', 0.5);
  shot('end', t8s - 0.05, (t) => { S.parts(0); atRoom(); S.open(1.9); mv({...boxCam, p: [1.9, 1.5, SZ + 3.1]}, boxCam, prog(t, t8s, F.duration - t8s)); end(rm); });
  fx(t8s, 'whoosh', 0.5);

  hum.push({name: 'musicA', a: 0, b: F.duration, gain: 1});
  const film = F.done(), fr0 = film.frame;
  film.frame = (t) => { curT = t; fr0(t); };
  return film;
};
