/** Speed and space pieces for motion Shorts (SVG, use inside <svg>): Huh's couch, bed, speed streaks, galaxy, airliner, US map, dino. */
import React from 'react';
import {random} from 'remotion';
import {INK, PINK, YEL, SKY, RED} from './kit';
import {HuhFace} from './roadtrip';

const o = {stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/** Huh sitting on a couch, about 560 wide, feet at y. steam: draws a mug. */
export const Couch: React.FC<{x: number; y: number; s?: number; rot?: number; mood?: string; c?: string; mug?: boolean; f?: number}> = ({x, y, s = 1, rot = 0, mood = 'laughing', c = '#8E6BD8', mug, f = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>{[-210, 210].map((q) => <rect key={q} x={q - 18} y={-40} width={36} height={40} rx={8} fill="#6B4226" {...o} />)}
    <rect x={-230} y={-290} width={460} height={230} rx={60} fill={c} {...o} strokeWidth={13} /><path d="M 0 -286 V -130" {...o} strokeWidth={7} opacity={0.5} /><g transform="translate(-10 -224)"><HuhFace x={0} y={0} r={104} mood={mood} /></g>
    <rect x={-216} y={-140} width={432} height={104} rx={36} fill="#A98BEA" {...o} strokeWidth={13} />{[-250, 250].map((q) => <rect key={q} x={q - 46} y={-196} width={92} height={166} rx={42} fill={c} {...o} strokeWidth={13} />)}
    <g transform="translate(-10 -136)"><path d="M -46 0 V 60 M 46 0 V 60" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M -46 0 V 58 M 46 0 V 58" stroke="#3B3B58" strokeWidth={10} strokeLinecap="round" /></g>
    {mug && <g transform="translate(250 -200)"><path d="M -26 -50 H 26 V 0 H -26 Z" fill="#fff" {...o} /><path d="M 26 -40 q 26 14 0 30" fill="none" {...o} /><path d={`M -8 -66 q ${10 * Math.sin(f / 8)} -20 0 -40 M 12 -66 q ${-10 * Math.sin(f / 8)} -20 0 -40`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.8} /></g>}</g>
);

/** Huh asleep in a bed, about 860 wide, feet at y. */
export const Bed: React.FC<{x: number; y: number; s?: number; rot?: number; f: number}> = ({x, y, s = 1, rot = 0, f}) => { const b = Math.sin(f / 9); return (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-430} y={-330} width={56} height={330} rx={20} fill="#8A5530" {...o} strokeWidth={12} /><rect x={380} y={-210} width={50} height={210} rx={18} fill="#8A5530" {...o} strokeWidth={12} /><rect x={-400} y={-150} width={800} height={110} rx={26} fill="#fff" {...o} strokeWidth={12} /><rect x={-370} y={-226} width={260} height={96} rx={44} fill="#E3EAFF" {...o} strokeWidth={11} />
    <g transform="translate(-236 -236) rotate(-10)"><HuhFace x={0} y={0} r={96} mood="laughing" /><path d="M -92 -40 Q -20 -170 130 -120 Q 70 -90 86 -36 Q 0 -74 -92 -40 Z" fill={SKY} {...o} strokeWidth={10} /><circle cx={136} cy={-116} r={22} fill="#fff" {...o} /></g>
    <path d={`M -140 -60 Q -150 ${-214 - b * 12} 20 ${-226 - b * 16} Q 250 ${-236 - b * 14} 400 -150 V -50 H -140 Z`} fill={PINK} {...o} strokeWidth={12} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={-40 + i * 112} cy={-130 - b * 6 + (i % 2) * 26} r={20} fill={YEL} {...o} strokeWidth={6} />)}</g>
); };

/** Horizontal speed lines moving left. v = px per frame, k = 0..1 strength. */
export const Streaks: React.FC<{f: number; v?: number; k?: number; n?: number; c?: string; y0?: number; y1?: number}> = ({f, v = 90, k = 1, n = 26, c = '#fff', y0 = 420, y1 = 1330}) => k < 0.02 ? null : (
  <g opacity={k}>{Array.from({length: n}, (_, i) => { const L = 160 + random('sl' + i) * 380, y = y0 + random('sy' + i) * (y1 - y0); const x = 1300 - ((f * v * (0.6 + random('sv' + i) * 0.8) + random('sx' + i) * 2200) % 2200); return <path key={i} d={`M ${x} ${y} h ${L * k}`} stroke={c} strokeWidth={5 + random('sw' + i) * 9} strokeLinecap="round" opacity={0.25 + random('so' + i) * 0.5} />; })}</g>
);

/** Spiral galaxy of dots, radius r, tilted. rot in degrees. Children are placed in the tilted plane. */
export const Galaxy: React.FC<{x: number; y: number; r: number; rot: number; tilt?: number; n?: number; children?: React.ReactNode}> = ({x, y, r, rot, tilt = 0.62, n = 420, children}) => (
  <g transform={`translate(${x} ${y}) scale(1 ${tilt})`}><circle r={r * 1.05} fill="#7F6BFF" opacity={0.12} /><circle r={r * 0.62} fill="#C38BFF" opacity={0.16} />
    <g transform={`rotate(${rot})`}>{Array.from({length: n}, (_, i) => { const t = (i + 0.5) / n, q = Math.pow(t, 0.7) * r, a = (i % 4) * (Math.PI / 2) + t * 5.2 + (random('ga' + i) - 0.5) * 0.62; return <circle key={i} cx={Math.cos(a) * q} cy={Math.sin(a) * q} r={2.5 + random('gr' + i) * 6} fill={['#fff', '#FFD9F2', SKY, YEL, '#C9B6FF'][i % 5]} opacity={0.9 - t * 0.35} />; })}</g>
    <circle r={r * 0.17} fill="#FFE9A8" opacity={0.6} /><circle r={r * 0.1} fill="#fff" />{children}</g>
);

