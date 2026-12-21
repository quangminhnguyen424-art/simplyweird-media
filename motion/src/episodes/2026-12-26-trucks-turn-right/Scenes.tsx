import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, YEL, TEAL, RED, CREAM, ORG, clamp, ease, layout, Pill, SceneMap} from '../../kit';
import timing from './timing.json';

// Things Explained format: rookie route planner at a delivery depot; Gus never turns left (three rights to reach the
// coffee machine on his left) is the running gag and the eureka.
// Facts (research.md): left turns in right-hand traffic cross the oncoming lane, so trucks idle waiting for a gap and
// risk crashes (Mental Floss); NHTSA DOT HS 811 366 (2010): 22.2% of crashes had "turning left" as the critical pre-crash
// event vs 1.2% "turning right"; UPS routing (ORION) plans mostly right turns, left turns ~10% of turns; UPS claims
// ~10 million gallons of fuel a year less and 1,100 fewer trucks (Quartz, Mental Floss). In left-hand traffic (UK)
// the right turn is the one that crosses oncoming traffic. All pictures are code; toys are the cut-outs in public/powerline/.
export const title = 'why delivery trucks avoid left turns';
export const segs = timing;

const ROAD = '#4A4A58', BLOCK = '#BFE3B4', BLOCK2 = '#9BCF8E', TRUCK = '#FF8A3D', CAR = '#3D8BFF', FLOOR = '#F3E3C6';
const sp = (f: number, at: number, d = 11) => spring({frame: f - at, fps: FPS, config: {damping: d}});
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});
const lin = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], clamp);

type P = [number, number];

