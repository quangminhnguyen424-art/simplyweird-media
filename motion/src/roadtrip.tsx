/** Road trip pieces for distance Shorts: the family car (Huh drives, two kids in the back), roads, speech bubbles. Use inside <svg> unless noted. */
import React from 'react';
import {random, staticFile} from 'remotion';
import {INK, YEL, RED, CREAM, SKY} from './kit';
import {HeadDot} from './people';

const o = {stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/** Huh's face as a round head, radius r, centred on (x, y). */
export const HuhFace: React.FC<{x: number; y: number; r: number; mood?: string}> = ({x, y, r, mood = 'curious'}) => { const k = r / 229; return <image href={staticFile(mood + '.png')} x={x - 300 * k} y={y - 473 * k} width={600 * k} height={780 * k} />; };

/** Side view, wheels on (x, y), about 550 wide, facing right. roll = distance driven in px (turns the wheels). melt 0..1 sags the body. */
export const FamilyCar: React.FC<{x: number; y: number; s?: number; roll?: number; mood?: string; color?: string; melt?: number; rot?: number; flip?: boolean; id: string; luggage?: boolean}> = ({x, y, s = 1, roll = 0, mood = 'curious', color = '#FF4B4B', melt = 0, rot = 0, flip, id, luggage = true}) => {
  const b = Math.sin(roll / 60) * 4, dark = '#B9253A';
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
      <g transform={`translate(0 ${b + melt * 26}) scale(${1 + melt * 0.1} ${1 - melt * 0.16})`}>
        {luggage && <g><rect x={-190} y={-384} width={120} height={70} rx={12} fill="#D9A05B" {...o} /><path d="M -150 -384 v -16 h 40 v 16" fill="none" {...o} /><rect x={-62} y={-366} width={104} height={52} rx={10} fill={SKY} {...o} /><path d="M -200 -314 H 60" {...o} strokeWidth={14} /></g>}
        <path d="M -272 -66 V -150 Q -268 -176 -238 -180 L -214 -286 Q -208 -312 -178 -312 H 58 Q 86 -312 100 -292 L 152 -186 L 246 -166 Q 278 -158 278 -118 V -66 Z" fill={color} {...o} strokeWidth={11} />
        <path d="M -272 -112 H 278 V -66 H -272 Z" fill={dark} opacity={0.75} />
        <defs><clipPath id={'wr' + id}><path d="M -196 -188 L -178 -284 H -56 V -188 Z" /></clipPath><clipPath id={'wf' + id}><path d="M -34 -188 V -284 H 56 L 112 -188 Z" /></clipPath></defs>
        <path d="M -196 -188 L -178 -284 H -56 V -188 Z M -34 -188 V -284 H 56 L 112 -188 Z" fill="#CFF1FF" {...o} />
        <g clipPath={`url(#wr${id})`}><g transform="translate(-150 -218) scale(0.68)"><HeadDot i={4} w={9} /></g><g transform="translate(-90 -210) scale(0.62)"><HeadDot i={9} w={9} /></g></g>
        <g clipPath={`url(#wf${id})`}><HuhFace x={26} y={-228} r={46} mood={mood} /></g>
        <path d="M -196 -188 L -178 -284 H -56 V -188 Z M -34 -188 V -284 H 56 L 112 -188 Z" fill="none" {...o} />
        <path d="M -45 -176 V -80 M -30 -150 h 26 M -186 -150 h 26" fill="none" {...o} strokeWidth={7} />
        <path d="M 250 -150 q 26 4 24 34 h -26 Z" fill={YEL} {...o} strokeWidth={7} /><path d="M -270 -150 h 16 v 30 h -16 Z" fill="#FFB0A0" {...o} strokeWidth={7} />
        <rect x={236} y={-84} width={52} height={22} rx={8} fill="#D5DBE8" {...o} strokeWidth={7} /><rect x={-284} y={-84} width={52} height={22} rx={8} fill="#D5DBE8" {...o} strokeWidth={7} />
      </g>
      {[-168, 172].map((w) => <g key={w} transform={`translate(${w} -50)`}><circle r={54} fill={INK} /><g transform={`scale(1 ${1 - melt * 0.25}) rotate(${roll})`}><circle r={30} fill="#D5DBE8" /><path d="M -24 0 H 24 M 0 -24 V 24" stroke={INK} strokeWidth={8} /></g></g>)}
    </g>
  );
};

