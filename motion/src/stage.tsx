/** Richer stage pieces for classic Shorts (Dec 22, 2026): soft backdrops, a small 3D box projector, layered shading. No SVG blur filters (slow). */
import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring, random} from 'remotion';
import {FPS, INK, YEL, clamp, ease, OUTLINE} from './kit';

export const sp = (f: number, at: number, damping = 12, stiffness = 140) => spring({frame: f - at, fps: FPS, config: {damping, stiffness}});
export const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, Math.max(a + 1, b)], [v0, v1], {...clamp, easing: ease});
export const lin = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, Math.max(a + 1, b)], [v0, v1], clamp);

/** Full backdrop: vertical gradient, spotlight, slow light rays, floor glow. */
export const Stage: React.FC<{top: string; bottom: string; light?: string; floor?: number; rays?: boolean; children?: React.ReactNode}> = ({top, bottom, light = '#ffffff', floor, rays, children}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${top} 0%, ${bottom} 100%)`, overflow: 'hidden'}}>
      {rays && <AbsoluteFill style={{background: `repeating-conic-gradient(from ${f * 0.12}deg at 50% 42%, ${light}14 0deg 9deg, transparent 9deg 18deg)`}} />}
      <AbsoluteFill style={{background: `radial-gradient(ellipse 720px 760px at 50% 42%, ${light}3d 0%, transparent 100%)`}} />
      {floor !== undefined && <div style={{position: 'absolute', left: -100, right: -100, top: floor, height: 1920 - floor + 100, background: `linear-gradient(180deg, #00000030 0%, #00000070 100%)`, borderTop: '5px solid #ffffff22'}} />}
      {children}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, transparent 70%, #00000088 100%)'}} />
    </AbsoluteFill>
  );
};

export const Stars: React.FC<{n?: number; drift?: number}> = ({n = 90, drift = 0.15}) => {
  const f = useCurrentFrame();
  return (
    <>
      {Array.from({length: n}).map((_, i) => {
        const s = 2 + random('ss' + i) * 4;
        const y = (random('sy' + i) * 1920 + f * drift * s) % 1920;
        return <div key={i} style={{position: 'absolute', left: random('sx' + i) * 1080, top: y, width: s, height: s, borderRadius: s, background: '#fff', opacity: 0.35 + 0.55 * Math.abs(Math.sin(f / 22 + i))}} />;
      })}
    </>
  );
};

/** Big headline line, plain or coloured, pops in. */
export const Head: React.FC<{children: React.ReactNode; y: number; at?: number; size?: number; color?: string; rot?: number}> = ({children, y, at = 0, size = 110, color = '#fff', rot = 0}) => {
  const f = useCurrentFrame();
  const s = sp(f, at, 11, 170);
  return <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, lineHeight: 1, color, whiteSpace: 'nowrap', textShadow: OUTLINE(4), opacity: s > 0.03 ? 1 : 0, transform: `scale(${s}) rotate(${rot}deg)`}}>{children}</div>;
};

