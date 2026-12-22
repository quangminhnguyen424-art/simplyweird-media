import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, YEL, TEAL, RED, CREAM, ORG, clamp, ease, layout, Pill, SceneMap} from '../../kit';
import timing from './timing.json';

// Things Explained format: rookie escalator installer before a mall opening; Gus sweeps everything with the same broom
// (running gag, and his bristles are the eureka). Facts (research.md): the steps move past a fixed side panel (skirt)
// with a small running gap; California/LA code: at most 3/16 in (4.8 mm) per side, 1/4 in (6.3 mm) both sides together;
// soft shoes rubbing the fixed skirt can be drawn into the gap; CPSC (May 2008): 77 entrapments known since Jan 2006,
// nearly all soft-sided flexible clogs and slides; skirt deflector brushes guide feet away from the step-to-skirt gap
// (Schindler via Jalopnik); CPSC tip: stand in the centre of the step, avoid the sides. Escalator incline 30 degrees.
// All pictures are code; toys are the cut-outs in public/powerline/.
export const title = 'why escalators have brushes';
export const segs = timing;

const FLOOR = '#D9C3A0', WALL = '#F6E7CF', STEEL = '#B9C3CF', STEEL2 = '#8E99A8', STEP = '#6E7784', BRUSH = '#2E2A3A', CLOG = '#FF6FA8';
const sp = (f: number, at: number, d = 11) => spring({frame: f - at, fps: FPS, config: {damping: d}});
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});
const lin = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], clamp);
const T30 = Math.tan(Math.PI / 6);

/* ---------- shared pieces ---------- */

const Toy: React.FC<{who: 'you' | 'gus'; x: number; h?: number; at?: number; bottom?: number; flip?: boolean}> = ({who, x, h = 480, at = 0, bottom = 1420, flip}) => {
  const f = useCurrentFrame();
  const s = f < at ? 0 : sp(f, at, 12);
  return <Img src={staticFile(`powerline/${who}.png`)} style={{position: 'absolute', left: x, top: bottom - h + Math.sin(f / 9) * 4, height: h, transformOrigin: '50% 100%', transform: `scale(${flip ? -s : s}, ${s})`, filter: 'drop-shadow(0 10px 0 rgba(20,20,43,0.35))'}} />;
};

const Face: React.FC<{name: string; x: number; y: number; size?: number; at?: number}> = ({name, x, y, size = 240, at = 0}) => {
  const f = useCurrentFrame();
  const s = f < at ? 0 : sp(f, at, 10);
  return (
    <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: '50%', background: CREAM, border: `8px solid ${INK}`, overflow: 'hidden', transform: `scale(${s})`, boxShadow: `0 10px 0 ${INK}`}}>
      <Img src={staticFile(`powerline/face-${name}.png`)} style={{position: 'absolute', left: '50%', top: 10, height: size * 1.05, transform: 'translateX(-50%)'}} />
    </div>
  );
};

const Lbl: React.FC<{x: number; y: number; t: string; c?: string; anchor?: 'start' | 'end' | 'middle'; size?: number}> = ({x, y, t, c = '#fff', anchor = 'middle', size = 40}) => (
  <text x={x} y={y} fill={c} stroke={INK} strokeWidth={8} paintOrder="stroke" fontFamily="B8" fontSize={size} textAnchor={anchor}>{t}</text>
);