/** Point, heading (deg, 0 = north) and right-lane offset along a polyline at progress t (0..1). */
const along = (pts: P[], t: number, lane = 0) => {
  const segL = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = segL.reduce((a, b) => a + b, 0);
  let d = Math.max(0, Math.min(1, t)) * total;
  let i = 0;
  while (i < segL.length - 1 && d > segL[i]) { d -= segL[i]; i++; }
  const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
  const k = segL[i] ? d / segL[i] : 0;
  const dx = (x1 - x0) / (segL[i] || 1), dy = (y1 - y0) / (segL[i] || 1);
  return {x: x0 + (x1 - x0) * k - dy * lane, y: y0 + (y1 - y0) * k + dx * lane, a: (Math.atan2(dy, dx) * 180) / Math.PI + 90};
};
const pathD = (pts: P[]) => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0]} ${p[1]}`).join(' ');

/* ---------- shared pieces ---------- */

const Toy: React.FC<{who: 'you' | 'gus'; x: number; h?: number; at?: number; bottom?: number; flip?: boolean}> = ({who, x, h = 480, at = 0, bottom = 1420, flip}) => {
  const f = useCurrentFrame();
  const s = f < at ? 0 : sp(f, at, 12);
  return <Img src={staticFile(`powerline/${who}.png`)} style={{position: 'absolute', left: x, top: bottom - h + Math.sin(f / 9) * 4, height: h, transformOrigin: '50% 100%', transform: `scale(${flip ? -s : s}, ${s})`, filter: 'drop-shadow(0 10px 0 rgba(20,20,43,0.35))'}} />;
};

const Face: React.FC<{name: string; x: number; y: number; size?: number; at?: number}> = ({name, x, y, size = 260, at = 0}) => {
  const f = useCurrentFrame();
  const s = f < at ? 0 : sp(f, at, 10);
  return (
    <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: '50%', background: CREAM, border: `8px solid ${INK}`, overflow: 'hidden', transform: `scale(${s})`, boxShadow: `0 10px 0 ${INK}`}}>
      <Img src={staticFile(`powerline/face-${name}.png`)} style={{position: 'absolute', left: '50%', top: 10, height: size * 1.05, transform: 'translateX(-50%)'}} />
    </div>
  );
};

/** Depot interior: back wall, floor line at 1220, desk and a coffee machine. */
const Depot: React.FC<{children?: React.ReactNode; dark?: boolean}> = ({children, dark}) => (
  <AbsoluteFill style={{background: dark ? 'linear-gradient(180deg,#36406B 0%,#262C4A 63%,#5A4630 63.5%,#3E3022 100%)' : 'linear-gradient(180deg,#9FD0FF 0%,#CFE6FF 63%,#C9A877 63.5%,#B08A57 100%)'}}>
    {!dark && <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 380, height: 40, background: '#7A8899', borderTop: `6px solid ${INK}`, borderBottom: `6px solid ${INK}`}} />
      {[540, 1020].map((x) => <div key={x} style={{position: 'absolute', left: x, top: 500, width: 24, height: 716, background: '#7A8899', border: `5px solid ${INK}`}} />)}
      {[640, 900].map((y) => <div key={y} style={{position: 'absolute', left: 530, top: y, width: 530, height: 22, background: '#7A8899', border: `5px solid ${INK}`}} />)}
      {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 580 + i * 145, top: 520, width: 120, height: 120, background: '#8B5A2B', border: `6px solid ${INK}`, borderRadius: 8}} />)}
      {[0, 1].map((i) => <div key={i} style={{position: 'absolute', left: 650 + i * 160, top: 780, width: 120, height: 120, background: '#A36B35', border: `6px solid ${INK}`, borderRadius: 8}} />)}
    </>}
    {children}
  </AbsoluteFill>
);

const Coffee: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
      <rect x={-90} y={-300} width={180} height={300} rx={18} fill="#5A6170" />
      <rect x={-60} y={-260} width={120} height={70} rx={10} fill="#9FE3FF" />
      <rect x={-50} y={-160} width={100} height={110} fill="#2B2340" />
      <path d="M -26 -100 L 26 -100 L 20 -50 L -20 -50 Z" fill={CREAM} />
      <rect x={-100} y={-12} width={200} height={14} rx={6} fill="#3A3F4A" />
    </g>
  </svg>
);

/** Top-down truck, pointing north at a = 0. */
const Truck: React.FC<{x: number; y: number; a: number; s?: number; blink?: 'L' | 'R' | null}> = ({x, y, a, s = 1, blink}) => {
  const f = useCurrentFrame();
  const on = blink && Math.floor(f / 8) % 2 === 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <rect x={-26} y={-60} width={52} height={120} rx={8} fill={TRUCK} />
      <rect x={-24} y={-60} width={48} height={34} rx={7} fill="#FFC08F" />
      <rect x={-18} y={-56} width={36} height={12} rx={3} fill="#9FE3FF" strokeWidth={3} />
      {on && <circle cx={blink === 'L' ? -24 : 24} cy={-58} r={9} fill={YEL} strokeWidth={3} />}
      {on && <circle cx={blink === 'L' ? -24 : 24} cy={58} r={9} fill={YEL} strokeWidth={3} />}
    </g>
  );
};
const Car: React.FC<{x: number; y: number; a: number; s?: number; c?: string}> = ({x, y, a, s = 1, c = CAR}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <rect x={-22} y={-40} width={44} height={80} rx={12} fill={c} />
    <rect x={-16} y={-22} width={32} height={20} rx={4} fill="#9FE3FF" strokeWidth={3} />
  </g>
);

/* City map: roads at x = 180/540/900 and y = 500/820/1140, 84 px wide. */
const RX = [180, 540, 900], RY = [500, 820, 1140], RW = 84;
const CityMap: React.FC<{children?: React.ReactNode; pins?: boolean}> = ({children, pins = true}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
    <rect x={0} y={380} width={1080} height={900} fill={BLOCK} />
    {Array.from({length: 18}, (_, i) => <rect key={i} x={40 + (i % 6) * 180} y={420 + Math.floor(i / 6) * 320} width={70} height={70} rx={10} fill={BLOCK2} stroke={INK} strokeWidth={4} />)}
    {RX.map((x) => <rect key={'x' + x} x={x - RW / 2} y={380} width={RW} height={900} fill={ROAD} />)}
    {RY.map((y) => <rect key={'y' + y} x={0} y={y - RW / 2} width={1080} height={RW} fill={ROAD} />)}
    {RX.map((x) => <line key={'lx' + x} x1={x} y1={380} x2={x} y2={1280} stroke={YEL} strokeWidth={4} strokeDasharray="24 20" />)}
    {RY.map((y) => <line key={'ly' + y} x1={0} y1={y} x2={1080} y2={y} stroke={YEL} strokeWidth={4} strokeDasharray="24 20" />)}
    <rect x={0} y={380} width={1080} height={900} fill="none" stroke={INK} strokeWidth={8} />
    {/* depot */}
    <rect x={60} y={1180} width={110} height={90} rx={10} fill={ORG} stroke={INK} strokeWidth={6} />
    <text x={115} y={1238} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke" fontFamily="B8" fontSize={30} textAnchor="middle">DEPOT</text>
    {pins && ([[540, 500], [900, 820], [540, 1140]] as P[]).map(([x, y], i) => (
      <g key={i} transform={`translate(${x + 56} ${y - 56})`} stroke={INK} strokeWidth={5}>
        <path d="M 0 30 C -30 -5 -22 -36 0 -36 C 22 -36 30 -5 0 30 Z" fill={RED} />
        <circle cx={0} cy={-12} r={9} fill="#fff" strokeWidth={3} />
      </g>
    ))}
    {children}
  </svg>
);

// Day-one plan: depot east, LEFT north, RIGHT east, LEFT north, LEFT west (spoken "left, right, left, left").
const P1: P[] = [[180, 1140], [540, 1140], [540, 820], [900, 820], [900, 500], [540, 500]];
// Day-three plan: clockwise loop = right turns only.
const P3: P[] = [[180, 1140], [180, 500], [900, 500], [900, 1140], [180, 1140]];

const Route: React.FC<{pts: P[]; p: number; color: string; dash?: boolean}> = ({pts, p, color, dash}) => (
  <>
    <path d={pathD(pts)} fill="none" stroke={INK} strokeWidth={22} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
    <path d={pathD(pts)} fill="none" stroke={color} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={dash ? undefined : 1} strokeDashoffset={dash ? undefined : 1 - p} />
  </>
);

const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; color?: string; w?: number; p?: number}> = ({x1, y1, x2, y2, color = RED, w = 14, p = 1}) => {
  const X = x1 + (x2 - x1) * p, Y = y1 + (y2 - y1) * p;
  const a = Math.atan2(Y - y1, X - x1);
  const h = w * 2.2;
  return (
    <g>
      <line x1={x1} y1={y1} x2={X} y2={Y} stroke={INK} strokeWidth={w + 8} strokeLinecap="round" />
      <line x1={x1} y1={y1} x2={X} y2={Y} stroke={color} strokeWidth={w} strokeLinecap="round" />
      <polygon points={`${X + Math.cos(a) * h},${Y + Math.sin(a) * h} ${X + Math.cos(a + 2.4) * h},${Y + Math.sin(a + 2.4) * h} ${X + Math.cos(a - 2.4) * h},${Y + Math.sin(a - 2.4) * h}`} fill={color} stroke={INK} strokeWidth={5} />
    </g>
  );
};
const Lbl: React.FC<{x: number; y: number; t: string; c?: string; anchor?: 'start' | 'end' | 'middle'; size?: number}> = ({x, y, t, c = '#fff', anchor = 'start', size = 40}) => (
  <text x={x} y={y} fill={c} stroke={INK} strokeWidth={8} paintOrder="stroke" fontFamily="B8" fontSize={size} textAnchor={anchor}>{t}</text>
);

/** Clock badge. */
const Clock: React.FC<{t: string; x: number; y: number; bg?: string}> = ({t, x, y, bg = CREAM}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', background: bg, border: `6px solid ${INK}`, borderRadius: 24, padding: '6px 26px', fontFamily: 'B8', fontSize: 64, color: INK, boxShadow: `0 8px 0 ${INK}`}}>{t}</div>
);

/**
 * One four-way intersection, top-down, centred at (540, 860). Right-hand traffic unless ukStyle.
 * Lanes: northbound at x = 540 + 50 (right of centre line), southbound at x = 540 - 50.
 */
const CX = 540, CY = 860, HW = 130;
const Crossroads: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
    <rect x={0} y={380} width={1080} height={940} fill={BLOCK} />
    <rect x={CX - HW} y={380} width={HW * 2} height={940} fill={ROAD} />
    <rect x={0} y={CY - HW} width={1080} height={HW * 2} fill={ROAD} />
    <line x1={CX} y1={380} x2={CX} y2={CY - HW} stroke={YEL} strokeWidth={6} strokeDasharray="30 22" />
    <line x1={CX} y1={CY + HW} x2={CX} y2={1320} stroke={YEL} strokeWidth={6} strokeDasharray="30 22" />
    <line x1={0} y1={CY} x2={CX - HW} y2={CY} stroke={YEL} strokeWidth={6} strokeDasharray="30 22" />
    <line x1={CX + HW} y1={CY} x2={1080} y2={CY} stroke={YEL} strokeWidth={6} strokeDasharray="30 22" />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={CX + 14 + i * 20} y={CY + HW + 6} width={12} height={36} fill="#fff" opacity={0.8} />)}
    <rect x={0} y={380} width={1080} height={940} fill="none" stroke={INK} strokeWidth={8} />
    {children}
  </svg>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Depot>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(${lerp(f, 0, 70, 1300, 760)} 1172)`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
          <rect x={-220} y={-260} width={330} height={240} rx={14} fill={TRUCK} />
          <path d="M 110 -200 L 200 -200 L 240 -120 L 240 -20 L 110 -20 Z" fill="#FFC08F" />
          <path d="M 130 -185 L 190 -185 L 222 -125 L 130 -125 Z" fill="#9FE3FF" />
          <circle cx={-140} cy={-10} r={44} fill={INK} /><circle cx={160} cy={-10} r={44} fill={INK} />
          <circle cx={-140} cy={-10} r={16} fill="#BBB" /><circle cx={160} cy={-10} r={16} fill="#BBB" />
        </g>
      </svg>
      <Toy who="you" x={30} h={500} at={4} bottom={1240} />
      {f > 50 && <Pill text="ROUTE PLANNER" x={540} y={1330} at={50} bg={YEL} color={INK} size={60} />}
    </Depot>
  );
};

