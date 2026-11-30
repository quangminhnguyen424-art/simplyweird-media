import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring, random} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'why do onions make you cry?';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const ONI = '#B5539C', ONI2 = '#D982C2', SKIN = '#F2E3C6', LEAF = '#5DBB63', SUL = '#FFD23F', ENZ = TEAL, ACID = '#9BE15D', VIL = '#8E44AD', WATER = '#4FA8FF', STEEL = '#C9D3DD';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 140, size = 100, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

/* ---------- drawings (use inside <svg>) ---------- */

/** Whole red onion, centred on x,y. */
const Onion: React.FC<{x: number; y: number; s?: number; face?: 'happy' | 'angry' | 'none'; rot?: number}> = ({x, y, s = 1, face = 'happy', rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 0 -175 C 10 -215 30 -235 50 -255" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M 0 -175 C 10 -215 30 -235 50 -255" stroke={LEAF} strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M 0 -175 C -15 -205 -40 -220 -60 -225" stroke={INK} strokeWidth={20} fill="none" strokeLinecap="round" />
    <path d="M 0 -175 C -15 -205 -40 -220 -60 -225" stroke={LEAF} strokeWidth={8} fill="none" strokeLinecap="round" />
    {[-40, -15, 15, 40].map((rx) => <line key={rx} x1={rx * 0.6} y1={165} x2={rx} y2={205} stroke={SKIN} strokeWidth={8} strokeLinecap="round" />)}
    <path d="M 0 -180 C 70 -120 165 -70 165 35 C 165 135 90 178 0 178 C -90 178 -165 135 -165 35 C -165 -70 -70 -120 0 -180 Z" fill={ONI} stroke={INK} strokeWidth={11} />
    <path d="M 0 -165 C 50 -100 95 -20 80 170" stroke={ONI2} strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M 0 -165 C -50 -100 -95 -20 -80 170" stroke={ONI2} strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M 0 -165 L 0 175" stroke={ONI2} strokeWidth={7} fill="none" />
    <ellipse cx={-90} cy={-20} rx={18} ry={40} fill="#fff" opacity={0.35} transform="rotate(20 -90 -20)" />
    {face === 'happy' && <><circle cx={-45} cy={40} r={13} fill={INK} /><circle cx={45} cy={40} r={13} fill={INK} /><path d="M -30 85 Q 0 110 30 85" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" /></>}
    {face === 'angry' && <><path d="M -75 10 L -25 30" stroke={INK} strokeWidth={10} strokeLinecap="round" /><path d="M 75 10 L 25 30" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <circle cx={-45} cy={48} r={12} fill={INK} /><circle cx={45} cy={48} r={12} fill={INK} /><path d="M -30 100 Q 0 80 30 100" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" /></>}
  </g>
);

/** Sulfur ball. */
const S: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 30}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={SUL} stroke={INK} strokeWidth={7} />
    <text y={r * 0.38} textAnchor="middle" fontFamily="B8" fontSize={r * 1.1} fill={INK}>S</text>
  </g>
);

/** Enzyme: a teal chomper. open 0..1 */
const Chomper: React.FC<{x: number; y: number; open?: number; s?: number; flip?: boolean; color?: string}> = ({x, y, open = 0.5, s = 1, flip, color = ENZ}) => {
  const a = 8 + open * 38;
  const r = (a * Math.PI) / 180;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d={`M 0 0 L ${46 * Math.cos(r)} ${-46 * Math.sin(r)} A 46 46 0 1 0 ${46 * Math.cos(r)} ${46 * Math.sin(r)} Z`} fill={color} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <circle cx={8} cy={-24} r={6} fill={INK} />
    </g>
  );
};

