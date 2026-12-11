import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring, random} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, clamp, ease, Slam, Pill, Huh, Count, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = "why elevators don't fall";
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const STEEL = '#C7D0E0', STEEL2 = '#9AA6BD', DARK = '#5A6275', WOOD = '#B5763A', WOOD2 = '#8A5426', GREEN = '#5BC27A', PURPLE = '#9B5CFF', OIL = '#F2B134';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 120, size = 96, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, left: 40, right: 40, textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

const Year: React.FC<{to: number; from: number; at: number; len: number}> = ({to, from, at, len}) => {
  const f = useCurrentFrame();
  return <>{Math.round(interpolate(f, [at, at + len], [from, to], {...clamp, easing: ease}))}</>;
};

/* ---------- shared drawings ---------- */

/** Guide rail, x = centre, optional saw teeth on one side (dir 1 = teeth point right, -1 = left). */
const Rail: React.FC<{x: number; y0?: number; y1?: number; teeth?: number; color?: string}> = ({x, y0 = 0, y1 = 1420, teeth = 0, color = DARK}) => {
  let d = '';
  if (teeth) {
    const edge = x + teeth * 18;
    for (let y = y0; y < y1; y += 46) d += `M ${edge} ${y} L ${edge + teeth * 34} ${y + 38} L ${edge} ${y + 46} `;
  }
  return (
    <g>
      <rect x={x - 18} y={y0} width={36} height={y1 - y0} fill={color} stroke={INK} strokeWidth={7} />
      {teeth !== 0 && <path d={d} fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />}
    </g>
  );
};

/** A flat person, feet at (x, y). */
const Person: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = PINK, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-26} y={-110} width={52} height={80} rx={24} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-20} y={-36} width={16} height={36} rx={6} fill={INK} />
    <rect x={4} y={-36} width={16} height={36} rx={6} fill={INK} />
    <circle cx={0} cy={-136} r={26} fill="#F5C8A0" stroke={INK} strokeWidth={6} />
  </g>
);

/** Modern elevator car; (x, y) = top centre. open = no doors, show people inside. */
const Car: React.FC<{x: number; y: number; w?: number; h?: number; open?: boolean; people?: number[]; label?: string}> = ({x, y, w = 400, h = 480, open = false, people = [], label = '▲'}) => (
  <g transform={`translate(${x - w / 2} ${y})`}>
    <rect x={10} y={16} width={w} height={h} rx={18} fill="#0007" />
    <rect x={0} y={0} width={w} height={h} rx={18} fill={open ? '#3B4258' : STEEL} stroke={INK} strokeWidth={9} />
    {open ? (
      <g>
        {people.map((o, i) => <Person key={i} x={70 + i * ((w - 140) / Math.max(1, 3))} y={h - 24} s={0.9} c={[PINK, TEAL, ORG, SKY][i % 4]} o={o} />)}
      </g>
    ) : (
      <g>
        <rect x={30} y={70} width={w - 60} height={h - 90} rx={8} fill={STEEL2} stroke={INK} strokeWidth={7} />
        <line x1={w / 2} y1={70} x2={w / 2} y2={h - 20} stroke={INK} strokeWidth={7} />
      </g>
    )}
    <rect x={-14} y={-30} width={w + 28} height={40} rx={10} fill={DARK} stroke={INK} strokeWidth={8} />
    <rect x={w / 2 - 56} y={20} width={112} height={40} rx={8} fill={INK} />
    <text x={w / 2} y={52} fontFamily="B8" fontSize={34} fill={YEL} textAnchor="middle">{label}</text>
  </g>
);