/** Airliner facing right, about 520 long. */
export const Plane: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M -236 -40 L -290 -170 H -226 L -140 -46 Z" fill={RED} {...o} strokeWidth={11} /><path d="M -270 -20 Q -240 -62 -150 -62 H 170 Q 268 -56 280 0 Q 262 40 170 44 H -130 Q -230 40 -270 -20 Z" fill="#fff" {...o} strokeWidth={12} /><path d="M 196 -50 Q 238 -40 256 -14 H 204 Z" fill="#7FD1FF" {...o} strokeWidth={7} />
    {Array.from({length: 9}, (_, i) => <rect key={i} x={-130 + i * 34} y={-30} width={18} height={24} rx={7} fill="#7FD1FF" stroke={INK} strokeWidth={5} />)}<path d="M 40 10 L -90 150 H -26 L 130 14 Z" fill="#C9D2E6" {...o} strokeWidth={11} /><rect x={-10} y={56} width={92} height={42} rx={20} fill="#8892B5" {...o} strokeWidth={9} /></g>
);

const US = [[-124.6, 48.4], [-123, 48.9], [-95.2, 49], [-89.6, 48], [-88, 48.2], [-84.6, 46.4], [-86.2, 44], [-86.8, 41.8], [-85, 45.7], [-83.4, 45.1], [-82.5, 42.9], [-83, 41.6], [-79, 42.8], [-79, 43.4], [-76.3, 43.6], [-75, 45], [-71.4, 45.1], [-69, 47.4], [-67.8, 47], [-67, 44.8], [-70.6, 43], [-70.1, 41.7], [-74, 40.6], [-75.6, 37.5], [-75.8, 35.3], [-78, 33.9], [-81.2, 31.5], [-80.1, 26.8], [-80.6, 25.2], [-81.9, 26.4], [-82.8, 28.8], [-84.2, 30], [-88, 30.3], [-89.5, 29.2], [-91, 29.4], [-94, 29.7], [-97.2, 27.7], [-97.2, 25.9], [-99.1, 26.4], [-101.5, 29.8], [-103.2, 29], [-104.6, 29.7], [-106.6, 31.8], [-111, 31.3], [-114.8, 32.5], [-117.1, 32.5], [-118.5, 34], [-120.6, 34.6], [-122.4, 37.2], [-124.3, 40.3], [-124, 44]];
/** Map position of [lon, lat] for a US map centred on (cx, cy); k = px per degree. */
export const usXY = (lon: number, lat: number, cx: number, cy: number, k: number): [number, number] => [cx + (lon + 95.8) * 0.796 * k, cy - (lat - 37.1) * k];
export const USMap: React.FC<{cx: number; cy: number; k: number; fill?: string}> = ({cx, cy, k, fill = '#BFF0C8'}) => <path d={'M ' + US.map(([a, b]) => usXY(a, b, cx, cy, k).map((v) => v.toFixed(1)).join(' ')).join(' L ') + ' Z'} fill={fill} {...o} strokeWidth={13} />;

/** Small running dinosaur facing right, feet at y. */
export const Dino: React.FC<{x: number; y: number; s: number; f: number; hat?: boolean}> = ({x, y, s, f, hat}) => { const a = Math.sin(f / 3) * 22; return (
  <g transform={`translate(${x} ${y - Math.abs(Math.sin(f / 3)) * 12}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {[-a, a].map((q, i) => <g key={i} transform={`translate(${i ? 6 : -10} -120) rotate(${q})`}><path d="M 0 0 L 22 56 L -8 104 L 30 112" fill="none" stroke={INK} strokeWidth={36} /><path d="M 0 0 L 22 56 L -8 104 L 30 112" fill="none" stroke={i ? '#4FAE5B' : '#378444'} strokeWidth={19} /></g>)}
    <path d="M -330 -190 Q -170 -150 -90 -196 Q -10 -236 60 -190 Q 90 -230 96 -286 Q 100 -346 160 -344 L 238 -322 Q 262 -308 240 -290 L 176 -274 Q 160 -196 104 -140 Q 40 -90 -50 -108 Q -190 -130 -330 -190 Z" fill="#4FAE5B" {...o} strokeWidth={11} />
    <path d="M 176 -290 L 238 -300" {...o} strokeWidth={6} /><circle cx={158} cy={-318} r={14} fill="#fff" {...o} strokeWidth={5} /><circle cx={163} cy={-317} r={6} fill={INK} /><path d="M 80 -150 q 34 14 44 -10" fill="none" stroke={INK} strokeWidth={24} /><path d="M 80 -150 q 34 14 44 -10" fill="none" stroke="#4FAE5B" strokeWidth={11} />
    {[-160, -100, -40].map((q, i) => <path key={i} d={`M ${q} ${-178 - i * 14} l 22 24`} stroke="#378444" strokeWidth={11} />)}{hat && <g transform="translate(136 -342) rotate(-8)"><path d="M -44 0 L 0 -96 L 44 0 Z" fill={PINK} {...o} /><circle cy={-98} r={14} fill={YEL} {...o} strokeWidth={6} /></g>}</g>
); };

