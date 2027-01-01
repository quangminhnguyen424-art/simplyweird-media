/** Reusable flat characters and props for classic Shorts (Jan 2027): a poseable person (two-bone arms and legs), pickup truck, cat, phone. Draw inside an <svg>. */
import React from 'react';
import {INK} from './kit';

export const stroke = {stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
export type P2 = [number, number];
/** Middle joint of a two-bone limb; bend = +1 or -1 picks the side. */
export const joint = (a: P2, b: P2, len: number, bend: number): P2 => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.max(1, Math.hypot(dx, dy)); const h = Math.sqrt(Math.max(0, len * len - (d / 2) ** 2));
  return [(a[0] + b[0]) / 2 - (dy / d) * h * bend, (a[1] + b[1]) / 2 + (dx / d) * h * bend];
};
const Limb: React.FC<{p: P2[]; w: number; c: string}> = ({p, w, c}) => { const d = 'M ' + p.map((q) => q.join(' ')).join(' L '); return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + 18} /><path d={d} stroke={c} strokeWidth={w} /></g>; };

export type Mood = 'strain' | 'happy' | 'shock' | 'calm' | 'cold' | 'suspect';
/** (x, y) is the hip. Hands and feet are relative to the hip, unrotated. Faces right unless flip. */
export const Person: React.FC<{x: number; y: number; s?: number; lean?: number; hands: [P2, P2]; feet: [P2, P2]; shirt?: string; pants?: string; skin?: string; hair?: string; long?: boolean; blow?: number; mood?: Mood; flip?: boolean; f?: number; bend?: [number, number]; knee?: [number, number]; headTilt?: number; hold?: React.ReactNode; noLegs?: boolean}> = ({x, y, s = 1, lean = 0, hands, feet, shirt = '#FF5C8A', pants = '#34407F', skin = '#F2B48F', hair = '#5A3420', long, blow = 0, mood = 'calm', flip, f = 0, bend = [-1, -1], knee = [-1, -1], headTilt = 0, hold, noLegs}) => {
  const r = (lean * Math.PI) / 180; const rot = (p: P2): P2 => [p[0] * Math.cos(r) - p[1] * Math.sin(r), p[0] * Math.sin(r) + p[1] * Math.cos(r)];
  const sh = rot([0, -165]), hd = rot([0, -268]); const blink = f % 96 < 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Limb p={[[sh[0], sh[1] + 8], joint(sh, hands[1], 112, bend[1]), hands[1]]} w={34} c={shirt} /><circle cx={hands[1][0]} cy={hands[1][1]} r={25} fill={skin} {...stroke} />
      {!noLegs && [1, 0].map((i) => <g key={i}><Limb p={[[i ? 16 : -14, 0], joint([i ? 16 : -14, 0], feet[i], 112, knee[i]), feet[i]]} w={44} c={pants} /><path d={`M ${feet[i][0] - 26} ${feet[i][1] + 26} q 0 -44 32 -44 q 50 6 56 44 Z`} fill="#fff" {...stroke} /></g>)}
      <g transform={`rotate(${lean})`}><path d="M -62 8 Q -72 -120 -58 -168 Q -40 -196 0 -196 Q 40 -196 58 -168 Q 72 -120 62 8 Q 0 34 -62 8 Z" fill={shirt} {...stroke} /><path d="M 34 -160 Q 48 -90 40 -10" stroke="#00000026" strokeWidth={16} fill="none" strokeLinecap="round" /></g>
      <g transform={`translate(${hd[0]} ${hd[1]}) rotate(${lean * 0.6 + headTilt})`}>
        {long && <path d={`M -60 -30 Q ${-120 - blow * 90} ${20 - blow * 40} ${-84 - blow * 150} ${110 - blow * 120 + Math.sin(f / 2) * 14 * blow} Q -40 90 -10 60 Z`} fill={hair} {...stroke} />}
        <rect x={-22} y={44} width={44} height={44} fill={skin} {...stroke} /><circle r={74} fill={skin} {...stroke} /><circle cx={-58} cy={12} r={18} fill={skin} {...stroke} />
        <path d={blow > 0 ? `M -74 -2 Q -90 -70 ${-60 - blow * 60} ${-90 + Math.sin(f / 2) * 10} Q ${-30 - blow * 50} -92 ${-10 - blow * 50} ${-116 + Math.sin(f / 2.4) * 10} Q 30 -96 66 -44 Q 10 -50 -40 -26 Q -52 -20 -54 0 Z` : 'M -76 4 Q -92 -76 -20 -92 Q 60 -104 76 -30 Q 30 -30 4 -50 Q -20 -22 -50 -22 Q -54 -10 -54 4 Z'} fill={hair} {...stroke} />
        {mood === 'strain' ? <g fill="none" {...stroke} strokeWidth={8}><path d="M 2 -14 L 22 -2 L 2 8" /><path d="M 64 -14 L 46 -2 L 62 8" /><rect x={8} y={26} width={46} height={20} rx={8} fill="#fff" /><path d="M 24 26 V 46 M 39 26 V 46" strokeWidth={4} /></g>
          : <g><circle cx={16} cy={-2} r={mood === 'shock' ? 17 : 9} fill={mood === 'shock' ? '#fff' : INK} stroke={INK} strokeWidth={6} /><circle cx={52} cy={-2} r={mood === 'shock' ? 15 : 9} fill={mood === 'shock' ? '#fff' : INK} stroke={INK} strokeWidth={6} />{mood === 'shock' && <g fill={INK}><circle cx={19} cy={0} r={6} /><circle cx={54} cy={0} r={6} /></g>}{blink && mood !== 'shock' && <g stroke={skin} strokeWidth={12}><path d="M 4 -7 H 62" /></g>}
            {mood === 'suspect' && <path d="M -2 -28 L 28 -18 M 42 -20 L 68 -34" {...stroke} strokeWidth={8} fill="none" />}
            <path d={{happy: 'M 14 26 Q 36 54 58 24 Z', shock: 'M 24 40 q 12 -20 24 0 q -12 26 -24 0 Z', calm: 'M 20 32 Q 36 40 54 30', cold: 'M 14 34 q 8 -10 14 0 t 14 0 t 14 0', suspect: 'M 22 36 L 54 30'}[mood as 'happy']} fill={mood === 'happy' || mood === 'shock' ? '#7A1F35' : 'none'} {...stroke} strokeWidth={7} /></g>}
        {mood === 'strain' && [0, 1, 2].map((i) => { const t = ((f + i * 9) % 27) / 27; return <path key={i} d="M 0 -16 Q 13 4 0 12 Q -13 4 0 -16 Z" fill="#BFF1FF" stroke={INK} strokeWidth={5} opacity={1 - t} transform={`translate(${-60 - t * 60 + i * 40} ${-96 - Math.sin(t * 3) * 40})`} />; })}
      </g>
      {hold && <g transform={`translate(${hands[0][0]} ${hands[0][1]})`}>{hold}</g>}
      <Limb p={[sh, joint(sh, hands[0], 112, bend[0]), hands[0]]} w={34} c={shirt} /><circle cx={hands[0][0]} cy={hands[0][1]} r={25} fill={skin} {...stroke} />
    </g>
  );
};