const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; color?: string; w?: number; p?: number}> = ({x1, y1, x2, y2, color = RED, w = 14, p = 1}) => {
  if (p <= 0) return null;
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

const Badge: React.FC<{t: string; x: number; y: number; bg?: string; at?: number; size?: number}> = ({t, x, y, bg = CREAM, at = 0, size = 60}) => {
  const f = useCurrentFrame();
  const s = f < at ? 0 : sp(f, at, 10);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`, background: bg, border: `6px solid ${INK}`, borderRadius: 24, padding: '6px 26px', fontFamily: 'B8', fontSize: size, color: INK, boxShadow: `0 8px 0 ${INK}`, whiteSpace: 'nowrap'}}>{t}</div>;
};

/** Mall interior: wall, upper floor balcony on the right, tiled floor from y = 1220. */
const Mall: React.FC<{children?: React.ReactNode; dark?: boolean}> = ({children, dark}) => (
  <AbsoluteFill style={{background: dark ? 'linear-gradient(180deg,#2E3458 0%,#262B48 63.5%,#4A3D33 63.5%,#3A2F27 100%)' : `linear-gradient(180deg,#BFE3FF 0%,${WALL} 40%,${WALL} 63.5%,${FLOOR} 63.5%,#C8AE86 100%)`}}>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: 7}, (_, i) => <line key={i} x1={i * 180 - 60} y1={1220} x2={i * 240 - 300} y2={1920} stroke={dark ? '#2F2620' : '#B79C74'} strokeWidth={4} />)}
      {[1300, 1420, 1560, 1730].map((y) => <line key={y} x1={0} y1={y} x2={1080} y2={y} stroke={dark ? '#2F2620' : '#B79C74'} strokeWidth={4} />)}
    </svg>
    {children}
  </AbsoluteFill>
);

/**
 * Side view of a 30-degree escalator. Bottom landing at (BX, BY), top landing at (TX, TY).
 * Steps move up (phase from frame unless stopped); brushes = dark bristle strip along the skirt.
 */
const BX = 170, BY = 1220, TX = 900, TY = BY - (900 - 170) * T30;
const Escalator: React.FC<{brush?: number; stopped?: boolean; children?: React.ReactNode; dark?: boolean}> = ({brush = 1, stopped, children, dark}) => {
  const f = useCurrentFrame();
  const d = 56, h = d * T30;
  const ph = stopped ? 0 : (f * 1.4) % d;
  const steps: string[] = [];
  for (let k = -1; k < (TX - BX) / d + 1; k++) {
    const x = BX + k * d + ph, y = BY - (k * d + ph) * T30;
    steps.push(`M ${x} ${y} L ${x + d} ${y} L ${x + d} ${y - h}`);
  }
  // brush length along the incline 0..1
  const bx2 = BX + (TX - BX) * brush, by2 = BY - (bx2 - BX) * T30;
  const bristles = [];
  for (let x = BX + 10; x < bx2 - 4; x += 9) bristles.push(<line key={x} x1={x} y1={BY - (x - BX) * T30 - 30} x2={x + 5} y2={BY - (x - BX) * T30 - 52} stroke={BRUSH} strokeWidth={4} />);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <defs><clipPath id="escClip"><polygon points={`${BX - 20},${BY + 2} ${TX + 20},${TY - 4} ${TX + 20},${TY - 120} ${BX - 20},${BY - 120}`} /></clipPath></defs>
      {/* upper floor slab */}
      <rect x={TX - 6} y={TY} width={1100 - TX} height={60} fill={dark ? '#5A5470' : '#E8D2AE'} stroke={INK} strokeWidth={7} />
      <rect x={TX + 40} y={TY + 60} width={36} height={BY - TY - 60} fill={dark ? '#4A4560' : '#D7C09A'} stroke={INK} strokeWidth={6} />
      {/* truss */}
      <polygon points={`${BX - 60},${BY} ${TX},${TY} ${TX},${TY + 70} ${BX + 60},${BY}`} fill={dark ? '#4B5266' : STEEL2} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {/* steps */}
      <g clipPath="url(#escClip)">
        <path d={steps.join(' ')} transform={`translate(0 ${-h + 4})`} fill="none" stroke={dark ? '#9AA3B4' : STEP} strokeWidth={9} strokeLinejoin="round" />
      </g>
      {/* skirt panel */}
      <polygon points={`${BX - 40},${BY} ${TX + 10},${TY - 6} ${TX + 10},${TY + 22} ${BX + 10},${BY + 4}`} fill={dark ? '#6B7385' : STEEL} stroke={INK} strokeWidth={6} />
      {bristles}
      {/* glass balustrade + handrail */}
      <polygon points={`${BX - 40},${BY - 40} ${TX + 10},${TY - 46} ${TX + 10},${TY - 210} ${BX - 40},${BY - 204}`} fill="#BFE8FF" opacity={0.35} stroke={INK} strokeWidth={5} />
      <path d={`M ${BX - 90} ${BY - 170} L ${BX - 40} ${BY - 204} L ${TX + 10} ${TY - 210} L ${TX + 70} ${TY - 210}`} fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
      {children}
    </svg>
  );
};
/** Point on the step line at fraction t (0 bottom, 1 top). */
const onStep = (t: number) => ({x: BX + (TX - BX) * t, y: BY - (TX - BX) * t * T30});

/**
 * Top view of one step between the two skirt panels. Step tread x 250..830, skirt panels outside.
 * gap = px of black slit per side; skirt bolts scroll down (the step moves up relative to the skirt).
 */
const TOP = 420, BOT = 1360;
const TopView: React.FC<{gap?: number; brush?: number; stopped?: boolean; children?: React.ReactNode; zone?: boolean}> = ({gap = 14, brush = 0, stopped, children, zone}) => {
  const f = useCurrentFrame();
  const L = 250, R = 830;
  const scroll = stopped ? 0 : (f * 6) % 120;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={TOP} width={1080} height={BOT - TOP} fill="#C9B08A" />
      {/* tread with cleats */}
      <rect x={L} y={TOP} width={R - L} height={BOT - TOP} fill={STEP} />
      {Array.from({length: 29}, (_, i) => <line key={i} x1={L + 10 + i * 20} y1={TOP} x2={L + 10 + i * 20} y2={BOT} stroke="#565E6A" strokeWidth={8} />)}
      {zone && <>
        <rect x={L} y={TOP} width={90} height={BOT - TOP} fill={RED} opacity={0.45} />
        <rect x={R - 90} y={TOP} width={90} height={BOT - TOP} fill={RED} opacity={0.45} />
        <rect x={L + 90} y={TOP} width={R - L - 180} height={BOT - TOP} fill={TEAL} opacity={0.3} />
      </>}
      {/* gaps */}
      <rect x={L - gap} y={TOP} width={gap} height={BOT - TOP} fill="#0B0A14" />
      <rect x={R} y={TOP} width={gap} height={BOT - TOP} fill="#0B0A14" />
      {/* skirt panels */}
      {[[60, L - gap], [R + gap, 1020]].map(([a, b], k) => (
        <g key={k}>
          <rect x={a} y={TOP} width={b - a} height={BOT - TOP} fill={STEEL} stroke={INK} strokeWidth={6} />
          {Array.from({length: 10}, (_, i) => <circle key={i} cx={(a + b) / 2} cy={TOP - 120 + i * 120 + scroll} r={10} fill={STEEL2} stroke={INK} strokeWidth={3} />)}
        </g>
      ))}
      {/* brushes: bristles from each skirt over the step edge */}
      {brush > 0 && [0, 1].map((k) => (
        <g key={k}>
          <rect x={k ? R + gap : L - gap - 34} y={TOP} width={34} height={BOT - TOP} fill="#3D3850" stroke={INK} strokeWidth={5} />
          {Array.from({length: 60}, (_, i) => {
            const y = TOP + 8 + i * 15.5;
            const x0 = k ? R + gap : L - gap;
            const len = 76 * brush;
            return <line key={i} x1={x0} y1={y} x2={k ? x0 - len : x0 + len} y2={y + 4} stroke={BRUSH} strokeWidth={5} strokeLinecap="round" />;
          })}
        </g>
      ))}
      {children}
    </svg>
  );
};

