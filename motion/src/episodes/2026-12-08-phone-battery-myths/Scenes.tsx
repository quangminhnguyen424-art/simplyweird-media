import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, Counter, SwapCards, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'phone battery myths, busted';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const GREEN = '#5BC27A', PURPLE = '#9B5CFF', BODY = '#2B2B45', SCREEN = '#1D2B4F', GREY = '#8A8AA0';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 140, size = 96, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

/* ---------- drawn props ---------- */

const levelColor = (l: number) => (l < 0.2 ? RED : l < 0.5 ? ORG : GREEN);

/** Horizontal battery. level 0..1. (x, y) = top-left. */
const Battery: React.FC<{x: number; y: number; w: number; h: number; level: number; label?: boolean; color?: string; wear?: number}> = ({x, y, w, h, level, label = true, color, wear = 0}) => {
  const m = h * 0.12, L = Math.max(0, Math.min(1, level));
  const c = color ?? levelColor(L);
  return (
    <g>
      <rect x={x + w} y={y + h * 0.3} width={h * 0.16} height={h * 0.4} rx={h * 0.05} fill={CREAM} stroke={INK} strokeWidth={8} />
      <rect x={x} y={y} width={w} height={h} rx={h * 0.18} fill={CREAM} stroke={INK} strokeWidth={10} />
      <rect x={x + m} y={y + m} width={w - 2 * m} height={h - 2 * m} rx={h * 0.1} fill="#E6DDC6" />
      {L > 0.005 && <rect x={x + m} y={y + m} width={(w - 2 * m) * L} height={h - 2 * m} rx={h * 0.1} fill={c} />}
      {wear > 0 && (
        <g opacity={wear} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round">
          <path d={`M ${x + w * 0.3} ${y + m} l 30 ${h * 0.25} l -24 ${h * 0.2} l 36 ${h * 0.3}`} />
          <path d={`M ${x + w * 0.68} ${y + h - m} l -26 ${-h * 0.28} l 30 ${-h * 0.2}`} />
        </g>
      )}
      {label && <text x={x + w / 2} y={y + h * 0.66} textAnchor="middle" fontFamily="B8" fontSize={h * 0.46} fill={INK}>{Math.round(L * 100)}%</text>}
    </g>
  );
};

/** Phone outline with a screen; children drawn on top. */
const Phone: React.FC<{x: number; y: number; w: number; h: number; children?: React.ReactNode}> = ({x, y, w, h, children}) => {
  const m = w * 0.06;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={w * 0.13} fill={BODY} stroke={INK} strokeWidth={10} />
      <rect x={x + m} y={y + m * 1.6} width={w - 2 * m} height={h - m * 3.2} rx={w * 0.06} fill={SCREEN} />
      <rect x={x + w / 2 - w * 0.12} y={y + m * 0.55} width={w * 0.24} height={m * 0.5} rx={m * 0.25} fill={INK} />
      {children}
    </g>
  );
};

/** Cable + plug coming from below, plug tip at (x, y). */
const Plug: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <path d={`M ${x} ${y + 110} C ${x} ${y + 260} ${x - 160} ${y + 220} ${x - 200} ${y + 400}`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
    <path d={`M ${x} ${y + 110} C ${x} ${y + 260} ${x - 160} ${y + 220} ${x - 200} ${y + 400}`} fill="none" stroke="#EEE" strokeWidth={12} strokeLinecap="round" />
    <rect x={x - 34} y={y + 20} width={68} height={100} rx={14} fill="#EEE" stroke={INK} strokeWidth={8} />
    <rect x={x - 18} y={y - 6} width={36} height={30} rx={5} fill={GREY} stroke={INK} strokeWidth={6} />
  </g>
);

const Bolt: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number}> = ({x, y, s = 1, rot = 0, o = 1}) => (
  <polygon transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} points="4,-44 -22,6 -4,6 -12,44 24,-8 6,-8 14,-44" fill={YEL} stroke={INK} strokeWidth={5} strokeLinejoin="round" opacity={o} />
);

const Moon: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={CREAM} stroke={INK} strokeWidth={8} />
    <circle cx={x + r * 0.45} cy={y - r * 0.25} r={r * 0.85} fill={SCREEN} />
  </g>
);

