/** Sand and star pieces (SVG, use inside <svg>): faces for a sand grain and a star, sand pile, teaspoon, dump truck, bucket, scoreboard. */
import React from 'react';
import {random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, SKY, RED} from './kit';

const o = {stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const SAND = ['#F2D08A', '#E3B565', '#FFE3A8', '#C98F4A', '#F7C97B'];
type Mood = 'smile' | 'smug' | 'sad' | 'wow';
const Face: React.FC<{mood: Mood; s?: number}> = ({mood, s = 1}) => (
  <g transform={`scale(${s})`}>{[-30, 30].map((q) => <g key={q}><circle cx={q} cy={-8} r={17} fill="#fff" {...o} strokeWidth={6} /><circle cx={q + (mood === 'smug' ? 5 : 0)} cy={mood === 'sad' ? -3 : -8} r={7.5} fill={INK} />{mood === 'smug' && <path d={`M ${q - 20} -22 H ${q + 20}`} {...o} strokeWidth={7} />}{mood === 'sad' && <path d={`M ${q - 16} ${q > 0 ? -38 : -28} L ${q + 16} ${q > 0 ? -28 : -38}`} {...o} strokeWidth={6} />}</g>)}
    {mood === 'wow' ? <ellipse cy={34} rx={12} ry={16} fill={INK} /> : <path d={mood === 'sad' ? 'M -20 40 Q 0 22 20 40' : mood === 'smug' ? 'M -16 30 Q 8 40 24 22' : 'M -22 24 Q 0 48 22 24'} fill="none" {...o} strokeWidth={7} />}</g>
);
/** Star character, about 120 radius. */
export const StarGuy: React.FC<{x: number; y: number; s?: number; rot?: number; mood?: Mood; glow?: boolean}> = ({x, y, s = 1, rot = 0, mood = 'smile', glow = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>{glow && <circle r={165} fill={YEL} opacity={0.2} />}<path d={'M ' + Array.from({length: 10}, (_, i) => { const a = -1.5708 + i * 0.6283, r = i % 2 ? 78 : 134; return `${Math.cos(a) * r} ${Math.sin(a) * r}`; }).join(' L ') + ' Z'} fill={YEL} {...o} strokeWidth={26} /><path d={'M ' + Array.from({length: 10}, (_, i) => { const a = -1.5708 + i * 0.6283, r = i % 2 ? 78 : 134; return `${Math.cos(a) * r} ${Math.sin(a) * r}`; }).join(' L ') + ' Z'} fill={YEL} stroke={YEL} strokeWidth={8} strokeLinejoin="round" /><g transform="translate(0 6)"><Face mood={mood} s={0.95} /></g></g>
);
/** Sand grain character, about 110 radius, lumpy. */
export const GrainGuy: React.FC<{x: number; y: number; s?: number; rot?: number; mood?: Mood}> = ({x, y, s = 1, rot = 0, mood = 'smile'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M -96 20 L -84 -54 L -28 -98 L 46 -90 L 98 -34 L 90 44 L 34 94 L -46 90 Z" fill="#F2D08A" {...o} strokeWidth={13} /><path d="M -84 -54 L -28 -98 L 46 -90 L 20 -62 L -50 -50 Z" fill="#FFE9B8" /><path d="M 90 44 L 34 94 L -46 90 L 10 66 Z" fill="#D9A958" />{[[-60, 58], [70, -20], [-66, -20], [52, 60]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={6} fill="#B9803C" />)}<Face mood={mood} /></g>
);
/** Heap of sand: base centre (x, y), w wide, h high. */
export const SandPile: React.FC<{x: number; y: number; w: number; h: number; id: string; n?: number; g?: number}> = ({x, y, w, h, id, n = 90, g = 7}) => (
  <g transform={`translate(${x} ${y})`}><clipPath id={'sp' + id}><path d={`M ${-w / 2} 0 Q ${-w * 0.22} ${-h * 0.35} 0 ${-h} Q ${w * 0.22} ${-h * 0.35} ${w / 2} 0 Z`} /></clipPath><path d={`M ${-w / 2} 0 Q ${-w * 0.22} ${-h * 0.35} 0 ${-h} Q ${w * 0.22} ${-h * 0.35} ${w / 2} 0 Z`} fill="#F2D08A" {...o} strokeWidth={12} /><g clipPath={`url(#sp${id})`}>{Array.from({length: n}, (_, i) => <circle key={i} cx={(random('px' + id + i) - 0.5) * w} cy={-random('py' + id + i) * h} r={g * (0.6 + 0.6 * random('pr' + id + i))} fill={SAND[i % 5]} stroke="#B9803C" strokeWidth={2} />)}</g></g>
);
export const Teaspoon: React.FC<{x: number; y: number; s?: number; k?: number}> = ({x, y, s = 1, k = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M 120 6 Q 300 -10 460 -90" stroke={INK} strokeWidth={46} fill="none" strokeLinecap="round" /><path d="M 120 6 Q 300 -10 460 -90" stroke="#D5DBE8" strokeWidth={26} fill="none" strokeLinecap="round" />{k > 0.03 && <SandPile x={0} y={4} w={250 * k} h={120 * k} id="ts" n={120} g={6} />}<path d="M -150 0 H 150 Q 130 84 0 86 Q -130 84 -150 0 Z" fill="#D5DBE8" {...o} strokeWidth={12} /><path d="M -110 26 Q -80 62 -20 66" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" /></g>
);
/** Dump truck facing right, wheels on y = 0, about 700 wide. load = child drawn in the bed (origin = bed floor centre). */
export const DumpTruck: React.FC<{x: number; y: number; s?: number; roll?: number; c?: string; stars?: boolean; id: string; mood?: Mood}> = ({x, y, s = 1, roll = 0, c = ORG, stars, id, mood = 'smile'}) => (
  <g transform={`translate(${x} ${y + Math.sin(roll / 9) * 4}) scale(${s})`}>{stars ? Array.from({length: 13}, (_, i) => <g key={i} transform={`translate(${-300 + (i % 7) * 62 + (i > 6 ? 30 : 0)} ${i > 6 ? -390 : -330}) scale(0.34)`}><StarGuy x={0} y={0} rot={i * 23} glow={false} mood={i % 3 ? 'smile' : 'wow'} /></g>) : <SandPile x={-120} y={-290} w={400} h={170} id={'dt' + id} n={90} g={10} />}
    <path d="M -350 -310 H 110 L 70 -110 H -310 Z" fill={c} {...o} strokeWidth={14} />{[-240, -130, -20].map((q) => <path key={q} d={`M ${q} -300 L ${q + 8} -118`} {...o} strokeWidth={8} />)}<path d="M 120 -90 V -330 H 250 L 330 -200 V -90 Z" fill={YEL} {...o} strokeWidth={14} /><path d="M 160 -290 H 236 L 284 -205 H 160 Z" fill="#BFEFFF" {...o} strokeWidth={9} /><rect x={-330} y={-116} width={670} height={44} rx={12} fill="#2B2B45" {...o} />
    <g transform="translate(222 -160) scale(0.55)"><Face mood={mood} /></g>{[-240, -90, 230].map((q) => <g key={q} transform={`translate(${q} -62) rotate(${roll})`}><circle r={66} fill="#2B2B45" {...o} strokeWidth={12} /><circle r={28} fill="#D5DBE8" {...o} strokeWidth={8} /><path d="M -24 0 H 24 M 0 -24 V 24" {...o} strokeWidth={5} /></g>)}</g>
);
export const Bucket: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -130 -240 Q 0 -430 130 -240" fill="none" {...o} strokeWidth={14} />{children}<path d="M -150 -240 H 150 L 112 0 H -112 Z" fill={RED} {...o} strokeWidth={14} /><path d="M -156 -240 H 156" {...o} strokeWidth={30} /><path d="M -156 -240 H 156" stroke="#FF9C9C" strokeWidth={12} strokeLinecap="round" /></g>;
/** STARS vs SAND score strip centred at y. win = which side glows. */
export const Score: React.FC<{y: number; a: string; b: string; win?: 0 | 1 | null; size?: number}> = ({y, a, b, win = null, size = 62}) => (
  <g transform={`translate(540 ${y})`}>{[[-250, 'STARS', a, '#3B2A8C'], [250, 'SAND', b, '#A8692B']].map(([x, n, v, c], i) => <g key={i} transform={`translate(${x} 0) scale(${win === i ? 1.06 : 1})`}><rect x={-232} y={-84} width={464} height={168} rx={34} fill={c as string} stroke={win === i ? YEL : INK} strokeWidth={win === i ? 16 : 10} /><text y={-22} textAnchor="middle" fontFamily="B8" fontSize={46} fill="#ffffffc0">{n}</text><text y={52} textAnchor="middle" fontFamily="B8" fontSize={size} fill={win === i ? YEL : '#fff'}>{v}</text></g>)}</g>
);
