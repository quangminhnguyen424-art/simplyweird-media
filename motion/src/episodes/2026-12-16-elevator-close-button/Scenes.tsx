import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring, random} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Count, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'does the close button even work?';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const STEEL = '#C7D0E0', STEEL2 = '#9AA6BD', DARK = '#5A6275', GREEN = '#5BC27A', PURPLE = '#9B5CFF', SKIN = '#F5C8A0', WALL = '#2E3550';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 120, size = 96, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, left: 40, right: 40, textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

/* ---------- shared drawings ---------- */

/** Elevator door button: kind 'close' = ▶◀, 'open' = ◀▶. press 0..1 pushes it in. */
const Btn: React.FC<{cx: number; cy: number; r?: number; kind?: 'close' | 'open'; lit?: number; press?: number; glow?: string}> = ({cx, cy, r = 80, kind = 'close', lit = 0, press = 0, glow = YEL}) => {
  const k = 1 - 0.08 * press;
  const tri = kind === 'close'
    ? [`M ${-0.62 * r} ${-0.36 * r} L ${-0.1 * r} 0 L ${-0.62 * r} ${0.36 * r} Z`, `M ${0.62 * r} ${-0.36 * r} L ${0.1 * r} 0 L ${0.62 * r} ${0.36 * r} Z`]
    : [`M ${-0.08 * r} ${-0.36 * r} L ${-0.62 * r} 0 L ${-0.08 * r} ${0.36 * r} Z`, `M ${0.08 * r} ${-0.36 * r} L ${0.62 * r} 0 L ${0.08 * r} ${0.36 * r} Z`];
  return (
    <g transform={`translate(${cx} ${cy}) scale(${k})`}>
      {lit > 0 && <circle r={r * (1.25 + 0.15 * lit)} fill={glow} opacity={0.35 * lit} />}
      <circle r={r + 14} fill={DARK} stroke={INK} strokeWidth={8} />
      <circle r={r} fill={lit > 0.5 ? glow : STEEL} stroke={INK} strokeWidth={8} />
      <circle r={r * 0.82} fill="none" stroke="#fff8" strokeWidth={5} />
      {tri.map((d, i) => <path key={i} d={d} fill={INK} />)}
    </g>
  );
};

/** Elevator doorway; (x, y) top-left. open 0..1. */
const Doors: React.FC<{x: number; y: number; w: number; h: number; open: number; children?: React.ReactNode}> = ({x, y, w, h, open, children}) => {
  const half = (w / 2) * (1 - open);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-26} y={-26} width={w + 52} height={h + 40} rx={14} fill={DARK} stroke={INK} strokeWidth={9} />
      <rect x={0} y={0} width={w} height={h} fill="#FFE9A8" stroke={INK} strokeWidth={7} />
      <rect x={0} y={h - 70} width={w} height={70} fill="#E6C77A" />
      {children}
      <rect x={0} y={0} width={half} height={h} fill={STEEL} stroke={INK} strokeWidth={7} />
      <rect x={w - half} y={0} width={half} height={h} fill={STEEL} stroke={INK} strokeWidth={7} />
      {half > 30 && <rect x={half - 40} y={h * 0.45} width={12} height={90} rx={6} fill={STEEL2} />}
    </g>
  );
};

const Person: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = PINK}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-28} y={-120} width={56} height={86} rx={24} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-22} y={-40} width={17} height={40} rx={6} fill={INK} />
    <rect x={5} y={-40} width={17} height={40} rx={6} fill={INK} />
    <circle cx={0} cy={-148} r={28} fill={SKIN} stroke={INK} strokeWidth={6} />
  </g>
);

const Crutches: React.FC<{x: number; y: number; step: number}> = ({x, y, step}) => (
  <g transform={`translate(${x} ${y})`}>
    <line x1={-46} y1={-110} x2={-60 + step * 12} y2={0} stroke={ORG} strokeWidth={10} strokeLinecap="round" />
    <line x1={46} y1={-110} x2={60 + step * 12} y2={0} stroke={ORG} strokeWidth={10} strokeLinecap="round" />
    <line x1={-58} y1={-112} x2={-34} y2={-112} stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <line x1={34} y1={-112} x2={58} y2={-112} stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <Person x={0} y={0} c={TEAL} />
  </g>
);

