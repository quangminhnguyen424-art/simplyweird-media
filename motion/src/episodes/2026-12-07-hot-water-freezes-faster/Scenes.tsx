import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Arrow, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'does hot water freeze faster?';
export const segs = timing;

const ICE = '#BFE8FF', ICE2 = '#E9F8FF', HOT = '#FF6A4D', COLD = '#4DA3FF', PURPLE = '#9B7BFF', GOLD = '#FFC93C', GREY = '#8A8AA3', MILK = '#FFE9C7', STONE = '#E8DCC0';

const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const bigNum = (size: number, color = YEL): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 8px 0 ${INK}`, whiteSpace: 'nowrap'});

/* ---------- props ---------- */

/** Steam wisps rising from origin. */
const Steam: React.FC<{f: number; op?: number; s?: number}> = ({f, op = 1, s = 1}) => (
  <g opacity={op} transform={`scale(${s})`}>
    {[-40, 0, 40].map((x, i) => {
      const t = ((f + i * 14) % 42) / 42;
      return <path key={i} d={`M ${x} 0 Q ${x - 18} -30 ${x} -60 Q ${x + 18} -90 ${x} -120`} fill="none" stroke="#ffffff" strokeWidth={10} strokeLinecap="round"
        opacity={(1 - t) * 0.85} transform={`translate(0 ${-t * 50})`} />;
    })}
  </g>
);

/** Glass cup, origin at bottom centre. level 0..1, frozen 0..1 turns liquid into ice. */
const Cup: React.FC<{liquid: string; frozen?: number; level?: number; wobble?: number}> = ({liquid, frozen = 0, level = 0.75, wobble = 0}) => {
  const top = -260 + (1 - level) * 230;
  const wave = (k: number) => Math.sin(wobble / 5 + k) * 10 * (1 - frozen);
  const fill = frozen > 0.5 ? ICE : liquid;
  return (
    <g>
      <path d={`M -95 -10 L -110 -260 L 110 -260 L 95 -10 Z`} fill="#ffffff22" />
      <path d={`M -95 -10 L ${-110 + (1 - level) * 13} ${top} Q -55 ${top + wave(0)} 0 ${top} Q 55 ${top + wave(2)} ${110 - (1 - level) * 13} ${top} L 95 -10 Z`} fill={fill} />
      {frozen > 0.5 && <g opacity={interpolate(frozen, [0.5, 1], [0, 1], clamp)}>
        <path d={`M -60 ${top + 40} L -20 ${top + 90} L -50 ${top + 150} M 30 ${top + 30} L 60 ${top + 100} L 20 ${top + 170}`} fill="none" stroke={ICE2} strokeWidth={8} strokeLinecap="round" />
        <rect x={-75} y={top + 10} width={30} height={14} rx={7} fill="#fff" opacity={0.8} />
      </g>}
      <path d="M -95 -10 L -110 -260 L 110 -260 L 95 -10 Z" fill="none" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d="M -92 -230 L -82 -40" stroke="#ffffff99" strokeWidth={8} strokeLinecap="round" />
    </g>
  );
};

/** Bowl, origin at rim centre. */
const Bowl: React.FC<{fill: string; frozen?: number; wobble?: number}> = ({fill, frozen = 0, wobble = 0}) => {
  const w = Math.sin(wobble / 4) * 12 * (1 - frozen);
  return (
    <g>
      <path d={`M -150 0 Q -75 ${-14 + w} 0 0 Q 75 ${14 - w} 150 0 Z`} fill={frozen > 0.5 ? ICE2 : fill} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M -160 0 Q -150 130 0 140 Q 150 130 160 0 Z" fill={CREAM} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d="M -120 40 Q -100 100 -40 115" fill="none" stroke="#ffffffaa" strokeWidth={8} strokeLinecap="round" />
      {frozen > 0.5 && [-90, -20, 60].map((x, i) => <path key={i} d={`M ${x} -6 l 10 -12 l 10 12`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={frozen} />)}
    </g>
  );
};

/** Chest-style freezer seen from the front; door 0..1 opens upward. Origin at centre. */
const Freezer: React.FC<{door: number; children?: React.ReactNode}> = ({door, children}) => (
  <g>
    <rect x={-260} y={-220} width={520} height={440} rx={30} fill={CREAM} stroke={INK} strokeWidth={12} />
    <rect x={-215} y={-175} width={430} height={350} rx={18} fill="#2B3A67" stroke={INK} strokeWidth={8} />
    {Array.from({length: 7}).map((_, i) => <path key={i} d={`M ${-190 + i * 64} -160 l 12 20 l 12 -20`} fill="none" stroke={ICE} strokeWidth={5} opacity={0.6} />)}
    {children}
    <g transform={`translate(-260 -220) scale(1 ${1 - 0.9 * door})`}>
      <rect x={0} y={0} width={520} height={440} rx={30} fill={ICE2} stroke={INK} strokeWidth={12} />
      <rect x={420} y={180} width={40} height={90} rx={14} fill={GREY} stroke={INK} strokeWidth={8} />
    </g>
  </g>
);

/** Thermometer, origin at bulb centre; t 0..1 fill. */
const Thermo: React.FC<{t: number; color?: string; h?: number}> = ({t, color = RED, h = 320}) => (
  <g>
    <rect x={-26} y={-h} width={52} height={h} rx={26} fill="#fff" stroke={INK} strokeWidth={9} />
    <rect x={-12} y={-h * t * 0.9 - 10} width={24} height={h * t * 0.9 + 10} rx={12} fill={color} />
    <circle cx={0} cy={10} r={46} fill={color} stroke={INK} strokeWidth={9} />
    {[0.2, 0.4, 0.6, 0.8].map((k) => <line key={k} x1={26} x2={52} y1={-h * k} y2={-h * k} stroke={CREAM} strokeWidth={6} strokeLinecap="round" />)}
  </g>
);

const Snowflake: React.FC<{s?: number; color?: string}> = ({s = 1, color = '#fff'}) => (
  <g transform={`scale(${s})`} stroke={color} strokeWidth={9} strokeLinecap="round">
    {[0, 60, 120].map((r) => <g key={r} transform={`rotate(${r})`}><line x1={0} y1={-50} x2={0} y2={50} /><path d="M -14 -36 L 0 -24 L 14 -36 M -14 36 L 0 24 L 14 36" fill="none" /></g>)}
  </g>
);

/** Generic friendly person (not a likeness): origin at feet centre. */
const Person: React.FC<{shirt: string; glasses?: boolean; wave?: number; skin?: string}> = ({shirt, glasses, wave = 0, skin = '#C98B5E'}) => (
  <g>
    <path d="M -80 0 L -70 -170 Q 0 -200 70 -170 L 80 0 Z" fill={shirt} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <g transform={`rotate(${-30 - wave * 40} 62 -160)`}><path d="M 62 -160 L 130 -100" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d="M 62 -160 L 130 -100" stroke={shirt} strokeWidth={16} strokeLinecap="round" /></g>
    <circle cx={0} cy={-250} r={66} fill={skin} stroke={INK} strokeWidth={9} />
    <circle cx={-22} cy={-255} r={7} fill={INK} /><circle cx={22} cy={-255} r={7} fill={INK} />
    <path d="M -20 -222 Q 0 -208 20 -222" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    {glasses && <g fill="none" stroke={INK} strokeWidth={6}><circle cx={-24} cy={-255} r={20} /><circle cx={24} cy={-255} r={20} /><line x1={-4} y1={-255} x2={4} y2={-255} /></g>}
  </g>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const freeze = interpolate(f, [60, 85], [0, 1], {...clamp, easing: ease});
  const steamOp = 1 - freeze;
  return (
    <AbsoluteFill>
      <Slam words={['hot', 'beats', 'cold?']} y={170} size={140} at={4} gap={8} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(300 800) scale(${1.25 * sp(f, 10, 10)})`}>
          <Cup liquid={HOT} frozen={freeze} wobble={f} />
          <g transform="translate(0 -290)"><Steam f={f} op={steamOp} /></g>
        </g>
        <g transform={`translate(780 800) scale(${1.25 * sp(f, 18, 10)})`}>
          <Cup liquid={COLD} wobble={f + 7} />
        </g>
        {f > 85 && <g transform={`translate(300 520) scale(${sp(f, 85, 8)}) rotate(${f})`}><Snowflake s={0.9} /></g>}
        {f > 140 && <g transform={`translate(860 1180) scale(${0.9 * sp(f, 140, 9)}) rotate(${Math.sin(f / 6) * 10})`}>
          <path d="M -60 -20 L 0 160 L 60 -20 Z" fill={GOLD} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <path d="M -40 10 L 30 60 M -20 60 L 40 20" stroke={INK} strokeWidth={5} />
          <circle cx={0} cy={-50} r={66} fill={MILK} stroke={INK} strokeWidth={9} />
          <circle cx={-34} cy={-90} r={40} fill={PINK} stroke={INK} strokeWidth={9} />
        </g>}
      </svg>
      <Pill text="HOT" x={300} y={880} at={14} bg={HOT} size={54} />
      <Pill text="COLD" x={780} y={880} at={22} bg={COLD} size={54} />
      {f > 92 && <Pill text="froze first?!" x={300} y={410} at={92} bg={YEL} color={INK} size={52} />}
      {f > 185 && <Pill text="a 60-year science fight" x={430} y={1150} at={185} bg={PINK} size={54} />}
    </AbsoluteFill>
  );
};

