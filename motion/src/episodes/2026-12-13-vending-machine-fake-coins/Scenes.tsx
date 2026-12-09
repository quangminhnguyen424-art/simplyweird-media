import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'how vending machines spot fake coins';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const SILVER = '#D5DCE6', SILVER2 = '#AEB8C6', GOLD = '#F2C14E', GOLD2 = '#D59A2B', LEAD = '#7D8392', BRASS = '#C9A447', COPPER = '#D9824B', GREEN = '#5BC27A', PURPLE = '#9B5CFF', DARK = '#2B2B45';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 130, size = 100, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, left: 40, right: 40, textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

/* ---------- drawings ---------- */

/** A generic coin (no portraits): rim, inner ring, a star and a label. */
const Coin: React.FC<{x: number; y: number; r?: number; fill?: string; rim?: string; label?: string; rot?: number; q?: boolean}> = ({x, y, r = 70, fill = SILVER, rim = SILVER2, label = '25¢', rot = 0, q}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <circle r={r} cy={r * 0.08} fill="#0006" />
    <circle r={r} fill={rim} stroke={INK} strokeWidth={Math.max(4, r * 0.09)} />
    <circle r={r * 0.8} fill={fill} />
    <circle r={r * 0.8} fill="none" stroke={rim} strokeWidth={r * 0.05} strokeDasharray={`${r * 0.08} ${r * 0.08}`} />
    {q ? <text y={r * 0.32} textAnchor="middle" fontFamily="B8" fontSize={r * 0.95} fill={INK}>?</text>
      : <>
        <path d={starPath(r * 0.26)} transform={`translate(0 ${-r * 0.28})`} fill={rim} stroke={INK} strokeWidth={r * 0.04} />
        <text y={r * 0.42} textAnchor="middle" fontFamily="B8" fontSize={r * 0.46} fill={INK}>{label}</text>
      </>}
  </g>
);
const starPath = (R: number) => {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2, rr = i % 2 ? R * 0.45 : R;
    d += `${i ? 'L' : 'M'} ${Math.cos(a) * rr} ${Math.sin(a) * rr} `;
  }
  return d + 'Z';
};

/** Front of a vending machine. Origin = top-left, 560 x 900. */
const VM: React.FC<{flap?: 'open' | 'shut' | null; glow?: number}> = ({flap = null, glow = 0}) => {
  const f = useCurrentFrame();
  const snacks = [PINK, YEL, TEAL, ORG, SKY, GREEN, PURPLE, RED, YEL];
  return (
    <g>
      <rect x={10} y={18} width={560} height={900} rx={30} fill="#0006" />
      <rect x={0} y={0} width={560} height={900} rx={30} fill={RED} stroke={INK} strokeWidth={10} />
      <rect x={30} y={40} width={340} height={640} rx={16} fill="#BFE7FF" stroke={INK} strokeWidth={8} />
      {[0, 1, 2].map((row) => (
        <g key={row}>
          <rect x={44} y={230 + row * 200} width={312} height={12} fill={SILVER2} stroke={INK} strokeWidth={4} />
          {[0, 1, 2].map((c) => (
            <rect key={c} x={62 + c * 100} y={100 + row * 200 + Math.sin(f / 10 + row + c) * 3} width={74} height={128} rx={14} fill={snacks[row * 3 + c]} stroke={INK} strokeWidth={6} />
          ))}
        </g>
      ))}
      <path d="M 60 70 L 120 70 L 60 200 Z" fill="#fff" opacity={0.35} />
      {/* control panel */}
      <rect x={390} y={40} width={145} height={640} rx={14} fill="#3A3A5C" stroke={INK} strokeWidth={8} />
      <rect x={410} y={70} width={105} height={60} rx={8} fill="#0E1A12" stroke={INK} strokeWidth={5} />
      <text x={462} y={113} textAnchor="middle" fontFamily="B8" fontSize={34} fill={GREEN}>$1.00</text>
      {/* coin slot */}
      <rect x={430} y={180} width={64} height={120} rx={12} fill={SILVER} stroke={INK} strokeWidth={6} />
      <rect x={455} y={200} width={14} height={80} rx={6} fill={INK} opacity={0.9} />
      {glow > 0 && <rect x={425} y={175} width={74} height={130} rx={14} fill="none" stroke={YEL} strokeWidth={8} opacity={glow} />}
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={440 + (i % 2) * 45} cy={360 + Math.floor(i / 2) * 55} r={18} fill={CREAM} stroke={INK} strokeWidth={5} />)}
      {/* coin return */}
      <rect x={420} y={520} width={84} height={100} rx={12} fill={DARK} stroke={INK} strokeWidth={6} />
      {flap && <rect x={424} y={524} width={76} height={40} rx={8} fill={flap === 'open' ? GREEN : SILVER2} stroke={INK} strokeWidth={5} />}
      {/* pickup bin */}
      <rect x={40} y={730} width={480} height={120} rx={16} fill={DARK} stroke={INK} strokeWidth={8} />
      <text x={280} y={805} textAnchor="middle" fontFamily="B8" fontSize={40} fill="#ffffff66">PUSH</text>
    </g>
  );
};

