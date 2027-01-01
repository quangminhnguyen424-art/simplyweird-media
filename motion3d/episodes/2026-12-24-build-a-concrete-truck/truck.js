// The ONE truck of the video. Cab points to +x, drum mouth to -x. Gains parts and keeps them.
import {THREE, mesh, group, box, cyl, ball, ringGeo, lathe, extrude, poly, tube, paint, flat, toon, clamp, lerp, rnd} from '../../lib/core.js';

/* drum shape: radius along its axis, x from the front head (+2) to the mouth (-2.7) */
const PROF = [[2.0, 0.55], [1.85, 0.8], [0.95, 1.22], [-0.25, 1.22], [-1.6, 0.86], [-2.55, 0.62], [-2.7, 0.66]];
export const rad = (x) => { for (let i = 1; i < PROF.length; i++) if (x >= PROF[i][0]) { const [a, ra] = PROF[i - 1], [b, rb] = PROF[i]; return lerp(rb, ra, clamp((x - b) / (a - b))); } return 0.66; };
export const TILT = 0.29, FRONT = 2.0, MOUTH = -2.7;
const PITCH = 2.9, KAPPA = (-2 * Math.PI) / PITCH; // left-handed: turning clockwise seen from the back pushes the load to the front
export const RED = 0xe2574c, WHITE = 0xf7f3ea, STEEL = 0xb9c2d3, GREY = 0x9aa1b1, DARK = 0x343150, YELL = 0xffc53a;

const wheel = (parent, p, r = 0.52) => {
  const g = group(parent, {p}), rot = group(g);
  for (const s of [1, -1]) {
    mesh(cyl(r, r, 0.4, 36), 0x2b2940, {parent: rot, p: [0, 0, s * 0.92], r: [Math.PI / 2, 0, 0], line: 4});
    mesh(cyl(r * 0.56, r * 0.56, 0.44, 24), 0xe9edf5, {parent: rot, p: [0, 0, s * 0.92], r: [Math.PI / 2, 0, 0], line: 3});
    for (let i = 0; i < 5; i++) mesh(cyl(0.045, 0.045, 0.48, 8), 0x6b7288, {parent: rot, p: [Math.cos(i * 1.257) * r * 0.36, Math.sin(i * 1.257) * r * 0.36, s * 0.92], r: [Math.PI / 2, 0, 0], line: 0});
  }
  g.userData.rot = rot; return g;
};
const stripes = () => paint(512, 512, (c, w, h) => {
  c.fillStyle = '#f7f3ea'; c.fillRect(0, 0, w, h); c.fillStyle = '#e2574c';
  for (let k = -3; k < 4; k++) { c.beginPath(); const o = k * 256; c.moveTo(0, o); c.lineTo(w, o + 256); c.lineTo(w, o + 366); c.lineTo(0, o + 110); c.fill(); }
});

