import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'how a 400-ton plane stays up';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const PURPLE = '#9b5cff', GREEN = '#5BC27A', AIR = '#BFE3FF';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 140, size = 110, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

/* ---------- drawings ---------- */

/** Side view airliner, centred at 0,0, about 800 px long. */
const Jet: React.FC<{x: number; y: number; s?: number; rot?: number; flip?: boolean; sy?: number}> = ({x, y, s = 1, rot = 0, flip, sy = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s * sy})`}>
    {/* far wing */}
    <polygon points="-40,0 70,0 -120,-70 -160,-70" fill="#c9d3e6" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    {/* tail fin */}
    <polygon points="-300,-36 -380,-190 -320,-190 -200,-36" fill={PINK} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {/* fuselage */}
    <path d="M -360 -40 L 270 -40 Q 400 -38 410 14 Q 400 48 290 48 L -300 48 Q -380 46 -400 -10 Z" fill="#fff" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M -380 10 L 395 10" stroke={PINK} strokeWidth={10} />
    {/* cockpit */}
    <path d="M 318 -22 L 362 -22 Q 382 -14 388 -4 L 330 -4 Z" fill={SKY} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {Array.from({length: 18}).map((_, i) => <circle key={i} cx={-270 + i * 32} cy={-14} r={8} fill={SKY} stroke={INK} strokeWidth={3} />)}
    {/* tailplane */}
    <polygon points="-300,6 -230,6 -350,48 -390,48" fill="#c9d3e6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {/* near wing + engine */}
    <polygon points="-60,22 80,22 -110,130 -170,130" fill="#e7ecf6" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-60} y={58} width={110} height={46} rx={22} fill="#dfe5f0" stroke={INK} strokeWidth={7} />
    <ellipse cx={50} cy={81} rx={10} ry={21} fill={INK} />
  </g>
);

/** Wing cross-section (airfoil). x,y = leading edge; c = chord; aoa = nose-up tilt in degrees. */
const airD = (c: number) => {
  const p = (a: number, b: number) => `${(a * c).toFixed(1)} ${(b * c).toFixed(1)}`;
  return `M ${p(0, 0)} C ${p(0, -0.1)} ${p(0.18, -0.15)} ${p(0.42, -0.14)} C ${p(0.68, -0.12)} ${p(0.9, -0.04)} ${p(1, 0.01)} C ${p(0.72, 0.03)} ${p(0.35, 0.06)} ${p(0.12, 0.055)} C ${p(0.04, 0.05)} ${p(0, 0.03)} ${p(0, 0)} Z`;
};
const Airfoil: React.FC<{x: number; y: number; c: number; aoa?: number; fill?: string; children?: React.ReactNode}> = ({x, y, c, aoa = 0, fill = CREAM, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${aoa})`}>
    <path d={airD(c)} fill={fill} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    {children}
  </g>
);

/** Moving streamline: flat in front, bends down by `down` behind the wing (wing spans x0..x1). */
const Stream: React.FC<{y: number; x0: number; x1: number; down: number; lift?: number; color?: string; w?: number; speed?: number; op?: number}> = ({y, x0, x1, down, lift = 0, color = AIR, w = 8, speed = 6, op = 0.9}) => {
  const f = useCurrentFrame();
  const m = (x0 + x1) / 2;
  const d = `M -40 ${y} C ${x0 - 160} ${y}, ${x0 - 60} ${y - lift}, ${m} ${y - lift * 0.6 + down * 0.15} C ${x1 - 40} ${y + down * 0.4}, ${x1 + 160} ${y + down * 0.9}, 1120 ${y + down * 1.25}`;
  return <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray="34 26" strokeDashoffset={-f * speed} opacity={op} />;
};