const Wheelchair: React.FC<{x: number; y: number; spin: number}> = ({x, y, spin}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-50} y={-120} width={22} height={90} rx={8} fill={DARK} stroke={INK} strokeWidth={6} />
    <rect x={-50} y={-50} width={100} height={20} rx={8} fill={DARK} stroke={INK} strokeWidth={6} />
    <rect x={-30} y={-150} width={50} height={100} rx={22} fill={PINK} stroke={INK} strokeWidth={6} />
    <rect x={10} y={-60} width={60} height={18} rx={8} fill={INK} />
    <rect x={56} y={-60} width={18} height={48} rx={8} fill={INK} />
    <circle cx={-6} cy={-176} r={26} fill={SKIN} stroke={INK} strokeWidth={6} />
    <g transform={`translate(-10 -20) rotate(${spin})`}>
      <circle r={52} fill="none" stroke={INK} strokeWidth={12} />
      <circle r={52} fill="none" stroke={SKY} strokeWidth={6} />
      <line x1={-50} y1={0} x2={50} y2={0} stroke={INK} strokeWidth={4} />
      <line x1={0} y1={-50} x2={0} y2={50} stroke={INK} strokeWidth={4} />
    </g>
    <circle cx={62} cy={10} r={14} fill={INK} />
  </g>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const cyc = (f % 9) / 9;
  const press = Math.max(0, Math.sin(cyc * Math.PI));
  const presses = Math.floor(f / 9) + 1;
  const twitch = Math.sin(f / 2) * 3;
  return (
    <AbsoluteFill>
      <Slam words={['CLOSE', 'DOOR?']} y={130} size={150} />
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <Doors x={90} y={480} w={430} h={800} open={1}>
          <Person x={215} y={760} s={1.1} c={ORG} />
        </Doors>
        <g transform={`translate(${twitch * 0.3} 0)`}>
          <rect x={640} y={470} width={330} height={820} rx={30} fill={STEEL2} stroke={INK} strokeWidth={9} />
          {[1, 2, 3, 4].map((n, i) => (
            <g key={n}>
              <circle cx={720 + (i % 2) * 170} cy={560 + Math.floor(i / 2) * 130} r={48} fill={STEEL} stroke={INK} strokeWidth={7} />
              <text x={720 + (i % 2) * 170} y={578 + Math.floor(i / 2) * 130} fontFamily="B8" fontSize={50} fill={INK} textAnchor="middle">{n}</text>
            </g>
          ))}
          <Btn cx={805} cy={900} r={70} kind="open" />
          <Btn cx={805} cy={1110} r={95} kind="close" press={press} lit={press} glow={RED} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 880 - press * 50, top: 1035, fontSize: 150}}>👈</div>
      <Pill text={`×${presses}`} x={860} y={1355} at={0} bg={RED} size={56} />
      <Pill text="still open" x={300} y={1355} at={40} bg={INK} color={YEL} size={56} />
      <Huh mood="shocked" x={170} y={250} h={220} at={30} />
    </AbsoluteFill>
  );
};

const Law: React.FC = () => {
  const f = useCurrentFrame();
  const yr = Math.round(interpolate(f, [4, 40], [1960, 1990], {...clamp, easing: ease}));
  const wx = interpolate(f, [30, 150], [1180, 470], {...clamp, easing: ease});
  const cx = interpolate(f, [60, 200], [-160, 300], {...clamp, easing: ease});
  const step = Math.sin(f / 4);
  const timerP = interpolate(f, [40, 230], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Big y={140} size={64} color="#fff">since</Big>
      <Big y={205} size={160} at={2}>{yr}</Big>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <Doors x={180} y={540} w={720} h={720} open={1} />
        <rect x={0} y={1300} width={1080} height={20} fill={INK} />
        <Crutches x={cx} y={1240} step={step} />
        <Wheelchair x={wx} y={1240} spin={-f * 6} />
        <rect x={240} y={470} width={600} height={30} rx={15} fill={INK} />
        <rect x={244} y={474} width={592 * timerP} height={22} rx={11} fill={GREEN} />
      </svg>
      <Pill text="doors: STAY OPEN" x={540} y={420} at={50} bg={TEAL} size={50} />
      <Pill text="US disability law" x={540} y={1370} at={20} bg={PINK} size={50} />
    </AbsoluteFill>
  );
};

