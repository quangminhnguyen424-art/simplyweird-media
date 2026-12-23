/** Family-tree pieces for people-number Shorts (SVG, use inside <svg>): grandma, king, stadium, school, bus, theatre seat, toilet. */
import React from 'react';
import {random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, SKY, RED} from './kit';
import {Person, HeadDot} from './people';

const o = {stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const COL = [PINK, YEL, TEAL, ORG, SKY, '#8E6BD8', '#7CC77F', '#FF9CB8'];

/** Tiny cheap person (head and shoulders), about 60 wide at s = 1. Good for hundreds at once. */
export const Bust: React.FC<{x: number; y: number; s?: number; i: number}> = ({x, y, s = 1, i}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -30 34 Q -30 2 0 2 Q 30 2 30 34 Z" fill={COL[Math.floor(random('bc' + i) * 8)]} stroke={INK} strokeWidth={6} /><circle cy={-12} r={19} fill={['#FFD9B8', '#E8B48C', '#B9763F', '#7A4A2A', '#F7C9A0'][Math.floor(random('bs' + i) * 5)]} stroke={INK} strokeWidth={6} /></g>
);
/** Old grandma, feet at (0,0), about 230 tall. */
export const Grandma: React.FC<{x: number; y: number; s?: number; arms?: number}> = ({x, y, s = 1, arms = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Person x={0} y={0} i={4} arms={arms} /><path d="M -40 -62 Q -58 -20 -54 -6 H 54 Q 58 -20 40 -62 Z" fill="#8E6BD8" {...o} strokeWidth={8} /><circle cy={-250} r={24} fill="#E9ECF5" {...o} strokeWidth={7} /><path d="M -46 -188 Q -52 -240 0 -240 Q 52 -240 46 -188 Q 24 -220 -46 -188 Z" fill="#E9ECF5" {...o} strokeWidth={7} />{[-16, 16].map((q) => <circle key={q} cx={q} cy={-184} r={13} fill="#ffffff90" stroke={INK} strokeWidth={5} />)}</g>
);
export const Crown: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M -46 0 L -54 -62 L -24 -30 L 0 -74 L 24 -30 L 54 -62 L 46 0 Z" fill={YEL} {...o} strokeWidth={8} />{[-54, 0, 54].map((q, i) => <circle key={q} cx={q} cy={i === 1 ? -76 : -64} r={9} fill={RED} stroke={INK} strokeWidth={5} />)}</g>;
/** Sports stadium bowl, about 260 wide. */
export const Stadium: React.FC<{x: number; y: number; s?: number; id: number}> = ({x, y, s = 1, id}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -130 -20 V 34 A 130 62 0 0 0 130 34 V -20 Z" fill="#8C97C4" {...o} />{[-90, -50, 0, 50, 90].map((q) => <path key={q} d={`M ${q} ${30 + 40 * Math.sqrt(1 - (q / 130) ** 2)} v 22`} {...o} strokeWidth={6} />)}<ellipse cy={-20} rx={130} ry={62} fill="#D5DBE8" {...o} />
    {Array.from({length: 64}, (_, i) => { const a = i * 2.399, r = 0.66 + 0.26 * random('st' + id + i); return <circle key={i} cx={Math.cos(a) * 130 * r} cy={-20 + Math.sin(a) * 62 * r} r={6.5} fill={COL[i % 8]} />; })}<ellipse cy={-16} rx={72} ry={29} fill="#5BC16A" {...o} strokeWidth={7} /><path d="M 0 -44 V 12 M -34 -40 V 8 M 34 -40 V 8" stroke="#fff" strokeWidth={4} /></g>
);
/** High school, base centre at (0,0), about 900 wide. */
export const School: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-440} y={-330} width={880} height={330} fill="#E8745A" {...o} strokeWidth={12} /><path d="M -170 -330 L 0 -470 L 170 -330 V 0 H -170 Z" fill="#F7A07E" {...o} strokeWidth={12} />{[-380, -270, 210, 320].map((q) => [-280, -150].map((r) => <g key={q + '' + r}><rect x={q} y={r} width={72} height={86} fill="#BFEFFF" {...o} strokeWidth={8} /><path d={`M ${q + 36} ${r} v 86`} {...o} strokeWidth={5} /></g>))}<path d="M -62 0 V -150 H 62 V 0 M 0 0 V -150" fill="#7A3B1C" {...o} strokeWidth={10} /><circle cy={-350} r={46} fill="#fff" {...o} /><path d="M 0 -350 V -380 M 0 -350 H 20" {...o} strokeWidth={8} /><rect x={-150} y={-280} width={300} height={78} rx={12} fill="#fff" {...o} /><text y={-222} textAnchor="middle" fontFamily="B8" fontSize={58} fill={INK}>SCHOOL</text></g>
);
/** Red theatre seat; the sitter is drawn as child, seat front covers the legs. Origin = seat front centre. */
export const Seat: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-78} y={-170} width={156} height={220} rx={40} fill="#A81F3C" {...o} />{children}<rect x={-86} y={0} width={172} height={76} rx={26} fill="#D6314F" {...o} />{[-90, 90].map((q) => <rect key={q} x={q - 17} y={-50} width={34} height={120} rx={14} fill="#5A1238" {...o} strokeWidth={7} />)}</g>
);
export const Toilet: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -130 -190 H 130 V 0 H -130 Z" fill="#B98A5A" {...o} strokeWidth={11} />{[-95, -30, 40].map((q) => <path key={q} d={`M -120 ${q - 60} h 240`} stroke="#8A5F38" strokeWidth={7} />)}<ellipse cy={-190} rx={138} ry={44} fill="#D9AE78" {...o} strokeWidth={11} /><ellipse cy={-190} rx={72} ry={21} fill={INK} /></g>
);
/** City bus facing right, wheels on y = 0, about 900 wide. Windows show riders. */
export const Bus: React.FC<{x: number; y: number; s?: number; f: number; riders?: number[]}> = ({x, y, s = 1, f, riders = [2, 9, 14, 21]}) => (
  <g transform={`translate(${x} ${y + Math.sin(f / 2) * 4}) scale(${s})`}><rect x={-450} y={-430} width={900} height={390} rx={54} fill={YEL} {...o} strokeWidth={14} /><path d="M -443 -130 H 443" stroke={INK} strokeWidth={12} />
    {riders.map((r, i) => <g key={i}><clipPath id={'bw' + i}><rect x={-400 + i * 200} y={-375} width={170} height={190} rx={20} /></clipPath><rect x={-400 + i * 200} y={-375} width={170} height={190} rx={20} fill="#BFEFFF" /><g clipPath={`url(#bw${i})`}><Person x={-315 + i * 200} y={-70} s={1.15} i={r} /></g><rect x={-400 + i * 200} y={-375} width={170} height={190} rx={20} fill="none" {...o} strokeWidth={11} /></g>)}
    {[-270, 270].map((q) => <g key={q} transform={`translate(${q} -40) rotate(${f * 14})`}><circle r={76} fill="#2B2B45" {...o} strokeWidth={12} /><circle r={34} fill="#D5DBE8" {...o} strokeWidth={8} /><path d="M -30 0 H 30 M 0 -30 V 30" {...o} strokeWidth={6} /></g>)}<circle cx={432} cy={-90} r={20} fill="#fff" {...o} strokeWidth={7} /></g>
);
/** Family tree going up from (x, y): rows of heads joined by branches. k(r) = 0..1 how grown row r is. merge = rows shrink again (shared ancestors). */
export const Tree: React.FC<{x: number; y: number; w: number; dy: number; rows: number[]; grow: (r: number) => number; head?: number; same?: (r: number, i: number) => number | null}> = ({x, y, w, dy, rows, grow, head = 0.8, same}) => {
  const P = (r: number, i: number): [number, number] => [x + ((i + 0.5) / rows[r] - 0.5) * w * Math.min(1, 0.16 * rows[r] + 0.18 * (rows[r] > 1 ? 1 : 0)), y - r * dy]; const L: React.ReactNode[] = [], H: React.ReactNode[] = [];
  rows.forEach((n, r) => { const k = grow(r); if (k < 0.03) return; for (let i = 0; i < n; i++) { const [a, b] = P(r, i); if (r) { const m = rows[r - 1]; for (let j = 0; j < m; j++) for (const e of [0, 1]) if (Math.min(n - 1, Math.floor(((j * 2 + e) / (m * 2)) * n)) === i) { const [c, d] = P(r - 1, j); const q = `M ${c} ${d} L ${c + (a - c) * k} ${d + (b - d) * k}`; L.push(<g key={`${r}-${i}-${j}-${e}`}><path d={q} stroke={INK} strokeWidth={24} strokeLinecap="round" /><path d={q} stroke="#B9763F" strokeWidth={11} strokeLinecap="round" /></g>); } } H.push(<g key={r + '-' + i} transform={`translate(${a} ${b}) scale(${head * k})`}><HeadDot i={same?.(r, i) ?? r * 17 + i} /></g>); } });
  return <g fill="none">{L}{H}</g>;
};