export const makeTruck = (scene) => {
  const T = group(scene), body = group(T);           // body can bounce on the wheels
  const wheels = [wheel(T, [2.75, 0.52, 0]), wheel(T, [-0.95, 0.52, 0]), wheel(T, [-2.05, 0.52, 0])];
  /* chassis + cab */
  for (const s of [1, -1]) mesh(box(6.6, 0.24, 0.16, 0.03), DARK, {parent: body, p: [0.1, 0.95, 0.45 * s]});
  for (const x of [-3, -1.5, 1]) mesh(box(0.16, 0.2, 0.9, 0.03), DARK, {parent: body, p: [x, 0.95, 0], line: 3});
  mesh(box(0.2, 0.34, 1.9, 0.05), 0xd9dfeb, {parent: body, p: [3.62, 0.72, 0]});
  mesh(box(0.18, 0.26, 1.9, 0.05), DARK, {parent: body, p: [-3.22, 0.86, 0]});  // rear bumper
  const cab = group(body, {p: [2.7, 0, 0]});
  mesh(box(1.55, 0.95, 1.95, 0.14), RED, {parent: cab, p: [0.05, 1.4, 0]}); mesh(box(1.25, 1.05, 1.85, 0.16), RED, {parent: cab, p: [-0.1, 2.2, 0]});
  mesh(box(0.1, 0.62, 1.5, 0.04), 0xbfe9ff, {parent: cab, p: [0.52, 2.25, 0], glow: 0.25, line: 4});
  for (const s of [1, -1]) {
    mesh(box(0.72, 0.58, 0.08, 0.04), 0xbfe9ff, {parent: cab, p: [-0.05, 2.28, 0.93 * s], glow: 0.25, line: 4}); mesh(box(0.2, 0.06, 0.07, 0.02), DARK, {parent: cab, p: [-0.4, 1.72, 0.98 * s], line: 0});
    mesh(box(0.1, 0.22, 0.34, 0.05), 0xfff1b0, {parent: cab, p: [0.84, 1.2, 0.62 * s], glow: 0.7, line: 3}); mesh(box(0.08, 0.5, 0.2, 0.04), DARK, {parent: cab, p: [0.62, 2.1, 1.14 * s], line: 3});
  }
  mesh(box(0.1, 0.4, 0.85, 0.03), DARK, {parent: cab, p: [0.84, 1.55, 0], line: 3}); for (const x of [-0.25, 0, 0.25]) mesh(ball(0.07, 10, 8), 0xffa52a, {parent: cab, p: [0.25, 2.78, x * 2], line: 3, glow: 0.6});
  mesh(cyl(0.08, 0.08, 1.9), STEEL, {parent: body, p: [1.86, 2.1, -0.82], line: 4});
  /* 0: dump bed */
  const bed = group(body, {p: [-0.65, 1.12, 0]});
  mesh(box(4.7, 0.14, 1.96, 0.04), YELL, {parent: bed, p: [0, 0.07, 0]}); mesh(box(4.7, 1.15, 0.12, 0.04), YELL, {parent: bed, p: [0, 0.64, -0.94]});
  const side = mesh(box(4.7, 1.15, 0.12, 0.04), YELL, {parent: bed, p: [0, 0.64, 0.94]}); for (const x of [-2.32, 2.32]) mesh(box(0.12, 1.15, 1.9, 0.04), YELL, {parent: bed, p: [x, 0.64, 0]});
  const ribs = group(bed); for (let i = 0; i < 5; i++) mesh(box(0.14, 1.1, 0.12, 0.03), 0xe5a51f, {parent: ribs, p: [-1.9 + i * 0.95, 0.64, 1.04], line: 4});
  const load = mesh(box(4.5, 0.95, 1.78, 0.12), GREY, {parent: bed, p: [0, 0.6, 0]});
  const lumps = [...Array(26)].map((_, i) => mesh(ball(0.1 + rnd(i) * 0.09, 10, 8), i % 3 ? 0x7f8698 : 0xb7bdc9, {parent: bed, p: [-2 + rnd(i + 3) * 4, 1.08, -0.7 + rnd(i + 60) * 1.4], line: 3}));
  /* drum */
  const drum = group(body, {p: [-0.45, 2.42, 0]}); drum.rotation.order = 'ZXY';
  const lp = PROF.map(([x, r]) => [r, x]).reverse(); lp.push([0, 2.02]);
  const full = group(drum), spinG = group(full); mesh(lathe(lp, 56), 0xffffff, {parent: spinG, r: [0, 0, -Math.PI / 2], mat: new THREE.MeshToonMaterial({map: stripes(), gradientMap: toon(1).gradientMap, side: THREE.DoubleSide})});
  mesh(ringGeo(0.65, 0.06, 40), STEEL, {parent: spinG, p: [MOUTH, 0, 0], r: [0, Math.PI / 2, 0], line: 4});
  const plug = mesh(cyl(0.6, 0.6, 0.02, 32), 0x3a3850, {parent: full, p: [MOUTH + 0.25, 0, 0], r: [0, 0, Math.PI / 2], line: 0});
  /* cut-open drum: back half of the shell, wall section, spiral, concrete */
  const cut = group(drum); const clip = [new THREE.Plane(new THREE.Vector3(0, 0, -1), 0.0)];
  const cm = (c, o = {}) => { const m = new THREE.MeshToonMaterial({color: c, gradientMap: toon(1).gradientMap, side: THREE.DoubleSide, clippingPlanes: clip}); if (o.glow) { m.emissive = new THREE.Color(c); m.emissiveIntensity = o.glow; } return m; };
  mesh(lathe(lp, 56), 0x5d5a80, {parent: cut, r: [0, 0, -Math.PI / 2], mat: cm(0x6f6c96), line: 0});
  const wall = (s) => { const a = PROF.map(([x, r]) => [x, s * r]), b = PROF.map(([x, r]) => [x, s * (r + 0.1)]).reverse(); return mesh(extrude(poly([...a, ...b]), 0.06, 0.01), RED, {parent: cut, p: [0, 0, -0.05]}); }; wall(1); wall(-1);
  mesh(box(0.1, 1.2, 0.08, 0.02), RED, {parent: cut, p: [2.05, 0, -0.02]});
  const fins = group(cut), finRot = group(fins);
  for (const ph of [0, Math.PI]) {
    const n = 170, pos = [], idx = [], edge = [];
    for (let i = 0; i <= n; i++) { const x = lerp(1.75, -2.5, i / n), a = KAPPA * x + ph, R = rad(x) - 0.005, h = 0.36 * Math.min(1, R / 1.0); for (const q of [R, R - h]) pos.push(x, Math.cos(a) * q, Math.sin(a) * q); edge.push([x, Math.cos(a) * (R - h), Math.sin(a) * (R - h)]); if (i < n) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    mesh(g, YELL, {parent: finRot, mat: cm(YELL, {glow: 0.25}), line: 0, shadow: false}); mesh(tube(edge, 0.03, 220), DARK, {parent: finRot, mat: cm(DARK), line: 0, shadow: false});
  }
  const nubs = [...Array(14)].map(() => mesh(box(0.1, 0.38, 0.1, 0.03), YELL, {parent: fins, line: 4, shadow: false, glow: 0.35}));
  // concrete seen in section: a strip rebuilt every frame
  const NS = 80, cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.BufferAttribute(new Float32Array((NS + 1) * 6), 3)); { const ix = []; for (let i = 0; i < NS; i++) { const k = i * 2; ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } cg.setIndex(ix); }
  const conc = new THREE.Mesh(cg, new THREE.MeshBasicMaterial({color: GREY, side: THREE.DoubleSide})); conc.frustumCulled = false; conc.position.z = 0.005; cut.add(conc);
  const topG = new THREE.BufferGeometry(); topG.setAttribute('position', new THREE.BufferAttribute(new Float32Array((NS + 1) * 6), 3)); topG.setIndex(cg.index); const topL = new THREE.Mesh(topG, flat(0xc6ccd8)); topL.frustumCulled = false; topL.position.z = 0.012; cut.add(topL);
  const rocks = [...Array(46)].map((_, i) => mesh(cyl(0.06 + rnd(i) * 0.05, 0.06 + rnd(i) * 0.05, 0.03, 7), [0x6f7689, 0xc9ced9, 0x868da0][i % 3], {parent: cut, r: [Math.PI / 2, i, 0], line: 3, shadow: false}));
  /* chute */
  const chute = group(body, {p: [-3.15, 2.25, 0]}); chute.rotation.order = 'YZX';
  const trough = (len, w = 0.42) => { const s = new THREE.Shape(); s.absarc(0, 0, w, Math.PI, Math.PI * 2, false); s.absarc(0, 0, w - 0.06, Math.PI * 2, Math.PI, true); const g = extrude(s, len, 0.01); return g; };
  const chA = group(chute); mesh(trough(1.55), STEEL, {parent: chA, r: [0, -Math.PI / 2, 0], mat: toon(STEEL, {side: 2})}); const chB = group(chA, {p: [-1.5, 0, 0]}); mesh(trough(1.5, 0.38), 0xd5dbe7, {parent: chB, r: [0, -Math.PI / 2, 0], mat: toon(0xd5dbe7, {side: 2})});
  const chArm = mesh(cyl(0.07, 0.07, 1.0), DARK, {parent: body, p: [-3.05, 1.45, 0], line: 4});
  const hop = mesh(lathe([[0.3, -0.35], [0.5, 0.1], [0.55, 0.1], [0.35, -0.38]], 32), STEEL, {parent: chute, p: [-0.02, 0.28, 0], mat: toon(STEEL, {side: 2})});
  /* booster axle */
  const boost = group(body, {p: [-3.1, 1.15, 0]}); for (const s of [1, -1]) mesh(box(1.9, 0.15, 0.13, 0.04), YELL, {parent: boost, p: [-0.95, 0, 0.62 * s]}); mesh(box(0.14, 0.14, 1.4, 0.04), YELL, {parent: boost, p: [-1.0, 0, 0], line: 4});
  const bw = wheel(boost, [-1.85, 0, 0], 0.42);
  /* wash tank + hose */
  const tank = group(body, {p: [0.75, 1.32, 1.0]}); mesh(cyl(0.3, 0.3, 1.45, 28), 0x46a9ee, {parent: tank, r: [0, 0, Math.PI / 2]}); for (const x of [-0.45, 0.45]) mesh(ringGeo(0.31, 0.035, 28), STEEL, {parent: tank, p: [x, 0, 0], r: [0, Math.PI / 2, 0], line: 3}); mesh(cyl(0.09, 0.09, 0.14), DARK, {parent: tank, p: [0.2, 0.34, 0], line: 3});
  /* drum supports */
  const legs = group(body); mesh(box(0.4, 1.2, 1.1, 0.06), DARK, {parent: legs, p: [1.62, 1.6, 0]}); const legB = mesh(box(0.3, 1.15, 1.5, 0.06), DARK, {parent: legs, p: [-2.15, 1.6, 0]});

  const V = new THREE.Vector3();
  const api = {
    root: T, body, cab, bed, side, ribs, load, lumps, drum, full, spinG, cut, fins, conc, rocks, chute, chA, chB, chArm, boost, bw, tank, wheels, legs, plug, hop,
    /** n: 0 dump bed, 1 level drum, 2 + spiral, 3 tilted, 4 chute, 5 booster, 6 wash tank. open = cut the drum open */
    parts(n, open = false) {
      bed.visible = n === 0; drum.visible = legs.visible = n >= 1; full.visible = !open; cut.visible = open; fins.visible = n >= 2; drum.rotation.set(0, 0, n >= 3 ? -TILT : 0); drum.position.set(-0.45, 2.42, 0); drum.scale.setScalar(1);
      legB.scale.y = n >= 3 ? 1.25 : 1; legB.position.y = n >= 3 ? 1.74 : 1.6; chute.visible = chArm.visible = n >= 4; boost.visible = n >= 5; tank.visible = n >= 6;
      chute.position.set(-3.15, 2.25, 0); chute.rotation.set(0, 0, 0.5); chB.rotation.set(0, 0, 0); chute.scale.setScalar(1); boost.rotation.set(0, 0, n >= 5 ? -1.35 : 0); boost.scale.setScalar(1); tank.scale.setScalar(1); tank.position.set(0.75, 1.32, 1.0);
      side.visible = ribs.visible = true; load.scale.set(1, 1, 1); load.position.y = 0.6; plug.visible = true; topL.visible = conc.visible = true;
      for (const g of [T, body]) { g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); g.scale.setScalar(1); } T.visible = true; api.spin(0);
    },
    /** Drum angle in turns; + is clockwise seen from the back (mixing), - pours. */
    spin(turns) {
      const a = turns * 2 * Math.PI; spinG.rotation.x = a; finRot.rotation.x = a; let k = 0;
      for (const [s, base] of [[-1, Math.PI], [1, 0]]) for (const ph of [0, Math.PI]) for (let j = -3; j < 4; j++) { const x = (base - ph - a + (j + Math.round(a / (2 * Math.PI))) * 2 * Math.PI) / KAPPA; if (x > 1.72 || x < -2.45 || k >= nubs.length) continue; const m = nubs[k++], R = rad(x), h = 0.36 * Math.min(1, R); m.visible = true; m.position.set(x, s * (R - h / 2), 0.05); m.scale.set(1, h / 0.38, 1); }
      for (; k < nubs.length; k++) nubs[k].visible = false;
    },
    /** Concrete in the open drum. lvl = surface height at the drum centre, slope = extra tilt of the surface, t moves the rocks, dir 1 mix / -1 pour, x0 = where the load ends toward the mouth */
    fill(t, o = {}) {
      const {lvl = 0.1, hill = 0, dir = 1, flow = 0.35, x0 = MOUTH, wob = 0.03, amt = 1, col = GREY} = o, th = -drum.rotation.z - hill, p = cg.attributes.position, q = topG.attributes.position; conc.material.color.set(col);
      const surf = (x) => lvl + x * Math.tan(th) + wob * Math.sin(x * 4 + t * 5) + (o.push || 0) * Math.max(0, -x), lim = (x) => { const R = rad(x) - 0.01; return [-R, x < x0 ? -R : clamp(surf(x), -R, R) * amt - R * (1 - amt)]; };
      for (let i = 0; i <= NS; i++) { const x = lerp(1.97, MOUTH, i / NS), [b, e] = lim(x), w = Math.min(0.06, e - b); p.setXYZ(i * 2, x, b, 0); p.setXYZ(i * 2 + 1, x, e, 0); q.setXYZ(i * 2, x, e - w, 0); q.setXYZ(i * 2 + 1, x, e, 0); } p.needsUpdate = q.needsUpdate = true;
      rocks.forEach((m, i) => {
        const ro = Math.sqrt(rnd(i * 3 + 1)) * 0.92, an = rnd(i + 7) * 6.283 + (dir > 0 ? 1 : 0) * t * flow * 6.283 * (0.8 + rnd(i) * 0.4), xa = o.xa ?? 1.8, xb = o.xb ?? -1.6;
        let x, v; if (dir > 0) { x = lerp(xb, xa, 0.5 - 0.5 * Math.cos(an) * ro); v = 0.5 - 0.44 * ro * Math.sin(an); } else { const u = (rnd(i + 7) + t * flow * 0.5) % 1; x = lerp(xa, MOUTH, u); v = 0.15 + 0.7 * rnd(i * 5); }
        const [b, e] = lim(x); m.visible = e - b > 0.24 && conc.visible; m.position.set(x, lerp(b + 0.1, e - 0.1, v), 0.03); m.rotation.y = i + t * 2 * dir;
      });
    },
    roll(d) { wheels.forEach((w) => (w.userData.rot.rotation.z = -d / 0.52)); bw.userData.rot.rotation.z = -d / 0.42; },
    mouth() { return drum.localToWorld(V.set(MOUTH, 0, 0)).clone(); },
  };
  api.parts(0); return api;
};