/** Floor plan inset: Gus token goes north, then right x3 around the shelf, ending heading west at the coffee machine. */
const GUS_PATH: P[] = [[600, 1000], [600, 680], [940, 680], [940, 1000], [440, 1000]];
const FloorPlan: React.FC<{p: number; at?: number}> = ({p, at = 0}) => {
  const f = useCurrentFrame();
  const k = f < at ? 0 : sp(f, at, 12);
  const g = along(GUS_PATH, p);
  const turns = [[600, 680], [940, 680], [940, 1000]] as P[];
  const done = [0.26, 0.53, 0.79];
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, transform: `scale(${k})`, transformOrigin: '700px 840px'}}>
      <rect x={370} y={560} width={680} height={560} rx={24} fill={FLOOR} stroke={INK} strokeWidth={8} />
      <rect x={660} y={740} width={220} height={200} rx={12} fill="#A36B35" stroke={INK} strokeWidth={6} />
      <Lbl x={770} y={852} t="SHELF" anchor="middle" size={34} />
      <rect x={390} y={960} width={70} height={80} rx={10} fill="#5A6170" stroke={INK} strokeWidth={6} />
      <Lbl x={425} y={1095} t="COFFEE" anchor="middle" size={30} c={YEL} />
      <rect x={560} y={1040} width={90} height={60} rx={8} fill="#7A8899" stroke={INK} strokeWidth={5} />
      <Lbl x={605} y={1150} t="DESK" anchor="middle" size={28} />
      <path d={pathD(GUS_PATH)} fill="none" stroke={TEAL} strokeWidth={10} strokeDasharray="18 14" strokeLinejoin="round" pathLength={1} opacity={0.9} />
      {turns.map(([x, y], i) => p > done[i] && <g key={i}><circle cx={x} cy={y} r={30} fill={TEAL} stroke={INK} strokeWidth={5} /><text x={x} y={y + 13} fontFamily="B8" fontSize={36} textAnchor="middle" fill={INK}>R</text></g>)}
      <g transform={`translate(${g.x} ${g.y}) rotate(${g.a})`} stroke={INK} strokeWidth={5}>
        <circle r={34} fill="#8FD3FF" />
        <polygon points="0,-50 -16,-26 16,-26" fill={INK} />
        <text y={12} fontFamily="B8" fontSize={34} textAnchor="middle" fill={INK} stroke="none">G</text>
      </g>
    </svg>
  );
};

