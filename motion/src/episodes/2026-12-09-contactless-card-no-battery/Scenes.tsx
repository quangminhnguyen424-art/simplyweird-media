import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'how a card pays with no battery';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const CARD = '#5B4BDB', CARD2 = '#7A6CF0', COPPER = '#E8913A', GOLD = '#F5C542', GREEN = '#5BC27A', PURPLE = '#9B5CFF', XRAY = '#1D2B4F', GREY = '#3A3A55';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 130, size = 100, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, left: 40, right: 40, textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

/* ---------- drawn props ---------- */

const rr = (x: number, y: number, w: number, h: number, r: number) =>
  `M ${x + r} ${y} L ${x + w - r} ${y} Q ${x + w} ${y} ${x + w} ${y + r} L ${x + w} ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} L ${x + r} ${y + h} Q ${x} ${y + h} ${x} ${y + h - r} L ${x} ${y + r} Q ${x} ${y} ${x + r} ${y} Z`;

/** Point at fraction t (0..1) around a rectangle's perimeter, clockwise from top-left. */
const perim = (t: number, x: number, y: number, w: number, h: number) => {
  const L = 2 * (w + h); let d = (((t % 1) + 1) % 1) * L;
  if (d < w) return [x + d, y];
  d -= w; if (d < h) return [x + w, y + d];
  d -= h; if (d < w) return [x + w - d, y + h];
  d -= w; return [x, y + h - d];
};

const Waves: React.FC<{x: number; y: number; s?: number; color?: string; rot?: number}> = ({x, y, s = 1, color = '#fff', rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} fill="none" stroke={color} strokeWidth={7} strokeLinecap="round">
    {[14, 30, 46].map((r) => <path key={r} d={`M ${r * 0.64} ${-r * 0.77} A ${r} ${r} 0 0 1 ${r * 0.64} ${r * 0.77}`} />)}
  </g>
);

/**
 * Bank card centred at (0,0) of its own group, width w.
 * xray 0..1 turns the plastic see-through; coil 0..1 draws the copper loops; flow = current running; glow 0..1 chip lights up.
 */