/** Wobbly unstable acid blob. */
const Blob: React.FC<{x: number; y: number; r?: number; seed?: number; color?: string}> = ({x, y, r = 34, seed = 0, color = ACID}) => {
  const f = useCurrentFrame();
  const pts = Array.from({length: 8}).map((_, k) => {
    const a = (Math.PI * 2 * k) / 8;
    const rr = r * (1 + 0.18 * Math.sin(f / 3 + k * 1.7 + seed));
    return [Math.cos(a) * rr, Math.sin(a) * rr];
  });
  const d = pts.map((p, i) => {
    const n = pts[(i + 1) % 8];
    const mx = (p[0] + n[0]) / 2, my = (p[1] + n[1]) / 2;
    return `${i === 0 ? `M ${(pts[7][0] + p[0]) / 2} ${(pts[7][1] + p[1]) / 2} ` : ''}Q ${p[0]} ${p[1]} ${mx} ${my}`;
  }).join(' ');
  return <g transform={`translate(${x} ${y})`}><path d={d + ' Z'} fill={color} stroke={INK} strokeWidth={7} /><circle cx={-r * 0.3} cy={-r * 0.3} r={r * 0.18} fill="#fff" opacity={0.6} /></g>;
};

/** The villain molecule: purple, mustache, angry brows. */
const Villain: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <line x1={-70} y1={0} x2={70} y2={0} stroke={INK} strokeWidth={12} />
    <circle cx={-80} cy={0} r={28} fill={SUL} stroke={INK} strokeWidth={7} />
    <circle cx={80} cy={0} r={24} fill={RED} stroke={INK} strokeWidth={7} />
    <circle r={58} fill={VIL} stroke={INK} strokeWidth={9} />
    <path d="M -38 -18 L -10 -6" stroke={INK} strokeWidth={8} strokeLinecap="round" /><path d="M 38 -18 L 10 -6" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <circle cx={-20} cy={6} r={8} fill="#fff" /><circle cx={20} cy={6} r={8} fill="#fff" />
    <path d="M -34 30 Q -18 18 0 28 Q 18 18 34 30 Q 18 40 0 34 Q -18 40 -34 30 Z" fill={INK} />
  </g>
);

/** Kitchen knife pointing right. sharp=true thin blade. */
const Knife: React.FC<{x: number; y: number; s?: number; rot?: number; dull?: boolean}> = ({x, y, s = 1, rot = 0, dull}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-230} y={-26} width={150} height={52} rx={18} fill="#6B3E26" stroke={INK} strokeWidth={9} />
    <circle cx={-195} cy={0} r={7} fill={STEEL} /><circle cx={-120} cy={0} r={7} fill={STEEL} />
    {dull
      ? <path d="M -80 -38 L 200 -38 Q 230 -38 230 -8 L 230 40 L -80 40 Z" fill="#8E99A4" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      : <path d="M -80 -38 L 160 -38 Q 230 -30 250 30 L -80 30 Z" fill={STEEL} stroke={INK} strokeWidth={9} strokeLinejoin="round" />}
    {!dull && <path d="M -60 14 L 210 14" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.8} />}
    {dull && [0, 70, 140].map((cx) => <path key={cx} d={`M ${cx} 40 l 14 -14 l 14 14`} fill={INK} />)}
  </g>
);

