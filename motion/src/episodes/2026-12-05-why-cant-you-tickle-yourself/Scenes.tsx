import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = "why can't you tickle yourself?";
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const SKIN = '#FFD3A8', SKIN2 = '#C98B5A', MINT = '#7FD6A0', BR = '#F7A8C4', BR2 = '#D9779E', CB = '#E58AB0', VIO = '#9B7BFF', STEEL = '#C9D3DD', BEAR = '#8B5A2B', LEAF = '#4FAF5A';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 140, size = 100, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

/* ---------- drawings (use inside <svg>) ---------- */

/** Hand pointing down, fingers wiggle (tickling). */
const Hand: React.FC<{x: number; y: number; s?: number; rot?: number; wig?: number; skin?: string; sleeve?: string}> = ({x, y, s = 1, rot = 0, wig = 0, skin = SKIN, sleeve = SKY}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <rect x={-78} y={-300} width={156} height={190} rx={24} fill={sleeve} stroke={INK} strokeWidth={9} />
      {[-58, -19, 20, 59].map((fx, i) => (
        <g key={i} transform={`rotate(${Math.sin(f / 2.2 + i * 1.4) * wig * 18} ${fx} 0)`}>
          <rect x={fx - 18} y={-20} width={36} height={i === 0 || i === 3 ? 105 : 125} rx={18} fill={skin} stroke={INK} strokeWidth={8} />
        </g>
      ))}
      <rect x={-82} y={-140} width={164} height={150} rx={58} fill={skin} stroke={INK} strokeWidth={9} />
      <ellipse cx={-92} cy={-30} rx={24} ry={52} fill={skin} stroke={INK} strokeWidth={8} transform="rotate(-28 -92 -30)" />
    </g>
  );
};

/** Open hand, palm up (fingers point up). */
const OpenHand: React.FC<{x: number; y: number; s?: number; twitch?: number}> = ({x, y, s = 1, twitch = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-60, -20, 20, 60].map((fx, i) => (
      <rect key={i} x={fx - 18} y={-150 - (i === 1 || i === 2 ? 20 : 0) + Math.sin(i * 2 + twitch) * 6 * twitch} width={36} height={130} rx={18} fill={SKIN} stroke={INK} strokeWidth={8} />
    ))}
    <ellipse cx={108} cy={-10} rx={24} ry={58} fill={SKIN} stroke={INK} strokeWidth={8} transform="rotate(35 108 -10)" />
    <rect x={-85} y={-60} width={170} height={150} rx={60} fill={SKIN} stroke={INK} strokeWidth={9} />
    <path d="M -40 10 Q 0 30 40 5" stroke={SKIN2} strokeWidth={6} fill="none" strokeLinecap="round" />
    <rect x={-70} y={85} width={140} height={120} fill={TEAL} stroke={INK} strokeWidth={9} />
  </g>
);

