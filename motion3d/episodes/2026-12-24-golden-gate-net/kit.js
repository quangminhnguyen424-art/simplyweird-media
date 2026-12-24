// Blueprint-documentary look: textured rock and concrete on a navy grid (not the toy cel look).
import {THREE, group, paint, rnd, clamp, lerp, smooth, tube, box, cyl, ball} from '/motion3d/lib/core.js';
export const AMB = '#FFB02E', BLUE = 0x3fa9f5;
const vn = (x, y, s = 0) => { const i = Math.floor(x), j = Math.floor(y), f = smooth(x - i), g = smooth(y - j), r = (a, b) => rnd(a * 13.7 + b * 71.3 + s * 5.1); return lerp(lerp(r(i, j), r(i + 1, j), f), lerp(r(i, j + 1), r(i + 1, j + 1), f), g); };
export const fbm = (x, y, s = 0) => (vn(x, y, s) * 0.5 + vn(x * 2.1, y * 2.1, s + 1) * 0.27 + vn(x * 4.3, y * 4.3, s + 2) * 0.15 + vn(x * 8.7, y * 8.7, s + 3) * 0.08) * 2 - 1;
/** Tileable grain texture. */
const grain = (kind) => {
  const n = 256, d = new Uint8Array(n * n * 4), per = (x, y, k, s) => { const i = Math.floor(x), j = Math.floor(y), f = smooth(x - i), g = smooth(y - j), r = (a, b) => rnd(((a % k) + k) % k * 13.7 + ((b % k) + k) % k * 71.3 + s); return lerp(lerp(r(i, j), r(i + 1, j), f), lerp(r(i, j + 1), r(i + 1, j + 1), f), g); };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let v = 0, a = 0.5; for (const k of [6, 13, 29, 61]) { const q = per(x / n * k, y / n * k, k, k); v += (kind === 'rock' ? 1 - Math.abs(q * 2 - 1) : q) * a; a *= 0.6; }
    const c = kind === 'rock' ? 95 + v * 135 : 190 + v * 50; d.set([c, c, c, 255], (y * n + x) * 4);
  }
  const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
};
let G; const grains = () => (G ||= {rock: grain('rock'), soft: grain('soft')});
/** Standard material with world-space grain (no UVs needed). o: {k: grain scale, g: 'rock'|'soft', strata, rough, metal, glow, side, opacity, top: colour of flat tops} */
export const std = (color, o = {}) => {
  const m = new THREE.MeshStandardMaterial({color, roughness: o.rough ?? 0.92, metalness: o.metal ?? 0, side: o.side ?? THREE.FrontSide, map: o.map || null, vertexColors: !!o.vc});
  if (o.glow) { m.emissive = new THREE.Color(color); m.emissiveIntensity = o.glow; }
  if (o.opacity !== undefined) { m.transparent = true; m.opacity = o.opacity; m.depthWrite = !!o.dw; }
  if (o.g) {
    const u = {gt: {value: grains()[o.g]}, gk: {value: o.k ?? 0.4}, st: {value: o.strata ?? 0}, tc: {value: new THREE.Color(o.top ?? color)}, tk: {value: o.top ? 1 : 0}};
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 gP; varying vec3 gN;').replace('#include <begin_vertex>', `#include <begin_vertex>
        #ifdef USE_INSTANCING
        gP=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz; gN=mat3(modelMatrix)*mat3(instanceMatrix)*normal;
        #else
        gP=(modelMatrix*vec4(position,1.)).xyz; gN=mat3(modelMatrix)*normal;
        #endif`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 gP; varying vec3 gN; uniform sampler2D gt; uniform float gk,st,tk; uniform vec3 tc;')
        .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 b=pow(abs(normalize(gN)),vec3(4.)); b/=b.x+b.y+b.z; vec3 q=gP*gk;
        float gv=texture2D(gt,q.zy).r*b.x+texture2D(gt,q.xz).r*b.y+texture2D(gt,q.xy).r*b.z;
        float big=texture2D(gt,q.xz*.23+q.y*.11).r;
        float ly=texture2D(gt,vec2(gP.y*.16*(1.+gk),.37+(q.x+q.z)*.02)).r;
        diffuseColor.rgb=mix(diffuseColor.rgb,tc,tk*smoothstep(.72,.92,normalize(gN).y));
        diffuseColor.rgb*=mix(1.,gv*1.45,.95)*(.62+.6*big); diffuseColor.rgb*=mix(1.,.45+ly*.95,st*(1.-b.y));`);
    };
    m.customProgramCacheKey = () => 'grain';
  }
  return m;
};
export const M = (geo, mat, parent, p, r) => { const m = new THREE.Mesh(geo, mat); m.castShadow = !mat.transparent; m.receiveShadow = true; if (p) m.position.set(...p); if (r) m.rotation.set(...r); parent && parent.add(m); return m; };
export const inst = (geo, mat, n, parent) => { const m = new THREE.InstancedMesh(geo, mat, n); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; parent && parent.add(m); return m; };
const D = new THREE.Object3D();
export const put = (m, i, x, y, z, s = 1, rx = 0, ry = 0, rz = 0) => { D.position.set(x, y, z); D.rotation.set(rx, ry, rz); Array.isArray(s) ? D.scale.set(...s) : D.scale.setScalar(s); D.updateMatrix(); m.setMatrixAt(i, D.matrix); m.instanceMatrix.needsUpdate = true; };
export const rockGeo = (seed = 1) => { const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 0.72 + 0.5 * rnd(Math.round(p.getX(i) * 50) + Math.round(p.getY(i) * 50) * 3 + Math.round(p.getZ(i) * 50) * 7 + seed); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); } g.computeVertexNormals(); return g; };
/** 1930s worker, 1 unit tall, feet at y=0. Returns group with .arm(l,r) swing. */
const wm = {}; const wmat = (c) => (wm[c] ||= std(c, {rough: 0.85}));
export const worker = (parent, p, o = {}) => {
  const g = group(parent, {p, s: o.s ?? 0.58, r: [0, o.ry || 0, 0]}), skin = wmat(0xc58f6a), shirt = wmat(o.shirt ?? [0x9fb0bd, 0xcdbd98, 0x8d9a78][Math.floor(rnd(p[0] * 9 + p[2]) * 3)]), ov = wmat(0x3d5573), hat = wmat(o.hat ?? 0x6b5238);
  const cap = (r, h) => new THREE.CapsuleGeometry(r, h, 4, 12);
  const legs = [-1, 1].map((s) => { const l = group(g, {p: [s * 0.075, 0.44, 0]}); M(cap(0.062, 0.3), ov, l, [0, -0.2, 0]); M(box(0.1, 0.07, 0.2, 0.02), wmat(0x2c211a), l, [0, -0.41, 0.03]); return l; });
  M(cap(0.13, 0.2), shirt, g, [0, 0.62, 0]).scale.z = 0.75; M(box(0.2, 0.2, 0.03, 0.01), ov, g, [0, 0.56, 0.095]);
  const arms = [-1, 1].map((s) => { const a = group(g, {p: [s * 0.17, 0.74, 0], r: [0, 0, s * 0.12]}); M(cap(0.043, 0.2), shirt, a, [0, -0.13, 0]); M(ball(0.05, 10, 8), skin, a, [0, -0.3, 0]); return a; });
  M(ball(0.085, 16, 12), skin, g, [0, 0.9, 0]);
  const hg = group(g); M(new THREE.SphereGeometry(0.097, 16, 8, 0, 7, 0, Math.PI / 2), hat, hg, [0, 0.92, 0]); M(cyl(0.15, 0.15, 0.014, 18), hat, hg, [0, 0.925, 0]); g.hat = hg; const hair = M(new THREE.SphereGeometry(0.09, 16, 8, 0, 7, 0, Math.PI / 2), wmat(0x33231a), g, [0, 0.915, -0.005]); hair.visible = false; g.bare = (q) => { hg.visible = !q; hair.visible = q; };
  g.pose = (a, b, w = 0) => { arms[0].rotation.x = -a; arms[1].rotation.x = -b; legs[0].rotation.x = w; legs[1].rotation.x = -w; }; return g;
};