/** Pickup truck, 520 wide, wheels on y = 0, faces right. ghost = made of air. */
export const Pickup: React.FC<{c?: string; spin?: number; ghost?: boolean}> = ({c = '#FF4D4D', spin = 0, ghost}) => {
  const st = ghost ? {...stroke, stroke: '#ffffff', strokeDasharray: '24 16'} : stroke; const fill = (k: string) => (ghost ? '#ffffff44' : k);
  return (
    <g transform="translate(-260 0)">
      <path d="M 14 -62 V -138 H 210 L 232 -222 Q 236 -236 252 -236 H 350 Q 366 -236 376 -220 L 414 -146 L 490 -130 Q 508 -124 508 -104 V -52 H 14 Z" fill={fill(c)} {...st} />
      {!ghost && <path d="M 14 -92 H 506" stroke="#ffffff66" strokeWidth={10} />}
      <path d="M 256 -146 L 268 -204 H 340 L 372 -146 Z" fill={fill('#BFE9FF')} {...st} /><path d="M 314 -204 V -146" {...st} />
      {!ghost && <><path d="M 232 -140 V -62 M 390 -140 V -62" {...stroke} strokeWidth={6} /><rect x={478} y={-116} width={30} height={26} rx={8} fill="#FFE27A" {...stroke} strokeWidth={6} /><rect x={8} y={-116} width={20} height={26} rx={6} fill="#FF9A9A" {...stroke} strokeWidth={6} /></>}
      {[116, 408].map((x) => <g key={x} transform={`translate(${x} -46) rotate(${spin})`}><circle r={50} fill={fill('#2B2B40')} {...st} /><circle r={23} fill={fill('#D7DEEE')} {...st} />{!ghost && [0, 60, 120].map((a) => <path key={a} d="M -20 0 H 20" transform={`rotate(${a})`} stroke={INK} strokeWidth={5} />)}</g>)}
    </g>
  );
};