const Sun: React.FC<{x: number; y: number; r: number; spin?: number}> = ({x, y, r, spin = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${spin})`}>
    {Array.from({length: 10}).map((_, i) => (
      <rect key={i} x={-10} y={-r * 1.75} width={20} height={r * 0.5} rx={10} fill={YEL} stroke={INK} strokeWidth={5} transform={`rotate(${i * 36})`} />
    ))}
    <circle r={r} fill={YEL} stroke={INK} strokeWidth={9} />
    <circle cx={-r * 0.3} cy={-r * 0.1} r={r * 0.09} fill={INK} />
    <circle cx={r * 0.3} cy={-r * 0.1} r={r * 0.09} fill={INK} />
    <path d={`M ${-r * 0.3} ${r * 0.3} Q 0 ${r * 0.5} ${r * 0.3} ${r * 0.3}`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
  </g>
);

/** Drop of sweat. */
const Drop: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M 0 -40 C 22 -8 28 8 0 26 C -28 8 -22 -8 0 -40 Z" fill={SKY} stroke={INK} strokeWidth={5} />
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const lvl = interpolate(f, [0, 40, 70, 100, 130, 160], [1, 0.08, 0.9, 0.3, 1, 0.55], {...clamp});
  const shake = f > 120 ? Math.sin(f * 1.3) * 4 : 0;
  const stamp = spring({frame: f - 125, fps: FPS, config: {damping: 8}});
  return (
    <AbsoluteFill>
      <Slam words={['BATTERY', 'MYTHS']} at={4} y={150} size={128} gap={8} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(${shake} 0)`}>
          <Battery x={190} y={560} w={640} h={300} level={lvl} />
          {f > 40 && f < 70 && <Bolt x={540} y={500} s={1.6} />}
        </g>
        {['?', '?', '!'].map((q, i) => {
          const s = spring({frame: f - 20 - i * 14, fps: FPS, config: {damping: 9}});
          return <text key={i} x={240 + i * 300} y={1050 + Math.sin(f / 7 + i) * 14} textAnchor="middle" fontFamily="B8" fontSize={130 * s} fill={[PINK, TEAL, YEL][i]} stroke={INK} strokeWidth={6}>{q}</text>;
        })}
      </svg>
      {f > 125 && (
        <div style={{position: 'absolute', top: 760, width: '100%', textAlign: 'center'}}>
          <span style={{display: 'inline-block', fontFamily: 'B8', fontSize: 120, color: RED, border: `12px solid ${RED}`, borderRadius: 24, padding: '0 34px', background: '#14142Bcc',
            transform: `rotate(-12deg) scale(${2 - stamp})`, opacity: stamp}}>BUSTED</span>
        </div>
      )}
      <Huh mood="shocked" x={900} y={1130} h={230} at={60} />
    </AbsoluteFill>
  );
};