const Spark: React.FC<{x: number; y: number; t: number; c?: string}> = ({x, y, t, c = YEL}) => {
  if (t <= 0 || t >= 1) return null;
  return (
    <g opacity={1 - t}>
      {Array.from({length: 8}).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <line key={i} x1={x + Math.cos(a) * 14} y1={y + Math.sin(a) * 14} x2={x + Math.cos(a) * (20 + t * 70)} y2={y + Math.sin(a) * (20 + t * 70)} stroke={c} strokeWidth={9} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** Leaf ("wagon") spring centred at (x, y); w = tip-to-tip width, bulge = how open. */
const LeafSpring: React.FC<{x: number; y: number; w: number; bulge: number}> = ({x, y, w, bulge}) => {
  const hw = w / 2;
  const leaf = (k: number) => `M ${-hw * k} 0 Q 0 ${-bulge * k} ${hw * k} 0`;
  const leafB = (k: number) => `M ${-hw * k} 0 Q 0 ${bulge * k} ${hw * k} 0`;
  return (
    <g transform={`translate(${x} ${y})`}>
      {[1, 0.82, 0.64].map((k) => <path key={'a' + k} d={leaf(k)} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />)}
      {[1, 0.82, 0.64].map((k) => <path key={'b' + k} d={leafB(k)} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />)}
      {[1, 0.82, 0.64].map((k) => <path key={'c' + k} d={leaf(k)} fill="none" stroke={ORG} strokeWidth={16} strokeLinecap="round" />)}
      {[1, 0.82, 0.64].map((k) => <path key={'d' + k} d={leafB(k)} fill="none" stroke={ORG} strokeWidth={16} strokeLinecap="round" />)}
      <rect x={-30} y={-bulge / 2 - 22} width={60} height={bulge + 44} rx={10} fill={DARK} stroke={INK} strokeWidth={7} />
    </g>
  );
};

/** Wooden 1850s tower: two posts with ratchet teeth on the inside + a top beam. */
const Tower: React.FC<{teeth?: boolean}> = ({teeth = true}) => (
  <g>
    <Rail x={300} y0={400} y1={1400} teeth={teeth ? 1 : 0} color={WOOD} />
    <Rail x={780} y0={400} y1={1400} teeth={teeth ? -1 : 0} color={WOOD} />
    <rect x={250} y={380} width={580} height={44} rx={10} fill={WOOD2} stroke={INK} strokeWidth={8} />
  </g>
);

/** Wooden platform; (x, y) = top centre. */
const Platform: React.FC<{x: number; y: number; w?: number; man?: boolean; wave?: number; crates?: boolean}> = ({x, y, w = 380, man = false, wave = 0, crates = false}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={0} width={w} height={34} rx={6} fill={WOOD} stroke={INK} strokeWidth={8} />
    <line x1={-w / 2 + 10} y1={0} x2={0} y2={-120} stroke={INK} strokeWidth={8} />
    <line x1={w / 2 - 10} y1={0} x2={0} y2={-120} stroke={INK} strokeWidth={8} />
    {crates && <g>
      <rect x={-150} y={-110} width={120} height={110} fill={WOOD2} stroke={INK} strokeWidth={7} />
      <rect x={-20} y={-80} width={90} height={80} fill={WOOD} stroke={INK} strokeWidth={7} />
      <path d="M -150 -110 L -30 0 M -30 -110 L -150 0" stroke={INK} strokeWidth={5} />
    </g>}
    {man && <g transform="translate(90 0)">
      <rect x={-30} y={-130} width={60} height={96} rx={20} fill={INK} stroke={INK} strokeWidth={6} />
      <rect x={-24} y={-124} width={48} height={84} rx={16} fill="#2D3550" />
      <rect x={-22} y={-36} width={18} height={36} rx={6} fill={INK} />
      <rect x={4} y={-36} width={18} height={36} rx={6} fill={INK} />
      <circle cx={0} cy={-160} r={30} fill="#F5C8A0" stroke={INK} strokeWidth={6} />
      <rect x={-26} y={-238} width={52} height={60} rx={6} fill={INK} />
      <rect x={-40} y={-184} width={80} height={12} rx={6} fill={INK} />
      <path d={`M 26 -110 L ${70 + 10 * Math.sin(wave)} ${-180 + 18 * Math.cos(wave)}`} stroke={INK} strokeWidth={16} strokeLinecap="round" />
    </g>}
  </g>
);

const Crowd: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({length: 11}).map((_, i) => {
        const x = 40 + i * 100, b = Math.sin(f / 5 + i * 1.3) * 8;
        return <g key={i}>
          <rect x={x - 40} y={1340 + b} width={80} height={90} rx={30} fill={[PINK, TEAL, ORG, SKY, PURPLE][i % 5]} stroke={INK} strokeWidth={6} />
          <circle cx={x} cy={1316 + b} r={30} fill="#F5C8A0" stroke={INK} strokeWidth={6} />
        </g>;
      })}
    </g>
  );
};

const Axe: React.FC<{x: number; y: number; rot: number}> = ({x, y, rot}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-10} y={0} width={20} height={240} rx={8} fill={WOOD} stroke={INK} strokeWidth={6} />
    <path d="M -10 10 L -90 -20 Q -110 30 -90 80 L -10 50 Z" fill={STEEL} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  </g>
);

