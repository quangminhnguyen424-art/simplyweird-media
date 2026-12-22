// The ONE ship of the video: a cargo ship that turns into an icebreaker and keeps every part. Bow = +x, waterline = world y 0.
import {THREE, clamp, lerp, mesh, group, box, cyl, ball, ringGeo, lathe, tube, toon, paint} from '../../lib/core.js';
export const X0 = -3.6, X1 = 3.6, H = 1.7, WL = 0.85, B = 1.15;
export const RED = 0xe2473c, NAVY = 0x27305a, CREAM = 0xf4f1ea, DARK = 0x343150, YEL = 0xffc93c, STEEL = 0xb9c2d3, DECK = 0xd9b98a;
const NS = 46, M = 9;

/** Cross-section at x for a given bow (spoon 0..1) and side shape (egg 0..1). */
export const station = (x, spoon, egg) => {
  const Lb = lerp(2.2, 2.7, spoon), u = clamp((X1 - x) / Lb);
  let b = B * lerp(Math.pow(u, 0.85), Math.pow(u, 0.5), spoon), yk = spoon * H * 0.95 * Math.pow(1 - u, 1.5);
  const v = clamp((x - X0) / 1.7); b *= lerp(0.6, 1, Math.pow(v, 0.6)); yk = Math.max(yk, 0.5 * H * Math.pow(1 - v, 1.8));
  return {b: b * (1 + 0.06 * egg), yk, p: lerp(5, 2.05, egg)};
};
export const zAt = (s, y) => { const t = clamp((y - s.yk) / (H - s.yk + 1e-6)); return s.b * Math.pow(1 - Math.pow(1 - t, s.p), 1 / s.p); };
export const halfBeam = (x, y, spoon, egg) => zAt(station(x, spoon, egg), y);

const strip = (color, ya, yb, o = {}) => {
  const g = new THREE.BufferGeometry(), n = (NS + 1) * (M + 1), pos = new Float32Array(n * 2 * 3), idx = [];
  for (let side = 0; side < 2; side++) for (let i = 0; i < NS; i++) for (let j = 0; j < M; j++) {
    const a = side * n + i * (M + 1) + j, b = a + M + 1, c = a + 1, d = b + 1;
    side ? idx.push(a, c, b, b, c, d) : idx.push(a, b, c, c, b, d);
  }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(idx);
  g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 6), 3)); g.setAttribute('sn', g.attributes.normal);
  const m = mesh(g, color, {line: o.line ?? 5, ...o}); m.frustumCulled = false; m.children.forEach((c) => (c.frustumCulled = false));
  m.userData.fill = (spoon, egg, out = 0) => {
    for (let i = 0; i <= NS; i++) {
      const x = lerp(X0, X1, i / NS), s = station(x, spoon, egg);
      for (let j = 0; j <= M; j++) {
        const y = lerp(Math.max(ya, s.yk), Math.max(yb, s.yk), Math.pow(j / M, ya === 0 ? 1.6 : 1)), z = zAt(s, y) + (s.b > 0.02 && y > s.yk + 1e-4 ? out : 0);
        for (let side = 0; side < 2; side++) pos.set([x, y, side ? -z : z], (side * n + i * (M + 1) + j) * 3);
      }
    }
    g.attributes.position.needsUpdate = true; g.computeVertexNormals(); g.attributes.normal.needsUpdate = true; g.computeBoundingSphere();
  };
  return m;
};