const IceCream: React.FC = () => {
  const f = useCurrentFrame();
  const door = interpolate(f, [195, 215], [0, 1], {...clamp, easing: ease});
  const slide = interpolate(f, [175, 215], [0, 1], {...clamp, easing: ease});
  const tick = Math.floor(f / 8) % 12;
  return (
    <AbsoluteFill>
      <Pill text="Tanzania · 1963" x={540} y={200} at={0} bg={GOLD} color={INK} size={62} />
      {f > 66 && <Pill text="Erasto Mpemba, student" x={540} y={310} at={66} bg={SKY} color={INK} size={50} />}
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(700 860) scale(${0.95 * sp(f, 20, 11)})`}>
          <Freezer door={door}>
            {slide > 0.98 && <g transform="translate(0 80) scale(0.8)"><Bowl fill={MILK} wobble={f} /></g>}
          </Freezer>
        </g>
        {slide < 0.98 && <g transform={`translate(${250 + slide * 450} ${760 + slide * 180}) scale(${0.95 * sp(f, 150, 10)})`}>
          <Bowl fill={MILK} wobble={f} />
          <g transform="translate(0 -30)"><Steam f={f} /></g>
        </g>}
        {f > 120 && <g transform={`translate(190 560) scale(${0.85 * sp(f, 120, 9)})`}>
          <circle r={90} fill={CREAM} stroke={INK} strokeWidth={10} />
          <line x1={0} y1={0} x2={Math.sin(tick / 12 * Math.PI * 2) * 60} y2={-Math.cos(tick / 12 * Math.PI * 2) * 60} stroke={RED} strokeWidth={10} strokeLinecap="round" />
          <line x1={0} y1={0} x2={0} y2={-40} stroke={INK} strokeWidth={10} strokeLinecap="round" />
          <circle r={10} fill={INK} />
        </g>}
      </svg>
      {f > 130 && <Pill text="in a hurry!" x={190} y={700} at={130} bg={ORG} size={46} />}
      {f > 245 && <Pill text="still HOT 🔥" x={700} y={1200} at={245} bg={HOT} size={56} />}
      <Huh mood="shocked" x={160} y={1050} h={180} at={240} />
    </AbsoluteFill>
  );
};

const Froze: React.FC = () => {
  const f = useCurrentFrame();
  const freeze = interpolate(f, [18, 38], [0, 1], {...clamp, easing: ease});
  const bubble = sp(f, 82, 9);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(280 520) scale(${1.15 * sp(f, 0, 10)})`}>
          <Bowl fill={MILK} frozen={freeze} />
          {freeze > 0.6 && <g transform={`translate(0 -90) rotate(${f * 2}) scale(${sp(f, 32, 8) * 0.7})`}><Snowflake color={ICE} /></g>}
        </g>
        <g transform={`translate(800 520) scale(${1.15 * sp(f, 6, 10)}) rotate(${Math.sin(f / 4) * 4})`}>
          <Bowl fill={MILK} wobble={f * 2} />
        </g>
        <g transform={`translate(560 1030) scale(${bubble})`}>
          <path d="M -300 -110 L 300 -110 Q 340 -110 340 -70 L 340 70 Q 340 110 300 110 L 120 110 L 60 180 L 60 110 L -300 110 Q -340 110 -340 70 L -340 -70 Q -340 -110 -300 -110 Z" fill={CREAM} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <text x={0} y={-5} textAnchor="middle" fontFamily="B8" fontSize={74} fill={RED}>you're confused!</text>
          <text x={0} y={70} textAnchor="middle" fontFamily="B6" fontSize={50} fill={GREY}>that can't happen</text>
        </g>
      </svg>
      <Pill text="hot mix: FROZEN" x={280} y={760} at={30} bg={COLD} size={44} />
      <Pill text="cool mix: slosh" x={800} y={760} at={36} bg={GREY} size={44} />
      <Huh mood="laughing" x={930} y={1180} h={170} at={110} />
    </AbsoluteFill>
  );
};