/* ========== scenes ========== */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const cut = 14;
  const drop = interpolate(f, [cut, cut + 10], [0, 60], {...clamp}) ;
  const jolt = f > cut + 10 && f < cut + 22 ? Math.sin(f * 3) * 6 : 0;
  const carY = 560 + drop + jolt;
  const xs = [470, 498, 526, 554, 582, 610];
  const retract = interpolate(f, [cut, cut + 18], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Rail x={300} y0={330} teeth={1} />
        <Rail x={780} y0={330} teeth={-1} />
        <rect x={260} y={310} width={560} height={40} rx={10} fill={DARK} stroke={INK} strokeWidth={8} />
        {xs.map((x, i) => f < cut ? (
          <line key={i} x1={x + Math.sin(f / 4 + i) * 3} y1={350} x2={x} y2={carY - 30} stroke="#E8ECF4" strokeWidth={9} />
        ) : (
          <g key={i}>
            <line x1={x} y1={350} x2={x + Math.sin(i) * 20 * retract} y2={440 - 70 * retract} stroke="#E8ECF4" strokeWidth={9} />
            <path d={`M ${x} ${carY - 30} q ${(i - 2.5) * 30} ${-60 + 50 * retract} ${(i - 2.5) * 50} ${-80 + 140 * retract}`} fill="none" stroke="#E8ECF4" strokeWidth={9} />
          </g>
        ))}
        <Car x={540} y={carY} label="▼" />
        <Spark x={360} y={carY - 10} t={(f - cut - 8) / 16} />
        <Spark x={720} y={carY - 10} t={(f - cut - 8) / 16} />
        {f > cut + 8 && <g>
          <rect x={318} y={carY - 40} width={40} height={60} rx={6} fill={YEL} stroke={INK} strokeWidth={6} />
          <rect x={722} y={carY - 40} width={40} height={60} rx={6} fill={YEL} stroke={INK} strokeWidth={6} />
        </g>}
      </svg>
      {f < cut + 6 && <div style={{position: 'absolute', left: interpolate(f, [0, cut], [900, 500], clamp), top: 380, fontSize: 130, transform: `rotate(${Math.sin(f / 2) * 20}deg)`}}>✂️</div>}
      <Slam words={['it', "won't", 'fall']} at={4} size={140} y={130} />
      {f > 30 && <Pill text="✂️ every cable cut" x={540} y={1300} at={30} bg={RED} size={52} />}
    </AbsoluteFill>
  );
};

const Fear: React.FC = () => {
  const f = useCurrentFrame();
  const snap = 100;
  const fall = f > snap ? Math.pow(f - snap, 2) * 1.4 : 0;
  const py = 820 + fall + (f < snap ? Math.sin(f / 7) * 8 : 0);
  const fray = interpolate(f, [40, snap], [0, 1], clamp);
  const ropeX = 540;
  return (
    <AbsoluteFill>
      {f < snap ? <Big y={120} size={100}>the 1800s 🪵</Big> : <Slam words={['down', 'you', 'went']} at={snap} size={124} y={130} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={140} y={300} width={800} height={36} rx={10} fill={WOOD2} stroke={INK} strokeWidth={8} />
        <circle cx={ropeX} cy={380} r={56} fill={STEEL2} stroke={INK} strokeWidth={9} />
        <circle cx={ropeX} cy={380} r={14} fill={INK} />
        {f < snap ? (
          <g>
            <line x1={ropeX} y1={380} x2={ropeX} y2={py - 120} stroke={WOOD2} strokeWidth={16} />
            {fray > 0 && [0, 1, 2, 3].map((i) => (
              <line key={i} x1={ropeX} y1={560 + i * 8} x2={ropeX + (i % 2 ? 1 : -1) * (10 + fray * 30)} y2={548 + i * 8 - fray * 14} stroke={WOOD2} strokeWidth={6} strokeLinecap="round" opacity={fray} />
            ))}
            <circle cx={ropeX} cy={570} r={26 + 8 * Math.sin(f / 2)} fill="none" stroke={RED} strokeWidth={6} opacity={fray} />
          </g>
        ) : (
          <g>
            <line x1={ropeX} y1={380} x2={ropeX + 10} y2={560 - Math.min(140, (f - snap) * 10)} stroke={WOOD2} strokeWidth={16} />
            <line x1={ropeX} y1={py - 120} x2={ropeX - 14} y2={py - 300} stroke={WOOD2} strokeWidth={16} />
          </g>
        )}
        <Platform x={540} y={py} crates />
        <Spark x={ropeX} y={570} t={(f - snap) / 14} c={RED} />
      </svg>
      {f > 24 && f < snap && <Pill text="one rope 😬" x={790} y={600} at={24} bg={ORG} size={50} />}
      <Huh mood="shocked" x={880} y={1020} h={240} at={snap + 4} />
    </AbsoluteFill>
  );
};

const Otis: React.FC = () => {
  const f = useCurrentFrame();
  const rise = interpolate(f, [30, 140], [1180, 760], {...clamp, easing: ease});
  const swing = interpolate(f, [175, 200], [-70, 15], {...clamp, easing: ease});
  const axeIn = interpolate(f, [150, 175], [1300, 640], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 110, width: '100%', textAlign: 'center', fontFamily: 'B8', color: YEL, textShadow: OUT, lineHeight: 1}}>
        <div style={{fontSize: 140}}><Year to={1854} from={1800} at={2} len={34} /></div>
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Tower />
        <line x1={540} y1={424} x2={540} y2={rise - 120} stroke={WOOD2} strokeWidth={16} />
        <Platform x={540} y={rise} man wave={f / 4} />
        {f > 150 && <Axe x={axeIn} y={560} rot={swing} />}
        <Spark x={540} y={600} t={(f - 198) / 14} />
        <Crowd />
      </svg>
      {f > 14 && <Pill text="New York World's Fair 🎡" x={540} y={330} at={14} bg={TEAL} color={INK} size={46} />}
      {f > 60 && f < 170 && <Pill text="Elisha Otis 🎩" x={820} y={620} at={60} bg={PINK} size={46} />}
      {f > 196 && <Pill text="CUT THE ROPE 🪓" x={540} y={1180} at={196} bg={RED} size={54} />}
    </AbsoluteFill>
  );
};