const Card: React.FC<{x: number; y: number; w: number; rot?: number; xray?: number; coil?: number; flow?: boolean; glow?: number; name?: boolean; sx?: number}> = ({x, y, w, rot = 0, xray = 0, coil = 0, flow = false, glow = 0, name = true, sx = 1}) => {
  const f = useCurrentFrame();
  const h = w * 0.63, x0 = -w / 2, y0 = -h / 2;
  const loops = [0, 1, 2, 3].map((k) => {
    const ins = w * 0.045 + k * w * 0.022;
    return {ins, d: rr(x0 + ins, y0 + ins, w - 2 * ins, h - 2 * ins, w * 0.04)};
  });
  const chipW = w * 0.14, chipH = w * 0.11, chipX = x0 + w * 0.13, chipY = -chipH / 2 - h * 0.04;
  const o = loops[0];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sx} 1)`}>
      <path d={rr(x0, y0 + 14, w, h, w * 0.06)} fill="#0006" />
      <path d={rr(x0, y0, w, h, w * 0.06)} fill={CARD} stroke={INK} strokeWidth={10} opacity={1 - xray * 0.75} />
      {xray < 0.9 && <path d={`M ${x0 + w * 0.55} ${y0} L ${x0 + w * 0.78} ${y0} L ${x0 + w * 0.45} ${y0 + h} L ${x0 + w * 0.22} ${y0 + h} Z`} fill={CARD2} opacity={(1 - xray) * 0.7} />}
      {xray > 0 && <path d={rr(x0, y0, w, h, w * 0.06)} fill={XRAY} opacity={xray * 0.7} stroke={SKY} strokeWidth={8} />}
      {loops.map((l, k) => (
        <path key={k} d={l.d} fill="none" stroke={glow > 0.2 ? YEL : COPPER} strokeWidth={Math.max(4, w * 0.011)} pathLength={1} strokeDasharray={1}
          strokeDashoffset={1 - Math.max(0, Math.min(1, coil * 1.3 - k * 0.1))} opacity={0.35 + 0.65 * xray} />
      ))}
      {flow && coil > 0.9 && Array.from({length: 14}).map((_, i) => {
        const [px, py] = perim(i / 14 + f / 70, x0 + o.ins, y0 + o.ins, w - 2 * o.ins, h - 2 * o.ins);
        return <circle key={i} cx={px} cy={py} r={w * 0.016} fill={YEL} stroke={INK} strokeWidth={3} />;
      })}
      {coil > 0.95 && <path d={`M ${x0 + loops[3].ins} ${chipY + chipH * 0.3} L ${chipX} ${chipY + chipH * 0.3} M ${x0 + loops[3].ins} ${chipY + chipH * 0.7} L ${chipX} ${chipY + chipH * 0.7}`} stroke={COPPER} strokeWidth={Math.max(3, w * 0.008)} />}
      {glow > 0 && <circle cx={chipX + chipW / 2} cy={chipY + chipH / 2} r={chipW * (0.9 + 0.2 * Math.sin(f / 3))} fill={YEL} opacity={glow * 0.45} />}
      <rect x={chipX} y={chipY} width={chipW} height={chipH} rx={w * 0.018} fill={GOLD} stroke={INK} strokeWidth={Math.max(3, w * 0.008)} />
      <path d={`M ${chipX} ${chipY + chipH / 2} L ${chipX + chipW} ${chipY + chipH / 2} M ${chipX + chipW / 2} ${chipY} L ${chipX + chipW / 2} ${chipY + chipH}`} stroke={INK} strokeWidth={Math.max(2, w * 0.005)} opacity={0.6} />
      {xray < 0.6 && <Waves x={x0 + w * 0.76} y={chipY + chipH / 2} s={w / 700} />}
      {xray < 0.6 && name && (
        <g opacity={1 - xray * 1.6}>
          <text x={x0 + w * 0.1} y={y0 + h * 0.72} fontFamily="B8" fontSize={w * 0.07} fill="#fff" letterSpacing={w * 0.004}>•••• •••• •••• 4821</text>
          <text x={x0 + w * 0.1} y={y0 + h * 0.88} fontFamily="B6" fontSize={w * 0.05} fill="#ffffffcc">YOUR NAME</text>
        </g>
      )}
    </g>
  );
};

/** Payment terminal, top-left at (x, y), width w. screen: text on the screen, ok = green screen. */
const Reader: React.FC<{x: number; y: number; w: number; screen?: string; ok?: number; pin?: number}> = ({x, y, w, screen = '', ok = 0, pin = -1}) => {
  const h = w * 1.25;
  const sx = x + w * 0.12, sy = y + w * 0.12, sw = w * 0.76, sh = w * 0.42;
  return (
    <g>
      <rect x={x} y={y + 12} width={w} height={h} rx={w * 0.14} fill="#0006" />
      <rect x={x} y={y} width={w} height={h} rx={w * 0.14} fill={GREY} stroke={INK} strokeWidth={10} />
      <rect x={sx} y={sy} width={sw} height={sh} rx={w * 0.05} fill={ok > 0 ? GREEN : '#9FE3D9'} stroke={INK} strokeWidth={7} />
      {ok > 0 && <rect x={sx} y={sy} width={sw} height={sh} rx={w * 0.05} fill="#fff" opacity={(1 - ok) * 0.6} />}
      <text x={x + w / 2} y={sy + sh * 0.64} textAnchor="middle" fontFamily="B8" fontSize={w * 0.12} fill={INK}>{pin >= 0 ? '• '.repeat(pin).trim() || 'PIN?' : screen}</text>
      {Array.from({length: 9}).map((_, i) => (
        <rect key={i} x={x + w * 0.17 + (i % 3) * w * 0.23} y={sy + sh + w * 0.08 + Math.floor(i / 3) * w * 0.15} width={w * 0.19} height={w * 0.11} rx={w * 0.03}
          fill={pin > 0 && i === (pin * 4) % 9 ? YEL : '#55557A'} stroke={INK} strokeWidth={4} />
      ))}
      <Waves x={x + w / 2} y={y - w * 0.02} s={w / 300} color={TEAL} rot={-90} />
    </g>
  );
};

/** Pulsing magnetic field rings above (cx, cy); colours flip to show the field flipping. */
const Field: React.FC<{cx: number; cy: number; max?: number; on?: number; fade?: number}> = ({cx, cy, max = 520, on = 1, fade = 1}) => {
  const f = useCurrentFrame();
  const flip = Math.floor(f / 4) % 2;
  return (
    <g opacity={on}>
      {Array.from({length: 5}).map((_, i) => {
        const t = ((f / 45 + i / 5) % 1);
        const r = 60 + t * max;
        return <path key={i} d={`M ${cx - r} ${cy} A ${r} ${r * 0.8} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke={(i + flip) % 2 ? TEAL : PINK} strokeWidth={10} opacity={(1 - t) * fade} strokeLinecap="round" />;
      })}
    </g>
  );
};

const Ripple: React.FC<{x: number; y: number; at: number; color?: string; max?: number}> = ({x, y, at, color = YEL, max = 140}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 22], [0, 1], clamp);
  if (p <= 0 || p >= 1) return null;
  return <circle cx={x} cy={y} r={20 + p * max} fill="none" stroke={color} strokeWidth={10 * (1 - p) + 2} opacity={1 - p} />;
};