const DownArrow: React.FC<{x: number; y: number; len: number; color?: string; w?: number}> = ({x, y, len, color = AIR, w = 16}) => (
  <g>
    <line x1={x} y1={y} x2={x} y2={y + len} stroke={color} strokeWidth={w} strokeLinecap="round" />
    <polygon points={`${x - w * 1.6},${y + len - 4} ${x + w * 1.6},${y + len - 4} ${x},${y + len + w * 2}`} fill={color} />
  </g>
);
const UpArrow: React.FC<{x: number; y: number; len: number; color?: string; w?: number}> = ({x, y, len, color = YEL, w = 26}) => (
  <g>
    <line x1={x} y1={y} x2={x} y2={y - len} stroke={color} strokeWidth={w} strokeLinecap="round" />
    <polygon points={`${x - w * 1.5},${y - len + 6} ${x + w * 1.5},${y - len + 6} ${x},${y - len - w * 1.9}`} fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

const Cloud: React.FC<{x: number; y: number; s?: number; op?: number}> = ({x, y, s = 1, op = 0.9}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -90 30 Q -110 -10 -60 -20 Q -50 -70 0 -60 Q 40 -90 70 -40 Q 120 -40 110 10 Q 120 40 80 40 L -70 40 Q -100 40 -90 30 Z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  </g>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const jx = interpolate(f, [0, 60], [-500, 540], {...clamp, easing: ease});
  const bob = Math.sin(f / 9) * 10;
  const wArrow = interpolate(f, [60, 80], [0, 1], clamp);
  const wobble = f > 120 ? Math.sin(f / 3) * 3 : 0;
  return (
    <AbsoluteFill>
      {f < 110
        ? <Big y={150} size={150}><Count to={400} at={20} len={45} suffix="+" /><span style={{color: '#fff', fontSize: 90}}> tons</span></Big>
        : <Slam words={['WHY', 'NO', 'FALL?!']} at={110} y={160} size={130} gap={6} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Cloud x={180 - f * 1.5} y={520} s={0.9} />
        <Cloud x={980 - f * 2.2} y={1240} s={1.1} op={0.7} />
        <Jet x={jx} y={760 + bob} s={0.95} rot={wobble} />
        {wArrow > 0 && (
          <g opacity={wArrow}>
            <DownArrow x={540} y={900 + bob} len={210 * wArrow} color={RED} w={22} />
            <text x={610} y={1080} fontFamily="B8" fontSize={64} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">gravity</text>
          </g>
        )}
      </svg>
      <Huh mood="shocked" x={900} y={1150} h={240} at={130} />
    </AbsoluteFill>
  );
};

const Myth: React.FC = () => {
  const f = useCurrentFrame();
  const X = 140, Y = 820, C = 800;
  const t = interpolate(f, [50, 200], [0, 1], clamp);
  // particle paths: top follows the curved top, bottom the flat bottom; in the myth they arrive together
  const topY = (u: number) => Y - Math.sin(Math.PI * Math.min(1, u * 1.1)) * 118 - 20;
  const botY = () => Y + 52;
  const draw = interpolate(f, [20, 60], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Pill text="📚 the school version" x={540} y={230} at={4} bg={PURPLE} size={58} />
      <Big y={330} size={84} color="#fff" at={16}>longer path = <span style={{color: YEL}}>faster?</span></Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Arrow d={`M ${X - 80} ${Y - 30} Q ${X + C * 0.4} ${Y - 260} ${X + C + 60} ${Y - 30}`} color={PINK} progress={draw} w={10} />
        <Arrow d={`M ${X - 80} ${Y + 70} L ${X + C + 60} ${Y + 70}`} color={TEAL} progress={draw} w={10} />
        <Airfoil x={X} y={Y} c={C} />
        <circle cx={X + t * C} cy={topY(t)} r={26} fill={PINK} stroke={INK} strokeWidth={6} />
        <circle cx={X + t * C} cy={botY()} r={26} fill={TEAL} stroke={INK} strokeWidth={6} />
        {f > 200 && <g transform={`translate(${X + C + 40} ${Y - 10}) scale(${spring({frame: f - 200, fps: FPS, config: {damping: 9}})})`}><text textAnchor="middle" fontFamily="B8" fontSize={70} fill={YEL} stroke={INK} strokeWidth={10} paintOrder="stroke">meet!</text></g>}
      </svg>
      <Pill text="farther ↑" x={330} y={560} at={40} bg={PINK} size={44} />
      <Pill text="shorter ↓" x={720} y={1010} at={48} bg={TEAL} color={INK} size={44} />
      <Huh mood="thinking" x={160} y={1110} h={230} at={70} />
    </AbsoluteFill>
  );
};

const Wrong: React.FC = () => {
  const f = useCurrentFrame();
  const stamp = spring({frame: f - 40, fps: FPS, config: {damping: 8, stiffness: 200}});
  const X = 160, Y = 1000, C = 760;
  const tt = interpolate(f, [110, 190], [0, 1], clamp); // top particle (fast)
  const tb = interpolate(f, [110, 250], [0, 1], clamp); // bottom particle (slower)
  const topY = (u: number) => Y - Math.sin(Math.PI * Math.min(1, u * 1.1)) * 112 - 20;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 70, top: 180, width: 940, boxSizing: 'border-box', padding: '30px 20px', borderRadius: 34, background: '#ffffff22', color: '#ffffffdd', fontFamily: 'B8', fontSize: 52, textAlign: 'center', lineHeight: 1.08, whiteSpace: 'nowrap',
        transform: `scale(${spring({frame: f, fps: FPS, config: {damping: 12}})})`}}>"air must meet up at the back"</div>
      <div style={{position: 'absolute', left: 290, top: 300, width: 500, textAlign: 'center', border: `12px solid ${RED}`, borderRadius: 20, color: RED, fontFamily: 'B8', fontSize: 92, background: '#14142Bcc',
        transform: `rotate(-12deg) scale(${f < 40 ? 0 : 2.4 - 1.4 * stamp})`, opacity: f < 40 ? 0 : 1}}>INCORRECT</div>
      <Pill text="🚀 NASA says so" x={540} y={560} at={70} bg={SKY} color={INK} size={50} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <line x1={X + C} y1={Y - 170} x2={X + C} y2={Y + 120} stroke="#fff" strokeWidth={6} strokeDasharray="16 14" />
        <Airfoil x={X} y={Y} c={C} />
        <circle cx={X + tt * C} cy={topY(tt)} r={26} fill={PINK} stroke={INK} strokeWidth={6} />
        <circle cx={X + tb * C} cy={Y + 52} r={26} fill={TEAL} stroke={INK} strokeWidth={6} />
      </svg>
      {f > 190 && <Pill text="top gets there FIRST 🏁" x={540} y={1300} at={190} bg={YEL} color={INK} size={52} />}
      <Huh mood="laughing" x={160} y={620} h={190} at={150} />
    </AbsoluteFill>
  );
};