/** Bob: the bean guy who gets tickled. */
const Bob: React.FC<{x: number; y: number; s?: number; laugh?: boolean}> = ({x, y, s = 1, laugh}) => {
  const f = useCurrentFrame();
  const sh = laugh ? Math.sin(f * 1.7) * 10 : 0;
  return (
    <g transform={`translate(${x + sh} ${y}) rotate(${laugh ? Math.sin(f / 2) * 5 : 0}) scale(${s})`}>
      {laugh
        ? <><path d="M -130 -40 L -220 -190" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M -130 -40 L -220 -190" stroke={MINT} strokeWidth={20} strokeLinecap="round" />
            <path d="M 130 -40 L 220 -190" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M 130 -40 L 220 -190" stroke={MINT} strokeWidth={20} strokeLinecap="round" /></>
        : <><path d="M -140 0 L -200 120" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M -140 0 L -200 120" stroke={MINT} strokeWidth={20} strokeLinecap="round" />
            <path d="M 140 0 L 200 120" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M 140 0 L 200 120" stroke={MINT} strokeWidth={20} strokeLinecap="round" /></>}
      <ellipse rx={150} ry={200} fill={MINT} stroke={INK} strokeWidth={11} />
      <ellipse cx={-60} cy={-120} rx={22} ry={40} fill="#fff" opacity={0.35} transform="rotate(25 -60 -120)" />
      {laugh
        ? <><path d="M -70 -70 L -45 -95 L -20 -70" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 20 -70 L 45 -95 L 70 -70" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M -60 -20 Q 0 90 60 -20 Z" fill={INK} /><path d="M -30 25 Q 0 45 30 25" stroke={RED} strokeWidth={14} fill="none" strokeLinecap="round" />
            <path d="M -95 -55 q -10 30 0 45" stroke={SKY} strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M 95 -55 q 10 30 0 45" stroke={SKY} strokeWidth={10} fill="none" strokeLinecap="round" /></>
        : <><circle cx={-45} cy={-75} r={14} fill={INK} /><circle cx={45} cy={-75} r={14} fill={INK} />
            <path d="M -40 -10 L 40 -10" stroke={INK} strokeWidth={10} strokeLinecap="round" /></>}
      {laugh && [0, 1, 2].map((k) => <path key={k} d={`M ${170 + k * 18} ${-60 + k * 50} q 20 -10 30 5`} stroke={YEL} strokeWidth={8} fill="none" strokeLinecap="round" opacity={(Math.sin(f / 3 + k) + 1) / 2} />)}
    </g>
  );
};

/** Vertical tickle-o-meter. level 0..1 */
const Meter: React.FC<{x: number; y: number; h?: number; level: number}> = ({x, y, h = 560, level}) => {
  const col = level > 0.66 ? RED : level > 0.33 ? YEL : TEAL;
  const fh = Math.max(0, level) * (h - 20);
  return (
    <g>
      <rect x={x - 48} y={y} width={96} height={h} rx={30} fill="#ffffff18" stroke="#fff" strokeWidth={8} />
      <rect x={x - 36} y={y + h - 10 - fh} width={72} height={fh} rx={22} fill={col} />
      {[0.25, 0.5, 0.75].map((t) => <line key={t} x1={x - 48} x2={x - 20} y1={y + h * (1 - t)} y2={y + h * (1 - t)} stroke="#fff" strokeWidth={6} />)}
      <text x={x} y={y - 22} textAnchor="middle" fontSize={56}>{level > 0.66 ? '🤣' : '😐'}</text>
    </g>
  );
};

/** Brain, side view (front = left, cerebellum at back-bottom right). cb / spot = glow 0..1 */
const Brain: React.FC<{x: number; y: number; s?: number; cb?: number; spot?: number; spotColor?: string; dim?: number}> = ({x, y, s = 1, cb = 0, spot = 0, spotColor = RED, dim = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - dim * 0.5}>
    <rect x={30} y={60} width={56} height={170} rx={24} fill={CB} stroke={INK} strokeWidth={9} />
    <circle cx={125} cy={128} r={115} fill={YEL} opacity={cb * 0.55} />
    <ellipse cx={125} cy={128} rx={86} ry={54} fill={CB} stroke={INK} strokeWidth={9} />
    {[-24, 0, 24].map((dy) => <path key={dy} d={`M 52 ${128 + dy} Q 125 ${118 + dy} 198 ${128 + dy}`} stroke={BR2} strokeWidth={6} fill="none" />)}
    <path d="M -210 40 C -240 -80 -140 -195 -10 -195 C 140 -195 235 -100 225 10 C 220 70 175 98 120 92 L -150 95 C -195 95 -212 70 -210 40 Z" fill={BR} stroke={INK} strokeWidth={10} />
    <path d="M -150 -90 q 30 -40 60 0 q 30 40 60 0 q 30 -40 60 0" stroke={BR2} strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M -170 10 q 30 -40 60 0 q 30 40 60 0 q 30 -40 60 0 q 30 40 60 0" stroke={BR2} strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M 10 -190 q -20 60 10 110" stroke={BR2} strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M 120 -150 q -30 40 20 80" stroke={BR2} strokeWidth={8} fill="none" strokeLinecap="round" />
    <circle cx={40} cy={-120} r={70} fill={spotColor} opacity={spot * 0.8} />
    <circle cx={40} cy={-120} r={38} fill={YEL} opacity={spot * 0.9} />
  </g>
);

/** Envelope with a label. */
const Env: React.FC<{x: number; y: number; s?: number; rot?: number; label?: string; color?: string}> = ({x, y, s = 1, rot = 0, label = 'COPY', color = CREAM}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-80} y={-52} width={160} height={104} rx={12} fill={color} stroke={INK} strokeWidth={8} />
    <path d="M -80 -52 L 0 12 L 80 -52" stroke={INK} strokeWidth={7} fill="none" strokeLinejoin="round" />
    <rect x={-58} y={14} width={116} height={32} rx={8} fill={RED} />
    <text y={40} textAnchor="middle" fontFamily="B8" fontSize={30} fill="#fff">{label}</text>
  </g>
);

