import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'why leap years exist';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const GREEN = '#5BC27A', PURPLE = '#9B5CFF', SKIN = '#F2C49B', LAUREL = '#3FA34D', SNOW = '#DDEBFF';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 130, size = 100, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, left: 40, right: 40, textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

/* ---------- drawn props ---------- */

/** Tear-off calendar page centred at (x, y), width w. */
const Page: React.FC<{x: number; y: number; w: number; month: string; num: string; rot?: number; op?: number; sy?: number; hdr?: string; numColor?: string}> = ({x, y, w, month, num, rot = 0, op = 1, sy = 1, hdr = RED, numColor = INK}) => {
  const h = w * 1.1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(1 ${sy})`} opacity={op}>
      <rect x={-w / 2} y={-h / 2 + 14} width={w} height={h} rx={w * 0.08} fill="#0006" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.08} fill={CREAM} stroke={INK} strokeWidth={Math.max(5, w * 0.022)} />
      <path d={`M ${-w / 2} ${-h / 2 + w * 0.08} Q ${-w / 2} ${-h / 2} ${-w / 2 + w * 0.08} ${-h / 2} L ${w / 2 - w * 0.08} ${-h / 2} Q ${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + w * 0.08} L ${w / 2} ${-h / 2 + w * 0.3} L ${-w / 2} ${-h / 2 + w * 0.3} Z`} fill={hdr} stroke={INK} strokeWidth={Math.max(5, w * 0.022)} />
      {[-0.25, 0.25].map((k) => <rect key={k} x={w * k - w * 0.03} y={-h / 2 - w * 0.07} width={w * 0.06} height={w * 0.15} rx={w * 0.03} fill="#888" stroke={INK} strokeWidth={4} />)}
      <text x={0} y={-h / 2 + w * 0.22} textAnchor="middle" fontFamily="B8" fontSize={w * 0.15} fill="#fff">{month}</text>
      <text x={0} y={h / 2 - w * 0.2} textAnchor="middle" fontFamily="B8" fontSize={w * 0.5} fill={numColor}>{num}</text>
    </g>
  );
};

const Earth: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 52}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={SKY} stroke={INK} strokeWidth={8} />
    <path d={`M ${-r * 0.6} ${-r * 0.3} q ${r * 0.3} ${-r * 0.4} ${r * 0.6} ${-r * 0.1} q ${r * 0.1} ${r * 0.4} ${-r * 0.3} ${r * 0.5} z`} fill={GREEN} stroke={INK} strokeWidth={4} />
    <path d={`M ${r * 0.2} ${r * 0.2} q ${r * 0.4} ${-r * 0.2} ${r * 0.5} ${r * 0.2} q ${-r * 0.2} ${r * 0.4} ${-r * 0.5} ${r * 0.2} z`} fill={GREEN} stroke={INK} strokeWidth={4} />
  </g>
);

const Sun: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 110}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`rotate(${f * 0.8})`}>
        {Array.from({length: 12}).map((_, i) => <rect key={i} x={-10} y={-r - 50} width={20} height={36} rx={10} fill={ORG} stroke={INK} strokeWidth={5} transform={`rotate(${i * 30})`} />)}
      </g>
      <circle r={r} fill={YEL} stroke={INK} strokeWidth={10} />
      <circle cx={-r * 0.32} cy={-r * 0.1} r={r * 0.08} fill={INK} />
      <circle cx={r * 0.32} cy={-r * 0.1} r={r * 0.08} fill={INK} />
      <path d={`M ${-r * 0.3} ${r * 0.25} Q 0 ${r * 0.5} ${r * 0.3} ${r * 0.25}`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};

const XMark: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={RED} strokeWidth={22} strokeLinecap="round">
    <path d="M -60 -60 L 60 60 M 60 -60 L -60 60" />
  </g>
);

const Check: React.FC<{x: number; y: number; s: number; rot?: number}> = ({x, y, s, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <circle r={80} fill={GREEN} stroke={INK} strokeWidth={10} />
    <path d="M -38 2 L -10 30 L 40 -26" fill="none" stroke="#fff" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

const Stamp: React.FC<{x: number; y: number; text: string; at: number; color?: string; size?: number; rot?: number; bg?: string}> = ({x, y, text, at, color = RED, size = 100, rot = -14, bg = 'none'}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 9, stiffness: 180}});
  if (f < at) return null;
  const w = text.length * size * 0.62 + 80;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${2.4 - s * 1.4})`} opacity={Math.min(1, s * 1.5)}>
      <rect x={-w / 2} y={-size * 0.72} width={w} height={size * 1.4} rx={20} fill={bg} stroke={color} strokeWidth={14} />
      <text y={size * 0.36} textAnchor="middle" fontFamily="B8" fontSize={size} fill={color}>{text}</text>
    </g>
  );
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const flip = interpolate(f, [34, 50], [0, 1], {...clamp, easing: ease});
  const sy = Math.abs(Math.cos(flip * Math.PI));
  const pageIn = spring({frame: f - 2, fps: FPS, config: {damping: 10}});
  const sep = spring({frame: f - 100, fps: FPS, config: {damping: 10}});
  const phaseB = f >= 100;
  return (
    <AbsoluteFill>
      {f < 100 ? <Big y={130} size={104} color="#fff">a bonus day? 🎁</Big>
        : f < 170 ? <Big y={130} size={100} at={100}>then... poof 💨</Big>
        : <Slam words={['11', 'DAYS', 'GONE?!']} at={170} y={130} size={120} gap={6} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!phaseB && (
          <g transform={`translate(540 800) scale(${pageIn}) translate(-540 -800)`}>
            <Page x={540} y={800} w={480} month="FEBRUARY" num={flip < 0.5 ? '28' : '29'} sy={sy} hdr={flip < 0.5 ? RED : GREEN} numColor={flip < 0.5 ? INK : GREEN} />
          </g>
        )}
        {!phaseB && f > 50 && [0, 1, 2, 3, 4, 5].map((i) => {
          const s = spring({frame: f - 52 - i * 4, fps: FPS, config: {damping: 8}});
          const a = (i / 6) * Math.PI * 2 + f / 25;
          return <text key={i} x={540 + Math.cos(a) * 330} y={800 + Math.sin(a) * 360} textAnchor="middle" fontSize={70} opacity={s}>✨</text>;
        })}
        {phaseB && (
          <g transform={`translate(540 800) scale(${sep}) translate(-540 -800)`}>
            <Page x={540} y={800} w={480} month="SEPTEMBER" num="14" hdr={PURPLE} />
            {Array.from({length: 12}).map((_, j) => {
              const k = 13 - j; // draw 13 first, 2 on top
              const t0 = 118 + (k - 2) * 4.5;
              const p = interpolate(f, [t0, t0 + 22], [0, 1], {...clamp, easing: ease});
              if (p >= 1) return null;
              const dir = k % 2 ? 1 : -1;
              return <Page key={k} x={540 + dir * p * 660} y={800 + p * 380} w={480} month="SEPTEMBER" num={String(k)} hdr={PURPLE} rot={dir * p * 90} op={1 - p * 0.6} />;
            })}
          </g>
        )}
      </svg>
      {!phaseB && f > 54 && <Pill text="Feb 29 🎉" x={540} y={1330} at={54} bg={GREEN} size={56} />}
      {phaseB && f > 175 && <Pill text="Sep 2 ➜ Sep 14" x={540} y={1330} at={175} bg={RED} size={54} />}
      <Huh mood="shocked" x={930} y={1140} h={210} at={176} />
    </AbsoluteFill>
  );
};

