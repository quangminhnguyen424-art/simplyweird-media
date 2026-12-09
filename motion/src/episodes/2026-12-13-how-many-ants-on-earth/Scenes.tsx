import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Count, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'how many ants are on earth?';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const PURP = '#9B5CFF', GREEN = '#5BD17A', DGREEN = '#2E8B57', SOIL = '#7A4A2B', SOIL2 = '#5A341C', SAND = '#E8C07A', GREY = '#8E9AB0', ANT = '#E2543A', SKIN = '#F2B48A';
const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const rnd = (a: number, b: number) => {
  const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 130, size = 110, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = sp(f, at, 10);
  return <div style={{position: 'absolute', top: y, left: 30, right: 30, textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

const Sub: React.FC<{children: React.ReactNode; y: number; at?: number; size?: number}> = ({children, y, at = 0, size = 52}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at, at + 10], [0, 1], clamp);
  return <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B6', fontSize: size, color: '#fff', textShadow: OUT, opacity: o, transform: `translateY(${(1 - o) * 30}px)`}}>{children}</div>;
};

/* ---------- props (inside <svg>) ---------- */

/** Top-down ant facing +x, about 130 x 80 at s=1. Legs swing with time t. */
const Ant: React.FC<{t: number; color?: string}> = ({t, color = ANT}) => {
  const w = Math.sin(t / 2.2) * 9;
  const legs = [-10, 0, 10].flatMap((x, i) => [1, -1].map((side) => {
    const sw = (i % 2 === 0 ? w : -w) * side;
    return `M ${x} 0 L ${x + sw * 0.6 + (i - 1) * 8} ${side * 22} L ${x + sw + (i - 1) * 18} ${side * 38}`;
  }));
  return (
    <g>
      {legs.map((d, i) => <path key={'o' + i} d={d} fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />)}
      {legs.map((d, i) => <path key={'l' + i} d={d} fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />)}
      <path d="M 38 -8 Q 52 -30 68 -28 M 38 8 Q 52 30 68 28" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <path d="M 38 -8 Q 52 -30 68 -28 M 38 8 Q 52 30 68 28" fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" />
      <ellipse cx={-40} cy={0} rx={30} ry={22} fill={color} stroke={INK} strokeWidth={6} />
      <ellipse cx={-2} cy={0} rx={17} ry={11} fill={color} stroke={INK} strokeWidth={6} />
      <circle cx={30} cy={0} r={16} fill={color} stroke={INK} strokeWidth={6} />
      <ellipse cx={-48} cy={-8} rx={10} ry={5} fill="#fff" opacity={0.35} />
    </g>
  );
};

/** Generic person, feet at (0,0), about 420 tall. */
const Person: React.FC<{color?: string}> = ({color = SKY}) => (
  <g>
    <rect x={-70} y={-300} width={140} height={200} rx={60} fill={color} stroke={INK} strokeWidth={10} />
    <rect x={-58} y={-120} width={50} height={120} rx={22} fill="#3A3A55" stroke={INK} strokeWidth={9} />
    <rect x={8} y={-120} width={50} height={120} rx={22} fill="#3A3A55" stroke={INK} strokeWidth={9} />
    <circle cx={0} cy={-360} r={62} fill={SKIN} stroke={INK} strokeWidth={10} />
    <circle cx={-20} cy={-365} r={8} fill={INK} />
    <circle cx={22} cy={-365} r={8} fill={INK} />
    <path d="M -22 -335 Q 0 -315 24 -335" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
  </g>
);

/** Small person icon, feet at (0,0). */
const Mini: React.FC<{color?: string}> = ({color = SKY}) => (
  <g>
    <circle cx={0} cy={-62} r={20} fill={SKIN} stroke={INK} strokeWidth={6} />
    <path d="M -30 0 Q -30 -38 0 -38 Q 30 -38 30 0 Z" fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  </g>
);

/** Plain paper sheet, centred. */
const Paper: React.FC<{c?: string}> = ({c = CREAM}) => (
  <g>
    <rect x={-34} y={-44} width={68} height={88} rx={8} fill={c} stroke={INK} strokeWidth={6} />
    <path d="M -20 -24 L 20 -24 M -20 -8 L 20 -8 M -20 8 L 12 8 M -20 24 L 16 24" stroke="#9AA" strokeWidth={5} strokeLinecap="round" />
  </g>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const digits = '20,000,000,000,000,000';
  const shown = Math.round(interpolate(f, [108, 176], [0, digits.length], clamp));
  const rows = [560, 700, 840];
  return (
    <AbsoluteFill>
      <Slam words={['20', 'QUADRILLION']} at={40} y={130} size={118} gap={8} />
      <Sub y={290} at={70} size={56}><Marker at={80} color={PINK}>ants</Marker> on Earth, right now</Sub>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {rows.map((ry, r) => Array.from({length: 9}).map((_, i) => {
          const dir = r % 2 ? -1 : 1;
          const x = ((i * 150 + f * (5 + r) * dir + r * 60) % 1350 + 1350) % 1350 - 140;
          const y = ry + Math.sin((x + r * 90) / 110) * 26;
          return (
            <g key={r + '-' + i} transform={`translate(${x} ${y}) scale(${dir * 0.75} 0.75)`}>
              <Ant t={f + i * 3} />
            </g>
          );
        }))}
      </svg>
      <div style={{position: 'absolute', top: 990, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 82, color: '#fff', textShadow: OUT, letterSpacing: 1}}>
        {digits.split('').map((ch, i) => {
          const on = i < shown;
          const s = on ? sp(f, 108 + (i / digits.length) * 68, 10) : 0;
          return <span key={i} style={{display: 'inline-block', color: i < 2 ? YEL : '#fff', transform: `scale(${s})`, opacity: on ? 1 : 0}}>{ch}</span>;
        })}
      </div>
      <Pill text="a 2 + sixteen zeros 🤯" x={540} y={1210} at={168} bg={PINK} size={52} />
    </AbsoluteFill>
  );
};

const Share: React.FC = () => {
  const f = useCurrentFrame();
  const city = sp(f, 158, 10);
  const pile = interpolate(f, [30, 150], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Sub y={125} at={4} size={64}>for <Marker at={14} color={TEAL}>every</Marker> person:</Sub>
      <Big y={210} size={136} at={90} color={YEL}><Count to={2500000} at={92} len={50} /></Big>
      <Sub y={370} at={110} size={56}>ants each 🐜</Sub>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(280 ${1240 + (1 - sp(f, 2, 12)) * 400})`}><Person color={SKY} /></g>
        {/* ants streaming down to the person's feet */}
        {Array.from({length: 14}).map((_, i) => {
          const k = ((f * 0.012 + i / 14) % 1);
          const x = 1100 - k * 720;
          const y = 520 + k * 700 + Math.sin(k * 12 + i) * 30;
          return f > 20 ? <g key={i} transform={`translate(${x} ${y}) rotate(${150}) scale(0.5)`}><Ant t={f + i * 4} /></g> : null;
        })}
        {/* growing pile */}
        <ellipse cx={420} cy={1250} rx={40 + 150 * pile} ry={14 + 46 * pile} fill={ANT} stroke={INK} strokeWidth={8} opacity={pile > 0.02 ? 1 : 0} />
        {Array.from({length: 18}).map((_, i) => (i / 18 < pile ? <circle key={i} cx={420 + (rnd(i, 1) - 0.5) * 280 * pile} cy={1240 - rnd(i, 2) * 40 * pile} r={9} fill={INK} /> : null))}
        {/* ant city */}
        <g transform={`translate(800 1260) scale(${city})`}>
          <path d="M -230 0 Q -200 -260 0 -300 Q 200 -260 230 0 Z" fill={SAND} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          {[[-110, -60], [-20, -150], [80, -80], [-60, -220], [40, -230]].map(([x, y], i) => (
            <g key={i}>
              <rect x={x - 22} y={y - 30} width={44} height={56} rx={22} fill={INK} />
              <rect x={x - 14} y={y - 22} width={28} height={20} rx={10} fill={YEL} opacity={0.5 + 0.5 * Math.sin(f / 5 + i)} />
            </g>
          ))}
          <path d="M -12 -300 L -12 -380 L 50 -360 L -12 -340" fill={PINK} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          {Array.from({length: 5}).map((_, i) => {
            const x = -200 + ((f * 3 + i * 90) % 400);
            return <g key={i} transform={`translate(${x} 22) scale(0.32)`}><Ant t={f + i} /></g>;
          })}
        </g>
      </svg>
      <Pill text="your own ant city 🏙️" x={790} y={1340} at={175} bg={TEAL} color={INK} size={46} />
    </AbsoluteFill>
  );
};

const Counting: React.FC = () => {
  const f = useCurrentFrame();
  const ph2 = f > 140;
  const tick = Math.floor(f / 10);
  const bars = interpolate(f, [150, 200], [0, 1], {...clamp, easing: ease});
  const dino = 245 / 634;
  return (
    <AbsoluteFill>
      {!ph2 ? (
        <>
          <Big y={110} size={84} at={4} color="#fff">count 1 ant per second...</Big>
          <Big y={250} size={104} at={60} color={YEL}><Count to={634000000} at={62} len={70} /></Big>
          <Sub y={385} at={80} size={58}>YEARS, nonstop ⏰</Sub>
        </>
      ) : (
        <Slam words={['MORE', 'THAN', '2×', 'DINOSAURS']} at={142} y={120} size={96} gap={6} />
      )}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!ph2 && (
          <g>
            {/* conveyor of ants passing a clicker */}
            <rect x={60} y={840} width={960} height={40} rx={20} fill={GREY} stroke={INK} strokeWidth={8} />
            {Array.from({length: 7}).map((_, i) => {
              const x = ((i * 160 + f * 16) % 1120) - 60;
              return <g key={i} transform={`translate(${x} 800) scale(0.6)`}><Ant t={f + i * 5} /></g>;
            })}
            <g transform="translate(540 640)">
              <rect x={-130} y={-90} width={260} height={180} rx={40} fill={INK} transform="translate(0 10)" />
              <rect x={-130} y={-90} width={260} height={180} rx={40} fill={CREAM} stroke={INK} strokeWidth={10} />
              <rect x={-90} y={-55} width={180} height={80} rx={14} fill={INK} />
              <text x={0} y={5} textAnchor="middle" fontFamily="B8" fontSize={60} fill={YEL}>{String(tick).padStart(4, '0')}</text>
              <rect x={-30} y={-130} width={60} height={46} rx={12} fill={RED} stroke={INK} strokeWidth={8} transform={`translate(0 ${f % 10 < 3 ? 12 : 0})`} />
            </g>
            <path d="M 540 740 L 540 790" stroke={YEL} strokeWidth={10} strokeLinecap="round" strokeDasharray="14 14" />
          </g>
        )}
        {ph2 && (
          <g>
            <text x={90} y={520} fontFamily="B8" fontSize={52} fill="#fff">counting every ant</text>
            <rect x={90} y={545} width={900} height={110} rx={24} fill="#ffffff18" />
            <rect x={90} y={545} width={900 * bars} height={110} rx={24} fill={YEL} stroke={INK} strokeWidth={8} />
            <text x={540} y={622} textAnchor="middle" fontFamily="B8" fontSize={58} fill={INK} opacity={bars}>634 million years</text>
            <text x={90} y={790} fontFamily="B8" fontSize={52} fill="#fff">dinosaurs, so far</text>
            <rect x={90} y={815} width={900} height={110} rx={24} fill="#ffffff18" />
            <rect x={90} y={815} width={900 * dino * bars} height={110} rx={24} fill={GREEN} stroke={INK} strokeWidth={8} />
            <text x={110 + 900 * dino * bars} y={892} fontFamily="B8" fontSize={54} fill={GREEN} opacity={bars}>  ~230-245 M</text>
            {/* generic long-neck dinosaur */}
            <g transform={`translate(240 ${1300 + (1 - sp(f, 175, 10)) * 400}) scale(0.9)`}>
              <path d="M -150 0 L -150 -70 Q -170 -140 -90 -150 Q 0 -160 60 -140 Q 90 -230 120 -300 Q 140 -340 180 -330 Q 210 -320 190 -300 Q 160 -290 150 -260 Q 130 -190 120 -120 Q 140 -80 130 0 L 90 0 L 90 -60 L 0 -70 L -20 0 L -60 0 L -70 -80 Q -110 -80 -110 0 Z" fill={GREEN} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
              <path d="M -150 -90 Q -260 -60 -300 -10" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
              <path d="M -150 -90 Q -260 -60 -300 -10" fill="none" stroke={GREEN} strokeWidth={12} strokeLinecap="round" />
              <circle cx={176} cy={-318} r={6} fill={INK} />
            </g>
          </g>
        )}
      </svg>
      {ph2 && <Pill text="ants win, by a lot 🐜" x={640} y={1060} at={195} bg={PINK} size={48} />}
      {ph2 && <Huh mood="thinking" x={860} y={1130} h={260} at={210} />}
    </AbsoluteFill>
  );
};

const Studies: React.FC = () => {
  const f = useCurrentFrame();
  const ph2 = f > 75;
  const globe = sp(f, 150, 10);
  const stack = Math.round(interpolate(f, [90, 170], [0, 8], clamp));
  const pins = [[-70, -50], [40, -80], [90, 10], [-40, 40], [10, 90], [-100, 20], [60, 70]];
  return (
    <AbsoluteFill>
      {!ph2 ? <Big y={110} size={92} at={4} color="#fff">how do you count them?</Big>
        : <Slam words={['THEY', "DIDN'T"]} at={76} y={100} size={140} gap={8} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* paper storm falling into a funnel */}
        {Array.from({length: 22}).map((_, i) => {
          const k = ((f * 0.02 + rnd(i, 3)) % 1);
          const x = 540 + (rnd(i, 4) - 0.5) * 900 * (1 - k * 0.85);
          const y = 300 + k * 330;
          return <g key={i} transform={`translate(${x} ${y}) rotate(${(rnd(i, 5) - 0.5) * 90 + f * (i % 2 ? 2 : -2)}) scale(${0.8 - k * 0.4})`} opacity={1 - k * 0.6}><Paper /></g>;
        })}
        <path d="M 330 600 L 750 600 L 590 760 L 590 820 L 490 820 L 490 760 Z" fill={PURP} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        {/* neat stack coming out */}
        {Array.from({length: stack}).map((_, i) => (
          <g key={i} transform={`translate(540 ${960 - i * 14})`}>
            <rect x={-90} y={-12} width={180} height={24} rx={6} fill={CREAM} stroke={INK} strokeWidth={6} />
          </g>
        ))}
        {/* globe with survey pins */}
        <g transform={`translate(540 1200) scale(${globe})`}>
          <circle r={150} fill={SKY} stroke={INK} strokeWidth={10} />
          <path d="M -110 -60 Q -60 -110 0 -90 Q 20 -40 -30 -20 Q -80 10 -110 -60 Z M 30 -10 Q 90 -40 120 10 Q 110 80 60 100 Q 20 60 30 -10 Z M -90 40 Q -50 30 -40 80 Q -60 120 -90 90 Z" fill={GREEN} stroke={INK} strokeWidth={7} />
          {pins.map(([x, y], i) => {
            const s = sp(f, 165 + i * 6, 9);
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
                <path d="M 0 0 L -12 -26 A 14 14 0 1 1 12 -26 Z" fill={RED} stroke={INK} strokeWidth={5} />
              </g>
            );
          })}
        </g>
      </svg>
      <Pill text="~20,000 studies" x={200} y={470} at={20} bg={CREAM} color={INK} size={42} />
      <Pill text="~500 ant surveys ✅" x={800} y={900} at={115} bg={YEL} color={INK} size={46} />
      <Pill text="every continent 🌍" x={830} y={1290} at={170} bg={TEAL} color={INK} size={44} />
    </AbsoluteFill>
  );
};

const Traps: React.FC = () => {
  const f = useCurrentFrame();
  const ph2 = f > 150;
  // trick 1: ants walk to the cup and fall in
  const ants = [0, 1, 2, 3].map((i) => {
    const t0 = 15 + i * 30;
    const walk = interpolate(f, [t0, t0 + 45], [-120, 470], clamp);
    const fall = interpolate(f, [t0 + 45, t0 + 60], [0, 1], {...clamp, easing: ease});
    return {x: walk + fall * 70, y: 690 + fall * (180 - i * 22), r: fall * 110, in: fall > 0.99};
  });
  const caught = ants.filter((a) => a.in).length;
  // trick 2: leaves fly away to reveal ants
  const leaves = Array.from({length: 26}).map((_, i) => {
    const t0 = 175 + rnd(i, 7) * 60;
    const go = interpolate(f, [t0, t0 + 20], [0, 1], {...clamp, easing: ease});
    return {x: 260 + rnd(i, 1) * 560, y: 540 + rnd(i, 2) * 520, rot: rnd(i, 3) * 360, go, dx: (rnd(i, 4) - 0.5) * 1400, dy: -400 - rnd(i, 5) * 500, c: [ORG, GREEN, SAND, '#C8742E'][i % 4]};
  });
  const found = Math.round(interpolate(f, [180, 260], [0, 37], clamp));
  return (
    <AbsoluteFill>
      {!ph2 ? <Big y={125} size={80} at={4} color="#fff">trick <span style={{color: YEL}}>#1</span>: the cup</Big>
        : <Big y={125} size={80} at={152} color="#fff">trick <span style={{color: YEL}}>#2</span>: the leaf square</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!ph2 && (
          <g>
            <rect x={0} y={720} width={1080} height={560} fill={SOIL} />
            <rect x={0} y={700} width={1080} height={30} fill={DGREEN} stroke={INK} strokeWidth={8} />
            {Array.from({length: 12}).map((_, i) => <path key={i} d={`M ${40 + i * 90} 702 l 10 -36 l 10 36 l 12 -26 l 6 26`} fill={GREEN} stroke={INK} strokeWidth={5} strokeLinejoin="round" />)}
            {/* buried cup, cross-section */}
            <path d="M 440 700 L 470 960 Q 540 990 610 960 L 640 700 Z" fill={SOIL2} />
            <path d="M 440 700 L 470 960 Q 540 990 610 960 L 640 700" fill="#ffffff30" stroke="#fff" strokeWidth={10} strokeLinejoin="round" />
            <ellipse cx={540} cy={700} rx={100} ry={18} fill={INK} stroke="#fff" strokeWidth={8} />
            {ants.map((a, i) => (f > 15 + i * 30 ? (
              <g key={i} transform={`translate(${a.x} ${a.y}) rotate(${a.r}) scale(0.55)`}><Ant t={f + i * 7} /></g>
            ) : null))}
            {[0, 1, 2].map((i) => <circle key={i} cx={290 + i * 260} cy={1120 + (i % 2) * 60} r={18} fill={SOIL2} />)}
          </g>
        )}
        {ph2 && (
          <g>
            {/* 1 m by 1 m frame */}
            <rect x={230} y={510} width={620} height={580} rx={10} fill={SOIL} stroke="#fff" strokeWidth={14} strokeDasharray="34 18" />
            {Array.from({length: 37}).map((_, i) => (
              <g key={i} transform={`translate(${270 + rnd(i, 8) * 540} ${550 + rnd(i, 9) * 500}) rotate(${rnd(i, 10) * 360 + Math.sin(f / 6 + i) * 20}) scale(0.38)`} opacity={i < found ? 1 : 0.35}>
                <Ant t={f + i} />
              </g>
            ))}
            {leaves.map((l, i) => (
              <g key={i} transform={`translate(${l.x + l.dx * l.go} ${l.y + l.dy * l.go}) rotate(${l.rot + l.go * 300})`} opacity={1 - l.go}>
                <path d="M -70 0 Q 0 -50 70 0 Q 0 50 -70 0 Z" fill={l.c} stroke={INK} strokeWidth={6} />
                <path d="M -60 0 L 60 0" stroke={INK} strokeWidth={4} />
              </g>
            ))}
            <text x={540} y={1170} textAnchor="middle" fontFamily="B8" fontSize={58} fill="#fff">1 m × 1 m</text>
          </g>
        )}
      </svg>
      {!ph2 && <Pill text="pitfall trap" x={790} y={600} at={50} bg={YEL} color={INK} size={50} />}
      {!ph2 && <Pill text={`caught: ${caught} 🐜`} x={540} y={1120} at={60} bg={PINK} size={52} />}
      {ph2 && <Pill text={`counted: ${found} ✅`} x={540} y={1300} at={185} bg={TEAL} color={INK} size={52} />}
    </AbsoluteFill>
  );
};

const Tropics: React.FC = () => {
  const f = useCurrentFrame();
  const ph2 = f > 105;
  const yard = sp(f, 108, 11);
  return (
    <AbsoluteFill>
      <Slam words={['ANT', 'HOTSPOTS']} at={4} y={115}  size={130} gap={8} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* top panel: rainforest + savanna */}
        <g transform={`translate(0 ${ph2 ? -40 * yard : 0})`}>
          <rect x={60} y={300} width={960} height={520} rx={40} fill="#1F5A3A" stroke={INK} strokeWidth={10} />
          {/* jungle tree */}
          <rect x={200} y={430} width={50} height={330} fill={SOIL} stroke={INK} strokeWidth={8} />
          <circle cx={225} cy={420} r={110} fill={DGREEN} stroke={INK} strokeWidth={9} />
          <circle cx={150} cy={470} r={70} fill={GREEN} stroke={INK} strokeWidth={8} />
          <circle cx={310} cy={480} r={70} fill={GREEN} stroke={INK} strokeWidth={8} />
          {/* acacia */}
          <path d="M 760 760 L 770 560 L 720 500 M 770 560 L 820 500" fill="none" stroke={SOIL} strokeWidth={22} strokeLinecap="round" />
          <ellipse cx={770} cy={480} rx={190} ry={50} fill={GREEN} stroke={INK} strokeWidth={9} />
          <rect x={540} y={700} width={470} height={110} fill={SAND} />
          <line x1={540} y1={700} x2={1010} y2={700} stroke={INK} strokeWidth={6} />
          <line x1={540} y1={330} x2={540} y2={790} stroke="#ffffff55" strokeWidth={6} strokeDasharray="20 16" />
          {/* swarm */}
          {Array.from({length: 26}).map((_, i) => {
            const x = 90 + ((rnd(i, 1) * 900 + f * (2 + rnd(i, 2) * 3) * (i % 2 ? 1 : -1)) % 900 + 900) % 900;
            const y = 640 + rnd(i, 3) * 150;
            return <g key={i} transform={`translate(${x} ${y}) scale(${i % 2 ? 0.32 : -0.32} 0.32)`}><Ant t={f + i} /></g>;
          })}
        </g>
        {/* bottom panel: backyard */}
        {ph2 && (
          <g transform={`translate(0 ${(1 - yard) * 500})`} opacity={yard}>
            <rect x={60} y={850} width={960} height={420} rx={40} fill="#5E8C4A" stroke={INK} strokeWidth={10} />
            {Array.from({length: 9}).map((_, i) => (
              <path key={i} d={`M ${110 + i * 100} 1000 L ${110 + i * 100} 900 L ${140 + i * 100} 870 L ${170 + i * 100} 900 L ${170 + i * 100} 1000 Z`} fill={CREAM} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
            ))}
            <rect x={90} y={930} width={900} height={20} fill={CREAM} stroke={INK} strokeWidth={6} />
            {[0, 1, 2].map((i) => {
              const x = 200 + ((f - 108) * 1.2 + i * 260) % 700;
              return <g key={i} transform={`translate(${x} ${1110 + i * 40}) scale(0.4)`}><Ant t={(f) / 3 + i} /></g>;
            })}
          </g>
        )}
      </svg>
      <Pill text="tropical forests" x={290} y={290} at={30} bg={GREEN} color={INK} size={44} />
      <Pill text="savannas" x={790} y={290} at={55} bg={SAND} color={INK} size={44} />
      {ph2 && <Pill text="your backyard 😴" x={360} y={1310} at={125} bg={CREAM} color={INK} size={48} />}
      {ph2 && <Huh mood="laughing" x={880} y={1060} h={250} at={150} />}
    </AbsoluteFill>
  );
};

const Weight: React.FC = () => {
  const f = useCurrentFrame();
  const dry = interpolate(f, [45, 100], [0, 1], clamp);
  const needle = interpolate(f, [140, 195], [-120, 110], {...clamp, easing: ease});
  const sun = sp(f, 10, 12);
  return (
    <AbsoluteFill>
      <Pill text="dry ☀️" x={250} y={200} at={8} bg={ORG} color={INK} size={50} />
      <Pill text="carbon ⚫" x={540} y={200} at={50} bg={'#555'} size={50} />
      <Pill text="weigh ⚖️" x={830} y={200} at={95} bg={TEAL} color={INK} size={50} />
      <Big y={270} size={118} at={150} color={YEL}><Count to={12000000} at={150} len={50} /> tons</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* sun */}
        <g transform={`translate(160 ${480 - (1 - sun) * 300})`} opacity={1 - interpolate(f, [110, 130], [0, 1], clamp)}>
          {Array.from({length: 10}).map((_, i) => (
            <line key={i} x1={0} y1={-80} x2={0} y2={-115} stroke={YEL} strokeWidth={12} strokeLinecap="round" transform={`rotate(${i * 36 + f})`} />
          ))}
          <circle r={65} fill={YEL} stroke={INK} strokeWidth={9} />
        </g>
        {/* platform scale */}
        <g transform="translate(540 1000)">
          <rect x={-330} y={40} width={660} height={260} rx={40} fill={INK} transform="translate(0 12)" />
          <rect x={-330} y={40} width={660} height={260} rx={40} fill={GREY} stroke={INK} strokeWidth={10} />
          <rect x={-380} y={0} width={760} height={50} rx={20} fill="#C9D3E3" stroke={INK} strokeWidth={10} />
          <g transform="translate(0 175)">
            <circle r={105} fill={CREAM} stroke={INK} strokeWidth={9} />
            {Array.from({length: 9}).map((_, i) => (
              <line key={i} x1={0} y1={-90} x2={0} y2={-72} stroke={INK} strokeWidth={6} transform={`rotate(${-120 + i * 30})`} />
            ))}
            <line x1={0} y1={0} x2={0} y2={-80} stroke={RED} strokeWidth={10} strokeLinecap="round" transform={`rotate(${needle})`} />
            <circle r={14} fill={INK} />
          </g>
          {/* heap: ants turning into carbon lumps */}
          {Array.from({length: 30}).map((_, i) => {
            const row = Math.floor(i / 8), col = i % 8;
            const x = -280 + col * 80 + row * 40 + (rnd(i, 1) - 0.5) * 20;
            const y = -40 - row * 60;
            if (col + row > 9) return null;
            const drop = sp(f, 4 + i * 1.5, 12);
            return (
              <g key={i} transform={`translate(${x} ${y - (1 - drop) * 700})`}>
                <g opacity={1 - dry} transform={`rotate(${rnd(i, 2) * 360}) scale(0.4)`}><Ant t={f + i} /></g>
                <g opacity={dry} transform={`scale(${0.5 + 0.5 * dry})`}>
                  <path d="M -32 10 L -20 -26 L 18 -30 L 34 4 L 14 30 L -22 28 Z" fill="#2B2B33" stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
                  <text x={0} y={14} textAnchor="middle" fontFamily="B8" fontSize={34} fill="#fff">C</text>
                </g>
              </g>
            );
          })}
        </g>
      </svg>
      <Pill text="all the ants on Earth" x={540} y={1380} at={150} bg={PINK} size={46} />
    </AbsoluteFill>
  );
};

const Birds: React.FC = () => {
  const f = useCurrentFrame();
  const ph3 = f > 205;
  const tilt1 = interpolate(f, [30, 80], [0, -9], {...clamp, easing: ease});
  const tilt3 = interpolate(f, [210, 250], [0, 22], {...clamp, easing: ease});
  const tilt = ph3 ? -9 + tilt3 : tilt1;
  const bird = sp(f, 128, 9), ele = sp(f, 148, 9), whale = sp(f, 168, 9);
  return (
    <AbsoluteFill>
      {!ph3 ? (
        <Big y={130} size={82} at={4} color="#fff">ants <span style={{color: YEL}}>&gt;</span> all wild birds<br />+ wild mammals</Big>
      ) : (
        <Slam words={['HUMANS', 'STILL', 'WIN']} at={208} y={110} size={110} gap={7} />
      )}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform="translate(540 900)">
          <path d="M -70 330 L 0 30 L 70 330 Z" fill={GREY} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <g transform={`rotate(${tilt})`}>
            <rect x={-440} y={-10} width={880} height={36} rx={18} fill={CREAM} stroke={INK} strokeWidth={10} />
            {/* left pan: ants */}
            <g transform={`translate(-330 -10) rotate(${-tilt})`}>
              <path d="M -130 0 Q -120 -170 0 -190 Q 120 -170 130 0 Z" fill={ANT} stroke={INK} strokeWidth={9} />
              {Array.from({length: 10}).map((_, i) => <g key={i} transform={`translate(${-90 + (i % 5) * 45} ${-40 - Math.floor(i / 5) * 60}) rotate(${i * 50 + f * 2}) scale(0.28)`}><Ant t={f + i} color="#FF8A70" /></g>)}
              <text x={0} y={95} textAnchor="middle" fontFamily="B8" fontSize={50} fill="#fff">ants</text>
            </g>
            {/* right pan: wild animals, then humans */}
            <g transform={`translate(330 -10) rotate(${-tilt}) scale(0.88)`}>
              {!ph3 ? (
                <g>
                  {/* whale */}
                  <g transform={`translate(0 -40) scale(${whale})`}>
                    <path d="M -150 0 Q -150 -90 -20 -90 Q 100 -90 130 -30 L 190 -80 L 175 -10 L 200 40 L 130 0 Q 80 30 -40 30 Q -150 30 -150 0 Z" fill={SKY} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
                    <circle cx={-100} cy={-35} r={8} fill={INK} />
                  </g>
                  {/* elephant */}
                  <g transform={`translate(-40 -150) scale(${ele * 0.8})`}>
                    <path d="M -110 0 L -110 -90 Q -110 -150 -30 -150 Q 40 -150 60 -110 Q 110 -120 120 -60 Q 125 0 110 40 L 90 40 Q 100 0 90 -40 L 60 -30 L 60 0 L 30 0 L 30 -40 L -60 -40 L -60 0 Z" fill={GREY} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
                    <circle cx={70} cy={-90} r={8} fill={INK} />
                  </g>
                  {/* bird */}
                  <g transform={`translate(90 -270) scale(${bird})`}>
                    <path d="M -50 0 Q -40 -50 10 -45 Q 40 -70 60 -40 L 85 -38 L 60 -25 Q 50 20 -10 15 L -60 30 Z" fill={YEL} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
                    <path d="M -20 -20 Q 0 -70 30 -60" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
                    <circle cx={38} cy={-45} r={6} fill={INK} />
                  </g>
                </g>
              ) : (
                <g>
                  {Array.from({length: 7}).map((_, i) => {
                    const s = sp(f, 210 + i * 3, 9);
                    return <g key={i} transform={`translate(${-120 + (i % 4) * 80 + Math.floor(i / 4) * 40} ${-Math.floor(i / 4) * 85}) scale(${s})`}><Mini color={[SKY, PINK, TEAL, ORG][i % 4]} /></g>;
                  })}
                </g>
              )}
              <text x={0} y={95} textAnchor="middle" fontFamily="B8" fontSize={44} fill="#fff">{ph3 ? 'humans' : 'birds + mammals'}</text>
            </g>
          </g>
        </g>
      </svg>
      {!ph3 && <Pill text="every eagle, elephant, whale" x={540} y={1330} at={130} bg={TEAL} color={INK} size={46} />}
      {ph3 && <Pill text="humans ≈ 5× ants" x={540} y={1330} at={230} bg={PINK} size={54} />}
      {!ph3 && <Huh mood="shocked" x={160} y={380} h={220} at={60} />}
    </AbsoluteFill>
  );
};

const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const tunnel = interpolate(f, [60, 140], [0, 1], {...clamp, easing: ease});
  const q = (at: number) => sp(f, at, 8);
  return (
    <AbsoluteFill>
      <Pill text="it gets weirder 👀" x={540} y={180} at={2} bg={PURP} size={50} />
      <Slam words={['LOW', 'GUESS']} at={30} y={240} size={130} gap={8} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* ground cross-section */}
        <rect x={0} y={900} width={1080} height={520} fill={SOIL} />
        <rect x={0} y={885} width={1080} height={30} fill={DGREEN} stroke={INK} strokeWidth={8} />
        <path d="M 160 915 C 160 1000 300 1010 320 1080 C 340 1160 220 1200 260 1280 M 320 1080 C 420 1090 520 1060 600 1140 C 660 1200 780 1180 860 1250 M 600 1140 C 640 1060 760 1020 880 1040" fill="none" stroke={SOIL2} strokeWidth={46} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - tunnel} />
        {[[260, 1280], [860, 1250], [880, 1040]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={60 * tunnel} ry={36 * tunnel} fill={SOIL2} />)}
        {[[300, 1060], [560, 1110], [820, 1230], [860, 1030]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${i * 70 + Math.sin(f / 8 + i) * 15}) scale(0.32)`} opacity={tunnel}><Ant t={f + i} /></g>
        ))}
        {/* tree */}
        <rect x={720} y={560} width={70} height={340} fill={SOIL} stroke={INK} strokeWidth={9} />
        <circle cx={755} cy={500} r={170} fill={DGREEN} stroke={INK} strokeWidth={10} />
        <circle cx={640} cy={560} r={100} fill={GREEN} stroke={INK} strokeWidth={9} />
        <circle cx={880} cy={560} r={100} fill={GREEN} stroke={INK} strokeWidth={9} />
        {[[700, 470], [820, 420], [880, 540], [650, 560]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${i * 90 + Math.sin(f / 7 + i) * 20}) scale(0.3)`}><Ant t={f + i} /></g>
        ))}
        {/* question marks */}
        {[[570, 480, 80], [960, 470, 95], [180, 1180, 110], [700, 1330, 120], [960, 1160, 130]].map(([x, y, at], i) => (
          <text key={i} x={x} y={y + Math.sin(f / 6 + i) * 8} textAnchor="middle" fontFamily="B8" fontSize={90} fill={YEL} stroke={INK} strokeWidth={6} paintOrder="stroke" transform={`translate(${x} ${y}) scale(${q(at)}) translate(${-x} ${-y})`}>?</text>
        ))}
      </svg>
      <Pill text="treetops ❓" x={420} y={640} at={90} bg={GREEN} color={INK} size={46} />
      <Pill text="underground ❓" x={460} y={980} at={115} bg={SAND} color={INK} size={46} />
      <Pill text="20 quadrillion + ??? 🐜" x={540} y={1380} at={150} bg={PINK} size={50} />
      <Huh mood="curious" x={190} y={560} h={260} at={40} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: ORG}, share: {C: Share, hue: TEAL}, counting: {C: Counting, hue: SKY}, studies: {C: Studies, hue: PURP},
  traps: {C: Traps, hue: YEL}, tropics: {C: Tropics, hue: GREEN}, weight: {C: Weight, hue: ORG}, birds: {C: Birds, hue: PINK},
  twist: {C: Twist, hue: PURP}, cta: {C: CTA, hue: PINK},
};