/** A copper coil seen side-on. */
const CoilShape: React.FC<{x: number; y: number; w?: number; turns?: number; glow?: number}> = ({x, y, w = 300, turns = 12, glow = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-30} width={w} height={60} rx={14} fill="#5A3A22" stroke={INK} strokeWidth={6} />
    {Array.from({length: turns}).map((_, i) => (
      <ellipse key={i} cx={-w / 2 + 25 + i * ((w - 50) / (turns - 1))} cy={0} rx={11} ry={42} fill="none" stroke={glow > 0 ? `rgb(255,${140 + 80 * glow},70)` : COPPER} strokeWidth={10} />
    ))}
  </g>
);

/** Little oscilloscope wave. */
const wave = (x0: number, y0: number, w: number, amp: number, freq: number, phase: number, n = 60, warp = 0) => {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const y = y0 + Math.sin(t * Math.PI * 2 * freq + phase) * amp * (1 + warp * Math.sin(t * 11)) + warp * 30 * Math.sin(t * 5 + 1);
    d += `${i ? 'L' : 'M'} ${x0 + t * w} ${y} `;
  }
  return d;
};

const Magnet: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -120 -150 L -120 20 A 120 120 0 0 0 120 20 L 120 -150 L 50 -150 L 50 20 A 50 50 0 0 1 -50 20 L -50 -150 Z" fill={RED} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <rect x={-120} y={-200} width={70} height={60} fill={SILVER} stroke={INK} strokeWidth={8} />
    <rect x={50} y={-200} width={70} height={60} fill={SILVER} stroke={INK} strokeWidth={8} />
    <text x={-85} y={-157} textAnchor="middle" fontFamily="B8" fontSize={40} fill={INK}>N</text>
    <text x={85} y={-157} textAnchor="middle" fontFamily="B8" fontSize={40} fill={INK}>S</text>
  </g>
);