const Spring: React.FC = () => {
  const f = useCurrentFrame();
  const close = f >= 100;
  const drop = interpolate(f, [4, 12], [0, 40], clamp);
  const jolt = f > 12 && f < 24 ? Math.sin(f * 3) * 5 : 0;
  const py = 760 + drop + jolt;
  const zin = spring({frame: f - 100, fps: FPS, config: {damping: 13}});
  const pull = Math.sin(f / 6) * 6;
  return (
    <AbsoluteFill>
      {!close ? <Big y={120} size={100}>it stopped! 😮</Big>
        : <Big y={120} size={96} color="#fff" at={100}>the secret: <span style={{color: YEL}}>a spring</span></Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!close ? (
          <g>
            <Tower />
            <line x1={540} y1={424} x2={548} y2={470 + f * 2} stroke={WOOD2} strokeWidth={16} />
            <Platform x={540} y={py} man wave={0.4} />
            <Spark x={318} y={py - 100} t={(f - 10) / 14} />
            <Spark x={762} y={py - 100} t={(f - 10) / 14} />
            {f > 14 && <g>
              <line x1={860} y1={py - 160} x2={860} y2={py - 120} stroke={YEL} strokeWidth={8} />
              <line x1={840} y1={py - 160} x2={880} y2={py - 160} stroke={YEL} strokeWidth={8} />
              <line x1={840} y1={py - 120} x2={880} y2={py - 120} stroke={YEL} strokeWidth={8} />
            </g>}
            <Crowd />
          </g>
        ) : (
          <g transform={`translate(540 760) scale(${zin}) translate(-540 -760)`}>
            <rect x={120} y={430} width={840} height={660} rx={40} fill="#ffffff14" stroke="#ffffff55" strokeWidth={6} />
            <line x1={540} y1={300} x2={540} y2={760} stroke={WOOD2} strokeWidth={20} />
            <polygon points={`540,${330 + pull} 505,${395 + pull} 575,${395 + pull}`} fill={YEL} stroke={INK} strokeWidth={6} />
            <LeafSpring x={540} y={790} w={520} bulge={26 + pull * 0.6} />
            <rect x={330} y={830} width={420} height={40} rx={8} fill={WOOD} stroke={INK} strokeWidth={8} />
            <line x1={540} y1={812} x2={540} y2={830} stroke={INK} strokeWidth={14} />
          </g>
        )}
      </svg>
      {f > 22 && !close && <Pill text="only a few inches 🤏" x={540} y={1180} at={22} bg={YEL} color={INK} size={50} />}
      {close && <Pill text="old wagon spring" x={540} y={1000} at={118} bg={ORG} size={50} />}
      {f > 160 && <Pill text="squeezed by the rope's pull ⬆️" x={540} y={1210} at={160} bg={TEAL} color={INK} size={44} />}
    </AbsoluteFill>
  );
};

