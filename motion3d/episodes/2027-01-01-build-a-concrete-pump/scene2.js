// Concrete pump film, second half: boom, outriggers, power lines, priming, the sponge ball.
import {THREE, clamp, lerp, prog, smooth, ease, spring, drop, squash, noise, rnd, mesh, group, box, ball, cyl, ringGeo, flat, toon, tube} from '../../lib/core.js';
import {FOLD, SEG, RED, WHITE, STEEL, DARK, GREY, CONC, YEL} from './pumper.js';

export const part2 = ({st, F, k, put, keep, mark, blobs, spray, stand, cheer, you, mate, end, hook, hookCam, pose, UP, SIDE, twr, wet, pour, half, job, town, labA, labB, labD, labE, labF, rig, pump, sT, hopG, soup, outP, rc}) => {
  const PI = Math.PI, {O, L, shot, fx, label, badge} = F;
  const SPONGE = 0xffd23f;
  /** Truck at the tower with the boom up over the fifth floor. u = unfold 0..1 */
  const atTower = (n, u = 1) => { k.parts(n); put(job); twr.visible = true; k.slewTo(PI); pose(u, UP); if (n >= 5) k.out(1, 1, 1); };
  const crew = (t, on = false) => { const u = stand(mate, job, -11.2, 6.8, 0.6, 0.6); mate.position.y = 6.8 + cheer(u, t, on); return u; };

  /* 6. the pour is on the fifth floor */
  shot('fifth', L(6) - 0.06, (t, a) => {
    k.parts(3); put(job); twr.visible = true; wet.scale.set(0.01, 1, 0.01); crew(t, true); const c = smooth(prog(t, a, 1.6));
    st.move({p: [-7, 1.6, 17], q: [-9, 1.2, 0], fov: 36}, {p: [-6, 5.5, 19], q: [-10.5, 6.2, 0], fov: 36}, c); end(job); badge('5TH FLOOR', 540, 300, 116, L(6, 'fifth') - 0.1, t); mark(false, 800, 1000, L(6, 'floor') + 0.1, t, 70);
  });
  fx(L(6), 'whoosh', 0.5); fx(L(6, 'fifth'), 'pop', 0.5); fx(L(6, 'floor') + 0.1, 'buzz', 0.4);
  shot('arm', L(6, 'so') - 0.05, (t, a) => {
    k.parts(4); put(job); twr.visible = true; wet.scale.set(0.01, 1, 0.01); crew(t); k.slewTo(PI); const d = drop(t, a, 0.4); k.tur.position.y = 1.35 + 6 * d; pose(0.42 * ease(t, L(6, 'folding') - 0.2, 1.8), UP);
    st.move({p: [1, 4.5, 19], q: [-2.2, 3.2, 0], fov: 34}, {p: [0, 5.5, 22], q: [-3, 4.2, 0], fov: 34}, smooth(prog(t, a, 3))); end(job); badge('FOLDING STEEL ARM', 540, 300, 88, L(6, 'folding') - 0.1, t);
  });
  fx(L(6, 'so') + 0.35, 'clang', 0.8); fx(L(6, 'folding') - 0.2, 'hyd', 0.6); fx(L(6, 'steel'), 'ratchet', 0.4);
  shot('reach', L(6, 'reach') - 0.05, (t, a) => {
    atTower(4, 0.42 + 0.58 * ease(t, a, 1.7)); wet.scale.set(0.01, 1, 0.01); crew(t);
    st.move({p: [-2, 5, 36], q: [-5.2, 5.6, 0], fov: 36}, {p: [-3, 6, 38], q: [-5.2, 6.2, 0], fov: 36}, smooth(prog(t, a, 2.6))); end(job);
    const q = clamp(spring(t, L(6, 'hundred') - 0.1, 2.4, 8), 0, 1.2); if (q > 0.02) { const p0 = st.px(new THREE.Vector3(3.5, 0, 0)), p1 = st.px(new THREE.Vector3(3.5, 12.5, 0)), c = st.c; c.save(); c.lineCap = 'round'; for (const [w, col] of [[22, '#1b1830'], [10, '#FFD23F']]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(p0[0], p0[1]); c.lineTo(p0[0], lerp(p0[1], p1[1], Math.min(1, q))); c.stroke(); } c.restore(); O.text('120+ FT', 540, 300, 130, {scale: q, color: '#FFD23F'}); }
  });
  fx(L(6, 'reach'), 'hyd', 0.7); fx(L(6, 'hundred') - 0.1, 'slide', 0.5); fx(L(6, 'up'), 'ding', 0.5);
  shot('boom', L(6, "that's") - 0.05, (t, a) => {
    atTower(4, 1); crew(t, true); const g = ease(t, a + 0.2, 2.5); wet.scale.set(0.3 + 1.5 * g, 1, 0.3 + 1.5 * g); pour(t, (b) => b > a + 0.1);
    st.move({p: [-17, 9.5, 12], q: [-9.5, 7.4, 0], fov: 36}, {p: [-16, 9.2, 11], q: [-9.5, 7.4, 0], fov: 36}, smooth(prog(t, a, 2))); end(job); label('BOOM', L(6, 'boom') - 0.1, t, 330, k.joints[3], [1.2, 0, 0]); mark(true, 860, 560, L(6, 'boom') + 0.15, t, 60);
  });
  fx(L(6, "that's"), 'pour', 0.6); fx(L(6, 'boom'), 'pop', 0.5);

  /* 7. swing it out to the side: there goes the truck */
  const dust = blobs(job, 14, [0xe9d2b0, 0xf3e3c8], 0.3);
  const sideways = (t, a) => { k.parts(4); put(job); twr.visible = false; const sw = ease(t, a + 0.1, 1.9); k.slewTo(lerp(PI, -PI / 2, sw) - (sw > 0.5 ? 0 : 0)); k.slew.rotation.y = PI + (PI / 2) * sw; pose(0.35 + 0.65 * sw, SIDE, 0.05); return sw; };
  shot('side', L(7) - 0.06, (t, a) => {
    const sw = sideways(t, a); k.tip(0.05 * smooth(clamp((sw - 0.7) / 0.3))); const u = stand(you, job, 5.6, 0, 3.4, -0.6); u.head.rotation.x = -0.2;
    st.move({p: [15, 6, 20], q: [0, 2.6, 3], fov: 36}, {p: [16, 5.5, 22], q: [0, 2.4, 4], fov: 36}, smooth(prog(t, a, 2.4))); end(job); badge('OUT TO THE SIDE...', 540, 300, 88, L(7, 'out') - 0.1, t);
  });
  fx(L(7), 'hyd', 0.6); fx(L(7, 'side'), 'creak', 0.6);
  const tipT = (t) => { const g = L(7, 'and') - 0.05, u = clamp((t - g) / 0.85); return 0.05 + (PI / 2 - 0.12 - 0.05) * (u * u) + (u >= 1 ? 0.05 * Math.exp(-6 * (t - g - 0.85)) * Math.cos(20 * (t - g - 0.85)) : 0); };
  shot('goes', L(7, 'and') - 0.05, (t, a) => {
    sideways(a, a - 3); k.tip(tipT(t)); const hit = a + 0.85, u = stand(you, job, 6.2, 0, 3.0, -0.9); u.armL.rotation.z = -2.6; u.armR.rotation.z = 2.6; you.position.x = 6.2 + 1.2 * ease(t, a + 0.2, 0.6); spray(dust, {x: 0, y: 0.2, z: 3.2}, t, (b) => b > hit && b < hit + 0.5, [0, 2.5, 1.5], 4, 1.2);
    st.move({p: [16, 5.5, 22], q: [0, 2.4, 4], fov: 36}, {p: [17, 4.5, 24], q: [0, 1.8, 5], fov: 36}, smooth(prog(t, a, 1.2)), t > hit ? 0.12 * Math.exp(-5 * (t - hit)) : 0, t); end(job); badge('THERE GOES THE TRUCK', 540, 300, 84, L(7, 'there') - 0.05, t, {color: '#ff8a8a'});
  });
  fx(L(7, 'and'), 'creak', 0.8); fx(L(7, 'and') + 0.8, 'crash', 1.0); fx(L(7, 'and') + 0.95, 'rattle', 0.6);
  shot('feet', L(7, 'okay') - 0.05, (t, a) => {
    sideways(a, a - 3); k.tip(PI / 2 - 0.12); const u = stand(you, job, 7.6, 0, 5.4, -1.2, 1.3); const sh = Math.sin((t - a) * 5); u.armL.rotation.z = -1.3 - 0.2 * sh; u.armR.rotation.z = 1.3 + 0.2 * sh; u.armL.rotation.x = u.armR.rotation.x = -0.4; u.head.rotation.z = 0.15 * sh;
    st.move({p: [13, 3.2, 14], q: [5.5, 1.5, 4.5], fov: 34}, {p: [12.4, 3, 13], q: [5.5, 1.4, 4.5], fov: 34}, smooth(prog(t, a, 2))); end(job); badge('WE FORGOT THE FEET', 540, 330, 92, L(7, 'we') - 0.1, t); mark(false, 300, 620, L(7, 'feet') - 0.05, t, 70);
  });
  fx(L(7, 'okay'), 'boing', 0.5); fx(L(7, 'feet'), 'buzz', 0.5);

  /* 8. outriggers */
  shot('legs', L(8) - 0.06, (t, a) => {
    k.parts(5); put(job); twr.visible = false; k.out(ease(t, L(8, 'stretch') - 0.2, 1.3), 0, 0);
    st.move({p: [-0.5, 21, 9], q: [-0.5, 0, 0.2], fov: 36}, {p: [-0.5, 23, 8], q: [-0.5, 0, 0.2], fov: 36}, smooth(prog(t, a, 2.4))); end(job); badge('FOUR LEGS', 540, 300, 116, L(8, 'four') - 0.1, t);
  });
  fx(L(8, 'stretch') - 0.2, 'hyd', 0.7); for (let i = 0; i < 4; i++) fx(L(8, 'four') + i * 0.12, 'tick', 0.5);
  const arrows = [...Array(4)].map((_, i) => keep(mesh(new THREE.ConeGeometry(0.16, 0.5, 12), 0x7CFC8A, {parent: job, line: 3, shadow: false, glow: 0.5})));
  shot('pads', L(8, 'and') - 0.05, (t, a) => {
    k.parts(5); put(job); twr.visible = false; const p = clamp(spring(t, a + 0.05, 2.6, 7), 0, 1.2), d = ease(t, L(8, 'plant') - 0.05, 0.5); k.out(1, d, p); const l = k.legs[2]; k.root.updateMatrixWorld(true); const w = l.pad.getWorldPosition(new THREE.Vector3()); const sp = ease(t, L(8, 'spread') - 0.1, 0.6);
    arrows.forEach((m, i) => { const ang = i * PI / 2 + PI / 4; m.visible = sp > 0.02; m.position.set(w.x + Math.cos(ang) * (0.5 + 0.7 * sp), 0.12, w.z + Math.sin(ang) * (0.5 + 0.7 * sp)); m.rotation.set(PI / 2, 0, -ang + PI / 2, 'YXZ'); m.rotation.set(0, 0, 0); m.lookAt(w.x + Math.cos(ang) * 9, 0.12, w.z + Math.sin(ang) * 9); m.rotateX(PI / 2); });
    st.move({p: [w.x - 3, 2.6, w.z + 6.5], q: [w.x, 0.5, w.z], fov: 34}, {p: [w.x - 2.4, 2.2, w.z + 5.6], q: [w.x, 0.4, w.z], fov: 34}, smooth(prog(t, a, 2.4)), t > L(8, 'plant') + 0.4 && t < L(8, 'plant') + 0.7 ? 0.03 : 0, t); end(job); badge('WIDE PADS', 540, 300, 110, L(8, 'wide') - 0.1, t); badge('SPREAD THE WEIGHT', 540, 420, 72, L(8, 'spread') - 0.1, t, {color: '#7CFC8A'});
  });
  fx(L(8, 'and'), 'thump', 0.6); fx(L(8, 'plant') + 0.4, 'thump', 0.9); fx(L(8, 'spread'), 'slide', 0.4);
  shot('outriggers', L(8, 'those') - 0.05, (t, a) => {
    k.parts(5); put(job); twr.visible = false; k.out(1, 1, 1); k.slew.rotation.y = PI * 1.5; pose(1, SIDE, 0.05); const u = stand(you, job, 6.4, 0, 4.6, -0.8); you.position.y = cheer(u, t, true);
    st.move({p: [15, 7, 21], q: [0, 2.2, 3.5], fov: 36}, {p: [14, 6.5, 20], q: [0, 2.2, 3.5], fov: 36}, smooth(prog(t, a, 2))); end(job); label('OUTRIGGERS', L(8, 'outriggers') - 0.1, t, 330, k.legs[0].pad, [0, 0.2, 0]); mark(true, 300, 560, L(8, 'outriggers') + 0.15, t, 64);
  });
  fx(L(8, 'those'), 'ding', 0.5); fx(L(8, 'outriggers'), 'pop', 0.5);

  /* 9. power lines */
  const wires = group(town, {p: [-2, 0, -4.5]}); for (const x of [-12, 0, 12]) { mesh(cyl(0.16, 0.2, 9, 12), 0x8a6240, {parent: wires, p: [x, 4.5, 0], line: 4}); mesh(box(0.18, 0.18, 2.6, 0.03), 0x8a6240, {parent: wires, p: [x, 8.4, 0], line: 3}); for (const z of [-1.1, 0, 1.1]) mesh(cyl(0.08, 0.1, 0.25, 8), 0xdfe5ef, {parent: wires, p: [x, 8.62, z], line: 3}); }
  for (const z of [-1.1, 0, 1.1]) mesh(cyl(0.035, 0.035, 30, 6), 0x2c2a40, {parent: wires, p: [0, 8.7, z], r: [0, 0, PI / 2], line: 0, shadow: false});
  const zone = mesh(cyl(1, 1, 30, 40), 0xff4b4b, {parent: wires, p: [0, 8.7, 0], r: [0, 0, PI / 2], mat: flat(0xff4b4b, 0.2), line: 0, shadow: false}); const bolt = keep(mesh(ball(0.5, 12, 8), 0xfff27a, {parent: town, glow: 1, line: 0, shadow: false}));
  const nearWire = (t, a, r) => { k.parts(5); put(town, -2, 0, 3.2); k.out(1, 1, 1); k.slew.rotation.y = PI / 2; const up = ease(t, a, 1.5); pose(1, [lerp(0.5, 1.0, up), -0.45, -0.3, lerp(-0.6, -0.25, up)], 0.05); zone.scale.set(r, 1, r); };
  shot('power', L(9) - 0.06, (t, a) => {
    const r = 2.6 * clamp(spring(t, L(9, 'twenty') - 0.25, 2.2, 7), 0, 1.15); nearWire(t, a, Math.max(0.01, r)); const tip = k.at(3, 1); bolt.visible = t < L(9, 'twenty') - 0.25 && Math.sin(t * 40) > 0.2; bolt.position.set(tip.x, tip.y + 0.6, tip.z - 0.5); bolt.scale.setScalar(0.5 + 0.4 * Math.sin(t * 55));
    st.move({p: [13, 6, 16], q: [-2, 6.2, -1], fov: 36}, {p: [12, 6.5, 15], q: [-2, 6.4, -1], fov: 36}, smooth(prog(t, a, 2.4))); end(town); badge('20 FT', 540, 300, 150, L(9, 'twenty') - 0.1, t, {color: '#ff8a8a'}); badge('KEEP AWAY', 540, 430, 80, L(9, 'power') - 0.1, t);
  });
  fx(L(9), 'hyd', 0.5); fx(L(9) + 0.5, 'zap', 0.6); fx(L(9, 'twenty') - 0.2, 'beep', 0.6); fx(L(9, 'power'), 'pop', 0.4);
  shot('more', L(9, 'higher') - 0.05, (t, a) => {
    const r = 2.6 + 2.2 * clamp(spring(t, a + 0.1, 2.2, 7), 0, 1.15); nearWire(a + 9, a, r); pose(1, [lerp(1.0, 0.55, ease(t, a + 0.1, 0.8)), -0.45, -0.3, -0.5], 0.05);
    st.move({p: [-2, 7.5, 24], q: [-2, 6, 0], fov: 36}, {p: [-2, 7.5, 26], q: [-2, 6, 0], fov: 36}, smooth(prog(t, a, 2))); end(town); badge('MORE VOLTS', 540, 300, 104, a + 0.1, t); badge('MORE ROOM', 540, 420, 104, L(9, 'even') - 0.1, t, {color: '#ff8a8a'});
  });
  fx(L(9, 'higher'), 'zap', 0.5); fx(L(9, 'even'), 'beep', 0.6);

  /* 10. priming: a pipe cut open */
  const pp = keep(group(labD)); pp.add(half(0.82, 10.4, 0x8c93a8)); for (const s of [1, -1]) mesh(box(10.5, 0.12, 0.12, 0.03), DARK, {parent: pp, p: [0, s * 0.85, 0], line: 4}); for (const x of [-5.2, 5.2]) mesh(ringGeo(0.84, 0.09, 30), DARK, {parent: pp, p: [x, 0, 0], r: [0, PI / 2, 0], line: 3});
  const lining = half(0.78, 1, 0xa9adb8); pp.add(lining);
  const plug = mesh(cyl(0.74, 0.74, 1, 26), CONC, {parent: pp, r: [0, 0, PI / 2], line: 3}), grout = mesh(cyl(0.74, 0.74, 1.6, 26), 0xf3e2b8, {parent: pp, r: [0, 0, PI / 2], line: 3}), peb = [...Array(11)].map((_, i) => mesh(ball(0.15 + 0.08 * rnd(i), 8, 6), [0x7d8090, 0x8f7a66, 0x6f7384][i % 3], {parent: pp, line: 3, shadow: false}));
  const sponge = mesh(ball(0.76, 20, 14), SPONGE, {parent: pp, line: 4}); for (let i = 0; i < 9; i++) mesh(ball(0.1, 8, 6), 0xe0a800, {parent: sponge, p: [0.7 * Math.cos(i * 2.4) * Math.sin(1 + i), 0.7 * Math.cos(1 + i), 0.7 * Math.sin(i * 2.4) * Math.sin(1 + i)], line: 0, shadow: false});
  /** Pipe contents. o: plug [x0, x1] or null, liningTo x (lining from the right end 5.2 down to x) and colour, grout x or null, pebbles spread s 0..1 at x, sponge x or null */
  const pipe = (o) => { plug.visible = !!o.plug; if (o.plug) { const [x0, x1] = o.plug; plug.scale.y = Math.max(0.01, x1 - x0); plug.position.x = (x0 + x1) / 2; } const lt = o.lining ?? 5.2; lining.visible = lt < 5.15; lining.scale.x = Math.max(0.01, 5.2 - lt); lining.position.x = (5.2 + lt) / 2; lining.material.color.set(o.lcol || 0xa9adb8); grout.visible = o.grout != null; if (o.grout != null) grout.position.x = o.grout; peb.forEach((b, i) => { b.visible = o.peb != null; if (o.peb != null) { const s = o.spread ?? 1; b.position.set(o.peb + (rnd(i * 3) - 0.2) * 1.5 * s + 0.1 * i * (1 - s) * 0.4, -0.5 + 0.8 * rnd(i + 5) * (0.5 + 0.5 * s) + (1 - s) * (i % 3) * 0.28 - (1 - s) * 0.05, 0.3 + 0.3 * rnd(i + 2)); } }); sponge.visible = o.sponge != null; if (o.sponge != null) { sponge.position.x = o.sponge; sponge.rotation.z = o.sponge * 1.3; } };
  const lab = (s, t, a, cam0, cam1, d = 3) => { k.root.visible = false; pp.visible = true; pp.position.set(0, 3.4, 0); pp.rotation.set(0, 0, 0); st.sunAt(s, 0, 2, 0); if (pp.parent !== s) s.add(pp); st.move(cam0, cam1, smooth(prog(t, a, d))); };
  shot('dry', L(10) - 0.06, (t, a) => {
    const u = ease(t, L(10, 'first') - 0.2, 2.6), x = lerp(5.2, 0.4, u); pipe({plug: [x, x + lerp(2.4, 0.5, u)], lining: x + lerp(2.4, 0.5, u), peb: x + 0.6, spread: 1 - 0.5 * u});
    lab(labD, t, a, {p: [3, 5, 30], q: [1.5, 3.4, 0], fov: 28}, {p: [1, 4.6, 27], q: [0.5, 3.4, 0], fov: 28}); end(labD); badge('DRY PIPE', 540, 300, 116, L(10, 'dry') - 0.1, t); label('PASTE STAYS BEHIND', L(10, 'paste') - 0.1, t, 440, lining, [0, -0.3, 0.8], 54);
  });
  fx(L(10), 'whoosh', 0.4); fx(L(10, 'first') - 0.2, 'slide', 0.5); fx(L(10, 'smears'), 'scrape', 0.6);
  shot('jam', L(10, 'and') - 0.05, (t, a) => {
    const u = ease(t, a, 1.0), x = lerp(0.4, -0.6, u), sh = t > L(10, 'jams') - 0.1 ? 0.04 * Math.sin(t * 60) * Math.exp(-3 * (t - L(10, 'jams'))) : 0; pipe({plug: [x + 0.9, x + 1.2], lining: x + 1.1, peb: x + 0.5 + sh, spread: 0.5 - 0.5 * u});
    lab(labD, t, a, {p: [-1, 4.2, 20], q: [-0.2, 3.4, 0], fov: 28}, {p: [-1, 4.0, 17], q: [-0.2, 3.4, 0], fov: 28}, 2.4); end(labD); badge('GRAVEL JAMS', 540, 300, 110, L(10, 'gravel') - 0.1, t, {color: '#ff8a8a'}); mark(false, 540, 520, L(10, 'jams') - 0.05, t, 90);
  });
  fx(L(10, 'gravel'), 'gravel', 0.6); fx(L(10, 'jams') - 0.05, 'pop', 0.9); fx(L(10, 'cork'), 'buzz', 0.5);
  shot('grout', L(10, 'so') - 0.05, (t, a) => {
    const u = ease(t, L(10, 'send') - 0.3, 2.0), x = lerp(6.5, -6.5, u); pipe({grout: x, lining: Math.max(-5.2, x), lcol: 0xf3e2b8});
    lab(labD, t, a, {p: [-3, 6.5, 28], q: [0, 3.4, 0], fov: 28}, {p: [-1, 6, 26], q: [0, 3.4, 0], fov: 28}, 2.6); end(labD); badge('SLIPPERY GROUT FIRST', 540, 300, 84, L(10, 'slippery', 2) - 0.1, t, {color: '#ffe9b0'});
  });
  fx(L(10, 'send') - 0.3, 'slide', 0.6); fx(L(10, 'grout'), 'slosh', 0.5);
  shot('priming', L(10, "that's") - 0.05, (t, a) => {
    const x = lerp(7, -9, prog(t, a - 0.2, 2.2)); pipe({plug: [Math.max(-5.2, x), Math.min(5.2, x + 9)], lining: -5.2, lcol: 0xf3e2b8, peb: x + 3, spread: 2.5});
    lab(labD, t, a, {p: [4, 4.4, 22], q: [0.5, 3.5, 0], fov: 28}, {p: [3, 4.3, 21], q: [0.5, 3.5, 0], fov: 28}, 2); end(labD); badge('PRIMING', 540, 300, 130, L(10, 'priming') - 0.1, t, {color: '#FFD23F'}); mark(true, 540, 500, L(10, 'priming') + 0.15, t, 80);
  });
  fx(L(10, "that's"), 'pour', 0.6); fx(L(10, 'priming'), 'ding', 0.6);

  /* 11. perfect, until the pour ends */
  shot('perfect', L(11) - 0.06, (t, a) => {
    atTower(5, 1); crew(t, true); wet.scale.set(2.3, 1, 2.3); pour(t, () => true); const u = stand(you, job, 5.5, 0, 3.6, -0.5); you.position.y = cheer(u, t, true);
    st.move({p: [0, 6.5, 40], q: [-4.6, 5.8, 0], fov: 36}, {p: [-1, 6.5, 37], q: [-4.8, 5.8, 0], fov: 36}, smooth(prog(t, a, 2))); end(job); badge('PERFECT.', 540, 300, 150, a + 0.05, t, {color: '#7CFC8A'}); mark(true, 540, 470, a + 0.3, t, 64);
  });
  fx(L(11), 'ding', 0.7); fx(L(11) + 0.1, 'pour', 0.5);
  shot('ends', L(11, 'until') - 0.05, (t, a) => {
    atTower(5, 1); crew(t); wet.scale.set(2.3, 1, 2.3); const stop = L(11, 'ends') - 0.2; pour(t, (b) => b < stop); const p = k.hoseEnd();
    st.move({p: [-15, 8.6, 8], q: [p.x, p.y + 0.6, p.z], fov: 34}, {p: [-14, 8.4, 7], q: [p.x, p.y + 0.4, p.z], fov: 34}, smooth(prog(t, a, 2))); end(job); badge('POUR ENDS', 540, 300, 110, L(11, 'pour') - 0.1, t);
  });
  fx(L(11, 'ends') - 0.2, 'drip', 0.6); fx(L(11, 'ends') + 0.3, 'drip', 0.5);
  shot('ton', L(11, 'because') - 0.05, (t, a) => {
    atTower(5, 1); crew(t); wet.scale.set(2.3, 1, 2.3);
    st.move({p: [3, 7, 34], q: [-4.4, 6, 0], fov: 36}, {p: [4, 7.4, 36], q: [-4.4, 6.2, 0], fov: 36}, smooth(prog(t, a, 3))); end(job);
    const q = clamp(spring(t, a + 0.15, 2.4, 8), 0, 1), c = st.c, pts = [k.at(0, 0), k.at(0, 1), k.at(1, 1), k.at(2, 1), k.at(3, 1), k.hoseEnd()].map((v) => st.px(v)); c.save(); c.lineCap = c.lineJoin = 'round'; c.setLineDash([26, 22]); c.lineDashOffset = -t * 90; c.strokeStyle = '#ff9a2e'; c.lineWidth = 16; c.globalAlpha = 0.9 * q; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); c.restore();
    badge('STILL FULL', 540, 290, 100, L(11, 'still') - 0.1, t); badge('OVER 1 TON', 540, 420, 130, L(11, 'over') - 0.1, t, {color: '#FFD23F'});
  });
  fx(L(11, 'because'), 'whoosh', 0.4); fx(L(11, 'over') - 0.1, 'thump', 0.9); fx(L(11, 'ton'), 'ding', 0.5);
  const clock = (x, y, r, t, kk) => { if (kk < 0.02) return; const c = st.c; c.save(); c.translate(x, y); c.scale(kk, kk); c.lineWidth = 18; c.strokeStyle = '#1b1830'; c.fillStyle = '#fffaf0'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.stroke(); for (let i = 0; i < 12; i++) { const a = i * PI / 6; c.beginPath(); c.moveTo(Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78); c.lineTo(Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9); c.lineWidth = 9; c.stroke(); } c.lineCap = 'round'; const a1 = t * 5 - PI / 2, a2 = t * 0.6 - PI / 2; c.lineWidth = 12; c.strokeStyle = '#ff4b4b'; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a1) * r * 0.72, Math.sin(a1) * r * 0.72); c.stroke(); c.lineWidth = 16; c.strokeStyle = '#1b1830'; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a2) * r * 0.45, Math.sin(a2) * r * 0.45); c.stroke(); c.restore(); };
  shot('harder', L(11, 'and') - 0.05, (t, a) => {
    const u = prog(t, a, 2.4); pipe({plug: [-5.2, 5.2], lining: -5.2, lcol: 0x8c93a8, peb: -1, spread: 4}); plug.material.color.setRGB(lerp(0.66, 0.4, u), lerp(0.68, 0.41, u), lerp(0.72, 0.45, u));
    lab(labE, t, a, {p: [2, 4.6, 26], q: [0, 3.0, 0], fov: 28}, {p: [1, 4.4, 23], q: [0, 3.0, 0], fov: 28}, 2.4); end(labE); clock(540, 420, 170, t - a, clamp(spring(t, a + 0.05, 2.4, 8), 0, 1.2)); badge('HARDER BY THE MINUTE', 540, 690, 76, L(11, 'harder') - 0.1, t, {color: '#ff8a8a'});
  });
  for (let i = 0; i < 6; i++) fx(L(11, 'and') + 0.1 + i * 0.3, 'tick', 0.6); fx(L(11, 'harder'), 'crack', 0.5);

  /* 12. the sponge ball */
  const sb = keep(mesh(ball(0.26, 18, 12), SPONGE, {parent: job, line: 4})); for (let i = 0; i < 7; i++) mesh(ball(0.04, 6, 5), 0xe0a800, {parent: sb, p: [0.24 * Math.cos(i * 2.4) * Math.sin(1 + i), 0.24 * Math.cos(1 + i), 0.24 * Math.sin(i * 2.4) * Math.sin(1 + i)], line: 0, shadow: false});
  shot('ball', L(12) - 0.06, (t, a) => {
    atTower(5, 1); wet.scale.set(2.3, 1, 2.3); const p = k.hoseEnd(), u = stand(mate, job, p.x + 0.75, 6.8, p.z + 0.25, -1.2, 1.0), up = ease(t, L(12, 'into') - 0.1, 0.7); u.armL.rotation.set(-2.2 - 0.5 * up, 0, 0.2); u.armR.rotation.set(-0.3, 0, 0.12); u.head.rotation.x = -0.4; sb.visible = true; sb.scale.setScalar(clamp(spring(t, L(12, 'sponge') - 0.2, 2.6, 7), 0.01, 1.3) * (1 - 0.35 * up)); sb.position.set(p.x + 0.05, lerp(p.y - 0.55, p.y + 0.5, up) + 0.04 * Math.sin(t * 8), p.z + 0.02); sb.visible = up < 0.97;
    st.move({p: [p.x - 2.6, p.y + 1.2, p.z + 6.5], q: [p.x + 0.2, p.y + 0.2, p.z], fov: 32}, {p: [p.x - 2.0, p.y + 0.9, p.z + 5.4], q: [p.x + 0.2, p.y + 0.1, p.z], fov: 32}, smooth(prog(t, a, 3))); end(job); label('SPONGE BALL', L(12, 'sponge') - 0.1, t, 300, sb, [0, 0, 0]);
  });
  fx(L(12, 'sponge') - 0.2, 'squeak', 0.7); fx(L(12, 'into'), 'plop', 0.7);
  shot('reverse', L(12, 'and') - 0.05, (t, a) => {
    k.root.visible = false; if (rig.parent !== labF) labF.add(rig); rig.visible = true; rig.position.set(-1.2, 2.6, 0); rig.rotation.set(0, 0, 0); hopG.position.y = 0; soup.visible = true; sT.scale.setScalar(1); rc[1].g.scale.setScalar(1); outP.position.set(-1.7, 1.75, 0); pump(4 - (t - a) * 0.5, {two: true, hop: true, s: 1}); st.sunAt(labF, 0, 2, 0);
    st.move({p: [-5, 10, 19], q: [-0.6, 3.4, 0], fov: 30}, {p: [-4, 9, 18], q: [-0.6, 3.4, 0], fov: 30}, smooth(prog(t, a, 2.4))); end(labF); badge('RUN IT BACKWARD', 540, 300, 96, L(12, 'backward') - 0.3, t, {color: '#8fd0ff'});
  });
  fx(L(12, 'and'), 'rewind', 0.7); fx(L(12, 'backward'), 'hyd', 0.5);
  const sparks = (x0, x1, t) => { for (let i = 0; i < 6; i++) { const x = lerp(x0, x1, rnd(i * 5 + Math.floor(t * 3 + i * 0.37))), w = st.px(pp.localToWorld(new THREE.Vector3(x, 0.3 - 0.9 * rnd(i + Math.floor(t * 3)), 0.5))), s = 16 + 14 * Math.abs(Math.sin(t * 9 + i)); const c = st.c; c.save(); c.translate(w[0], w[1]); c.fillStyle = '#ffffff'; c.strokeStyle = '#1b1830'; c.lineWidth = 5; c.beginPath(); for (let j = 0; j < 8; j++) { const r = j % 2 ? s * 0.35 : s, a = j * PI / 4; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.stroke(); c.fill(); c.restore(); } };
  shot('suck', L(12, 'it') - 0.05, (t, a) => {
    plug.material.color.set(CONC); const x = lerp(-4.6, 1.2, prog(t, a, L(12, 'and', 3) - a)); pipe({plug: [x + 0.7, 5.2], lining: -5.2, lcol: 0x8c93a8, peb: x + 2.5, spread: 2.5, sponge: x});
    lab(labF, t, a, {p: [-2, 5.5, 30], q: [-0.5, 3.4, 0], fov: 28}, {p: [0, 5, 27], q: [0.2, 3.4, 0], fov: 28}, 3); end(labF); pp.updateMatrixWorld(true); if (x > -4.2) sparks(-5, x - 0.9, t);
    const p = st.px(sponge, [0, 0, 0]); O.pill('BACK TO THE TUB  >', 540, 300, 60, {scale: clamp(spring(t, L(12, 'back') - 0.1, 2.4, 8), 0, 1.2), bg: '#8fd0ff'});
  });
  fx(L(12, 'it'), 'suck', 0.8); fx(L(12, 'ball', 2), 'squeak', 0.5);
  shot('wipe', L(12, 'and', 3) - 0.05, (t, a) => {
    plug.material.color.set(CONC); const x = lerp(1.2, 4.6, prog(t, a, 2.4)); pipe({plug: [x + 0.7, 5.2], lining: -5.2, lcol: 0x8c93a8, sponge: x});
    lab(labF, t, a, {p: [x - 1, 4.4, 15], q: [x - 0.6, 3.4, 0], fov: 28}, {p: [x - 1, 4.2, 14], q: [x - 0.6, 3.4, 0], fov: 28}, 1); end(labF); pp.updateMatrixWorld(true); sparks(x - 4, x - 0.9, t); badge('WIPED CLEAN', 540, 300, 110, L(12, 'wipes') - 0.1, t, {color: '#7CFC8A'});
  });
  fx(L(12, 'and', 3), 'squeak', 0.7); fx(L(12, 'wipes'), 'ding', 0.5);

  /* 13. all that engineering */
  shot('eng', L(13) - 0.06, (t, a) => {
    atTower(5, 1); crew(t, true); wet.scale.set(2.3, 1, 2.3); const u = stand(you, job, 5.5, 0, 3.6, -0.5);
    st.move({p: [10, 3, 34], q: [-4, 5.4, 0], fov: 36}, {p: [7, 4, 38], q: [-4.4, 5.8, 0], fov: 36}, smooth(prog(t, a, 2.2))); end(job); badge('ALL THAT ENGINEERING', 540, 290, 80, a + 0.1, t);
  });
  fx(L(13), 'whoosh', 0.5); fx(L(13, 'engineering'), 'horn', 0.3);
  shot('sponge', L(13, 'and') - 0.05, (t, a) => {
    atTower(5, 1); wet.scale.set(2.3, 1, 2.3); const pop = L(13, 'sponge') - 0.25, v = t - pop; sb.visible = v > 0; sb.scale.setScalar(1.5); const land = v > 0.9; sb.position.set(-5.6, land ? 2.42 : 2.3 + 5.5 * v - 6.4 * v * v, 1.3); sb.rotation.z = v * 6 * (land ? 0 : 1);
    const u = stand(you, job, -6.9, 0, 2.4, 0.7, 1.25); u.head.rotation.x = -0.35; if (land) { u.armR.rotation.set(-2.0, 0, 0.5); sb.position.set(-6.45, 2.25, 2.6); }
    st.move({p: [-10.5, 3.2, 9], q: [-5.8, 2.0, 1], fov: 34}, {p: [-10, 3, 8], q: [-6, 2.0, 1.4], fov: 34}, smooth(prog(t, a, 2.4))); end(job); badge('...A SPONGE', 540, 330, 124, L(13, 'sponge') - 0.05, t, {color: '#FFD23F'});
  });
  fx(L(13, 'sponge') - 0.25, 'boing', 0.7); fx(L(13, 'sponge') + 0.65, 'squeak', 0.6);

  /* 14. forget it, and you are back at the start */
  shot('forget', L(14) - 0.06, (t, a) => {
    plug.material.color.setRGB(0.4, 0.41, 0.45); pipe({plug: [-5.2, 5.2], lining: -5.2, lcol: 0x8c93a8, peb: -1, spread: 4});
    lab(labE, t, a, {p: [-3, 5.5, 20], q: [0, 3.2, 0], fov: 28}, {p: [-2, 5.2, 19], q: [0, 3.2, 0], fov: 28}, 2); end(labE); badge('SOLID ROCK', 540, 300, 124, L(14, 'clean') - 0.2, t, {color: '#ff8a8a'}); mark(false, 540, 480, L(14, 'clean'), t, 80);
  });
  fx(L(14), 'crack', 0.7); fx(L(14, 'clean'), 'buzz', 0.5);
  shot('loop', L(14, 'and') - 0.05, (t, a) => {
    hook(0); k.hose0.position.y = 0; const u = stand(you, job, -8.6, 0, 2.6, 0.9); u.head.rotation.x = 0.25; u.armL.rotation.z = -1.2; u.armR.rotation.z = 1.2; u.armL.rotation.x = u.armR.rotation.x = -0.3;
    st.move({p: [-12, 3.6, 13], q: [-5, 1.6, 0.6], fov: 34}, hookCam[0], smooth(prog(t, a, F.duration - a))); end(job); badge('...', 540, 420, 150, L(14, 'trying') - 0.1, t);
  });
  fx(L(14, 'and'), 'rewind', 0.7); fx(L(14, 'tomorrow'), 'whoosh', 0.4);
};