/* ========== scenes ========== */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const vm = spring({frame: f - 2, fps: FPS, config: {damping: 12}});
  const drop = interpolate(f, [35, 70], [0, 1], {...clamp, easing: ease});
  const cx = interpolate(drop, [0, 1], [980, 742]);
  const cy = 520 - Math.sin(drop * Math.PI) * 220 + drop * 60;
  const scan = f > 80;
  const lineP = interpolate(f, [90, 190], [0, 1], clamp);
  return (
    <AbsoluteFill>
      {f < 95 ? <Slam words={['lie', 'detector', 'test?']} at={4} size={130} y={130} />
        : <Big y={140} size={110} at={95}>for your coins 🕵️</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(${60 + (1 - vm) * -600} 380) scale(0.82)`}>
          <VM glow={scan ? 0.6 + 0.4 * Math.sin(f / 4) : 0} />
        </g>
        {f < 72 && <Coin x={cx} y={cy} r={50} rot={f * 9} />}
        {scan && (
          <g>
            <rect x={560} y={1040} width={470} height={250} rx={24} fill={CREAM} stroke={INK} strokeWidth={8} transform={`scale(1)`} />
            {[0, 1, 2, 3].map((i) => <line key={i} x1={580} y1={1080 + i * 55} x2={1010} y2={1080 + i * 55} stroke="#E2D3B0" strokeWidth={4} />)}
            <path d={wave(585, 1165, 420 * lineP, 50, 6, f / 3, 80, 0.4)} fill="none" stroke={RED} strokeWidth={8} strokeLinejoin="round" />
            <circle cx={585 + 420 * lineP} cy={1165} r={12} fill={RED} stroke={INK} strokeWidth={4} />
          </g>
        )}
      </svg>
      <Huh mood="curious" x={860} y={520} h={230} at={60} />
    </AbsoluteFill>
  );
};

const Size: React.FC = () => {
  const f = useCurrentFrame();
  const intro = spring({frame: f, fps: FPS, config: {damping: 12}});
  // ramp from (120,520) to (960,980)
  const t = interpolate(f, [30, 150], [0, 1], clamp);
  const R = 70;
  const px = 80 + 920 * (0.04 + 0.92 * t), py = 520 + 480 * (0.04 + 0.92 * t);
  const coinX = px + 0.4626 * R, coinY = py - 0.8866 * R;
  const beamX = 540;
  const blocked = Math.abs(coinX - beamX) < R;
  const passed = coinX > beamX + R;
  const width = interpolate(f, [100, 125], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Big y={130} size={104} color="#fff">test 1: <span style={{color: YEL}}>size</span> 📏</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g opacity={intro}>
          <path d="M 80 520 L 1000 1000 L 1000 1050 L 80 570 Z" fill={SILVER2} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          {/* light sensor: lamp on top, eye at bottom */}
          <rect x={beamX - 40} y={330} width={80} height={70} rx={14} fill={YEL} stroke={INK} strokeWidth={6} />
          <rect x={beamX - 40} y={860} width={80} height={60} rx={14} fill={DARK} stroke={INK} strokeWidth={6} />
          <circle cx={beamX} cy={890} r={16} fill={blocked ? RED : GREEN} stroke={INK} strokeWidth={4} />
          {!blocked && <rect x={beamX - 10} y={400} width={20} height={460} fill={YEL} opacity={0.55 + 0.2 * Math.sin(f / 3)} />}
          {blocked && <rect x={beamX - 10} y={400} width={20} height={coinY - R - 400} fill={YEL} opacity={0.7} />}
        </g>
        <Coin x={coinX} y={coinY} r={R} rot={t * 520} />
        {/* pulse readout */}
        <g transform="translate(90 1080)">
          <rect width={900} height={220} rx={24} fill="#0E1A12" stroke={INK} strokeWidth={8} />
          {(() => {
            const p = interpolate(coinX, [beamX - R - 10, beamX + R + 10], [0, 1], clamp);
            const pre = 260, wid = 220;
            let d = `M 30 160 L ${30 + pre} 160`;
            if (p > 0) d += ` L ${30 + pre} 60 L ${30 + pre + wid * p} 60`;
            if (p >= 1) d += ` L ${30 + pre + wid} 160 L ${30 + pre + wid + 150 * interpolate(f, [100, 140], [0, 1], clamp)} 160`;
            return <path d={d} fill="none" stroke={GREEN} strokeWidth={10} strokeLinejoin="round" />;
          })()}
          {passed && width > 0 && (
            <g opacity={width}>
              <line x1={290} y1={30} x2={510} y2={30} stroke={YEL} strokeWidth={6} />
              <line x1={290} y1={15} x2={290} y2={45} stroke={YEL} strokeWidth={6} />
              <line x1={510} y1={15} x2={510} y2={45} stroke={YEL} strokeWidth={6} />
              <text x={720} y={135} textAnchor="middle" fontFamily="B8" fontSize={64} fill={YEL}>= width</text>
            </g>
          )}
        </g>
      </svg>
      {f > 150 && <Pill text="right width ✅" x={540} y={250} at={150} bg={GREEN} color={INK} size={52} />}
    </AbsoluteFill>
  );
};

const Sneaky: React.FC = () => {
  const f = useCurrentFrame();
  const a = spring({frame: f - 4, fps: FPS, config: {damping: 11}});
  const b = spring({frame: f - 18, fps: FPS, config: {damping: 11}});
  const tilt = Math.sin(f / 7) * 6 * Math.max(0, 1 - f / 80);
  const q = f > 95;
  return (
    <AbsoluteFill>
      {!q ? <Big y={130} size={96} color="#fff">same size, same weight 😬</Big>
        : <Big y={130} size={104} at={95}>made of <Marker at={110}>what?</Marker> 🤔</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* balance scale */}
        <g transform="translate(540 600)">
          <rect x={-18} y={0} width={36} height={520} fill={SILVER2} stroke={INK} strokeWidth={7} />
          <rect x={-160} y={510} width={320} height={50} rx={14} fill={SILVER2} stroke={INK} strokeWidth={7} />
          <circle r={28} fill={YEL} stroke={INK} strokeWidth={7} />
          <g transform={`rotate(${tilt})`}>
            <rect x={-360} y={-12} width={720} height={24} rx={10} fill={SILVER} stroke={INK} strokeWidth={6} />
            {[-1, 1].map((side) => (
              <g key={side} transform={`translate(${side * 330} 0) rotate(${-tilt})`}>
                <line x1={-90} y1={200} x2={0} y2={0} stroke={INK} strokeWidth={5} />
                <line x1={90} y1={200} x2={0} y2={0} stroke={INK} strokeWidth={5} />
                <path d="M -120 200 L 120 200 Q 100 260 0 260 Q -100 260 -120 200 Z" fill={SILVER2} stroke={INK} strokeWidth={7} />
                {side < 0 ? <g transform={`scale(${a})`}><Coin x={0} y={140} r={70} /></g>
                  : <g transform={`scale(${b})`}><Coin x={0} y={140} r={70} fill={LEAD} rim="#5E6372" q /></g>}
              </g>
            ))}
          </g>
        </g>
        <text x={210} y={980} textAnchor="middle" fontFamily="B8" fontSize={50} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={a}>real</text>
        <text x={870} y={980} textAnchor="middle" fontFamily="B8" fontSize={50} fill={RED} stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={b}>fake</text>
        {f > 50 && <text x={540} y={1240} textAnchor="middle" fontFamily="B8" fontSize={70} fill={GREEN} stroke={INK} strokeWidth={9} paintOrder="stroke" opacity={interpolate(f, [50, 60], [0, 1], clamp)}>= =</text>}
      </svg>
      <Huh mood="thinking" x={930} y={1130} h={200} at={100} />
    </AbsoluteFill>
  );
};

const CoilScene: React.FC = () => {
  const f = useCurrentFrame();
  const intro = spring({frame: f, fps: FPS, config: {damping: 12}});
  const on = interpolate(f, [30, 45], [0, 1], clamp);
  const echo = f > 110;
  return (
    <AbsoluteFill>
      {f < 110 ? <Big y={130} size={100} color="#fff">invisible field 🧲</Big>
        : <Big y={130} size={100} at={110}>the metal <span style={{color: '#fff'}}>pushes back</span></Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 770) scale(${intro}) translate(-540 -770)`}>
          <CoilShape x={540} y={470} w={420} turns={13} glow={on} />
          <CoilShape x={540} y={1070} w={420} turns={13} glow={echo ? 0.6 : 0} />
          {/* field lines flowing down */}
          {on > 0 && [-150, -75, 0, 75, 150].map((dx, i) => (
            <path key={i} d={`M ${540 + dx} 510 C ${540 + dx * 1.6} 680, ${540 + dx * 1.6} 860, ${540 + dx} 1030`} fill="none" stroke={SKY} strokeWidth={8}
              strokeDasharray="30 22" strokeDashoffset={-f * 4} opacity={on * 0.9} />
          ))}
          <Coin x={540} y={770} r={120} rot={Math.sin(f / 15) * 6} />
          {echo && [0, 1, 2].map((i) => {
            const p = ((f - 110 + i * 15) % 45) / 45;
            return <circle key={i} cx={540} cy={770} r={130 + p * 260} fill="none" stroke={YEL} strokeWidth={10 * (1 - p)} opacity={1 - p} />;
          })}
        </g>
        <text x={850} y={475} fontFamily="B8" fontSize={44} fill={COPPER} stroke={INK} strokeWidth={7} paintOrder="stroke" opacity={on}>coil</text>
      </svg>
      {f > 150 && <Pill text="every metal answers differently" x={540} y={1300} at={150} bg={TEAL} color={INK} size={46} />}
    </AbsoluteFill>
  );
};

