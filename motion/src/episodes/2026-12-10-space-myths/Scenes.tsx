import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, interpolateColors, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, Counter, SwapCards, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = '4 space myths, busted';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const GREEN = '#5BC27A', PURPLE = '#9B5CFF', OCEAN = '#3D7DD8', GREY = '#CFCFE0', CRATER = '#A3A3BE', TAN = '#C9A36B', SPACE = '#0B0B1E';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 140, size = 96, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

const pop = (f: number, at: number, damping = 10) => spring({frame: f - at, fps: FPS, config: {damping}});

/* ---------- drawn props ---------- */

const Earth: React.FC<{x: number; y: number; r: number; spin?: number}> = ({x, y, r, spin = 0}) => {
  const id = `ec${Math.round(x)}${Math.round(y)}${Math.round(r)}`;
  const sh = ((spin % 2) + 2) % 2; // 0..2 -> continents slide across
  return (
    <g>
      <defs><clipPath id={id}><circle cx={x} cy={y} r={r} /></clipPath></defs>
      <circle cx={x} cy={y} r={r} fill={OCEAN} />
      <g clipPath={`url(#${id})`}>
        {[-2, 0].map((k) => (
          <g key={k} transform={`translate(${(sh + k) * r} 0)`}>
            <ellipse cx={x - r * 0.35} cy={y - r * 0.3} rx={r * 0.42} ry={r * 0.3} fill={GREEN} />
            <ellipse cx={x + r * 0.35} cy={y + r * 0.25} rx={r * 0.3} ry={r * 0.45} fill={GREEN} />
            <ellipse cx={x - r * 0.45} cy={y + r * 0.55} rx={r * 0.25} ry={r * 0.16} fill={GREEN} />
            <ellipse cx={x + r * 0.55} cy={y - r * 0.55} rx={r * 0.2} ry={r * 0.14} fill={GREEN} />
          </g>
        ))}
        <circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.9} fill="#ffffff" opacity={0.08} />
      </g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={INK} strokeWidth={Math.max(5, r * 0.04)} />
    </g>
  );
};

const MoonBall: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 1}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill={GREY} stroke={INK} strokeWidth={Math.max(5, r * 0.06)} />
    <circle cx={x - r * 0.35} cy={y - r * 0.3} r={r * 0.2} fill={CRATER} />
    <circle cx={x + r * 0.3} cy={y + r * 0.15} r={r * 0.27} fill={CRATER} />
    <circle cx={x - r * 0.2} cy={y + r * 0.5} r={r * 0.13} fill={CRATER} />
    <circle cx={x + r * 0.45} cy={y - r * 0.45} r={r * 0.1} fill={CRATER} />
  </g>
);

const SunBall: React.FC<{x: number; y: number; r: number; color?: string; spin?: number; face?: boolean}> = ({x, y, r, color = YEL, spin = 0, face = true}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r * 1.9} fill={color} opacity={0.12} />
    <g transform={`rotate(${spin})`}>
      {Array.from({length: 10}).map((_, i) => (
        <rect key={i} x={-r * 0.1} y={-r * 1.7} width={r * 0.2} height={r * 0.48} rx={r * 0.1} fill={color} stroke={INK} strokeWidth={5} transform={`rotate(${i * 36})`} />
      ))}
    </g>
    <circle r={r} fill={color} stroke={INK} strokeWidth={8} />
    {face && (
      <g>
        <circle cx={-r * 0.3} cy={-r * 0.1} r={r * 0.09} fill={INK} />
        <circle cx={r * 0.3} cy={-r * 0.1} r={r * 0.09} fill={INK} />
        <path d={`M ${-r * 0.3} ${r * 0.3} Q 0 ${r * 0.5} ${r * 0.3} ${r * 0.3}`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      </g>
    )}
  </g>
);

