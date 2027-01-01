// "If you build an armored truck, don't forget the sidewalk": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, spring, drop, noise, rnd, mesh, group, box, ball, cyl, toon, flat, arrow} from '../../lib/core.js';
import {makeFilm} from '../../lib/film.js';
import {makeCamper} from '../../lib/camper.js';
import {highway} from '../2026-12-24-build-a-concrete-truck/sets.js';
import {makeVan, makeTruck, makeOld, bag, bills, PLATE, GOLD} from './truck.js';
import {street, bullet, sandwich, tireCut, roadCut, blast, inkCase, splats, mask, cap, ruler, lunch} from './sets.js';

export const build = (st, words) => {
  const PI = Math.PI;
  /* ---------- sets ---------- */
  const road = st.scene('#3fa4ee', '#dff5ff', {horizon: 0.55, area: 12}), roadG = highway(road);
  const town = st.scene('#4bb0ee', '#e6f7ff', {horizon: 0.55, area: 16}); street(town, 2.6);
  const old = st.scene('#c9a06a', '#f3e2bd', {horizon: 0.55, area: 12}), oldG = highway(old, {houses: false});
  const lab = st.scene('#5a4fa8', '#8f7be0', {area: 10}), labF = mesh(new THREE.PlaneGeometry(90, 60), 0x6a5fc0, {parent: lab, r: [-PI / 2, 0, 0], line: 0}); labF.material = labF.material.clone();
  const MOOD = Object.fromEntries(Object.entries({violet: ['#5a4fa8', '#8f7be0', 0x6a5fc0], teal: ['#1f6f8b', '#4fb3bf', 0x2f8a9c], blue: ['#2b4f9e', '#6fa0ea', 0x3f6cc0], rose: ['#8a3560', '#e07a8f', 0xb04f72], green: ['#23796b', '#63c7a6', 0x36947f], sand: ['#c0702a', '#ffc46b', 0xe08f3c], dark: ['#2a2348', '#6a4a7a', 0x3d3260], sepia: ['#8a6a48', '#e6cfa0', 0xb89468]}).map(([n, [a, b, f]]) => [n, {bg: st.scene(a, b).background, f}]));
  const mood = (n, floorY = 0) => { lab.background = MOOD[n].bg; labF.material.color.set(MOOD[n].f); labF.position.y = floorY; };
  const orb = (c, d, az, el = 0.12, fov = 30) => ({p: [c[0] + d * Math.sin(az) * Math.cos(el), c[1] + d * Math.sin(el), c[2] + d * Math.cos(az) * Math.cos(el)], q: c, fov});

  /* ---------- cast ---------- */
  const van = makeVan(road), trk = makeTruck(road), ot = makeOld(old);
  const put = (m, s, x = 0, y = 0, z = 0, ry = 0) => { if (m.root.parent !== s) s.add(m.root); m.root.visible = true; m.root.position.set(x, y, z); m.root.rotation.set(0, ry, 0); st.sunAt(s, x, 1, z); };
  const ex = [], keep = (o) => { ex.push(o.root || o); return o; };
  const drv = keep(makeCamper(road, {coat: 0x2d4f8a, hat: 0x2d4f8a})), hop = keep(makeCamper(road, {coat: 0x3f6fb5, hat: 0x2d4f8a})), rob = keep(makeCamper(road, {coat: 0x4a4668, hat: 0x23213a}));
  cap(drv.head); cap(hop.head); mask(rob.head);
  const hopBag = bag(hop.root, 0.8, {p: [0.62, 0.3, 0.2]}), hopCase = inkCase(hop.root); hopCase.position.set(0.7, 0.3, 0.15); hopCase.scale.setScalar(0.62); hopCase.rotation.y = PI / 2;
  const robCase = inkCase(rob.root); robCase.position.set(0.7, 0.5, 0.2); robCase.scale.setScalar(0.62); robCase.rotation.y = PI / 2; const robSpl = splats(rob.body); const robBill = bills(rob.root, 1, {p: [0.55, 1.2, 0.3]}); robBill.rotation.set(0.6, 0.3, 0.2); robBill.userData.ink(1);
  /** Stand a character somewhere, reset to a neutral pose. */
  const who = (c, s, x, y, z, ry = 0, sc = 0.85) => { const r = c.root; if (r.parent !== s) s.add(r); r.visible = true; r.position.set(x, y, z); r.rotation.set(0, ry, 0); r.scale.setScalar(sc); c.body.rotation.set(0, 0, 0); c.body.position.set(0, 0, 0); c.stand(); c.arms(); c.head.g.rotation.set(0, 0, 0); c.head.mood(0.3); c.head.gaze(); c.head.blink(0); return c; };
  const face = (c, m, o = 0, gx = 0, gy = 0) => { c.head.mood(m, o); c.head.gaze(gx, gy); };
  const bags = [...Array(5)].map(() => keep(bag(road, 0.8)));
  const bul = [...Array(3)].map(() => keep(bullet(lab, 1))), frag = [...Array(6)].map(() => keep(mesh(ball(0.09, 8, 6), 0xe0a84a, {parent: lab, line: 3, shadow: false})));
  const hole = keep(mesh(cyl(0.13, 0.13, 0.04, 16), 0x1b1830, {parent: lab, line: 0, shadow: false}));
  const sw = keep(sandwich(lab)), rul = keep(ruler(lab)), tc = keep(tireCut(lab)), rc = keep(roadCut(lab)), bl = keep(blast(old)), kase = keep(inkCase(lab)), bigBills = keep(bills(lab, 3)), lun = keep(lunch(lab));
  const redA = [...Array(4)].map(() => keep(arrow(lab, 1.3, 0xff4b4b, {t: 0.12}))), puffs = [...Array(8)].map(() => keep(mesh(ball(0.22, 10, 8), 0xffffff, {parent: lab, mat: toon(0xffffff, {opacity: 0.85}).clone(), line: 0, shadow: false})));
  const sparks = [...Array(8)].map(() => keep(mesh(ball(0.09, 8, 6), 0xffe066, {parent: road, line: 0, shadow: false, glow: 1})));
  const steelFloor = keep(mesh(box(4.9, 0.16, 1.74, 0.03), PLATE, {parent: lab}));
  const zone = keep(mesh(new THREE.PlaneGeometry(9, 4.6), 0xff4b4b, {parent: town, p: [2.6, 0.16, -2.6], r: [-PI / 2, 0, 0], mat: flat(0xff4b4b, 0.4), line: 0, shadow: false}));
  const wireGlow = keep(mesh(box(5.2, 0.07, 0.07, 0.02), 0x35c26b, {parent: lab, line: 0, shadow: false, glow: 1}));

  const ZOOM = {hook: 1.25, hire: 1.2, truck0: 1.3, bullet: 1.1, plates: 1.25, ballistic: 1.25, blind: 1.3, sandwich: 1.1, thick: 1.1, breaks: 1.0, catches: 1.0, heavy: 1.25, frame: 1.45, brakes: 1.0, springs: 1.45, tires: 1.45, ring: 1.2, lose: 1.2, miles: 1.45, runflat: 0.9, y1927: 1.3, buried: 1.2, boom: 1.4, wood: 1.25, steelfloor: 1.25, perfect: 1.45, check1: 1.0, check2: 0.9, check3: 0.9, nobody: 1.4, problem: 1.1, how: 1.2, carries: 1.1, across: 1.2, hopper: 0.9, short: 1.25, holdups: 1.2, notroad: 1.45, onwalk: 1.2, split: 1.4, bulkhead: 1.1, stays: 1.3, force: 1.05, choice: 0.95, slam: 1.0, slamlock: 0.8, button: 1.35, lunch: 1.0, nicely: 1.4, still: 1.1, case: 0.9, break: 1.1, stain: 0.85, ruins: 0.9, r1: 1.25, r2: 1.45, r3: 1.0, r4: 1.2, loop: 1.25};
  const F = makeFilm(st, words, {zoom: ZOOM, reset: () => {
    ex.forEach((x) => (x.visible = false)); van.root.visible = trk.root.visible = ot.root.visible = false; trk.reset(); trk.discs.forEach((d) => { d.material.emissiveIntensity = 0; }); van.glass(false); van.armor(0); van.sag(0); van.open(0); van.root.scale.setScalar(1); van.body.rotation.set(0, 0, 0);
    ot.root.rotation.set(0, 0, 0); ot.body.rotation.set(0, 0, 0); ot.floor.visible = true; trk.wheels.forEach((w) => (w.visible = true)); hopBag.visible = hopCase.visible = robCase.visible = robSpl.visible = robBill.visible = false; hopCase.userData.set(); robCase.userData.set(); labF.position.y = 0; trk.bulk.position.y = 2.3;
    if (drv.root.parent !== road) road.add(drv.root);
  }});
  const {O, L, duration, shot, fx, hum, label, badge} = F, ctx = O.c, end = (s) => { st.draw(s); st.vignette(); }, mv = (a, b, u, sh = 0, t = 0) => st.move(a, b, u, sh, t);
  const wash = (col) => { ctx.fillStyle = col; ctx.fillRect(0, 0, 1080, 1920); };
  const sepia = () => wash('rgba(150,100,40,0.28)');
  const pop = (t, a) => clamp(spring(t, a, 2.4, 8), 0, 1.2);
  const say = (s, obj, off, k, size = 60, bg = '#fff') => { if (k > 0.02) { const p = st.px(obj, off); O.pill(s, clamp(p[0], 200, 880), p[1], size, {scale: k, bg}); } };
  const driveVan = (t, v = 7) => { roadG.userData.scroll(t * v); van.roll(t * v); van.body.position.y += 0.03 * Math.abs(noise(t * 6)); };
  const driveTrk = (G, t, v = 7) => { G.userData.scroll(t * v); trk.roll(t * v); trk.body.position.y += 0.03 * Math.abs(noise(t * 6)); trk.body.rotation.z = 0.006 * noise(t * 5, 2); };
  /** Driver sitting in the cab of the truck (truck must be in cutaway to see him). */
  const seat = (t, m = 0.4) => { const c = drv; trk.body.add(c.root); c.root.visible = true; c.root.position.set(1.72, 1.05, 0); c.root.rotation.set(0, PI / 2, 0); c.root.scale.setScalar(0.72); c.body.rotation.set(0, 0, 0); c.body.position.set(0, 0, 0); c.legs.forEach((l) => (l.rotation.x = -1.3)); c.arms(0.2, 0.2, 0.9, 0.9); c.head.g.rotation.set(0, 0, 0); face(c, m); c.head.blink(Math.sin(t * 2.1) > 0.97 ? 1 : 0); return c; };
  const TX = -2.2, TZ = 2.0, REAR = TX + 3.9, DOOR = [2.6, 0.16, -5.0];
  /** Truck parked at the bank, nose to the left. */
  const park = () => { put(trk, town, TX, 0, TZ, PI); };
  const walkTo = (c, a, b, u, t, sc = 0.85) => { who(c, town, lerp(a[0], b[0], u), a[1] !== undefined ? lerp(a[1], b[1], u) : 0.16, lerp(a[2], b[2], u), Math.atan2(b[0] - a[0], b[2] - a[2]), sc); if (u > 0 && u < 1) { c.walk(t * 10, 0.6); c.body.position.y = 0.05 * Math.abs(Math.sin(t * 10)); } };

  /* ---------- 0 hook: a van, cash, a driver ---------- */
  const tHire = L(0, 'hire'), tAnd0 = L(0, 'and');
  const loadVan = (t, t0) => { put(van, road, 0.4, 0, 0); roadG.userData.scroll(0); van.open(1.9); bags.forEach((b, i) => { const a = t0 + 0.25 + i * 0.3, u = clamp((t - a) / 0.5); b.visible = true; b.position.set(lerp(-5.4, -1.4 + (i % 3) * -0.25, u), 0.72 * (1 - u) + 1.52 * u + Math.sin(PI * u) * 1.3 - (u >= 1 ? 0 : 0.7 * (1 - u)), lerp(1.6 - i * 0.5, (i % 2 ? 0.3 : -0.3), u)); b.rotation.z = (1 - u) * 2; b.scale.setScalar(0.8); }); };
  shot('hook', 0, (t) => { loadVan(t, 0); mv(orb([-0.9, 1.5, 0], 15.5, -0.95, 0.2), orb([-0.7, 1.4, 0], 14, -0.8, 0.16), smooth(prog(t, 0, tHire))); end(road); O.text('IF YOU BUILD AN', 540, 225, 76); O.text('ARMORED TRUCK', 540, 345, 118, {color: '#FFD23F', scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2)}); badge("don't forget the sidewalk", 540, 462, 64, 0.7, t, {color: '#8fe3ff'}); });
  for (let i = 0; i < 5; i++) fx(0.7 + i * 0.3, i % 2 ? 'thump' : 'plop', 0.6); fx(L(0, 'cash'), 'kaching', 0.7);
  shot('hire', tHire - 0.05, (t) => { put(van, road, 0.4, 0, 0); roadG.userData.scroll(0); const u = clamp((t - tHire) / 0.9), e = smooth(u); who(drv, road, lerp(5.6, 1.5, e), 0, lerp(2.4, 1.3, e), -2.4, 0.85 * (1 - smooth(clamp((u - 0.8) / 0.2)))); drv.walk(t * 11, u < 0.8 ? 0.6 : 0); drv.arms(0.2, 2.6, 0, 0.3); face(drv, 0.8, 0.5);
    const q = Math.max(0, 0.08 * Math.exp(-(t - tHire - 0.95) * 7) * Math.cos((t - tHire - 0.95) * 22)) * (t > tHire + 0.95 ? 1 : 0); van.body.rotation.z = -q;
    mv(orb([0.9, 1.4, 0.4], 13.5, 0.75, 0.16), orb([0.7, 1.4, 0.2], 12.5, 0.6, 0.13), smooth(prog(t, tHire, tAnd0 - tHire))); end(road); badge('+ A DRIVER', 540, 330, 100, L(0, 'driver') - 0.15, t, {color: '#9BE564'}); });
  fx(tHire, 'whoosh', 0.5); fx(tHire + 0.95, 'slam', 0.7);
  shot('truck0', tAnd0 - 0.05, (t) => { put(van, road, 0, 0, 0); driveVan(t, 8); mv(orb([0, 1.4, 0], 15, 0.95, 0.14), orb([0, 1.4, 0], 13.5, 0.7, 0.12), smooth(prog(t, tAnd0, L(1) - tAnd0))); end(road); badge('A MONEY TRUCK!', 540, 330, 100, L(0, 'money') - 0.15, t, {color: '#FFD23F', rot: -0.03}); });
  fx(L(0, 'money') - 0.1, 'ding', 0.7); hum.push({name: 'engine', a: tAnd0, b: L(1), gain: 0.7});

  /* ---------- 1 thin door -> ballistic steel ---------- */
  const tSo1 = L(1, 'so'), tThats1 = L(1, "that's"), tStop = L(1, 'stop');
  shot('bullet', L(1) - 0.05, (t) => { mood('rose'); put(van, lab, 0, 0, 0); const u = (t - tStop) / 0.55, b = bul[0]; b.visible = u > -1.2 && u < 1.2; b.position.set(-0.6, 1.5, lerp(0.9, -7.5, clamp(u)) + (u < 0 ? -u * 9 : 0)); b.rotation.set(0, PI / 2, 0); hole.visible = u > 0; hole.position.set(-0.6, 1.5, 0.85); hole.rotation.set(PI / 2, 0, 0); hole.scale.setScalar(1.6);
    mv(orb([-0.2, 1.4, 0], 13, 1.0, 0.3), orb([-0.3, 1.4, 0], 11.5, 0.85, 0.25), smooth(prog(t, L(1), tSo1 - L(1)))); end(lab); badge("WON'T STOP A BULLET", 540, 310, 78, L(1, "won't") - 0.1, t, {color: '#ff8a8a'}); O.mark(false, 540, 450, 62, pop(t, tStop + 0.1)); });
  fx(tStop - 0.25, 'whoosh', 0.7); fx(tStop, 'crack', 0.8);
  shot('plates', tSo1 - 0.05, (t) => { mood('teal'); put(van, lab, 0, 0, 0); van.armor(prog(t, L(1, 'cover') - 0.1, L(1, 'plate') - L(1, 'cover') + 0.2)); const u = prog(t, tSo1, tThats1 - tSo1);
    mv(orb([0, 1.5, 0], 15, 1.2 - u * 0.5, 0.3), orb([0, 1.5, 0], 15, 1.2 - u * 0.5, 0.3), 0); end(lab); badge('HARDENED STEEL PLATE', 540, 310, 76, L(1, 'hardened') - 0.1, t, {color: '#cfd6e6'}); });
  for (let i = 0; i < 7; i++) fx(L(1, 'cover') + i * (L(1, 'plate') - L(1, 'cover') + 0.2) / 8.5, 'clank', 0.55 + (i % 2) * 0.15);
  shot('ballistic', tThats1 - 0.05, (t) => { mood('teal'); put(van, lab, 0, 0, 0); van.armor(1); bul.forEach((b, i) => { const a = tThats1 + 0.15 + i * 0.38, u = (t - a) / 0.3; b.visible = u > -1 && u < 1.6; const y = 1.2 + i * 0.4, x = -1.4 + i * 0.7; if (u < 0) { b.position.set(x, y, 1.1 - u * 7); b.rotation.set(0, PI / 2, 0); } else { b.position.set(x + u * 2.2 * (i - 1), y + u * 2.5 - u * u * 0.8, 1.1 + u * 3.2); b.rotation.set(u * 9, PI / 2, u * 7); } });
    mv(orb([-0.2, 1.5, 0], 13.5, 0.6, 0.2), orb([-0.2, 1.5, 0], 12.5, 0.45, 0.18), smooth(prog(t, tThats1, L(2) - tThats1))); end(lab); label('BALLISTIC STEEL', L(1, 'ballistic') - 0.1, t, 330, van.body, [-0.7, 1.9, 0.98]); });
  for (let i = 0; i < 3; i++) fx(tThats1 + 0.15 + i * 0.38, 'ricochet', 0.7); fx(L(1, 'ballistic'), 'ding', 0.6);

  /* ---------- 2 the driver has to see: glass sandwich ---------- */
  const tSo2 = L(2, 'so'), tUp = L(2, 'up'), tGlass = L(2, 'glass', 2) - 0.25, tPlastic = L(2, 'plastic', 2) - 0.25, tBreaks = L(2, 'breaks'), tCatch = L(2, 'catches');
  shot('blind', L(2) - 0.05, (t) => { put(van, road, 0, 0, 0.6 * Math.sin((t - L(2)) * 4)); van.armor(1); van.root.rotation.y = 0.12 * Math.cos((t - L(2)) * 4); driveVan(t, 6);
    mv(orb([0.4, 1.5, 0], 13.5, 1.15, 0.2), orb([0.4, 1.5, 0], 12, 1.0, 0.16), smooth(prog(t, L(2), tSo2 - L(2)))); end(road); badge("CAN'T SEE!", 540, 320, 120, L(2, 'still') - 0.1, t, {color: '#ff8a8a', rot: -0.04}); });
  fx(L(2), 'spinout', 0.6); fx(L(2, 'see'), 'horn', 0.5); hum.push({name: 'engine', a: L(2), b: tSo2, gain: 0.6});
  const slab = (gap, bulge = 0) => { mood('sand', -1.7); sw.visible = true; sw.position.set(0, 0.2, 0); sw.userData.set(gap, bulge); sw.userData.cracks.visible = false; };
  shot('sandwich', tSo2 - 0.05, (t) => { const g = 0.55 * (1 - ease(t, L(2, 'sandwich') - 0.1, 0.9)); slab(g);
    mv(orb([0, 0.2, 0], 11.5, 0.75, 0.25), orb([0, 0.2, 0], 10.5, 0.55, 0.2), smooth(prog(t, tSo2, tUp - tSo2))); end(lab); say('GLASS', sw.userData.ls[0], [0, 1.9, 0], pop(t, L(2, 'glass') - 0.1), 64, '#bfe9ff'); say('PLASTIC', sw.userData.ls[3], [0, -1.9, 0], pop(t, L(2, 'plastic') - 0.25), 64, '#ffe08a'); badge('A SANDWICH', 540, 300, 104, L(2, 'sandwich') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(2, 'sandwich'), 'slide', 0.6); fx(L(2, 'sandwich') + 0.8, 'clunk', 0.6); fx(L(2, 'glass'), 'ding', 0.5); fx(L(2, 'plastic') - 0.2, 'pop', 0.6);
  shot('thick', tUp - 0.05, (t) => { slab(0); rul.visible = true; rul.position.set(-0.86, -1.72, 1.5); rul.rotation.set(0, 0, -PI / 2); rul.scale.set(1, 0.573 * clamp(spring(t, tUp, 2.2, 7), 0, 1.2), 1);
    mv(orb([0, 0, 0.4], 10.5, 0.3, 0.3), orb([0, 0, 0.4], 9.5, 0.12, 0.26), smooth(prog(t, tUp, tGlass - tUp))); end(lab); badge('UP TO 3 INCHES', 540, 300, 92, L(2, 'three') - 0.1, t, {color: '#FFD23F'}); badge('thick', 540, 400, 64, L(2, 'thick') - 0.1, t); });
  fx(tUp, 'slide', 0.5); fx(L(2, 'three'), 'ding', 0.6);
  const hitShot = (t) => { const u = (t - tBreaks) / 0.25, b = bul[0]; b.visible = u < 0 && u > -3; b.position.set(-0.95 + u * 2.2, 0.3, 0); b.rotation.set(0, 0, 0); sw.userData.cracks.visible = u >= 0; const v = clamp((t - tBreaks) / 1.6), e = 1 - (1 - v) ** 3;
    frag.forEach((f, i) => { f.visible = u >= 0; f.position.set(-0.75 + e * (0.9 + 0.1 * (i % 3)), 0.3 + (i - 2.5) * 0.16 * e * 1.4, (rnd(i) - 0.5) * 0.9 * e + 1.31); }); };
  shot('breaks', tGlass - 0.05, (t) => { slab(0); hitShot(t);
    mv(orb([-0.6, 0.3, 0], 10.5, 0.2, 0.18), orb([-0.2, 0.3, 0], 8.5, 0.1, 0.14), smooth(prog(t, tGlass, tPlastic - tGlass)), t > tBreaks && t < tBreaks + 0.25 ? 0.05 : 0, t); end(lab); badge('BREAKS UP THE BULLET', 540, 310, 76, tBreaks - 0.05, t, {color: '#bfe9ff'}); });
  fx(tBreaks - 0.3, 'whoosh', 0.6); fx(tBreaks, 'glass', 0.9); fx(tBreaks + 0.05, 'crack', 0.6);
  shot('catches', tPlastic - 0.05, (t) => { const k = clamp(spring(t, tCatch, 2.2, 6), 0, 1.3); slab(0, k * 0.6); hitShot(t); sw.userData.cracks.visible = true; const p = st.px;
    mv(orb([0.3, 0.3, 0], 10.8, -0.1, 0.14), orb([0.5, 0.3, 0], 10, -0.25, 0.12), smooth(prog(t, tPlastic, L(3) - tPlastic))); end(lab); void p; badge('PLASTIC CATCHES', 540, 300, 84, tCatch - 0.1, t, {color: '#ffe08a'}); badge('the pieces', 540, 395, 64, L(2, 'pieces') - 0.1, t); O.mark(true, 540, 510, 58, pop(t, L(2, 'pieces') + 0.1)); });
  fx(tCatch, 'boing', 0.6); fx(L(2, 'pieces') + 0.1, 'ding', 0.7);

  /* ---------- 3 twelve tons: start over on a truck frame ---------- */
  const tSo3 = L(3, 'so'), tWith = L(3, 'with'), tAnd3 = L(3, 'and'), tTwelve = L(3, 'twelve');
  shot('heavy', L(3) - 0.05, (t) => { mood('violet'); put(van, lab, 0, 0, 0); van.glass(true); van.armor(1); const k = ease(t, L(3, 'weigh') - 0.2, tTwelve + 0.3 - L(3, 'weigh')); van.sag(k + 0.1 * k * Math.sin(t * 20)); redA.slice(0, 2).forEach((a, i) => { a.visible = k > 0.1; a.position.set(-1.4 + i * 2.6, 4.6 - 0.3 * ((t * 2 + i * 0.5) % 1), 0); a.rotation.set(0, 0, PI); });
    mv(orb([0, 1.6, 0], 14.5, 0.55, 0.18), orb([0, 1.5, 0], 13.5, 0.4, 0.15), smooth(prog(t, L(3), tSo3 - L(3)))); end(lab); O.text(`${Math.round(lerp(2, 12, k))} TONS`, 540, 300, 140, {color: '#ff8a8a'}); badge('loaded', 540, 415, 64, L(3, 'loaded') - 0.1, t); });
  fx(L(3, 'weigh'), 'strain', 0.8); fx(tTwelve, 'creak', 0.8); fx(tTwelve + 0.3, 'thud', 0.7);
  shot('frame', tSo3 - 0.05, (t) => { mood('green'); const u = 1 - (1 - prog(t, tSo3, 1.1)) ** 3; put(trk, lab, lerp(-12, 0, u), 0, 0); trk.bare(true); trk.roll(lerp(-12, 0, u));
    mv(orb([0, 1.0, 0], 14, 0.8, 0.32), orb([0, 1.0, 0], 13, 0.65, 0.28), smooth(prog(t, tSo3, tWith - tSo3))); end(lab); label('HEAVY TRUCK FRAME', L(3, 'heavy') - 0.1, t, 330, trk.frame, [0, 0.95, 0.45]); });
  fx(tSo3, 'rumble', 0.7); fx(tSo3 + 1.0, 'brake', 0.6); fx(L(3, 'frame'), 'ding', 0.6);
  shot('brakes', tWith - 0.05, (t) => { mood('green'); put(trk, lab, 0, 0, 0); trk.bare(true); trk.wheels[0].visible = false; const g = 0.5 + 0.5 * Math.sin((t - tWith) * 9); trk.discs.forEach((d) => { d.material.color.set(0x8a8f9c); d.material.emissive.set(0xff3a1e); d.material.emissiveIntensity = 0.25 + g * 0.75; });
    mv(orb([2.0, 0.9, 0.5], 8.2, 0.55, 0.25), orb([2.0, 0.9, 0.5], 7.4, 0.35, 0.2), smooth(prog(t, tWith, tAnd3 - tWith))); end(lab); label('STRONGER BRAKES', L(3, 'stronger') - 0.1, t, 330, trk.discs[0], [0, 0, 0]); });
  fx(L(3, 'brakes') - 0.1, 'brake', 0.8);
  shot('springs', tAnd3 - 0.05, (t) => { mood('green'); put(trk, lab, 0, 0, 0); const td = L(3, 'springs') + 0.15, d = drop(t, td, 0.3); trk.shell.position.y = d * 3.4; trk.cargo.visible = trk.cabin.visible = trk.bulk.visible = false; trk.floorS.visible = trk.floorW.visible = false; const q = t > td + 0.3 ? 0.1 * Math.exp(-(t - td - 0.3) * 6) * Math.cos((t - td - 0.3) * 18) : 0; trk.body.position.y = -q; trk.springs.forEach((s) => s.scale.set(1, 1 - q * 3, 1));
    mv(orb([0, 2.6, 0], 17, 0.9, 0.2), orb([0, 1.9, 0], 15, 0.75, 0.16), smooth(prog(t, tAnd3, L(4) - tAnd3))); end(lab); label('STIFFER SPRINGS', L(3, 'stiffer') - 0.1, t, 1180, trk.springs[0], [0, 0, 0.2]); });
  fx(L(3, 'stiffer'), 'boing', 0.6); fx(L(3, 'springs') + 0.45, 'thud', 0.9); fx(L(3, 'springs') + 0.5, 'clank', 0.6);

  /* ---------- 4 tires: run-flat ---------- */
  const tSo4 = L(4, 'so'), tLose = L(4, 'lose'), tFor = L(4, 'for'), tThats4 = L(4, "that's"), tShoot = L(4, 'shoots');
  shot('tires', L(4) - 0.05, (t) => { put(trk, road, 0, 0, 0); const k = ease(t, tShoot, 0.5), v = lerp(8, 1.5, ease(t, tShoot, 1.4)); trk.flat(k); roadG.userData.scroll(L(4) * 8 + (t - L(4)) * v); trk.roll(t * v); trk.body.rotation.z = 0.02 * k * Math.sin(t * 17);
    sparks.forEach((s, i) => { const u = ((t - tShoot) * 2.5 + i / 8) % 1; s.visible = t > tShoot; s.position.set((i % 2 ? 2.35 : -1.85) - u * 1.6, 0.1 + Math.sin(PI * u) * 0.5, 0.95 + (rnd(i) - 0.5) * 0.3); s.scale.setScalar(1 - u); });
    mv(orb([0.3, 1.5, 0], 16, 0.8, 0.12), orb([0.3, 1.2, 0], 14.5, 0.65, 0.1), smooth(prog(t, L(4), tSo4 - L(4))), t > tShoot && t < tShoot + 0.3 ? 0.06 : 0, t); end(road); badge('FLAT TIRES', 540, 320, 110, L(4, 'tires') - 0.1, t, {color: '#ff8a8a'}); O.mark(false, 540, 460, 60, pop(t, L(4, 'tires') + 0.15)); });
  fx(tShoot, 'pop', 1); fx(tShoot + 0.12, 'pop', 0.9); fx(tShoot + 0.15, 'airout', 0.8); hum.push({name: 'engine', a: L(4), b: tSo4, gain: 0.6});
  shot('ring', tSo4 - 0.05, (t) => { mood('blue', -0.3); tc.visible = true; tc.position.set(0, 0, 0); const k = clamp(spring(t, L(4, 'ring') - 0.15, 2.4, 7), 0, 1.25); tc.userData.set(1, true); tc.userData.ring.scale.setScalar(Math.max(0.01, k));
    mv(orb([0, 1.4, 0], 11.5, 0.35, 0.16), orb([0, 1.3, 0], 10.5, 0.2, 0.13), smooth(prog(t, tSo4, tLose - tSo4))); end(lab); label('A TOUGH RING', L(4, 'tough') - 0.05, t, 330, tc.userData.ring, [0, 0, 0.62]); say('air', tc, [0.78, 0.7, 0.6], pop(t, tSo4 + 0.2), 50, '#9fe3ff'); });
  fx(L(4, 'ring') - 0.15, 'clunk', 0.8); fx(L(4, 'inside'), 'ding', 0.5);
  shot('lose', tLose - 0.05, (t) => { mood('blue', -0.3); tc.visible = true; const a = 1 - ease(t, L(4, 'air') - 0.25, 0.9); tc.userData.set(a, true); tc.userData.ring.scale.setScalar(1); puffs.forEach((p, i) => { const u = ((t - L(4, 'air')) * 1.4 + i / 8) % 1; p.visible = a < 0.95 && a > 0.03; p.position.set((i % 2 ? 1 : -1) * (1.5 + u * 1.8), 0.6 + u * 1.2 + (i % 3) * 0.2, 0.3); p.scale.setScalar(0.6 + u); });
    mv(orb([0, 1.2, 0], 10.5, 0.2, 0.13), orb([0, 1.1, 0], 10, 0.05, 0.11), smooth(prog(t, tLose, tFor - tLose))); end(lab); badge('RIDES ON THE RING', 540, 310, 84, L(4, 'rides') - 0.1, t, {color: '#FFD23F'}); O.mark(true, 540, 440, 58, pop(t, L(4, 'ring', 2))); });
  fx(L(4, 'air') - 0.25, 'airout', 0.9); fx(L(4, 'air') + 0.6, 'thump', 0.8); fx(L(4, 'ring', 2), 'ding', 0.7);
  shot('miles', tFor - 0.05, (t) => { put(trk, road, 0, 0, 0); trk.flat(0.75); driveTrk(roadG, t, 9); const k = ease(t, L(4, 'up') - 0.1, L(4, 'miles') - L(4, 'up') + 0.2);
    mv(orb([0, 1.5, 0], 15.5, -0.75, 0.14), orb([0, 1.5, 0], 15, -0.55, 0.12), smooth(prog(t, tFor, tThats4 - tFor))); end(road); O.text(`${Math.round(50 * k)} MILES`, 540, 310, 130, {color: '#9BE564'}); badge('up to', 540, 200, 60, L(4, 'up') - 0.1, t, {rot: -0.08}); });
  for (let i = 0; i < 6; i++) fx(L(4, 'up') + i * 0.14, 'tick', 0.6); fx(L(4, 'miles'), 'ding', 0.7); hum.push({name: 'engine', a: tFor, b: L(5), gain: 0.7});
  shot('runflat', tThats4 - 0.05, (t) => { put(trk, road, 0, 0, 0); trk.flat(0.75); driveTrk(roadG, t, 9);
    mv(orb([2.35, 0.7, 0.9], 6.2, 0.5, 0.12), orb([2.35, 0.7, 0.9], 5.6, 0.3, 0.1), smooth(prog(t, tThats4, L(5) - tThats4))); end(road); label('RUN-FLAT', L(4, 'run-flat') - 0.1, t, 330, trk.wheels[0], [0, 0, 1.1], 76); });
  fx(L(4, 'run-flat'), 'ding', 0.8);

  /* ---------- 5 1927: explosives under the road, wooden floor ---------- */
  const tBur = L(5, 'buried'), tBlast = L(5, 'blast') - 0.25, tBack = L(5, 'back'), tSo5 = L(5, 'so'), tFlip = L(5, 'flipped');
  shot('y1927', L(5) - 0.05, (t) => { put(ot, old, 0, 0, 0); oldG.userData.scroll(t * 5); ot.roll(t * 5); ot.body.position.y = 0.04 * Math.abs(noise(t * 7));
    mv(orb([0, 1.5, 0], 13.5, 0.85, 0.14), orb([0, 1.5, 0], 12.5, 0.65, 0.12), smooth(prog(t, L(5), tBur - L(5)))); end(old); sepia(); O.text('1927', 540, 290, 170, {color: '#ffe9b8'}); badge('near Pittsburgh', 540, 410, 64, L(5, 'near') - 0.1, t); });
  fx(L(5), 'rewind', 0.6); hum.push({name: 'engine', a: L(5), b: tBur, gain: 0.5});
  shot('buried', tBur - 0.05, (t) => { mood('sepia', -2.7); rc.visible = true; rc.position.set(0, 0, 0); const u = prog(t, tBur, tBlast - tBur); put(ot, lab, lerp(-4.6, -1.2, u), 0, 0); ot.root.scale.setScalar(0.62); ot.roll(u * 8); rc.userData.crate.scale.setScalar(1 + 0.08 * Math.sin(t * 12)); rc.userData.plunger.position.y = -0.35 * ease(t, tBlast - 0.35, 0.3);
    mv(orb([0.4, -0.6, 0], 15, 0.25, 0.16), orb([0.2, -0.8, 0], 13.5, 0.1, 0.12), smooth(u)); end(lab); sepia(); badge('UNDER THE ROAD', 540, 300, 92, L(5, 'under') - 0.1, t, {color: '#ff8a8a'}); });
  fx(tBur, 'gravel', 0.6); fx(L(5, 'under'), 'tick', 0.7); fx(L(5, 'under') + 0.25, 'tick', 0.7); fx(L(5, 'road'), 'tick', 0.8); fx(tBlast - 0.3, 'click', 0.8);
  shot('boom', tBlast - 0.05, (t) => { const u = clamp((t - tBlast - 0.1) / 1.15), e = smooth(u); put(ot, old, 0, 0, 0); oldG.userData.scroll(tBlast * 5); bl.visible = true; bl.position.set(0, 0, 0.5); bl.userData.set(clamp((t - tBlast) / 1.0)); ot.root.position.y = Math.sin(PI * u) * 3.4 + e * 0; ot.body.rotation.x = e * PI; ot.body.position.y = e * 3.0;
    const land = tBlast + 1.25, q = t > land ? 0.08 * Math.exp(-(t - land) * 7) * Math.cos((t - land) * 20) : 0; ot.root.position.y += Math.abs(q);
    mv(orb([0, 2.0, 0], 16, 0.7, 0.12), orb([0, 1.8, 0], 14.5, 0.5, 0.1), smooth(prog(t, tBlast, tBack - tBlast)), t < tBlast + 0.7 ? 0.12 : t > land && t < land + 0.2 ? 0.05 : 0, t); end(old); sepia(); if (t < tBlast + 0.12) wash('rgba(255,240,200,0.75)'); badge('BOOM!', 540, 310, 170, tBlast, t, {color: '#ffb347', rot: -0.06}); badge('onto its roof', 540, 440, 68, L(5, 'roof') - 0.2, t); });
  fx(tBlast, 'boom', 1); fx(tBlast + 0.05, 'thunder', 0.6); fx(tBlast + 1.25, 'thud', 1); fx(tBlast + 1.3, 'clank', 0.7); void tFlip;
  const flipped = (t) => { mood('sepia'); put(ot, lab, 0, 0, 0); ot.body.rotation.x = PI; ot.body.position.y = 3.0; ot.wheels.forEach((w) => (w.visible = true)); };
  shot('wood', tBack - 0.05, (t) => { flipped(t);
    mv(orb([-0.4, 1.3, 0], 14, 0.5, 0.62), orb([-0.4, 1.3, 0], 13, 0.3, 0.7), smooth(prog(t, tBack, tSo5 - tBack))); end(lab); sepia(); label('WOODEN FLOOR', L(5, 'wood') - 0.5, t, 330, ot.floor, [-0.6, 0.1, 0.3]); O.mark(false, 860, 460, 54, pop(t, L(5, 'wood') + 0.1)); });
  fx(tBack, 'whoosh', 0.5); fx(L(5, 'wood') - 0.4, 'creak', 0.8);
  shot('steelfloor', tSo5 - 0.05, (t) => { flipped(t); const ts = L(5, 'switching'), d = drop(t, ts, 0.3); ot.floor.visible = t < ts + 0.3; steelFloor.visible = t > ts - 0.3; steelFloor.position.set(-0.7, 2.14 + d * 5, 0);
    mv(orb([-0.4, 1.3, 0], 13, 0.3, 0.7), orb([-0.4, 1.4, 0], 14, 0.1, 0.6), smooth(prog(t, tSo5, L(6) - tSo5)), t > ts + 0.3 && t < ts + 0.5 ? 0.05 : 0, t); end(lab); label('STEEL FLOOR', L(5, 'steel') - 0.1, t, 330, steelFloor, [0, 0.1, 0.3]); O.mark(true, 860, 460, 54, pop(t, L(5, 'steel') + 0.1)); });
  fx(L(5, 'switching') + 0.3, 'clank', 1); fx(L(5, 'switching') + 0.33, 'thud', 0.7); fx(L(5, 'steel'), 'ding', 0.7);

  /* ---------- 6 perfect... and that's the problem ---------- */
  const tSteel6 = L(6, 'steel'), tThick6 = L(6, 'thick'), tTires6 = L(6, 'tires'), tNobody = L(6, 'nobody'), tAnd6 = L(6, 'and');
  shot('perfect', L(6) - 0.05, (t) => { mood('violet'); put(trk, lab, 0, 0, 0); const u = t - L(6);
    mv(orb([0, 1.9, 0], 17, 0.9 - u * 0.5, 0.16), orb([0, 1.9, 0], 17, 0.9 - u * 0.5, 0.16), 0); end(lab); badge('PERFECT.', 540, 310, 140, L(6), t, {color: '#9BE564'}); });
  fx(L(6), 'ding', 1);
  const chk = (name, a, b, c, d, az, s, y) => shot(name, a - 0.05, (t) => { mood('violet'); put(trk, lab, 0, 0, 0); mv(orb(c, d, az + 0.12, 0.14), orb(c, d * 0.92, az, 0.12), smooth(prog(t, a, b - a))); end(lab); badge(s, 540, y, 96, a, t); O.mark(true, 540, y + 130, 56, pop(t, a + 0.25)); });
  chk('check1', tSteel6, tThick6, [-0.8, 2.3, 1.0], 8, 0.5, 'STEEL BOX', 300); chk('check2', tThick6, tTires6, [2.6, 2.7, 0], 6.5, 1.25, 'THICK GLASS', 300); chk('check3', tTires6, tNobody, [2.35, 0.8, 0.9], 6, 0.45, 'RUN-FLATS', 300);
  for (const a of [tSteel6, tThick6, tTires6]) { fx(a, 'whoosh', 0.4); fx(a + 0.25, 'tick', 0.9); }
  shot('nobody', tNobody - 0.05, (t) => { park(); const th = tNobody + 0.55, u = (t - tNobody) / 0.55; let x, y = 0.16, rz = 0; if (u < 1) x = lerp(7.5, REAR + 0.5, u); else { const v = t - th; x = REAR + 0.5 + v * 5 - v * v * 1.5; y = 0.16 + Math.max(0, Math.sin(Math.min(PI, v * 4)) * 1.3); rz = -Math.min(1.5, v * 4); }
    who(rob, town, x, y, TZ, u < 1 ? -PI / 2 : PI / 2, 0.85); rob.walk(t * 16, u < 1 ? 0.8 : 0); rob.body.rotation.z = rz * (u < 1 ? 0 : 1); rob.arms(0.5, 0.5, 1.4, 1.4); face(rob, u < 1 ? -0.6 : -1, u < 1 ? 0.2 : 0.9);
    const q = t > th ? 0.03 * Math.exp(-(t - th) * 8) * Math.cos((t - th) * 30) : 0; trk.body.rotation.z = q;
    mv(orb([1.2, 1.8, TZ], 17, 0.2, 0.2), orb([1.4, 1.8, TZ], 15.5, 0.05, 0.16), smooth(prog(t, tNobody, tAnd6 - tNobody)), t > th && t < th + 0.15 ? 0.05 : 0, t); end(town); badge('NOBODY GETS IN', 540, 310, 96, L(6, 'gets') - 0.15, t, {color: '#9BE564'}); });
  fx(tNobody, 'steps', 0.5); fx(tNobody + 0.55, 'thud', 0.9); fx(tNobody + 0.58, 'boing', 0.8);
  shot('problem', tAnd6 - 0.05, (t) => { mood('dark'); put(trk, lab, 0, 0, 0); trk.cut(true); seat(t, 0.2); trk.bags.forEach((b, i) => { b.rotation.z = 0.08 * Math.sin(t * 7 + i); });
    mv(orb([-0.8, 2.3, 0], 12, 0.12, 0.3), orb([-1.4, 2.1, 0], 8.5, 0.0, 0.24), smooth(prog(t, tAnd6, L(7) - tAnd6))); end(lab); badge("AND THAT'S", 540, 290, 84, tAnd6, t); badge('THE PROBLEM', 540, 400, 112, L(6, 'problem') - 0.25, t, {color: '#ff8a8a'}); });
  fx(tAnd6, 'bendup', 0.5); fx(L(6, 'problem') - 0.2, 'buzz', 0.6);

  /* ---------- 7 how does the money get out? ---------- */
  const dotted = (a, b, k, col = '#FFD23F') => { const pa = st.px(new THREE.Vector3(...a)), pb = st.px(new THREE.Vector3(...b)); ctx.save(); ctx.lineCap = 'round'; ctx.setLineDash([4, 40]); for (const [w, c] of [[34, '#1b1830'], [20, col]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(lerp(pa[0], pb[0], k), lerp(pa[1], pb[1], k)); ctx.stroke(); } ctx.restore(); };
  const TOWNCAM = [orb([1.4, 1.0, -1.6], 27, 0.12, 0.62), orb([1.8, 1.0, -1.8], 25, 0.04, 0.58)];
  shot('how', L(7) - 0.05, (t) => { park(); mv(...TOWNCAM, smooth(prog(t, L(7), L(8) - L(7)))); end(town); dotted([REAR + 0.4, 0.3, TZ], DOOR, ease(t, L(7, 'money') - 0.1, 0.7)); badge('HOW DOES THE MONEY', 540, 270, 78, L(7, 'how') - 0.1, t); badge('GET OUT?', 540, 385, 132, L(7, 'get') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(7), 'whoosh', 0.5); fx(L(7, 'get'), 'bendup', 0.7);

  /* ---------- 8 the hopper and the sidewalk ---------- */
  const tAcross = L(8, 'across'), tSome = L(8, 'some'), tAnd8 = L(8, 'and'), tFor8 = L(8, 'for'), tNot = L(8, 'not'), tOn3 = L(8, 'on', 3);
  const P0 = [REAR + 0.9, 0, TZ], P1 = [2.6, 0.16, -0.8], P2 = [2.6, 0.16, -3.0];
  shot('carries', L(8) - 0.05, (t) => { park(); const a = ease(t, L(8) + 0.05, 0.4); trk.open(1.5 * a); const u = prog(t, L(8) + 0.4, 0.5); who(hop, town, lerp(REAR - 0.2, P0[0], u), 0.9 * (1 - u) + Math.sin(PI * u) * 0.5, TZ, PI / 2, 0.85 * clamp(u * 3)); hopBag.visible = true; hop.arms(0.2, 0.5, 0, 0.5); face(hop, 0.5); if (u >= 1) hop.root.position.y = 0;
    mv(orb([REAR + 0.5, 1.5, TZ], 12, 0.9, 0.2), orb([REAR + 0.7, 1.4, TZ], 10.5, 0.75, 0.16), smooth(prog(t, L(8), tAcross - L(8)))); end(town); badge('SOMEBODY CARRIES IT', 540, 310, 78, L(8, 'carries') - 0.2, t); });
  fx(L(8) + 0.05, 'lock', 0.7); fx(L(8) + 0.2, 'creak', 0.6); fx(L(8) + 0.85, 'thump', 0.7);
  shot('across', tAcross - 0.05, (t) => { park(); const u = prog(t, tAcross, tSome - tAcross); walkTo(hop, P0, P1, u, t); hopBag.visible = true; hop.arms(0.2, 0.5, 0, 0.5);
    mv(...TOWNCAM, 1); end(town); dotted(P1, DOOR, 1); badge('ACROSS THE SIDEWALK', 540, 300, 80, L(8, 'sidewalk') - 0.35, t, {color: '#FFD23F'}); });
  fx(tAcross, 'steps', 0.7);
  shot('hopper', tSome - 0.05, (t) => { park(); const u = prog(t, tSome, tAnd8 - tSome); walkTo(hop, P1, [2.6, 0.16, -1.8], u, t); hop.root.rotation.y = 0.5; hopBag.visible = true; hop.arms(0.2, 0.5, 0, 0.5); face(hop, 0.7, 0, 0.6, 0);
    mv(orb([2.7, 1.4, -1.3], 7.5, 0.75, 0.1), orb([2.7, 1.4, -1.5], 6.8, 0.6, 0.08), smooth(u)); end(town); label('THE HOPPER', L(8, 'hopper') - 0.35, t, 330, hop.head.g, [0, 0.5, 0], 76); });
  fx(tSome, 'steps', 0.5); fx(L(8, 'hopper') - 0.1, 'ding', 0.7);
  const lurk = (t, k = 1) => { who(rob, town, 7.9 - 0.5 * k, 0.16, -4.3, -1.2, 0.85); rob.body.rotation.z = 0.25 * k; face(rob, -0.7, 0, -0.8, 0); rob.arms(0.3, 0.3, 0.6, 0.6); };
  shot('short', tAnd8 - 0.05, (t) => { park(); const u = prog(t, tAnd8, tFor8 - tAnd8); walkTo(hop, [2.6, 0.16, -1.8], P2, u * 0.6, t); hopBag.visible = true; hop.arms(0.2, 0.5, 0, 0.5); lurk(t, ease(t, L(8, 'armor'), 0.5));
    mv(orb([2.6, 1.2, -1.0], 21, 0.5, 0.36), orb([2.8, 1.2, -1.4], 19, 0.36, 0.32), smooth(u)); end(town); badge("ARMOR CAN'T HELP", 540, 310, 88, L(8, 'armor') - 0.15, t, {color: '#ff8a8a'}); O.mark(false, 540, 440, 58, pop(t, L(8, "can't"))); });
  fx(tAnd8, 'steps', 0.5); fx(L(8, "can't"), 'buzz', 0.6);
  shot('holdups', tFor8 - 0.05, (t) => { park(); who(hop, town, P2[0], 0.16, P2[2], PI, 0.85); hopBag.visible = true; hop.arms(0.2, 0.5, 0, 0.5); face(hop, -0.4, 0.3); lurk(t); zone.visible = true; zone.material.opacity = 0.25 + 0.2 * Math.sin((t - tFor8) * 8);
    mv(TOWNCAM[1], orb([2.2, 1.0, -2.2], 23, -0.04, 0.66), smooth(prog(t, tFor8, tNot - tFor8))); end(town); badge('ALMOST EVERY', 540, 280, 84, L(8, 'almost') - 0.1, t); badge('HOLD-UP', 540, 395, 132, L(8, 'hold-up') - 0.1, t, {color: '#ff8a8a'}); });
  fx(tFor8, 'whoosh', 0.5); fx(L(8, 'hold-up'), 'thump', 0.9); fx(L(8, 'hold-up') + 0.25, 'thump', 0.7);
  shot('notroad', tNot - 0.05, (t) => { put(trk, road, 0, 0, 0); driveTrk(roadG, t, 9); mv(orb([0, 1.6, 0], 16.5, 0.85, 0.14), orb([0, 1.6, 0], 15.5, 0.7, 0.12), smooth(prog(t, tNot, tOn3 - tNot))); end(road); badge('NOT ON THE ROAD', 540, 310, 88, tNot, t, {color: '#9BE564'}); O.mark(true, 540, 440, 58, pop(t, L(8, 'road'))); });
  fx(L(8, 'road'), 'ding', 0.6); hum.push({name: 'engine', a: tNot, b: tOn3, gain: 0.7});
  shot('onwalk', tOn3 - 0.05, (t) => { park(); who(hop, town, P2[0], 0.16, P2[2], PI, 0.85); hopBag.visible = true; hop.arms(0.2, 0.5, 0, 0.5); hop.root.position.x += 0.03 * Math.sin(t * 40); face(hop, -0.8, 0.5); lurk(t); zone.visible = true; zone.material.opacity = 0.3 + 0.25 * Math.sin((t - tOn3) * 10);
    mv(orb([2.2, 1.0, -2.2], 23, -0.04, 0.66), orb([2.4, 1.0, -2.4], 20, -0.1, 0.7), smooth(prog(t, tOn3, L(9) - tOn3))); end(town); badge('ON THE', 540, 270, 84, tOn3, t); badge('SIDEWALK', 540, 390, 138, L(8, 'sidewalk', 2) - 0.1, t, {color: '#ff8a8a'}); });
  fx(tOn3, 'thump', 0.8); fx(L(8, 'sidewalk', 2), 'buzz', 0.7);

  /* ---------- 9 bulkhead, driver stays in ---------- */
  const tThats9 = L(9, "that's"), tAnd9 = L(9, 'and', 2);
  const cutTruck = (t, m = 'teal') => { mood(m); put(trk, lab, 0, 0, 0); trk.cut(true); };
  shot('split', L(9) - 0.05, (t) => { cutTruck(t); const d = drop(t, L(9, 'steel') - 0.1, 0.32); trk.bulk.position.y = 2.3 + d * 4.5; seat(t, d > 0 ? 0 : 0.6);
    mv(orb([-0.3, 2.2, 0], 15.5, 0.22, 0.36), orb([-0.2, 2.2, 0], 14.5, 0.08, 0.3), smooth(prog(t, L(9), tThats9 - L(9)))); end(lab); say('DRIVER', trk.body, [1.9, 4.1, 0], pop(t, L(9, 'driver') - 0.1), 58, '#8fe3ff'); say('MONEY', trk.body, [-1.4, 4.1, 0], pop(t, L(9, 'money') - 0.1), 58, '#9BE564'); badge('SPLIT IN TWO', 540, 290, 96, L(9, 'split') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(9, 'split'), 'whoosh', 0.5); fx(L(9, 'steel') + 0.22, 'clank', 1); fx(L(9, 'steel') + 0.25, 'thud', 0.8);
  shot('bulkhead', tThats9 - 0.05, (t) => { cutTruck(t); seat(t, 0.6);
    mv(orb([0.9, 2.3, 0], 9.5, 0.3, 0.3), orb([1.0, 2.3, 0], 8.6, 0.15, 0.26), smooth(prog(t, tThats9, tAnd9 - tThats9))); end(lab); label('BULKHEAD', L(9, 'bulkhead') - 0.1, t, 330, trk.bulk, [0, 0.6, 0.9], 76); });
  fx(L(9, 'bulkhead'), 'ding', 0.8);
  shot('stays', tAnd9 - 0.05, (t) => { cutTruck(t, 'green'); const c = seat(t, 0.9); c.arms(0.3, 0.3, 1.3, 1.3); c.head.g.rotation.y = 0.5 * Math.sin((t - tAnd9) * 2.5); const u = prog(t, tAnd9 + 0.2, 1.6); who(hop, lab, lerp(-3.9, -7.5, u), 0, 0.2, -PI / 2, 0.8); hop.walk(t * 10, 0.6); hopBag.visible = true; hop.arms(0.2, 0.5, 0, 0.5); trk.open(1.5);
    mv(orb([0.2, 2.1, 0], 15, 0.1, 0.3), orb([1.2, 2.3, 0], 10.5, 0.2, 0.26), smooth(prog(t, tAnd9, L(10) - tAnd9))); end(lab); badge('THE DRIVER STAYS', 540, 290, 84, L(9, 'driver', 2) - 0.2, t, {color: '#8fe3ff'}); badge('in the cab', 540, 390, 68, L(9, 'cab') - 0.2, t); });
  fx(tAnd9 + 0.2, 'steps', 0.5); fx(L(9, 'stays'), 'click', 0.8);

  /* ---------- 10 slam lock, only the driver opens ---------- */
  const tSo10 = L(10, 'so'), tThe10 = L(10, 'the', 3), tThats10 = L(10, "that's"), tOn10 = L(10, 'on'), tShut = L(10, 'shut'), tBtn = L(10, 'button');
  const rear = (t) => { park(); who(hop, town, REAR + 1.3, 0, TZ + 0.5, 0.5, 0.85); who(rob, town, REAR + 2.6, 0, TZ + 1.3, -1.1, 0.85); };
  shot('force', L(10) - 0.05, (t) => { rear(t); hop.arms(2.6, 2.6, 0, 0); face(hop, -0.8, 0.4, 0.6); rob.arms(0.3, 1.5, 0, 1.3); face(rob, -1, 0.7, -0.6); rob.body.rotation.z = 0.06 * Math.sin(t * 9);
    mv(orb([REAR + 1.4, 1.5, TZ + 0.5], 11.5, 0.75, 0.16), orb([REAR + 1.5, 1.5, TZ + 0.6], 10.5, 0.6, 0.13), smooth(prog(t, L(10), tSo10 - L(10)))); end(town); say('OPEN IT!', rob.head.g, [0.2, 1.3, 0], pop(t, L(10, 'force') - 0.1), 70, '#ff8a8a'); });
  fx(L(10), 'whoosh', 0.5); fx(L(10, 'force'), 'buzz', 0.6);
  shot('choice', tSo10 - 0.05, (t) => { rear(t); const s = 1.2 + 0.15 * Math.sin((t - tSo10) * 6); hop.arms(s, s, 0.6, 0.6); face(hop, 0.2, 0.3, 0.6); hop.head.g.rotation.z = 0.12 * Math.sin((t - tSo10) * 5); rob.arms(0.3, 2.9, 0, 0.2); face(rob, -0.2, 0.2, -0.6, 0.5); rob.head.g.rotation.z = -0.2;
    mv(orb([REAR + 1.2, 1.5, TZ + 0.5], 9.5, 0.55, 0.12), orb([REAR + 1.1, 1.5, TZ + 0.5], 9, 0.42, 0.1), smooth(prog(t, tSo10, tThe10 - tSo10))); end(town); say("I CAN'T.", hop.head.g, [-0.2, 1.3, 0], pop(t, L(10, 'take') - 0.1), 70, '#fff'); say('?', rob.head.g, [0.3, 1.2, 0], pop(t, L(10, 'choice')), 80, '#FFD23F'); });
  fx(L(10, 'take'), 'pop', 0.7); fx(L(10, 'choice'), 'bendup', 0.6);
  const doorCam = (c, d, az) => orb(c, d, az, 0.14);
  shot('slam', tThe10 - 0.05, (t) => { mood('blue'); put(trk, lab, 0, 0, 0); const k = clamp((t - (tShut - 0.4)) / 0.3); trk.open(1.6 * (1 - k * k)); trk.locked(t > tShut - 0.05);
    mv(doorCam([-3.3, 2.2, 0], 10, -1.15), doorCam([-3.3, 2.1, 0], 8.6, -1.3), smooth(prog(t, tThe10, tThats10 - tThe10)), t > tShut - 0.1 && t < tShut + 0.12 ? 0.05 : 0, t); end(lab); badge('LOCK THEMSELVES', 540, 310, 84, L(10, 'lock') - 0.1, t, {color: '#FFD23F'}); });
  fx(tShut - 0.12, 'slam', 1); fx(tShut + 0.12, 'lock', 0.9);
  shot('slamlock', tThats10 - 0.05, (t) => { mood('blue'); put(trk, lab, 0, 0, 0); mv(doorCam([-3.4, 2.1, 0.1], 5.4, -1.35), doorCam([-3.4, 2.1, 0.1], 4.8, -1.45), smooth(prog(t, tThats10, tOn10 - tThats10))); end(lab); label('SLAM LOCK', L(10, 'slam') - 0.1, t, 330, trk.lock, [0, 0, 0], 76); });
  fx(L(10, 'slam'), 'ding', 0.8);
  const press = (t, a) => { const k = clamp(1 - Math.abs(t - a) / 0.18); trk.button.position.x = 2.3 + 0.05 * k; return t > a; };
  shot('button', tOn10 - 0.05, (t) => { cutTruck(t, 'teal'); const c = seat(t, 0.8), on = press(t, tBtn); c.arms(0.2, 0.2, 0.9, on && t < tBtn + 0.4 ? 1.5 : 0.9); trk.locked(!on); trk.open(1.5 * ease(t, tBtn + 0.2, 0.5)); wireGlow.visible = on; wireGlow.position.set(-0.45, 1.3, 0.9);
    mv(orb([1.6, 2.2, 0], 9, 0.3, 0.3), orb([-0.4, 2.2, 0], 15.5, 0.1, 0.3), ease(t, tBtn - 0.1, 0.7)); end(lab); badge('ONLY THE DRIVER', 540, 290, 88, L(10, 'only') - 0.1, t, {color: '#8fe3ff'}); badge('with a button', 540, 390, 66, tBtn - 0.15, t, {color: '#9BE564'}); });
  fx(tBtn, 'beep', 0.9); fx(tBtn + 0.2, 'lock', 0.8); fx(tBtn + 0.4, 'creak', 0.6);

  /* ---------- 11 the lunch joke ---------- */
  const tAsk = L(11, 'ask'), tNice = L(11, 'nicely');
  shot('lunch', L(11) - 0.05, (t) => { cutTruck(t, 'sand'); seat(t, 0.5); lun.visible = true; lun.position.set(-1.6, 1.25 + 0.06 * Math.sin(t * 5), 0.35); lun.rotation.y = t * 1.5; lun.scale.setScalar(1.3); who(hop, lab, -4.3, 0, 0.3, PI / 2, 0.8); face(hop, -0.9, 0.3, 0.7); hop.arms(0.3, 0.3, 0, 0);
    mv(orb([-2.0, 1.9, 0], 11.5, 0.05, 0.26), orb([-2.2, 1.8, 0], 10.5, -0.08, 0.22), smooth(prog(t, L(11), tAsk - L(11)))); end(lab); label('YOUR LUNCH', L(11, 'lunch') - 0.1, t, 330, lun, [0, 0.4, 0], 70); });
  fx(L(11, 'lunch'), 'gulp', 0.8);
  shot('nicely', tAsk - 0.05, (t) => { cutTruck(t, 'sand'); const c = seat(t, 1), on = press(t, tNice + 0.35); c.head.g.rotation.y = -0.4; trk.locked(!on); trk.open(1.5 * ease(t, tNice + 0.5, 0.4)); lun.visible = true; lun.position.set(-1.6, 1.25, 0.35); lun.scale.setScalar(1.3); who(hop, lab, -4.3, 0, 0.3, PI / 2, 0.8); face(hop, 0.9, 0.2, 0.7); hop.arms(0.4, 0.4, 1.5, 1.5); hop.body.rotation.x = 0.25 + 0.1 * Math.sin(t * 8);
    mv(orb([-1.0, 2.0, 0], 16.5, 0.08, 0.28), orb([-1.0, 2.0, 0], 15.5, 0.0, 0.25), smooth(prog(t, tAsk, L(12) - tAsk))); end(lab); say('PLEASE?', hop.head.g, [0, 1.3, 0], pop(t, tNice - 0.1), 70, '#fff'); });
  fx(tNice + 0.35, 'beep', 0.8); fx(tNice + 0.5, 'lock', 0.7);

  /* ---------- 12 the ink case ---------- */
  const tSo12 = L(12, 'so'), tBreak = L(12, 'break'), tAnd12 = L(12, 'and'), tMoney = L(12, 'money') - 0.25, tStain = L(12, 'stain'), tOpen = L(12, 'open');
  shot('still', L(12) - 0.05, (t) => { park(); const u = prog(t, L(12), tSo12 - L(12)); walkTo(hop, P1, P2, u * 0.7, t); hopBag.visible = true; hop.arms(0.2, 0.5, 0, 0.5); who(rob, town, lerp(8.5, 4.6, u), 0.16, lerp(-3.4, -2.0, u), -1.4, 0.85); rob.walk(t * 6, 0.9); rob.body.rotation.x = 0.3; rob.arms(0.4, 0.4, 1.2, 1.2); face(rob, -0.8, 0, -0.8);
    mv(orb([3.4, 1.3, -1.6], 14, 0.45, 0.3), orb([3.4, 1.3, -1.8], 12.5, 0.3, 0.26), smooth(u)); end(town); badge('STILL OUT THERE', 540, 310, 88, L(12, 'still') - 0.1, t, {color: '#ff8a8a'}); });
  fx(L(12), 'steps', 0.5); fx(L(12, 'still'), 'bendup', 0.5);
  shot('case', tSo12 - 0.05, (t) => { mood('rose'); kase.visible = true; kase.position.set(0, 0.5 + 0.08 * Math.sin(t * 3), 0); kase.scale.setScalar(2.4); kase.rotation.y = 0.5 * Math.sin((t - tSo12) * 1.2); kase.userData.set(ease(t, L(12, 'case') - 0.1, 0.6) * 0.75, 0);
    mv(orb([0, 1.7, 0], 11.5, 0.2, 0.36), orb([0, 1.7, 0], 10, 0.0, 0.42), smooth(prog(t, tSo12, tBreak - tSo12))); end(lab); badge('IN EUROPE', 540, 250, 76, L(12, 'europe') - 0.3, t); label('INK', L(12, 'ink') - 0.1, t, 400, kase.userData.cart, [0, 0, 0], 84); });
  fx(tSo12, 'whoosh', 0.5); fx(L(12, 'case') - 0.1, 'lock', 0.7); fx(L(12, 'ink'), 'ding', 0.7);
  shot('break', tBreak - 0.05, (t) => { park(); const u = prog(t, tBreak, tAnd12 - tBreak + 0.6); who(hop, town, P2[0], 0.16, P2[2], 1.2, 0.85); face(hop, -0.6, 0.8, 0.8); hop.arms(2.4, 2.4, 0, 0); who(rob, town, lerp(3.6, 9.5, u), 0.16, lerp(-2.6, -1.4, u), PI / 2, 0.85); rob.walk(t * 18, 0.9); rob.body.rotation.x = 0.2; rob.arms(0.3, 0.9, 0, 0.3); face(rob, 0.9, 0.6, 0.8); robCase.visible = true; const k = prog(t, tOpen - 0.1, 0.6); robCase.userData.set(k, 0);
    mv(orb([5.2, 1.4, -2], 13, 0.25, 0.22), orb([7.0, 1.4, -1.8], 11.5, 0.1, 0.18), smooth(u)); end(town); badge('BREAK IT OPEN...', 540, 310, 84, tBreak, t); });
  fx(tBreak, 'spinout', 0.6); fx(tBreak + 0.1, 'steps', 0.6); fx(tOpen - 0.1, 'crack', 0.8);
  shot('stain', tAnd12 - 0.05, (t) => { mood('rose'); kase.visible = true; kase.position.set(0, 0.3, 0); kase.scale.setScalar(2.4); kase.rotation.y = 0.2; const k = prog(t, tStain - 0.15, 0.9); kase.userData.set(1, k);
    mv(orb([0, 1.8, 0], 11, 0.1, 0.4), orb([0, 1.6, 0], 9.5, -0.05, 0.46), smooth(prog(t, tAnd12, tMoney - tAnd12)), t > tStain - 0.15 && t < tStain + 0.1 ? 0.05 : 0, t); end(lab); if (t > tStain - 0.15 && t < tStain - 0.05) wash('rgba(170,90,255,0.5)'); badge('STAINS EVERY BILL', 540, 300, 84, tStain - 0.1, t, {color: '#d9a8ff'}); });
  fx(tStain - 0.15, 'splat', 1); fx(tStain - 0.1, 'hiss', 0.7); fx(L(12, 'every'), 'splat', 0.6);
  shot('ruins', tMoney - 0.05, (t) => { park(); who(rob, town, 6.5, 0.16, -1.6, 0.2, 0.85); robSpl.visible = robBill.visible = true; rob.arms(0.2, 1.3, 0, 1.2); face(rob, -1, 0.3, 0.7, -0.4); rob.head.g.rotation.x = 0.2; rob.body.rotation.z = 0.04 * Math.sin(t * 3);
    mv(orb([6.5, 1.5, -1.6], 8.5, 0.25, 0.1), orb([6.5, 1.5, -1.6], 7.6, 0.1, 0.08), smooth(prog(t, tMoney, L(13) - tMoney))); end(town); badge('THE MONEY', 540, 270, 84, tMoney + 0.1, t); badge('RUINS ITSELF', 540, 385, 112, L(12, 'ruins') - 0.1, t, {color: '#d9a8ff'}); });
  fx(tMoney + 0.2, 'lowbat', 0.7); fx(L(12, 'itself'), 'ding', 0.7);

  /* ---------- 13 recap and loop ---------- */
  const tK1 = L(13, 'keep'), tK2 = L(13, 'keep', 2), tAnd13 = L(13, 'and'), tBec = L(13, 'because'), tJust = L(13, 'just');
  shot('r1', L(13) - 0.05, (t) => { mood('teal'); put(van, lab, 0, 0, 0); van.glass(true); van.armor(prog(t, L(13), tK1 - L(13) - 0.2)); mv(orb([0, 1.5, 0], 14, 0.9, 0.24), orb([0, 1.5, 0], 13, 0.7, 0.2), smooth(prog(t, L(13), tK1 - L(13)))); end(lab); badge('WRAP IT IN STEEL', 540, 310, 84, L(13, 'wrap') - 0.1, t, {color: '#cfd6e6'}); });
  for (let i = 0; i < 5; i++) fx(L(13) + 0.1 + i * 0.2, 'clank', 0.5);
  shot('r2', tK1 - 0.05, (t) => { put(trk, road, 0, 0, 0); trk.flat(0.75); driveTrk(roadG, t, 9); mv(orb([0.6, 1.2, 0], 13, 0.9, 0.1), orb([0.6, 1.2, 0], 12, 0.75, 0.09), smooth(prog(t, tK1, tK2 - tK1))); end(road); badge('ROLL ON FLAT TIRES', 540, 310, 80, L(13, 'rolling') - 0.1, t, {color: '#FFD23F'}); });
  fx(tK1, 'whoosh', 0.5); hum.push({name: 'engine', a: tK1, b: tK2, gain: 0.7});
  shot('r3', tK2 - 0.05, (t) => { cutTruck(t, 'green'); const c = seat(t, 1); c.arms(0.3, 2.7, 1.0, 0.2); mv(orb([1.5, 2.3, 0], 8.5, 0.3, 0.26), orb([1.5, 2.3, 0], 7.8, 0.15, 0.22), smooth(prog(t, tK2, tAnd13 - tK2))); end(lab); badge('DRIVER STAYS IN', 540, 310, 84, L(13, 'driver') - 0.2, t, {color: '#8fe3ff'}); });
  fx(tK2, 'lock', 0.7);
  shot('r4', tAnd13 - 0.05, (t) => { park(); const u = prog(t, tAnd13, tBec - tAnd13); walkTo(hop, P1, [2.6, 0.16, -4.6], u, t); hopCase.visible = true; hop.arms(0.2, 0.5, 0, 0.5); zone.visible = true; zone.material.opacity = 0.18 + 0.12 * Math.sin(t * 8);
    mv(...TOWNCAM, smooth(u)); end(town); badge('WATCH THE SIDEWALK', 540, 300, 80, L(13, 'watch') - 0.1, t, {color: '#ff8a8a'}); });
  fx(tAnd13, 'steps', 0.6);
  shot('loop', tBec - 0.05, (t) => { loadVan(tJust > t ? 0 : 0, 99); mv(orb([-0.9, 1.5, 0], 17, -1.1, 0.22), orb([-0.9, 1.5, 0], 15.5, -0.95, 0.2), smooth(prog(t, tBec, duration - tBec))); end(road); badge('...when you just', 540, 330, 76, tJust - 0.1, t); });
  fx(tBec, 'rewind', 0.8);
  void group; void cyl; void GOLD; void drop;
  return F.done();
};