const Signature: React.FC = () => {
  const f = useCurrentFrame();
  const c1 = spring({frame: f - 6, fps: FPS, config: {damping: 11}});
  const c2 = spring({frame: f - 70, fps: FPS, config: {damping: 11}});
  const d1 = interpolate(f, [20, 60], [0, 1], clamp);
  const d2 = interpolate(f, [80, 120], [0, 1], clamp);
  const card = (s: number, top: number): React.CSSProperties => ({position: 'absolute', left: 70, width: 940, top, height: 400, background: CREAM, borderRadius: 40, boxShadow: `0 14px 0 ${INK}`, transform: `scale(${s})`});
  return (
    <AbsoluteFill>
      <Big y={130} size={96} color="#fff"><Marker at={20}>metal fingerprint</Marker> 🔍</Big>
      <div style={card(c1, 300)} />
      <div style={card(c2, 760)} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g opacity={c1} transform={`translate(0 ${(1 - c1) * 40})`}>
          <Coin x={190} y={500} r={85} />
          {/* reference (dashed) + measured */}
          <path d={wave(320, 500, 600, 70, 2.5, 0)} fill="none" stroke="#0003" strokeWidth={14} strokeDasharray="18 14" />
          <path d={wave(320, 500, 600, 70, 2.5, 0)} fill="none" stroke={GREEN} strokeWidth={10} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d1} />
          {d1 >= 1 && <g transform={`translate(930 360) scale(${spring({frame: f - 62, fps: FPS, config: {damping: 9}})})`}><circle r={46} fill={GREEN} stroke={INK} strokeWidth={6} /><path d="M -20 0 L -5 16 L 22 -16" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" /></g>}
        </g>
        <g opacity={c2} transform={`translate(0 ${(1 - c2) * 40})`}>
          <Coin x={190} y={960} r={85} fill={LEAD} rim="#5E6372" q />
          <path d={wave(320, 960, 600, 70, 2.5, 0)} fill="none" stroke="#0003" strokeWidth={14} strokeDasharray="18 14" />
          <path d={wave(320, 960, 600, 45, 4.2, 1.3, 80, 0.5)} fill="none" stroke={RED} strokeWidth={10} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d2} />
          {d2 >= 1 && <g transform={`translate(930 820) scale(${spring({frame: f - 122, fps: FPS, config: {damping: 9}})})`}><circle r={46} fill={RED} stroke={INK} strokeWidth={6} /><path d="M -16 -16 L 16 16 M 16 -16 L -16 16" stroke="#fff" strokeWidth={10} strokeLinecap="round" /></g>}
        </g>
      </svg>
      {f > 130 && <Pill text="electromagnetic signature" x={540} y={1240} at={130} bg={PURPLE} size={50} />}
    </AbsoluteFill>
  );
};