const Timer: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [8, 98], [0, 3], clamp);
  const extra = interpolate(f, [110, 190], [0, 1], {...clamp, easing: ease});
  const ring = Math.min(1, t / 3);
  const walker = interpolate(f, [110, 220], [960, 260], clamp);
  const stamp = spring({frame: f - 175, fps: FPS, config: {damping: 9, stiffness: 180}});
  const R = 170;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform="translate(540 450)">
          <circle r={R + 30} fill={CREAM} stroke={INK} strokeWidth={10} />
          <circle r={R} fill="none" stroke="#0002" strokeWidth={34} />
          <circle r={R} fill="none" stroke={ORG} strokeWidth={34} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ring} transform="rotate(-90)" />
          <text y={34} fontFamily="B8" fontSize={130} fill={INK} textAnchor="middle">{t.toFixed(1)}s</text>
          <text y={110} fontFamily="B8" fontSize={42} fill={DARK} textAnchor="middle">minimum</text>
        </g>
        {/* hallway: door on the left, call button far right */}
        <rect x={0} y={760} width={1080} height={520} fill={WALL} />
        <rect x={0} y={1270} width={1080} height={30} fill={INK} />
        <Doors x={70} y={830} w={300} h={440} open={1} />
        <rect x={930} y={950} width={90} height={150} rx={14} fill={STEEL2} stroke={INK} strokeWidth={7} />
        <circle cx={975} cy={1000} r={22} fill={f > 110 ? YEL : STEEL} stroke={INK} strokeWidth={6} />
        <circle cx={975} cy={1055} r={22} fill={STEEL} stroke={INK} strokeWidth={6} />
        <path d={`M 930 1180 L ${930 - 560 * extra} 1180`} stroke={YEL} strokeWidth={10} strokeDasharray="26 18" />
        {extra > 0.98 && <path d="M 370 1180 l 34 -22 v 44 z" fill={YEL} />}
        <Person x={walker} y={1268} s={0.95} c={SKY} />
      </svg>
      <Pill text="far button = longer wait" x={650} y={810} at={115} bg={ORG} size={50} />
      <div style={{position: 'absolute', left: 140, top: 1300, transform: `rotate(-10deg) scale(${stamp})`, border: `8px solid ${RED}`, color: RED, fontFamily: 'B8', fontSize: 80, padding: '0 30px', borderRadius: 16, background: '#14142Bcc'}}>IGNORED</div>
    </AbsoluteFill>
  );
};

const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const a = spring({frame: f - 2, fps: FPS, config: {damping: 11}});
  const b = spring({frame: f - 22, fps: FPS, config: {damping: 11}});
  const bar = interpolate(f, [40, 120], [0, 1], clamp);
  const wake = interpolate(f, [120, 132], [0, 1], clamp);
  const cut = interpolate(f, [30, 46], [0, 1], {...clamp, easing: ease});
  const spark = (f % 14) / 14;
  const press = f > 130 ? Math.max(0, Math.sin(((f - 130) % 18) / 18 * Math.PI)) : 0;
  const card = (x: number, s: number, bg: string): React.CSSProperties => ({position: 'absolute', left: x, top: 330, width: 460, height: 860, background: bg, borderRadius: 40, border: `8px solid ${INK}`, boxShadow: OUT, transform: `scale(${s})`});
  return (
    <AbsoluteFill>
      <div style={card(50, a, '#3B4258')} />
      <div style={card(570, b, '#3B4258')} />
      <div style={{position: 'absolute', left: 50, width: 460, top: 360, textAlign: 'center', fontFamily: 'B8', fontSize: 60, color: RED, textShadow: OUT, transform: `scale(${a})`}}>SOME:<br />switched off</div>
      <div style={{position: 'absolute', left: 570, width: 460, top: 360, textAlign: 'center', fontFamily: 'B8', fontSize: 60, color: GREEN, textShadow: OUT, transform: `scale(${b})`}}>OTHERS:<br />wakes up</div>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g opacity={a}>
          <Btn cx={280} cy={720} r={100} kind="close" />
          <path d={`M 280 834 C 280 900, 200 920, 220 ${980 + cut * 30}`} stroke={INK} strokeWidth={16} fill="none" strokeLinecap="round" />
          <path d={`M 220 ${1060 + cut * 40} C 240 1110, 330 1110, 330 1170`} stroke={INK} strokeWidth={16} fill="none" strokeLinecap="round" />
          <path d={`M 280 834 C 280 900, 200 920, 220 ${980 + cut * 30}`} stroke={YEL} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d={`M 220 ${1060 + cut * 40} C 240 1110, 330 1110, 330 1170`} stroke={YEL} strokeWidth={6} fill="none" strokeLinecap="round" />
          {cut > 0.9 && Array.from({length: 6}).map((_, i) => {
            const ang = (i / 6) * Math.PI * 2 + spark;
            return <line key={i} x1={220 + Math.cos(ang) * 10} y1={1030 + Math.sin(ang) * 10} x2={220 + Math.cos(ang) * (24 + spark * 40)} y2={1030 + Math.sin(ang) * (24 + spark * 40)} stroke={YEL} strokeWidth={7} strokeLinecap="round" opacity={1 - spark} />;
          })}
          <path d="M 190 620 L 370 820 M 370 620 L 190 820" stroke={RED} strokeWidth={22} strokeLinecap="round" opacity={cut} />
        </g>
        <g opacity={b}>
          <Btn cx={800} cy={720} r={100} kind="close" lit={wake} glow={GREEN} press={press} />
          <rect x={630} y={900} width={340} height={44} rx={22} fill={INK} />
          <rect x={636} y={906} width={328 * bar} height={32} rx={16} fill={wake > 0 ? GREEN : ORG} />
          <text x={800} y={1010} fontFamily="B8" fontSize={44} fill="#fff" textAnchor="middle">{wake > 0 ? 'works now!' : 'wait for timer...'}</text>
        </g>
      </svg>
      <Pill text={'industry: "not a placebo"'} x={540} y={1300} at={150} bg={SKY} color={INK} size={50} />
      <Huh mood="thinking" x={930} y={1050} h={240} at={160} />
    </AbsoluteFill>
  );
};