const GusScene: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Depot>
      <Toy who="gus" x={-30} h={560} at={4} bottom={1250} />
      <FloorPlan at={30} p={lin(f, 100, 160, 0, 1)} />
      {f > 170 && <Pill text="never turns left" x={540} y={1330} at={170} bg={INK} size={48} />}
    </Depot>
  );
};

const Job: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#FFE7A8,#FFC65C)'}}>
      <div style={{position: 'absolute', left: 140, top: 470, width: 800, height: 700, background: CREAM, border: `8px solid ${INK}`, borderRadius: 26, boxShadow: `0 12px 0 ${INK}`}}>
        {Array.from({length: 20}, (_, i) => (
          <div key={i} style={{position: 'absolute', left: 50 + (i % 5) * 145, top: 50 + Math.floor(i / 5) * 150, width: 110, height: 110, borderRadius: 16, background: TRUCK, border: `5px solid ${INK}`, transform: `scale(${sp(f, 4 + i * 2, 12)})`, fontFamily: 'B8', fontSize: 44, color: INK, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
        ))}
      </div>
      {f > 90 && <Clock t="BACK BY 5:00" x={540} y={1290} />}
    </AbsoluteFill>
  );
};

const Plan: React.FC = () => {
  const f = useCurrentFrame();
  const p = lin(f, 25, 110, 0, 1);
  const tags = [{x: 470, y: 1100, t: 'LEFT', at: 0.17}, {x: 600, y: 790, t: 'RIGHT', at: 0.45}, {x: 830, y: 790, t: 'LEFT', at: 0.66}, {x: 900, y: 450, t: 'LEFT', at: 0.9}];
  return (
    <AbsoluteFill style={{background: '#DCEFD6'}}>
      <CityMap>
        <Route pts={P1} p={p} color={RED} />
        {tags.map((g) => p > g.at && <Lbl key={g.x + '' + g.y} x={g.x} y={g.y} t={g.t} c={g.t === 'LEFT' ? '#FF9B9B' : '#9FF0E0'} anchor="middle" size={38} />)}
      </CityMap>
      <Face name="idea" x={880} y={1350} size={170} at={10} />
    </AbsoluteFill>
  );
};