const MagnetScene: React.FC = () => {
  const f = useCurrentFrame();
  const intro = spring({frame: f, fps: FPS, config: {damping: 12}});
  // coin rolls left->right along a flat track; slows down under the magnet
  const x = f < 60 ? interpolate(f, [0, 60], [-80, 420], clamp)
    : f < 170 ? 420 + 200 * (1 - Math.exp(-(f - 60) / 35))
    : 620 + (f - 170) * 1.2;
  const near = Math.max(0, 1 - Math.abs(x - 540) / 260);
  const speed = f < 60 ? 1 : interpolate(f, [60, 150], [1, 0.25], clamp);
  return (
    <AbsoluteFill>
      {f < 90 ? <Big y={130} size={100} color="#fff">no computer 🙅</Big>
        : <Slam words={['brakes!']} at={100} size={160} y={120} color={RED} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g opacity={intro}>
          <Magnet x={540} y={650} s={1.05} />
          <rect x={40} y={1010} width={1000} height={40} rx={12} fill={SILVER2} stroke={INK} strokeWidth={7} />
        </g>
        <Coin x={x} y={930} r={80} rot={x * 1.2} />
        {near > 0.2 && [0, 1].map((i) => {
          const rot = f * 9 * (i ? -1 : 1);
          return (
            <g key={i} transform={`translate(${x + (i ? 28 : -28)} 930) rotate(${rot})`} opacity={near}>
              <path d="M 0 -38 A 38 38 0 1 1 -33 19" fill="none" stroke={YEL} strokeWidth={9} strokeLinecap="round" />
              <path d="M -33 19 L -48 6 M -33 19 L -20 30" stroke={YEL} strokeWidth={8} strokeLinecap="round" />
            </g>
          );
        })}
        {/* speedometer */}
        <g transform="translate(540 1220)">
          <path d="M -150 0 A 150 150 0 0 1 150 0" fill="none" stroke="#fff3" strokeWidth={30} />
          <path d="M -150 0 A 150 150 0 0 1 150 0" fill="none" stroke={speed > 0.5 ? GREEN : ORG} strokeWidth={30} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - speed} />
          <line x1={0} y1={0} x2={Math.cos(Math.PI * (1 - speed)) * -120 * -1} y2={-Math.sin(Math.PI * speed) * 120} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
          <circle r={18} fill="#fff" stroke={INK} strokeWidth={5} />
          <text y={70} textAnchor="middle" fontFamily="B8" fontSize={40} fill="#fff">coin speed</text>
        </g>
      </svg>
      {f > 120 && <Pill text="eddy currents 🌀" x={540} y={330} at={120} bg={TEAL} color={INK} size={54} />}
      <Huh mood="explaining" x={140} y={1120} h={190} at={40} flip />
    </AbsoluteFill>
  );
};