const Rocket: React.FC<{x: number; y: number; s?: number; flame?: number}> = ({x, y, s = 1, flame = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -26 90 Q 0 ${150 + 40 * flame} 26 90 Z`} fill={ORG} stroke={INK} strokeWidth={6} />
    <path d={`M -14 90 Q 0 ${125 + 25 * flame} 14 90 Z`} fill={YEL} />
    <path d="M -45 40 L -80 100 L -40 92 Z" fill={RED} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M 45 40 L 80 100 L 40 92 Z" fill={RED} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M 0 -130 C 50 -80 50 20 44 95 L -44 95 C -50 20 -50 -80 0 -130 Z" fill={CREAM} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <circle cy={-30} r={22} fill={SKY} stroke={INK} strokeWidth={7} />
    <path d="M -28 -95 Q 0 -112 28 -95" fill="none" stroke={RED} strokeWidth={12} />
  </g>
);

const Station: React.FC<{x: number; y: number; rot?: number; s?: number}> = ({x, y, rot = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-95} y={-32} width={60} height={64} rx={6} fill={SKY} stroke={INK} strokeWidth={6} />
    <rect x={35} y={-32} width={60} height={64} rx={6} fill={SKY} stroke={INK} strokeWidth={6} />
    <line x1={-65} y1={-32} x2={-65} y2={32} stroke={INK} strokeWidth={4} />
    <line x1={65} y1={-32} x2={65} y2={32} stroke={INK} strokeWidth={4} />
    <rect x={-35} y={-6} width={70} height={12} fill={CREAM} stroke={INK} strokeWidth={4} />
    <rect x={-20} y={-24} width={40} height={48} rx={12} fill={CREAM} stroke={INK} strokeWidth={6} />
  </g>
);

const Astronaut: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-62} y={-10} width={124} height={140} rx={40} fill="#B8B8CC" stroke={INK} strokeWidth={7} />
    <rect x={-52} y={0} width={104} height={130} rx={36} fill={CREAM} stroke={INK} strokeWidth={7} />
    <rect x={-95} y={10} width={42} height={95} rx={21} fill={CREAM} stroke={INK} strokeWidth={7} transform="rotate(25 -74 10)" />
    <rect x={53} y={10} width={42} height={95} rx={21} fill={CREAM} stroke={INK} strokeWidth={7} transform="rotate(-25 74 10)" />
    <rect x={-48} y={115} width={40} height={80} rx={18} fill={CREAM} stroke={INK} strokeWidth={7} />
    <rect x={8} y={115} width={40} height={80} rx={18} fill={CREAM} stroke={INK} strokeWidth={7} />
    <circle cy={-60} r={66} fill={CREAM} stroke={INK} strokeWidth={8} />
    <rect x={-46} y={-88} width={92} height={56} rx={26} fill={INK} />
    <rect x={-34} y={-80} width={26} height={14} rx={7} fill="#ffffff66" />
    <rect x={-22} y={40} width={44} height={26} rx={6} fill={PINK} stroke={INK} strokeWidth={4} />
  </g>
);

/** Straight arrow with a triangle head. */
const Shot: React.FC<{x1: number; y1: number; x2: number; y2: number; color: string; p?: number; w?: number}> = ({x1, y1, x2, y2, color, p = 1, w = 14}) => {
  const ex = x1 + (x2 - x1) * p, ey = y1 + (y2 - y1) * p;
  const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  if (p < 0.02) return null;
  return (
    <g>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={INK} strokeWidth={w + 8} strokeLinecap="round" />
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={color} strokeWidth={w} strokeLinecap="round" />
      <polygon points="0,-24 36,0 0,24" transform={`translate(${ex} ${ey}) rotate(${ang})`} fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const e = pop(f, 18), m = pop(f, 32), s = pop(f, 46);
  const stamp = pop(f, 72, 8);
  const stampOut = interpolate(f, [112, 122], [1, 0], clamp);
  const white = interpolate(f, [125, 140], [0, 1], clamp);
  const sunCol = interpolateColors(white, [0, 1], [YEL, '#FFFFFF']);
  return (
    <AbsoluteFill>
      <Slam words={['SPACE', 'MYTHS']} at={4} y={150} size={140} gap={8} />
      <Pill text="4 things you learned wrong" x={540} y={360} at={14} bg={PURPLE} size={48} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(300 720) scale(${e}) translate(-300 -720)`}><Earth x={300} y={720} r={150} spin={f / 90} /></g>
        <g transform={`translate(800 600) scale(${m}) translate(-800 -600)`}><MoonBall x={800} y={600 + Math.sin(f / 9) * 10} r={85} /></g>
        <g transform={`translate(560 1110) scale(${s}) translate(-560 -1110)`}><SunBall x={560} y={1110} r={110} color={sunCol} spin={f * 0.6} /></g>
        {white > 0 && (
          <text x={760} y={1000} fontFamily="B8" fontSize={120 * white} fill={YEL} stroke={INK} strokeWidth={6} transform={`rotate(12 760 1000)`}>?!</text>
        )}
      </svg>
      {f > 72 && stampOut > 0 && (
        <div style={{position: 'absolute', top: 780, width: '100%', textAlign: 'center', opacity: stampOut}}>
          <span style={{display: 'inline-block', fontFamily: 'B8', fontSize: 130, color: RED, border: `12px solid ${RED}`, borderRadius: 24, padding: '0 34px', background: '#14142Bcc',
            transform: `rotate(-12deg) scale(${2 - stamp})`, opacity: stamp}}>WRONG</span>
        </div>
      )}
      <Huh mood="shocked" x={910} y={1150} h={220} at={122} />
    </AbsoluteFill>
  );
};