const Orbit: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [12, 150], [0, 1], {...clamp, easing: ease});
  const extra = interpolate(f, [196, 236], [0, 1], {...clamp, easing: ease});
  const CX = 540, CY = 800, RX = 390, RY = 260;
  const ang = (-90 + p * 336 + extra * 24) * Math.PI / 180;
  const ex = CX + Math.cos(ang) * RX, ey = CY + Math.sin(ang) * RY;
  const gap = interpolate(f, [152, 176], [0, 1], {...clamp, easing: ease});
  const a0 = (-90 + 336) * Math.PI / 180;
  const gx = CX + Math.cos(a0) * RX, gy = CY + Math.sin(a0) * RY;
  const trail = Array.from({length: 40}).map((_, i) => {
    const a = (-90 + (i / 39) * p * 336) * Math.PI / 180;
    return `${i ? 'L' : 'M'} ${CX + Math.cos(a) * RX} ${CY + Math.sin(a) * RY}`;
  }).join(' ');
  return (
    <AbsoluteFill>
      {f < 152 ? (
        <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', fontFamily: 'B8', color: YEL, textShadow: OUT, lineHeight: 1}}>
          <div style={{fontSize: 130}}><Count to={365} at={12} len={138} /></div>
          <div style={{fontSize: 56, color: '#fff'}}>days on the calendar 📅</div>
        </div>
      ) : f < 196 ? <Big y={130} size={100} at={152}>¼ day short! 😬</Big>
        : <Big y={130} size={100} at={196} color="#fff">+ 6 hours to finish</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke="#ffffff44" strokeWidth={6} strokeDasharray="18 16" />
        <path d={trail} fill="none" stroke={TEAL} strokeWidth={10} strokeLinecap="round" opacity={0.8} />
        {gap > 0 && <path d={`M ${gx} ${gy} A ${RX} ${RY} 0 0 1 ${CX} ${CY - RY}`} fill="none" stroke={RED} strokeWidth={18} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - gap} />}
        <g transform={`translate(${CX} ${CY - RY})`}>
          <path d="M 0 0 L 0 -90" stroke={INK} strokeWidth={8} />
          <path d="M 0 -90 L 60 -72 L 0 -54 Z" fill={PINK} stroke={INK} strokeWidth={5} />
        </g>
        <Sun x={CX} y={CY} r={100} />
        <Earth x={ex} y={ey} r={50} />
      </svg>
      {f > 156 && f < 196 && <Pill text="missing ¼ day" x={300} y={500} at={156} bg={RED} size={46} />}
      {f > 206 && <Pill text="365 + ¼ = one lap 🌍" x={540} y={1260} at={206} bg={TEAL} color={INK} size={52} />}
      <Huh mood="thinking" x={130} y={1180} h={190} at={20} />
    </AbsoluteFill>
  );
};

