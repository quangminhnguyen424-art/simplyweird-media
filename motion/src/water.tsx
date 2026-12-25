/** Water pieces for Shorts: a drinking glass, H2O characters, waves. Use inside <svg>. */
import React from 'react';
import {random} from 'remotion';
import {INK} from './kit';

const o = {stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/** One water molecule with a face; h1/h2 = 0 hides a hydrogen (for atom swaps). About 170 wide at s = 1. */
export const Mol: React.FC<{x: number; y: number; s?: number; rot?: number; c?: string; h?: string; h1?: number; h2?: number; mood?: 'smile' | 'wow' | 'flat'; w?: number}> = ({x, y, s = 1, rot = 0, c = '#3FA9E8', h = '#F4FBFF', h1 = 1, h2 = 1, mood = 'smile', w = 9}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
    {h1 > 0 && <circle cx={-56} cy={44} r={32 * h1} fill={h} stroke={INK} strokeWidth={w} />}{h2 > 0 && <circle cx={56} cy={44} r={32 * h2} fill={h} stroke={INK} strokeWidth={w} />}
    <circle r={58} fill={c} stroke={INK} strokeWidth={w} /><circle cx={-20} cy={-24} r={13} fill="#fff" opacity={0.4} />
    <circle cx={-19} cy={-4} r={7.5} fill={INK} /><circle cx={19} cy={-4} r={7.5} fill={INK} />
    {mood === 'smile' ? <path d="M -14 15 Q 0 30 14 15" fill="none" stroke={INK} strokeWidth={6} /> : mood === 'wow' ? <ellipse cy={22} rx={9} ry={12} fill={INK} /> : <path d="M -12 20 H 12" stroke={INK} strokeWidth={6} />}
  </g>
);

const at = (t: number) => ({l: -150 + t * 24, r: 150 - t * 24}); // inner wall x at depth t (0 rim .. 1 base) of a 300 x 400 glass
/** Drinking glass, base centre at (x, y), 300 x 400 at s = 1. level 0..1. Children are drawn inside the water (glass units, base at 0). */
export const Glass: React.FC<{x: number; y: number; s?: number; level?: number; water?: string; rot?: number; f?: number; id: string; w?: number; children?: React.ReactNode}> = ({x, y, s = 1, level = 0.8, water = '#6CC8F5', rot = 0, f = 0, id, w = 12, children}) => {
  const top = 1 - level * 0.93, a = at(top), y0 = -400 * (1 - top), wob = Math.sin(f / 6) * 6;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M -150 -400 L -126 0 H 126 L 150 -400 Z" fill="#ffffff2e" />
      {level > 0.01 && <><clipPath id={'gl' + id}><path d={`M ${a.l} ${y0 + wob} Q 0 ${y0 - wob * 2} ${a.r} ${y0 - wob} L 128 -14 H -128 Z`} /></clipPath><path d={`M ${a.l} ${y0 + wob} Q 0 ${y0 - wob * 2} ${a.r} ${y0 - wob} L 128 -14 H -128 Z`} fill={water} /><g clipPath={`url(#gl${id})`}>{children}</g><path d={`M ${a.l} ${y0 + wob} Q 0 ${y0 - wob * 2} ${a.r} ${y0 - wob}`} fill="none" stroke="#fff" strokeWidth={8} opacity={0.8} /></>}
      <path d="M -112 -350 L -98 -60" stroke="#fff" strokeWidth={14} opacity={0.6} /><path d="M -150 -400 L -126 0 H 126 L 150 -400" fill="none" stroke={INK} strokeWidth={w} /><path d="M -126 -12 H 126" stroke={INK} strokeWidth={w} />
    </g>
  );
};

/** Molecules jiggling inside a Glass (as its child). red(i) says which are tagged. */
export const MolFill: React.FC<{n?: number; f: number; s?: number; red?: (i: number) => boolean; seed?: string}> = ({n = 5, f, s = 0.36, red, seed = 'm'}) => (
  <g>{Array.from({length: n * (n + 2)}, (_, i) => { const c = i % n, r = Math.floor(i / n); const step = 262 / n; const x = -131 + (c + 0.5 + (r % 2 ? 0.22 : -0.22)) * step + Math.sin(f / 7 + i * 2.1) * 5, y = -24 - r * step * 0.98 + Math.cos(f / 8 + i * 1.3) * 5; const k = red?.(i); return <Mol key={i} x={x} y={y} s={s * (5 / n)} rot={random(seed + i) * 360 * 0 + Math.sin(f / 11 + i) * 22} c={k ? '#FF4B4B' : '#2F8FD8'} w={11} />; })}</g>
);

export const wavePath = (y: number, a: number, k: number, ph: number, bottom = 1960) => 'M -20 ' + y + ' ' + Array.from({length: 29}, (_, i) => `L ${i * 40 - 20} ${(y + Math.sin(i * k + ph) * a).toFixed(1)}`).join(' ') + ` V ${bottom} H -20 Z`;
export const Waves: React.FC<{y: number; f: number; tint?: number; children?: React.ReactNode}> = ({y, f, children}) => <g><path d={wavePath(y, 16, 0.5, f / 8)} fill="#3FA9E8" {...o} />{children}<path d={wavePath(y + 110, 20, 0.42, -f / 7)} fill="#1F7FD0" {...o} /><path d={wavePath(y + 260, 22, 0.36, f / 6)} fill="#1560AE" {...o} /></g>;