const YearTicker: React.FC<{from: number; to: number; at: number; len: number}> = ({from, to, at, len}) => {
  const f = useCurrentFrame();
  return <>{Math.round(interpolate(f, [at, at + len], [from, to], {...clamp, easing: ease}))}</>;
};

const Osborne: React.FC = () => {
  const f = useCurrentFrame();
  const marks = Math.floor(interpolate(f, [5, 40], [0, 8], clamp));
  const paper = sp(f, 175, 10);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(270 520) rotate(-6) scale(${sp(f, 0, 11)})`}>
          <rect x={-170} y={-200} width={340} height={400} rx={18} fill={CREAM} stroke={INK} strokeWidth={10} />
          {[-120, -60, 0, 60].map((y) => <line key={y} x1={-140} x2={140} y1={y} y2={y} stroke="#9AB" strokeWidth={4} />)}
          <text x={0} y={-140} textAnchor="middle" fontFamily="B8" fontSize={44} fill={INK}>test again</text>
          {Array.from({length: marks}).map((_, i) => <line key={i} x1={-120 + (i % 4) * 34 + (i >= 4 ? 140 : 0)} y1={-40} x2={-120 + (i % 4) * 34 + (i >= 4 ? 140 : 0)} y2={40} stroke={RED} strokeWidth={10} strokeLinecap="round" />)}
          {marks >= 8 && <text x={0} y={160} textAnchor="middle" fontFamily="B8" fontSize={60} fill={HOT}>hot wins</text>}
        </g>
        <g transform={`translate(800 860) scale(${0.95 * sp(f, 60, 10)})`}>
          <Person shirt={TEAL} glasses wave={Math.max(0, Math.sin((f - 60) / 6)) * (f > 60 && f < 120 ? 1 : 0)} skin="#F1C9A5" />
        </g>
        {f > 50 && <g transform={`translate(560 520) scale(${sp(f, 50, 10)})`}>
          <circle r={56} fill={YEL} stroke={INK} strokeWidth={8} />
          <text x={0} y={26} textAnchor="middle" fontFamily="B8" fontSize={80} fill={INK}>?</text>
        </g>}
        <g transform={`translate(320 1060) rotate(${(1 - paper) * 20}) scale(${paper})`}>
          <rect x={-230} y={-150} width={460} height={300} rx={14} fill="#fff" stroke={INK} strokeWidth={10} />
          <rect x={-190} y={-115} width={380} height={46} rx={8} fill={PURPLE} />
          <text x={0} y={-80} textAnchor="middle" fontFamily="B8" fontSize={36} fill="#fff">PHYSICS PAPER</text>
          <text x={0} y={-10} textAnchor="middle" fontFamily="B8" fontSize={42} fill={INK}>Mpemba &amp; Osborne</text>
          {[30, 70, 110].map((y) => <line key={y} x1={-180} x2={180} y1={y} y2={y} stroke="#ccc" strokeWidth={10} strokeLinecap="round" />)}
        </g>
      </svg>
      <Pill text="visiting physicist" x={800} y={1000} at={80} bg={TEAL} color={INK} size={46} />
      {f > 135 && <div style={{position: 'absolute', left: 620, top: 1080, ...bigNum(130, YEL), transform: `scale(${sp(f, 135, 9)})`}}>
        <YearTicker from={1963} to={1969} at={135} len={35} />
      </div>}
    </AbsoluteFill>
  );
};

const Aristotle: React.FC = () => {
  const f = useCurrentFrame();
  const line = interpolate(f, [55, 110], [0, 1], {...clamp, easing: ease});
  const pts = [
    {x: 900, label: '1969', sub: 'Mpemba', at: 30, c: TEAL},
    {x: 560, label: '1600s', sub: 'Bacon · Descartes', at: 175, c: SKY},
    {x: 190, label: '~350 BC', sub: 'Aristotle', at: 70, c: GOLD},
  ];
  return (
    <AbsoluteFill>
      <Slam words={['plot', 'twist!']} y={170} size={130} at={0} gap={8} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <Arrow d="M 960 760 L 120 760" progress={line} color={CREAM} w={14} />
        <path d={`M ${960 - 840 * line + 34} 728 L ${960 - 840 * line} 760 L ${960 - 840 * line + 34} 792`} fill="none" stroke={CREAM} strokeWidth={14} strokeLinecap="round" opacity={line > 0.05 ? 1 : 0} />
        {pts.map((p, i) => <circle key={i} cx={p.x} cy={760} r={26 * sp(f, p.at, 9)} fill={p.c} stroke={INK} strokeWidth={8} />)}
        {f > 70 && <g transform={`translate(190 1080) scale(${0.8 * sp(f, 70, 10)})`}>
          <rect x={-120} y={-40} width={240} height={34} rx={6} fill={STONE} stroke={INK} strokeWidth={9} />
          <rect x={-100} y={-6} width={200} height={20} fill={STONE} stroke={INK} strokeWidth={8} />
          {[-70, -23, 23, 70].map((x) => <rect key={x} x={x - 14} y={14} width={28} height={220} fill={STONE} stroke={INK} strokeWidth={8} />)}
          <rect x={-120} y={234} width={240} height={30} rx={6} fill={STONE} stroke={INK} strokeWidth={9} />
        </g>}
        {f > 130 && <g transform={`translate(560 1080) scale(${sp(f, 130, 9)})`}>
          <text x={0} y={30} textAnchor="middle" fontFamily="B8" fontSize={120} fill={YEL} stroke={INK} strokeWidth={6} paintOrder="stroke">2,300+</text>
          <text x={0} y={100} textAnchor="middle" fontFamily="B8" fontSize={50} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">years ago</text>
        </g>}
      </svg>
      {pts.map((p, i) => f > p.at && (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: p.x - 160, width: 320, top: 620, textAlign: 'center', ...bigNum(60, '#fff'), transform: `scale(${sp(f, p.at, 9)})`}}>{p.label}</div>
          <div style={{position: 'absolute', left: p.x - 180, width: 360, top: 810, textAlign: 'center', fontFamily: 'B8', fontSize: 40, color: p.c, textShadow: `0 4px 0 ${INK}`, transform: `scale(${sp(f, p.at + 6, 9)})`}}>{p.sub}</div>
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};

const Why: React.FC = () => {
  const f = useCurrentFrame();
  const row = (y: number, at: number, label: string, color: string, art: React.ReactNode) => (
    <g transform={`translate(0 ${y})`} opacity={f > at ? 1 : 0}>
      <g transform={`translate(230 0) scale(${sp(f, at, 10)})`}>{art}</g>
      <g transform={`translate(380 0) scale(${sp(f, at + 6, 11)})`}>
        <rect x={0} y={-56} width={600} height={112} rx={56} fill={color} stroke={INK} strokeWidth={8} />
        <text x={300} y={18} textAnchor="middle" fontFamily="B8" fontSize={label.length > 18 ? 50 : 58} fill={INK}>{label}</text>
      </g>
    </g>
  );
  const evap = interpolate(f, [55, 120], [0.8, 0.5], clamp);
  return (
    <AbsoluteFill>
      <Pill text="3 suspects" x={540} y={200} at={0} bg={ORG} size={62} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {row(460, 40, 'evaporation', SKY, (
          <g transform="translate(0 110) scale(0.62)">
            <Cup liquid={HOT} level={evap} wobble={f} />
            <g transform="translate(0 -250)"><Steam f={f} s={1.3} /></g>
          </g>
        ))}
        {row(760, 141, 'loses dissolved gas', GOLD, (
          <g transform="translate(0 110) scale(0.62)">
            <Cup liquid={HOT} wobble={f} />
            {[0, 1, 2, 3, 4].map((i) => {
              const t = ((f + i * 9) % 45) / 45;
              return <circle key={i} cx={-50 + i * 25} cy={-40 - t * 300} r={12 + (i % 2) * 6} fill="#fff" stroke={INK} strokeWidth={4} opacity={1 - t * 0.6} />;
            })}
          </g>
        ))}
        {row(1060, 192, 'cold gets supercooled', ICE, (
          <g transform="translate(-40 90) scale(0.62)">
            <Cup liquid={COLD} wobble={f} />
            <g transform="translate(150 -40) scale(0.85)"><Thermo t={0.12} color={COLD} /></g>
          </g>
        ))}
      </svg>
      {f > 236 && <Pill text="below 0°C, still liquid!" x={600} y={1200} at={236} bg={PINK} size={44} />}
    </AbsoluteFill>
  );
};

const Doubt: React.FC = () => {
  const f = useCurrentFrame();
  const shift = f > 160 ? Math.sin((f - 160) / 7) : 0;
  const readHot = f > 160 ? (shift > 0 ? 'hot first' : 'cold first') : '';
  return (
    <AbsoluteFill>
      <Pill text="2016 · careful lab tests" x={540} y={200} at={42} bg={RED} size={58} />
      {f > 110 && <Slam words={['no', 'real', 'effect?']} y={290} size={110} at={110} gap={6} />}
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(440 1120) scale(${1.25 * sp(f, 0, 10)})`}>
          <Cup liquid={COLD} level={0.85} wobble={f} />
          <g transform={`translate(30 ${-40 + shift * 50}) scale(0.7)`}><Thermo t={0.45} color={RED} h={460} /></g>
        </g>
        {f > 150 && <g transform={`translate(760 780) scale(${sp(f, 150, 10)})`}>
          <rect x={-40} y={0} width={80} height={330} rx={10} fill={GOLD} stroke={INK} strokeWidth={8} />
          {Array.from({length: 11}).map((_, i) => <line key={i} x1={-40} x2={i % 5 === 0 ? 10 : -10} y1={15 + i * 30} y2={15 + i * 30} stroke={INK} strokeWidth={5} />)}
          <path d="M -80 120 L -80 210 M -95 135 L -80 120 L -65 135 M -95 195 L -80 210 L -65 195" fill="none" stroke={PINK} strokeWidth={8} strokeLinecap="round" />
        </g>}
      </svg>
      {f > 180 && <Pill text="1 cm off" x={860} y={720} at={180} bg={PINK} size={48} />}
      {f > 175 && <div style={{position: 'absolute', left: 560, top: 1180, ...bigNum(56, shift > 0 ? HOT : COLD)}}>{readHot}</div>}
      <Huh mood="shocked" x={170} y={560} h={180} at={130} />
    </AbsoluteFill>
  );
};