const Wall: React.FC = () => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [55, 110], [0, 1], {...clamp, easing: ease});
  const look = interpolate(f, [110, 165], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Counter n={1} of={4} y={130} color={ORG} />
      <Big y={230} size={78} color={RED}>MYTH:</Big>
      <Big y={330} size={64} color="#fff" at={8}>the only human-made thing<br />you can see from space</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Earth x={520} y={1000} r={290} />
        <g transform="translate(0 0)">
          <Arrow d="M 330 900 L 380 880 L 420 905 L 470 870 L 520 895 L 570 860 L 620 885 L 680 850" color={RED} progress={draw} w={14} />
        </g>
        {look > 0 && (
          <g transform={`translate(${300 + 420 * look} ${880 + Math.sin(look * 9) * 30})`}>
            <circle r={70} fill="#ffffff22" stroke={INK} strokeWidth={18} />
            <circle r={70} fill="none" stroke={CREAM} strokeWidth={8} />
            <line x1={50} y1={50} x2={120} y2={120} stroke={INK} strokeWidth={26} strokeLinecap="round" />
            <line x1={50} y1={50} x2={120} y2={120} stroke={ORG} strokeWidth={14} strokeLinecap="round" />
          </g>
        )}
      </svg>
      <Pill text="Great Wall of China" x={500} y={760} at={60} bg={ORG} size={42} />
      <Huh mood="thinking" x={930} y={1160} h={210} at={100} />
    </AbsoluteFill>
  );
};