/** Northbound truck waits at the centre to turn left while southbound cars stream past in the other lane. */
const Wait: React.FC = () => {
  const f = useCurrentFrame();
  const fuel = lerp(f, 30, 250, 0.9, 0.55);
  return (
    <AbsoluteFill style={{background: '#DCEFD6'}}>
      <Crossroads>
        <path d={`M ${CX + 50} ${CY - 20} Q ${CX + 50} ${CY - 50} ${CX - 40} ${CY - 50} L ${CX - HW - 60} ${CY - 50}`} fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="18 14" opacity={0.85} />
        {[0, 1, 2, 3].map((i) => {
          const y = ((f * 9 + i * 260) % 1100) + 300;
          return <Car key={i} x={CX - 50} y={y} a={180} c={[CAR, '#2EC4B6', '#B57BFF', CAR][i]} />;
        })}
        <Truck x={CX + 50} y={CY - 10} a={0} blink="L" />
        <Lbl x={CX - 70} y={440} t="ONCOMING" anchor="end" size={34} />
        <Arrow x1={CX - 90} y1={470} x2={CX - 90} y2={580} color="#9FE3FF" w={10} />
      </Crossroads>
      <div style={{position: 'absolute', left: 60, top: 1180, width: 300, background: CREAM, border: `5px solid ${INK}`, borderRadius: 18, padding: '8px 14px'}}>
        <div style={{fontFamily: 'B8', fontSize: 30, color: INK}}>FUEL</div>
        <div style={{marginTop: 4, height: 24, background: '#ddd', borderRadius: 12, border: `3px solid ${INK}`, overflow: 'hidden'}}><div style={{width: `${fuel * 100}%`, height: '100%', background: ORG}} /></div>
      </div>
      {f > 150 && <Pill text="IDLING..." x={780} y={1230} at={150} bg={RED} size={54} />}
    </AbsoluteFill>
  );
};

const Late: React.FC = () => {
  const f = useCurrentFrame();
  const mins = Math.round(lerp(f, 0, 140, 0, 72));
  const hh = 5 + Math.floor(mins / 60), mm = mins % 60;
  return (
    <Depot dark>
      <Clock t={`${hh}:${String(mm).padStart(2, '0')}`} x={540} y={560} bg={mins > 0 ? '#FFB3B3' : CREAM} />
      <Toy who="you" x={60} h={480} at={0} bottom={1250} />
      <Face name="sweat" x={760} y={900} size={240} at={20} />
      {f > 150 && <Pill text="STRIKE 1" x={540} y={1330} at={150} bg={RED} size={80} />}
    </Depot>
  );
};

const Side: React.FC = () => {
  const f = useCurrentFrame();
  const P2: P[] = [[180, 1140], [180, 980], [360, 980], [360, 660], [720, 660], [720, 500], [540, 500]];
  return (
    <AbsoluteFill style={{background: '#DCEFD6'}}>
      <CityMap>
        <path d="M 360 380 L 360 1280 M 720 380 L 720 1280 M 0 980 L 1080 980 M 0 660 L 1080 660" stroke={ROAD} strokeWidth={44} />
        <Route pts={P2} p={lin(f, 10, 120, 0, 1)} color={RED} />
        {(() => { const t = along(P2, lin(f, 10, 140, 0, 1), 12); return <Truck x={t.x} y={t.y} a={t.a} s={0.55} />; })()}
      </CityMap>
      {f > 110 && <Pill text="EVEN MORE LEFTS" x={540} y={1340} at={110} bg={RED} size={54} />}
    </AbsoluteFill>
  );
};