const Drift: React.FC = () => {
  const f = useCurrentFrame();
  const years = interpolate(f, [20, 180], [0, 700], {...clamp, easing: ease});
  const CELL = 80, X0 = 60, MY = 600;
  const slide = (years / 700) * 442; // 168 days ≈ 5.5 months
  const seasons = [
    {c: SNOW, e: '❄️'}, {c: GREEN, e: '🌸'}, {c: YEL, e: '☀️'}, {c: ORG, e: '🍂'},
  ];
  const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  const end = f > 185;
  const pulse = 1 + 0.06 * Math.sin(f / 4);
  return (
    <AbsoluteFill>
      {f < 120 ? (
        <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', fontFamily: 'B8', color: YEL, textShadow: OUT, lineHeight: 1}}>
          <div style={{fontSize: 120}}>+<Count to={24} at={10} len={40} /> days</div>
          <div style={{fontSize: 56, color: '#fff'}}>every 100 years 🐌</div>
        </div>
      ) : <Big y={130} size={100} at={120}>July in winter?! ⛄</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <defs><clipPath id="band"><rect x={X0} y={MY + 130} width={CELL * 12} height={150} rx={20} /></clipPath></defs>
        {months.map((m, i) => {
          const hi = i === 6;
          return (
            <g key={i}>
              <rect x={X0 + i * CELL + 4} y={MY} width={CELL - 8} height={100} rx={14} fill={hi ? YEL : CREAM} stroke={INK} strokeWidth={6}
                transform={hi && end ? `translate(${X0 + i * CELL + CELL / 2} ${MY + 50}) scale(${pulse}) translate(${-(X0 + i * CELL + CELL / 2)} ${-(MY + 50)})` : undefined} />
              <text x={X0 + i * CELL + CELL / 2} y={MY + 70} textAnchor="middle" fontFamily="B8" fontSize={54} fill={INK}>{m}</text>
            </g>
          );
        })}
        <text x={540} y={MY - 24} textAnchor="middle" fontFamily="B8" fontSize={40} fill="#fff">calendar 📅</text>
        <g clipPath="url(#band)">
          {Array.from({length: 12}).map((_, k) => {
            const s = seasons[k % 4];
            const x = X0 - CELL + (k - 4) * CELL * 3 + slide; // winter starts on December
            return (
              <g key={k}>
                <rect x={x} y={MY + 130} width={CELL * 3} height={150} fill={s.c} stroke={INK} strokeWidth={6} />
                <text x={x + CELL * 1.5} y={MY + 230} textAnchor="middle" fontSize={76}>{s.e}</text>
              </g>
            );
          })}
        </g>
        <rect x={X0} y={MY + 130} width={CELL * 12} height={150} rx={20} fill="none" stroke={INK} strokeWidth={8} />
        <text x={540} y={MY + 340} textAnchor="middle" fontFamily="B8" fontSize={40} fill="#fff">real seasons 🌍</text>
        {end && <Arrow d={`M ${X0 + 6.5 * CELL} ${MY + 300} L ${X0 + 6.5 * CELL} ${MY + 180}`} progress={interpolate(f, [186, 200], [0, 1], clamp)} color={RED} w={14} />}
      </svg>
      <div style={{position: 'absolute', top: 1090, width: '100%', textAlign: 'center'}}>
        <span style={{display: 'inline-block', background: '#fff', color: INK, fontFamily: 'B8', fontSize: 60, padding: '6px 40px', borderRadius: 24, boxShadow: OUT}}>
          year {Math.round(years)}
        </span>
      </div>
      {f > 200 && <Pill text="🏖️ + 🧣 = ???" x={540} y={1300} at={200} bg={PINK} size={56} />}
      <Huh mood="shocked" x={930} y={1150} h={190} at={192} />
    </AbsoluteFill>
  );
};

const Caesar: React.FC = () => {
  const f = useCurrentFrame();
  const man = spring({frame: f - 2, fps: FPS, config: {damping: 11}});
  const shrink = interpolate(f, [70, 90], [0, 1], {...clamp, easing: ease});
  const mx = 540 - shrink * 340, my = 680 - shrink * 160, ms = (1 - shrink * 0.5) * man;
  const ok = spring({frame: f - 170, fps: FPS, config: {damping: 8}});
  const wob = f > 195 ? Math.sin(f / 2.5) * 14 : 0;
  return (
    <AbsoluteFill>
      {f < 80 ? <Big y={130} size={110} color="#fff">46 B.C. 🏛️</Big>
        : f < 170 ? <Big y={130} size={92} at={80}>+1 day every 4th year</Big>
        : f < 195 ? <Slam words={['SOLVED!']} at={170} y={130} size={130} />
        : <Big y={130} size={110} at={195}>...almost 🤏</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(${mx} ${my}) scale(${ms})`}>
          <path d="M -200 330 Q -200 160 0 150 Q 200 160 200 330 Z" fill="#fff" stroke={INK} strokeWidth={10} />
          <path d="M -150 190 Q 20 260 160 330" fill="none" stroke={RED} strokeWidth={34} />
          <rect x={-40} y={110} width={80} height={60} fill={SKIN} stroke={INK} strokeWidth={8} />
          <circle cx={0} cy={0} r={130} fill={SKIN} stroke={INK} strokeWidth={10} />
          <circle cx={-45} cy={-5} r={12} fill={INK} /><circle cx={45} cy={-5} r={12} fill={INK} />
          <path d="M -40 60 Q 0 85 40 60" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          {Array.from({length: 9}).map((_, i) => {
            const a = (-170 + i * 20) * Math.PI / 180;
            return <ellipse key={i} cx={Math.cos(a) * 130} cy={Math.sin(a) * 115 - 10} rx={34} ry={16} fill={LAUREL} stroke={INK} strokeWidth={5} transform={`rotate(${-170 + i * 20 + 90} ${Math.cos(a) * 130} ${Math.sin(a) * 115 - 10})`} />;
          })}
        </g>
        {f > 84 && [0, 1, 2, 3].map((i) => {
          const s = spring({frame: f - 88 - i * 12, fps: FPS, config: {damping: 10}});
          const last = i === 3;
          const bump = last ? spring({frame: f - 140, fps: FPS, config: {damping: 7}}) : 0;
          const x = 180 + i * 240, y = 960;
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${s * (1 + bump * 0.08)}) translate(${-x} ${-y})`}>
              <Page x={x} y={y} w={200} month={`YEAR ${i + 1}`} num={last && f > 140 ? '366' : '365'} hdr={last && f > 140 ? GREEN : SKY} numColor={last && f > 140 ? GREEN : INK} />
            </g>
          );
        })}
        {f > 170 && <Check x={760} y={520} s={ok} rot={wob} />}
      </svg>
      {f > 140 && <Pill text="+1 day 🎁" x={900} y={1180} at={140} bg={GREEN} size={48} />}
      <Huh mood="explaining" x={150} y={1170} h={190} at={100} />
    </AbsoluteFill>
  );
};