const Lab: React.FC = () => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [150, 225], [0, 1], {...clamp, easing: ease});
  const X0 = 150, X1 = 950, Y0 = 880, Y1 = 1320;
  const curve = (start: number, k: number) =>
    Array.from({length: 31}, (_, i) => {
      const t = i / 30;
      const v = start * Math.exp(-k * t * 5);
      return `${X0 + (X1 - X0) * t} ${Y1 - (Y1 - Y0) * v}`;
    });
  return (
    <AbsoluteFill>
      <Pill text="2020 · Canada" x={540} y={200} at={10} bg={PURPLE} size={62} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(540 560) scale(${sp(f, 60, 10)})`}>
          <circle r={230} fill="#4DA3FF55" stroke={CREAM} strokeWidth={12} />
          <circle r={230} fill="none" stroke={INK} strokeWidth={4} />
          {Array.from({length: 9}).map((_, i) => {
            const a = i * 0.7 + f / 15;
            const jig = f > 90 ? 1 : 0;
            const x = Math.cos(i * 2.1) * 140 + Math.sin(a * 3) * 18 * jig;
            const y = Math.sin(i * 1.3) * 140 + Math.cos(a * 2.5) * 18 * jig;
            const hot = i % 3 === 0;
            return <circle key={i} cx={x} cy={y} r={30} fill={hot ? HOT : CREAM} stroke={INK} strokeWidth={7} />;
          })}
        </g>
        {f > 140 && <>
          <line x1={X0} y1={Y0 - 20} x2={X0} y2={Y1} stroke="#ffffffaa" strokeWidth={6} />
          <line x1={X0} y1={Y1} x2={X1} y2={Y1} stroke="#ffffffaa" strokeWidth={6} />
          <Arrow d={'M ' + curve(0.55, 0.25).join(' L ')} progress={draw} color={COLD} w={12} />
          <Arrow d={'M ' + curve(1.0, 0.9).join(' L ')} progress={draw} color={HOT} w={12} />
        </>}
      </svg>
      {f > 100 && <Pill text="tiny beads in water" x={540} y={830} at={100} bg={SKY} color={INK} size={46} />}
      {f > 145 && <div style={{position: 'absolute', left: X0 - 120, top: 1330, fontFamily: 'B8', fontSize: 34, color: CREAM}}>temp ↑ · time →</div>}
      {f > 215 && <Pill text="hot cooled way faster!" x={680} y={960} at={215} bg={HOT} size={48} />}
    </AbsoluteFill>
  );
};

const Verdict: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = Math.sin(f / 10) * 10;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(540 640) scale(${sp(f, 0, 11)})`}>
          <rect x={-14} y={-260} width={28} height={420} fill={CREAM} stroke={INK} strokeWidth={8} />
          <path d="M -140 160 L 140 160 L 100 200 L -100 200 Z" fill={CREAM} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <g transform={`rotate(${tilt} 0 -240)`}>
            <rect x={-330} y={-252} width={660} height={24} rx={12} fill={GOLD} stroke={INK} strokeWidth={8} />
            <g transform={`translate(-300 -240) rotate(${-tilt})`}>
              <line x1={0} y1={0} x2={0} y2={130} stroke={INK} strokeWidth={6} />
              <g transform="translate(0 270) scale(0.55)"><Cup liquid={HOT} wobble={f} /></g>
            </g>
            <g transform={`translate(300 -240) rotate(${-tilt})`}>
              <line x1={0} y1={0} x2={0} y2={130} stroke={INK} strokeWidth={6} />
              <g transform="translate(0 270) scale(0.55)"><Cup liquid={COLD} wobble={f} /></g>
            </g>
          </g>
          <circle cx={0} cy={-260} r={26} fill={YEL} stroke={INK} strokeWidth={8} />
        </g>
      </svg>
      {f > 68 && <div style={{position: 'absolute', top: 920, width: '100%', textAlign: 'center', ...bigNum(130, YEL), transform: `scale(${sp(f, 68, 8)}) rotate(-3deg)`}}>
        <Marker at={80} color={PINK}>sometimes.</Marker>
      </div>}
      {f > 114 && <Pill text="just the right conditions" x={540} y={1150} at={114} bg={TEAL} color={INK} size={50} />}
      {f > 160 && <>
        <Pill text="yes!" x={230} y={250} at={160} bg={HOT} size={56} />
        <Pill text="no!" x={850} y={250} at={172} bg={COLD} size={56} />
        <Pill text="it depends!" x={540} y={330} at={186} bg={PURPLE} size={50} />
      </>}
      <Huh mood="thinking" x={150} y={1220} h={150} at={140} />
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(400 590) scale(${0.75 * sp(f, 0, 10)})`}><Cup liquid={HOT} wobble={f} /><g transform="translate(0 -290)"><Steam f={f} /></g></g>
        <g transform={`translate(680 590) scale(${0.75 * sp(f, 8, 10)})`}><Cup liquid={COLD} wobble={f + 5} /></g>
      </svg>
      <div style={{position: 'absolute', top: 140, width: "100%", textAlign: "center", ...bigNum(70, '#fff')}}>try it: <Marker at={10} color={PINK}>2 same cups</Marker></div>
      <AbsoluteFill style={{transform: 'translateY(70px)'}}><CTA /></AbsoluteFill>
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: ORG},
  icecream: {C: IceCream, hue: PINK},
  froze: {C: Froze, hue: SKY},
  osborne: {C: Osborne, hue: TEAL},
  aristotle: {C: Aristotle, hue: GOLD},
  why: {C: Why, hue: ORG},
  doubt: {C: Doubt, hue: RED},
  lab: {C: Lab, hue: PURPLE},
  verdict: {C: Verdict, hue: TEAL},
  cta: {C: Outro, hue: PINK},
};