const Ratchet: React.FC = () => {
  const f = useCurrentFrame();
  const slack = 50, pop = 66;
  const o = spring({frame: f - pop, fps: FPS, config: {damping: 7, stiffness: 180}});
  const w = 560 + 300 * o;
  const bulge = 26 + 70 * o;
  const drop = interpolate(f, [slack, pop + 6], [0, 46], clamp);
  const y = 720 + drop;
  const sway = Math.sin(f / 5) * 40;
  return (
    <AbsoluteFill>
      {f < pop ? <Big y={120} size={100} color="#fff">rope goes <span style={{color: YEL}}>slack...</span></Big>
        : <Slam words={['SNAP!']} at={pop} size={160} y={130} color={YEL} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Rail x={150} y0={300} y1={1400} teeth={1} color={WOOD} />
        <Rail x={930} y0={300} y1={1400} teeth={-1} color={WOOD} />
        {f < slack ? <line x1={540} y1={300} x2={540} y2={y - 20} stroke={WOOD2} strokeWidth={18} />
          : <path d={`M ${540 + sway} ${300 + (f - slack) * 3} Q ${600 - sway} ${(y + 300) / 2} 540 ${y - 20}`} fill="none" stroke={WOOD2} strokeWidth={18} />}
        <LeafSpring x={540} y={y} w={w} bulge={bulge} />
        <rect x={340} y={y + 50} width={400} height={40} rx={8} fill={WOOD} stroke={INK} strokeWidth={8} />
        <line x1={540} y1={y + 30} x2={540} y2={y + 50} stroke={INK} strokeWidth={14} />
        <Spark x={540 - w / 2} y={y} t={(f - pop - 6) / 16} />
        <Spark x={540 + w / 2} y={y} t={(f - pop - 6) / 16} />
      </svg>
      {f > 80 && <Pill text="CLACK 🦷" x={210} y={y - 120} at={80} bg={RED} size={46} />}
      {f > 84 && <Pill text="CLACK 🦷" x={870} y={y - 120} at={84} bg={RED} size={46} />}
      {f > 140 && <Pill text="saw-tooth rails, both sides" x={540} y={1230} at={140} bg={YEL} color={INK} size={46} />}
      <Huh mood="curious" x={540} y={1000} h={190} at={175} />
    </AbsoluteFill>
  );
};

const Cables: React.FC = () => {
  const f = useCurrentFrame();
  const xs = [450, 486, 522, 558, 594, 630];
  const one = 150;
  const bob = Math.sin(f / 9) * 6;
  const carY = 640 + bob;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Rail x={260} y0={330} />
        <Rail x={820} y0={330} />
        <rect x={220} y={310} width={640} height={40} rx={10} fill={DARK} stroke={INK} strokeWidth={8} />
        {xs.map((x, i) => {
          const p = interpolate(f, [i * 8, i * 8 + 24], [0, 1], {...clamp, easing: ease});
          const keep = i === 3;
          const fade = keep ? 1 : interpolate(f, [one + i * 4, one + i * 4 + 12], [1, 0.18], clamp);
          return <g key={i} opacity={fade}>
            <line x1={x} y1={350} x2={x} y2={350 + (carY - 380) * p} stroke={keep && f > one ? YEL : '#E8ECF4'} strokeWidth={keep && f > one ? 14 : 10} />
            {f > one + i * 4 + 10 && !keep && <text x={x} y={460 + (i % 2) * 70} fontFamily="B8" fontSize={54} fill={RED} textAnchor="middle">✕</text>}
          </g>;
        })}
        <Car x={540} y={carY} />
      </svg>
      {f < one ? <Big y={120} size={100}>4 to <Count to={8} from={4} at={20} len={50} /> cables</Big>
        : <Big y={120} size={100} at={one} color="#fff">just <span style={{color: YEL}}>ONE</span> could do it 💪</Big>}
      {f > 40 && f < one && <Pill text="steel wire rope" x={540} y={1210} at={40} bg={SKY} color={INK} size={46} />}
      {f > one + 30 && <Pill text="1 cable could hold the car 🛗" x={540} y={1210} at={one + 30} bg={YEL} color={INK} size={46} />}
      <Huh mood="explaining" x={930} y={1050} h={210} at={60} />
    </AbsoluteFill>
  );
};

