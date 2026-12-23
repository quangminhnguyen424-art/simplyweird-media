/** Hole-through-Earth pieces (SVG, use inside <svg>): cutaway Earth with a tunnel, falling diver, tunnel walls, drill rig, bullet. */
import React from 'react';
import {random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, SKY, RED} from './kit';
import {HuhFace} from './roadtrip';

const o = {stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/** Earth sliced open: mantle, outer core, inner core to scale. tun = tunnel width (0 = none), dig = 0..1 how deep it goes from the top. */
export const EarthCut: React.FC<{x: number; y: number; r: number; f: number; tun?: number; dig?: number; id: string; children?: React.ReactNode}> = ({x, y, r, f, tun = 60, dig = 1, id, children}) => (
  <g transform={`translate(${x} ${y})`}><circle r={r + 26} fill="#8FD8FF" opacity={0.25} /><circle r={r} fill="#3FA9E8" {...o} strokeWidth={14} />
    <clipPath id={'ec' + id}><circle r={r - 6} /></clipPath><g clipPath={`url(#ec${id})`}>{Array.from({length: 7}, (_, i) => { const a = i * 0.9 + 0.3; return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={r * (0.16 + 0.12 * random('ea' + i))} fill="#5BC16A" />; })}</g>
    <circle r={r * 0.95} fill="#C2502B" {...o} strokeWidth={8} /><circle r={r * 0.78} fill="#DE6A2F" />{Array.from({length: 16}, (_, i) => <path key={i} d={`M ${r * 0.62} -26 q 22 26 0 52`} transform={`rotate(${i * 22.5 + f * 0.2})`} fill="none" stroke="#F08A45" strokeWidth={11} strokeLinecap="round" />)}
    <circle r={r * 0.546} fill="#FFA42E" {...o} strokeWidth={8} /><circle r={r * 0.4} fill="#FFC23F" /><circle r={r * (0.192 + 0.006 * Math.sin(f / 4))} fill="#FFF3B0" {...o} strokeWidth={8} />
    {tun > 0 && dig > 0 && <g><rect x={-tun / 2} y={-r - 10} width={tun} height={(2 * r + 20) * dig} fill="#22143F" stroke={INK} strokeWidth={8} />{dig === 1 && <path d={`M ${-tun / 2 + 9} ${-r} V ${r} M ${tun / 2 - 9} ${-r} V ${r}`} stroke="#8E6BD8" strokeWidth={5} strokeDasharray="22 16" />}</g>}{children}</g>
);
/** Huh in a glass helmet, centred. r = body radius. */
export const Diver: React.FC<{x: number; y: number; r: number; rot?: number; mood?: string}> = ({x, y, r, rot = 0, mood = 'shocked'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}><HuhFace x={0} y={0} r={r} mood={mood} /><ellipse cy={-r * 0.12} rx={r * 1.34} ry={r * 1.42} fill="#CFF1FF" fillOpacity={0.2} stroke={INK} strokeWidth={Math.max(4, r * 0.07)} /><path d={`M ${-r * 1.02} ${-r * 0.5} Q ${-r * 0.8} ${-r * 1.15} ${-r * 0.25} ${-r * 1.26}`} fill="none" stroke="#fff" strokeWidth={Math.max(3, r * 0.09)} strokeLinecap="round" /></g>
);
/** Inside of the tunnel, full screen. off = distance fallen in px (walls scroll up), hot = 0..1 wall colour from rock to glowing. */
export const Tunnel: React.FC<{off: number; hot?: number; blur?: number; dir?: number}> = ({off, hot = 0, blur = 0, dir = 1}) => {
  const mix = (a: number[], b: number[]) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * hot)).join(',')})`; const H = 320, sh = (off % H + H) % H, n0 = Math.floor(off / H);
  return <g><rect width={1080} height={1920} fill={mix([46, 28, 78], [120, 34, 20])} />{[0, 1].map((s) => <g key={s} transform={s ? 'translate(1080 0) scale(-1 1)' : ''}><rect x={-20} y={-20} width={200} height={1960} fill={mix([122, 84, 62], [255, 150, 40])} /><path d={'M 180 -20 ' + Array.from({length: 26}, (_, i) => `L ${168 + (i % 2) * 28} ${i * 80 - ((off % 160) + 160) % 160}`).join(' ') + ' L 180 1960'} fill="none" {...o} strokeWidth={13} />
    {Array.from({length: 8}, (_, i) => { const q = i + n0, y = i * H - sh; return <g key={i}><ellipse cx={30 + 100 * random('rx' + s + q)} cy={y + 90} rx={34 + 24 * random('ra' + s + q)} ry={(24 + 12 * random('rb' + q)) * (1 + blur * 2.5)} fill={mix([92, 60, 46], [255, 214, 90])} stroke={INK} strokeWidth={blur > 0.5 ? 0 : 7} /><path d={`M 10 ${y + 220} q 60 -24 140 6`} fill="none" stroke={mix([150, 108, 80], [255, 236, 150])} strokeWidth={12} strokeLinecap="round" /></g>; })}</g>)}
    {blur > 0 && Array.from({length: 22}, (_, i) => { const X = 220 + random('tl' + i) * 640, L = 120 + 260 * random('tm' + i) * blur; const Y = 1960 - dir * ((off * (1.4 + random('tn' + i)) + i * 211) % 2300); return <path key={i} d={`M ${X} ${dir > 0 ? Y : Y - 1960 + 200} v ${L}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.35 * blur} />; })}</g>;
};
/** Ground with a hole mouth: hole centre (x, y), half width w. Draw things that sit in the hole before `HoleLip`. */
export const HoleMouth: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => <g><ellipse cx={x} cy={y} rx={w + 34} ry={(w + 34) * 0.24} fill="#8A5F38" {...o} strokeWidth={12} /><ellipse cx={x} cy={y + 4} rx={w} ry={w * 0.2} fill="#120A26" {...o} strokeWidth={9} /></g>;
/** Front half of the hole rim plus the ground below, hides whatever is below the rim. */
export const HoleLip: React.FC<{x: number; y: number; w: number; grass?: string}> = ({x, y, w, grass = '#5BC16A'}) => <g><path d={`M -20 ${y} H ${x - w} A ${w} ${w * 0.2} 0 0 0 ${x + w} ${y} H 1100 V 1960 H -20 Z`} fill={grass} /><path d={`M ${x - w - 34} ${y} A ${w + 34} ${(w + 34) * 0.24} 0 0 0 ${x + w + 34} ${y} L ${x + w} ${y} A ${w} ${w * 0.2} 0 0 1 ${x - w} ${y} Z`} fill="#8A5F38" {...o} strokeWidth={11} /></g>;
export const Rig: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -120 0 L -36 -480 H 36 L 120 0" fill="none" {...o} strokeWidth={34} /><path d="M -120 0 L -36 -480 H 36 L 120 0 M -96 -140 H 96 M -72 -280 H 72 M -96 -140 L 72 -280 M 96 -140 L -72 -280 M -72 -280 L 36 -470 M 72 -280 L -36 -470" fill="none" stroke={RED} strokeWidth={15} strokeLinecap="round" /><rect x={-60} y={-520} width={120} height={50} rx={10} fill={YEL} {...o} /><path d={`M 0 ${-460 + Math.abs(Math.sin(f / 5)) * 50} V 40`} stroke={INK} strokeWidth={26} /><path d={`M 0 ${-460 + Math.abs(Math.sin(f / 5)) * 50} V 40`} stroke="#D5DBE8" strokeWidth={12} strokeDasharray="26 10" strokeDashoffset={-f * 4} /></g>
);
/** Bullet pointing down, about 200 tall. */
export const Bullet: React.FC<{x: number; y: number; s?: number; mad?: boolean}> = ({x, y, s = 1, mad}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -50 -100 H 50 V 10 Q 46 90 0 124 Q -46 90 -50 10 Z" fill="#E0A03C" {...o} strokeWidth={11} /><path d="M -50 -60 H 50" {...o} strokeWidth={8} />{[-19, 19].map((q) => <g key={q}><circle cx={q} cy={-8} r={14} fill="#fff" {...o} strokeWidth={5} /><circle cx={q} cy={-5} r={6} fill={INK} />{mad && <path d={`M ${q - 16} ${q > 0 ? -26 : -34} L ${q + 16} ${q > 0 ? -34 : -26}`} {...o} strokeWidth={6} />}</g>)}<path d={mad ? 'M -16 34 Q 0 20 16 34' : 'M -16 26 Q 0 42 16 26'} fill="none" {...o} strokeWidth={6} /></g>
);