const CrystalBall: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 120}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 40 + Math.sin(f / 6) * 10} fill={VIO} opacity={0.25} />
      <path d={`M ${-r * 0.8} ${r * 0.75} L ${r * 0.8} ${r * 0.75} L ${r * 0.6} ${r * 1.15} L ${-r * 0.6} ${r * 1.15} Z`} fill={ORG} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <circle r={r} fill={VIO} stroke={INK} strokeWidth={10} />
      <g transform={`rotate(${f * 4})`}>
        <path d={`M ${-r * 0.5} 0 A ${r * 0.5} ${r * 0.5} 0 0 1 ${r * 0.5} 0`} stroke="#fff" strokeWidth={10} fill="none" opacity={0.7} strokeLinecap="round" />
        <path d={`M ${r * 0.3} ${r * 0.2} A ${r * 0.3} ${r * 0.3} 0 0 1 ${-r * 0.3} ${r * 0.2}`} stroke={YEL} strokeWidth={8} fill="none" opacity={0.8} strokeLinecap="round" />
      </g>
      <circle cx={-r * 0.4} cy={-r * 0.45} r={r * 0.15} fill="#fff" opacity={0.7} />
    </g>
  );
};

/** Two-robot tickle rig. lag in frames delays the right robot. */
const Rig: React.FC<{y: number; s?: number; lag?: number; delayBox?: boolean; on?: number}> = ({y, s = 1, lag = 0, delayBox, on = 1}) => {
  const f = useCurrentFrame();
  const a = Math.sin(f / 9) * 70 * on;
  const b = Math.sin((f - lag) / 9) * 70 * on;
  return (
    <g transform={`translate(540 ${y}) scale(${s}) translate(-540 0)`}>
      {/* cable */}
      <path d="M 300 160 C 420 260 660 260 780 160" stroke="#fff" strokeWidth={10} fill="none" strokeDasharray="4 18" strokeLinecap="round" />
      {[0, 1, 2].map((k) => {
        const t = ((f / 40 + k / 3) % 1);
        const px = 300 + t * 480, py = 160 + Math.sin(t * Math.PI) * 75;
        return <circle key={k} cx={px} cy={py} r={12} fill={YEL} stroke={INK} strokeWidth={4} />;
      })}
      {delayBox && <g transform="translate(540 220)">
        <rect x={-130} y={-50} width={260} height={100} rx={22} fill={ORG} stroke={INK} strokeWidth={9} />
        <text y={18} textAnchor="middle" fontFamily="B8" fontSize={52} fill={INK}>⏱️ +0.2s</text>
      </g>}
      {/* left robot: you push the handle */}
      <rect x={160} y={150} width={180} height={90} rx={16} fill={STEEL} stroke={INK} strokeWidth={9} />
      <rect x={232} y={60} width={36} height={100} fill="#8E99A4" stroke={INK} strokeWidth={8} />
      <g transform={`translate(${250 + a} 50)`}>
        <rect x={-120 - a} y={-14} width={240} height={28} rx={14} fill="#8E99A4" stroke={INK} strokeWidth={7} />
        <circle r={34} fill={RED} stroke={INK} strokeWidth={8} />
        <Hand x={0} y={-30} s={0.55} sleeve={PINK} />
      </g>
      {/* right robot: strokes your palm */}
      <rect x={740} y={-160} width={180} height={80} rx={16} fill={STEEL} stroke={INK} strokeWidth={9} />
      <rect x={812} y={-80} width={36} height={170} fill="#8E99A4" stroke={INK} strokeWidth={8} />
      <g transform={`translate(${830 + b} 100)`}>
        <rect x={-14} y={-20} width={28} height={70} fill="#8E99A4" stroke={INK} strokeWidth={7} />
        <ellipse cy={62} rx={34} ry={24} fill={YEL} stroke={INK} strokeWidth={7} />
      </g>
      <OpenHand x={830} y={330} s={0.85} twitch={on > 0 && lag > 0 ? f / 3 : 0} />
    </g>
  );
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const pop = spring({frame: f - 4, fps: FPS, config: {damping: 10}});
  const hx = Math.sin(f / 7) * 40;
  const lvl = 0.05 + Math.abs(Math.sin(f / 5)) * 0.03;
  return (
    <AbsoluteFill>
      {f < 125
        ? <Slam words={['TICKLE', 'YOURSELF?']} at={0} y={150} size={116} gap={9} />
        : <Big y={150} size={84} at={125} color="#fff">your fingers: <span style={{color: YEL}}>0</span> tickle 😐</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(440 860) scale(${pop}) translate(-440 -860)`}>
          <Bob x={440} y={880} s={1.1} />
          <Hand x={640 + hx} y={760} s={0.8} rot={-35} wig={1} sleeve={MINT} />
        </g>
        <Meter x={920} y={470} h={560} level={lvl} />
      </svg>
      <Pill text="tickle-o-meter" x={920} y={1090} at={20} bg="#ffffff33" size={34} />
      {f >= 150 && <Pill text="least ticklish fingers on Earth 🌍" x={540} y={1300} at={150} bg={PINK} size={44} />}
      <Huh mood="curious" x={150} y={390} h={200} at={40} />
    </AbsoluteFill>
  );
};

const Guess: React.FC = () => {
  const f = useCurrentFrame();
  const g = spring({frame: f - 2, fps: FPS, config: {damping: 11}});
  const beam = interpolate(f, [20, 60], [0, 1], {...clamp, easing: ease});
  const c1 = spring({frame: f - 70, fps: FPS, config: {damping: 11}});
  const c2 = spring({frame: f - 140, fps: FPS, config: {damping: 11}});
  const card = (bg: string, col: string, s: number, top: number): React.CSSProperties => ({position: 'absolute', top, left: 130, width: 820, padding: '20px 30px', borderRadius: 32, background: bg, color: col, fontFamily: 'B8', fontSize: 46, textAlign: 'center', boxShadow: OUT, transform: `scale(${s})`, boxSizing: 'border-box', whiteSpace: 'nowrap'});
  return (
    <AbsoluteFill>
      <Big y={140} size={92} at={0}>brain = fortune teller 🔮</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(320 560) scale(${g}) translate(-320 -560)`}><Brain x={300} y={580} s={0.75} spot={0} /></g>
        <Arrow d="M 480 520 C 560 450 620 470 660 540" progress={beam} color={VIO} w={12} />
        <g transform={`scale(${g})`} style={{transformOrigin: '790px 600px'}}><CrystalBall x={790} y={580} r={115} /></g>
      </svg>
      <div style={card(CREAM, INK, c1, 880)}>🔮 guess: light poke, here 👆</div>
      <div style={card(TEAL, INK, c2, 1020)}>✋ real: light poke, here 👆</div>
      {f > 185 && <Slam words={['MATCH', '✅']} at={185} y={1170} size={96} gap={6} />}
      <Huh mood="thinking" x={110} y={1180} h={180} at={150} />
    </AbsoluteFill>
  );
};