const Tilt: React.FC = () => {
  const f = useCurrentFrame();
  const aoa = interpolate(f, [30, 80], [0, 9], {...clamp, easing: ease});
  const bend = interpolate(f, [70, 140], [0, 1], {...clamp, easing: ease});
  const X = 190, Y = 780, C = 700;
  const lines = [-330, -230, -140, 150, 250, 350];
  return (
    <AbsoluteFill>
      <Slam words={['THE', 'REAL', 'TRICK']} at={2} y={150} size={120} gap={6} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {lines.map((k, i) => (
          <Stream key={i} y={Y + k} x0={X} x1={X + C} down={bend * (k < 0 ? 210 : 170) * (1 - Math.abs(k) / 700)} lift={bend * (k < 0 ? 40 : 0)} color={i % 2 ? AIR : '#fff'} op={0.85} />
        ))}
        <Airfoil x={X} y={Y} c={C} aoa={aoa} />
        {bend > 0.5 && <g opacity={interpolate(bend, [0.5, 1], [0, 1], clamp)}>
          <DownArrow x={920} y={1000} len={140} color={YEL} w={18} />
          <text x={760} y={1240} textAnchor="middle" fontFamily="B8" fontSize={56} fill={YEL} stroke={INK} strokeWidth={10} paintOrder="stroke">air bent down</text>
        </g>}
      </svg>
      <Pill text="curved" x={300} y={470} at={20} bg={PINK} size={48} />
      <Pill text="tilted up ↗" x={720} y={470} at={36} bg={TEAL} color={INK} size={48} />
      <Huh mood="explaining" x={150} y={1150} h={220} at={100} />
    </AbsoluteFill>
  );
};

