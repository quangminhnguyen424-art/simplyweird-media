/** Little people, packed people cubes and rulers for "how many / how big" number Shorts (drawn in SVG, use inside <svg>). */
import React from 'react';
import {random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, SKY} from './kit';

const SKIN = ['#F3BF95', '#8D5A3C', '#E8B48C', '#C98A5E', '#5E3A28', '#FFD9B8'], HAIR = ['#4A2C1D', '#1E1A22', '#D9A441', '#7A3B1C', '#C9C9D6', '#2B2140'], SHIRT = [PINK, YEL, TEAL, ORG, SKY, '#8E6BD8', '#5BC16A'];
const pick = <T,>(a: T[], seed: string) => a[Math.floor(random(seed) * a.length)];

/** Head only, radius about 50, centred. */
export const HeadDot: React.FC<{i: number; w?: number}> = ({i, w = 7}) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <circle r={44} fill={pick(SKIN, 'sk' + i)} stroke={INK} strokeWidth={w} />
    <path d={random('hs' + i) > 0.5 ? 'M -45 -4 Q -50 -52 0 -50 Q 50 -52 45 -4 Q 18 -30 -45 -4 Z' : 'M -44 -10 Q -36 -52 4 -49 Q 44 -46 44 -10 Q 30 -28 0 -26 Q -28 -28 -44 -10 Z'} fill={pick(HAIR, 'hr' + i)} stroke={INK} strokeWidth={w * 0.8} />
    <circle cx={-15} cy={6} r={5.5} fill={INK} /><circle cx={15} cy={6} r={5.5} fill={INK} />
    <path d={i % 3 ? 'M -11 21 Q 0 31 11 21' : 'M -8 24 H 8'} fill="none" stroke={INK} strokeWidth={5} />
  </g>
);

/** Whole person, feet at (0,0), about 230 tall. walk = phase in radians (0 = standing). arms: 0 down, 1 up. */
export const Person: React.FC<{x: number; y: number; s?: number; i?: number; walk?: number; arms?: number; flip?: boolean; rot?: number}> = ({x, y, s = 1, i = 0, walk = 0, arms = 0, flip, rot = 0}) => {
  const a = Math.sin(walk) * 24, c = pick(SHIRT, 'sh' + i), sk = pick(SKIN, 'sk' + i), bob = -Math.abs(Math.sin(walk)) * 7; const up = arms * 130;
  return (
    <g transform={`translate(${x} ${y + bob * s}) rotate(${rot}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
      {[a, -a].map((q, k) => <g key={k} transform={`translate(${k ? 15 : -15} -72) rotate(${q})`}><path d="M 0 0 V 62" stroke={INK} strokeWidth={30} /><path d="M 0 0 V 62" stroke="#3A4A86" strokeWidth={17} /><path d="M 0 66 H 12" stroke={INK} strokeWidth={22} /></g>)}
      {[1, -1].map((k) => <g key={k} transform={`translate(${k * 32} -134) rotate(${-k * (18 + up) + (arms ? 0 : a * k * 0.8)})`}><path d="M 0 0 V 48" stroke={INK} strokeWidth={26} /><path d="M 0 0 V 44" stroke={c} strokeWidth={14} /><circle cy={52} r={9} fill={sk} stroke={INK} strokeWidth={5} /></g>)}
      <path d="M -36 -66 Q -42 -152 0 -154 Q 42 -152 36 -66 Z" fill={c} stroke={INK} strokeWidth={8} />
      <g transform="translate(0 -190)"><HeadDot i={i} w={8} /></g>
    </g>
  );
};

/** Isometric box stuffed with people. (x, y) = front bottom corner, s = edge length in px. Packed grid n x n on each face. */
export const PeopleCube: React.FC<{x: number; y: number; s: number; n?: number; fill?: number; tape?: boolean; jig?: number; txt?: string}> = ({x, y, s, n = 5, fill = 1, tape, jig = 0, txt}) => {
  const A = 0.87, B = 0.4; const k = s / 100;
  const F = [
    {id: 'l', m: [A, B, 0, 1, -A * s, -B * s - s], sh: '#14142B', o: 0.26}, {id: 'r', m: [A, -B, 0, 1, 0, -s], sh: '#14142B', o: 0.06}, {id: 't', m: [A, -B, A, B, -A * s, -B * s - s], sh: '#FFFFFF', o: 0.16},
  ];
  const c = 100 / n;
  return (
    <g transform={`translate(${x} ${y})`}>
      {F.map((q, qi) => (
        <g key={q.id} transform={`matrix(${q.m[0] * k} ${q.m[1] * k} ${q.m[2] * k} ${q.m[3] * k} ${q.m[4]} ${q.m[5]})`}>
          <rect width={100} height={100} fill="#2C2350" />
          {Array.from({length: n * n}, (_, i) => { const r = Math.floor(i / n), col = i % n; if (q.id !== 't' && (n - r) / n > fill + 0.001) return null; if (q.id === 't' && fill < 1) return null;
            return <g key={i} transform={`translate(${(col + 0.5) * c + Math.sin(jig + i * 1.7) * c * 0.05} ${(r + 0.5) * c + Math.cos(jig * 1.3 + i) * c * 0.05}) scale(${c / 92})`}><HeadDot i={i + qi * 100} w={n > 7 ? 9 : 7} /></g>; })}
          <rect width={100} height={100} fill={q.sh} opacity={q.o} />
          {tape && q.id === 't' && <rect x={0} y={42} width={100} height={16} fill="#E9C98B" stroke={INK} strokeWidth={1.4} />}
          {tape && q.id === 'r' && <g><rect x={0} y={0} width={0.1} height={0.1} /><rect x={18} y={30} width={64} height={36} rx={4} fill="#FFFDF4" stroke={INK} strokeWidth={2} /><text x={50} y={txt && txt.length > 8 ? 52 : 54} textAnchor="middle" fontFamily="B8" fontSize={txt && txt.length > 8 ? 11 : 14.5} fill={INK}>{txt ?? 'HUMANS'}</text></g>}
          <rect x={1.6} y={1.6} width={96.8} height={96.8} fill="none" stroke="#D9A05B" strokeWidth={5} /><rect width={100} height={100} fill="none" stroke={INK} strokeWidth={1.8 + 160 / s} />
        </g>
      ))}
    </g>
  );
};

/** Dimension line with end ticks between two points; p = draw-on progress. */
export const Ruler: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; w?: number}> = ({x1, y1, x2, y2, p = 1, color = YEL, w = 12}) => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / L * 26, ny = (x2 - x1) / L * 26, X = x1 + (x2 - x1) * p, Y = y1 + (y2 - y1) * p;
  const d = `M ${x1 + nx} ${y1 + ny} L ${x1 - nx} ${y1 - ny} M ${x1} ${y1} L ${X} ${Y} M ${X + nx} ${Y + ny} L ${X - nx} ${Y - ny}`;
  return <g fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={w + 14} /><path d={d} stroke={color} strokeWidth={w} /></g>;
};