const Drain: React.FC = () => {
  const f = useCurrentFrame();
  const a = spring({frame: f - 85, fps: FPS, config: {damping: 11}});
  const b = spring({frame: f - 135, fps: FPS, config: {damping: 11}});
  const xOut = interpolate(f, [110, 125], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Counter n={1} of={3} y={130} color={ORG} />
      <SwapCards before="drain to 0% first" after="no memory! 🧠🚫" label="nope..." at={8} y={240} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(290 1150) scale(${a})`} opacity={Math.min(1, a)}>
          <rect x={-70} y={-150} width={140} height={300} rx={22} fill={GREY} stroke={INK} strokeWidth={8} />
          <rect x={-28} y={-176} width={56} height={30} rx={8} fill={GREY} stroke={INK} strokeWidth={7} />
          <text y={22} textAnchor="middle" fontFamily="B8" fontSize={64} fill={INK}>Ni</text>
          <text y={215} textAnchor="middle" fontFamily="B8" fontSize={42} fill="#fff" stroke={INK} strokeWidth={2}>old</text>
          <path d="M -110 -170 L 110 170 M 110 -170 L -110 170" stroke={RED} strokeWidth={18} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - xOut} />
        </g>
        <g transform={`translate(760 1150) scale(${b})`} opacity={Math.min(1, b)}>
          <Phone x={-110} y={-190} w={220} h={380}>
            <Battery x={-70} y={-30} w={130} h={60} level={0.6} label={false} />
          </Phone>
          <text y={250} textAnchor="middle" fontFamily="B8" fontSize={42} fill={YEL} stroke={INK} strokeWidth={2}>lithium ✓</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const Deep: React.FC = () => {
  const f = useCurrentFrame();
  const drain = interpolate(f, [5, 70], [0.9, 0.02], {...clamp, easing: ease});
  const tops = interpolate(f, [100, 120, 135, 150, 165, 180], [0.45, 0.75, 0.6, 0.85, 0.65, 0.8], clamp);
  const phase2 = f >= 95;
  const wear = interpolate(f, [55, 75], [0, 1], clamp) * (phase2 ? 0 : 1);
  return (
    <AbsoluteFill>
      {!phase2 ? <Big y={150} size={92} color={RED}>deep drain = wear 😬</Big> : <Big y={150} size={92} color={GREEN} at={95}>little top ups = fine 👍</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Battery x={170} y={520} w={680} h={300} level={phase2 ? tops : drain} wear={wear} />
        {phase2 && <Plug x={540} y={880} />}
        {phase2 && [0, 1, 2].map((i) => {
          const k = (f - 100 - i * 25);
          return k > 0 && k < 18 ? <Bolt key={i} x={330 + i * 190} y={470} s={1.3} rot={(i - 1) * 15} /> : null;
        })}
      </svg>
      {phase2 && <Pill text="☕ 40% → 80%" x={540} y={1290} at={110} bg={TEAL} />}
      {!phase2 && <Huh mood="shocked" x={880} y={1050} h={230} at={60} />}
    </AbsoluteFill>
  );
};

const Cycle: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [20, 60], [0, 0.75], {...clamp, easing: ease});
  const b = interpolate(f, [95, 125], [0, 0.25], {...clamp, easing: ease});
  const merge = interpolate(f, [150, 180], [0, 1], {...clamp, easing: ease});
  const done = spring({frame: f - 182, fps: FPS, config: {damping: 9}});
  const W = 760, X = 160;
  const rowY = (i: number) => interpolate(merge, [0, 1], [i === 0 ? 520 : 820, 700]);
  return (
    <AbsoluteFill>
      <Big y={140} size={86} color="#fff">1 charge cycle =</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <text x={X} y={rowY(0) - 24} fontFamily="B8" fontSize={50} fill={SKY} stroke={INK} strokeWidth={2} opacity={1 - merge}>today</text>
        <text x={X + W} y={rowY(1) - 24} textAnchor="end" fontFamily="B8" fontSize={50} fill={PINK} stroke={INK} strokeWidth={2} opacity={(f > 90 ? 1 : 0) * (1 - merge)}>tomorrow</text>
        <rect x={X} y={rowY(0)} width={W} height={150} rx={30} fill="#ffffff18" stroke="#fff" strokeWidth={6} opacity={1 - merge * 0.5} />
        {f > 90 && <rect x={X} y={rowY(1)} width={W} height={150} rx={30} fill="#ffffff18" stroke="#fff" strokeWidth={6} opacity={1 - merge} />}
        <rect x={X} y={rowY(0)} width={W * a} height={150} rx={30} fill={SKY} stroke={INK} strokeWidth={6} />
        {f > 90 && <rect x={X + W * 0.75 * merge} y={rowY(1)} width={W * b} height={150} rx={30} fill={PINK} stroke={INK} strokeWidth={6} />}
        <text x={X + 40} y={rowY(0) + 100} fontFamily="B8" fontSize={72} fill={INK}>{Math.round(a * 100)}%</text>
        {f > 95 && <text x={X + W * 0.75 * merge + 20} y={rowY(1) + 100} fontFamily="B8" fontSize={64} fill={INK}>{Math.round(b * 100)}%</text>}
        {merge > 0.99 && <rect x={X - 12} y={688} width={W + 24} height={174} rx={38} fill="none" stroke={YEL} strokeWidth={12} transform={`translate(540 775) scale(${0.9 + 0.1 * done}) translate(-540 -775)`} />}
      </svg>
      {f > 182 && (
        <div style={{position: 'absolute', top: 960, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 110, color: YEL, textShadow: OUT, transform: `scale(${done})`}}>= just 1 cycle!</div>
      )}
      <Huh mood="explaining" x={900} y={1140} h={210} at={10} />
    </AbsoluteFill>
  );
};

const Night: React.FC = () => {
  const f = useCurrentFrame();
  const lvl = interpolate(f, [100, 150], [0.7, 1], {...clamp, easing: ease});
  const full = f > 150;
  const stop = spring({frame: f - 152, fps: FPS, config: {damping: 9}});
  return (
    <AbsoluteFill>
      <Counter n={2} of={3} y={130} color={PURPLE} />
      <SwapCards before="overnight fries it 🔥" after="it stops when full" label="nope..." at={6} y={240} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}} opacity={interpolate(f, [80, 95], [0, 1], clamp)}>
        <Moon x={170} y={1120} r={80} />
        {[0, 1, 2].map((i) => <text key={i} x={270 + i * 46} y={1060 - i * 40 - ((f / 2) % 20)} fontFamily="B8" fontSize={44 + i * 8} fill="#fff" opacity={0.8}>z</text>)}
        <Battery x={430} y={1070} w={380} h={170} level={lvl} />
        {!full && Math.floor(f / 6) % 2 === 0 && <Bolt x={620} y={1030} s={1.1} />}
      </svg>
      {full && <Pill text="⏸ charging stopped" x={620} y={1340} at={152} bg={GREEN} size={44} />}
      {full && <div style={{position: 'absolute', left: 860, top: 1120, fontSize: 90, transform: `scale(${stop})`}}>✅</div>}
    </AbsoluteFill>
  );
};

const Full: React.FC = () => {
  const f = useCurrentFrame();
  const p1 = f < 115;
  // part 1: stuck at 100% with sweat; part 2: timeline that waits then finishes
  const t = interpolate(f, [125, 225], [0, 1], clamp);
  const lvl = interpolate(t, [0, 0.3, 0.8, 1], [0.3, 0.8, 0.8, 1], clamp);
  const hours = ['11pm', '1am', '3am', '5am', '7am'];
  const alarm = spring({frame: f - 222, fps: FPS, config: {damping: 8}});
  return (
    <AbsoluteFill>
      {p1 ? <Big y={140} size={74} color={ORG}>100% for hours = stress 😓</Big> : <Big y={140} size={88} color={TEAL} at={115}>wait… then finish ⏰</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {p1 ? (
          <g>
            <Battery x={170} y={520} w={680} h={300} level={1} color={ORG} />
            {[0, 1, 2].map((i) => <Drop key={i} x={200 + i * 330} y={470 + ((f * 3 + i * 40) % 120)} s={1.2} />)}
            {[...Array(4)].map((_, i) => {
              const s = spring({frame: f - 20 - i * 18, fps: FPS, config: {damping: 10}});
              return <text key={i} x={210 + i * 210} y={1010} textAnchor="middle" fontFamily="B8" fontSize={70 * s} fill="#fff" stroke={INK} strokeWidth={3}>{['1h', '3h', '5h', '8h'][i]}</text>;
            })}
          </g>
        ) : (
          <g>
            <Battery x={250} y={460} w={560} h={250} level={lvl} />
            <line x1={140} y1={960} x2={940} y2={960} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
            {hours.map((h, i) => (
              <g key={h}>
                <circle cx={140 + i * 200} cy={960} r={14} fill="#fff" />
                <text x={140 + i * 200} y={1040} textAnchor="middle" fontFamily="B8" fontSize={44} fill="#fff" stroke={INK} strokeWidth={2}>{h}</text>
              </g>
            ))}
            <circle cx={140 + 800 * t} cy={960} r={30} fill={YEL} stroke={INK} strokeWidth={7} />
            {t > 0.3 && t < 0.8 && <text x={140 + 800 * t} y={900} textAnchor="middle" fontFamily="B8" fontSize={56} fill={SKY} stroke={INK} strokeWidth={2}>zzz…</text>}
            <text x={900} y={1250} textAnchor="middle" fontSize={130 * alarm}>⏰</text>
          </g>
        )}
      </svg>
      <Huh mood={p1 ? 'thinking' : 'laughing'} x={160} y={1140} h={200} at={p1 ? 30 : 230} />
    </AbsoluteFill>
  );
};

const Apps: React.FC = () => {
  const f = useCurrentFrame();
  const cards = [PINK, TEAL, ORG];
  const phase = f < 120 ? 0 : f < 190 ? 1 : 2;
  const no = spring({frame: f - 125, fps: FPS, config: {damping: 7}});
  return (
    <AbsoluteFill>
      <Counter n={3} of={3} y={130} color={PINK} />
      {phase === 0 && <Big y={220} size={84} color="#fff">swipe apps away? 👋</Big>}
      {phase === 1 && <Big y={220} size={84} color={YEL} at={120}>Apple's software boss:</Big>}
      {phase === 2 && <Big y={220} size={80} color={ORG} at={190}>restart = MORE power ⚡</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {phase === 0 && cards.map((c, i) => {
          const fly = interpolate(f, [40 + i * 22, 58 + i * 22], [0, 1], {...clamp, easing: ease});
          const x = 220 + i * 200, y = 820 - fly * 900;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${(i - 1) * 6 - fly * 20})`} opacity={1 - fly * 0.6}>
              <rect x={-150} y={-260} width={300} height={520} rx={40} fill={SCREEN} stroke={INK} strokeWidth={9} />
              <rect x={-150} y={-260} width={300} height={90} rx={40} fill={c} stroke={INK} strokeWidth={9} />
              <rect x={-100} y={-120} width={200} height={30} rx={15} fill="#ffffff55" />
              <rect x={-100} y={-60} width={140} height={30} rx={15} fill="#ffffff55" />
              <rect x={-100} y={0} width={180} height={30} rx={15} fill="#ffffff55" />
            </g>
          );
        })}
        {phase === 0 && <text x={540} y={1260 - (f % 30) * 4} textAnchor="middle" fontSize={110}>👆</text>}
        {phase === 1 && (
          <g transform={`translate(540 760) scale(${no})`}>
            <path d="M -330 -230 H 330 Q 380 -230 380 -180 V 140 Q 380 190 330 190 H -40 L -140 300 L -120 190 H -330 Q -380 190 -380 140 V -180 Q -380 -230 -330 -230 Z" fill={CREAM} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
            <text y={60} textAnchor="middle" fontFamily="B8" fontSize={240} fill={RED}>No.</text>
          </g>
        )}
        {phase === 2 && (() => {
          const m1 = interpolate(f, [195, 230], [0, 0.35], {...clamp, easing: ease});
          const m2 = interpolate(f, [215, 255], [0, 0.85], {...clamp, easing: ease});
          return (
            <g>
              {[['resume', m1, TEAL, 520], ['restart', m2, RED, 800]].map(([lab, m, c, y]) => (
                <g key={lab as string}>
                  <text x={150} y={(y as number) - 20} fontFamily="B8" fontSize={56} fill="#fff" stroke={INK} strokeWidth={2}>{lab as string}</text>
                  <rect x={150} y={y as number} width={780} height={110} rx={55} fill="#ffffff18" stroke="#fff" strokeWidth={6} />
                  <rect x={150} y={y as number} width={Math.max(110, 780 * (m as number))} height={110} rx={55} fill={c as string} stroke={INK} strokeWidth={6} />
                  <text x={150 + Math.max(110, 780 * (m as number)) - 60} y={(y as number) + 78} textAnchor="middle" fontSize={60}>⚡</text>
                </g>
              ))}
            </g>
          );
        })()}
      </svg>
      {phase === 1 && <Huh mood="laughing" x={880} y={1130} h={220} at={135} />}
      {phase === 2 && <Huh mood="explaining" x={880} y={1130} h={220} at={200} />}
    </AbsoluteFill>
  );
};

