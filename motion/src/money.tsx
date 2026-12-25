/** Money and globe pieces for big-number Shorts (drawn in SVG, use inside <svg>): bills, piles, trucks, Earth, Sun, piggy bank. */
import React from 'react';
import {random} from 'remotion';
import {INK, PINK, YEL, ORG} from './kit';
import {HuhFace} from './roadtrip';

const o = {stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/** Bank note, 200 x 86, centred. */
export const Bill: React.FC<{x: number; y: number; s?: number; rot?: number; n?: string; sq?: number; face?: boolean}> = ({x, y, s = 1, rot = 0, n = '100', sq = 1, face}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s} ${s * sq})`}><rect x={-100} y={-43} width={200} height={86} rx={9} fill="#7CC77F" {...o} strokeWidth={8} /><rect x={-88} y={-32} width={176} height={64} rx={5} fill="none" stroke="#2F7D45" strokeWidth={4} />
    <ellipse rx={27} ry={31} fill="#D8F2CF" stroke="#2F7D45" strokeWidth={4} />{face ? <HuhFace x={0} y={0} r={20} mood="laughing" /> : <text y={15} textAnchor="middle" fontFamily="B8" fontSize={44} fill="#2F7D45">$</text>}
    {[-60, 60].map((q) => <text key={q} x={q} y={11} textAnchor="middle" fontFamily="B8" fontSize={30} fill="#1F5C33">{n}</text>)}</g>
);

/** Loose heap of notes and coins; (x, y) = middle of the base, w wide, h tall. */
export const Heap: React.FC<{x: number; y: number; w: number; h: number; n?: number; id: string; s?: number}> = ({x, y, w, h, n = 60, id, s = 0.7}) => (
  <g>{Array.from({length: n}, (_, i) => { const v = 1 - i / n, q = (random(id + 'x' + i) - 0.5) * w * (1 - v * 0.0) * Math.sqrt(1 - (1 - v) * 0.0); const t = random(id + 'h' + i); const half = Math.abs(q) / (w / 2); const top = h * (1 - half * half); return {i, px: x + q, py: y - top * t, rot: (random(id + 'r' + i) - 0.5) * 80, c: i % 5 === 0}; }).sort((a, b) => a.py - b.py).map((b) => b.c ? <g key={b.i} transform={`translate(${b.px} ${b.py}) scale(${s})`}><circle r={40} fill={YEL} {...o} /><text y={17} textAnchor="middle" fontFamily="B8" fontSize={50} fill="#A9750B">$</text></g> : <Bill key={b.i} x={b.px} y={b.py} rot={b.rot} s={s} />)}</g>
);

/** Semi truck, side view facing right, wheels on y, about 560 wide. open: 0..1 shows cash through the trailer side. */
export const CashTruck: React.FC<{x: number; y: number; s?: number; roll?: number; color?: string; mood?: string}> = ({x, y, s = 1, roll = 0, color = PINK, mood = 'laughing'}) => (
  <g transform={`translate(${x} ${y + Math.sin(roll / 50) * 3 * s}) scale(${s})`}>
    <rect x={-300} y={-300} width={390} height={230} rx={14} fill="#F4F6FF" {...o} strokeWidth={12} /><rect x={-272} y={-268} width={334} height={150} rx={10} fill="#234B2F" {...o} />
    {Array.from({length: 15}, (_, i) => <g key={i} transform={`translate(${-240 + (i % 5) * 68} ${-138 - Math.floor(i / 5) * 46})`}><rect x={-31} y={-20} width={62} height={40} rx={5} fill="#7CC77F" {...o} strokeWidth={6} /><rect x={-10} y={-20} width={20} height={40} fill="#FFF6DE" /></g>)}
    <path d="M 104 -70 V -262 Q 106 -282 128 -282 H 196 Q 222 -282 232 -256 L 252 -186 Q 286 -180 286 -148 V -70 Z" fill={color} {...o} strokeWidth={12} /><path d="M 140 -190 V -250 H 190 Q 204 -250 210 -234 L 222 -190 Z" fill="#CFF1FF" {...o} /><HuhFace x={176} y={-214} r={27} mood={mood} />
    <rect x={-306} y={-86} width={600} height={24} fill="#3B3B58" {...o} />{[-238, -150, 140, 236].map((w) => <g key={w} transform={`translate(${w} -46) rotate(${roll})`}><circle r={46} fill={INK} /><circle r={23} fill="#D5DBE8" /><path d="M -18 0 H 18 M 0 -18 V 18" stroke={INK} strokeWidth={7} /></g>)}
  </g>
);

/** Tiny truck icon for counting grids, about 40 x 22. */
export const MiniTruck: React.FC<{x: number; y: number; c: string}> = ({x, y, c}) => <g transform={`translate(${x} ${y})`}><rect x={-20} y={-13} width={26} height={18} rx={2} fill="#7CC77F" stroke={INK} strokeWidth={3.5} /><path d="M 7 5 V -8 H 15 L 20 -1 V 5 Z" fill={c} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" /><circle cx={-12} cy={7} r={4.5} fill={INK} /><circle cx={12} cy={7} r={4.5} fill={INK} /></g>;

/** Cartoon globe; turn = px of spin. */
export const Earth: React.FC<{x: number; y: number; r: number; turn?: number; id: string; children?: React.ReactNode}> = ({x, y, r, turn = 0, id, children}) => (
  <g transform={`translate(${x} ${y})`}><clipPath id={'eg' + id}><circle r={r} /></clipPath><circle r={r} fill="#2F8FE0" />
    <g clipPath={`url(#eg${id})`}><g transform={`translate(${-(((turn % (r * 2.6)) + r * 2.6) % (r * 2.6))} 0) scale(${r / 100})`}>{[0, 260].map((dx) => <g key={dx} transform={`translate(${dx} 0)`} fill="#5BC16A" stroke={INK} strokeWidth={4} strokeLinejoin="round"><path d="M -80 -62 Q -40 -86 -14 -60 Q -6 -40 -30 -24 Q -34 -4 -52 -12 Q -84 -30 -80 -62 Z" /><path d="M -36 6 Q -4 2 0 26 Q -6 60 -24 78 Q -42 50 -36 6 Z" /><path d="M 62 -66 Q 130 -92 168 -52 Q 176 -20 138 -16 Q 120 6 104 -10 Q 70 -20 62 -66 Z" /><path d="M 62 -10 Q 96 -16 100 12 Q 92 54 78 58 Q 58 30 62 -10 Z" /><path d="M 146 30 q 30 -12 34 12 q -14 20 -34 6 Z" /></g>)}</g>{children}
      <circle cx={-r * 0.4} cy={-r * 0.32} r={r * 1.3} fill="none" stroke="#000" strokeOpacity={0.2} strokeWidth={r * 0.6} /></g><circle r={r} fill="none" stroke={INK} strokeWidth={Math.min(12, 3 + r * 0.06)} /></g>
);