const Overshoot: React.FC = () => {
  const f = useCurrentFrame();
  const L = 140, W = 820; // axis 5:00 .. 6:00 over W px
  const b1 = interpolate(f, [8, 40], [0, 1], {...clamp, easing: ease});
  const b2 = interpolate(f, [56, 88], [0, 49 / 60], {...clamp, easing: ease});
  const over = interpolate(f, [100, 120], [0, 1], {...clamp, easing: ease});
  const hand = interpolate(f, [110, 160], [0, 11], {...clamp, easing: ease});
  const CX = 540, CY = 1170, R = 135;
  const wedge = (m: number) => {
    const a = (m / 60) * Math.PI * 2;
    return `M ${CX} ${CY} L ${CX} ${CY - R} A ${R} ${R} 0 0 1 ${CX + Math.sin(a) * R} ${CY - Math.cos(a) * R} Z`;
  };
  return (
    <AbsoluteFill>
      {f < 56 ? <Big y={130} size={96} color="#fff">Caesar: ¼ day = 6 h</Big>
        : f < 100 ? <Big y={130} size={96} at={56} color="#fff">real: 5 h 49 min</Big>
        : <Big y={130} size={100} at={100}>11 min too long ⏱️</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {[0, 30, 60].map((m) => (
          <g key={m}>
            <line x1={L + (m / 60) * W} y1={380} x2={L + (m / 60) * W} y2={820} stroke="#ffffff55" strokeWidth={4} strokeDasharray="12 10" />
            <text x={L + (m / 60) * W} y={360} textAnchor="middle" fontFamily="B6" fontSize={38} fill="#ffffffcc">{m === 0 ? '5:00' : m === 30 ? '5:30' : '6:00'}</text>
          </g>
        ))}
        <text x={L - 20} y={500} textAnchor="end" fontSize={60}>🏛️</text>
        <rect x={L} y={440} width={W * b1} height={110} rx={20} fill={PINK} stroke={INK} strokeWidth={8} />
        <text x={L - 20} y={720} textAnchor="end" fontSize={60}>🌍</text>
        <rect x={L} y={660} width={W * b2} height={110} rx={20} fill={TEAL} stroke={INK} strokeWidth={8} />
        {over > 0 && (
          <g opacity={over}>
            <rect x={L + W * 49 / 60} y={440} width={W * 11 / 60} height={110} rx={10} fill={RED} stroke={INK} strokeWidth={8} />
            <path d={`M ${L + W * 49 / 60} 580 L ${L + W * 49 / 60} 640 M ${L + W} 580 L ${L + W} 640 M ${L + W * 49 / 60} 610 L ${L + W} 610`} stroke={YEL} strokeWidth={8} />
          </g>
        )}
        {f > 104 && (
          <g>
            <circle cx={CX} cy={CY} r={R} fill={CREAM} stroke={INK} strokeWidth={10} />
            <path d={wedge(Math.max(0.01, hand))} fill={RED} opacity={0.8} />
            {Array.from({length: 12}).map((_, i) => <line key={i} x1={CX + Math.sin(i * Math.PI / 6) * (R - 22)} y1={CY - Math.cos(i * Math.PI / 6) * (R - 22)} x2={CX + Math.sin(i * Math.PI / 6) * (R - 6)} y2={CY - Math.cos(i * Math.PI / 6) * (R - 6)} stroke={INK} strokeWidth={6} />)}
            <line x1={CX} y1={CY} x2={CX + Math.sin(hand / 60 * Math.PI * 2) * (R - 30)} y2={CY - Math.cos(hand / 60 * Math.PI * 2) * (R - 30)} stroke={INK} strokeWidth={10} strokeLinecap="round" />
            <circle cx={CX} cy={CY} r={12} fill={INK} />
          </g>
        )}
      </svg>
      {f > 110 && <Pill text="+11 min" x={L + W * 54.5 / 60} y={880} at={110} bg={RED} size={46} />}
      {f > 150 && <Pill text="every year 🔁" x={840} y={1260} at={150} bg={YEL} color={INK} size={44} />}
      <Huh mood="curious" x={160} y={1160} h={180} at={30} />
    </AbsoluteFill>
  );
};

const Gregory: React.FC = () => {
  const f = useCurrentFrame();
  const phaseB = f >= 112;
  const fill = interpolate(f, [10, 95], [0, 1], {...clamp, easing: ease});
  const GX = 120, GY = 470, C = 120, RH = 130;
  return (
    <AbsoluteFill>
      {!phaseB ? <Big y={130} size={96} color="#fff">minutes ➜ days 📦</Big>
        : f < 190 ? <Big y={130} size={110} at={112}>1582 ✂️</Big>
        : <Big y={130} size={96} at={190}>Oct 4 ➜ Oct 15!</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!phaseB && (
          <g>
            {Array.from({length: 10}).map((_, i) => {
              const t0 = 6 + i * 8;
              const p = interpolate(f, [t0, t0 + 20], [0, 1], {...clamp, easing: (x) => x * x});
              if (p <= 0 || p >= 1) return null;
              return <text key={i} x={380 + (i % 4) * 100} y={330 + p * 520} textAnchor="middle" fontSize={70} transform={`rotate(${p * 200 * (i % 2 ? 1 : -1)} ${380 + (i % 4) * 100} ${330 + p * 520})`}>⏱️</text>;
            })}
            <path d="M 330 700 L 330 1180 Q 330 1240 390 1240 L 690 1240 Q 750 1240 750 1180 L 750 700" fill="#ffffff18" stroke="#fff" strokeWidth={10} />
            <rect x={340} y={1230 - 520 * fill} width={400} height={520 * fill} rx={18} fill={PURPLE} opacity={0.85} />
            {Array.from({length: Math.floor(fill * 10)}).map((_, i) => <rect key={i} x={360 + (i % 2) * 190} y={1180 - Math.floor(i / 2) * 100} width={170} height={84} rx={12} fill={CREAM} stroke={INK} strokeWidth={5} />)}
            <path d="M 310 700 L 770 700" stroke="#fff" strokeWidth={14} strokeLinecap="round" />
          </g>
        )}
        {phaseB && (
          <g transform={`translate(540 800) scale(${spring({frame: f - 112, fps: FPS, config: {damping: 12}})}) translate(-540 -800)`}>
            <rect x={GX - 20} y={GY - 110} width={7 * C + 40} height={5 * RH + 130} rx={30} fill={CREAM} stroke={INK} strokeWidth={10} />
            <rect x={GX - 20} y={GY - 110} width={7 * C + 40} height={90} rx={30} fill={PURPLE} stroke={INK} strokeWidth={10} />
            <text x={540} y={GY - 45} textAnchor="middle" fontFamily="B8" fontSize={56} fill="#fff">OCTOBER 1582</text>
            {Array.from({length: 31}).map((_, i) => {
              const d = i + 1, col = i % 7, row = Math.floor(i / 7);
              const x = GX + col * C + C / 2, y = GY + row * RH + RH / 2;
              const gone = d >= 5 && d <= 14;
              const t = 130 + (d - 5) * 5;
              const g = gone ? interpolate(f, [t, t + 10], [0, 1], clamp) : 0;
              const hi = (d === 4 || d === 15) && f > 180;
              return (
                <g key={d}>
                  {hi && <circle cx={x} cy={y - 4} r={52} fill={YEL} stroke={INK} strokeWidth={6} />}
                  <text x={x} y={y + 18} textAnchor="middle" fontFamily="B8" fontSize={54} fill={INK} opacity={1 - g * 0.75}>{d}</text>
                  {gone && g > 0 && <line x1={x - 40 * g} y1={y + 30 * g} x2={x + 40 * g} y2={y - 30 * g} stroke={RED} strokeWidth={12} strokeLinecap="round" />}
                </g>
              );
            })}
            <Arrow d={`M ${GX + 3 * C + C / 2} ${GY + RH / 2 - 60} Q ${GX + 4 * C} ${GY - 10} ${GX + 6 * C} ${GY + RH * 0.4} Q ${GX + 7 * C + 30} ${GY + RH * 1.2} ${GX + 0 * C + C / 2} ${GY + RH * 2 - 50}`}
              progress={interpolate(f, [182, 206], [0, 1], {...clamp, easing: ease})} color={PINK} w={12} />
          </g>
        )}
      </svg>
      {!phaseB && f > 70 && <Pill text="≈ 10 days off 😵" x={540} y={1330} at={70} bg={PINK} size={52} />}
      {phaseB && f > 160 && <Pill text="10 days deleted 🗑️" x={540} y={1330} at={160} bg={RED} size={52} />}
      <Huh mood="shocked" x={960} y={1220} h={160} at={200} />
    </AbsoluteFill>
  );
};

const Rule: React.FC = () => {
  const f = useCurrentFrame();
  const rows = [
    {t: '÷ 4', r: 'leap ✅', bg: GREEN, at: 8},
    {t: '÷ 100', r: 'skip ❌', bg: RED, at: 40},
    {t: '÷ 400', r: 'leap ✅', bg: GREEN, at: 80},
  ];
  const showYears = f >= 130;
  const p1 = spring({frame: f - 132, fps: FPS, config: {damping: 10}});
  const p2 = spring({frame: f - 186, fps: FPS, config: {damping: 10}});
  const ok = spring({frame: f - 214, fps: FPS, config: {damping: 8}});
  return (
    <AbsoluteFill>
      {!showYears ? <Big y={130} size={100} color="#fff">the century rule 📜</Big>
        : <Big y={130} size={104} at={130}>quiz time! 🧠</Big>}
      {!showYears && (
        <div style={{position: 'absolute', top: 360, left: 120, width: 840}}>
          {rows.map((r, i) => {
            const s = spring({frame: f - r.at, fps: FPS, config: {damping: 10}});
            return (
              <div key={i} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '0 0 50px', padding: '22px 40px', borderRadius: 34, background: CREAM,
                fontFamily: 'B8', fontSize: 84, color: INK, boxShadow: OUT, transform: `scale(${s}) rotate(${(1 - s) * (i % 2 ? 8 : -8)}deg)`, opacity: s > 0.02 ? 1 : 0}}>
                <span>{r.t}</span>
                <span style={{fontSize: 70}}>➜</span>
                <span style={{background: r.bg, color: '#fff', borderRadius: 999, padding: '4px 34px', fontSize: 64}}>{r.r}</span>
              </div>
            );
          })}
          <div style={{textAlign: 'center', fontFamily: 'B6', fontSize: 44, color: '#ffffffcc', opacity: interpolate(f, [96, 110], [0, 1], clamp)}}>(century years only 👀)</div>
        </div>
      )}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {showYears && (
          <g>
            <g transform={`translate(290 820) scale(${p1}) translate(-290 -820)`}><Page x={290} y={820} w={360} month="FEB 1900" num="29?" hdr={SKY} /></g>
            <Stamp x={290} y={830} text="NOPE" at={158} size={80} />
            <g transform={`translate(790 820) scale(${p2}) translate(-790 -820)`}><Page x={790} y={820} w={360} month="FEB 2000" num="29" hdr={SKY} numColor={GREEN} /></g>
            {f > 214 && <Check x={930} y={990} s={ok * 0.7} />}
          </g>
        )}
      </svg>
      {showYears && f > 150 && <Pill text="1900 ➜ skip ❌" x={290} y={1170} at={150} bg={RED} size={40} />}
      {showYears && f > 200 && <Pill text="2000 ➜ leap ✅" x={790} y={1170} at={200} bg={GREEN} size={40} />}
      <Huh mood="laughing" x={540} y={1220} h={170} at={218} />
    </AbsoluteFill>
  );
};