/** Clog from above, centred at (x, y), toe pointing up. squash = toe pulled sideways into the left gap. */
const ClogTop: React.FC<{x: number; y: number; s?: number; bite?: boolean; rot?: number}> = ({x, y, s = 1, bite, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
    <path d="M -70 140 C -95 40 -90 -120 -40 -170 C -10 -195 30 -190 55 -160 C 95 -110 90 40 70 140 C 40 170 -40 170 -70 140 Z" fill={CLOG} />
    {[[-30, -110], [10, -125], [40, -95], [-40, -60], [0, -70], [40, -40]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={9} fill="#C23D7A" strokeWidth={3} />)}
    <path d="M -60 -10 C -30 -40 40 -40 64 -10 L 60 110 C 20 130 -30 130 -60 110 Z" fill="#FFB3D0" strokeWidth={5} />
    {bite && <path d="M -88 -40 L -60 -30 L -86 -10 L -58 0 L -84 20 L -60 30 L -82 50" fill="none" stroke={INK} strokeWidth={6} />}
  </g>
);

/** Little side-view rider: legs + clogs, body, phone. x,y = feet position. */
const Rider: React.FC<{x: number; y: number; s?: number; phone?: boolean; c?: string}> = ({x, y, s = 1, phone, c = TEAL}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <rect x={-22} y={-110} width={18} height={100} rx={8} fill="#3B4A78" />
    <rect x={2} y={-110} width={18} height={100} rx={8} fill="#3B4A78" />
    <path d="M -34 -4 L -4 -4 L -4 -18 L -30 -18 Z" fill={CLOG} strokeWidth={4} />
    <path d="M -2 -4 L 30 -4 L 26 -18 L 0 -18 Z" fill={CLOG} strokeWidth={4} />
    <rect x={-34} y={-220} width={68} height={120} rx={26} fill={c} />
    <circle cx={0} cy={-262} r={40} fill="#FFD3A8" />
    {phone && <rect x={18} y={-210} width={24} height={40} rx={5} fill="#222" />}
    {phone && <circle cx={30} cy={-190} r={18} fill="#9FE3FF" opacity={0.5} stroke="none" />}
  </g>
);

const Broom: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
    <rect x={-8} y={-420} width={16} height={380} rx={6} fill="#B5773B" />
    <path d="M -60 -40 L 60 -40 L 80 40 L -80 40 Z" fill="#E8C35A" />
    {Array.from({length: 9}, (_, i) => <line key={i} x1={-64 + i * 16} y1={-30} x2={-76 + i * 19} y2={38} stroke="#A9832B" strokeWidth={4} />)}
  </g>
);