const XMark: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={RED} strokeWidth={22} strokeLinecap="round">
    <path d="M -60 -60 L 60 60 M 60 -60 L -60 60" />
  </g>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const x1 = spring({frame: f - 14, fps: FPS, config: {damping: 10}});
  const x2 = spring({frame: f - 44, fps: FPS, config: {damping: 10}});
  const swoop = interpolate(f, [70, 96], [0, 1], {...clamp, easing: ease});
  const back = interpolate(f, [104, 124], [0, 1], {...clamp, easing: ease});
  const rd = spring({frame: f - 62, fps: FPS, config: {damping: 12}});
  const ok = interpolate(f, [96, 106], [0, 1], clamp);
  const cy = 740 + swoop * 260 - back * 140, cx = 540;
  const wob = f < 70 ? Math.sin(f / 8) * 6 : f > 140 ? Math.sin(f / 2) * 4 : 0;
  return (
    <AbsoluteFill>
      {f < 40 ? <Big y={130} size={100} color="#fff">no battery? 🔋</Big>
        : f < 70 ? <Big y={130} size={100} at={40} color="#fff">no plug? 🔌</Big>
        : f < 140 ? <Big y={130} size={100} at={70}>tap... paid! ✅</Big>
        : <Slam words={["WHERE'S", 'THE', 'POWER?']} at={140} y={130} size={104} gap={6} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {f > 60 && <g transform={`translate(540 1300) scale(${rd}) translate(-540 -1300)`}><Reader x={380} y={1020} w={320} screen={ok > 0.5 ? '✓ PAID' : 'TAP'} ok={ok} /></g>}
        <Ripple x={540} y={1010} at={96} color={GREEN} max={220} />
        <Card x={cx} y={cy} w={swoop > 0 ? 620 - swoop * 120 + back * 60 : 620} rot={-6 + wob + swoop * 6 - back * 4} />
        {f < 70 && (
          <g>
            <g transform={`translate(230 400) scale(${x1})`}>
              <rect x={-70} y={-40} width={130} height={80} rx={12} fill={GREEN} stroke={INK} strokeWidth={8} />
              <rect x={60} y={-16} width={18} height={32} rx={4} fill={INK} />
              <XMark x={0} y={0} s={0.75} />
            </g>
            <g transform={`translate(860 410) scale(${x2})`}>
              <rect x={-40} y={-50} width={80} height={90} rx={14} fill="#ddd" stroke={INK} strokeWidth={8} />
              <rect x={-26} y={-90} width={14} height={44} fill="#bbb" stroke={INK} strokeWidth={6} />
              <rect x={12} y={-90} width={14} height={44} fill="#bbb" stroke={INK} strokeWidth={6} />
              <XMark x={0} y={0} s={0.75} />
            </g>
          </g>
        )}
        {f > 140 && [0, 1, 2].map((i) => {
          const s = spring({frame: f - 146 - i * 8, fps: FPS, config: {damping: 8}});
          return <text key={i} x={[260, 820, 760][i]} y={[620, 560, 900][i] + Math.sin(f / 6 + i) * 10} fontFamily="B8" fontSize={120} fill={YEL} stroke={INK} strokeWidth={6} paintOrder="stroke" transform={`rotate(${[-15, 12, 20][i]} ${[260, 820, 760][i]} ${[620, 560, 900][i]})`} opacity={s}>?</text>;
        })}
      </svg>
      <Huh mood="curious" x={150} y={1150} h={210} at={150} />
    </AbsoluteFill>
  );
};