const Governor: React.FC = () => {
  const f = useCurrentFrame();
  const trip = 118;
  const fling = spring({frame: f - trip, fps: FPS, config: {damping: 9}});
  const spin = f < trip ? f * f * 0.06 : trip * trip * 0.06 + (f - trip) * 14 * Math.max(0, 1 - (f - trip) / 40);
  const arm = 50 + 70 * fling;
  const stop = f >= trip + 6;
  const carY = stop ? 760 : 640 + ((f * 9) % 40);
  const clampIn = interpolate(f, [trip + 2, trip + 8], [60, 0], clamp);
  return (
    <AbsoluteFill>
      {f < trip ? <Big y={110} size={100}>too fast? 🏎️</Big> : <Slam words={['CLAMP!']} at={trip} size={150} y={120} color={YEL} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!stop && Array.from({length: 6}).map((_, i) => (
          <line key={i} x1={150 + i * 160} y1={((i * 240 - f * 30) % 1420 + 1420) % 1420} x2={150 + i * 160} y2={((i * 240 - f * 30) % 1420 + 1420) % 1420 + 120} stroke="#ffffff55" strokeWidth={8} strokeLinecap="round" />
        ))}
        <Rail x={300} y0={560} />
        <Rail x={780} y0={560} />
        <line x1={330} y1={400} x2={330} y2={1420} stroke="#E8ECF4" strokeWidth={6} strokeDasharray="22 14" strokeDashoffset={stop ? 0 : -f * 9} />
        <g transform={`translate(330 400)`}>
          <circle cx={0} cy={0} r={100} fill={STEEL2} stroke={INK} strokeWidth={10} />
          <g transform={`rotate(${spin})`}>
            {[0, 180].map((a) => (
              <g key={a} transform={`rotate(${a})`}>
                <line x1={0} y1={0} x2={arm} y2={0} stroke={INK} strokeWidth={14} strokeLinecap="round" />
                <circle cx={arm} cy={0} r={28} fill={PINK} stroke={INK} strokeWidth={7} />
              </g>
            ))}
            <line x1={-70} y1={0} x2={70} y2={0} stroke="#ffffff44" strokeWidth={4} transform="rotate(90)" />
          </g>
          <circle cx={0} cy={0} r={18} fill={INK} />
        </g>
        <Car x={540} y={carY} />
        <g transform={`translate(0 ${carY})`}>
          <path d={`M ${318 + clampIn} 420 L ${362 + clampIn} 420 L ${362 + clampIn} 480 L ${318 + clampIn} 470 Z`} fill={YEL} stroke={INK} strokeWidth={6} />
          <path d={`M ${762 - clampIn} 420 L ${718 - clampIn} 420 L ${718 - clampIn} 480 L ${762 - clampIn} 470 Z`} fill={YEL} stroke={INK} strokeWidth={6} />
        </g>
        <Spark x={300} y={carY + 450} t={(f - trip - 6) / 16} />
        <Spark x={780} y={carY + 450} t={(f - trip - 6) / 16} />
      </svg>
      {f > 30 && <Pill text="governor wheel" x={680} y={330} at={30} bg={SKY} color={INK} size={44} />}
      {f > trip && <Pill text="weights fling out 💨" x={680} y={440} at={trip} bg={PINK} size={44} />}
    </AbsoluteFill>
  );
};

const Buffer: React.FC = () => {
  const f = useCurrentFrame();
  const land = 100;
  const approach = interpolate(f, [8, land], [-300, 700], {...clamp, easing: ease});
  const squash = interpolate(f, [land - 10, land + 30], [0, 70], {...clamp, easing: ease});
  const carY = Math.min(approach, 700) + (f > land - 10 ? squash : 0) - (f > land - 10 ? 0 : 0);
  const top = 1190 + squash;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Rail x={260} y0={330} />
        <Rail x={820} y0={330} />
        <rect x={200} y={1380} width={680} height={60} fill={DARK} stroke={INK} strokeWidth={8} />
        <rect x={460} y={1230} width={160} height={150} rx={14} fill={DARK} stroke={INK} strokeWidth={8} />
        <rect x={474} y={1250 - squash * 0.4} width={132} height={120 + squash * 0.4} rx={8} fill={OIL} />
        {Array.from({length: 4}).map((_, i) => (
          <circle key={i} cx={500 + i * 26} cy={1350 - ((f * 2 + i * 30) % 90)} r={6} fill="#fff" opacity={0.6} />
        ))}
        <rect x={520} y={top} width={40} height={1240 - top + 10} fill={STEEL} stroke={INK} strokeWidth={6} />
        <rect x={470} y={top - 24} width={140} height={30} rx={8} fill={STEEL2} stroke={INK} strokeWidth={7} />
        <g transform={`translate(0 ${carY - 700})`}>
          <Car x={540} y={700} h={460} />
        </g>
      </svg>
      {f < 60 ? <Big y={120} size={96} color="#fff">at the very <span style={{color: YEL}}>bottom</span> 👇</Big>
        : <Big y={120} size={96} at={60}>giant shock absorber</Big>}
      {f > 70 && <Pill text="oil inside 🛢️" x={780} y={1260} at={70} bg={OIL} color={INK} size={44} />}
      {f > 130 && <Pill text="just in case 😅" x={540} y={470} at={130} bg={TEAL} color={INK} size={50} />}
    </AbsoluteFill>
  );
};