const Dust: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 16}) => (
  <g opacity={0.85}>
    <circle cx={x} cy={y} r={r} fill="#A99E93" stroke={INK} strokeWidth={4} />
    <circle cx={x + r * 0.9} cy={y + 4} r={r * 0.6} fill="#BDB2A6" stroke={INK} strokeWidth={4} />
  </g>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Mall>
      <Escalator />
      <div style={{position: 'absolute', left: 120, top: 420, transform: `rotate(-4deg) scale(${sp(f, 6)})`, background: RED, color: '#fff', border: `6px solid ${INK}`, borderRadius: 18, padding: '8px 26px', fontFamily: 'B8', fontSize: 52, boxShadow: `0 8px 0 ${INK}`}}>GRAND OPENING: MONDAY</div>
      <Toy who="you" x={600} h={470} at={4} />
    </Mall>
  );
};

const GusScene: React.FC = () => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 5) * 16;
  return (
    <Mall>
      <Toy who="gus" x={340} h={520} at={0} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <Broom x={720 + sw * 2} y={1400} a={-18 + sw} />
        {f < 60 && <Dust x={840 + f * 2} y={1405} />}
        {f > 30 && <Dust x={300 - (f - 30) * 3} y={1410} r={12} />}
      </svg>
      <Badge t="SWEEPS EVERYTHING" x={540} y={520} bg={YEL} at={20} size={54} />
    </Mall>
  );
};

const Job: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Mall>
      <Escalator />
      <div style={{position: 'absolute', left: 140, top: 430, width: 380, transform: `rotate(-3deg) scale(${sp(f, 4)})`, background: '#fff', border: `7px solid ${INK}`, borderRadius: 20, padding: '20px 24px', boxShadow: `0 10px 0 ${INK}`, fontFamily: 'B8', color: INK}}>
        <div style={{fontSize: 40, color: TEAL}}>INSPECTION</div>
        <div style={{fontSize: 60}}>FRIDAY</div>
      </div>
      {f > 96 && <div style={{position: 'absolute', left: 560, top: 540, transform: `rotate(6deg) scale(${sp(f, 96, 8)})`, background: RED, color: '#fff', border: `7px solid ${INK}`, borderRadius: 18, padding: '8px 24px', fontFamily: 'B8', fontSize: 50, boxShadow: `0 8px 0 ${INK}`}}>FAIL = CLOSED</div>}
      <Toy who="you" x={620} h={440} at={0} />
      <Face name="worried" x={210} y={1180} size={200} at={100} />
    </Mall>
  );
};

/** Close side view of the skirt with the brush strip; the strip is pulled off. */
const BrushScene: React.FC = () => {
  const f = useCurrentFrame();
  const off = lerp(f, 108, 128, 0, 1);
  return (
    <Mall>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform="translate(540 860) rotate(-30)">
          {/* steps behind the skirt top edge */}
          {Array.from({length: 9}, (_, i) => <rect key={i} x={-620 + i * 140} y={-150} width={140} height={60} fill={STEP} stroke={INK} strokeWidth={5} />)}
          <rect x={-640} y={-90} width={1280} height={220} fill={STEEL} stroke={INK} strokeWidth={8} />
          {Array.from({length: 7}, (_, i) => <circle key={i} cx={-540 + i * 180} cy={60} r={12} fill={STEEL2} stroke={INK} strokeWidth={4} />)}
          <g transform={`translate(${off * 120} ${-off * 520}) rotate(${off * -25})`} opacity={1 - off * 0.2}>
            <rect x={-640} y={-70} width={1280} height={34} fill="#3D3850" stroke={INK} strokeWidth={5} />
            {Array.from({length: 120}, (_, i) => <line key={i} x1={-636 + i * 10.6} y1={-72} x2={-632 + i * 10.6} y2={-118} stroke={BRUSH} strokeWidth={5} strokeLinecap="round" />)}
          </g>
        </g>
      </svg>
      <Badge t="FOR CLEANING SHOES?" x={540} y={470} bg={CREAM} at={40} size={52} />
      {f > 120 && <Badge t="SLEEK." x={830} y={1310} bg={TEAL} at={130} size={60} />}
      <Toy who="you" x={60} h={400} at={0} />
    </Mall>
  );
};

