/** DNA and cell pieces for body-number Shorts (SVG, use inside <svg>): helix, cells, red blood cells, spools, coins, tennis ball. */
import React from 'react';
import {random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, SKY, RED} from './kit';

const o = {stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const BASE = [YEL, TEAL, ORG, SKY];

/** Double helix from (x1, y1) to (x2, y2). amp = half width, per = px per twist, ph = turn in radians, p = drawn share. */
export const Helix: React.FC<{x1: number; y1: number; x2: number; y2: number; amp?: number; per?: number; ph?: number; p?: number; w?: number; a?: string; b?: string; mark?: (i: number) => boolean}> = ({x1, y1, x2, y2, amp = 60, per = 260, ph = 0, p = 1, w = 18, a = PINK, b = '#8E6BD8', mark}) => {
  const full = Math.hypot(x2 - x1, y2 - y1), L = full * p; if (L < 4) return null;
  const ang = Math.atan2(y2 - y1, x2 - x1) * 57.2958, step = Math.max(6, per / 16), n = Math.max(1, Math.floor(L / step)); const k = 6.2832 / per;
  const Y = (x: number, s: number) => Math.sin(x * k + ph + s) * amp;
  const seg = (s: number, front: boolean, col: string) => { const out: React.ReactNode[] = []; let d = ''; for (let i = 0; i <= n; i++) { const x = i * step, f = Math.cos(x * k + ph + s) > -0.12 === front; if (f) d += `${d.endsWith('|') || !d ? ' M' : ' L'} ${x.toFixed(1)} ${Y(x, s).toFixed(1)}`; else if (d && !d.endsWith('|')) d += '|'; } d = d.replace(/\|/g, ''); if (d) { out.push(<path key="o" d={d} fill="none" stroke={INK} strokeWidth={w + Math.max(5, w * 0.8)} strokeLinecap="round" strokeLinejoin="round" />); out.push(<path key="c" d={d} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />); } return <g>{out}</g>; };
  const rs = Math.max(per / 9, w * 1.5), rn = Math.floor(L / rs);
  return (
    <g transform={`translate(${x1} ${y1}) rotate(${ang})`}>{seg(0, false, a)}{seg(3.1416, false, b)}
      {Array.from({length: rn}, (_, i) => { const x = (i + 0.5) * rs, q = Y(x, 0); if (Math.abs(q) < amp * 0.25) return null; const m = mark?.(i); return <g key={i} strokeWidth={w * (m ? 1.1 : 0.62)}><path d={`M ${x} ${q} V 0`} stroke={m ? RED : BASE[(i * 7) % 4]} /><path d={`M ${x} 0 V ${-q}`} stroke={m ? '#fff' : BASE[(i * 7 + 2) % 4]} /></g>; })}
      {seg(0, true, a)}{seg(3.1416, true, b)}</g>
  );
};

const Face: React.FC<{s?: number; mood?: 'smile' | 'wow' | 'sly'}> = ({s = 1, mood = 'smile'}) => <g transform={`scale(${s})`}>{[-26, 26].map((x) => <g key={x}><circle cx={x} cy={-6} r={15} fill="#fff" stroke={INK} strokeWidth={6} /><circle cx={x + (mood === 'sly' ? 5 : 1)} cy={-5} r={7} fill={INK} /></g>)}{mood === 'wow' ? <ellipse cy={28} rx={11} ry={14} fill={INK} /> : <path d="M -17 22 Q 0 40 17 22" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />}</g>;

/** Body cell with a nucleus, radius about 100. */
export const Cell: React.FC<{x: number; y: number; s?: number; f?: number; c?: string; mood?: 'smile' | 'wow' | 'sly'; children?: React.ReactNode}> = ({x, y, s = 1, f = 0, c = '#7FD9C8', mood = 'smile', children}) => { const w = Math.sin(f / 7 + x) * 5; return (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M 0 ${-100 - w} C 70 ${-104} 108 -58 ${102 + w} 4 C 100 70 50 104 -6 ${100 + w} C -72 102 -106 52 ${-102 - w} -8 C -98 -66 -52 -100 0 ${-100 - w} Z`} fill={c} {...o} strokeWidth={12} /><circle cx={2} cy={4} r={58} fill="#8E6BD8" {...o} strokeWidth={9} />{children ?? <g transform="translate(2 2)"><Face s={0.86} mood={mood} /></g>}
    {[[-74, 30], [70, -44], [62, 56], [-58, -58]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={8} fill="#ffffff90" />)}</g>
); };

/** Red blood cell: dented disc, radius about 100, no nucleus. */
export const RedCell: React.FC<{x: number; y: number; s?: number; f?: number; mood?: 'smile' | 'wow' | 'sly'; rot?: number}> = ({x, y, s = 1, f = 0, mood = 'smile', rot = 0}) => (
  <g transform={`translate(${x} ${y + Math.sin(f / 7 + x) * 4 * s}) rotate(${rot}) scale(${s})`}><ellipse rx={104} ry={96} fill="#E8402F" {...o} strokeWidth={12} /><ellipse cy={4} rx={64} ry={56} fill="#B9253A" /><g transform="translate(0 4)"><Face mood={mood} /></g></g>
);

/** Protein spool with DNA wound round it, about 170 wide. */
export const Spool: React.FC<{x: number; y: number; s?: number; k?: number}> = ({x, y, s = 1, k = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-74} y={-70} width={148} height={140} rx={40} fill={SKY} {...o} strokeWidth={11} /><ellipse cy={-64} rx={74} ry={22} fill="#A9CBFF" {...o} strokeWidth={9} />{[-22, 22].map((q, i) => { const p = Math.max(0, Math.min(1, k * 2 - i)); return p > 0 && <g key={q} fill="none" strokeLinecap="round" pathLength={1}><path d={`M -84 ${q} Q 0 ${q + 46} 84 ${q}`} stroke={INK} strokeWidth={36} pathLength={1} strokeDasharray={`${p} 2`} /><path d={`M -84 ${q} Q 0 ${q + 46} 84 ${q}`} stroke={i ? '#8E6BD8' : PINK} strokeWidth={20} pathLength={1} strokeDasharray={`${p} 2`} /></g>; })}</g>
);

/** Coin face, radius 100. */
export const Coin: React.FC<{x: number; y: number; s?: number; txt: string; rot?: number; c?: string}> = ({x, y, s = 1, txt, rot = 0, c = '#D5DBE8'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><circle r={100} fill={c} {...o} strokeWidth={12} /><circle r={80} fill="none" stroke="#8892B5" strokeWidth={6} strokeDasharray="4 10" /><text y={26} textAnchor="middle" fontFamily="B8" fontSize={txt.length > 2 ? 62 : 78} fill="#4A5278">{txt}</text></g>
);
/** Coin seen edge on: w wide, h thick, centred. */
export const CoinEdge: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={Math.min(18, h * 0.18)} fill="#D5DBE8" {...o} strokeWidth={12} /><rect x={-w / 2 + 14} y={-h / 2 + 12} width={w - 28} height={h * 0.2} rx={6} fill="#fff" opacity={0.7} /></g>;

/** Tennis ball, radius 100. */
export const TennisBall: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><circle r={100} fill="#D4F03C" {...o} strokeWidth={11} />{Array.from({length: 30}, (_, i) => { const a = random('tb' + i) * 6.28, q = random('tq' + i) * 84; return <path key={i} d={`M ${Math.cos(a) * q} ${Math.sin(a) * q} l 7 -5`} stroke="#A9C41E" strokeWidth={5} strokeLinecap="round" />; })}<path d="M -72 -68 Q 0 0 -72 68 M 72 -68 Q 0 0 72 68" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" /></g>
);

/** Tangled ball of thread, radius r; k = 0..1 how much thread is in it. */
export const ThreadBall: React.FC<{x: number; y: number; r: number; k?: number; f?: number; c?: string[]}> = ({x, y, r, k = 1, f = 0, c = [PINK, '#8E6BD8', '#FF9CB8']}) => (
  <g transform={`translate(${x} ${y}) rotate(${f})`}><circle r={r} fill="#C13A66" {...o} strokeWidth={12} />{Array.from({length: Math.round(16 * k)}, (_, i) => <ellipse key={i} rx={r * 0.94} ry={r * (0.18 + 0.72 * random('te' + i))} transform={`rotate(${i * 47})`} fill="none" stroke={c[i % 3]} strokeWidth={r * 0.075} />)}<circle r={r} fill="none" {...o} strokeWidth={12} /></g>
);