const Counter: React.FC = () => {
  const f = useCurrentFrame();
  const leave = 130;
  const go = interpolate(f, [leave + 30, leave + 90], [0, 1], {...clamp, easing: ease});
  const carY = 760 - 150 * go;
  const cwY = 640 + 150 * go;
  const ppl = [0, 1, 2, 3].map((i) => interpolate(f, [leave + i * 8, leave + i * 8 + 12], [1, 0], clamp));
  const tilt = Math.sin(f / 10) * 2;
  return (
    <AbsoluteFill>
      {f < leave ? <Big y={110} size={92} color="#fff">40% full = <span style={{color: YEL}}>balanced</span> ⚖️</Big>
        : <Big y={110} size={100} at={leave}>empty? it goes UP ⬆️</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`rotate(${f * (go > 0 && go < 1 ? 4 : 0.6)} 540 380)`}>
          <circle cx={540} cy={380} r={130} fill={STEEL2} stroke={INK} strokeWidth={10} />
          {[0, 60, 120].map((a) => <line key={a} x1={540} y1={380} x2={540 + 110 * Math.cos((a * Math.PI) / 180)} y2={380 + 110 * Math.sin((a * Math.PI) / 180)} stroke={INK} strokeWidth={8} />)}
          {[0, 60, 120].map((a) => <line key={'b' + a} x1={540} y1={380} x2={540 - 110 * Math.cos((a * Math.PI) / 180)} y2={380 - 110 * Math.sin((a * Math.PI) / 180)} stroke={INK} strokeWidth={8} />)}
        </g>
        <circle cx={540} cy={380} r={22} fill={INK} />
        <line x1={410} y1={380} x2={410} y2={carY - 30} stroke="#E8ECF4" strokeWidth={10} />
        <line x1={670} y1={380} x2={670} y2={cwY} stroke="#E8ECF4" strokeWidth={10} />
        <path d="M 410 380 A 130 130 0 0 1 670 380" fill="none" stroke="#E8ECF4" strokeWidth={10} />
        <g transform={`rotate(${go === 0 ? tilt : 0} 330 ${carY})`}>
          <Car x={330} y={carY} w={360} h={440} open people={ppl} />
        </g>
        <g transform={`translate(670 ${cwY})`}>
          {Array.from({length: 7}).map((_, i) => <rect key={i} x={-60} y={i * 62} width={120} height={56} rx={8} fill={i % 2 ? '#6C7389' : DARK} stroke={INK} strokeWidth={7} />)}
        </g>
      </svg>
      <Pill text="counterweight" x={880} y={cwY + 200} at={24} bg={PURPLE} size={42} />
      {f > leave + 90 && <Pill text="heavier side wins 🤯" x={540} y={1260} at={leave + 90} bg={YEL} color={INK} size={50} />}
      <Huh mood="shocked" x={150} y={1200} h={180} at={leave + 70} />
    </AbsoluteFill>
  );
};