/** Big cartoon eye, centred. red 0..1 */
const Eye: React.FC<{x: number; y: number; s?: number; red?: number; look?: number}> = ({x, y, s = 1, red = 0, look = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -300 0 Q 0 -230 300 0 Q 0 230 -300 0 Z" fill="#fff" stroke={INK} strokeWidth={14} />
    <path d="M -300 0 Q 0 -230 300 0 Q 0 230 -300 0 Z" fill={RED} opacity={red * 0.35} />
    {[-120, -40, 50, 130].map((vx, i) => <path key={i} d={`M ${vx} ${i % 2 ? 90 : -90} q 20 ${i % 2 ? -20 : 20} 40 ${i % 2 ? -10 : 10}`} stroke={RED} strokeWidth={5} fill="none" opacity={red} />)}
    <circle cx={look * 40} cy={0} r={95} fill="#6BA3E8" stroke={INK} strokeWidth={10} />
    <circle cx={look * 40} cy={0} r={45} fill={INK} />
    <circle cx={look * 40 - 28} cy={-30} r={18} fill="#fff" />
  </g>
);

/** Onion cut in half, flat face up, centred on x,y. */
const HalfOnion: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -170 0 A 170 140 0 0 0 170 0 Z" fill={ONI} stroke={INK} strokeWidth={11} />
    <ellipse cx={0} cy={0} rx={170} ry={34} fill="#F6E6F2" stroke={INK} strokeWidth={9} />
    {[130, 95, 60, 28].map((r) => <ellipse key={r} cx={0} cy={0} rx={r} ry={r * 0.2} fill="none" stroke={ONI2} strokeWidth={5} />)}
  </g>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const pop = spring({frame: f - 4, fps: FPS, config: {damping: 9}});
  const glass = interpolate(f, [120, 165], [0, 1], {...clamp, easing: ease});
  const gx = interpolate(glass, [0, 1], [900, 580]), gy = interpolate(glass, [0, 1], [1250, 800]);
  const wob = Math.sin(f / 7) * 4;
  return (
    <AbsoluteFill>
      {f < 120
        ? <Slam words={['ONIONS', '=', '😭']} at={0} y={150} size={140} gap={8} />
        : <Big y={150} size={86} at={120} color="#fff">uncut onion = <span style={{color: YEL}}>0</span> tear stuff</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 820) scale(${pop}) translate(-540 -820)`}>
          <Onion x={540} y={820} s={1.55} rot={wob} />
        </g>
        {glass > 0 && <g transform={`translate(${gx} ${gy})`} opacity={glass}>
          <line x1={90} y1={90} x2={200} y2={200} stroke={INK} strokeWidth={40} strokeLinecap="round" />
          <line x1={90} y1={90} x2={200} y2={200} stroke={ORG} strokeWidth={24} strokeLinecap="round" />
          <circle r={140} fill={CREAM} stroke={INK} strokeWidth={16} />
          <text y={55} textAnchor="middle" fontFamily="B8" fontSize={170} fill={INK}>{f > 175 ? '0' : '?'}</text>
        </g>}
      </svg>
      {f < 130 && <Pill text="grown adults crying" x={540} y={1300} at={40} bg={PINK} size={46} />}
      {f >= 170 && <Pill text="zero. nada. 🤯" x={540} y={1300} at={175} bg={YEL} color={INK} size={50} />}
      <Huh mood="shocked" x={160} y={1060} h={240} at={60} />
    </AbsoluteFill>
  );
};

const Bags: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [0, 60], [0, 1], {...clamp, easing: ease});
  const house = spring({frame: f - 45, fps: FPS, config: {damping: 11}});
  return (
    <AbsoluteFill>
      <Big y={140} size={92} at={0}>1 cell = <span style={{color: '#fff'}}>2 rooms</span> 🏠</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* tiny onion that zooms away */}
        <g opacity={1 - zoom}><Onion x={540} y={800} s={0.9 + zoom * 2} face="none" /></g>
        <g transform={`translate(540 850) scale(${house}) translate(-540 -850)`}>
          <polygon points="150,560 540,330 930,560" fill={ORG} stroke={INK} strokeWidth={12} strokeLinejoin="round" />
          <rect x={170} y={560} width={740} height={560} rx={20} fill={SKIN} stroke={INK} strokeWidth={12} />
          <rect x={525} y={560} width={30} height={560} fill={ONI} stroke={INK} strokeWidth={8} />
          {/* left room: sulfur */}
          {Array.from({length: 7}).map((_, i) => {
            const x = 250 + (i % 3) * 95 + Math.sin(f / 9 + i) * 14;
            const y = 680 + Math.floor(i / 3) * 140 + Math.cos(f / 8 + i * 2) * 14;
            return <S key={i} x={x} y={y} r={32} />;
          })}
          {/* right room: enzymes */}
          {Array.from({length: 4}).map((_, i) => {
            const x = 670 + (i % 2) * 140 + Math.sin(f / 11 + i) * 18;
            const y = 720 + Math.floor(i / 2) * 200 + Math.cos(f / 10 + i) * 12;
            return <Chomper key={i} x={x} y={y} open={(Math.sin(f / 4 + i) + 1) / 2} s={1.1} flip={i % 2 === 1} />;
          })}
          {/* lock on the wall */}
          <g transform="translate(540 840)">
            <path d="M -24 -10 L -24 -40 Q 0 -70 24 -40 L 24 -10" stroke={INK} strokeWidth={10} fill="none" />
            <rect x={-36} y={-14} width={72} height={60} rx={10} fill={YEL} stroke={INK} strokeWidth={8} />
          </g>
        </g>
      </svg>
      <Pill text="sulfur stuff 🟡" x={330} y={1200} at={90} bg={SUL} color={INK} size={44} />
      <Pill text="alliinase 🦷" x={760} y={1200} at={170} bg={ENZ} color={INK} size={44} />
      <Pill text="kept apart 🔒" x={540} y={1310} at={210} bg={PINK} size={44} />
    </AbsoluteFill>
  );
};

const KnifeScene: React.FC = () => {
  const f = useCurrentFrame();
  const cut = interpolate(f, [15, 45], [0, 1], {...clamp, easing: ease});
  const wallGone = interpolate(f, [50, 70], [1, 0], clamp);
  const meet = interpolate(f, [70, 150], [0, 1], {...clamp, easing: ease});
  const turn = interpolate(f, [150, 200], [0, 1], clamp);
  const shake = f > 42 && f < 60 ? Math.sin(f * 4) * 10 : 0;
  return (
    <AbsoluteFill>
      <Slam words={['CHOP!']} at={40} y={140} size={150} color="#fff" />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(${shake} 0)`}>
          <rect x={120} y={480} width={840} height={700} rx={30} fill={SKIN} stroke={INK} strokeWidth={12} />
          {/* wall, cracking */}
          <g opacity={wallGone}>
            <rect x={525} y={480} width={30} height={700} fill={ONI} stroke={INK} strokeWidth={8} />
          </g>
          {f > 45 && f < 75 && <path d="M 540 480 L 510 600 L 570 700 L 500 820 L 560 940 L 520 1180" stroke={INK} strokeWidth={10} fill="none" />}
          {/* sulfur balls become acid blobs */}
          {Array.from({length: 6}).map((_, i) => {
            const sx = 220 + (i % 3) * 110, sy = 600 + Math.floor(i / 3) * 300;
            const x = sx + meet * 90, y = sy + Math.sin(f / 8 + i) * 10;
            const eaten = turn > (i / 6) * 0.8;
            return eaten ? <Blob key={i} x={x} y={y} r={38} seed={i} /> : <S key={i} x={x} y={y} r={34} />;
          })}
          {/* enzymes rushing left */}
          {Array.from({length: 4}).map((_, i) => {
            const sx = 720 + (i % 2) * 150, sy = 650 + Math.floor(i / 2) * 300;
            const x = sx - meet * 260 + Math.sin(f / 5 + i) * 6;
            return <Chomper key={i} x={x} y={sy} open={(Math.sin(f / 2.5 + i) + 1) / 2} s={1.3} flip />;
          })}
        </g>
        {/* knife slicing down */}
        <g opacity={interpolate(f, [55, 75], [1, 0], clamp)}>
          <Knife x={560} y={interpolate(cut, [0, 1], [180, 860])} s={1.3} rot={90} />
        </g>
      </svg>
      <Pill text="super unstable acid ⚠️" x={540} y={1300} at={190} bg={ACID} color={INK} size={48} />
      <Huh mood="explaining" x={930} y={1180} h={190} at={200} />
    </AbsoluteFill>
  );
};

