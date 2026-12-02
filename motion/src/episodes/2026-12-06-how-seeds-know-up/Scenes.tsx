import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'how does a seed know which way is up?';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const SOIL = '#6B4226', SOIL2 = '#4E2F1A', BEAN = '#E9C46A', BEAN2 = '#C9A24A', ROOT = '#F3E3C3', LEAF = '#4FAF5A', LEAF2 = '#2F8A3E', CAP = '#FF8A3D', HONEY = '#F4B63F', CELL = '#BFE8C8', STARCH = '#FFFFFF', VIO = '#9B7BFF', AUX = '#FF8A3D';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 140, size = 96, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

/* ---------- drawings (inside <svg>) ---------- */

/** Bean seed with a little face. */
const Seed: React.FC<{x: number; y: number; s?: number; rot?: number; face?: string}> = ({x, y, s = 1, rot = 0, face = 'calm'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse rx={90} ry={62} fill={BEAN} stroke={INK} strokeWidth={9} />
    <path d="M -10 -58 Q -30 0 -10 58" stroke={BEAN2} strokeWidth={8} fill="none" />
    <ellipse cx={-45} cy={-25} rx={14} ry={22} fill="#fff" opacity={0.4} transform="rotate(30 -45 -25)" />
    {face === 'calm'
      ? <><circle cx={20} cy={-8} r={9} fill={INK} /><circle cx={55} cy={-8} r={9} fill={INK} /><path d="M 25 18 Q 38 30 52 18" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" /></>
      : <><circle cx={20} cy={-8} r={12} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={55} cy={-8} r={12} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={20} cy={-8} r={5} fill={INK} /><circle cx={55} cy={-8} r={5} fill={INK} /><ellipse cx={38} cy={25} rx={9} ry={12} fill={INK} /></>}
  </g>
);

/** Thick drawable stroke with ink outline (for roots and stems). */
const Stem: React.FC<{d: string; p: number; color: string; w?: number}> = ({d, p, color, w = 34}) => (
  <g>
    <path d={d} fill="none" stroke={INK} strokeWidth={w + 16} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
    <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
  </g>
);

const Leaf: React.FC<{x: number; y: number; rot: number; s: number}> = ({x, y, rot, s}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 0 0 C 30 -60 110 -60 140 0 C 110 50 30 50 0 0 Z" fill={LEAF} stroke={INK} strokeWidth={8} />
    <path d="M 10 0 L 120 0" stroke={LEAF2} strokeWidth={6} />
  </g>
);

/** A plant cell with starch grains. grains: list of local positions. */
const Cell: React.FC<{x: number; y: number; w: number; h: number; rot?: number; grains: [number, number][]; glow?: number}> = ({x, y, w, h, rot = 0, grains, glow = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={40} fill={YEL} opacity={glow * 0.5} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={30} fill={CELL} stroke={INK} strokeWidth={10} />
    <circle cx={-w / 4} cy={-h / 4} r={34} fill={VIO} stroke={INK} strokeWidth={6} opacity={0.8} />
    {grains.map(([gx, gy], i) => (
      <g key={i}><circle cx={gx} cy={gy} r={26} fill={STARCH} stroke={INK} strokeWidth={6} /><circle cx={gx - 8} cy={gy - 8} r={7} fill={SKY} opacity={0.6} /></g>
    ))}
  </g>
);

/** Root as a thick tube that bends: starts at (x0,y0) heading right, bends by angle th (deg, + = down). */
const bentPath = (x0: number, y0: number, len: number, bendLen: number, th: number) => {
  const a = (th * Math.PI) / 180;
  const mx = x0 + len;
  const ex = mx + bendLen * Math.cos(a), ey = y0 + bendLen * Math.sin(a);
  const cx = mx + bendLen * 0.55;
  return {d: `M ${x0} ${y0} L ${mx} ${y0} Q ${cx} ${y0} ${ex} ${ey}`, ex, ey, a};
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const flip = interpolate(f, [10, 45], [0, 180], {...clamp, easing: ease});
  const root = interpolate(f, [60, 150], [0, 1], {...clamp, easing: ease});
  const shoot = interpolate(f, [90, 180], [0, 1], {...clamp, easing: ease});
  const leaf = spring({frame: f - 175, fps: FPS, config: {damping: 10}});
  return (
    <AbsoluteFill>
      <Slam words={['WHICH', 'WAY', 'IS UP?']} at={0} y={150} size={104} gap={8} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={0} y={560} width={1080} height={860} fill={SOIL} />
        <path d="M 0 560 Q 270 530 540 560 T 1080 560" fill={LEAF} stroke={INK} strokeWidth={10} />
        {[[120, 700], [880, 760], [200, 1180], [930, 1250], [700, 1320], [330, 950]].map(([px, py], i) => <ellipse key={i} cx={px} cy={py} rx={28} ry={16} fill={SOIL2} />)}
        {/* root goes down, shoot curls up and around */}
        <Stem d="M 540 950 C 560 1050 500 1150 540 1330" p={root} color={ROOT} w={28} />
        <Stem d="M 540 900 C 700 880 700 760 600 700 C 520 650 560 560 560 460" p={shoot} color={LEAF} w={30} />
        {leaf > 0.01 && <><Leaf x={560} y={470} rot={-30} s={leaf * 0.8} /><Leaf x={560} y={470} rot={-150} s={leaf * 0.8} /></>}
        <Seed x={540} y={920} s={1.0} rot={flip} face={f < 60 ? 'shock' : 'calm'} />
      </svg>
      <Pill text="upside down 🙃" x={250} y={640} at={20} bg={PINK} size={44} />
      {f >= 45 && <Pill text="total darkness 🌑" x={810} y={640} at={45} bg="#000000aa" size={44} />}
      {f >= 190 && <Pill text="every single time ✅" x={540} y={1360} at={190} bg={YEL} color={INK} size={48} />}
      <Huh mood="curious" x={890} y={1000} h={200} at={120} />
    </AbsoluteFill>
  );
};

const Tip: React.FC = () => {
  const f = useCurrentFrame();
  const g = interpolate(f, [0, 40], [0, 1], {...clamp, easing: ease});
  const zoom = interpolate(f, [60, 110], [0, 1], {...clamp, easing: ease});
  const hat = spring({frame: f - 120, fps: FPS, config: {damping: 9}});
  const glow = 0.6 + 0.4 * Math.sin(f / 4);
  return (
    <AbsoluteFill>
      {f < 60
        ? <Slam words={["IT'S", 'GRAVITY']} at={0} y={150} size={120} gap={8} />
        : <div style={{position: 'absolute', top: 150, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 96, color: '#fff', textShadow: OUT}}>the <Marker at={70} color={CAP}>root cap</Marker></div>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* falling apple-style gravity arrows */}
        {f < 70 && [260, 540, 820].map((ax, i) => (
          <g key={i} opacity={1 - interpolate(f, [55, 70], [0, 1], clamp)}>
            <Arrow d={`M ${ax} 420 L ${ax} ${640 + i * 0}`} progress={interpolate(f - i * 6, [5, 35], [0, 1], clamp)} color={YEL} w={22} />
            <path d={`M ${ax - 40} ${600} L ${ax} ${660} L ${ax + 40} ${600}`} stroke={YEL} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={g} />
          </g>
        ))}
        {/* zoomed root tip */}
        <g opacity={zoom} transform={`translate(540 ${820 - (1 - zoom) * 80})`}>
          <path d="M -150 -420 L -150 120 Q -150 330 0 380 Q 150 330 150 120 L 150 -420 Z" fill={ROOT} stroke={INK} strokeWidth={12} />
          {[-300, -180, -60].map((cy) => <line key={cy} x1={-150} x2={150} y1={cy} y2={cy} stroke="#D9C49A" strokeWidth={6} />)}
          <path d="M -160 140 Q -165 360 0 400 Q 165 360 160 140 Q 0 180 -160 140 Z" fill={CAP} stroke={INK} strokeWidth={12} />
          <path d="M -160 140 Q -165 360 0 400 Q 165 360 160 140 Q 0 180 -160 140 Z" fill={YEL} opacity={0.35 * glow} />
          {/* hard hat */}
          <g transform={`translate(260 ${130}) scale(${hat})`}>
            <path d="M -90 20 Q -90 -80 0 -80 Q 90 -80 90 20 Z" fill={YEL} stroke={INK} strokeWidth={9} />
            <rect x={-115} y={12} width={230} height={28} rx={12} fill={YEL} stroke={INK} strokeWidth={9} />
            <rect x={-12} y={-78} width={24} height={90} fill={ORG} stroke={INK} strokeWidth={6} />
          </g>
        </g>
        {zoom > 0.5 && <Arrow d="M 860 860 C 820 920 760 980 710 1020" progress={interpolate(f, [100, 130], [0, 1], clamp)} color="#fff" w={10} />}
      </svg>
      {f >= 90 && <Pill text="gravity sensor 📡" x={540} y={1360} at={90} bg={PINK} size={46} />}
      {f >= 140 && <Pill text="hard hat with brains 👷" x={760} y={600} at={140} bg={YEL} color={INK} size={40} />}
    </AbsoluteFill>
  );
};

const Marbles: React.FC = () => {
  const f = useCurrentFrame();
  const sink = (k: number) => interpolate(f, [20 + k * 8, 80 + k * 8], [0, 1], {...clamp, easing: ease});
  const start: [number, number][] = [[-60, -120], [40, -60], [-10, 10], [70, 40], [-80, 60]];
  const end: [number, number][] = [[-95, 140], [-35, 145], [25, 145], [85, 140], [-5, 95]];
  const grains = start.map(([sx, sy], i) => [interpolate(sink(i), [0, 1], [sx, end[i][0]]), interpolate(sink(i), [0, 1], [sy, end[i][1]])] as [number, number]);
  const jar = spring({frame: f - 120, fps: FPS, config: {damping: 11}});
  const m = interpolate(f, [130, 230], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Big y={140} size={90} at={0}>sinking starch grains ⚪</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Cell x={300} y={720} w={360} h={400} grains={grains} />
        <Arrow d="M 300 980 L 300 1060" progress={interpolate(f, [70, 95], [0, 1], clamp)} color={YEL} w={14} />
        {/* honey jar */}
        <g transform={`translate(800 760) scale(${jar})`}>
          <rect x={-150} y={-200} width={300} height={400} rx={40} fill="#ffffff22" stroke="#fff" strokeWidth={10} />
          <rect x={-140} y={-130} width={280} height={320} rx={30} fill={HONEY} opacity={0.85} />
          <rect x={-170} y={-240} width={340} height={56} rx={18} fill={ORG} stroke={INK} strokeWidth={8} />
          {[[-60, 0], [30, 30], [-10, 60]].map(([mx, d], i) => {
            const yy = interpolate(m, [0, 1], [-110 + i * 10, 150 - i * 6]);
            return <circle key={i} cx={mx + i * 20} cy={yy - d * (1 - m) * 0} r={30} fill={[SKY, PINK, TEAL][i]} stroke={INK} strokeWidth={7} />;
          })}
        </g>
      </svg>
      <Pill text="heavier than the goo" x={300} y={1120} at={60} bg={TEAL} color={INK} size={40} />
      {f >= 125 && <Pill text="like marbles in honey 🍯" x={800} y={1050} at={125} bg={YEL} color={INK} size={40} />}
      {f >= 180 && <Pill text='a.k.a. "statoliths" 🪨' x={540} y={1320} at={180} bg="#ffffff33" size={42} />}
      <Huh mood="explaining" x={900} y={250} h={170} at={30} />
    </AbsoluteFill>
  );
};

const Tilt: React.FC = () => {
  const f = useCurrentFrame();
  const rot = interpolate(f, [20, 75], [0, 90], {...clamp, easing: ease});
  // grains slide from local bottom (y=+) to local right (x=+), which becomes the new bottom after 90deg turn
  const slide = interpolate(f, [70, 140], [0, 1], {...clamp, easing: ease});
  const bottom: [number, number][] = [[-95, 145], [-35, 150], [25, 150], [85, 145], [-5, 95]];
  const right: [number, number][] = [[135, -110], [140, -50], [140, 10], [135, 70], [90, -20]];
  const grains = bottom.map(([bx, by], i) => [interpolate(slide, [0, 1], [bx, right[i][0]]), interpolate(slide, [0, 1], [by, right[i][1]])] as [number, number]);
  const glow = slide > 0.95 ? 0.7 + 0.3 * Math.sin(f / 3) : 0;
  return (
    <AbsoluteFill>
      <Big y={140} size={96} at={0} color="#fff">tip it sideways ↪️</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* small root icon rotating */}
        <g transform={`translate(170 560) rotate(${rot}) scale(0.8)`}>
          <rect x={-30} y={-120} width={60} height={200} rx={20} fill={ROOT} stroke={INK} strokeWidth={8} />
          <path d="M -32 60 Q -30 120 0 130 Q 30 120 32 60 Z" fill={CAP} stroke={INK} strokeWidth={8} />
        </g>
        <Cell x={560} y={800} w={360} h={400} rot={rot} grains={grains} glow={glow} />
        {slide > 0.5 && <Arrow d="M 560 1080 L 560 1180" progress={interpolate(f, [110, 140], [0, 1], clamp)} color={YEL} w={16} />}
      </svg>
      {f >= 140 && <Slam words={['THIS', 'WAY', 'DOWN ⬇️']} at={140} y={1230} size={84} gap={7} />}
      {f >= 90 && <Pill text="grains roll to the new bottom" x={600} y={340} at={90} bg={PINK} size={40} />}
      <Huh mood="thinking" x={930} y={1000} h={180} at={60} />
    </AbsoluteFill>
  );
};

const Auxin: React.FC = () => {
  const f = useCurrentFrame();
  const flow = interpolate(f, [30, 130], [0, 1], {...clamp, easing: ease});
  const dots = Array.from({length: 18}).map((_, i) => {
    const x = 200 + (i % 9) * 80;
    const y0 = 600 + ((i * 37) % 120) - 60;
    const y = interpolate(flow, [0, 1], [y0, 650 + ((i * 13) % 30)]);
    return [x + Math.sin(f / 6 + i) * 6, y] as [number, number];
  });
  return (
    <AbsoluteFill>
      <Slam words={['AUXIN']} at={0} y={150} size={140} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={140} y={520} width={760} height={180} rx={90} fill={ROOT} stroke={INK} strokeWidth={12} />
        <path d="M 880 520 Q 1000 610 880 700 Z" fill={CAP} stroke={INK} strokeWidth={10} />
        {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={20} fill={AUX} stroke={INK} strokeWidth={5} />)}
        <text x={150} y={500} fontFamily="B8" fontSize={40} fill="#fff">top</text>
        <text x={150} y={760} fontFamily="B8" fontSize={40} fill={AUX}>bottom</text>
      </svg>
      <Pill text="growth hormone 🧪" x={540} y={340} at={15} bg={ORG} size={44} />
      {f >= 70 && <Pill text="piles up on the lower side ⬇️" x={540} y={860} at={70} bg={YEL} color={INK} size={44} />}
      {f >= 130 && <Pill text="here's the weird part 👀" x={540} y={1180} at={130} bg={PINK} size={50} />}
      <Huh mood="curious" x={540} y={940} h={200} at={130} />
    </AbsoluteFill>
  );
};