/** Straight side-view road from y down to y + h; move = px scrolled. */
export const Road: React.FC<{y: number; h?: number; move?: number; color?: string; rail?: string}> = ({y, h = 130, move = 0, color = '#3B3B58', rail = '#8C8CB8'}) => (
  <g><rect x={-20} y={y} width={1120} height={h} fill={color} {...o} strokeWidth={11} /><rect x={-20} y={y} width={1120} height={14} fill={rail} />
    {Array.from({length: 9}, (_, i) => <rect key={i} x={((i * 160 - move) % 1440 + 1440) % 1440 - 180} y={y + h * 0.5} width={86} height={14} rx={6} fill={YEL} />)}</g>
);

/** Speech bubble with its tail pointing at (tx, ty). */
export const Bubble: React.FC<{x: number; y: number; w: number; h: number; tx: number; ty: number; k?: number; lines: string[]; size?: number; bg?: string}> = ({x, y, w, h, tx, ty, k = 1, lines, size = 62, bg = '#fff'}) => k < 0.03 ? null : (
  <g transform={`translate(${tx} ${ty}) scale(${k}) translate(${-tx} ${-ty})`} strokeLinejoin="round">
    <path d={`M ${x + w * 0.38} ${y + h - 6} L ${tx} ${ty} L ${x + w * 0.6} ${y + h - 6}`} fill={bg} stroke={INK} strokeWidth={10} /><rect x={x} y={y} width={w} height={h} rx={44} fill={bg} stroke={INK} strokeWidth={10} /><path d={`M ${x + w * 0.38 + 4} ${y + h - 14} H ${x + w * 0.6 - 4}`} stroke={bg} strokeWidth={26} />
    {lines.map((t, i) => <text key={i} x={x + w / 2} y={y + h / 2 + (i - (lines.length - 1) / 2) * size * 1.02 + size * 0.34} textAnchor="middle" fontFamily="B8" fontSize={size} fill={INK}>{t}</text>)}
  </g>
);

/** Roadside sign on a post; (x, y) = foot. */
export const RoadSign: React.FC<{x: number; y: number; w: number; h: number; post?: number; bg?: string; children?: React.ReactNode}> = ({x, y, w, h, post = 160, bg = '#1E8F5E', children}) => (
  <g transform={`translate(${x} ${y})`}><rect x={-12} y={-post - 20} width={24} height={post + 20} fill="#C5CCE0" {...o} strokeWidth={7} /><rect x={-w / 2} y={-post - h} width={w} height={h} rx={22} fill={bg} {...o} strokeWidth={11} /><rect x={-w / 2 + 14} y={-post - h + 14} width={w - 28} height={h - 28} rx={14} fill="none" stroke="#fff" strokeWidth={6} /><g transform={`translate(0 ${-post - h / 2})`}>{children}</g></g>
);

/** Round planet with bands or craters. */
export const Planet: React.FC<{x: number; y: number; r: number; c: string; d: string; kind?: 'moon' | 'gas'; id: string}> = ({x, y, r, c, d, kind = 'moon', id}) => (
  <g transform={`translate(${x} ${y})`}><clipPath id={'pl' + id}><circle r={r} /></clipPath><circle r={r} fill={c} />
    <g clipPath={`url(#pl${id})`}>{kind === 'moon' ? Array.from({length: 11}, (_, i) => { const a = random(id + 'a' + i) * 6.28, q = Math.sqrt(random(id + 'q' + i)) * r * 0.86, z = r * (0.06 + 0.12 * random(id + 'z' + i)); return <g key={i} transform={`translate(${Math.cos(a) * q} ${Math.sin(a) * q})`}><circle r={z} fill={d} /><path d={`M ${-z} 0 A ${z} ${z} 0 0 1 ${z} 0`} fill="none" stroke={INK} strokeWidth={4} opacity={0.4} /></g>; })
      : [-0.55, -0.1, 0.42].map((q, i) => <path key={i} d={`M ${-r} ${q * r} q ${r / 2} ${r * 0.09} ${r} 0 t ${r} 0`} stroke={d} strokeWidth={r * (0.1 + i * 0.03)} fill="none" />)}<circle cx={-r * 0.42} cy={-r * 0.34} r={r * 1.28} fill="none" stroke="#000" strokeOpacity={0.2} strokeWidth={r * 0.6} /></g>
    <circle r={r} fill="none" stroke={INK} strokeWidth={11} /></g>
);