const VillainScene: React.FC = () => {
  const f = useCurrentFrame();
  const spin = f * 6;
  const morph = interpolate(f, [70, 95], [0, 1], clamp);
  const v = spring({frame: f - 80, fps: FPS, config: {damping: 8}});
  const up = interpolate(f, [165, 245], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      {f < 100
        ? <Big y={150} size={92} at={0} color={ORG}>enzyme #2 ⚙️</Big>
        : <div style={{position: 'absolute', top: 140, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 60, color: '#fff', textShadow: OUT, lineHeight: 1.15}}>
            the villain:<br /><Marker at={110} color={VIL}>syn-propanethial-S-oxide</Marker></div>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* gear enzyme twisting */}
        <g transform={`translate(540 ${800 - up * 200}) `} opacity={1 - morph * 0.85}>
          <g transform={`rotate(${spin})`}>
            {Array.from({length: 8}).map((_, k) => <rect key={k} x={-26} y={-190} width={52} height={60} rx={10} fill={ORG} stroke={INK} strokeWidth={8} transform={`rotate(${k * 45})`} />)}
            <circle r={150} fill="none" stroke={INK} strokeWidth={34} />
            <circle r={150} fill="none" stroke={ORG} strokeWidth={20} />
          </g>
        </g>
        {morph < 1 && <g opacity={1 - morph}><Blob x={540} y={800} r={80} seed={3} /></g>}
        {f > 78 && <g transform={`translate(${Math.sin(f / 10) * 40 * up} ${-up * 360})`}><Villain x={540} y={800} s={v * 1.9} rot={Math.sin(f / 8) * 8} /></g>}
        {/* rising wisps */}
        {up > 0 && [380, 540, 700].map((x, i) => (
          <Arrow key={i} d={`M ${x} 1250 C ${x - 50} 1100 ${x + 50} 950 ${x} 800`} progress={interpolate(up, [i * 0.15, i * 0.15 + 0.6], [0, 1], clamp)} color="#ffffff99" w={10} />
        ))}
      </svg>
      <Pill text="floats into the air 💨" x={540} y={1310} at={170} bg={SKY} color={INK} size={48} />
      <Huh mood="shocked" x={900} y={1080} h={200} at={95} />
    </AbsoluteFill>
  );
};