const Newton: React.FC = () => {
  const f = useCurrentFrame();
  const phase2 = f >= 135;
  const up = spring({frame: f - 40, fps: FPS, config: {damping: 9}});
  const X = 200, Y = 640, C = 680;
  if (!phase2) {
    return (
      <AbsoluteFill>
        <Big y={150} size={92} color="#fff">push air <span style={{color: AIR}}>DOWN</span> ⬇</Big>
        <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const a = spring({frame: f - 8 - i * 4, fps: FPS, config: {damping: 12}});
            const drift = ((f * 7 + i * 40) % 120);
            return <g key={i} opacity={a}><DownArrow x={260 + i * 110} y={760 + drift * 0.5} len={150 * a} color={AIR} w={16} /></g>;
          })}
          <Airfoil x={X} y={Y} c={C} aoa={8} />
          <g transform={`translate(0 ${-30 * up})`} opacity={up}>
            <UpArrow x={540} y={560} len={210 * up} />
          </g>
        </svg>
        {f > 60 && <Big y={1130} size={92} at={60}>air pushes <span style={{color: '#fff'}}>UP</span> ⬆</Big>}
        <Pill text="Newton's 3rd law" x={540} y={1340} at={20} bg={PURPLE} size={48} />
      </AbsoluteFill>
    );
  }
  const g = f - 135;
  const handY = -Math.min(60, g * 1.2) + Math.sin(g / 5) * 6;
  const wheel = g * 14;
  return (
    <AbsoluteFill>
      <Big y={150} size={86} color="#fff" at={135}>like your <span style={{color: YEL}}>hand</span> 🚗💨</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={1080 - ((g * 22 + i * 270) % 1180)} y1={560 + i * 46} x2={1080 - ((g * 22 + i * 270) % 1180) + 160} y2={560 + i * 46} stroke={AIR} strokeWidth={8} strokeLinecap="round" />
        ))}
        {/* car */}
        <path d="M 120 980 L 200 820 Q 220 790 260 790 L 560 790 Q 600 790 630 830 L 720 900 L 880 920 Q 940 930 940 980 L 940 1040 L 120 1040 Z" fill={ORG} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <path d="M 230 900 L 270 820 L 420 820 L 420 900 Z" fill={SKY} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M 450 900 L 450 820 L 560 820 Q 585 822 600 850 L 640 900 Z" fill={SKY} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        {[300, 780].map((cx, i) => (
          <g key={i} transform={`translate(${cx} 1040) rotate(${wheel})`}>
            <circle r={70} fill={INK} /><circle r={32} fill="#ccc" stroke={INK} strokeWidth={6} />
            <line x1={-30} y1={0} x2={30} y2={0} stroke={INK} strokeWidth={6} /><line x1={0} y1={-30} x2={0} y2={30} stroke={INK} strokeWidth={6} />
          </g>
        ))}
        {/* arm + flat hand out of the window, tilted nose-up */}
        <g transform={`translate(0 ${handY})`}>
          <path d="M 520 870 Q 560 760 640 700" fill="none" stroke="#F2C29B" strokeWidth={46} strokeLinecap="round" />
          <path d="M 520 870 Q 560 760 640 700" fill="none" stroke={INK} strokeWidth={56} strokeLinecap="round" opacity={0} />
          <g transform="translate(700 690) rotate(-14)">
            <ellipse cx={0} cy={0} rx={95} ry={26} fill="#F2C29B" stroke={INK} strokeWidth={7} />
            <ellipse cx={-20} cy={-28} rx={34} ry={13} transform="rotate(-30 -20 -28)" fill="#F2C29B" stroke={INK} strokeWidth={6} />
            {[-10, 20, 50].map((x, i) => <line key={i} x1={x} y1={-6} x2={x + 40} y2={-6} stroke={INK} strokeWidth={4} strokeLinecap="round" opacity={0.6} />)}
          </g>
          <UpArrow x={700} y={640} len={90 + Math.sin(g / 4) * 10} w={18} />
        </g>
      </svg>
      <Pill text="it lifts! ✋" x={740} y={1220} at={160} bg={YEL} color={INK} size={52} />
      <Huh mood="laughing" x={180} y={1130} h={220} at={150} />
    </AbsoluteFill>
  );
};