/** Bending organ: horizontal tube that curls up (shoot) or down (root). */
const Bend: React.FC<{th: number; color: string; tipColor: string; up?: boolean}> = ({th, color, tipColor, up}) => {
  const {d, ex, ey, a} = bentPath(120, 760, 340, 380, th);
  const nx = Math.cos(a), ny = Math.sin(a);
  return (
    <g>
      <Stem d={d} p={1} color={color} w={110} />
      {/* growth ticks: long cells on the fast side */}
      {up
        ? <circle cx={ex + nx * 10} cy={ey + ny * 10} r={48} fill={tipColor} stroke={INK} strokeWidth={9} />
        : <path d={`M ${ex - ny * 56} ${ey + nx * 56} Q ${ex + nx * 80} ${ey + ny * 80} ${ex + ny * 56} ${ey - nx * 56} Z`} fill={tipColor} stroke={INK} strokeWidth={9} />}
    </g>
  );
};

const RootScene: React.FC = () => {
  const f = useCurrentFrame();
  const th = interpolate(f, [60, 190], [0, 75], {...clamp, easing: ease});
  const run = Math.floor(f / 6) % 2;
  return (
    <AbsoluteFill>
      <Big y={140} size={96} at={0} color="#fff">in the <span style={{color: ROOT}}>ROOT</span> 🥕</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={0} y={900} width={1080} height={520} fill={SOIL} opacity={0.5} />
        <Bend th={th} color={ROOT} tipColor={CAP} />
        {Array.from({length: 7}).map((_, i) => <circle key={i} cx={160 + i * 50} cy={800} r={14} fill={AUX} stroke={INK} strokeWidth={4} />)}
      </svg>
      <Pill text={`top: keeps growing ${run ? '🏃' : '🏃‍♂️'}`} x={330} y={560} at={20} bg={TEAL} color={INK} size={42} />
      {f >= 40 && <Pill text="bottom: slow 🐢" x={290} y={900} at={40} bg={ORG} size={42} />}
      {f >= 150 && <Slam words={['CURLS', 'DOWN ⬇️']} at={150} y={1230} size={90} gap={7} />}
    </AbsoluteFill>
  );
};