const EyesScene: React.FC = () => {
  const f = useCurrentFrame();
  const g = spring({frame: f - 2, fps: FPS, config: {damping: 11}});
  const drift = interpolate(f, [10, 90], [0, 1], {...clamp, easing: ease});
  const hit = interpolate(f, [85, 110], [0, 1], clamp);
  const nerve = interpolate(f, [120, 170], [0, 1], {...clamp, easing: ease});
  const alarm = f > 165 && Math.floor(f / 6) % 2 === 0;
  return (
    <AbsoluteFill>
      <Big y={140} size={74} at={0} color="#fff">+ eye water = <span style={{color: ACID}}>mild acid</span></Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(470 760) scale(${g}) translate(-470 -760)`}>
          <Eye x={470} y={760} s={1.25} red={hit} look={Math.sin(f / 15)} />
          {/* tear film */}
          <path d="M -300 0 Q 0 -230 300 0" transform="translate(470 760) scale(1.25)" stroke={WATER} strokeWidth={10} fill="none" opacity={0.8} />
        </g>
        {/* villains drifting in from below */}
        {[0, 1, 2].map((i) => {
          const x = 250 + i * 220, y0 = 1350, y1 = 640 + i * 30;
          const y = interpolate(drift, [0, 1], [y0, y1]) + Math.sin(f / 7 + i) * 10;
          return hit < 1
            ? <g key={i} opacity={1 - hit}><Villain x={x} y={y} s={0.6} rot={f * 2 + i * 40} /></g>
            : <g key={i}>{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={x + Math.cos(k * 1.3) * (20 + (f - 110) * 0.8)} cy={y1 + Math.sin(k * 1.3) * (20 + (f - 110) * 0.8)} r={9} fill={ACID} stroke={INK} strokeWidth={4} opacity={interpolate(f, [110, 170], [1, 0], clamp)} />)}</g>;
        })}
        {/* nerve zigzag to brain */}
        <Arrow d="M 760 640 L 830 580 L 800 530 L 880 480 L 860 440 L 920 400" progress={nerve} color={YEL} w={16} />
        <g opacity={nerve} transform="translate(950 370)">
          <circle r={70} fill={alarm ? RED : '#7a2030'} stroke={INK} strokeWidth={9} />
          <text y={26} textAnchor="middle" fontSize={70}>🚨</text>
        </g>
      </svg>
      <Pill text="nerves: ALARM! 🚨" x={540} y={1300} at={160} bg={RED} size={50} />
    </AbsoluteFill>
  );
};

const TearsScene: React.FC = () => {
  const f = useCurrentFrame();
  const g = spring({frame: f - 2, fps: FPS, config: {damping: 11}});
  const flow = interpolate(f, [40, 120], [0, 1], {...clamp, easing: ease});
  const wash = interpolate(f, [80, 180], [0, 1], {...clamp, easing: ease});
  const swap = interpolate(f, [165, 185], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Big y={140} size={92} at={0}>tear glands: <span style={{color: WATER}}>FLOOD!</span> 🌊</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 800) scale(${g}) translate(-540 -800)`}>
          {/* face */}
          <circle cx={540} cy={800} r={330} fill="#FFD9A8" stroke={INK} strokeWidth={14} />
          {[-1, 1].map((side) => (
            <g key={side}>
              <ellipse cx={540 + side * 120} cy={740} rx={62} ry={48} fill="#fff" stroke={INK} strokeWidth={10} />
              <circle cx={540 + side * 120} cy={748} r={24} fill={INK} />
              {/* gland */}
              <ellipse cx={540 + side * 200} cy={660} rx={36} ry={24} fill={WATER} stroke={INK} strokeWidth={7} transform={`scale(${1 + 0.15 * Math.sin(f / 3)})`} style={{transformOrigin: `${540 + side * 200}px 660px`}} />
              {/* tear streams */}
              <path d={`M ${540 + side * 140} 790 Q ${540 + side * 170} ${880 + 120 * flow} ${540 + side * 150} ${800 + 360 * flow}`} stroke={WATER} strokeWidth={34} fill="none" strokeLinecap="round" opacity={flow > 0 ? 1 : 0} />
              {[0, 1, 2].map((k) => {
                const t = ((f / 25 + k / 3) % 1);
                return flow > 0.5 ? <path key={k} d="M 0 -26 Q 18 0 0 14 Q -18 0 0 -26 Z" fill={WATER} stroke={INK} strokeWidth={5} transform={`translate(${540 + side * 150} ${1120 + t * 80}) scale(1.4)`} opacity={1 - t} /> : null;
              })}
            </g>
          ))}
          <path d="M 470 960 Q 540 920 610 960" stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" />
          {/* villains washed down */}
          {[0, 1].map((i) => <g key={i} opacity={1 - wash}><Villain x={540 + (i ? 150 : -150) + wash * (i ? 200 : -200)} y={800 + wash * 500} s={0.45} rot={wash * 200} /></g>)}
        </g>
      </svg>
      <div style={{position: 'absolute', top: 1220, width: '100%', display: 'flex', justifyContent: 'center', gap: 30}}>
        <div style={{position: 'relative', fontFamily: 'B8', fontSize: 50, color: '#fff', background: '#ffffff22', padding: '8px 30px', borderRadius: 999, opacity: spring({frame: f - 150, fps: FPS})}}>
          sadness 😢
          <div style={{position: 'absolute', left: 16, right: 16, top: '50%', height: 10, background: RED, borderRadius: 5, transformOrigin: 'left', transform: `scaleX(${swap}) rotate(-4deg)`}} />
        </div>
        <div style={{fontFamily: 'B8', fontSize: 50, color: INK, background: TEAL, padding: '8px 30px', borderRadius: 999, boxShadow: OUT, transform: `scale(${spring({frame: f - 185, fps: FPS, config: {damping: 9}})})`}}>cleaning 🧽</div>
      </div>
    </AbsoluteFill>
  );
};