const Pressure: React.FC = () => {
  const f = useCurrentFrame();
  const X = 180, Y = 840, C = 720;
  const lo = spring({frame: f - 10, fps: FPS, config: {damping: 12}});
  const hi = spring({frame: f - 60, fps: FPS, config: {damping: 12}});
  const squeeze = interpolate(f, [120, 170], [0, 1], {...clamp, easing: ease});
  const lift = -squeeze * 70 + Math.sin(f / 6) * 4 * squeeze;
  const pulse = 1 + Math.sin(f / 5) * 0.05;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 470) scale(${lo * pulse})`}>
          <ellipse rx={420} ry={170} fill={SKY} opacity={0.35} />
          <ellipse rx={300} ry={110} fill={SKY} opacity={0.45} />
          <text y={30} textAnchor="middle" fontFamily="B8" fontSize={96} fill="#fff" stroke={INK} strokeWidth={12} paintOrder="stroke">LOW −</text>
        </g>
        <g transform={`translate(540 1130) scale(${hi * (2 - pulse)})`}>
          <ellipse rx={420} ry={150} fill={ORG} opacity={0.4} />
          <ellipse rx={300} ry={100} fill={ORG} opacity={0.5} />
          <text y={30} textAnchor="middle" fontFamily="B8" fontSize={96} fill="#fff" stroke={INK} strokeWidth={12} paintOrder="stroke">HIGH +</text>
        </g>
        <g transform={`translate(0 ${lift})`}>
          <Airfoil x={X} y={Y} c={C} aoa={7} />
        </g>
        {squeeze > 0 && [300, 540, 780].map((x, i) => (
          <g key={i} opacity={squeeze}><UpArrow x={x} y={1060 - squeeze * 40} len={110} w={20} color={YEL} /></g>
        ))}
      </svg>
      <Big y={150} size={92} color="#fff" at={110}>wing gets <span style={{color: YEL}}>squeezed up</span></Big>
      <Huh mood="curious" x={930} y={1180} h={200} at={40} />
    </AbsoluteFill>
  );
};

const Speed: React.FC = () => {
  const f = useCurrentFrame();
  const b1 = interpolate(f, [20, 50], [0, 1], {...clamp, easing: ease});
  const b2 = interpolate(f, [90, 150], [0, 1], {...clamp, easing: ease});
  const base = 120, top = 1180;
  const Bar = ({x, h, color, label, val}: {x: number; h: number; color: string; label: string; val: string}) => (
    <g>
      <rect x={x} y={top - h} width={170} height={h} rx={18} fill={color} stroke={INK} strokeWidth={8} />
      <text x={x + 85} y={top + 70} textAnchor="middle" fontFamily="B8" fontSize={46} fill="#fff">{label}</text>
      {h > 30 && <text x={x + 85} y={top - h - 24} textAnchor="middle" fontFamily="B8" fontSize={64} fill={YEL} stroke={INK} strokeWidth={10} paintOrder="stroke">{val}</text>}
    </g>
  );
  return (
    <AbsoluteFill>
      <Pill text="lift ∝ speed²" x={540} y={200} at={4} bg={PURPLE} size={64} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <line x1={80} y1={top} x2={1000} y2={top} stroke="#fff" strokeWidth={6} />
        <Bar x={110} h={base * b1} color={SKY} label="speed" val="1×" />
        <Bar x={300} h={base * b1} color={YEL} label="lift" val="1×" />
        <Bar x={580} h={base * 2 * b2} color={SKY} label="speed" val="2×" />
        <Bar x={770} h={base * 4 * b2} color={YEL} label="lift" val={`${Math.max(1, Math.round(1 + 3 * b2))}×`} />
        <line x1={520} y1={560} x2={520} y2={top} stroke="#ffffff55" strokeWidth={5} strokeDasharray="14 12" />
        {/* tiny jet zooming over the chart */}
        <g transform={`translate(${interpolate(f, [80, 200], [-200, 1300], clamp)} 420) scale(0.28)`}><Jet x={0} y={0} /></g>
      </svg>
      {f > 160 && <Pill text="2× fast = 4× lift 🤯" x={540} y={1350} at={160} bg={YEL} color={INK} size={52} />}
      <Huh mood="explaining" x={150} y={420} h={190} at={30} />
    </AbsoluteFill>
  );
};

const Upside: React.FC = () => {
  const f = useCurrentFrame();
  const roll = interpolate(f, [20, 70], [0, 180], {...clamp, easing: ease});
  const phase2 = f > 130;
  const jx = 540 + Math.sin(f / 12) * 20;
  return (
    <AbsoluteFill>
      {f < 120 ? <Slam words={['UPSIDE', 'DOWN?!']} at={4} y={150} size={124} gap={8} /> : <Big y={150} size={88} color="#fff" at={120}>the <span style={{color: YEL}}>tilt</span> wins</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!phase2 && <>
          <Cloud x={900 - f * 2} y={480} s={0.8} />
          <Cloud x={300 - f * 1.2} y={1150} s={1} op={0.7} />
          <Jet x={jx} y={780} s={0.95} sy={Math.cos((roll * Math.PI) / 180)} />
          {f > 70 && <text x={540} y={1060} textAnchor="middle" fontFamily="B8" fontSize={64} fill={PINK} stroke={INK} strokeWidth={10} paintOrder="stroke">still flying!</text>}
        </>}
        {phase2 && <>
          {[-240, -140, 150, 250].map((k, i) => (
            <Stream key={i} y={760 + k} x0={190} x1={890} down={(k < 0 ? 190 : 150) * (1 - Math.abs(k) / 700)} color={i % 2 ? AIR : '#fff'} />
          ))}
          {/* upside-down wing: flipped vertically, nose tilted up */}
          <g transform="translate(190 740) rotate(9) scale(1 -1)">
            <path d={airD(700)} fill={CREAM} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          </g>
          <UpArrow x={540} y={640} len={150 * spring({frame: f - 150, fps: FPS, config: {damping: 10}})} w={22} />
          <text x={540} y={1200} textAnchor="middle" fontFamily="B8" fontSize={50} fill={AIR} stroke={INK} strokeWidth={10} paintOrder="stroke">curve on bottom, air still goes down</text>
        </>}
      </svg>
      <Huh mood="laughing" x={940} y={380} h={190} at={40} />
    </AbsoluteFill>
  );
};

const Expert: React.FC<{x: number; y: number; at: number; hair: string}> = ({x, y, at, hair}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 11}});
  const nod = Math.sin((f + at) / 5) * 4;
  return (
    <g transform={`translate(${x} ${y + (1 - s) * 400}) rotate(${nod})`}>
      <path d="M -110 230 Q -110 110 0 110 Q 110 110 110 230 Z" fill="#fff" stroke={INK} strokeWidth={8} />
      <line x1={0} y1={120} x2={0} y2={230} stroke={INK} strokeWidth={5} />
      <circle r={90} fill="#F2C29B" stroke={INK} strokeWidth={8} />
      <path d="M -88 -20 Q -70 -110 0 -96 Q 80 -110 90 -20 Q 60 -60 0 -60 Q -60 -60 -88 -20 Z" fill={hair} stroke={INK} strokeWidth={6} />
      <circle cx={-34} cy={4} r={24} fill="#fff" stroke={INK} strokeWidth={6} /><circle cx={34} cy={4} r={24} fill="#fff" stroke={INK} strokeWidth={6} />
      <line x1={-10} y1={4} x2={10} y2={4} stroke={INK} strokeWidth={6} />
      <circle cx={-34} cy={6} r={7} fill={INK} /><circle cx={34} cy={6} r={7} fill={INK} />
      <path d="M -26 52 Q 0 40 26 52" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

const Bubble: React.FC<{x: number; y: number; text: string; at: number; bg: string}> = ({x, y, text, at, bg}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 9}});
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`, background: bg, color: INK, fontFamily: 'B8', fontSize: 50, padding: '14px 30px', borderRadius: 30, boxShadow: OUT, whiteSpace: 'nowrap'}}>{text}</div>
  );
};