/** Sun with spinning rays. face: Huh-free simple smile. */
export const Sun: React.FC<{x: number; y: number; r: number; f: number; face?: boolean}> = ({x, y, r, f, face}) => (
  <g transform={`translate(${x} ${y})`}><circle r={r * 1.9} fill={YEL} opacity={0.16} /><circle r={r * 1.5} fill={ORG} opacity={0.25} />
    <g transform={`rotate(${f * 0.7})`}>{Array.from({length: 12}, (_, i) => <path key={i} d={`M ${-r * 0.17} ${-r * 1.08} L 0 ${-r * (1.42 + 0.06 * Math.sin(f / 5 + i))} L ${r * 0.17} ${-r * 1.08} Z`} transform={`rotate(${i * 30})`} fill={ORG} stroke={INK} strokeWidth={r * 0.06} strokeLinejoin="round" />)}</g>
    <circle r={r} fill={YEL} stroke={INK} strokeWidth={Math.max(5, r * 0.07)} />{face && <g><circle cx={-r * 0.33} cy={-r * 0.1} r={r * 0.1} fill={INK} /><circle cx={r * 0.33} cy={-r * 0.1} r={r * 0.1} fill={INK} /><path d={`M ${-r * 0.32} ${r * 0.24} Q 0 ${r * 0.6} ${r * 0.32} ${r * 0.24}`} fill="none" stroke={INK} strokeWidth={r * 0.08} strokeLinecap="round" /></g>}</g>
);

/** Piggy bank, about 520 wide, feet at y. */
export const Piggy: React.FC<{x: number; y: number; s?: number; f: number; txt?: string}> = ({x, y, s = 1, f, txt = '$1 TRILLION'}) => { const w = 1 + 0.018 * Math.sin(f / 4); return (
  <g transform={`translate(${x} ${y}) scale(${s * w} ${s / w})`}>{[-140, -60, 70, 140].map((q, i) => <rect key={q} x={q - 30} y={-80} width={60} height={80} rx={14} fill={i % 2 ? '#FF8FB0' : '#E0577F'} {...o} strokeWidth={11} />)}
    <path d="M -248 -210 q -60 -10 -50 -56 q 26 -20 36 10" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M -248 -210 q -60 -10 -50 -56 q 26 -20 36 10" fill="none" stroke="#FF8FB0" strokeWidth={11} strokeLinecap="round" />
    <ellipse cx={-6} cy={-220} rx={252} ry={178} fill="#FF8FB0" {...o} strokeWidth={13} /><path d="M 90 -376 L 172 -440 L 190 -338 Z" fill="#E0577F" {...o} strokeWidth={11} /><rect x={-70} y={-404} width={130} height={20} rx={10} fill={INK} />
    <circle cx={150} cy={-268} r={18} fill={INK} /><circle cx={156} cy={-274} r={6} fill="#fff" /><rect x={206} y={-262} width={70} height={98} rx={34} fill="#FFB3C8" {...o} strokeWidth={11} /><circle cx={232} cy={-226} r={8} fill={INK} /><circle cx={254} cy={-226} r={8} fill={INK} /><circle cx={118} cy={-206} r={26} fill="#E0577F" opacity={0.5} />
    <text x={-46} y={-190} textAnchor="middle" fontFamily="B8" fontSize={56} fill="#fff" stroke={INK} strokeWidth={13} paintOrder="stroke" strokeLinejoin="round">{txt}</text></g>
); };