/** Sitting cat, about 200 wide, bottom on y = 0. */
export const Cat: React.FC<{c?: string; f?: number}> = ({c = '#FF9F45', f = 0}) => (
  <g>
    <path d={`M 70 -30 Q ${150 + Math.sin(f / 7) * 16} -30 ${130 + Math.sin(f / 7) * 22} -130`} fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" /><path d={`M 70 -30 Q ${150 + Math.sin(f / 7) * 16} -30 ${130 + Math.sin(f / 7) * 22} -130`} fill="none" stroke={c} strokeWidth={28} strokeLinecap="round" />
    <path d="M -84 0 Q -100 -130 0 -150 Q 100 -130 84 0 Z" fill={c} {...stroke} /><path d="M -40 0 Q -46 -80 0 -90 Q 46 -80 40 0 Z" fill="#FFE7C7" />
    <path d="M -84 -170 L -80 -268 L -34 -226 H 34 L 80 -268 L 84 -170 Q 70 -106 0 -106 Q -70 -106 -84 -170 Z" fill={c} {...stroke} />
    {f % 80 < 5 ? <path d="M -46 -172 H -22 M 22 -172 H 46" {...stroke} /> : <><circle cx={-34} cy={-172} r={11} fill={INK} /><circle cx={34} cy={-172} r={11} fill={INK} /></>}
    <path d="M -9 -150 H 9 L 0 -140 Z" fill="#FF5C8A" stroke={INK} strokeWidth={5} /><path d="M 0 -138 Q -14 -122 -26 -134 M 0 -138 Q 14 -122 26 -134 M -60 -152 L -104 -160 M -60 -140 L -102 -136 M 60 -152 L 104 -160 M 60 -140 L 102 -136" fill="none" {...stroke} strokeWidth={6} />
  </g>
);

/** Phone, w by h, centred; children are drawn in a 0..w, 0..h box clipped to the screen. */
export const PhoneBody: React.FC<{w: number; h: number; id: string; c?: string; screen?: string; children?: React.ReactNode}> = ({w, h, id, c = '#2B2B48', screen = '#F4F7FF', children}) => (
  <g transform={`translate(${-w / 2} ${-h / 2})`}>
    <rect x={-22} y={-22} width={w + 44} height={h + 44} rx={w * 0.15} fill={c} {...stroke} strokeWidth={12} /><rect x={w + 20} y={h * 0.2} width={14} height={h * 0.13} rx={6} fill={c} {...stroke} strokeWidth={6} />
    <clipPath id={id}><rect width={w} height={h} rx={w * 0.1} /></clipPath><g clipPath={`url(#${id})`}><rect width={w} height={h} fill={screen} />{children}</g><rect width={w} height={h} rx={w * 0.1} fill="none" stroke="#00000055" strokeWidth={5} />
  </g>
);