const Copy: React.FC = () => {
  const f = useCurrentFrame();
  const g = spring({frame: f - 2, fps: FPS, config: {damping: 11}});
  const order = interpolate(f, [15, 70], [0, 1], {...clamp, easing: ease});
  const fly = interpolate(f, [110, 190], [0, 1], {...clamp, easing: ease});
  const ex = interpolate(fly, [0, 0.5, 1], [520, 900, 720]);
  const ey = interpolate(fly, [0, 0.5, 1], [430, 330, 700]);
  const move = f > 70 ? Math.sin(f / 5) * 25 : 0;
  return (
    <AbsoluteFill>
      <Big y={140} size={96} at={0}>the secret copy ✉️</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 560) scale(${g}) translate(-540 -560)`}><Brain x={540} y={560} s={1.0} spot={order > 0 ? 0.6 : 0} spotColor={ORG} /></g>
        {/* the order: brain -> arm */}
        <Arrow d="M 560 430 C 380 560 260 800 280 990" progress={order} color={YEL} w={14} />
        <g transform={`translate(280 ${1150 + move * 0.3}) rotate(${move * 0.6})`}><Hand x={0} y={0} s={0.75} rot={0} wig={f > 70 ? 0.6 : 0} sleeve={PINK} /></g>
        {/* the copy flies around to the back */}
        {f > 105 && <g transform={`scale(${spring({frame: f - 105, fps: FPS, config: {damping: 10}})})`} style={{transformOrigin: `${ex}px ${ey}px`}}>
          <Env x={ex} y={ey} s={0.9} rot={Math.sin(f / 6) * 12} />
        </g>}
      </svg>
      <Pill text="order → muscles 💪" x={600} y={1110} at={40} bg={YEL} color={INK} size={44} />
      {f >= 120 && <Pill text="copy → brain 🤫" x={760} y={1230} at={120} bg={RED} size={44} />}
      {f >= 175 && <Pill text='"efference copy"' x={760} y={1340} at={175} bg="#ffffff33" size={40} />}
    </AbsoluteFill>
  );
};

const Cerebellum: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 60], [1.0, 1.35], {...clamp, easing: ease});
  const glow = interpolate(f, [60, 80], [0, 1], clamp) * (0.75 + 0.25 * Math.sin(f / 4));
  const land = interpolate(f, [25, 70], [0, 1], {...clamp, easing: ease});
  const card = spring({frame: f - 115, fps: FPS, config: {damping: 10}});
  const point = interpolate(f, [15, 40], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 140, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 92, color: '#fff', textShadow: OUT}}>
        <Marker at={10} color={PINK}>cerebellum</Marker> 🧠
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(500 640) scale(${z}) translate(-500 -640)`}>
          <Brain x={500} y={600} s={1.0} cb={glow} />
          {land < 1 && <g opacity={1 - interpolate(land, [0.85, 1], [0, 1], clamp)}><Env x={interpolate(land, [0, 1], [900, 625])} y={interpolate(land, [0, 1], [380, 728])} s={0.6 * (1 - land * 0.5)} rot={land * 360} /></g>}
        </g>
        <Arrow d="M 950 1000 C 900 940 860 920 820 860" progress={point} color={YEL} w={12} />
      </svg>
      <Pill text="back of your head" x={850} y={1050} at={20} bg={YEL} color={INK} size={38} />
      <div style={{position: 'absolute', top: 1140, left: 120, width: 840, padding: '20px 26px', borderRadius: 32, background: CREAM, color: INK, fontFamily: 'B8', fontSize: 48, textAlign: 'center', boxShadow: OUT, transform: `scale(${card})`, boxSizing: 'border-box'}}>
        ⚠️ incoming: soft touch, NOW
      </div>
      {f >= 175 && <Pill text="predicted before it happens ⏱️" x={540} y={1330} at={175} bg={PINK} size={42} />}
      <Huh mood="explaining" x={130} y={900} h={190} at={90} />
    </AbsoluteFill>
  );
};