const Path: React.FC = () => {
  const f = useCurrentFrame();
  const intro = spring({frame: f, fps: FPS, config: {damping: 12}});
  const launch = (at: number, vx: number) => {
    const t = Math.max(0, f - at);
    const x = 230 + vx * t;
    const y = 470 + 0.5 * 0.9 * t * t;
    return {x, y: Math.min(y, 1130), t};
  };
  const q = launch(20, 3.2), s1 = launch(75, 14), s2 = launch(120, 16);
  return (
    <AbsoluteFill>
      <Big y={130} size={100} color="#fff">two paths 🔀</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g opacity={intro}>
          <Magnet x={150} y={420} s={0.55} />
          <rect x={20} y={500} width={240} height={26} rx={8} fill={SILVER2} stroke={INK} strokeWidth={6} />
          {/* deflector */}
          <rect x={560} y={760} width={22} height={300} rx={8} fill={YEL} stroke={INK} strokeWidth={6} />
          {/* chutes */}
          <path d="M 250 1050 L 300 1200 L 500 1200 L 550 1050" fill="#ffffff11" stroke={GREEN} strokeWidth={12} strokeLinejoin="round" />
          <path d="M 620 1050 L 670 1200 L 950 1200 L 1000 1050" fill="#ffffff11" stroke={RED} strokeWidth={12} strokeLinejoin="round" />
          <text x={400} y={1290} textAnchor="middle" fontFamily="B8" fontSize={56} fill={GREEN} stroke={INK} strokeWidth={8} paintOrder="stroke">keep ✅</text>
          <text x={810} y={1290} textAnchor="middle" fontFamily="B8" fontSize={56} fill={RED} stroke={INK} strokeWidth={8} paintOrder="stroke">reject ❌</text>
        </g>
        {f > 20 && <Coin x={Math.min(q.x, 420)} y={q.y} r={55} rot={q.t * 8} />}
        {f > 75 && <Coin x={Math.min(s1.x, 760)} y={s1.y} r={55} fill={BRASS} rim={GOLD2} q rot={s1.t * 8} />}
        {f > 120 && <Coin x={Math.min(s2.x, 880)} y={s2.y} r={55} fill={LEAD} rim="#5E6372" q rot={s2.t * 8} />}
        {f > 20 && <Arrow d="M 230 470 Q 310 540 352 1100" color={SILVER} progress={interpolate(f, [20, 60], [0, 1], clamp)} w={6} />}
      </svg>
      {f > 60 && f < 140 && <Pill text="real quarter: just right" x={540} y={300} at={60} bg={GREEN} color={INK} size={46} />}
      {f >= 140 && <Pill text="brass + lead slugs: nope" x={540} y={300} at={140} bg={RED} size={46} />}
    </AbsoluteFill>
  );
};

