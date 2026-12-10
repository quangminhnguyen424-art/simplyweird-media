import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, Counter, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = '5 everyday things with a secret feature';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const DENIM = '#3D6FB6', DENIM2 = '#2D558F', STITCH = '#F0A93B', SKIN = '#E7A97C', SKIN2 = '#C98B5E', GREY = '#C9D3DE', GREY2 = '#8597AB',
  CAR = '#FF6B6B', CAR2 = '#D94A4A', BLUEPEN = '#2E6FE0', BLUEPEN2 = '#1F4FA8', WALL = '#ECE6D8', WALL2 = '#CFC6B2', LIME = '#B6F23A', PURPLE = '#9b5cff';

const N5 = 5;
const svg = (children: React.ReactNode, h = 1420) => <svg width={1080} height={h} style={{position: 'absolute', top: 0}}>{children}</svg>;
const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const lerp = (f: number, a: number, b: number, from = 0, to = 1) => interpolate(f, [a, b], [from, to], {...clamp, easing: ease});
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const Tag: React.FC<{t: string; x: number; y: number; at: number; bg?: string; color?: string; size?: number}> = ({t, x, y, at, bg = '#fff', color = INK, size = 44}) => (
  <Pill text={t} x={x} y={y} at={at} bg={bg} color={color} size={size} />
);

const Stamp: React.FC<{t: string; at: number; y: number; color?: string; size?: number; rot?: number}> = ({t, at, y, color = YEL, size = 88, rot = -6}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = sp(f, at, 8);
  return (
    <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', transform: `scale(${2 - s}) rotate(${rot}deg)`, opacity: Math.min(1, s * 2)}}>
      <span style={{display: 'inline-block', fontFamily: 'B8', fontSize: size, color, border: `10px solid ${color}`, borderRadius: 26, padding: '0 34px', background: '#14142Bdd', whiteSpace: 'nowrap'}}>{t}</span>
    </div>
  );
};