const Cross: React.FC = () => {
  const f = useCurrentFrame();
  const lit = new Set(Array.from({length: 100}).map((_, i) => i).sort((p, q) => random('c' + p) - random('c' + q)).slice(0, 10));
  return (
    <AbsoluteFill>
      <Big y={140} size={60} color="#fff">it gets weirder...</Big>
      <Big y={215} size={110} at={8}>NEW YORK 🚦</Big>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 100}).map((_, i) => {
          const col = i % 10, row = Math.floor(i / 10);
          const x = 165 + col * 78, y = 400 + row * 78;
          const s = spring({frame: f - 4 - i * 0.5, fps: FPS, config: {damping: 12}});
          const on = lit.has(i) && f > 85;
          const pop = on ? spring({frame: f - 85, fps: FPS, config: {damping: 8}}) : 0;
          return (
            <g key={i} transform={`translate(${x + 32} ${y + 32}) scale(${s * (1 + 0.25 * pop * Math.max(0, 1 - (f - 85) / 30))})`}>
              <rect x={-32} y={-32} width={64} height={64} rx={14} fill={on ? GREEN : '#555C70'} stroke={INK} strokeWidth={5} />
              <circle r={15} fill={on ? '#fff' : '#3B4258'} stroke={INK} strokeWidth={4} />
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', top: 1200, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 96, color: '#fff', textShadow: OUT}}>
        <Count to={100} at={85} len={30} style={{color: GREEN}} /> <span style={{fontSize: 64}}>of</span> 1,000 work
      </div>
      <Pill text="each square = 10 buttons" x={540} y={1370} at={40} bg={INK} color={YEL} size={40} />
    </AbsoluteFill>
  );
};

const Why: React.FC = () => {
  const f = useCurrentFrame();
  const temp = Math.round(interpolate(f, [70, 150], [68, 74], clamp));
  const dial = interpolate(f, [70, 150], [-60, 80], clamp);
  const stress = interpolate(f, [10, 70], [0.92, 0.3], {...clamp, easing: ease});
  const stamp = spring({frame: f - 150, fps: FPS, config: {damping: 9, stiffness: 180}});
  const swing = Math.sin(f / 8) * 8;
  return (
    <AbsoluteFill>
      <Big y={145} size={80} color="#fff">so why keep them?</Big>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {/* stress meter */}
        <text x={120} y={370} fontFamily="B8" fontSize={48} fill="#fff">stress</text>
        <rect x={290} y={330} width={680} height={56} rx={28} fill={INK} />
        <rect x={298} y={338} width={664 * stress} height={40} rx={20} fill={stress > 0.6 ? RED : GREEN} />
        {/* thermostat */}
        <rect x={290} y={480} width={420} height={520} rx={50} fill={CREAM} stroke={INK} strokeWidth={10} />
        <rect x={340} y={530} width={320} height={150} rx={20} fill={INK} />
        <text x={500} y={640} fontFamily="B8" fontSize={110} fill={TEAL} textAnchor="middle">{temp}°</text>
        <g transform={`translate(500 840) rotate(${dial})`}>
          <circle r={110} fill={STEEL} stroke={INK} strokeWidth={9} />
          <rect x={-10} y={-100} width={20} height={60} rx={8} fill={RED} />
        </g>
        {/* the wire goes nowhere */}
        <g transform={`rotate(${swing} 500 1000)`}>
          <path d="M 500 1000 C 500 1080, 420 1100, 430 1190" stroke={INK} strokeWidth={16} fill="none" strokeLinecap="round" />
          <rect x={408} y={1186} width={46} height={50} rx={8} fill={DARK} stroke={INK} strokeWidth={6} />
          <line x1={420} y1={1236} x2={420} y2={1262} stroke={INK} strokeWidth={7} />
          <line x1={442} y1={1236} x2={442} y2={1262} stroke={INK} strokeWidth={7} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 520, top: 1100, transform: `rotate(-10deg) scale(${stamp})`, border: `8px solid ${RED}`, color: RED, fontFamily: 'B8', fontSize: 76, padding: '0 26px', borderRadius: 16, background: '#14142Bcc'}}>DUMMY</div>
      <div style={{position: 'absolute', left: 640, top: 770, fontSize: 120, transform: `rotate(${dial * 0.3}deg)`, opacity: f > 60 ? 1 : 0}}>👈</div>
      <Huh mood="laughing" x={150} y={1060} h={260} at={110} />
    </AbsoluteFill>
  );
};