const Britain: React.FC = () => {
  const f = useCurrentFrame();
  const phaseB = f >= 150;
  const T = 64, G = 8, X0 = 36, Y = 470;
  const days = Array.from({length: 14}).map((_, i) => i + 1);
  const close = interpolate(f, [128, 146], [0, 1], {...clamp, easing: ease});
  const sign = spring({frame: f - 152, fps: FPS, config: {damping: 10}});
  const shake = f > 152 && f < 205 ? Math.sin(f / 2.2) * 6 : 0;
  return (
    <AbsoluteFill>
      {f < 60 ? <Big y={130} size={110} color="#fff">Britain, 1752 🫖</Big>
        : !phaseB ? <Big y={130} size={96} at={60}>Sep 2 ➜ Sep 14</Big>
        : f < 205 ? <Big y={130} size={100} at={150} color="#fff">angry riots? 🪧</Big>
        : <Big y={130} size={96} at={205}>probably a myth 🤷</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!phaseB && (
          <g>
            <text x={540} y={Y - 30} textAnchor="middle" fontFamily="B8" fontSize={48} fill="#fff">SEPTEMBER 1752</text>
            {days.map((d) => {
              const i = d - 1;
              const gone = d >= 3 && d <= 13;
              const t0 = 66 + (d - 3) * 5;
              const p = gone ? interpolate(f, [t0, t0 + 18], [0, 1], {...clamp, easing: (x) => x * x}) : 0;
              let x = X0 + i * (T + G), y = Y;
              if (gone) { x = x + (540 - T / 2 - x) * p; y = Y + p * 560; }
              if (!gone) {
                const target = d <= 2 ? 540 - 1.5 * T - G + (d - 1) * (T + G) : 540 + T / 2 + G * 2;
                x = x + (target - x) * close;
              }
              if (gone && p >= 1) return null;
              return (
                <g key={d} transform={`translate(${x} ${y}) rotate(${p * 180 * (d % 2 ? 1 : -1)} ${T / 2} ${T / 2}) scale(${1 + close * (gone ? 0 : 0.6)})`}>
                  <rect width={T} height={T} rx={12} fill={d === 14 ? YEL : CREAM} stroke={INK} strokeWidth={5} />
                  <text x={T / 2} y={T * 0.72} textAnchor="middle" fontFamily="B8" fontSize={36} fill={INK}>{d}</text>
                </g>
              );
            })}
            <g transform="translate(540 1110)">
              <rect x={-200} y={-90} width={400} height={180} rx={26} fill="#555" stroke={INK} strokeWidth={10} />
              <rect x={-150} y={-100} width={300} height={24} rx={8} fill={INK} />
              {Array.from({length: 8}).map((_, i) => <rect key={i} x={-140 + i * 38} y={90} width={22} height={60 + ((f + i * 7) % 20) * 2} fill={[CREAM, PINK, YEL][i % 3]} stroke={INK} strokeWidth={3} opacity={f > 72 && f < 150 ? 1 : 0} />)}
              <text y={30} textAnchor="middle" fontFamily="B8" fontSize={52} fill="#fff">SHREDDER</text>
            </g>
          </g>
        )}
        {phaseB && (
          <g transform={`translate(540 760) rotate(${shake}) scale(${sign}) translate(-540 -760)`}>
            <rect x={525} y={760} width={30} height={460} fill="#B5651D" stroke={INK} strokeWidth={8} />
            <rect x={210} y={480} width={660} height={330} rx={20} fill={CREAM} stroke={INK} strokeWidth={10} />
            <text x={540} y={600} textAnchor="middle" fontFamily="B8" fontSize={78} fill={INK}>GIVE US OUR</text>
            <text x={540} y={720} textAnchor="middle" fontFamily="B8" fontSize={92} fill={PURPLE}>11 DAYS!</text>
          </g>
        )}
        {phaseB && <Stamp x={540} y={930} text="MYTH?" at={205} size={110} bg={CREAM} />}
      </svg>
      {!phaseB && f > 120 && <Pill text="-11 days 🗑️" x={820} y={720} at={120} bg={RED} size={50} />}
      {phaseB && f > 215 && <Pill text="evidence: scant 📜" x={540} y={1300} at={215} bg={TEAL} color={INK} size={48} />}
      <Huh mood={phaseB ? 'laughing' : 'shocked'} x={150} y={1190} h={170} at={phaseB ? 160 : 30} />
    </AbsoluteFill>
  );
};