const Coil: React.FC = () => {
  const f = useCurrentFrame();
  const scan = interpolate(f, [8, 55], [0, 1], {...clamp, easing: ease});
  const coil = interpolate(f, [55, 150], [0, 1], clamp);
  const chip = spring({frame: f - 158, fps: FPS, config: {damping: 8}});
  const CY = 760, W = 860, H = W * 0.63;
  return (
    <AbsoluteFill>
      {f < 55 ? <Big y={130} size={100} color="#fff">x-ray vision 🔍</Big>
        : f < 155 ? <Big y={130} size={100} at={55}>a copper loop 🌀</Big>
        : f < 200 ? <Big y={130} size={100} at={155} color="#fff">+ 1 tiny chip</Big>
        : <Slam words={["THAT'S", 'IT!']} at={200} y={130} size={124} gap={7} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Card x={540} y={CY} w={W} rot={-3 + Math.sin(f / 20) * 1.5} xray={scan} coil={coil} glow={f > 158 ? 0.6 : 0} name />
        {scan > 0 && scan < 1 && <rect x={70} y={CY - H / 2 - 40 + scan * (H + 80) - 12} width={940} height={24} rx={12} fill={SKY} opacity={0.85} />}
        {f > 158 && <circle cx={540 - W / 2 + W * 0.2} cy={CY - H * 0.04} r={90 + 30 * (1 - chip)} fill="none" stroke={YEL} strokeWidth={10} opacity={chip} />}
        {f > 100 && f < 200 && <Arrow d={`M 900 ${CY + H / 2 + 150} Q 980 ${CY + H / 2 + 40} ${540 + W / 2 - 30} ${CY + H / 2 - 40}`} progress={interpolate(f, [100, 120], [0, 1], clamp)} color={COPPER} w={12} />}
        {f > 200 && [0, 1, 2, 3, 4].map((i) => {
          const s = spring({frame: f - 204 - i * 4, fps: FPS, config: {damping: 9}});
          const a = (i / 5) * Math.PI * 2 + f / 30;
          return <text key={i} x={540 + Math.cos(a) * 470} y={CY + Math.sin(a) * 330} textAnchor="middle" fontSize={60} opacity={s}>✨</text>;
        })}
      </svg>
      {f > 104 && f < 200 && <Pill text="antenna 📡" x={700} y={CY + H / 2 + 200} at={104} bg={COPPER} size={50} />}
      {f > 160 && f < 200 && <Pill text="chip 🧠" x={300} y={CY - H / 2 - 70} at={160} bg={PURPLE} size={50} />}
      {f > 205 && <Pill text="no battery anywhere 🔋❌" x={540} y={1300} at={205} bg={PINK} size={48} />}
      <Huh mood="thinking" x={940} y={1180} h={190} at={30} />
    </AbsoluteFill>
  );
};

const FieldScene: React.FC = () => {
  const f = useCurrentFrame();
  const rd = spring({frame: f - 2, fps: FPS, config: {damping: 12}});
  const plug = interpolate(f, [10, 40], [0, 1], {...clamp, easing: ease});
  const flipFast = f > 150 ? Math.floor(f / 3) % 2 : Math.floor(f / 12) % 2;
  const arrows = f > 70;
  return (
    <AbsoluteFill>
      {f < 60 ? <Big y={130} size={96} color="#fff">the reader has power 🔌</Big>
        : f < 150 ? <Big y={130} size={100} at={60}>magnetic field 🧲</Big>
        : (
          <div style={{position: 'absolute', top: 110, width: '100%', textAlign: 'center', fontFamily: 'B8', color: YEL, textShadow: OUT, lineHeight: 1}}>
            <div style={{fontSize: 120}}><Count to={13000000} at={152} len={50} />+</div>
            <div style={{fontSize: 60, color: '#fff'}}>flips every second 🤯</div>
          </div>
        )}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 1200) scale(${rd}) translate(-540 -1200)`}>
          <Field cx={540} cy={880} max={460} on={interpolate(f, [60, 80], [0, 1], clamp)} />
          <Reader x={380} y={900} w={320} screen="READY" />
        </g>
        <Arrow d="M 700 1280 Q 860 1360 900 1180 L 900 1100" progress={plug} color="#888" w={16} />
        <g transform="translate(900 1060)" opacity={plug}>
          <rect x={-45} y={-50} width={90} height={80} rx={16} fill="#eee" stroke={INK} strokeWidth={8} />
          <circle cx={-16} cy={-12} r={8} fill={INK} /><circle cx={16} cy={-12} r={8} fill={INK} />
          <polygon transform={`translate(0 -110) scale(${1 + 0.15 * Math.sin(f / 3)})`} points="4,-44 -22,6 -4,6 -12,44 24,-8 6,-8 14,-44" fill={YEL} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        </g>
        {arrows && [-260, -130, 0, 130, 260].map((dx, i) => {
          const up = (flipFast + i) % 2 === 0;
          const y = 600 + Math.abs(dx) * 0.4;
          return (
            <g key={i} transform={`translate(${540 + dx} ${y}) rotate(${up ? 0 : 180})`} opacity={interpolate(f, [70 + i * 4, 84 + i * 4], [0, 1], clamp)}>
              <path d="M 0 50 L 0 -40" stroke={up ? TEAL : PINK} strokeWidth={14} strokeLinecap="round" />
              <path d="M -26 -14 L 0 -48 L 26 -14" fill="none" stroke={up ? TEAL : PINK} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        })}
      </svg>
      {f > 160 && <Pill text={Math.floor(f / 12) % 2 ? 'flip! ⬆️' : 'flop! ⬇️'} x={250} y={430} at={160} bg={Math.floor(f / 12) % 2 ? TEAL : PINK} color={INK} size={50} />}
      {f > 160 && <Pill text="13.56 MHz" x={820} y={430} at={170} bg={CREAM} color={INK} size={46} />}
      <Huh mood="shocked" x={150} y={1150} h={190} at={175} />
    </AbsoluteFill>
  );
};

const Power: React.FC = () => {
  const f = useCurrentFrame();
  const down = interpolate(f, [4, 40], [0, 1], {...clamp, easing: ease});
  const flow = f > 48;
  const glow = interpolate(f, [100, 120], [0, 1], clamp);
  const cy = 330 + down * 360;
  return (
    <AbsoluteFill>
      {f < 42 ? <Big y={130} size={100} color="#fff">bring it close 👋</Big>
        : f < 150 ? <Big y={130} size={100} at={42}>⚡ current flows!</Big>
        : <Slam words={['POWER', 'FROM', 'THIN', 'AIR!']} at={150} y={130} size={90} gap={6} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Field cx={540} cy={1080} max={420} />
        <Reader x={410} y={1100} w={260} screen={glow > 0.5 ? 'HELLO!' : '...'} ok={glow > 0.5 ? 1 : 0} />
        <Card x={540} y={cy} w={760} rot={-2} xray={1} coil={1} flow={flow} glow={glow} />
        {f > 120 && [[-330, -230], [340, -210], [-300, 230], [330, 240]].map(([dx, dy], i) => {
          const s = spring({frame: f - 120 - i * 5, fps: FPS, config: {damping: 8}});
          return <polygon key={i} transform={`translate(${540 + dx} ${cy + dy}) rotate(${dx > 0 ? 15 : -15}) scale(${s * 1.3})`} points="4,-44 -22,6 -4,6 -12,44 24,-8 6,-8 14,-44" fill={YEL} stroke={INK} strokeWidth={5} strokeLinejoin="round" opacity={Math.floor(f / 4 + i) % 3 === 0 ? 0.4 : 1} />;
        })}
      </svg>
      {f > 70 && f < 150 && <Pill text="field ➜ coil ➜ electricity" x={540} y={1030} at={70} bg={ORG} size={44} />}
      {f > 118 && f < 150 && <Pill text="chip: ON 💡" x={540} y={330} at={118} bg={GREEN} size={50} />}
      <Huh mood="laughing" x={960} y={1170} h={180} at={160} />
    </AbsoluteFill>
  );
};

const Close: React.FC = () => {
  const f = useCurrentFrame();
  const TOP = 1150; // reader top surface
  const ZONE = 860; // edge of the working zone (drawn way bigger than real life)
  const cardY = interpolate(f, [0, 30, 60, 100, 195, 205, 212, 219, 226, 233, 240], [420, 420, 420, 1000, 1000, 1110, 1000, 1110, 1000, 1110, 1000], {...clamp, easing: ease});
  const inZone = cardY > ZONE;
  const fade = interpolate(f, [0, 30], [0, 1], clamp);
  return (
    <AbsoluteFill>
      {f < 55 ? <Big y={130} size={100} color="#fff">only up close 📏</Big>
        : f < 195 ? <Big y={120} size={92} at={55}>≈ 4 cm · 1.5 inches</Big>
        : <Slam words={['SO', 'YOU', 'TAP!']} at={195} y={120} size={124} gap={6} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={250} y={ZONE} width={580} height={TOP - ZONE} rx={20} fill={GREEN} opacity={0.22 * fade} />
        {Array.from({length: 7}).map((_, i) => {
          const y = TOP - 30 - i * 110;
          return <path key={i} d={`M 300 ${y} Q 540 ${y - 40} 780 ${y}`} fill="none" stroke={TEAL} strokeWidth={12} strokeLinecap="round" opacity={fade * Math.max(0.05, 1 - i * 0.28) * (0.7 + 0.3 * Math.sin(f / 4 - i))} />;
        })}
        <rect x={160} y={340} width={60} height={TOP - 340} rx={12} fill={CREAM} stroke={INK} strokeWidth={7} opacity={fade} />
        {Array.from({length: 16}).map((_, i) => <line key={i} x1={160} y1={TOP - i * 50} x2={i % 2 ? 190 : 205} y2={TOP - i * 50} stroke={INK} strokeWidth={5} opacity={fade} />)}
        <line x1={140} y1={ZONE} x2={880} y2={ZONE} stroke={YEL} strokeWidth={8} strokeDasharray="24 16" opacity={f > 60 ? 1 : 0} />
        <rect x={300} y={TOP} width={480} height={150} rx={26} fill={GREY} stroke={INK} strokeWidth={10} />
        <rect x={340} y={TOP + 30} width={400} height={50} rx={12} fill={inZone ? GREEN : '#9FE3D9'} stroke={INK} strokeWidth={6} />
        <g transform={`translate(540 ${cardY})`}>
          <rect x={-230} y={-16} width={460} height={32} rx={14} fill={CARD} stroke={INK} strokeWidth={8} />
          <rect x={-170} y={-12} width={70} height={24} rx={5} fill={GOLD} stroke={INK} strokeWidth={4} />
        </g>
        <Ripple x={540} y={1150} at={205} color={GREEN} max={200} />
        <Ripple x={540} y={1150} at={219} color={GREEN} max={200} />
      </svg>
      {f > 62 && <Pill text="4 cm" x={190} y={ZONE - 50} at={62} bg={YEL} color={INK} size={44} />}
      {f > 10 && f < 62 && <Pill text="❌ too far" x={780} y={330} at={10} bg={RED} size={50} />}
      {f > 100 && f < 195 && <Pill text="✅ works!" x={790} y={930} at={100} bg={GREEN} size={50} />}
      <Huh mood="explaining" x={960} y={1160} h={170} at={40} flip />
    </AbsoluteFill>
  );
};

const Code: React.FC = () => {
  const f = useCurrentFrame();
  const wake = spring({frame: f - 4, fps: FPS, config: {damping: 8}});
  const pk = (at: number) => interpolate(f, [at, at + 34], [0, 1], {...clamp, easing: ease});
  const path = (t: number) => {
    const x0 = 360, y0 = 640, x1 = 760, y1 = 1000, cx = 820, cy = 520;
    const u = 1 - t;
    return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1];
  };
  const p1 = pk(42), p2 = pk(100);
  const [ax, ay] = path(p1), [bx, by] = path(p2);
  return (
    <AbsoluteFill>
      {f < 40 ? <Big y={130} size={100} color="#fff">chip wakes up ⏰</Big>
        : f < 96 ? <Big y={130} size={96} at={40}>sends card number 💳</Big>
        : <Big y={130} size={92} at={96}>+ a one-time code 🔐</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Field cx={760} cy={880} max={300} fade={0.6} />
        <Reader x={620} y={900} w={280} screen={f > 140 ? '✓ GOT IT' : f > 76 ? '4821...' : 'WAIT'} ok={f > 140 ? 1 : 0} />
        <Card x={340} y={640} w={500} rot={-10 + Math.sin(f / 10) * 2} glow={0.4 + 0.6 * wake} />
        <path d="M 360 640 Q 820 520 760 1000" fill="none" stroke="#ffffff55" strokeWidth={6} strokeDasharray="14 14" strokeDashoffset={-f * 2} />
        {f < 40 && <text x={180} y={460} fontFamily="B8" fontSize={70} fill={YEL} stroke={INK} strokeWidth={5} paintOrder="stroke" transform={`rotate(-12 180 460) scale(${wake})`}>z z z...</text>}
      </svg>
      {p1 > 0 && p1 < 1 && <Pill text="💳 •••• 4821" x={ax} y={ay} bg={CREAM} color={INK} size={46} />}
      {p2 > 0 && p2 < 1 && <Pill text="🔐 7F3A-91C2" x={bx} y={by} bg={YEL} color={INK} size={50} />}
      {f > 140 && <Pill text="made for THIS payment only ☝️" x={540} y={1360} at={140} bg={PINK} size={44} />}
      <Huh mood="curious" x={150} y={1130} h={190} at={10} />
    </AbsoluteFill>
  );
};

const Again: React.FC = () => {
  const f = useCurrentFrame();
  const c1 = spring({frame: f - 4, fps: FPS, config: {damping: 10}});
  const c2 = spring({frame: f - 26, fps: FPS, config: {damping: 10}});
  const roll = f < 60 ? Math.floor(f / 2) : -1;
  const chars = '0123456789ABCDEF';
  const rolled = roll >= 0 ? Array.from({length: 8}).map((_, i) => chars[(roll * 7 + i * 5) % 16]).join('').replace(/(....)/, '$1-') : 'C04B-2E77';
  const phaseB = f >= 75;
  const thief = interpolate(f, [80, 120], [-400, 300], {...clamp, easing: ease});
  const stamp = spring({frame: f - 150, fps: FPS, config: {damping: 9, stiffness: 180}});
  const bank = spring({frame: f - 120, fps: FPS, config: {damping: 12}});
  const card = (y: number, lbl: string, code: string, s: number, hi: boolean) => (
    <div style={{position: 'absolute', left: 140, top: y, width: 800, padding: '26px 30px', borderRadius: 32, background: hi ? YEL : CREAM, color: INK, fontFamily: 'B8', boxShadow: `0 10px 0 ${INK}`, transform: `scale(${s})`, textAlign: 'center'}}>
      <div style={{fontSize: 40, opacity: 0.7}}>{lbl}</div>
      <div style={{fontSize: 96, letterSpacing: 4}}>{code}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      {f < 75 ? <Big y={120} size={100} color="#fff">tap again 🔁</Big>
        : f < 125 ? <Big y={120} size={96} at={75}>copied code? 🗑️</Big>
        : <Big y={120} size={84} at={125}>never accepted twice ✋</Big>}
      {!phaseB && card(360, 'tap #1', '7F3A-91C2', c1, false)}
      {!phaseB && card(700, 'tap #2', rolled, c2, roll < 0)}
      {!phaseB && f > 62 && <Pill text="totally different! 🎲" x={540} y={1150} at={62} bg={PINK} size={52} />}
      {phaseB && (
        <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
          <g transform={`translate(760 900) scale(${bank}) translate(-760 -900)`}>
            <polygon points="560,620 760,500 960,620" fill={CREAM} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
            <rect x={580} y={620} width={360} height={40} fill={CREAM} stroke={INK} strokeWidth={8} />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={605 + i * 90} y={660} width={40} height={300} fill="#E8E2CC" stroke={INK} strokeWidth={7} />)}
            <rect x={560} y={960} width={400} height={50} fill={CREAM} stroke={INK} strokeWidth={8} />
            <text x={760} y={600} textAnchor="middle" fontFamily="B8" fontSize={54} fill={INK}>BANK</text>
          </g>
          <g transform={`translate(${thief} 900)`}>
            <circle cx={0} cy={-120} r={80} fill="#F2B48C" stroke={INK} strokeWidth={8} />
            <rect x={-82} y={-150} width={164} height={44} rx={20} fill={INK} />
            <circle cx={-30} cy={-128} r={11} fill="#fff" /><circle cx={30} cy={-128} r={11} fill="#fff" />
            <rect x={-90} y={-40} width={180} height={230} rx={50} fill={INK} stroke={INK} strokeWidth={8} />
            <g transform={`rotate(${-8 + Math.sin(f / 5) * 4}) translate(70 -10)`}>
              <rect x={0} y={-40} width={220} height={110} rx={14} fill="#fff" stroke={INK} strokeWidth={6} />
              <text x={110} y={30} textAnchor="middle" fontFamily="B8" fontSize={40} fill={INK}>7F3A-91C2</text>
            </g>
          </g>
          {f > 150 && (
            <g transform={`translate(560 760) rotate(-14) scale(${2.4 - stamp * 1.4})`} opacity={Math.min(1, stamp * 1.5)}>
              <rect x={-260} y={-70} width={520} height={140} rx={20} fill="none" stroke={RED} strokeWidth={14} />
              <text y={36} textAnchor="middle" fontFamily="B8" fontSize={100} fill={RED}>REJECTED</text>
            </g>
          )}
        </svg>
      )}
      {phaseB && f > 95 && f < 150 && <Pill text="sneaky copy 🦹" x={300} y={1220} at={95} bg={PURPLE} size={48} />}
      {f > 160 && <Pill text="already used 🙅" x={540} y={1240} at={160} bg={RED} size={52} />}
      <Huh mood="laughing" x={950} y={1190} h={180} at={165} />
    </AbsoluteFill>
  );
};

const Weird: React.FC = () => {
  const f = useCurrentFrame();
  const flip = interpolate(f, [100, 120], [0, 1], {...clamp, easing: ease});
  const sx = Math.abs(Math.cos(flip * Math.PI));
  const showBack = flip > 0.5;
  const strike1 = interpolate(f, [50, 64], [0, 1], {...clamp, easing: ease});
  const ring = spring({frame: f - 150, fps: FPS, config: {damping: 9}});
  const rows = [
    {t: 'card number', ok: true, at: 40},
    {t: 'your name', ok: false, at: 60},
    {t: '3-digit code', ok: false, at: 155},
  ];
  const CX = 540, CY = 560, W = 640, H = W * 0.63;
  return (
    <AbsoluteFill>
      {f < 40 ? <Slam words={['THE', 'WEIRD', 'PART']} at={0} y={130} size={100} gap={6} />
        : f < 100 ? <Big y={130} size={96} at={40} color="#fff">your name? not sent 🙈</Big>
        : <Big y={130} size={92} at={100}>the back code? 🤫</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!showBack ? (
          <g>
            <Card x={CX} y={CY} w={W} rot={-3} sx={sx} />
            {strike1 > 0 && <line x1={CX - W / 2 + W * 0.08} y1={CY + H * 0.36} x2={CX - W / 2 + W * 0.08 + 260 * strike1} y2={CY + H * 0.34} stroke={RED} strokeWidth={14} strokeLinecap="round" />}
          </g>
        ) : (
          <g transform={`translate(${CX} ${CY}) rotate(-3) scale(${sx} 1)`}>
            <rect x={-W / 2} y={-H / 2 + 14} width={W} height={H} rx={W * 0.06} fill="#0006" />
            <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={W * 0.06} fill={CARD} stroke={INK} strokeWidth={10} />
            <rect x={-W / 2} y={-H / 2 + 50} width={W} height={80} fill={INK} />
            <rect x={-W / 2 + 40} y={-10} width={360} height={70} rx={8} fill="#fff" />
            <rect x={-W / 2 + 410} y={-10} width={130} height={70} rx={8} fill={CREAM} stroke={INK} strokeWidth={5} />
            <text x={-W / 2 + 475} y={40} textAnchor="middle" fontFamily="B8" fontSize={46} fill={INK}>123</text>
            {f > 150 && <ellipse cx={-W / 2 + 475} cy={25} rx={110 * ring} ry={70 * ring} fill="none" stroke={RED} strokeWidth={12} />}
          </g>
        )}
      </svg>
      <div style={{position: 'absolute', top: 860, left: 170, width: 740}}>
        {rows.map((r, i) => {
          const s = spring({frame: f - r.at, fps: FPS, config: {damping: 10}});
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '0 0 26px', padding: '18px 34px', borderRadius: 28, background: r.ok ? '#ffffff22' : '#ffffff14',
              fontFamily: 'B8', fontSize: 58, color: '#fff', textShadow: OUT, transform: `scale(${s})`, opacity: s > 0.02 ? 1 : 0}}>
              <span>{r.t}</span>
              <span style={{background: r.ok ? GREEN : RED, color: '#fff', borderRadius: 999, padding: '2px 26px', fontSize: 44, textShadow: 'none'}}>{r.ok ? '✅ sent' : i === 2 ? '❌ not in chip' : '❌ not sent'}</span>
            </div>
          );
        })}
      </div>
      <Huh mood="shocked" x={960} y={1210} h={170} at={60} />
    </AbsoluteFill>
  );
};

const Badges: React.FC = () => {
  const f = useCurrentFrame();
  const door = interpolate(f, [30, 48], [1, 0.35], {...clamp, easing: ease});
  const keyIn = interpolate(f, [4, 26], [1, 0], {...clamp, easing: ease});
  const badgeIn = interpolate(f, [56, 76], [1, 0], {...clamp, easing: ease});
  const arm = interpolate(f, [80, 96], [0, -70], {...clamp, easing: ease});
  const ph = f < 52 ? 0 : f < 100 ? 1 : 2;
  const pin = Math.max(0, Math.min(4, Math.floor((f - 140) / 10)));
  const cart = spring({frame: f - 102, fps: FPS, config: {damping: 10}});
  return (
    <AbsoluteFill>
      {ph === 0 ? <Big y={130} size={100} color="#fff">hotel rooms 🏨</Big>
        : ph === 1 ? <Big y={130} size={100} at={52} color="#fff">office doors 🏢</Big>
        : <Big y={130} size={96} at={100}>big buy? PIN please 🔢</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {ph === 0 && (
          <g>
            <rect x={300} y={360} width={480} height={940} rx={10} fill="#2B2B45" stroke={INK} strokeWidth={10} />
            <rect x={300} y={360} width={480} height={940} rx={10} fill="#FFE9A8" opacity={1 - door} />
            <g transform={`translate(300 0) scale(${door} 1) translate(-300 0)`}>
              <rect x={300} y={360} width={480} height={940} rx={10} fill="#B5651D" stroke={INK} strokeWidth={10} />
              <rect x={350} y={420} width={380} height={360} rx={10} fill="none" stroke="#8B4A14" strokeWidth={10} />
              <rect x={350} y={850} width={380} height={380} rx={10} fill="none" stroke="#8B4A14" strokeWidth={10} />
              <rect x={470} y={560} width={140} height={70} rx={10} fill={GOLD} stroke={INK} strokeWidth={6} />
              <text x={540} y={612} textAnchor="middle" fontFamily="B8" fontSize={48} fill={INK}>204</text>
              <rect x={680} y={780} width={70} height={150} rx={14} fill={GREY} stroke={INK} strokeWidth={6} />
              <circle cx={715} cy={810} r={10} fill={f > 28 ? GREEN : RED} />
            </g>
            <Card x={760 + keyIn * 400} y={860 - keyIn * 200} w={240} rot={-20} name={false} />
            <Ripple x={715} y={850} at={28} color={GREEN} />
          </g>
        )}
        {ph === 1 && (
          <g>
            <rect x={200} y={980} width={120} height={300} rx={14} fill={GREY} stroke={INK} strokeWidth={8} />
            <rect x={225} y={1010} width={70} height={50} rx={8} fill={f > 78 ? GREEN : '#9FE3D9'} stroke={INK} strokeWidth={5} />
            <g transform={`rotate(${arm} 320 1080)`}>
              <rect x={320} y={1060} width={600} height={40} rx={20} fill="#fff" stroke={INK} strokeWidth={8} />
              {[0, 1, 2, 3].map((i) => <rect key={i} x={360 + i * 140} y={1060} width={60} height={40} fill={RED} />)}
            </g>
            <g transform={`translate(${260 + badgeIn * 500} ${880 - badgeIn * 300}) rotate(${-8 + Math.sin(f / 5) * 5})`}>
              <path d="M -60 -300 L 0 -120 L 60 -300" fill="none" stroke={PINK} strokeWidth={16} />
              <rect x={-90} y={-130} width={180} height={250} rx={20} fill={CREAM} stroke={INK} strokeWidth={8} />
              <circle cx={0} cy={-50} r={40} fill={SKY} stroke={INK} strokeWidth={6} />
              <rect x={-55} y={10} width={110} height={18} rx={9} fill={INK} />
              <rect x={-40} y={42} width={80} height={14} rx={7} fill="#888" />
            </g>
            <Ripple x={260} y={1035} at={78} color={GREEN} />
          </g>
        )}
        {ph === 2 && (
          <g>
            <g transform={`translate(330 1010) scale(${cart})`}>
              <text x={0} y={0} textAnchor="middle" fontSize={190}>🛒</text>
              <text x={-40} y={-170} textAnchor="middle" fontSize={110}>📺</text>
              <text x={70} y={-140} textAnchor="middle" fontSize={90}>🎮</text>
            </g>
            <Reader x={560} y={620} w={360} pin={f > 130 ? pin : -1} screen="$$$" ok={pin >= 4 ? 1 : 0} />
          </g>
        )}
      </svg>
      {ph === 0 && f > 34 && <Pill text="no battery either ✨" x={540} y={1360} at={34} bg={TEAL} color={INK} size={48} />}
      {ph === 1 && f > 80 && <Pill text="beep, welcome! 👋" x={640} y={1360} at={80} bg={GREEN} size={48} />}
      {ph === 2 && f > 196 && <Pill text="✅ approved" x={740} y={1260} at={196} bg={GREEN} size={50} />}
      {ph === 2 && <Huh mood="explaining" x={200} y={1150} h={180} at={110} />}
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: PURPLE}, coil: {C: Coil, hue: ORG}, field: {C: FieldScene, hue: TEAL}, power: {C: Power, hue: YEL},
  close: {C: Close, hue: GREEN}, code: {C: Code, hue: SKY}, again: {C: Again, hue: PINK}, weird: {C: Weird, hue: RED},
  badges: {C: Badges, hue: TEAL}, cta: {C: CTA, hue: PINK},
};