const Volume: React.FC = () => {
  const f = useCurrentFrame();
  const v = interpolate(f, [15, 85], [1, 0.18], {...clamp, easing: ease});
  const scans = spring({frame: f - 105, fps: FPS, config: {damping: 11}});
  const pulse = 0.8 + 0.2 * Math.sin(f / 3);
  return (
    <AbsoluteFill>
      <Big y={140} size={96} at={0}>volume DOWN 🔉</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* slider */}
        <g transform="translate(0 0)">
          <rect x={170} y={390} width={740} height={44} rx={22} fill="#ffffff22" stroke="#fff" strokeWidth={6} />
          <rect x={176} y={396} width={728 * v} height={32} rx={16} fill={v > 0.5 ? RED : TEAL} />
          <circle cx={176 + 728 * v} cy={412} r={46} fill="#fff" stroke={INK} strokeWidth={10} />
          <text x={120} y={430} textAnchor="middle" fontSize={56}>🔈</text>
          <text x={965} y={430} textAnchor="middle" fontSize={56}>🔊</text>
        </g>
        {/* brain scans */}
        <g opacity={scans} transform={`translate(0 ${(1 - scans) * 60})`}>
          <rect x={60} y={540} width={450} height={520} rx={36} fill="#00000044" stroke="#fff" strokeWidth={6} />
          <rect x={570} y={540} width={450} height={520} rx={36} fill="#00000044" stroke="#fff" strokeWidth={6} />
          <Brain x={300} y={820} s={0.82} spot={pulse} spotColor={RED} />
          <Brain x={810} y={820} s={0.82} spot={0.18} spotColor={SKY} dim={0.4} />
          <text x={285} y={620} textAnchor="middle" fontFamily="B8" fontSize={44} fill="#fff">someone else</text>
          <text x={795} y={620} textAnchor="middle" fontFamily="B8" fontSize={44} fill="#fff">your own hand</text>
        </g>
      </svg>
      {f >= 150 && <Pill text="touch area 🔥" x={285} y={1110} at={150} bg={RED} size={42} />}
      {f >= 170 && <Pill text="touch area 😴" x={795} y={1110} at={170} bg={SKY} color={INK} size={42} />}
      {f >= 190 && <Slam words={['WAY', 'LESS']} at={190} y={1210} size={96} gap={6} />}
    </AbsoluteFill>
  );
};