const Blend: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [95, 175], [1, 0.12], {...clamp, easing: ease});
  const outline = interpolate(f, [110, 170], [1, 0], clamp);
  const longP = interpolate(f, [20, 50], [0, 1], {...clamp, easing: ease});
  const skinny = pop(f, 55);
  const label = f < 95;
  const wallPath = 'M -2600 860 L -2000 760 L -1500 900 L -900 780 L -400 880 L 100 800 L 540 840 L 980 780 L 1500 900 L 2100 770 L 2700 880 L 3300 800';
  const rnd = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
  return (
    <AbsoluteFill>
      {f < 95 ? <Big y={140} size={92} color={YEL}>long… but skinny</Big> : <Big y={140} size={92} color={TEAL} at={95}>from orbit… 👀</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <defs><clipPath id="win"><rect x={90} y={420} width={900} height={840} rx={60} /></clipPath></defs>
        <g clipPath="url(#win)">
          <rect x={90} y={420} width={900} height={840} fill={TAN} />
          {Array.from({length: 40}).map((_, i) => (
            <ellipse key={i} cx={100 + rnd(i, 1) * 880} cy={430 + rnd(i, 2) * 820} rx={20 + rnd(i, 3) * 60} ry={10 + rnd(i, 4) * 30} fill={rnd(i, 5) > 0.5 ? '#B8925C' : '#D8B47C'} opacity={0.7} />
          ))}
          <g transform={`translate(540 840) scale(${z}) translate(-540 -840)`}>
            <path d={wallPath} fill="none" stroke={INK} strokeWidth={70} strokeLinejoin="round" opacity={outline} />
            <path d={wallPath} fill="none" stroke="#BE9A64" strokeWidth={56} strokeLinejoin="round" />
            <path d={wallPath} fill="none" stroke="#A88350" strokeWidth={10} strokeDasharray="22 22" strokeLinejoin="round" opacity={0.5 + 0.5 * outline} />
          </g>
        </g>
        <rect x={90} y={420} width={900} height={840} rx={60} fill="none" stroke={INK} strokeWidth={12} />
        {label && (
          <g>
            <Arrow d="M 150 580 L 930 580" color={YEL} progress={longP} w={16} />
            <text x={540} y={555} textAnchor="middle" fontFamily="B8" fontSize={60} fill={YEL} stroke={INK} strokeWidth={3} opacity={longP}>super long</text>
            <g transform={`translate(560 1020) scale(${skinny})`}>
              <line x1={0} y1={-130} x2={0} y2={-40} stroke={PINK} strokeWidth={12} strokeLinecap="round" />
              <polygon points="-22,-60 22,-60 0,-30" fill={PINK} />
              <text x={0} y={60} textAnchor="middle" fontFamily="B8" fontSize={56} fill="#fff" stroke={INK} strokeWidth={3}>skinny!</text>
            </g>
          </g>
        )}
      </svg>
      {f > 170 && <Pill text="same color as the ground" x={540} y={1340} at={170} bg={TEAL} size={50} />}
    </AbsoluteFill>
  );
};