const Defense: React.FC = () => {
  const f = useCurrentFrame();
  const walk = interpolate(f, [20, 100], [0, 1], {...clamp, easing: ease});
  const bite = f > 100 && f < 125;
  const spray = interpolate(f, [115, 165], [0, 1], {...clamp, easing: ease});
  const run = interpolate(f, [165, 230], [0, 1], {...clamp, easing: ease});
  const cx = interpolate(walk, [0, 1], [-150, 330]) - run * 600;
  return (
    <AbsoluteFill>
      <Big y={140} size={96} at={0}>self defense 🛡️</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={0} y={1150} width={1080} height={40} fill={LEAF} stroke={INK} strokeWidth={8} />
        <Onion x={740} y={930} s={1.15} face={spray > 0 ? 'angry' : 'happy'} rot={bite ? Math.sin(f * 3) * 6 : 0} />
        {/* tear-gas mist */}
        {spray > 0 && Array.from({length: 26}).map((_, i) => {
          const a = Math.PI + (random('a' + i) - 0.5) * 1.6;
          const d = spray * (120 + random('d' + i) * 330);
          return <circle key={i} cx={620 + Math.cos(a) * d} cy={880 + Math.sin(a) * d} r={10 + random('r' + i) * 14} fill={ACID} stroke={INK} strokeWidth={4} opacity={1 - run * 0.8} />;
        })}
        {/* critter (generic hungry bunny) */}
        <g transform={`translate(${cx} 1010) scale(${run > 0 ? -1 : 1} 1)`}>
          <ellipse cx={-30} cy={-150} rx={22} ry={70} fill="#fff" stroke={INK} strokeWidth={8} transform="rotate(-12 -30 -150)" />
          <ellipse cx={20} cy={-150} rx={22} ry={70} fill="#fff" stroke={INK} strokeWidth={8} transform="rotate(12 20 -150)" />
          <ellipse cx={0} cy={40} rx={110} ry={90} fill="#fff" stroke={INK} strokeWidth={9} />
          <circle cx={0} cy={-60} r={80} fill="#fff" stroke={INK} strokeWidth={9} />
          <circle cx={30} cy={-70} r={10} fill={INK} />
          <path d={bite ? 'M 50 -40 L 90 -55 L 90 -20 Z' : 'M 55 -40 Q 70 -30 80 -40'} fill={bite ? INK : 'none'} stroke={INK} strokeWidth={6} />
          {spray > 0.4 && [0, 1].map((k) => <path key={k} d={`M ${28 + k * 8} -58 q ${6} 40 0 ${60 + 20 * Math.sin(f / 3 + k)}`} stroke={WATER} strokeWidth={10} fill="none" strokeLinecap="round" />)}
        </g>
        {bite && <text x={560} y={760} fontFamily="B8" fontSize={90} fill={YEL} stroke={INK} strokeWidth={6}>CHOMP</text>}
      </svg>
      {spray > 0 && <Pill text="chemical tear spray 💦" x={540} y={1300} at={120} bg={ACID} color={INK} size={46} />}
      <Huh mood="laughing" x={900} y={330} h={180} at={180} />
    </AbsoluteFill>
  );
};