export const makeShip = (scene) => {
  const root = group(scene), body = group(root), hullG = group(body, {p: [0, -WL, 0]});
  const bottom = strip(NAVY, 0, WL - 0.14), top = strip(RED, WL - 0.14, H), belt = strip(YEL, WL - 0.36, WL + 0.34, {line: 4});
  hullG.add(bottom, top, belt);
  // deck + transom follow the hull shape
  const dg = new THREE.BufferGeometry(), dpos = new Float32Array((NS + 1) * 2 * 3 + 3 * (M * 2 + 3)), didx = [];
  for (let i = 0; i < NS; i++) { const a = i * 2; didx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
  dg.setAttribute('position', new THREE.BufferAttribute(dpos, 3)); dg.setIndex(didx);
  const deck = mesh(dg, DECK, {parent: hullG, line: 0}); deck.frustumCulled = false;
  const tg = new THREE.BufferGeometry(), tn = 2 * M + 2, tpos = new Float32Array((tn + 1) * 3), tidx = []; for (let i = 0; i < tn - 1; i++) tidx.push(tn, i + 1, i);
  tg.setAttribute('position', new THREE.BufferAttribute(tpos, 3)); tg.setIndex(tidx); const transom = mesh(tg, RED, {parent: hullG, line: 0}); transom.frustumCulled = false;
  // bubbler nozzles (2): a row of little ports under the waterline
  const bub = group(hullG), NOZ = 9, noz = [...Array(NOZ * 2)].map((_, i) => { const g = group(bub); mesh(cyl(0.085, 0.085, 0.07, 16), DARK, {parent: g, r: [Math.PI / 2, 0, 0], line: 3}); mesh(cyl(0.05, 0.05, 0.08, 12), 0x8fe3ff, {parent: g, r: [Math.PI / 2, 0, 0], line: 0, glow: 0.6}); return g; });
  const nozX = (i) => lerp(-2.3, 2.0, (i % NOZ) / (NOZ - 1)), NOZY = WL - 0.52;
  let cur = [-1, -1];
  const shape = (spoon, egg) => {
    if (cur[0] === spoon && cur[1] === egg) return; cur = [spoon, egg];
    bottom.userData.fill(spoon, egg); top.userData.fill(spoon, egg); belt.userData.fill(spoon, egg, 0.035);
    for (let i = 0; i <= NS; i++) { const x = lerp(X0, X1, i / NS), s = station(x, spoon, egg), z = zAt(s, H); dpos.set([x, H, -z, x, H, z], i * 6); }
    dg.attributes.position.needsUpdate = true; dg.computeVertexNormals(); dg.computeBoundingSphere();
    const s = station(X0, spoon, egg); for (let k = 0; k < tn; k++) { const side = k <= M ? 1 : -1, j = k <= M ? k : tn - 1 - k, y = lerp(s.yk, H, j / M); tpos.set([X0, y, side * zAt(s, y)], k * 3); } tpos.set([X0, (s.yk + H) / 2, 0], tn * 3);
    tg.attributes.position.needsUpdate = true; tg.computeVertexNormals(); tg.computeBoundingSphere();
    noz.forEach((g, i) => { const side = i < NOZ ? 1 : -1, x = nozX(i), st = station(x, spoon, egg), z = zAt(st, NOZY); g.position.set(x, NOZY, side * (z + 0.01)); });
  };

  /* ---- deck (y = H - WL above the water) ---- */
  const D = H - WL, dk = group(body, {p: [0, D, 0]});
  // bridge house at the stern
  const house = group(dk, {p: [-2.35, 0, 0]});
  mesh(box(1.5, 0.95, 1.5, 0.08), CREAM, {parent: house, p: [0, 0.475, 0]});
  mesh(box(1.1, 0.6, 1.66, 0.08), CREAM, {parent: house, p: [0.12, 1.22, 0]});
  mesh(box(0.08, 0.3, 1.5, 0.02), 0x2c3e6b, {parent: house, p: [0.66, 1.27, 0], line: 0, glow: 0.2});
  for (const z of [-0.84, 0.84]) mesh(box(0.8, 0.26, 0.04, 0.02), 0x2c3e6b, {parent: house, p: [0.12, 1.27, z], line: 0, glow: 0.2});
  for (const z of [-0.76, 0.76]) for (const x of [-0.4, 0.05, 0.5]) mesh(cyl(0.11, 0.11, 0.04, 16), 0x2c3e6b, {parent: house, p: [x, 0.55, z], r: [Math.PI / 2, 0, 0], line: 3});
  mesh(box(1.3, 0.08, 1.8, 0.03), RED, {parent: house, p: [0.12, 1.56, 0], line: 4});
  mesh(cyl(0.035, 0.035, 0.9, 8), DARK, {parent: house, p: [0.3, 2.05, 0], line: 3}); mesh(ball(0.09, 12, 8), 0xff4b4b, {parent: house, p: [0.3, 2.52, 0], line: 3, glow: 0.8}); mesh(box(0.05, 0.05, 0.7, 0.01), DARK, {parent: house, p: [0.3, 2.2, 0], line: 3});
  const funnel = group(house, {p: [-0.42, 0.95, 0]}); mesh(cyl(0.26, 0.32, 1.25, 24), YEL, {parent: funnel, p: [0, 0.62, 0]}); mesh(cyl(0.275, 0.285, 0.26, 24), DARK, {parent: funnel, p: [0, 1.14, 0], line: 4});
  // hold with the giant engine sticking out of it
  const hold = group(dk, {p: [-0.55, 0, 0]}); mesh(box(1.7, 0.16, 1.5, 0.04), 0x8b93a7, {parent: hold, p: [0, 0.06, 0], line: 4}); mesh(box(1.5, 0.05, 1.3, 0.02), 0x23213a, {parent: hold, p: [0, 0.15, 0], line: 0});
  const engine = group(dk, {p: [-0.55, 0.12, 0]});
  mesh(box(1.4, 0.62, 0.95, 0.08), 0xff8a3d, {parent: engine, p: [0, 0.31, 0]});
  const pistons = [-0.48, -0.16, 0.16, 0.48].map((x) => { const p = group(engine, {p: [x, 0.62, 0]}); mesh(cyl(0.13, 0.13, 0.34, 16), STEEL, {parent: p, p: [0, 0.17, 0], line: 4}); mesh(cyl(0.16, 0.16, 0.08, 16), DARK, {parent: p, p: [0, 0.36, 0], line: 3}); return p; });
  mesh(tube([[-0.6, 0.5, 0.5], [-0.75, 0.55, 0.62], [-0.9, 0.9, 0.62], [-0.9, 1.25, 0.62]], 0.07, 24), DARK, {parent: engine, line: 3});
  const fly = mesh(cyl(0.34, 0.34, 0.1, 24), DARK, {parent: engine, p: [0.76, 0.33, 0], r: [0, 0, Math.PI / 2], line: 4}); mesh(box(0.12, 0.5, 0.08, 0.02), YEL, {parent: fly, line: 0});
  // fuel tanks (until the reactor arrives)
  const fuel = group(dk, {p: [0.55, 0, 0]}); for (const z of [-0.42, 0.42]) { mesh(cyl(0.3, 0.3, 0.8, 22), 0x8b93a7, {parent: fuel, p: [0, 0.32, z], r: [0, 0, Math.PI / 2]}); mesh(cyl(0.305, 0.305, 0.12, 22), 0xff4b4b, {parent: fuel, p: [0, 0.32, z], r: [0, 0, Math.PI / 2], line: 0}); }
  // reactor (5): a dome with a glowing window
  const reactor = group(dk, {p: [0.55, 0, 0]});
  mesh(cyl(0.6, 0.64, 0.5, 32), STEEL, {parent: reactor, p: [0, 0.25, 0]}); mesh(lathe([[0.58, 0], [0.5, 0.22], [0.3, 0.38], [0, 0.42]], 32), 0x7ee0c4, {parent: reactor, p: [0, 0.5, 0]});
  const sign = paint(256, 256, (c) => { c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(128, 128, 124, 0, 7); c.fill(); c.fillStyle = '#1b1830'; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(128, 128); c.arc(128, 128, 100, i * 2.094 - 0.52 - Math.PI / 2, i * 2.094 + 0.52 - Math.PI / 2); c.fill(); } c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(128, 128, 34, 0, 7); c.fill(); c.fillStyle = '#1b1830'; c.beginPath(); c.arc(128, 128, 20, 0, 7); c.fill(); });
  for (const z of [-1, 1]) mesh(new THREE.CircleGeometry(0.22, 24), 0xffffff, {parent: reactor, p: [0, 0.26, z * 0.635], r: [0, z > 0 ? 0 : Math.PI, 0], mat: new THREE.MeshBasicMaterial({map: sign}), line: 0});
  const glow = mesh(ball(0.2, 16, 12), 0x7dffd9, {parent: reactor, p: [0, 0.95, 0], line: 0, glow: 1, shadow: false, s: [1, 0.5, 1]});
  // containers on the foredeck
  const cargo = group(dk, {p: [1.95, 0, 0]}); [[0, 0, -0.34, 0x4f8fe0], [0, 0, 0.34, 0x5fc25a], [0.0, 0.5, -0.34, 0xf5c33b], [0, 0.5, 0.34, 0xe86fa8]].forEach(([x, y, z, c]) => { const m = mesh(box(1.1, 0.46, 0.6, 0.03), c, {parent: cargo, p: [x, y + 0.24, z], line: 4}); for (let i = -2; i <= 2; i++) mesh(box(0.03, 0.36, 0.02, 0.005), 0x1b1830, {parent: m, p: [i * 0.2, 0, 0.3], line: 0, mat: toon(0x000000, {opacity: 0.18})}); });
  // heeling tank hatches (4)
  const hatches = group(dk); for (const z of [-0.78, 0.78]) { mesh(cyl(0.2, 0.22, 0.1, 20), 0x3f8fe0, {parent: hatches, p: [0.55, 0.05, z], line: 4}); mesh(cyl(0.07, 0.07, 0.14, 12), STEEL, {parent: hatches, p: [0.55, 0.1, z], line: 3}); }
  /* ---- under the stern ---- */
  const prop = group(hullG, {p: [-3.0, 0.3, 0]}), screw = group(prop);
  mesh(cyl(0.07, 0.07, 0.7, 12), STEEL, {parent: prop, p: [0.3, 0, 0], r: [0, 0, Math.PI / 2], line: 3}); mesh(ball(0.13, 14, 10), YEL, {parent: screw, s: [1.5, 1, 1]});
  const blade = () => new THREE.SphereGeometry(0.2, 14, 8).scale(0.16, 1.1, 0.62);
  for (let i = 0; i < 4; i++) mesh(blade(), YEL, {parent: group(screw, {r: [(i * Math.PI) / 2, 0, 0]}), p: [0, 0.26, 0], r: [0, 0.6, 0], line: 4});
  const rudder = mesh(box(0.42, 0.62, 0.07, 0.03), DARK, {parent: hullG, p: [-3.42, 0.52, 0], line: 4});
  // azimuth pods (6)
  const pods = [-0.42, 0.42].map((z) => {
    const g = group(hullG, {p: [-2.85, 0.47, z]}), turn = group(g); mesh(cyl(0.09, 0.12, 0.32, 14), STEEL, {parent: turn, p: [0, -0.12, 0], line: 4});
    mesh(ball(0.17, 18, 12), CREAM, {parent: turn, p: [0, -0.36, 0], s: [2.3, 1, 1]}); const sc = group(turn, {p: [-0.42, -0.36, 0]}); mesh(ball(0.08, 10, 8), YEL, {parent: sc});
    for (let i = 0; i < 4; i++) mesh(blade().scale(0.8, 0.8, 0.8), YEL, {parent: group(sc, {r: [(i * Math.PI) / 2, 0, 0]}), p: [0, 0.2, 0], r: [0, 0.6, 0], line: 4});
    return {g, turn, sc};
  });
  const api = {
    root, body, hullG, bottom, top, belt, deck, bub, noz, house, funnel, engine, pistons, fly, fuel, reactor, glow, cargo, hatches, prop, screw, rudder, pods, hold, shape,
    /** Reset. n = parts fitted: 0 cargo ship, 1 spoon bow, 2 bubbler, 3 egg hull + ice belt, 4 heeling tanks, 5 reactor, 6 pods. */
    parts(n) {
      shape(n >= 1 ? 1 : 0, n >= 3 ? 1 : 0);
      for (const g of [root, body]) { g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); g.scale.setScalar(1); g.visible = true; }
      hullG.visible = true; [bottom, top, deck, transom, house, engine, hold, cargo].forEach((m) => (m.visible = true)); engine.position.set(-0.55, 0.12, 0); engine.scale.setScalar(1);
      bub.visible = n >= 2; belt.visible = n >= 3; hatches.visible = n >= 4; reactor.visible = n >= 5; fuel.visible = n < 5; reactor.position.set(0.55, 0, 0); reactor.scale.setScalar(1); fuel.position.set(0.55, 0, 0);
      prop.visible = rudder.visible = n < 6; pods.forEach((p) => { p.g.visible = n >= 6; p.turn.rotation.y = 0; }); belt.material.clippingPlanes = null;
    },
    spin(a) { screw.rotation.x = a; pods.forEach((p) => (p.sc.rotation.x = a)); fly.rotation.x = a * 0.5; pistons.forEach((p, i) => (p.position.y = 0.62 + 0.07 * Math.sin(a * 0.9 + i * 1.6))); },
    /** world position of a nozzle (i 0..17) */
    nozzle(i) { return noz[i].getWorldPosition(new THREE.Vector3()); },
  };
  api.parts(0); return api;
};