const Argue: React.FC = () => {
  const f = useCurrentFrame();
  const q = spring({frame: f - 90, fps: FPS, config: {damping: 8}});
  return (
    <AbsoluteFill>
      <Big y={140} size={92} color="#fff">experts <span style={{color: YEL}}>still argue</span></Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Expert x={210} y={980} at={6} hair="#7a5230" />
        <Expert x={540} y={1010} at={14} hair="#d9d9d9" />
        <Expert x={870} y={980} at={22} hair={INK} />
        <g transform={`translate(540 700) scale(${q}) rotate(${Math.sin(f / 4) * 8})`}>
          <text textAnchor="middle" y={60} fontFamily="B8" fontSize={220} fill={PINK} stroke={INK} strokeWidth={14} paintOrder="stroke">?</text>
        </g>
      </svg>
      <Bubble x={230} y={560} text="Newton!" at={30} bg={SKY} />
      <Bubble x={850} y={560} text="pressure!" at={50} bg={ORG} />
      <Bubble x={540} y={430} text="it's both!!" at={70} bg={GREEN} />
      {f > 130 && <Pill text="no easy one-liner 🤷" x={540} y={1330} at={130} bg={YEL} color={INK} size={54} />}
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: SKY}, myth: {C: Myth, hue: PURPLE}, wrong: {C: Wrong, hue: RED}, tilt: {C: Tilt, hue: TEAL},
  newton: {C: Newton, hue: ORG}, pressure: {C: Pressure, hue: SKY}, speed: {C: Speed, hue: YEL}, upside: {C: Upside, hue: PINK},
  argue: {C: Argue, hue: GREEN}, cta: {C: CTA, hue: PINK},
};