const Reject: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = spring({frame: f, fps: FPS, config: {damping: 13}});
  const fall = interpolate(f, [20, 55], [0, 1], {...clamp, easing: (t) => t * t});
  const bounce = f > 55 ? Math.abs(Math.sin((f - 55) / 5)) * 30 * Math.max(0, 1 - (f - 55) / 40) : 0;
  const shake = f > 15 && f < 40 ? Math.sin(f * 2) * 6 : 0;
  return (
    <AbsoluteFill>
      {f < 90 ? <Slam words={['nope!']} at={8} size={170} y={120} color={RED} />
        : <Big y={140} size={104} at={90}>rude, but fair 😅</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(${shake} 0) translate(540 790) scale(${0.7 + 0.32 * zoom}) translate(-280 -450)`}>
          <VM flap="shut" />
          {f > 15 && f < 75 && (
            <g transform={`translate(462 ${250 + fall * 330 - bounce})`}>
              <Coin x={0} y={0} r={28} fill={LEAD} rim="#5E6372" q />
            </g>
          )}
          {f >= 75 && <Coin x={462} y={590} r={28} fill={LEAD} rim="#5E6372" q />}
          {f > 20 && (
            <g transform={`translate(560 520) scale(${spring({frame: f - 22, fps: FPS, config: {damping: 9}})})`}>
              <circle r={40} fill={RED} stroke={INK} strokeWidth={6} />
              <path d="M -14 -14 L 14 14 M 14 -14 L -14 14" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
            </g>
          )}
        </g>
      </svg>
      {f > 40 && <Pill text="flap stays shut 🚪" x={540} y={1335} at={40} bg={ORG} color={INK} size={50} />}
      <Huh mood="laughing" x={930} y={1120} h={200} at={95} />
    </AbsoluteFill>
  );
};

const Year: React.FC<{to: number; from: number; at: number; len: number}> = ({to, from, at, len}) => {
  const f = useCurrentFrame();
  return <span>{Math.round(interpolate(f, [at, at + len], [from, to], {...clamp, easing: ease}))}</span>;
};

const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const yr = spring({frame: f - 4, fps: FPS, config: {damping: 11}});
  const a = spring({frame: f - 50, fps: FPS, config: {damping: 11}});
  const b = spring({frame: f - 75, fps: FPS, config: {damping: 11}});
  const copy = interpolate(f, [130, 190], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 110, width: '100%', textAlign: 'center', fontFamily: 'B8', color: YEL, textShadow: OUT, lineHeight: 1, transform: `scale(${yr})`}}>
        <div style={{fontSize: 140}}><Year to={2000} from={1950} at={8} len={40} /></div>
        <div style={{fontSize: 60, color: '#fff'}}>a new gold dollar 🇺🇸</div>
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(280 620) scale(${a})`}><Coin x={0} y={0} r={140} label="$1" /></g>
        <g transform={`translate(800 620) scale(${b})`}><Coin x={0} y={0} r={140} fill={GOLD} rim={GOLD2} label="$1" /></g>
        <text x={280} y={840} textAnchor="middle" fontFamily="B8" fontSize={48} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={a}>old dollar</text>
        <text x={800} y={840} textAnchor="middle" fontFamily="B8" fontSize={48} fill={YEL} stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={b}>new gold one</text>
        {f > 110 && (
          <g>
            <rect x={70} y={900} width={940} height={260} rx={36} fill={CREAM} stroke={INK} strokeWidth={8} />
            <path d={wave(110, 1030, 860, 80, 3, 0)} fill="none" stroke={SILVER2} strokeWidth={14} />
            <path d={wave(110, 1030, 860, 80 * (0.3 + 0.7 * copy), 3 + 2 * (1 - copy), (1 - copy) * 2)} fill="none" stroke={GOLD2} strokeWidth={10} strokeDasharray={copy >= 1 ? undefined : '20 10'} />
          </g>
        )}
        <Arrow d="M 420 560 Q 540 470 660 560" color={YEL} progress={interpolate(f, [100, 130], [0, 1], clamp)} w={12} />
      </svg>
      {f > 190 && <Pill text="copied on purpose 🤯" x={540} y={1290} at={190} bg={PINK} size={54} />}
      <Huh mood="shocked" x={975} y={300} h={160} at={60} />
    </AbsoluteFill>
  );
};