const Card: React.FC<{at: number; x: number; y: number; children: React.ReactNode; size?: number; bg?: string; color?: string; rot?: number}> = ({at, x, y, children, size = 56, bg = CREAM, color = INK, rot = 0}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${sp(f, at, 10)}) rotate(${rot}deg)`, background: bg, borderRadius: 26, padding: '8px 30px', boxShadow: OUT,
      fontFamily: 'B8', fontSize: size, color, whiteSpace: 'nowrap', textAlign: 'center', lineHeight: 1.05}}>{children}</div>
  );
};

/** Pulsing highlight ring. */
const Ring: React.FC<{x: number; y: number; r: number; f: number; at: number; color?: string}> = ({x, y, r, f, at, color = YEL}) => {
  if (f < at) return null;
  const k = ((f - at) % 30) / 30;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={color} strokeWidth={8} opacity={0.9} />
      <circle cx={x} cy={y} r={r + k * 50} fill="none" stroke={color} strokeWidth={6} opacity={1 - k} />
    </g>
  );
};

/* ---------- drawings (flat vector, thick ink outline) ---------- */

/** Fuel pump icon. Origin = centre, ~100 tall. */
const PumpIcon: React.FC<{color?: string}> = ({color = '#fff'}) => (
  <g>
    <rect x={-34} y={-50} width={56} height={100} rx={8} fill={color} stroke={INK} strokeWidth={6} />
    <rect x={-24} y={-38} width={36} height={26} rx={4} fill={INK} />
    <path d="M 22 -30 L 40 -30 L 46 -18 L 46 30 Q 46 44 36 40 L 30 34" fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/** The small triangle next to the pump: points left. Origin = centre. */
const SideArrow: React.FC<{color?: string; s?: number}> = ({color = '#fff', s = 1}) => (
  <path d={`M ${-22 * s} 0 L ${16 * s} ${-20 * s} L ${16 * s} ${20 * s} Z`} fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
);

/** Car seen from above, nose up. Origin = centre, 170 x 300. side = which side the fuel cap is on. */
const CarTop: React.FC<{side?: 'L' | 'R'; glow?: number}> = ({side = 'L', glow = 0}) => {
  const cx = side === 'L' ? -86 : 86;
  return (
    <g>
      {[[-90, -95], [90, -95], [-90, 95], [90, 95]].map(([x, y], i) => <rect key={i} x={x - 16} y={y - 34} width={32} height={68} rx={10} fill={INK} />)}
      <rect x={-85} y={-150} width={170} height={300} rx={60} fill={CAR} stroke={INK} strokeWidth={9} />
      <path d="M -62 -70 Q 0 -100 62 -70 L 54 -20 Q 0 -34 -54 -20 Z" fill="#9FD3FF" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -56 70 Q 0 58 56 70 L 60 105 Q 0 120 -60 105 Z" fill="#9FD3FF" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-50} y={-10} width={100} height={70} rx={14} fill={CAR2} />
      <rect x={cx - 12} y={44} width={24} height={40} rx={8} fill={glow > 0 ? YEL : CAR2} stroke={INK} strokeWidth={5} opacity={glow > 0 ? 0.6 + 0.4 * glow : 1} />
    </g>
  );
};

/** Petrol pump, side view. Origin = base centre, ~260 tall. */
const Pump: React.FC<{}> = () => (
  <g>
    <rect x={-70} y={-260} width={140} height={260} rx={16} fill={ORG} stroke={INK} strokeWidth={9} />
    <rect x={-48} y={-232} width={96} height={64} rx={8} fill={INK} />
    <rect x={-40} y={-224} width={80} height={48} rx={6} fill={LIME} opacity={0.7} />
    <rect x={-90} y={-14} width={180} height={20} rx={8} fill={GREY2} stroke={INK} strokeWidth={6} />
    <rect x={66} y={-180} width={30} height={60} rx={8} fill={GREY} stroke={INK} strokeWidth={6} />
  </g>
);

/** Plain key cap. Origin = centre. */
const Key: React.FC<{l: string; s?: number; hot?: boolean; bump?: boolean}> = ({l, s = 88, hot, bump}) => (
  <g>
    <rect x={-s / 2} y={-s / 2} width={s} height={s} rx={s * 0.16} fill={hot ? YEL : '#F4F6F8'} stroke={INK} strokeWidth={Math.max(4, s * 0.06)} />
    <rect x={-s / 2 + s * 0.1} y={-s / 2 + s * 0.06} width={s * 0.8} height={s * 0.72} rx={s * 0.12} fill={hot ? '#FFE27A' : '#fff'} />
    <text x={0} y={s * 0.06} textAnchor="middle" fontFamily="B8" fontSize={s * 0.42} fill={INK}>{l}</text>
    {bump && <rect x={-s * 0.18} y={s * 0.27} width={s * 0.36} height={Math.max(5, s * 0.07)} rx={4} fill={INK} />}
  </g>
);

/** Pen cap, upright. Origin = centre, ~150 x 420. */
const PenCap: React.FC<{}> = () => (
  <g>
    <path d="M -75 210 L -75 -150 Q -75 -210 0 -210 Q 75 -210 75 -150 L 75 210 Z" fill={BLUEPEN} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <rect x={-48} y={-170} width={20} height={360} rx={10} fill="#5B8FF0" opacity={0.7} />
    <path d="M 75 -140 L 112 -140 Q 124 -140 124 -126 L 124 130 Q 124 150 104 150 L 96 150 L 96 -100 L 75 -100" fill={BLUEPEN2} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <circle cx={0} cy={-158} r={22} fill={INK} />
  </g>
);

/** Small person icon (soft). Origin = feet. */
const Kid: React.FC<{c?: string}> = ({c = GREY}) => (
  <g>
    <path d="M -24 0 L -24 -44 Q -24 -62 0 -62 Q 24 -62 24 -44 L 24 0 Z" fill={c} stroke={INK} strokeWidth={5} />
    <circle cy={-82} r={20} fill={c} stroke={INK} strokeWidth={5} />
  </g>
);

/** Mini jeans patch with the watch pocket. Origin = centre, ~200 wide. */
const MiniJeans: React.FC<{}> = () => (
  <g>
    <rect x={-100} y={-90} width={200} height={180} rx={18} fill={DENIM} stroke={INK} strokeWidth={6} />
    <rect x={-100} y={-90} width={200} height={34} rx={10} fill={DENIM2} stroke={INK} strokeWidth={5} />
    <path d="M -100 -56 Q -60 60 60 -56" fill="none" stroke={STITCH} strokeWidth={5} strokeDasharray="10 7" />
    <rect x={-70} y={-48} width={56} height={58} rx={6} fill={DENIM2} stroke={INK} strokeWidth={5} />
    <rect x={-64} y={-42} width={44} height={46} rx={4} fill="none" stroke={STITCH} strokeWidth={4} strokeDasharray="7 5" />
  </g>
);

/** Mini plane window. Origin = centre. */
const MiniWindow: React.FC<{}> = () => (
  <g>
    <rect x={-95} y={-110} width={190} height={220} rx={40} fill={WALL} stroke={INK} strokeWidth={6} />
    <rect x={-60} y={-80} width={120} height={160} rx={55} fill="#7FC4FF" stroke={INK} strokeWidth={6} />
    <ellipse cx={-10} cy={-20} rx={34} ry={14} fill="#fff" />
    <circle cx={0} cy={56} r={7} fill={INK} />
  </g>
);

/* ---------- scenes ---------- */

const HookScene: React.FC = () => {
  const f = useCurrentFrame();
  const icons = [
    {x: 240, y: 610, el: <g><g transform="translate(20 0)"><PumpIcon /></g><g transform="translate(-60 0)"><SideArrow color={YEL} /></g></g>},
    {x: 540, y: 610, el: <MiniJeans />},
    {x: 840, y: 610, el: <g><g transform="translate(-55 0)"><Key l="F" s={100} bump /></g><g transform="translate(55 0)"><Key l="J" s={100} bump /></g></g>},
    {x: 390, y: 900, el: <MiniWindow />},
    {x: 690, y: 900, el: <g transform="scale(0.42)"><PenCap /></g>},
  ];
  return (
    <AbsoluteFill>
      <Slam words={['SECRET', 'FEATURES']} at={0} y={210} size={130} />
      {svg(<>
        {icons.map((it, i) => {
          const at = 22 + i * 10;
          if (f < at) return null;
          const s = sp(f, at, 9);
          const wob = Math.sin((f + i * 17) / 10) * 5;
          return (
            <g key={i} transform={`translate(${it.x} ${it.y + wob}) scale(${s})`}>
              <circle r={135} fill="#ffffff10" stroke={i === 4 ? PINK : YEL} strokeWidth={6} strokeDasharray="18 14" transform={`rotate(${f * 1.4 * (i % 2 ? -1 : 1)})`} />
              {it.el}
              <text x={100} y={-90} fontFamily="B8" fontSize={70} fill={YEL} stroke={INK} strokeWidth={4} paintOrder="stroke">?</text>
            </g>
          );
        })}
      </>)}
      {f > 100 && (
        <div style={{position: 'absolute', top: 1110, width: '100%', textAlign: 'center', transform: `scale(${sp(f, 100, 9)})`}}>
          {[1, 2, 3, 4, 5].map((n, i) => {
            const on = f > 108 + i * 7;
            return (
              <span key={n} style={{display: 'inline-block', margin: '0 10px', width: 110, height: 110, lineHeight: '110px', borderRadius: 24, fontFamily: 'B8', fontSize: 70,
                background: on ? (n === 5 ? PINK : YEL) : '#ffffff22', color: n === 5 && on ? '#fff' : INK, boxShadow: OUT,
                transform: `translateY(${on ? -12 * Math.max(0, 1 - (f - 108 - i * 7) / 10) : 0}px) scale(${n === 5 && f > 150 ? 1 + 0.08 * Math.sin(f / 4) : 1})`}}>{n}</span>
            );
          })}
        </div>
      )}
      <Tag t="#5 saved lives ♥" x={600} y={1300} at={140} bg={PINK} color="#fff" size={48} />
      <Huh mood="shocked" x={110} y={1250} h={150} at={60} />
    </AbsoluteFill>
  );
};

const FuelScene: React.FC = () => {
  const f = useCurrentFrame();
  const a = (lerp(f, 15, 70, -22, -150) * Math.PI) / 180;
  const capGlow = f > 165 ? 0.5 + 0.5 * Math.sin(f / 3) : 0;
  return (
    <AbsoluteFill>
      <Counter n={1} of={N5} color={ORG} />
      <Tag t="fuel gauge" x={540} y={260} at={4} bg={ORG} color={INK} size={60} />
      {svg(<>
        <g transform={`translate(540 640) scale(${sp(f, 8, 10)})`}>
          <rect x={-330} y={-290} width={660} height={430} rx={50} fill="#1E2240" stroke="#fff" strokeWidth={8} />
          <path d="M -230 0 A 230 230 0 0 1 230 0" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" />
          {[180, 225, 270, 315, 360].map((d) => { const r = (d * Math.PI) / 180; return <line key={d} x1={Math.cos(r) * 190} y1={Math.sin(r) * 190} x2={Math.cos(r) * 230} y2={Math.sin(r) * 230} stroke="#fff" strokeWidth={10} strokeLinecap="round" />; })}
          <text x={-232} y={62} textAnchor="middle" fontFamily="B8" fontSize={64} fill={RED}>E</text>
          <text x={232} y={62} textAnchor="middle" fontFamily="B8" fontSize={64} fill="#fff">F</text>
          <line x1={0} y1={0} x2={Math.cos(a) * 200} y2={Math.sin(a) * 200} stroke={RED} strokeWidth={12} strokeLinecap="round" />
          <circle r={22} fill="#fff" stroke={INK} strokeWidth={6} />
          <g transform="translate(20 88) scale(0.62)"><PumpIcon /></g>
          <g transform={`translate(-42 88) scale(${f > 95 ? 1 + 0.18 * Math.abs(Math.sin((f - 95) / 6)) : 1})`}><SideArrow color={f > 95 ? YEL : '#fff'} s={0.8} /></g>
          <Ring x={-42} y={88} r={40} f={f} at={98} />
        </g>
        {f > 150 && (
          <g transform={`translate(560 ${1190 + (1 - sp(f, 150, 12)) * 300})`}>
            <CarTop side="L" glow={capGlow} />
          </g>
        )}
        {f > 175 && <Arrow d="M 330 1230 L 445 1230" progress={lerp(f, 175, 190)} color={YEL} w={14} />}
        {f > 175 && <path d="M 312 1230 L 344 1212 L 344 1248 Z" fill={YEL} opacity={lerp(f, 185, 190)} />}
      </>)}
      <Tag t="◀ = gas cap side" x={540} y={910} at={125} bg={YEL} color={INK} size={50} />
      <Tag t="this side!" x={230} y={1300} at={185} bg={CREAM} color={INK} size={42} />
    </AbsoluteFill>
  );
};

const FordScene: React.FC = () => {
  const f = useCurrentFrame();
  const carY = lerp(f, 25, 80, 1500, 900);
  const hose = lerp(f, 95, 135);
  const timeline = lerp(f, 205, 240);
  return (
    <AbsoluteFill>
      <Card at={6} x={540} y={300} size={90} bg={CREAM}>1986</Card>
      <Tag t="a Ford engineer" x={540} y={410} at={20} bg={SKY} color={INK} size={44} />
      {svg(<>
        {/* rain */}
        {Array.from({length: 34}).map((_, i) => {
          const x = rnd(i) * 1080, y = ((rnd(i + 9) * 1200 + f * (18 + rnd(i + 3) * 8)) % 1000) + 460;
          return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 36} stroke="#9FD3FF" strokeWidth={5} strokeLinecap="round" opacity={0.55} />;
        })}
        <rect x={0} y={1120} width={1080} height={20} fill="#ffffff22" />
        <g transform={`translate(230 1120) scale(${sp(f, 10, 11)})`}><Pump /></g>
        {/* car arrives with its cap on the far side */}
        <g transform={`translate(560 ${carY})`}><CarTop side="R" glow={f > 140 ? 0.5 + 0.5 * Math.sin(f / 3) : 0} /></g>
        {/* hose stretches but can't reach */}
        {f > 95 && <Arrow d="M 326 960 Q 420 1010 470 960" progress={hose} color={INK} w={16} />}
        {f > 95 && <Arrow d="M 326 960 Q 420 1010 470 960" progress={hose} color={GREY2} w={9} />}
        {/* memo card handled below; timeline */}
        <g opacity={timeline}>
          <line x1={250} y1={1260} x2={830} y2={1260} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
          <circle cx={250} cy={1260} r={18} fill={CREAM} stroke={INK} strokeWidth={5} />
          <circle cx={830} cy={1260} r={18} fill={YEL} stroke={INK} strokeWidth={5} />
        </g>
        {f > 210 && <Arrow d="M 270 1220 Q 540 1150 810 1220" progress={lerp(f, 210, 245)} color={YEL} w={10} />}
      </>)}
      {f < 168 && <Stamp t="WRONG SIDE!" at={128} y={600} size={78} color={RED} rot={-5} />}
      <Card at={170} x={720} y={640} size={52} bg={CREAM} rot={-3}>memo: add an arrow ◀</Card>
      <Tag t="1986" x={250} y={1340} at={210} bg={CREAM} color={INK} size={40} />
      <Tag t="1989: in cars!" x={800} y={1340} at={228} bg={YEL} color={INK} size={44} />
      <Tag t="+3 years" x={540} y={1160} at={238} bg={SKY} color={INK} size={36} />
    </AbsoluteFill>
  );
};

const JeansScene: React.FC = () => {
  const f = useCurrentFrame();
  const s = sp(f, 8, 11);
  const coinIn = sp(f, 88, 9);
  const cross = lerp(f, 108, 122);
  const coinOut = 1 - lerp(f, 135, 148);
  const watchDrop = lerp(f, 150, 185);
  const swing = Math.sin(f / 7) * 8 * (1 - watchDrop * 0.7);
  const P = {x: 275, y: 650}; // watch pocket centre (absolute)
  return (
    <AbsoluteFill>
      <Counter n={2} of={N5} color={TEAL} />
      <Tag t="jeans" x={540} y={260} at={4} bg={DENIM} color="#fff" size={60} />
      {svg(<>
        <g transform={`translate(540 ${820 + (1 - s) * 200}) scale(${0.9 + 0.1 * s})`} opacity={Math.min(1, s * 2)}>
          <path d="M -390 -300 L 390 -300 L 410 520 L 50 520 L 0 80 L -50 520 L -410 520 Z" fill={DENIM} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <rect x={-390} y={-300} width={780} height={64} fill={DENIM2} stroke={INK} strokeWidth={8} />
          {[-300, -90, 90, 300].map((x) => <rect key={x} x={x - 14} y={-316} width={28} height={84} rx={8} fill={DENIM} stroke={INK} strokeWidth={6} />)}
          <circle cx={0} cy={-268} r={18} fill={GREY} stroke={INK} strokeWidth={6} />
          <path d="M 0 -236 L 0 60" stroke={DENIM2} strokeWidth={8} />
          <path d="M 0 -236 Q 70 -60 0 60" fill="none" stroke={STITCH} strokeWidth={6} strokeDasharray="14 10" />
          <path d="M -390 -236 Q -330 -20 -130 -236" fill="none" stroke={INK} strokeWidth={9} />
          <path d="M 390 -236 Q 330 -20 130 -236" fill="none" stroke={INK} strokeWidth={9} />
          <path d="M -380 -222 Q -326 -40 -146 -224" fill="none" stroke={STITCH} strokeWidth={6} strokeDasharray="14 10" />
          <path d="M 380 -222 Q 326 -40 146 -224" fill="none" stroke={STITCH} strokeWidth={6} strokeDasharray="14 10" />
        </g>
        {/* the pocket watch sits behind the pocket front */}
        {f > 150 && (
          <g transform={`translate(${P.x} ${interpolate(watchDrop, [0, 1], [360, P.y - 40])}) rotate(${swing})`}>
            <circle r={62} fill={YEL} stroke={INK} strokeWidth={8} />
            <circle r={46} fill={CREAM} stroke={INK} strokeWidth={4} />
            <line x1={0} y1={0} x2={0} y2={-32} stroke={INK} strokeWidth={6} strokeLinecap="round" />
            <line x1={0} y1={0} x2={22} y2={8} stroke={INK} strokeWidth={6} strokeLinecap="round" />
            <rect x={-10} y={-80} width={20} height={20} rx={5} fill={YEL} stroke={INK} strokeWidth={5} />
          </g>
        )}
        {f > 160 && <Arrow d={`M ${P.x} ${interpolate(watchDrop, [0, 1], [280, P.y - 120])} Q ${P.x + 90} ${P.y - 230} 450 ${P.y - 250}`} progress={lerp(f, 160, 195)} color={YEL} w={7} />}
        {/* watch pocket (front) */}
        <g transform={`translate(${P.x} ${P.y})`} opacity={Math.min(1, s * 2)}>
          <rect x={-70} y={-56} width={140} height={130} rx={12} fill={DENIM2} stroke={INK} strokeWidth={8} />
          <rect x={-58} y={-44} width={116} height={106} rx={8} fill="none" stroke={STITCH} strokeWidth={5} strokeDasharray="10 7" />
          <circle cx={-62} cy={-48} r={7} fill={STITCH} stroke={INK} strokeWidth={3} />
          <circle cx={62} cy={-48} r={7} fill={STITCH} stroke={INK} strokeWidth={3} />
        </g>
        <Ring x={P.x} y={P.y + 8} r={110} f={f} at={45} />
        {/* coin, crossed out */}
        {f > 88 && coinOut > 0 && (
          <g transform={`translate(560 ${420}) scale(${coinIn * coinOut})`}>
            <circle r={70} fill="#E3B04B" stroke={INK} strokeWidth={8} />
            <circle r={52} fill="none" stroke="#B9862C" strokeWidth={6} />
            <text y={24} textAnchor="middle" fontFamily="B8" fontSize={70} fill={INK}>¢</text>
            <line x1={-90} y1={-90} x2={90} y2={90} stroke={RED} strokeWidth={16} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cross} />
            <line x1={90} y1={-90} x2={-90} y2={90} stroke={RED} strokeWidth={16} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cross} />
          </g>
        )}
      </>)}
      <Tag t="not for coins" x={790} y={430} at={112} bg={RED} color="#fff" size={44} />
      <Tag t="the watch pocket ⌚" x={600} y={1330} at={178} bg={YEL} color={INK} size={50} />
      <Huh mood="laughing" x={950} y={1080} h={160} at={185} />
    </AbsoluteFill>
  );
};

const KeysScene: React.FC = () => {
  const f = useCurrentFrame();
  const rows = ['QWERTYUIOP', 'ASDFGHJKL;', 'ZXCVBNM,./'];
  const S = 84, G = 8;
  const kx = (r: number, c: number) => 70 + r * 24 + c * (S + G) + S / 2;
  const ky = (r: number) => 650 + r * (S + G);
  const hot = f > 40;
  const idx = lerp(f, 105, 140);
  const rest = lerp(f, 180, 212);
  const finger = (x: number, y: number, k: number, w = 62) => (
    <g transform={`translate(0 ${(1 - k) * 700})`} opacity={k > 0 ? 1 : 0}>
      <rect x={x - w / 2} y={y - 22} width={w} height={520} rx={w / 2} fill={SKIN} stroke={INK} strokeWidth={7} />
      <rect x={x - w / 2 + 12} y={y - 10} width={w - 24} height={30} rx={12} fill="#F6CBAA" />
    </g>
  );
  return (
    <AbsoluteFill>
      <Counter n={3} of={N5} color={YEL} />
      <Tag t="F and J keys" x={540} y={260} at={4} bg={YEL} color={INK} size={60} />
      {svg(<>
        <rect x={30} y={585} width={1020} height={330} rx={30} fill="#2A2F55" stroke="#fff" strokeWidth={6} />
        {rows.map((row, r) => row.split('').map((l, c) => {
          const isFJ = (l === 'F' || l === 'J');
          return <g key={r + l} transform={`translate(${kx(r, c)} ${ky(r)})`}><Key l={l} s={S} hot={isFJ && hot} bump={isFJ} /></g>;
        }))}
        {/* zoom inset on the bumps */}
        {[{l: 'F', x: 400}, {l: 'J', x: 680}].map((k, i) => (
          <g key={k.l} transform={`translate(${k.x} 430) scale(${sp(f, 48 + i * 6, 9)})`}>
            <Key l={k.l} s={150} hot bump />
          </g>
        ))}
        <Ring x={400} y={476} r={26} f={f} at={70} color={PINK} />
        <Ring x={680} y={476} r={26} f={f} at={70} color={PINK} />
        {/* hands: index fingers first, then the rest */}
        {finger(kx(1, 3), ky(1), idx)}
        {finger(kx(1, 6), ky(1), idx)}
        {[0, 1, 2].map((c) => finger(kx(1, c), ky(1), rest, 58))}
        {[7, 8, 9].map((c) => finger(kx(1, c), ky(1), rest, 58))}
        <rect x={60} y={1050} width={960} height={400} fill="none" />
      </>)}
      <Tag t="no looking!" x={790} y={1040} at={130} bg={PINK} color="#fff" size={48} />
      <Tag t="home row" x={300} y={1040} at={200} bg={TEAL} color={INK} size={44} />
      <Huh mood="curious" x={540} y={1150} h={150} at={150} />
    </AbsoluteFill>
  );
};

const WindowScene: React.FC = () => {
  const f = useCurrentFrame();
  const out = lerp(f, 105, 122);
  const C = {x: 540, y: 720};
  const layers = [{n: 'outer', dx: -190, dy: -70, c: SKY}, {n: 'middle', dx: 0, dy: 0, c: YEL}, {n: 'inner', dx: 190, dy: 70, c: '#fff'}];
  return (
    <AbsoluteFill>
      <Counter n={4} of={N5} color={SKY} />
      <Tag t="plane window" x={540} y={260} at={4} bg={SKY} color={INK} size={60} />
      {svg(<>
        <defs>
          <clipPath id="winclip"><rect x={C.x - 190} y={C.y - 260} width={380} height={520} rx={160} /></clipPath>
        </defs>
        <g opacity={1 - out} transform={`translate(${C.x} ${C.y}) scale(${sp(f, 6, 11) * (1 - 0.2 * out)}) translate(${-C.x} ${-C.y})`}>
          <rect x={170} y={380} width={740} height={700} rx={70} fill={WALL} stroke={INK} strokeWidth={10} />
          <rect x={C.x - 220} y={C.y - 290} width={440} height={580} rx={185} fill={WALL2} stroke={INK} strokeWidth={8} />
          <g clipPath="url(#winclip)">
            <rect x={C.x - 190} y={C.y - 260} width={380} height={520} fill="#7FC4FF" />
            <rect x={C.x - 190} y={C.y + 120} width={380} height={140} fill="#B9E0FF" />
            {Array.from({length: 5}).map((_, i) => {
              const x = ((rnd(i) * 600 - f * (3 + i)) % 600 + 600) % 600 + C.x - 300;
              return <ellipse key={i} cx={x} cy={C.y - 180 + i * 80} rx={70 + i * 8} ry={26} fill="#fff" opacity={0.95} />;
            })}
          </g>
          <rect x={C.x - 190} y={C.y - 260} width={380} height={520} rx={160} fill="none" stroke={INK} strokeWidth={8} />
          <circle cx={C.x} cy={C.y + 200} r={10} fill={INK} />
          <Ring x={C.x} y={C.y + 200} r={30} f={f} at={42} />
        </g>
        {/* three layers, pulled apart */}
        {out > 0 && layers.map((L, i) => {
          const k = sp(f, 110 + i * 7, 11);
          const hl = i === 1 && f > 160;
          return (
            <g key={L.n} transform={`translate(${C.x + L.dx * k} ${C.y + 50 + L.dy * k})`} opacity={Math.min(1, k * 1.5)}>
              <rect x={-150} y={-230} width={300} height={460} rx={130} fill={L.c} fillOpacity={0.28} stroke={hl ? YEL : '#fff'} strokeWidth={hl ? 14 : 8} />
              {i === 1 && <circle cx={0} cy={180} r={11} fill={INK} stroke="#fff" strokeWidth={4} />}
              {i === 1 && <Ring x={0} y={180} r={30} f={f} at={165} />}
            </g>
          );
        })}
      </>)}
      {f < 106 && <Tag t="tiny hole" x={800} y={1000} at={48} bg={YEL} color={INK} size={46} />}
      {f > 108 && <>
        <Tag t="outer" x={350} y={1110} at={118} bg={SKY} color={INK} size={42} />
        <Tag t="middle" x={540} y={1170} at={125} bg={YEL} color={INK} size={42} />
        <Tag t="inner" x={730} y={1230} at={132} bg="#fff" color={INK} size={42} />
        <Card at={140} x={540} y={370} size={56} bg={CREAM}>3 layers</Card>
      </>}
      <Stamp t="HOLE = MIDDLE" at={172} y={1290} size={64} color={YEL} rot={-3} />
    </AbsoluteFill>
  );
};

const PressureScene: React.FC = () => {
  const f = useCurrentFrame();
  const X = {outer: 360, middle: 540, inner: 720};
  const top = 470, bot = 1100, holeY = 1020;
  const push = lerp(f, 60, 95);
  const fog = lerp(f, 128, 145) * (1 - lerp(f, 165, 185));
  const bulge = push * 18;
  return (
    <AbsoluteFill>
      <Tag t="outside: thin air" x={200} y={400} at={6} bg="#ffffff" color={INK} size={36} />
      <Tag t="cabin" x={890} y={400} at={10} bg={PINK} color="#fff" size={40} />
      {svg(<>
        {/* outside sparse dots */}
        {Array.from({length: 6}).map((_, i) => <circle key={'o' + i} cx={70 + rnd(i) * 200 + Math.sin(f / 12 + i) * 10} cy={top + rnd(i + 5) * (bot - top)} r={9} fill="#9FD3FF" opacity={0.7} />)}
        {/* cabin dense dots */}
        {Array.from({length: 26}).map((_, i) => <circle key={'c' + i} cx={760 + rnd(i + 30) * 280 + Math.sin(f / 8 + i) * 8} cy={top + rnd(i + 60) * (bot - top)} r={9} fill={PINK} opacity={0.85} />)}
        {Array.from({length: 7}).map((_, i) => <circle key={'g' + i} cx={575 + rnd(i + 90) * 120 + Math.sin(f / 8 + i) * 6} cy={top + 30 + rnd(i + 99) * (bot - top - 60)} r={8} fill={PINK} opacity={0.85} />)}
        {/* air flowing through the hole into the outer gap */}
        {f > 12 && Array.from({length: 8}).map((_, i) => {
          const k = ((f - 12 + i * 7) % 56) / 56;
          const x = 640 - k * 260, y = holeY - Math.max(0, k - 0.45) * 520 * (rnd(i) + 0.3);
          return <circle key={'f' + i} cx={x} cy={y} r={8} fill={PINK} opacity={f < 120 ? 0.9 : 0.9 * Math.max(0, 1 - (f - 120) / 20)} />;
        })}
        {Array.from({length: Math.round(lerp(f, 20, 100, 0, 9))}).map((_, i) => <circle key={'p' + i} cx={390 + rnd(i + 140) * 120 + Math.sin(f / 9 + i) * 6} cy={top + 30 + rnd(i + 150) * (bot - top - 60)} r={8} fill={PINK} opacity={0.85} />)}
        {/* panes (side view) */}
        <path d={`M ${X.outer} ${top} Q ${X.outer - bulge * 2} ${(top + bot) / 2} ${X.outer} ${bot}`} fill="none" stroke={f > 60 ? YEL : SKY} strokeWidth={f > 60 ? 26 : 20} strokeLinecap="round" />
        <line x1={X.middle} y1={top} x2={X.middle} y2={holeY - 22} stroke={GREY} strokeWidth={16} strokeLinecap="round" />
        <line x1={X.middle} y1={holeY + 22} x2={X.middle} y2={bot} stroke={GREY} strokeWidth={16} strokeLinecap="round" />
        <line x1={X.inner} y1={top} x2={X.inner} y2={bot} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
        <Ring x={X.middle} y={holeY} r={30} f={f} at={10} />
        {/* pressure arrows push on the outer pane */}
        {[0, 1, 2, 3].map((i) => {
          const y = top + 90 + i * 150, wob = Math.sin(f / 4 + i) * 6;
          return <g key={i} opacity={push}>
            <line x1={500 + wob} y1={y} x2={X.outer + 40 + wob} y2={y} stroke={PINK} strokeWidth={14} strokeLinecap="round" />
            <path d={`M ${X.outer + 22 + wob} ${y} L ${X.outer + 52 + wob} ${y - 20} L ${X.outer + 52 + wob} ${y + 20} Z`} fill={PINK} stroke={INK} strokeWidth={4} />
          </g>;
        })}
        {/* fog between the panes, then cleared */}
        <rect x={X.outer + 16} y={top + 20} width={X.middle - X.outer - 32} height={bot - top - 40} rx={30} fill="#E9EEF5" opacity={fog * 0.85} />
      </>)}
      <Tag t="through the hole" x={540} y={1180} at={20} bg={YEL} color={INK} size={42} />
      <Card at={80} x={360} y={1290} size={46} bg={YEL}>outer layer takes the force</Card>
      <Stamp t="NO FOG" at={168} y={640} size={84} color={TEAL} rot={-6} />
      <Huh mood="explaining" x={950} y={1170} h={160} at={40} />
    </AbsoluteFill>
  );
};

const PenScene: React.FC = () => {
  const f = useCurrentFrame();
  const s = sp(f, 8, 10);
  const cross = lerp(f, 92, 106);
  const air = f > 125;
  return (
    <AbsoluteFill>
      <Counter n={5} of={N5} color={PINK} />
      <Tag t="pen cap" x={540} y={260} at={4} bg={PINK} color="#fff" size={60} />
      {svg(<>
        <g transform={`translate(420 ${800 + (1 - s) * 400}) rotate(${-8 + Math.sin(f / 14) * 2})`}>
          <PenCap />
          <Ring x={0} y={-158} r={40} f={f} at={30} />
          {/* air flows up through the cap and out of the hole */}
          {air && Array.from({length: 7}).map((_, i) => {
            const k = ((f - 125 + i * 8) % 50) / 50;
            const y = 230 - k * 480, x = Math.sin(k * 8 + i) * (k < 0.75 ? 30 : 6);
            return <circle key={i} cx={x} cy={y} r={11} fill="#fff" stroke={INK} strokeWidth={3} opacity={y < -158 ? Math.max(0, 1 + (y + 158) / 80) : 0.9} />;
          })}
          {air && [0, 1, 2].map((i) => {
            const k = ((f - 125 + i * 12) % 36) / 36;
            return <path key={'w' + i} d={`M ${-30 + i * 30} ${-200 - k * 120} q 15 -20 0 -40`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={1 - k} />;
          })}
        </g>
        {/* ink drop: crossed out */}
        {f > 70 && (
          <g transform={`translate(800 620) scale(${sp(f, 70, 9)})`}>
            <path d="M 0 -80 Q 60 0 50 30 Q 40 80 0 80 Q -40 80 -50 30 Q -60 0 0 -80 Z" fill={BLUEPEN2} stroke={INK} strokeWidth={8} />
            <line x1={-80} y1={-80} x2={80} y2={100} stroke={RED} strokeWidth={16} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cross} />
          </g>
        )}
      </>)}
      <Tag t="not for ink" x={800} y={760} at={100} bg={RED} color="#fff" size={42} />
      <Tag t="air gets through" x={760} y={960} at={150} bg="#fff" color={INK} size={46} />
      <Card at={182} x={540} y={1300} size={48} bg={TEAL}>safety rule: ISO 11540</Card>
    </AbsoluteFill>
  );
};

const TwistScene: React.FC = () => {
  const f = useCurrentFrame();
  const slamOut = 1 - lerp(f, 46, 60);
  const shield = sp(f, 160, 9);
  return (
    <AbsoluteFill>
      <div style={{opacity: slamOut}}><Slam words={['AND', 'IT', 'WORKED']} at={0} y={300} size={120} /></div>
      {svg(<>
        <g opacity={lerp(f, 40, 55)}>
          <line x1={150} y1={700} x2={930} y2={700} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
          <circle cx={150} cy={700} r={14} fill="#fff" />
          <circle cx={930} cy={700} r={14} fill="#fff" />
        </g>
        {Array.from({length: 9}).map((_, i) => {
          const at = 55 + i * 8;
          if (f < at) return null;
          return <g key={i} transform={`translate(${210 + i * 82} 680) scale(${sp(f, at, 10)})`}><Kid c={f > 200 ? '#8A93AA' : GREY} /></g>;
        })}
        {/* safety rule shield */}
        <g transform={`translate(540 1010) scale(${shield})`}>
          <path d="M 0 -140 L 120 -95 Q 120 60 0 140 Q -120 60 -120 -95 Z" fill={TEAL} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <path d="M -50 0 L -12 40 L 60 -40" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lerp(f, 172, 190)} />
        </g>
      </>)}
      <Tag t="Britain" x={540} y={425} at={36} bg={CREAM} color={INK} size={46} />
      <Card at={70} x={540} y={515} size={56} bg="#fff"><Count to={9} at={70} len={60} /> kids</Card>
      <Tag t="1970" x={150} y={770} at={50} bg="#fff" color={INK} size={40} />
      <Tag t="1984" x={930} y={770} at={56} bg="#fff" color={INK} size={40} />
      <Tag t="14 years" x={540} y={770} at={110} bg={SKY} color={INK} size={40} />
      <Tag t="safety rule" x={790} y={950} at={168} bg={TEAL} color={INK} size={42} />
      <Card at={212} x={540} y={1250} size={58} bg={YEL}>no more deaths found</Card>
      <Tag t="(2004 report)" x={540} y={1345} at={228} bg={CREAM} color={INK} size={36} />
      <Huh mood="thinking" x={150} y={1000} h={160} at={150} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: HookScene, hue: PINK}, fuel: {C: FuelScene, hue: ORG}, ford: {C: FordScene, hue: SKY}, jeans: {C: JeansScene, hue: TEAL},
  keys: {C: KeysScene, hue: YEL}, window: {C: WindowScene, hue: SKY}, pressure: {C: PressureScene, hue: PURPLE}, pen: {C: PenScene, hue: PINK},
  twist: {C: TwistScene, hue: TEAL}, cta: {C: CTA, hue: PINK},
};