/** Left turn starts, an oncoming car appears and both brake; they stop with a scrape, no smash. */
const Near: React.FC = () => {
  const f = useCurrentFrame();
  const turn = lerp(f, 0, 40, 0, 0.35);
  const t = along([[CX + 50, CY + 40], [CX + 50, CY - 20], [CX - 60, CY - 60], [CX - 300, CY - 60]], turn);
  const carY = lerp(f, 20, 62, 380, CY - 120);
  const shake = f > 58 && f < 70 ? Math.sin(f * 4) * 6 : 0;
  return (
    <AbsoluteFill style={{background: '#DCEFD6'}}>
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${shake}px)`}}>
        <Crossroads>
          <Truck x={t.x} y={t.y} a={t.a} blink="L" />
          <Car x={CX - 50} y={carY} a={180} />
          {f > 60 && <path d={`M ${CX - 70} ${CY - 78} l 14 -10 l 6 14 l 14 -10`} fill="none" stroke={YEL} strokeWidth={6} />}
          {f > 40 && f < 70 && <Lbl x={CX - 200} y={CY - 230} t="SCREECH" c={YEL} anchor="middle" size={46} />}
        </Crossroads>
      </div>
      {f > 100 && <Pill text="STRIKE 2" x={540} y={1340} at={100} bg={RED} size={80} />}
    </AbsoluteFill>
  );
};

const Stats: React.FC = () => {
  const f = useCurrentFrame();
  const L = lerp(f, 40, 110, 0, 22.2), R = lerp(f, 150, 190, 0, 1.2);
  const H = 700 / 25;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#26304F,#1A2038)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <line x1={120} y1={1220} x2={960} y2={1220} stroke="#fff" strokeWidth={8} />
        <rect x={220} y={1220 - L * H} width={240} height={L * H} fill={RED} stroke={INK} strokeWidth={6} />
        <rect x={620} y={1220 - R * H} width={240} height={Math.max(R * H, 0)} fill={TEAL} stroke={INK} strokeWidth={6} />
        <Lbl x={340} y={1200 - L * H} t={`${L.toFixed(1)}%`} anchor="middle" size={64} />
        {f > 150 && <Lbl x={740} y={1190 - R * H} t={`${R.toFixed(1)}%`} anchor="middle" size={64} />}
        <Lbl x={340} y={1290} t="TURNING LEFT" anchor="middle" size={40} c="#FF9B9B" />
        {f > 140 && <Lbl x={740} y={1290} t="TURNING RIGHT" anchor="middle" size={40} c="#9FF0E0" />}
      </svg>
      <Pill text="US crash study, 2010" x={540} y={470} at={10} bg={CREAM} color={INK} size={44} />
    </AbsoluteFill>
  );
};

const Back: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Depot>
      <Toy who="gus" x={-30} h={560} at={0} bottom={1250} />
      <FloorPlan p={lin(f, 70, 140, 0, 0.79)} />
      {f > 140 && <Pill text="now facing LEFT" x={540} y={1330} at={140} bg={TEAL} color={INK} size={52} />}
    </Depot>
  );
};

/** Three right turns around the block = a left turn, with no waiting against oncoming traffic. */
const Eureka: React.FC = () => {
  const f = useCurrentFrame();
  const loop: P[] = [[540, 1140], [540, 820], [900, 820], [900, 1140], [180, 1140]];
  const p = lin(f, 10, 110, 0, 1);
  const t = along(loop, p, 22);
  return (
    <AbsoluteFill style={{background: '#DCEFD6'}}>
      <CityMap pins={false}>
        <path d={`M 540 1240 L 540 1150 Q 540 1110 500 1110 L 300 1110`} fill="none" stroke={RED} strokeWidth={10} strokeDasharray="16 14" opacity={0.6} />
        <Route pts={[[540, 1280], ...loop]} p={p} color={TEAL} />
        <Truck x={t.x} y={t.y} a={t.a} s={0.6} blink={p > 0.05 && p < 0.97 ? 'R' : null} />
      </CityMap>
      <Pill text="3 RIGHTS = 1 LEFT" x={540} y={1340} at={20} bg={TEAL} color={INK} size={64} />
    </AbsoluteFill>
  );
};

const Ups: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#FFE7A8,#FFC65C)'}}>
      <Pill text="UPS route software" x={540} y={470} at={6} bg={INK} size={54} />
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 10}, (_, i) => {
          const x = 160 + (i % 5) * 190, y = 720 + Math.floor(i / 5) * 290;
          const left = i === 7;
          const s = sp(f, 40 + i * 8, 12);
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
              <circle r={80} fill={left ? RED : TEAL} stroke={INK} strokeWidth={7} />
              <path d={left ? 'M 20 40 L 20 -10 Q 20 -30 0 -30 L -30 -30' : 'M -20 40 L -20 -10 Q -20 -30 0 -30 L 30 -30'} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" />
              <polygon points={left ? '-48,-30 -26,-46 -26,-14' : '48,-30 26,-46 26,-14'} fill={INK} />
            </g>
          );
        })}
      </svg>
      {f > 150 && <Pill text="left turns: ~10%" x={540} y={1300} at={150} bg={RED} size={58} />}
    </AbsoluteFill>
  );
};

const Longer: React.FC = () => {
  const f = useCurrentFrame();
  const short: P[] = [[180, 1140], [540, 1140], [540, 820], [900, 820], [900, 500], [540, 500]];
  return (
    <AbsoluteFill style={{background: '#DCEFD6'}}>
      <CityMap>
        <Route pts={short} p={1} color={RED} />
        <Route pts={P3} p={lin(f, 20, 110, 0, 1)} color={TEAL} />
        {[[540, 1140], [900, 820], [900, 500]].map(([x, y], i) => f > 30 && <g key={i} transform={`translate(${x - 54} ${y - 54})`}><rect x={-50} y={-24} width={100} height={48} rx={14} fill="#FFB3B3" stroke={INK} strokeWidth={5} /><text y={12} fontFamily="B8" fontSize={30} textAnchor="middle" fill={INK}>WAIT</text></g>)}
      </CityMap>
      <Pill text="a bit longer" x={290} y={1340} at={60} bg={TEAL} color={INK} size={44} />
      <Pill text="less sitting still" x={780} y={1340} at={110} bg={CREAM} color={INK} size={44} />
    </AbsoluteFill>
  );
};

const Numbers: React.FC = () => {
  const f = useCurrentFrame();
  const gal = Math.round(lerp(f, 30, 110, 0, 10));
  const trucks = Math.round(lerp(f, 150, 210, 0, 1100));
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#2EC4B6,#127A72)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 10}, (_, i) => (
          <g key={i} transform={`translate(${130 + (i % 5) * 205} ${560 + Math.floor(i / 5) * 190}) scale(${i < gal ? 1 : 0})`} stroke={INK} strokeWidth={6}>
            <rect x={-55} y={-70} width={110} height={140} rx={14} fill={RED} />
            <rect x={-20} y={-88} width={40} height={20} rx={4} fill={RED} />
            <line x1={-55} y1={-20} x2={55} y2={-20} /><line x1={-55} y1={30} x2={55} y2={30} />
          </g>
        ))}
      </svg>
      <div style={{position: 'absolute', top: 960, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 64, color: '#fff', textShadow: `0 6px 0 ${INK}`}}>{gal} MILLION GALLONS / YEAR</div>
      {f > 140 && <div style={{position: 'absolute', top: 1090, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 72, color: YEL, textShadow: `0 6px 0 ${INK}`}}>{trucks.toLocaleString('en-US')} FEWER TRUCKS</div>}
      <Pill text="UPS says" x={540} y={1290} at={20} bg={CREAM} color={INK} size={42} />
    </AbsoluteFill>
  );
};

/** Two mini crossroads: US (keep right, the left turn crosses) and UK (keep left, the right turn crosses). */
const Mini: React.FC<{ox: number; uk?: boolean; at: number}> = ({ox, uk, at}) => {
  const f = useCurrentFrame();
  const s = f < at ? 0 : sp(f, at, 12);
  const cx = ox, cy = 860, hw = 90, lane = uk ? -34 : 34;
  const p = lerp(f, at + 30, at + 80, 0, 1);
  const turnTo = uk ? 1 : -1;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`}>
      <rect x={cx - 230} y={cy - 330} width={460} height={660} rx={20} fill={BLOCK} stroke={INK} strokeWidth={6} />
      <rect x={cx - hw} y={cy - 330} width={hw * 2} height={660} fill={ROAD} />
      <rect x={cx - 230} y={cy - hw} width={460} height={hw * 2} fill={ROAD} />
      <line x1={cx} y1={cy - 330} x2={cx} y2={cy - hw} stroke={YEL} strokeWidth={5} strokeDasharray="20 14" />
      <line x1={cx} y1={cy + hw} x2={cx} y2={cy + 330} stroke={YEL} strokeWidth={5} strokeDasharray="20 14" />
      <Car x={cx - lane} y={cy - 220} a={180} s={0.8} />
      <path d={`M ${cx + lane} ${cy + 200} L ${cx + lane} ${cy} Q ${cx + lane} ${cy - 30} ${cx + turnTo * 60} ${cy - 30} L ${cx + turnTo * 220} ${cy - 30}`} fill="none" stroke={INK} strokeWidth={22} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} strokeLinecap="round" />
      <path d={`M ${cx + lane} ${cy + 200} L ${cx + lane} ${cy} Q ${cx + lane} ${cy - 30} ${cx + turnTo * 60} ${cy - 30} L ${cx + turnTo * 220} ${cy - 30}`} fill="none" stroke={RED} strokeWidth={12} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} strokeLinecap="round" />
      <Truck x={cx + lane} y={cy + 220} a={0} s={0.7} />
    </g>
  );
};
const Flip: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#9FD0FF,#5AA8F0)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <Mini ox={285} at={10} />
        <Mini ox={795} uk at={80} />
        {f > 10 && <Lbl x={285} y={480} t="DRIVE RIGHT" anchor="middle" size={40} />}
        {f > 80 && <Lbl x={795} y={480} t="DRIVE LEFT (UK)" anchor="middle" size={40} c={YEL} />}
        {f > 60 && <Lbl x={285} y={1260} t="LEFT crosses" anchor="middle" size={40} c="#FF9B9B" />}
        {f > 130 && <Lbl x={795} y={1260} t="RIGHT crosses" anchor="middle" size={40} c="#FF9B9B" />}
      </svg>
    </AbsoluteFill>
  );
};