const ShootScene: React.FC = () => {
  const f = useCurrentFrame();
  const th = interpolate(f, [50, 170], [0, -75], {...clamp, easing: ease});
  const flipCard = spring({frame: f - 175, fps: FPS, config: {damping: 10}});
  return (
    <AbsoluteFill>
      <Big y={140} size={96} at={0} color="#fff">in the <span style={{color: LEAF}}>SHOOT</span> 🌱</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform="translate(0 200)">
          <Bend th={th} color={LEAF} tipColor={LEAF2} up />
          {Array.from({length: 7}).map((_, i) => <circle key={i} cx={160 + i * 50} cy={800} r={14} fill={AUX} stroke={INK} strokeWidth={4} />)}
        </g>
      </svg>
      <Pill text="same hormone 🧪" x={540} y={340} at={10} bg={ORG} size={42} />
      {f >= 35 && <Pill text="bottom: grows FAST 🚀" x={330} y={1110} at={35} bg={YEL} color={INK} size={42} />}
      {f >= 120 && <Pill text="bends UP ⬆️" x={830} y={560} at={120} bg={TEAL} color={INK} size={46} />}
      <div style={{position: 'absolute', top: 1220, left: 120, width: 840, padding: '18px 26px', borderRadius: 32, background: CREAM, color: INK, fontFamily: 'B8', fontSize: 52, textAlign: 'center', boxShadow: OUT, transform: `scale(${flipCard})`, boxSizing: 'border-box'}}>
        1 signal → 2 directions ⬇️⬆️
      </div>
      <Huh mood="shocked" x={920} y={780} h={180} at={160} />
    </AbsoluteFill>
  );
};