/** Rubber stamp that slams down. */
export const Stamp: React.FC<{text: string; x: number; y: number; at: number; color?: string; size?: number; rot?: number}> = ({text, x, y, at, color = '#FF4040', size = 90, rot = -9}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = lin(f, at, at + 6, 2.6, 1);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${k})`, border: `12px solid ${color}`, borderRadius: 26, padding: '4px 36px', background: '#fffdf4', color, fontFamily: 'B8', fontSize: size, lineHeight: 1.15, whiteSpace: 'nowrap', boxShadow: `0 12px 0 ${INK}88`}}>{text}</div>;
};

/* ---- tiny 3D: boxes in world mm, camera orbit, painter order ---- */
export type V3 = [number, number, number];
export type Cam = {yaw: number; pitch: number; zoom: number; cx: number; cy: number; look?: V3};
export const project = ([x, y, z]: V3, c: Cam): [number, number, number] => {
  const l = c.look ?? [0, 0, 0]; x -= l[0]; y -= l[1]; z -= l[2];
  const X = x * Math.cos(c.yaw) - y * Math.sin(c.yaw), Y = x * Math.sin(c.yaw) + y * Math.cos(c.yaw);
  const sy = Y * Math.sin(c.pitch) + z * Math.cos(c.pitch), depth = Y * Math.cos(c.pitch) - z * Math.sin(c.pitch);
  return [c.cx + X * c.zoom, c.cy - sy * c.zoom, depth];
};
const mix = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16); const ch = (s: number) => Math.max(0, Math.min(255, Math.round(((n >> s) & 255) * k)));
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
};
/** Box with an optional point transform (used for the folding half). layers = paper edges drawn on the side faces. */
export const Box3: React.FC<{a: V3; b: V3; cam: Cam; color?: string; layers?: number; xf?: (p: V3) => V3; stroke?: number}> = ({a, b, cam, color = '#FFF6DE', layers = 1, xf = (p) => p, stroke = 5}) => {
  const P = (i: number, j: number, k: number): V3 => xf([i ? b[0] : a[0], j ? b[1] : a[1], k ? b[2] : a[2]]);
  const faces: {q: V3[]; side: boolean}[] = [
    {q: [P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)], side: false},
    {q: [P(0, 1, 0), P(1, 1, 0), P(1, 0, 0), P(0, 0, 0)], side: false},
    {q: [P(0, 0, 0), P(1, 0, 0), P(1, 0, 1), P(0, 0, 1)], side: true},
    {q: [P(1, 0, 0), P(1, 1, 0), P(1, 1, 1), P(1, 0, 1)], side: true},
    {q: [P(1, 1, 0), P(0, 1, 0), P(0, 1, 1), P(1, 1, 1)], side: true},
    {q: [P(0, 1, 0), P(0, 0, 0), P(0, 0, 1), P(0, 1, 1)], side: true},
  ];
  const drawn = faces.map((F) => {
    const s = F.q.map((p) => project(p, cam));
    const area = s.reduce((acc, p, i) => { const n = s[(i + 1) % 4]; return acc + p[0] * n[1] - n[0] * p[1]; }, 0);
    const u = F.q[1].map((v, i) => v - F.q[0][i]), w = F.q[3].map((v, i) => v - F.q[0][i]);
    const N = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    const len = Math.hypot(N[0], N[1], N[2]) || 1;
    const light = 0.62 + 0.38 * Math.max(0, (N[0] * -0.35 + N[1] * -0.3 + N[2] * 0.88) / len);
    return {s, area, light, side: F.side, z: s.reduce((acc, p) => acc + p[2], 0) / 4};
  }).filter((d) => d.area < 0).sort((p, q) => q.z - p.z);
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {drawn.map((d, i) => {
        const L = d.side ? Math.min(layers, 22) : 1;
        const edge = Math.hypot(d.s[3][0] - d.s[0][0], d.s[3][1] - d.s[0][1]);
        const n = Math.max(1, Math.min(L, Math.floor(edge / 7)));
        return (
          <g key={i}>
            <polygon points={d.s.map((p) => p[0] + ',' + p[1]).join(' ')} fill={mix(color, d.light)} stroke={INK} strokeWidth={stroke} />
            {Array.from({length: n - 1}, (_, k) => { const t = (k + 1) / n; const m = (p: number, q: number, j: number) => d.s[p][j] + (d.s[q][j] - d.s[p][j]) * t;
              return <line key={k} x1={m(0, 3, 0)} y1={m(0, 3, 1)} x2={m(1, 2, 0)} y2={m(1, 2, 1)} stroke={mix(color, d.light * 0.62)} strokeWidth={2} />; })}
          </g>
        );
      })}
    </g>
  );
};

/** A real sheet (297 x 210 mm, 0.1 mm thick, true proportions) folded `p` times; the fraction is the fold in progress (0..1 = 0..180 deg). */
export const footprint = (n: number): [number, number] => { let w = 297, d = 210; for (let i = 0; i < n; i++) { if (w >= d) w /= 2; else d /= 2; } return [w, d]; };
export const FoldSheet: React.FC<{p: number; cam: Cam; thick?: number; color?: string}> = ({p, cam, thick = 0.1, color}) => {
  const n = Math.floor(p), k = p - n; const [w, d] = footprint(n); const h = thick * 2 ** n; const L = 2 ** n;
  if (k < 0.001) return <Box3 a={[-w / 2, -d / 2, 0]} b={[w / 2, d / 2, h]} cam={cam} layers={L} color={color} />;
  const alongX = w >= d; const th = Math.PI * k; const s = (alongX ? w : d) / 4 * k; // recentre while folding
  const hinge = (q: V3): V3 => { const r = alongX ? q[0] : q[1], z = q[2] - h; const r2 = r * Math.cos(th) - z * Math.sin(th) + s, z2 = h + r * Math.sin(th) + z * Math.cos(th); return alongX ? [r2, q[1], z2] : [q[0], r2, z2]; };
  const still = (q: V3): V3 => (alongX ? [q[0] + s, q[1], q[2]] : [q[0], q[1] + s, q[2]]);
  return (
    <>
      <Box3 a={[-w / 2, -d / 2, 0]} b={alongX ? [0, d / 2, h] : [w / 2, 0, h]} cam={cam} layers={L} xf={still} color={color} />
      <Box3 a={alongX ? [0, -d / 2, 0] : [-w / 2, 0, 0]} b={[w / 2, d / 2, h]} cam={cam} layers={L} xf={hinge} color={color} />
    </>
  );
};

export const label = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: OUTLINE(3), whiteSpace: 'nowrap', lineHeight: 1});
export const Tag: React.FC<{x: number; y: number; at?: number; size?: number; color?: string; children: React.ReactNode}> = ({x, y, at = 0, size = 52, color = YEL, children}) => {
  const f = useCurrentFrame(); const s = sp(f, at);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`, ...label(size, color)}}>{children}</div>;
};