const Recipe: React.FC = () => {
  const f = useCurrentFrame();
  const bars = f < 100;
  const b1 = interpolate(f, [10, 40], [0, 1], {...clamp, easing: ease});
  const b2 = interpolate(f, [30, 75], [0, 1], {...clamp, easing: ease});
  const pot = spring({frame: f - 100, fps: FPS, config: {damping: 12}});
  const items: [string, string][] = [['Cu', COPPER], ['Zn', SILVER], ['Mn', PINK], ['Ni', SKY]];
  return (
    <AbsoluteFill>
      {bars ? <Big y={130} size={96} color="#fff">too conductive ⚡</Big>
        : <Big y={130} size={100} at={100}><Count to={30} at={110} len={50} /> months 👨‍🍳</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {bars ? (
          <g>
            <line x1={120} y1={1150} x2={960} y2={1150} stroke="#fff" strokeWidth={8} />
            <rect x={210} y={1150 - 230 * b1} width={240} height={230 * b1} rx={14} fill={SILVER} stroke={INK} strokeWidth={7} />
            <rect x={630} y={1150 - 690 * b2} width={240} height={690 * b2} rx={14} fill={GOLD} stroke={INK} strokeWidth={7} />
            <text x={330} y={1230} textAnchor="middle" fontFamily="B8" fontSize={46} fill="#fff">needed</text>
            <text x={750} y={1230} textAnchor="middle" fontFamily="B8" fontSize={46} fill={YEL}>gold metals</text>
            {f > 70 && <text x={750} y={1150 - 690 * b2 - 30} textAnchor="middle" fontFamily="B8" fontSize={110} fill={RED} stroke={INK} strokeWidth={10} paintOrder="stroke"
              transform={`translate(750 ${1150 - 690 * b2 - 60}) scale(${spring({frame: f - 70, fps: FPS, config: {damping: 8}})}) translate(-750 ${-(1150 - 690 * b2 - 60)})`}>3×</text>}
          </g>
        ) : (
          <g>
            <g transform={`translate(540 980) scale(${pot})`}>
              <ellipse cx={0} cy={-170} rx={300} ry={50} fill={DARK} stroke={INK} strokeWidth={8} />
              <path d="M -300 -170 L -260 120 Q 0 180 260 120 L 300 -170" fill="#4A4A6A" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
              <ellipse cx={0} cy={-170} rx={270} ry={38} fill={GOLD} opacity={0.9} />
              <rect x={-360} y={-150} width={70} height={36} rx={12} fill="#4A4A6A" stroke={INK} strokeWidth={7} />
              <rect x={290} y={-150} width={70} height={36} rx={12} fill="#4A4A6A" stroke={INK} strokeWidth={7} />
              {[0, 1, 2].map((i) => {
                const p = ((f + i * 20) % 60) / 60;
                return <circle key={i} cx={-120 + i * 120} cy={-190 - p * 160} r={16 + p * 10} fill="#fff" opacity={0.5 * (1 - p)} />;
              })}
            </g>
            {items.map(([sym, col], i) => {
              const at = 115 + i * 14;
              const p = interpolate(f, [at, at + 22], [0, 1], {...clamp, easing: (t) => t * t});
              const x = 240 + i * 200;
              return p < 1 ? (
                <g key={sym} transform={`translate(${x + (540 - x) * p * 0.6} ${380 + p * 400})`} opacity={1 - p * 0.3}>
                  <circle r={62} fill={col} stroke={INK} strokeWidth={7} />
                  <text y={22} textAnchor="middle" fontFamily="B8" fontSize={60} fill={INK}>{sym}</text>
                </g>
              ) : null;
            })}
            {f > 175 && <g transform={`translate(540 1250) scale(${spring({frame: f - 175, fps: FPS, config: {damping: 10}})})`}><Coin x={0} y={0} r={90} fill={GOLD} rim={GOLD2} label="$1" /></g>}
          </g>
        )}
      </svg>
      {f > 140 && f <= 175 && <Pill text="+ manganese 🧪" x={540} y={1290} at={140} bg={PINK} size={52} />}
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: YEL}, size: {C: Size, hue: SKY}, sneaky: {C: Sneaky, hue: ORG}, coil: {C: CoilScene, hue: TEAL},
  signature: {C: Signature, hue: PURPLE}, magnet: {C: MagnetScene, hue: RED}, path: {C: Path, hue: GREEN}, reject: {C: Reject, hue: RED},
  twist: {C: Twist, hue: YEL}, recipe: {C: Recipe, hue: ORG}, cta: {C: CTA, hue: PINK},
};