const Wheel: React.FC = () => {
  const f = useCurrentFrame();
  const sp = interpolate(f, [20, 70], [0, 1], {...clamp, easing: ease});
  const ang = f * 6 * sp;
  const grow = interpolate(f, [80, 180], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Big y={140} size={88} at={0}>~200 years ago 🎩</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 780) rotate(${ang})`}>
          <circle r={360} fill="#8B5A2B" stroke={INK} strokeWidth={12} />
          <circle r={300} fill="none" stroke="#6E4520" strokeWidth={8} />
          <circle r={40} fill={CREAM} stroke={INK} strokeWidth={9} />
          {Array.from({length: 6}).map((_, i) => {
            const a = i * 60;
            return (
              <g key={i} transform={`rotate(${a}) translate(220 0)`}>
                {/* root points outward (+x), shoot inward (-x) */}
                <Stem d="M 20 0 L 120 0" p={grow} color={ROOT} w={18} />
                <Stem d="M -20 0 L -140 0" p={grow} color={LEAF} w={18} />
                {grow > 0.9 && <Leaf x={-140} y={0} rot={180} s={0.35} />}
                <ellipse rx={34} ry={24} fill={BEAN} stroke={INK} strokeWidth={6} />
              </g>
            );
          })}
        </g>
      </svg>
      {f >= 60 && <Pill text="roots → OUT 🥕" x={260} y={1240} at={60} bg={CAP} size={42} />}
      {f >= 110 && <Pill text="shoots → IN 🌱" x={820} y={1240} at={110} bg={LEAF} size={42} />}
      {f >= 170 && <Pill text="fooled by fake gravity 🌀" x={540} y={1345} at={170} bg={YEL} color={INK} size={46} />}
      {f >= 30 && <Pill text="spin! 🔄" x={900} y={380} at={30} bg={PINK} size={44} />}
    </AbsoluteFill>
  );
};

const Space: React.FC = () => {
  const f = useCurrentFrame();
  const g = interpolate(f, [30, 190], [0, 1], {...clamp, easing: ease});
  const bob = Math.sin(f / 10) * 18;
  const roots = [
    'M 540 760 C 640 700 700 820 820 760 S 900 620 960 680',
    'M 540 760 C 460 860 380 760 300 860 S 200 960 160 900',
    'M 540 760 C 560 640 460 600 500 500 S 620 440 600 400',
    'M 540 760 C 600 880 520 960 600 1060 S 700 1120 660 1180',
  ];
  return (
    <AbsoluteFill>
      <Big y={140} size={92} at={0} color="#fff">on the space station 🚀</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {Array.from({length: 26}).map((_, i) => <circle key={i} cx={(i * 397) % 1080} cy={320 + ((i * 211) % 1000)} r={4 + (i % 3) * 2} fill="#fff" opacity={0.5 + 0.5 * Math.sin(f / 8 + i)} />)}
        <rect x={110} y={330} width={860} height={940} rx={60} fill="#ffffff10" stroke="#fff" strokeWidth={8} strokeDasharray="30 20" />
        <g transform={`translate(0 ${bob})`}>
          {roots.map((d, i) => <Stem key={i} d={d} p={interpolate(g, [i * 0.1, 0.6 + i * 0.1], [0, 1], clamp)} color={ROOT} w={20} />)}
          <Seed x={540} y={760} s={0.8} rot={f * 1.5} face={f > 100 ? 'shock' : 'calm'} />
        </g>
        {f > 120 && ['?', '?', '?'].map((q, i) => <text key={i} x={[300, 760, 560][i]} y={[620, 560, 1180][i]} fontFamily="B8" fontSize={90} fill={YEL} stroke={INK} strokeWidth={6} opacity={(Math.sin(f / 5 + i) + 1) / 2}>{q}</text>)}
      </svg>
      <Pill text="no up ❌  no down ❌" x={540} y={330} at={20} bg={RED} size={44} />
      {f >= 150 && <Slam words={['TOTALLY', 'LOST']} at={150} y={1220} size={96} gap={7} />}
      <Huh mood="shocked" x={900} y={1000} h={180} at={110} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: LEAF}, tip: {C: Tip, hue: ORG}, marbles: {C: Marbles, hue: TEAL}, tilt: {C: Tilt, hue: PINK},
  auxin: {C: Auxin, hue: ORG}, root: {C: RootScene, hue: SOIL}, shoot: {C: ShootScene, hue: LEAF},
  wheel: {C: Wheel, hue: YEL}, space: {C: Space, hue: VIO}, cta: {C: CTA, hue: PINK},
};