const Yang: React.FC = () => {
  const f = useCurrentFrame();
  const ry = interpolate(f, [8, 95], [1350, 380], {...clamp, easing: (t) => t * t});
  const rfade = interpolate(f, [55, 78], [1, 0], clamp);
  const win = pop(f, 100);
  const look = interpolate(f, [120, 180], [0, 1], clamp);
  const bubble = pop(f, 192, 9);
  return (
    <AbsoluteFill>
      <Slam words={['2003']} at={2} y={140} size={170} />
      {f > 60 && <Pill text="China's 1st astronaut: Yang Liwei" x={540} y={370} at={60} bg={RED} size={44} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {f < 100 && <g opacity={rfade}><Rocket x={540} y={ry} s={1.6} flame={0.5 + 0.5 * Math.sin(f * 1.7)} /></g>}
        {f < 100 && [0, 1, 2, 3].map((i) => <circle key={i} cx={470 + i * 45} cy={Math.min(1400, ry + 330 + i * 30)} r={40 + i * 8} fill="#ffffff" opacity={0.25 * rfade} />)}
        {f >= 100 && (
          <g transform={`translate(540 760) scale(${win}) translate(-540 -760)`}>
            <defs><clipPath id="port"><circle cx={540} cy={760} r={300} /></clipPath></defs>
            <g clipPath="url(#port)">
              <rect x={200} y={420} width={700} height={700} fill={SPACE} />
              {[[330, 520], [700, 560], [600, 480], [420, 640]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#fff" />)}
              <Earth x={540} y={1500} r={850} spin={f / 300} />
              <path d="M 380 790 L 420 780 L 450 792 L 490 776" fill="none" stroke="#5aa06a" strokeWidth={2} opacity={0.4} />
            </g>
            <circle cx={540} cy={760} r={300} fill="none" stroke="#8A8AA0" strokeWidth={40} />
            <circle cx={540} cy={760} r={320} fill="none" stroke={INK} strokeWidth={10} />
            {Array.from({length: 8}).map((_, i) => <circle key={i} cx={540 + 300 * Math.cos((i * Math.PI) / 4)} cy={760 + 300 * Math.sin((i * Math.PI) / 4)} r={9} fill={INK} />)}
            {look > 0 && look < 1 && (
              <g transform={`translate(${380 + 280 * look} ${820 + Math.sin(look * 12) * 25})`}>
                <circle r={55} fill="#ffffff22" stroke={INK} strokeWidth={16} />
                <circle r={55} fill="none" stroke={CREAM} strokeWidth={7} />
                <line x1={40} y1={40} x2={95} y2={95} stroke={INK} strokeWidth={22} strokeLinecap="round" />
                <line x1={40} y1={40} x2={95} y2={95} stroke={ORG} strokeWidth={11} strokeLinecap="round" />
              </g>
            )}
          </g>
        )}
        {f > 192 && (
          <g transform={`translate(430 1250) scale(${bubble}) translate(-430 -1250)`}>
            <path d="M 110 1130 H 760 Q 800 1130 800 1170 V 1330 Q 800 1370 760 1370 H 300 L 220 1410 L 240 1370 H 110 Q 70 1370 70 1330 V 1170 Q 70 1130 110 1130 Z" fill={CREAM} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
            <text x={435} y={1232} textAnchor="middle" fontFamily="B8" fontSize={58} fill={INK}>"I didn't see</text>
            <text x={435} y={1302} textAnchor="middle" fontFamily="B8" fontSize={58} fill={RED}>the Great Wall."</text>
          </g>
        )}
      </svg>
      <Huh mood="laughing" x={930} y={1170} h={200} at={205} />
    </AbsoluteFill>
  );
};

const Gravity: React.FC = () => {
  const f = useCurrentFrame();
  const phase0 = f < 112;
  const b1 = interpolate(f, [175, 205], [0, 1], {...clamp, easing: ease});
  const b2 = interpolate(f, [200, 235], [0, 0.9], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Counter n={2} of={4} y={130} color={PURPLE} />
      {phase0 && <Big y={230} size={84} color={RED}>MYTH:</Big>}
      {phase0 && <Big y={330} size={72} color="#fff" at={6}>no gravity in space</Big>}
      {phase0 && (
        <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
          <Astronaut x={540 + Math.sin(f / 14) * 60} y={820 + Math.sin(f / 10) * 40} s={1.3} rot={Math.sin(f / 18) * 25} />
          {['~', '~', '~'].map((t, i) => <text key={i} x={300 + i * 240} y={1220 + Math.sin(f / 8 + i) * 15} textAnchor="middle" fontFamily="B8" fontSize={90} fill={SKY} opacity={0.7}>{t}</text>)}
        </svg>
      )}
      {phase0 && <Pill text="zero-G?" x={820} y={600} at={40} bg={PURPLE} size={50} />}
      {!phase0 && f < 180 && (
        <svg width={1080} height={1420} style={{position: 'absolute', top: 0}} opacity={interpolate(f, [160, 178], [1, 0], clamp)}>
          <Astronaut x={540 + Math.sin(f / 14) * 60} y={1000 + Math.sin(f / 10) * 30} s={1.0} rot={Math.sin(f / 18) * 25} />
        </svg>
      )}
      {!phase0 && <SwapCards before="no gravity up there" after="still ~90% gravity!" label="actually..." at={112} y={240} />}
      {!phase0 && (
        <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
          {[['on the ground', b1, GREEN, 900, '100%'], ['at the space station', b2, PURPLE, 1130, '~90%']].map(([lab, v, c, y, t]) => (
            <g key={lab as string} opacity={f > 170 ? 1 : 0}>
              <text x={130} y={(y as number) - 22} fontFamily="B8" fontSize={50} fill="#fff" stroke={INK} strokeWidth={2}>{lab as string}</text>
              <rect x={130} y={y as number} width={820} height={110} rx={55} fill="#ffffff18" stroke="#fff" strokeWidth={6} />
              <rect x={130} y={y as number} width={Math.max(110, 820 * (v as number))} height={110} rx={55} fill={c as string} stroke={INK} strokeWidth={6} />
              <text x={130 + Math.max(110, 820 * (v as number)) - 30} y={(y as number) + 78} textAnchor="end" fontFamily="B8" fontSize={64} fill={INK}>{(v as number) > 0.3 ? (t as string) : ''}</text>
            </g>
          ))}
        </svg>
      )}
    </AbsoluteFill>
  );
};

const Falling: React.FC = () => {
  const f = useCurrentFrame();
  const R = 400, cx = 540, cy = 880;
  const a = ((-90 + f * 1.1) * Math.PI) / 180;
  const sx = cx + R * Math.cos(a), sy = cy + R * Math.sin(a);
  const tx = -Math.sin(a), ty = Math.cos(a);
  const arr = interpolate(f, [30, 55], [0, 1], {...clamp, easing: ease});
  const orbit = interpolate(f, [5, 40], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Big y={130} size={96} color={YEL}>they're FALLING!</Big>
      {f > 95 && (
        <div style={{position: 'absolute', top: 250, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 84, color: '#fff', textShadow: OUT}}>
          <Count to={17500} at={95} len={45} suffix=" mph" />
        </div>
      )}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="#ffffff88" strokeWidth={6} strokeDasharray="18 16" opacity={orbit} />
        <Earth x={cx} y={cy} r={210} spin={f / 120} />
        <Shot x1={sx} y1={sy} x2={sx + tx * 170} y2={sy + ty * 170} color={YEL} p={arr} />
        <Shot x1={sx} y1={sy} x2={sx + (cx - sx) * 0.3} y2={sy + (cy - sy) * 0.3} color={PINK} p={arr} />
        <Station x={sx} y={sy} rot={(a * 180) / Math.PI + 90} s={0.9} />
      </svg>
      {f > 40 && f < 175 && <Pill text="→ forward" x={260} y={1340} at={40} bg={YEL} color={INK} size={42} />}
      {f > 40 && f < 175 && <Pill text="↓ falling" x={560} y={1340} at={50} bg={PINK} size={42} />}
      {f >= 175 && <Pill text="keeps missing the ground 😅" x={480} y={1340} at={175} bg={TEAL} size={46} />}
      <Huh mood="explaining" x={950} y={1200} h={180} at={60} />
    </AbsoluteFill>
  );
};

const Sun: React.FC = () => {
  const f = useCurrentFrame();
  const white = interpolate(f, [72, 88], [0, 1], clamp);
  const col = interpolateColors(white, [0, 1], [YEL, '#FFFFFF']);
  const rays = [RED, ORG, GREEN, SKY];
  const rp = interpolate(f, [125, 165], [0, 1], {...clamp, easing: ease});
  const scatter = interpolate(f, [160, 200], [0, 1], {...clamp, easing: ease});
  const warm = interpolate(f, [195, 225], [0, 1], clamp);
  const AIR = 860;
  return (
    <AbsoluteFill>
      <Counter n={3} of={4} y={130} color={YEL} />
      {f < 72 ? <Big y={220} size={84} color={YEL}>the Sun is yellow?</Big> : <Big y={220} size={84} color="#fff" at={72}>from space: WHITE</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <SunBall x={540} y={510} r={95} color={col} spin={f * 0.5} face={false} />
        <text x={110} y={480} fontFamily="B8" fontSize={46} fill="#ffffffaa">space</text>
        {rays.map((c, i) => {
          const x = 450 + i * 60;
          const blue = c === SKY;
          const endY = blue ? AIR : 1230;
          const y2 = 660 + (endY - 660) * rp;
          return (
            <g key={i}>
              <line x1={x} y1={660} x2={x} y2={y2} stroke={c} strokeWidth={16} strokeLinecap="round" opacity={rp > 0 ? 1 : 0} />
              {blue && scatter > 0 && [-1, 1, -0.5, 0.6].map((d, k) => (
                <path key={k} d={`M ${x} ${AIR} q ${d * 60} ${-30 + k * 15} ${d * 120} 0 t ${d * 120} 0 t ${d * 120} 0`} fill="none" stroke={SKY} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - scatter} />
              ))}
            </g>
          );
        })}
        <rect x={0} y={AIR - 50} width={1080} height={110} fill={SKY} opacity={0.28} />
        <line x1={0} y1={AIR - 50} x2={1080} y2={AIR - 50} stroke={SKY} strokeWidth={5} strokeDasharray="20 14" />
        <text x={110} y={AIR + 20} fontFamily="B8" fontSize={46} fill="#fff" opacity={0.85}>our air</text>
        {scatter > 0.5 && <text x={880} y={AIR - 70} textAnchor="middle" fontFamily="B8" fontSize={44} fill={SKY} stroke={INK} strokeWidth={2}>blue bounces</text>}
        <rect x={0} y={1230} width={1080} height={190} fill="#2E5E3A" />
        <rect x={0} y={1060} width={1080} height={170} fill={ORG} opacity={0.18 * warm} />
      </svg>
      <Huh mood="curious" x={250} y={1120} h={190} at={120} />
      {warm > 0 && <Pill text="looks warmer down here" x={680} y={1330} at={195} bg={ORG} size={44} />}
    </AbsoluteFill>
  );
};

const Dark: React.FC = () => {
  const f = useCurrentFrame();
  const ex = 620, ey = 860, R = 320;
  const a = ((180 + f * 1.25) * Math.PI) / 180;
  const mx = ex + R * Math.cos(a), my = ey + R * Math.sin(a);
  const toE = Math.atan2(ey - my, ex - mx);
  const mr = 78;
  const orbit = interpolate(f, [0, 30], [0, 1], clamp);
  const sun = pop(f, 60);
  return (
    <AbsoluteFill>
      <Counter n={4} of={4} y={130} color={SKY} />
      {f < 130 ? <Big y={220} size={84} color="#fff">"the dark side" 🌑</Big> : <Big y={220} size={84} color={YEL} at={130}>it gets sunshine too ☀️</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={0} y={400} width={90} height={950} fill={YEL} opacity={0.22 * sun} />
        {[520, 700, 880, 1060, 1240].map((y, i) => (
          <Shot key={i} x1={20} y1={y} x2={140} y2={y} color={YEL} p={sun} w={10} />
        ))}
        <circle cx={ex} cy={ey} r={R} fill="none" stroke="#ffffff77" strokeWidth={5} strokeDasharray="16 14" opacity={orbit} />
        <Earth x={ex} y={ey} r={110} spin={f / 60} />
        {/* moon: lit half always faces the Sun (left) */}
        <g>
          <circle cx={mx} cy={my} r={mr} fill="#4A4A66" stroke={INK} strokeWidth={7} />
          <path d={`M ${mx} ${my - mr} A ${mr} ${mr} 0 0 0 ${mx} ${my + mr} Z`} fill={GREY} />
          <circle cx={mx} cy={my} r={mr} fill="none" stroke={INK} strokeWidth={7} />
          {/* near side marker: always toward Earth */}
          <circle cx={mx + Math.cos(toE) * mr * 0.62} cy={my + Math.sin(toE) * mr * 0.62} r={16} fill={PINK} stroke={INK} strokeWidth={4} />
          {/* far side marker */}
          <circle cx={mx - Math.cos(toE) * mr * 0.62} cy={my - Math.sin(toE) * mr * 0.62} r={16} fill={YEL} stroke={INK} strokeWidth={4} />
        </g>
        <text x={Math.min(960, Math.max(120, mx))} y={my + mr + 52} textAnchor="middle" fontFamily="B8" fontSize={42} fill={YEL} stroke={INK} strokeWidth={2} opacity={f > 70 ? 1 : 0}>far side</text>
      </svg>
      {f > 175 && <Pill text="1 spin = 1 trip around Earth" x={560} y={1335} at={175} bg={SKY} color={INK} size={44} />}
    </AbsoluteFill>
  );
};

const Luna: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [15, 150], [0, 1], {...clamp, easing: ease});
  const px = interpolate(t, [0, 1], [80, 930]), py = interpolate(t, [0, 0.5, 1], [1250, 560, 470]);
  const flash = interpolate(f, [158, 162, 175], [0, 0.6, 0], clamp);
  const photo = pop(f, 172, 9);
  return (
    <AbsoluteFill>
      <Slam words={['1959']} at={2} y={130} size={170} />
      <Pill text="Soviet probe: Luna 3" x={540} y={370} at={40} bg={PINK} size={46} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <MoonBall x={620} y={850} r={250} o={f > 172 ? 0.35 : 1} />
        <g transform={`translate(${px} ${py}) rotate(${-30 + t * 160})`}>
          <line x1={0} y1={-60} x2={0} y2={-120} stroke={INK} strokeWidth={6} />
          <line x1={-30} y1={-50} x2={-70} y2={-110} stroke={INK} strokeWidth={6} />
          <line x1={30} y1={-50} x2={70} y2={-110} stroke={INK} strokeWidth={6} />
          <rect x={-40} y={-60} width={80} height={130} rx={36} fill={GREY} stroke={INK} strokeWidth={7} />
          <rect x={-40} y={-10} width={80} height={14} fill={TEAL} stroke={INK} strokeWidth={4} />
          <circle cy={50} r={14} fill={INK} />
        </g>
        {f > 172 && (
          <g transform={`translate(540 880) rotate(${-6 + (1 - photo) * 20}) scale(${photo})`}>
            <rect x={-270} y={-290} width={540} height={600} rx={18} fill={CREAM} stroke={INK} strokeWidth={10} />
            <rect x={-235} y={-255} width={470} height={430} fill={SPACE} />
            <circle cx={0} cy={-40} r={175} fill="#9A9AAE" style={{filter: 'blur(6px)'}} />
            <circle cx={-60} cy={-90} r={30} fill="#77778C" style={{filter: 'blur(5px)'}} />
            <circle cx={50} cy={10} r={40} fill="#77778C" style={{filter: 'blur(5px)'}} />
            <text x={0} y={255} textAnchor="middle" fontFamily="B8" fontSize={46} fill={INK}>first far-side photo!</text>
          </g>
        )}
      </svg>
      <AbsoluteFill style={{background: '#fff', opacity: flash}} />
      <Huh mood="shocked" x={930} y={1190} h={190} at={190} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: PURPLE}, wall: {C: Wall, hue: ORG}, blend: {C: Blend, hue: TEAL}, yang: {C: Yang, hue: RED},
  gravity: {C: Gravity, hue: PURPLE}, falling: {C: Falling, hue: TEAL}, sun: {C: Sun, hue: ORG}, dark: {C: Dark, hue: SKY},
  luna: {C: Luna, hue: PINK}, cta: {C: CTA, hue: TEAL},
};