const Heat: React.FC = () => {
  const f = useCurrentFrame();
  const temp = interpolate(f, [60, 150], [60, 95], {...clamp, easing: ease});
  const fill = (temp - 40) / 70;
  const tubeTop = 480, tubeH = 720;
  return (
    <AbsoluteFill>
      <Slam words={['THE', 'REAL', 'KILLER:']} at={2} y={140} size={92} gap={6} />
      {f > 30 && <Big y={260} size={150} color={RED} at={30}>HEAT 🔥</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g>
          <rect x={210} y={tubeTop} width={120} height={tubeH} rx={60} fill={CREAM} stroke={INK} strokeWidth={10} />
          <rect x={236} y={tubeTop + tubeH - tubeH * fill} width={68} height={tubeH * fill} rx={34} fill={RED} />
          <circle cx={270} cy={tubeTop + tubeH + 40} r={95} fill={RED} stroke={INK} strokeWidth={10} />
          {[0.2, 0.4, 0.6, 0.8].map((k) => <line key={k} x1={330} y1={tubeTop + tubeH * k} x2={370} y2={tubeTop + tubeH * k} stroke="#fff" strokeWidth={6} />)}
          <line x1={330} y1={tubeTop + tubeH - tubeH * (55 / 70)} x2={420} y2={tubeTop + tubeH - tubeH * (55 / 70)} stroke={YEL} strokeWidth={8} strokeDasharray="14 10" />
        </g>
        <g transform={`translate(0 ${Math.sin(f / 3) * (f > 150 ? 4 : 0)})`}>
          <Battery x={480} y={780} w={420} h={190} level={0.8} color={f > 150 ? ORG : GREEN} label={false} wear={interpolate(f, [160, 190], [0, 1], clamp)} />
          {f > 150 && [0, 1].map((i) => <Drop key={i} x={560 + i * 240} y={740 + ((f * 3 + i * 50) % 90)} s={1.1} />)}
        </g>
      </svg>
      <div style={{position: 'absolute', left: 430, top: 560, fontFamily: 'B8', fontSize: 110, color: '#fff', textShadow: OUT}}>
        <Count from={60} to={95} at={60} len={90} suffix="°F" />
      </div>
      {f > 160 && <Pill text="permanent damage" x={690} y={1110} at={160} bg={RED} size={50} />}
      {f > 160 && <Pill text="above 95°F / 35°C" x={690} y={1250} at={175} bg={INK} color={YEL} size={44} />}
    </AbsoluteFill>
  );
};

const Car: React.FC = () => {
  const f = useCurrentFrame();
  const cap = interpolate(f, [110, 200], [1, 0.65], {...clamp, easing: ease});
  const glare = 0.5 + 0.5 * Math.sin(f / 8);
  const villain = spring({frame: f - 215, fps: FPS, config: {damping: 8}});
  return (
    <AbsoluteFill>
      <Big y={140} size={80} color="#fff">1 year at 40°C, full 🔋</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* windshield + sun */}
        <path d="M 120 300 Q 540 230 960 300 L 1000 660 L 80 660 Z" fill="#7FB2FF55" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <Sun x={780} y={420} r={70} spin={f * 0.8} />
        <circle cx={780} cy={420} r={150 + glare * 20} fill={YEL} opacity={0.15} />
        {/* dashboard */}
        <path d="M 40 660 H 1040 V 760 Q 540 830 40 760 Z" fill="#3A3A58" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <g transform="translate(360 600) rotate(-8)">
          <rect x={-90} y={-60} width={180} height={90} rx={18} fill={BODY} stroke={INK} strokeWidth={7} />
          <rect x={-78} y={-50} width={156} height={70} rx={10} fill={SCREEN} />
          {[0, 1, 2].map((i) => <path key={i} d={`M ${-50 + i * 50} -80 q 12 -24 0 -48 q -12 -24 0 -48`} fill="none" stroke={RED} strokeWidth={7} strokeLinecap="round" opacity={0.4 + 0.6 * ((Math.floor(f / 5) + i) % 2)} transform={`translate(0 ${-(f % 20)})`} />)}
        </g>
        {/* capacity bar */}
        <text x={150} y={930} fontFamily="B8" fontSize={52} fill="#fff" stroke={INK} strokeWidth={2}>battery capacity</text>
        <rect x={150} y={960} width={780} height={150} rx={30} fill="#ffffff18" stroke="#fff" strokeWidth={6} />
        <rect x={150} y={960} width={780 * cap} height={150} rx={30} fill={cap > 0.8 ? GREEN : ORG} stroke={INK} strokeWidth={6} />
        {f > 200 && <rect x={150 + 780 * 0.65} y={960} width={780 * 0.35} height={150} rx={30} fill={RED} opacity={0.35} stroke={RED} strokeWidth={6} strokeDasharray="18 12" />}
        <text x={190} y={1062} fontFamily="B8" fontSize={76} fill={INK}>{Math.round(cap * 100)}%</text>
        {f > 200 && <text x={150 + 780 * 0.825} y={1060} textAnchor="middle" fontFamily="B8" fontSize={64} fill="#fff" stroke={INK} strokeWidth={3}>1/3 gone</text>}
      </svg>
      {f > 215 && (
        <div style={{position: 'absolute', top: 1170, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 96, color: RED, textShadow: OUT, transform: `scale(${villain}) rotate(${(1 - villain) * 10}deg)`}}>
          dashboard = villain 😈
        </div>
      )}
      <Huh mood="shocked" x={950} y={790} h={160} at={205} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: SKY}, drain: {C: Drain, hue: ORG}, deep: {C: Deep, hue: RED}, cycle: {C: Cycle, hue: TEAL},
  night: {C: Night, hue: PURPLE}, full: {C: Full, hue: SKY}, apps: {C: Apps, hue: PINK}, heat: {C: Heat, hue: RED},
  car: {C: Car, hue: ORG}, cta: {C: CTA, hue: PINK},
};