const Day3: React.FC = () => {
  const f = useCurrentFrame();
  const p = lin(f, 10, 100, 0, 1);
  const t = along(P3, p, 22);
  return (
    <AbsoluteFill style={{background: '#DCEFD6'}}>
      <CityMap>
        <Route pts={P3} p={p} color={TEAL} />
        <Truck x={t.x} y={t.y} a={t.a} s={0.6} />
      </CityMap>
      {f > 95 && <Clock t="4:30" x={290} y={1350} bg="#B9F5E9" />}
      {f > 105 && <Pill text="SAVED" x={760} y={1350} at={105} bg={TEAL} color={INK} size={62} />}
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Depot>
      <Coffee x={940} y={1222} s={1.0} />
      <Toy who="gus" x={560} h={470} at={0} bottom={1250} flip />
      <Toy who="you" x={30} h={500} at={0} bottom={1250} />
      {f > 60 && <Face name="laugh" x={760} y={620} size={200} at={60} />}
      {[0, 1, 2].map((i) => f > 66 + i * 16 && <Pill key={i} text="RIGHT" x={260 + i * 280} y={1340} at={66 + i * 16} bg={TEAL} color={INK} size={50} />)}
    </Depot>
  );
};

/* ---------- overlay: pinned WHY title + ON TIME meter ---------- */