const Future: React.FC = () => {
  const f = useCurrentFrame();
  const phaseB = f >= 95;
  const pg = spring({frame: f - 2, fps: FPS, config: {damping: 10}});
  const x = spring({frame: f - 36, fps: FPS, config: {damping: 9}});
  const tl = interpolate(f, [100, 170], [0, 1], {...clamp, easing: ease});
  const L = 110, R = 970, Y = 800;
  return (
    <AbsoluteFill>
      {!phaseB ? <Big y={130} size={100} color="#fff">next skip: 2100 🚫</Big>
        : (
          <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', fontFamily: 'B8', color: YEL, textShadow: OUT, lineHeight: 1}}>
            <div style={{fontSize: 122}}><Count to={3300} at={100} len={70} /> years</div>
            <div style={{fontSize: 60, color: '#fff'}}>= only 1 day off 🎯</div>
          </div>
        )}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!phaseB && (
          <g transform={`translate(540 800) scale(${pg}) translate(-540 -800)`}>
            <Page x={540} y={800} w={460} month="FEB 2100" num="29" hdr={ORG} />
            {f > 36 && <XMark x={540} y={850} s={x * 1.5} />}
          </g>
        )}
        {phaseB && (
          <g>
            <rect x={L} y={Y - 20} width={R - L} height={40} rx={20} fill="#ffffff22" stroke="#fff" strokeWidth={5} />
            <rect x={L} y={Y - 20} width={(R - L) * tl} height={40} rx={20} fill={TEAL} />
            {[0, 1000, 2000, 3000].map((yr) => (
              <g key={yr}>
                <line x1={L + (R - L) * yr / 3300} y1={Y + 30} x2={L + (R - L) * yr / 3300} y2={Y + 60} stroke="#fff" strokeWidth={5} />
                <text x={L + (R - L) * yr / 3300} y={Y + 110} textAnchor="middle" fontFamily="B6" fontSize={36} fill="#ffffffcc">{yr}</text>
              </g>
            ))}
            <g transform={`translate(${L + (R - L) * tl} ${Y - 90})`}><Earth x={0} y={0} r={44} /></g>
            {f > 172 && (
              <g transform={`translate(${R} ${Y - 220}) scale(${spring({frame: f - 172, fps: FPS, config: {damping: 8}})})`}>
                <rect x={-70} y={-40} width={140} height={80} rx={14} fill={PINK} stroke={INK} strokeWidth={7} />
                <text y={16} textAnchor="middle" fontFamily="B8" fontSize={44} fill="#fff">+1 day</text>
              </g>
            )}
          </g>
        )}
      </svg>
      {!phaseB && f > 50 && <Pill text="no leap day ❌" x={540} y={1330} at={50} bg={RED} size={52} />}
      {phaseB && f > 180 && <Pill text="nice work, Gregory 👏" x={540} y={1120} at={180} bg={GREEN} size={52} />}
      <Huh mood="laughing" x={920} y={1180} h={180} at={182} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: PINK}, orbit: {C: Orbit, hue: YEL}, drift: {C: Drift, hue: SKY}, caesar: {C: Caesar, hue: ORG},
  overshoot: {C: Overshoot, hue: TEAL}, gregory: {C: Gregory, hue: PURPLE}, rule: {C: Rule, hue: GREEN}, britain: {C: Britain, hue: RED},
  future: {C: Future, hue: SKY}, cta: {C: CTA, hue: PINK},
};