const Spray: React.FC = () => {
  const f = useCurrentFrame();
  const rec = Math.floor(f / 10) % 2 === 0;
  const bars = interpolate(f, [120, 190], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Pill text="2025 study 🎥" x={540} y={180} at={0} bg={PINK} size={52} />
      <div style={{position: 'absolute', top: 240, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 60, color: '#fff', textShadow: OUT}}>high-speed cameras</div>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* camera */}
        <g transform="translate(170 420)">
          <rect x={-90} y={-55} width={180} height={110} rx={18} fill="#333" stroke={INK} strokeWidth={8} />
          <circle cx={0} cy={0} r={36} fill={SKY} stroke={INK} strokeWidth={8} />
          <circle cx={60} cy={-36} r={10} fill={rec ? RED : '#550'} />
        </g>
        {/* half onion, cut face up */}
        <g transform="translate(330 900)">
          <path d="M -170 0 A 170 140 0 0 0 170 0 Z" fill={ONI} stroke={INK} strokeWidth={11} />
          <ellipse cx={0} cy={0} rx={170} ry={34} fill="#F6E6F2" stroke={INK} strokeWidth={9} />
          {[130, 95, 60, 28].map((r) => <ellipse key={r} cx={0} cy={0} rx={r} ry={r * 0.2} fill="none" stroke={ONI2} strokeWidth={5} />)}
          {/* droplets shooting up with streaks */}
          {Array.from({length: 16}).map((_, i) => {
            const t = ((f / 18 + random('t' + i)) % 1);
            const a = -Math.PI / 2 + (random('a' + i) - 0.5) * 1.4;
            const d = t * 520;
            const x = Math.cos(a) * d, y = Math.sin(a) * d;
            return <g key={i} opacity={1 - t}>
              <line x1={x * 0.8} y1={y * 0.8} x2={x} y2={y} stroke="#ffffff88" strokeWidth={6} strokeLinecap="round" />
              <circle cx={x} cy={y} r={9} fill={ACID} stroke={INK} strokeWidth={4} />
            </g>;
          })}
        </g>
        {/* speed bars */}
        <g transform="translate(640 1180)">
          <rect x={0} y={-180 * bars} width={140} height={180 * bars} rx={14} fill={SKY} stroke={INK} strokeWidth={8} />
          <rect x={190} y={-360 * bars} width={140} height={360 * bars} rx={14} fill={ACID} stroke={INK} strokeWidth={8} />
          <text x={70} y={50} textAnchor="middle" fontFamily="B8" fontSize={40} fill="#fff">cough</text>
          <text x={260} y={50} textAnchor="middle" fontFamily="B8" fontSize={40} fill="#fff">onion</text>
          <text x={70} y={-200 * bars} textAnchor="middle" fontFamily="B8" fontSize={38} fill="#fff" opacity={bars}>20 m/s</text>
          <text x={260} y={-380 * bars} textAnchor="middle" fontFamily="B8" fontSize={38} fill={YEL} opacity={bars}>40 m/s</text>
        </g>
      </svg>
      <div style={{position: 'absolute', top: 470, left: 560, width: 460, textAlign: 'center', fontFamily: 'B8', fontSize: 110, color: ACID, textShadow: OUT, lineHeight: 1}}>
        <Count to={40} at={50} len={50} /><div style={{fontSize: 46, color: '#fff'}}>meters / second</div>
      </div>
      <Slam words={['2×', 'A', 'COUGH']} at={195} y={1260} size={80} gap={6} />
    </AbsoluteFill>
  );
};