const ONTIME: Record<string, number> = {hook: 0.8, gus: 0.8, job: 0.8, plan: 0.9, wait: 0.5, late: 0.1, side: 0.4, near: 0.05, stats: 0.05, back: 0.2, eureka: 0.6, ups: 0.7, longer: 0.8, numbers: 0.85, flip: 0.85, day3: 1, end: 1};

export const Overlay: React.FC = () => {
  const f = useCurrentFrame();
  const {starts, lens} = layout(timing);
  let i = starts.findIndex((s, k) => f >= s && f < s + lens[k]);
  if (i < 0) i = f < starts[0] ? 0 : starts.length - 1;
  const id = timing[i].id, prev = i > 0 ? timing[i - 1].id : id;
  const v = interpolate(f - starts[i], [0, 25], [ONTIME[prev], ONTIME[id]], {...clamp, easing: ease});
  const col = v < 0.3 ? RED : v < 0.6 ? ORG : TEAL;
  return (
    <>
      <div style={{position: 'absolute', top: 80, left: 40, right: 40, textAlign: 'center', fontFamily: 'B8', fontSize: 64, lineHeight: 1.05, color: '#fff', textShadow: `0 6px 0 ${INK}, 4px 4px 0 ${INK}, -4px 4px 0 ${INK}`}}>
        WHY TRUCKS HATE <span style={{color: YEL}}>LEFT TURNS</span>
      </div>
      <div style={{position: 'absolute', top: 250, right: 50, width: 300, background: CREAM, border: `5px solid ${INK}`, borderRadius: 22, padding: '10px 16px', boxShadow: `0 6px 0 ${INK}`}}>
        <div style={{fontFamily: 'B8', fontSize: 30, color: INK, display: 'flex', justifyContent: 'space-between'}}><span>ON TIME</span><span style={{color: col}}>{Math.round(v * 100)}%</span></div>
        <div style={{marginTop: 6, height: 22, background: '#ddd', borderRadius: 11, border: `3px solid ${INK}`, overflow: 'hidden'}}>
          <div style={{width: `${v * 100}%`, height: '100%', background: col}} />
        </div>
      </div>
    </>
  );
};

export const scenes: SceneMap = {
  hook: {hue: YEL, C: Hook},
  gus: {hue: TEAL, C: GusScene},
  job: {hue: ORG, C: Job},
  plan: {hue: YEL, C: Plan},
  wait: {hue: RED, C: Wait},
  late: {hue: RED, C: Late},
  side: {hue: ORG, C: Side},
  near: {hue: RED, C: Near},
  stats: {hue: RED, C: Stats},
  back: {hue: TEAL, C: Back},
  eureka: {hue: TEAL, C: Eureka},
  ups: {hue: YEL, C: Ups},
  longer: {hue: TEAL, C: Longer},
  numbers: {hue: TEAL, C: Numbers},
  flip: {hue: ORG, C: Flip},
  day3: {hue: TEAL, C: Day3},
  end: {hue: YEL, C: End},
};