const Ride: React.FC = () => {
  const f = useCurrentFrame();
  const t = lin(f, 0, 140, 0.18, 0.42);
  const p = onStep(t);
  return (
    <Mall>
      <Escalator brush={0}>
        <Rider x={p.x} y={p.y - 4} s={1.05} />
        {f > 50 && <circle cx={p.x - 4} cy={p.y - 12} r={58} fill="none" stroke={RED} strokeWidth={9} strokeDasharray="18 12" />}
      </Escalator>
      {f > 60 && <Pill text="RIGHT AT THE EDGE" x={540} y={1340} at={60} bg={RED} size={54} />}
    </Mall>
  );
};

const Gap: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = lerp(f, 150, 200, 1, 1);
  return (
    <AbsoluteFill style={{background: '#C9B08A'}}>
      <TopView gap={16}>
        {f > 20 && <Arrow x1={540} y1={1150} x2={540} y2={760} color={TEAL} w={22} p={lerp(f, 20, 45, 0, 1)} />}
        {f > 20 && <Lbl x={540} y={1230} t="STEP MOVES" size={54} />}
        {f > 70 && <Lbl x={150} y={560} t="SKIRT" size={46} />}
        {f > 70 && <Lbl x={150} y={615} t="STAYS" size={46} c={YEL} />}
        {f > 150 && <g transform={`scale(${zoom})`}>
          <rect x={200} y={880} width={110} height={180} fill="none" stroke={YEL} strokeWidth={10} rx={16} />
        </g>}
      </TopView>
      {f > 150 && (
        <div style={{position: 'absolute', left: 380, top: 860, width: 560, transform: `scale(${sp(f, 150)})`, background: CREAM, border: `7px solid ${INK}`, borderRadius: 26, padding: '20px 26px', boxShadow: `0 10px 0 ${INK}`}}>
          <svg width={500} height={170}>
            <rect x={20} y={20} width={150} height={130} fill={STEEL} stroke={INK} strokeWidth={5} />
            <rect x={170} y={20} width={20} height={130} fill="#0B0A14" />
            <rect x={190} y={20} width={140} height={130} fill={STEP} stroke={INK} strokeWidth={5} />
            <circle cx={420} cy={85} r={42} fill={YEL} stroke={INK} strokeWidth={6} />
            <circle cx={420} cy={85} r={10} fill={INK} />
          </svg>
          <div style={{fontFamily: 'B8', fontSize: 40, color: INK, textAlign: 'center'}}>GAP vs PENCIL</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const Pull: React.FC = () => {
  const f = useCurrentFrame();
  const drift = lerp(f, 0, 60, 440, 368);
  const pull = lerp(f, 110, 200, 0, 1);
  return (
    <AbsoluteFill style={{background: '#C9B08A'}}>
      <TopView gap={16}>
        <ClogTop x={drift - pull * 8} y={880} s={1.25} rot={-pull * 6} />
        {pull > 0 && <path d={`M 236 760 L 262 740 L 262 ${740 + 260 * pull} L 236 ${780 + 220 * pull} Z`} fill={CLOG} stroke={INK} strokeWidth={5} />}
        {f > 60 && <Arrow x1={170} y1={700} x2={170} y2={980} color={RED} w={16} p={lerp(f, 60, 85, 0, 1)} />}
        {f > 60 && <Lbl x={170} y={1060} t="RUB" size={50} c={YEL} />}
        {f > 60 && <Arrow x1={560} y1={1200} x2={560} y2={980} color={TEAL} w={16} p={lerp(f, 60, 85, 0, 1)} />}
        {f > 110 && <Lbl x={560} y={1290} t="DRAGGED IN" size={58} c={RED} />}
      </TopView>
    </AbsoluteFill>
  );
};

const Stop: React.FC = () => {
  const f = useCurrentFrame();
  const flash = f < 30 && Math.floor(f / 5) % 2 === 0;
  return (
    <AbsoluteFill style={{background: flash ? '#FF9A9A' : '#C9B08A'}}>
      <TopView gap={16} stopped>
        <ClogTop x={368} y={880} s={1.25} bite />
      </TopView>
      <div style={{position: 'absolute', left: 540, top: 560, transform: `translate(-50%,-50%) scale(${sp(f, 0, 8)})`, width: 220, height: 220, borderRadius: '50%', background: RED, border: `10px solid ${INK}`, boxShadow: `0 12px 0 ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'B8', fontSize: 58, color: '#fff'}}>STOP</div>
      {f > 50 && <Badge t="FOOT OK... THIS TIME" x={540} y={1300} bg={YEL} at={50} size={52} />}
    </AbsoluteFill>
  );
};

const Real: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(lin(f, 100, 220, 0, 77));
  return (
    <AbsoluteFill style={{background: CREAM}}>
      <Badge t="2006 → MID 2008" x={540} y={470} bg={YEL} at={10} size={54} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: 77}, (_, i) => {
          const x = 150 + (i % 11) * 78, y = 600 + Math.floor(i / 11) * 80;
          return i < n ? <g key={i}><ClogTop x={x} y={y} s={0.24} /></g> : <circle key={i} cx={x} cy={y} r={6} fill="#ddd" />;
        })}
      </svg>
      <div style={{position: 'absolute', top: 1110, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 88, color: RED, textShadow: `0 6px 0 ${INK}`}}>{n} ENTRAPMENTS</div>
      {f > 260 && <Badge t="NEARLY ALL: SOFT CLOGS & SLIDES" x={540} y={1320} bg={CLOG} at={260} size={44} />}
    </AbsoluteFill>
  );
};

const Try2: React.FC = () => {
  const f = useCurrentFrame();
  const g = f < 150 ? lerp(f, 30, 120, 40, 0) : lerp(f, 150, 190, 0, 12);
  const scrape = f > 110 && f < 160;
  return (
    <AbsoluteFill style={{background: '#C9B08A'}}>
      <TopView gap={g}>
        {scrape && <Lbl x={540} y={760} t="SCRAPE!" size={90} c={RED} />}
        {scrape && [0, 1, 2].map((i) => <circle key={i} cx={250 + (i - 1) * 6} cy={900 + i * 60} r={10} fill={YEL} stroke={INK} strokeWidth={3} />)}
      </TopView>
      <Badge t="TRY 2: CLOSE THE GAP" x={540} y={470} bg={ORG} at={0} size={50} />
      {f > 110 && f < 160 && <Badge t="ZERO GAP = STEPS JAM" x={540} y={1280} bg={RED} at={110} size={48} />}
      {f > 175 && <Badge t="MAX 3/16 in (4.8 mm) EACH SIDE" x={540} y={1280} bg={CREAM} at={175} size={42} />}
      {f > 175 && <div style={{position: 'absolute', left: 120, top: 1350, fontFamily: 'B8', fontSize: 34, color: INK}}>California elevator code</div>}
    </AbsoluteFill>
  );
};

const Try3: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Mall>
      <Escalator brush={0}>
        {[0.2, 0.45, 0.7].map((t, i) => { const p = onStep((t + f / 900) % 1); return <Rider key={i} x={p.x} y={p.y - 4} s={0.8} phone c={[TEAL, ORG, '#8B6BFF'][i]} />; })}
      </Escalator>
      <div style={{position: 'absolute', left: 520, top: 1000, transform: `scale(${sp(f, 40, 9)})`, transformOrigin: '50% 100%'}}>
        <div style={{width: 380, background: YEL, border: `8px solid ${INK}`, borderRadius: 18, padding: '14px 10px', fontFamily: 'B8', fontSize: 50, textAlign: 'center', color: INK, boxShadow: `0 10px 0 ${INK}`}}>STAND IN THE MIDDLE!</div>
        <div style={{width: 20, height: 120, background: '#555', border: `5px solid ${INK}`, margin: '0 auto'}} />
      </div>
      <Badge t="TRY 3" x={260} y={470} bg={ORG} at={0} size={56} />
      {f > 100 && <Badge t="NOBODY READS IT" x={540} y={600} bg={RED} at={100} size={52} />}
    </Mall>
  );
};

const Night: React.FC = () => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 5) * 14;
  const gx = lerp(f, 0, 90, 900, 620);
  return (
    <Mall dark>
      <Escalator dark brush={0} stopped />
      <Badge t="THURSDAY 11 PM" x={300} y={470} bg={CREAM} at={0} size={50} />
      <Toy who="you" x={20} h={420} />
      <Toy who="gus" x={gx - 160} h={440} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <Broom x={gx + 170 + sw} y={1420} a={-20 + sw} s={0.9} />
      </svg>
      <Face name="sweat" x={230} y={850} size={190} at={10} />
    </Mall>
  );
};

const Eureka: React.FC = () => {
  const f = useCurrentFrame();
  const bx = lerp(f, 0, 80, 760, 420);
  return (
    <AbsoluteFill style={{background: '#D9C3A0'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {[600, 900, 1200].map((y) => <line key={y} x1={0} y1={y} x2={1080} y2={y} stroke="#B79C74" strokeWidth={6} />)}
        {[0, 1, 2, 3].map((i) => { const dx = Math.max(0, bx - 340 - i * 30); return <Dust key={i} x={300 - (760 - bx) * 0.45 - i * 40} y={1000 + (i % 2) * 50} r={22 - i * 2 + dx * 0} />; })}
        <g transform={`translate(${bx} 1060) rotate(-90) scale(1.6)`}>
          <Broom x={0} y={0} a={0} />
        </g>
        {f > 40 && <Arrow x1={330} y1={880} x2={120} y2={880} color={TEAL} w={16} p={lerp(f, 40, 70, 0, 1)} />}
        {f > 40 && <Lbl x={330} y={820} t="PUSHED AWAY" size={50} />}
      </svg>
      <Face name="idea" x={790} y={600} size={260} at={80} />
      {f > 85 && <Badge t="NO SCRATCHES" x={540} y={1340} bg={TEAL} at={85} size={52} />}
    </AbsoluteFill>
  );
};

const Explain: React.FC = () => {
  const f = useCurrentFrame();
  const x = f < 120 ? lerp(f, 30, 110, 470, 360) : lerp(f, 120, 175, 360, 520);
  return (
    <AbsoluteFill style={{background: '#C9B08A'}}>
      <TopView gap={16} brush={lerp(f, 0, 20, 0, 1)}>
        <ClogTop x={x} y={900} s={1.2} />
        {f > 120 && <Arrow x1={300} y1={1230} x2={520} y2={1230} color={TEAL} w={18} p={lerp(f, 120, 150, 0, 1)} />}
      </TopView>
      <Badge t="SKIRT DEFLECTORS" x={540} y={470} bg={YEL} at={8} size={58} />
      {f > 150 && <Badge t="BACK TO THE MIDDLE" x={540} y={1330} bg={TEAL} at={150} size={52} />}
    </AbsoluteFill>
  );
};

const Fix: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Mall>
      <Escalator brush={lerp(f, 10, 70, 0, 1)} />
      <Toy who="you" x={600} h={430} at={0} />
      <Badge t="BOTH SIDES" x={300} y={480} bg={TEAL} at={40} size={54} />
    </Mall>
  );
};

const Pass: React.FC = () => {
  const f = useCurrentFrame();
  const items = ['GAP', 'BRUSHES', 'STOP BUTTONS'];
  const at = [20, 45, 75];
  return (
    <AbsoluteFill style={{background: '#CFE6FF'}}>
      <div style={{position: 'absolute', left: 170, top: 440, width: 740, height: 900, background: '#C99A5B', border: `8px solid ${INK}`, borderRadius: 36, boxShadow: `0 14px 0 ${INK}`}}>
        <div style={{position: 'absolute', left: 40, top: 60, right: 40, bottom: 40, background: '#fff', border: `6px solid ${INK}`, borderRadius: 14, padding: 40}}>
          <div style={{fontFamily: 'B8', fontSize: 54, color: INK, marginBottom: 30}}>INSPECTION</div>
          {items.map((t, i) => (
            <div key={t} style={{display: 'flex', alignItems: 'center', gap: 26, marginBottom: 34, fontFamily: 'B8', fontSize: 52, color: INK}}>
              <div style={{width: 70, height: 70, border: `6px solid ${INK}`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', color: TEAL, fontSize: 64}}>{f > at[i] ? '✓' : ''}</div>{t}
            </div>
          ))}
        </div>
      </div>
      {f > 125 && <div style={{position: 'absolute', left: 540, top: 1120, transform: `translate(-50%,-50%) rotate(-12deg) scale(${interpolate(sp(f, 125, 9), [0, 1], [2.4, 1])})`, border: `12px solid ${TEAL}`, color: TEAL, borderRadius: 20, padding: '6px 40px', fontFamily: 'B8', fontSize: 130, background: 'rgba(255,255,255,0.85)'}}>PASS</div>}
    </AbsoluteFill>
  );
};

const Tip: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#C9B08A'}}>
      <TopView gap={16} brush={1} zone>
        <ClogTop x={470} y={900} s={0.9} />
        <ClogTop x={610} y={900} s={0.9} />
        {f > 30 && <><Lbl x={295} y={1300} t="✗" size={110} c={RED} /><Lbl x={785} y={1300} t="✗" size={110} c={RED} /><Lbl x={540} y={1300} t="✓" size={110} c={TEAL} /></>}
      </TopView>
      <Badge t="STAND IN THE MIDDLE" x={540} y={470} bg={TEAL} at={0} size={56} />
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  const t = lin(f, 0, 150, 0.12, 0.62);
  const p = onStep(t);
  return (
    <Mall>
      <Escalator>
        {f > 70 && <path d={`M ${p.x - 70} ${p.y - 30} q 20 -20 40 0 q 20 20 40 0`} fill="none" stroke={YEL} strokeWidth={8} />}
      </Escalator>
      <Img src={staticFile('powerline/gus.png')} style={{position: 'absolute', left: p.x - 120, top: p.y - 300 + (f > 70 ? Math.sin(f / 2) * 4 : 0), height: 300, filter: 'drop-shadow(0 8px 0 rgba(20,20,43,0.35))'}} />
      <div style={{position: 'absolute', left: 140, top: 440, transform: `rotate(-4deg) scale(${sp(f, 0)})`, background: TEAL, color: INK, border: `6px solid ${INK}`, borderRadius: 18, padding: '8px 26px', fontFamily: 'B8', fontSize: 52, boxShadow: `0 8px 0 ${INK}`}}>NOW OPEN</div>
      <Face name="laugh" x={880} y={1250} size={210} at={110} />
    </Mall>
  );
};

/* ---------- overlay: pinned WHY title + inspection meter ---------- */

const READY: Record<string, number> = {hook: 0.5, gus: 0.5, job: 0.5, brush: 0.6, ride: 0.5, gap: 0.35, pull: 0.15, stop: 0.05, real: 0.05, try2: 0.2, try3: 0.15, night: 0.1, eureka: 0.5, explain: 0.75, fix: 0.9, pass: 1, tip: 1, end: 1};

export const Overlay: React.FC = () => {
  const f = useCurrentFrame();
  const {starts, lens} = layout(timing);
  let i = starts.findIndex((s, k) => f >= s && f < s + lens[k]);
  if (i < 0) i = f < starts[0] ? 0 : starts.length - 1;
  const id = timing[i].id, prev = i > 0 ? timing[i - 1].id : id;
  const v = interpolate(f - starts[i], [0, 25], [READY[prev], READY[id]], {...clamp, easing: ease});
  const col = v < 0.3 ? RED : v < 0.6 ? ORG : TEAL;
  return (
    <>
      <div style={{position: 'absolute', top: 80, left: 40, right: 40, textAlign: 'center', fontFamily: 'B8', fontSize: 64, lineHeight: 1.05, color: '#fff', textShadow: `0 6px 0 ${INK}, 4px 4px 0 ${INK}, -4px 4px 0 ${INK}`}}>
        WHY ESCALATORS HAVE <span style={{color: YEL}}>BRUSHES</span>
      </div>
      <div style={{position: 'absolute', top: 250, right: 50, width: 300, background: CREAM, border: `5px solid ${INK}`, borderRadius: 22, padding: '10px 16px', boxShadow: `0 6px 0 ${INK}`}}>
        <div style={{fontFamily: 'B8', fontSize: 30, color: INK, display: 'flex', justifyContent: 'space-between'}}><span>INSPECTION</span><span style={{color: col}}>{Math.round(v * 100)}%</span></div>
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
  brush: {hue: YEL, C: BrushScene},
  ride: {hue: ORG, C: Ride},
  gap: {hue: YEL, C: Gap},
  pull: {hue: RED, C: Pull},
  stop: {hue: RED, C: Stop},
  real: {hue: RED, C: Real},
  try2: {hue: ORG, C: Try2},
  try3: {hue: ORG, C: Try3},
  night: {hue: TEAL, C: Night},
  eureka: {hue: TEAL, C: Eureka},
  explain: {hue: TEAL, C: Explain},
  fix: {hue: TEAL, C: Fix},
  pass: {hue: TEAL, C: Pass},
  tip: {hue: YEL, C: Tip},
  end: {hue: YEL, C: End},
};