const Fix: React.FC = () => {
  const f = useCurrentFrame();
  const cut = (Math.sin(f / 6) + 1) / 2;
  const many = interpolate(f, [30, 110], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Big y={140} size={120} at={20} color={RED}><Count to={40} at={20} len={50} suffix="×" /> more spray</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* dividers */}
        <line x1={540} y1={380} x2={540} y2={1180} stroke="#ffffff44" strokeWidth={6} strokeDasharray="20 16" />
        {/* dull side */}
        <g transform="translate(270 0)">
          <Knife x={0} y={560 + cut * 120} s={0.85} rot={70} dull />
          <HalfOnion x={0} y={960} s={0.85} />
          {Array.from({length: 40}).map((_, i) => {
            const show = i / 40 < many;
            const x = (random('dx' + i) - 0.5) * 380, y = 920 - random('dy' + i) * 420 + Math.sin(f / 4 + i) * 8;
            return show ? <circle key={i} cx={x} cy={y} r={9} fill={ACID} stroke={INK} strokeWidth={3} /> : null;
          })}
        </g>
        {/* sharp side */}
        <g transform="translate(810 0)">
          <Knife x={0} y={560 + ((Math.sin(f / 14) + 1) / 2) * 120} s={0.85} rot={70} />
          <HalfOnion x={0} y={960} s={0.85} />
          {[0, 1].map((i) => <circle key={i} cx={-40 + i * 70} cy={880 - i * 40 + Math.sin(f / 5 + i) * 6} r={9} fill={ACID} stroke={INK} strokeWidth={3} opacity={many} />)}
        </g>
      </svg>
      <Pill text="dull 😭" x={270} y={1160} at={10} bg={RED} size={46} />
      <Pill text="sharp 😎" x={810} y={1160} at={40} bg={TEAL} color={INK} size={46} />
      <Slam words={['SHARP', '+', 'SLOW']} at={130} y={1240} size={92} gap={6} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: ONI}, bags: {C: Bags, hue: ORG}, knife: {C: KnifeScene, hue: TEAL}, villain: {C: VillainScene, hue: VIL},
  eyes: {C: EyesScene, hue: RED}, tears: {C: TearsScene, hue: SKY}, defense: {C: Defense, hue: '#5DBB63'},
  spray: {C: Spray, hue: PINK}, fix: {C: Fix, hue: ORG}, cta: {C: CTA, hue: PINK},
};