const Chicago: React.FC = () => {
  const f = useCurrentFrame();
  const snapAt = 34, slideEnd = 170;
  const p = interpolate(f, [snapAt + 6, slideEnd], [0, 1], {...clamp, easing: ease});
  const top = 340, bottom = 1330;
  const floorY = (fl: number) => bottom - ((fl - 1) / 99) * (bottom - top);
  const carY = floorY(95) + (floorY(11) - floorY(95)) * p;
  const floor = Math.round(95 - 84 * p);
  const bounce = f > slideEnd && f < slideEnd + 14 ? Math.sin((f - slideEnd) * 1.4) * 8 : 0;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 110, width: '100%', textAlign: 'center', fontFamily: 'B8', color: YEL, textShadow: OUT, lineHeight: 1}}>
        <div style={{fontSize: 120}}><Year to={2018} from={1990} at={0} len={26} /> <span style={{color: '#fff', fontSize: 80}}>Chicago 🏙️</span></div>
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={250} y={300} width={460} height={1120} fill="#2B3352" stroke={INK} strokeWidth={10} />
        <path d="M 330 300 L 360 250 L 600 250 L 630 300 Z" fill="#2B3352" stroke={INK} strokeWidth={8} />
        <line x1={420} y1={250} x2={420} y2={180} stroke={INK} strokeWidth={10} />
        <line x1={540} y1={250} x2={540} y2={180} stroke={INK} strokeWidth={10} />
        {Array.from({length: 26}).map((_, r) => [0, 1, 2, 3].map((c) => (
          <rect key={r + '-' + c} x={c < 2 ? 274 + c * 50 : 560 + (c - 2) * 66} y={320 + r * 42} width={32} height={22} rx={3} fill={random('w' + r + c) > 0.4 ? '#FFD23F88' : '#ffffff22'} />
        )))}
        <rect x={400} y={310} width={140} height={1100} fill="#151A2E" stroke={INK} strokeWidth={6} />
        {f < snapAt ? <line x1={470} y1={310} x2={470} y2={carY} stroke="#E8ECF4" strokeWidth={6} />
          : <line x1={470} y1={310} x2={470 + 10} y2={Math.max(320, carY - 200 - (f - snapAt) * 6)} stroke="#E8ECF4" strokeWidth={6} />}
        <Spark x={470} y={floorY(95) - 60} t={(f - snapAt) / 14} c={RED} />
        <g transform={`translate(470 ${carY + bounce})`}>
          <rect x={-50} y={0} width={100} height={84} rx={8} fill={STEEL} stroke={INK} strokeWidth={6} />
          <line x1={0} y1={10} x2={0} y2={78} stroke={INK} strokeWidth={4} />
        </g>
        {f > slideEnd && <g transform={`translate(0 ${carY})`}>
          <rect x={404} y={20} width={16} height={40} fill={YEL} stroke={INK} strokeWidth={4} />
          <rect x={520} y={20} width={16} height={40} fill={YEL} stroke={INK} strokeWidth={4} />
        </g>}
      </svg>
      <div style={{position: 'absolute', left: 760, top: 620, width: 280, height: 260, background: INK, borderRadius: 26, border: '8px solid #fff', boxShadow: OUT, textAlign: 'center', fontFamily: 'B8', color: f > slideEnd ? TEAL : RED}}>
        <div style={{fontSize: 40, color: '#fff', marginTop: 16}}>floor</div>
        <div style={{fontSize: 130, lineHeight: 1}}>{floor}</div>
      </div>
      {f > snapAt && f < slideEnd && <Pill text="cable snaps 💥" x={860} y={540} at={snapAt} bg={RED} size={44} />}
      {f > 60 && <Pill text="84 floors ⬇️" x={890} y={980} at={60} bg={ORG} size={46} />}
      {f > 220 && <Pill text="0 hospital trips ✅" x={540} y={1250} at={220} bg={GREEN} color={INK} size={52} />}
    </AbsoluteFill>
  );
};

const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const s = spring({frame: f - 2, fps: FPS, config: {damping: 11}});
  const pulse = 1 + 0.08 * Math.sin(f / 3);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 110, left: 140, width: 800, height: 400, background: '#3B4258', borderRadius: 40, border: `8px solid ${INK}`, boxShadow: OUT, transform: `scale(${s})`, textAlign: 'center'}}>
        <div style={{fontFamily: 'B8', fontSize: 64, color: YEL, marginTop: 18, textShadow: OUT}}>next: does this work? 🤔</div>
        <div style={{display: 'flex', justifyContent: 'center', gap: 70, marginTop: 34}}>
          <div style={{width: 170, height: 170, borderRadius: 99, background: STEEL, border: `8px solid ${INK}`, fontFamily: 'B8', fontSize: 70, lineHeight: '165px', color: INK}}>◀▶</div>
          <div style={{width: 170, height: 170, borderRadius: 99, background: YEL, border: `8px solid ${INK}`, fontFamily: 'B8', fontSize: 70, lineHeight: '165px', color: INK, transform: `scale(${pulse})`, boxShadow: `0 0 ${30 + 20 * Math.sin(f / 3)}px ${YEL}`}}>▶◀</div>
        </div>
      </div>
      <CTA />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: RED}, fear: {C: Fear, hue: ORG}, otis: {C: Otis, hue: TEAL}, spring: {C: Spring, hue: YEL},
  ratchet: {C: Ratchet, hue: PINK}, cables: {C: Cables, hue: SKY}, governor: {C: Governor, hue: PURPLE}, buffer: {C: Buffer, hue: GREEN},
  counter: {C: Counter, hue: YEL}, chicago: {C: Chicago, hue: SKY}, cta: {C: Ask, hue: PINK},
};