const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const s = spring({frame: f - 2, fps: FPS, config: {damping: 11}});
  const sw = interpolate(f, [10, 120], [0, 1], clamp);
  const press = Math.max(0, Math.sin((f % 10) / 10 * Math.PI));
  const tapped = f > 100;
  const hand = interpolate(f, [70, 98], [1, 0], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Slam words={['TEST', 'YOURS']} y={110} size={140} />
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(0 0) scale(1)`} opacity={s}>
          <rect x={130} y={370} width={360} height={520} rx={36} fill={STEEL2} stroke={INK} strokeWidth={9} />
          <Btn cx={310} cy={510} r={70} kind="open" />
          <Btn cx={310} cy={730} r={95} kind="close" press={press} lit={press} glow={YEL} />
          <g transform="translate(770 630)">
            <rect x={-30} y={-232} width={60} height={40} rx={10} fill={DARK} stroke={INK} strokeWidth={7} />
            <circle r={190} fill={CREAM} stroke={INK} strokeWidth={10} />
            <circle r={150} fill="none" stroke={PINK} strokeWidth={26} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - sw} transform="rotate(-90)" />
            <text y={30} fontFamily="B8" fontSize={90} fill={INK} textAnchor="middle">{(sw * 6).toFixed(1)}s</text>
          </g>
        </g>
      </svg>
      <div style={{position: 'absolute', top: 960, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 92, color: YEL, textShadow: OUT, transform: `scale(${spring({frame: f - 25, fps: FPS, config: {damping: 10}})})`}}>faster or not?</div>
      <Pill text="✅ faster" x={330} y={1150} at={40} bg={GREEN} color={INK} size={54} />
      <Pill text="❌ nope" x={750} y={1150} at={50} bg={RED} size={54} />
      <div style={{position: 'absolute', left: 390, top: 1270, transform: `scale(${spring({frame: f - 60, fps: FPS, config: {damping: 10}}) * (tapped && f < 108 ? 0.9 : 1)})`, background: tapped ? '#888' : PINK, color: '#fff', fontFamily: 'B8', fontSize: 50, padding: '8px 44px', borderRadius: 999, boxShadow: OUT}}>{tapped ? 'following' : 'follow'}</div>
      <div style={{position: 'absolute', left: 600 + hand * 260, top: 1290 - hand * 250, fontSize: 110, opacity: f > 66 ? 1 : 0}}>👆</div>
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: RED}, law: {C: Law, hue: TEAL}, timer: {C: Timer, hue: ORG}, twist: {C: Twist, hue: SKY},
  cross: {C: Cross, hue: GREEN}, why: {C: Why, hue: PURPLE}, cta: {C: Ask, hue: PINK},
};