const Surprise: React.FC = () => {
  const f = useCurrentFrame();
  const inn = interpolate(f, [15, 60], [0, 1], {...clamp, easing: ease});
  const laugh = f > 75;
  const lvl = interpolate(f, [70, 120], [0.05, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      {f < 130
        ? <Big y={140} size={90} at={0} color="#fff">someone else? 👉</Big>
        : <Slam words={['FULL', 'VOLUME', '🔊']} at={130} y={140} size={104} gap={7} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Bob x={420} y={880} s={1.1} laugh={laugh} />
        <Hand x={interpolate(inn, [0, 1], [1200, 650])} y={interpolate(inn, [0, 1], [700, 790])} s={0.8} rot={-50} wig={inn > 0.9 ? 1.4 : 0} sleeve={ORG} skin="#E0A878" />
        <Meter x={940} y={480} h={560} level={lvl} />
        {lvl > 0.95 && Math.floor(f / 5) % 2 === 0 && <text x={940} y={1100} textAnchor="middle" fontFamily="B8" fontSize={56} fill={RED} stroke={INK} strokeWidth={4}>MAX</text>}
      </svg>
      <Pill text="no prediction ❌" x={330} y={1200} at={35} bg={RED} size={42} />
      {f >= 70 && <Pill text="no warning ❌" x={760} y={1200} at={70} bg={RED} size={42} />}
      {f >= 170 && <Pill text="= squirm time 🤣" x={540} y={1320} at={170} bg={YEL} color={INK} size={48} />}
      <Huh mood="laughing" x={140} y={330} h={180} at={150} />
    </AbsoluteFill>
  );
};

const Why: React.FC = () => {
  const f = useCurrentFrame();
  const steps = Math.min(6, Math.floor(f / 18));
  const snap = interpolate(f, [120, 132], [0, 1], clamp);
  const wave = interpolate(f, [125, 175], [0, 1], {...clamp, easing: ease});
  const bear = spring({frame: f - 170, fps: FPS, config: {damping: 10}});
  return (
    <AbsoluteFill>
      {f < 120
        ? <Big y={140} size={96} at={0}>why build it? 🤔</Big>
        : <Big y={140} size={86} at={120} color="#fff">tune out <span style={{color: SKY}}>you</span>, notice <span style={{color: RED}}>them</span></Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={0} y={1120} width={1080} height={300} fill="#2a2a4a" />
        <rect x={0} y={1110} width={1080} height={20} fill={LEAF} stroke={INK} strokeWidth={6} />
        {/* your footsteps: faint */}
        {Array.from({length: steps}).map((_, i) => (
          <g key={i} transform={`translate(${500 + i * 85} ${1180 + (i % 2) * 40})`} opacity={0.75}>
            <ellipse rx={26} ry={16} fill="#ffffff66" />
            <text x={0} y={-30} textAnchor="middle" fontFamily="B6" fontSize={26} fill="#ffffff66" opacity={interpolate(f - i * 18, [0, 20], [1, 0], clamp)}>tap</text>
          </g>
        ))}
        {/* bush + bear */}
        <g transform={`translate(230 ${1110 - bear * 170})`}>
          <circle cx={-70} cy={-40} r={46} fill={BEAR} stroke={INK} strokeWidth={8} />
          <circle cx={70} cy={-40} r={46} fill={BEAR} stroke={INK} strokeWidth={8} />
          <circle r={110} fill={BEAR} stroke={INK} strokeWidth={10} />
          <ellipse cx={0} cy={40} rx={55} ry={40} fill="#D9A877" stroke={INK} strokeWidth={7} />
          <ellipse cx={0} cy={18} rx={20} ry={14} fill={INK} />
          <circle cx={-40} cy={-20} r={13} fill={INK} /><circle cx={40} cy={-20} r={13} fill={INK} />
        </g>
        {[-120, -40, 40, 120].map((dx, i) => <circle key={i} cx={230 + dx} cy={1110 - (i % 2 ? 50 : 20)} r={80} fill={LEAF} stroke={INK} strokeWidth={9} />)}
        {/* twig snapping */}
        <g transform="translate(420 1100)">
          <g transform={`rotate(${-snap * 30} -10 0)`}><rect x={-120} y={-12} width={110} height={24} rx={10} fill="#8B5A2B" stroke={INK} strokeWidth={6} /></g>
          <g transform={`rotate(${snap * 30} 10 0)`}><rect x={10} y={-12} width={110} height={24} rx={10} fill="#8B5A2B" stroke={INK} strokeWidth={6} /></g>
        </g>
        {wave > 0 && [0, 1, 2].map((k) => (
          <circle key={k} cx={420} cy={1100} r={60 + k * 90 + wave * 120} fill="none" stroke={YEL} strokeWidth={10} opacity={1 - wave * 0.7} />
        ))}
        {snap > 0 && <text x={420} y={880} textAnchor="middle" fontFamily="B8" fontSize={120} fill={YEL} stroke={INK} strokeWidth={8} transform={`rotate(-8 420 880)`}>SNAP!</text>}
      </svg>
      <Pill text="your steps: 🔈 muted" x={720} y={470} at={30} bg={SKY} color={INK} size={44} />
      {f >= 140 && <Pill text="twig behind you: 🔊" x={720} y={580} at={140} bg={RED} size={44} />}
      {f >= 185 && <Pill text="could be a bear 🐻" x={720} y={690} at={185} bg={YEL} color={INK} size={46} />}
      <Huh mood="shocked" x={930} y={1180} h={190} at={135} />
    </AbsoluteFill>
  );
};

const Robot: React.FC = () => {
  const f = useCurrentFrame();
  const g = spring({frame: f - 5, fps: FPS, config: {damping: 11}});
  return (
    <AbsoluteFill>
      <Pill text="it gets weirder 👀" x={540} y={190} at={0} bg={PINK} size={50} />
      <Big y={260} size={96} at={10}>the tickle robot 🤖</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g opacity={g}><Rig y={720} s={1.0} lag={0} /></g>
      </svg>
      {f >= 50 && <Pill text="you move this ↔" x={260} y={560} at={50} bg={YEL} color={INK} size={40} />}
      {f >= 120 && <Pill text="it strokes your palm ✋" x={760} y={1220} at={120} bg={TEAL} color={INK} size={40} />}
      {f >= 170 && <Pill text="scientists in London 🧪" x={300} y={1330} at={170} bg="#ffffff33" size={38} />}
      <Huh mood="curious" x={160} y={1000} h={180} at={150} />
    </AbsoluteFill>
  );
};

const Delay: React.FC = () => {
  const f = useCurrentFrame();
  const bars = interpolate(f, [90, 170], [0, 1], {...clamp, easing: ease});
  const late = spring({frame: f - 60, fps: FPS, config: {damping: 9}});
  const H = [70, 190, 330];
  return (
    <AbsoluteFill>
      <Slam words={['0.2', 'SECONDS']} at={0} y={140} size={108} gap={7} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Rig y={520} s={0.62} lag={14} delayBox />
        {/* bar chart: delay vs tickly */}
        <line x1={150} y1={1210} x2={790} y2={1210} stroke="#fff" strokeWidth={6} />
        {H.map((h, i) => (
          <g key={i}>
            <rect x={190 + i * 200} y={1210 - h * bars} width={150} height={h * bars} rx={14} fill={[TEAL, YEL, RED][i]} stroke={INK} strokeWidth={8} />
            <text x={265 + i * 200} y={1260} textAnchor="middle" fontFamily="B8" fontSize={40} fill="#fff">{['0 s', '0.1 s', '0.2 s'][i]}</text>
          </g>
        ))}
        <text x={150} y={850} fontFamily="B8" fontSize={36} fill="#ffffffcc" opacity={bars}>how tickly 📈</text>
      </svg>
      <div style={{position: 'absolute', left: 110, top: 700, whiteSpace: 'nowrap', transform: `scale(${late}) rotate(-6deg)`, background: RED, color: '#fff', fontFamily: 'B8', fontSize: 44, padding: '8px 26px', borderRadius: 18, boxShadow: OUT}}>guess: too late ⏰</div>
      {f >= 175 && <Pill text="tickly again! 😂" x={540} y={1345} at={175} bg={YEL} color={INK} size={50} />}
      <Huh mood="laughing" x={940} y={1020} h={180} at={190} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: MINT}, guess: {C: Guess, hue: VIO}, copy: {C: Copy, hue: ORG}, cerebellum: {C: Cerebellum, hue: PINK},
  volume: {C: Volume, hue: TEAL}, surprise: {C: Surprise, hue: RED}, why: {C: Why, hue: LEAF},
  robot: {C: Robot, hue: SKY}, delay: {C: Delay, hue: ORG}, cta: {C: CTA, hue: PINK},
};
