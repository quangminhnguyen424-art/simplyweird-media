import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, YEL, TEAL, RED, CREAM, ORG, clamp, ease, layout, Pill, SceneMap} from '../../kit';
import timing from './timing.json';

// Things Explained format: rookie on a city water crew; Gus hangs his garden hose in loops every night (running gag).
// Facts (research.md): dry-barrel hydrants keep the main valve below the frost line, a long stem/rod from the operating
// nut opens it, a drain valve opens when the main valve is shut so the barrel empties (Wikipedia, Autodesk Water,
// Gizmodo/South Bend); wet-barrel hydrants stay full and are used where freezing is uncommon; traffic models have
// break flanges and sacrificial bolts (Wikipedia); ice is ~9% less dense than water (USGS); Palm Harbor FL geyser (AOL);
// special pentagonal-socket wrench (Wikipedia). All pictures are code; toy characters are the cut-outs in public/powerline/.
export const title = 'why fire hydrants are empty inside';
export const segs = timing;

const HYD = '#FFC629', HYD2 = '#D99A00', SOIL = '#7B5A3C', SOIL2 = '#5E432C', WATER = '#4FB3FF', ICE = '#DDF3FF', PIPE = '#8C96A3', FROST = '#CFE8FF';
const G = 1000; // ground line on cutaway scenes
const sp = (f: number, at: number, d = 11) => spring({frame: f - at, fps: FPS, config: {damping: d}});
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});

/* ---------- shared pieces ---------- */

const Street: React.FC<{children?: React.ReactNode; sky?: string; ground?: number; snow?: boolean}> = ({children, sky = '#8EC5FF', ground = 1180, snow}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${sky} 0%, #D9EEFF ${(ground / 1920) * 100}%, #B9B9C2 ${(ground / 1920) * 100}%, #9A9AA6 100%)`}}>
      {snow && Array.from({length: 36}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: (i * 137) % 1080 + Math.sin(f / 14 + i) * 18, top: ((i * 211 + f * (3 + (i % 3))) % 1300) + 150, width: 12, height: 12, borderRadius: 6, background: '#fff', opacity: 0.85}} />
      ))}
      {children}
    </AbsoluteFill>
  );
};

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

/** Pentagon path centred at (cx, cy). */
const penta = (cx: number, cy: number, r: number, rot = 0) => Array.from({length: 5}, (_, k) => {
  const a = rot + (k / 5) * Math.PI * 2 - Math.PI / 2;
  return `${cx + Math.cos(a) * r},${cy + Math.sin(a) * r}`;
}).join(' ');

/** Gus's garden hose hung in loops on a hook; drip = drops falling out of the low end. */
const Hose: React.FC<{x: number; y: number; s?: number; at?: number; drip?: number}> = ({x, y, s = 1, at = 0, drip = 0}) => {
  const f = useCurrentFrame();
  const k = f < at ? 0 : sp(f, at, 11) * s;
  return (
    <svg width={400} height={560} viewBox="0 0 400 560" style={{position: 'absolute', left: x - 200, top: y - 140, transform: `scale(${k})`, transformOrigin: '50% 0', overflow: 'visible'}}>
      <rect x={180} y={0} width={40} height={40} rx={8} fill={PIPE} stroke={INK} strokeWidth={6} />
      <path d="M 200 40 L 200 70" stroke={INK} strokeWidth={10} />
      {[0, 1, 2, 3].map((i) => (
        <ellipse key={i} cx={200 + (i - 1.5) * 8} cy={200} rx={130 - i * 6} ry={130 - i * 4} fill="none" stroke={INK} strokeWidth={30} />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <ellipse key={'g' + i} cx={200 + (i - 1.5) * 8} cy={200} rx={130 - i * 6} ry={130 - i * 4} fill="none" stroke="#3DBE7A" strokeWidth={18} />
      ))}
      <path d="M 120 300 Q 110 380 140 420" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
      <path d="M 120 300 Q 110 380 140 420" fill="none" stroke="#3DBE7A" strokeWidth={18} strokeLinecap="round" />
      <rect x={126} y={418} width={30} height={34} rx={5} fill={PIPE} stroke={INK} strokeWidth={5} />
      {drip > 0 && Array.from({length: 4}, (_, i) => {
        const t = ((f * 2 + i * 25) % 100) / 100;
        return <ellipse key={i} cx={141} cy={460 + t * 110} rx={7} ry={11} fill={WATER} stroke={INK} strokeWidth={2} opacity={drip * (1 - t * 0.6)} />;
      })}
    </svg>
  );
};

/** Hydrant above ground only (street view). tip = knocked over angle (deg). */
const HydrantStreet: React.FC<{x: number; y: number; s?: number; tip?: number; wet?: boolean}> = ({x, y, s = 1, tip = 0, wet}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
      <rect x={-95} y={-14} width={190} height={24} rx={6} fill={HYD2} />
      {tip === 0 && [-70, -25, 25, 70].map((bx) => <circle key={bx} cx={bx} cy={-2} r={7} fill={PIPE} strokeWidth={4} />)}
      <g transform={`translate(${tip ? 90 : 0} ${tip ? -10 : 0}) rotate(${tip} 0 -14)`}>
        <path d="M -70 -14 L -70 -300 Q 0 -390 70 -300 L 70 -14 Z" fill={HYD} />
        <rect x={-130} y={-215} width={60} height={56} rx={10} fill={HYD} />
        <rect x={70} y={-215} width={60} height={56} rx={10} fill={HYD} />
        <circle cx={0} cy={-150} r={44} fill={HYD} />
        <circle cx={0} cy={-150} r={20} fill={HYD2} />
        <rect x={-86} y={-320} width={172} height={26} rx={10} fill={HYD2} />
        <polygon points={penta(0, -356, 26)} fill={PIPE} />
        {wet && [-100, 100].map((vx) => <circle key={vx} cx={vx} cy={-240} r={16} fill={RED} strokeWidth={5} />)}
      </g>
    </g>
  </svg>
);

/**
 * Cutaway of a hydrant and the ground under it.
 * dry: main valve deep below the frost line, rod up to the nut. wet: valves up top, always full.
 * level: water height in the barrel 0..1 (1 = up to the outlets). ice: 0..1. open: main valve 0..1. drain: drain jet 0..1.
 */
const Cutaway: React.FC<{wet?: boolean; level?: number; ice?: number; open?: number; drain?: number; frost?: number; crack?: number; rod?: number; nutTurn?: number; push?: number; labels?: React.ReactNode}> = ({wet, level = 0, ice = 0, open = 0, drain = 0, frost = 0, crack = 0, rod = 0, nutTurn = 0, push = 0, labels}) => {
  const f = useCurrentFrame();
  const top = G - 300, bottom = wet ? G + 360 : G + 330; // barrel interior range
  const inner = (y0: number) => `M -48 ${y0} L -48 ${top} L 48 ${top} L 48 ${y0} Z`;
  const waterTop = bottom - (bottom - top) * level;
  const wcol = ice > 0 ? `rgb(${79 + (221 - 79) * ice},${179 + (243 - 179) * ice},${255})` : WATER;
  const sx = 1 + push * 0.03;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {/* soil */}
      <rect x={0} y={G} width={1080} height={460} fill={SOIL} />
      {Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 97) % 1080} cy={G + 40 + ((i * 53) % 400)} r={6 + (i % 3) * 3} fill={SOIL2} />)}
      {frost > 0 && <rect x={0} y={G} width={1080} height={250} fill={FROST} opacity={0.55 * frost} />}
      {frost > 0 && <line x1={0} y1={G + 250} x2={1080} y2={G + 250} stroke="#fff" strokeWidth={6} strokeDasharray="22 14" opacity={frost} />}
      {/* water main */}
      <rect x={0} y={G + 350} width={1080} height={70} fill={PIPE} stroke={INK} strokeWidth={7} />
      <rect x={0} y={G + 362} width={1080} height={46} fill={WATER} opacity={0.9} />
      <g transform={`translate(540 0) scale(${sx} 1)`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
        {/* riser below ground */}
        <rect x={-60} y={G} width={120} height={360} fill={HYD2} />
        {/* above-ground body */}
        <path d={`M -70 ${G} L -70 ${G - 300} Q 0 ${G - 390} 70 ${G - 300} L 70 ${G} Z`} fill={HYD} />
        <rect x={-130} y={G - 215} width={60} height={56} rx={10} fill={HYD} />
        <rect x={70} y={G - 215} width={60} height={56} rx={10} fill={HYD} />
        <rect x={-95} y={G - 14} width={190} height={24} rx={6} fill={HYD2} />
        <rect x={-86} y={G - 320} width={172} height={26} rx={10} fill={HYD2} />
        <g transform={`rotate(${nutTurn} 0 ${G - 356})`}><polygon points={penta(0, G - 356, 26)} fill={PIPE} /></g>
        {/* hollow inside */}
        <path d={inner(bottom)} fill="#2B2340" />
        {level > 0 && <rect x={-48} y={waterTop} width={96} height={bottom - waterTop} fill={wcol} stroke="none" />}
        {ice > 0.5 && [0, 1, 2, 3].map((i) => <path key={i} d={`M -40 ${waterTop + 30 + i * 60} l 30 12 l 25 -14 l 25 12`} fill="none" stroke="#fff" strokeWidth={4} opacity={ice} />)}
        {/* rod and main valve (dry) */}
        {!wet && <rect x={-8} y={G - 330} width={16} height={330 + 300} fill={rod > 0 ? `rgb(${140 + 115 * rod},${150 + 60 * rod},${163 - 120 * rod})` : '#B8C0CA'} strokeWidth={4} />}
        {!wet && <rect x={-56} y={G + 300 + open * 18} width={112} height={26} rx={8} fill={RED} strokeWidth={5} />}
        {!wet && <rect x={-58} y={G + 342} width={116} height={14} fill={PIPE} strokeWidth={4} />}
        {/* drain hole */}
        {!wet && <circle cx={-62} cy={G + 316} r={9} fill={drain > 0 ? WATER : '#2B2340'} strokeWidth={4} />}
        {/* wet barrel outlet valves */}
        {wet && [-100, 100].map((vx) => <circle key={vx} cx={vx} cy={G - 240} r={16} fill={RED} strokeWidth={5} />)}
        {/* cracks */}
        {crack > 0 && <path d={`M 70 ${G - 230} l -18 30 l 14 22 l -20 34 l 16 26`} fill="none" stroke={INK} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - crack} />}
        {crack > 0 && <path d={`M -70 ${G - 120} l 16 26 l -12 22 l 18 30`} fill="none" stroke={INK} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - crack} />}
      </g>
      {drain > 0 && Array.from({length: 6}, (_, i) => {
        const t = ((f * 2 + i * 17) % 100) / 100;
        return <ellipse key={i} cx={540 - 72 - t * 50} cy={G + 316 + t * 40} rx={6} ry={9} fill={WATER} stroke={INK} strokeWidth={2} opacity={drain * (1 - t)} />;
      })}
      {labels}
    </svg>
  );
};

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
const Lbl: React.FC<{x: number; y: number; t: string; c?: string; anchor?: 'start' | 'end' | 'middle'}> = ({x, y, t, c = '#fff', anchor = 'start'}) => (
  <text x={x} y={y} fill={c} stroke={INK} strokeWidth={8} paintOrder="stroke" fontFamily="B8" fontSize={40} textAnchor={anchor}>{t}</text>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Street>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + f / 700})`, transformOrigin: '60% 60%'}}>
        <HydrantStreet x={700} y={1180} s={1.1} />
      </div>
      <Toy who="you" x={40} h={460} at={4} bottom={1200} />
      {f > 60 && <Pill text="WATER CREW" x={700} y={560} at={60} bg={YEL} color={INK} size={64} />}
    </Street>
  );
};

const Gus: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Street sky="#2B3A6B" ground={1200}>
      <div style={{position: 'absolute', left: 560, top: 300, width: 460, height: 900, background: '#C9744A', border: `8px solid ${INK}`}} />
      <Hose x={790} y={520} s={0.95} at={50} drip={f > 90 ? 1 : 0} />
      <Toy who="gus" x={20} h={580} at={4} bottom={1220} />
      {f > 130 && <Pill text="every night. no idea why." x={540} y={1300} at={130} bg={INK} size={44} />}
    </Street>
  );
};

const Job: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Street snow ground={G}>
      <Cutaway level={0} />
      {f > 76 && <Pill text="EMPTY?!" x={300} y={560} at={76} bg={RED} size={70} />}
      <Face name="think" x={850} y={560} size={220} at={20} />
    </Street>
  );
};

const Instinct: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #FFE7A8, #FFC65C)'}}>
      <HydrantStreet x={540} y={1150} s={1.05} />
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <path d="M 470 1136 L 470 860 Q 540 780 610 860 L 610 1136 Z" fill={WATER} opacity={0.6 * lerp(f, 30, 60, 0, 1)} />
      </svg>
      <Face name="idea" x={250} y={560} size={240} at={10} />
      <Pill text="keep it full?" x={700} y={520} at={20} bg={TEAL} color={INK} size={60} />
    </AbsoluteFill>
  );
};

const Swap: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Street ground={G} sky="#9FD0FF">
      <Cutaway wet level={lerp(f, 100, 160, 0, 1)} labels={f > 60 ? <><Lbl x={700} y={G - 240} t="valves up top" c={YEL} /><Lbl x={700} y={G + 200} t="always full" /></> : null} />
      <Pill text="WARM-CLIMATE HYDRANT" x={540} y={470} at={10} bg={ORG} size={52} />
      <Toy who="you" x={-20} h={380} at={6} bottom={G + 10} />
    </Street>
  );
};

const Night: React.FC = () => {
  const f = useCurrentFrame();
  const ice = lerp(f, 60, 150, 0, 1);
  return (
    <Street sky="#0E1838" ground={G} snow>
      <Cutaway wet level={1} ice={ice} frost={lerp(f, 0, 40, 0, 1)} />
      <div style={{position: 'absolute', left: 70, top: 300, width: 70, height: 360, borderRadius: 35, background: '#fff', border: `6px solid ${INK}`}}>
        <div style={{position: 'absolute', left: 14, right: 14, bottom: 14, height: lerp(f, 0, 60, 280, 50), borderRadius: 20, background: '#5AB8FF'}} />
      </div>
      {f > 110 && <Pill text="ICE: +9% bigger" x={760} y={470} at={110} bg="#5AB8FF" color={INK} size={56} />}
    </Street>
  );
};

const Burst: React.FC = () => {
  const f = useCurrentFrame();
  const shake = f > 120 && f < 140 ? Math.sin(f * 3) * 8 : 0;
  return (
    <Street sky="#0E1838" ground={G} snow>
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${shake}px)`}}>
        <Cutaway wet level={1} ice={1} frost={1} crack={lerp(f, 124, 140, 0, 1)} push={lerp(f, 20, 120, 0, 1)}
          labels={<>{[-1, 1].map((d) => [G - 260, G - 120].map((yy) => <Arrow key={d + '' + yy} x1={540 + d * 20} y1={yy} x2={540 + d * 150} y2={yy} p={lerp(f, 20, 60, 0, 1)} color="#9ED8FF" />))}</>} />
      </div>
      {f > 128 && <Pill text="CRACK" x={540} y={470} at={128} bg={RED} size={80} />}
    </Street>
  );
};

const Fire: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Street snow ground={1180}>
      {/* house with smoke */}
      <div style={{position: 'absolute', left: 60, top: 760, width: 320, height: 420, background: '#C9744A', border: `8px solid ${INK}`}} />
      <div style={{position: 'absolute', left: 40, top: 620, width: 0, height: 0, borderLeft: '180px solid transparent', borderRight: '180px solid transparent', borderBottom: `150px solid ${INK}`}} />
      {Array.from({length: 6}, (_, i) => {
        const t = ((f + i * 18) % 108) / 108;
        return <div key={i} style={{position: 'absolute', left: 200 + Math.sin(i + f / 20) * 40, top: 600 - t * 300, width: 90 + t * 80, height: 90 + t * 80, borderRadius: '50%', background: '#5A5A66', opacity: 0.7 * (1 - t)}} />;
      })}
      <HydrantStreet x={720} y={1180} s={0.9} />
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <path d="M 830 990 Q 980 1000 1000 1300" fill="none" stroke={INK} strokeWidth={34} />
        <path d="M 830 990 Q 980 1000 1000 1300" fill="none" stroke="#E8E2D0" strokeWidth={22} />
      </svg>
      {f > 150 && <Pill text="NOTHING. FROZEN." x={620} y={520} at={150} bg={RED} size={62} />}
      {f > 160 && <Face name="shocked" x={860} y={760} size={200} at={160} />}
    </Street>
  );
};

const Back: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Street ground={1200}>
      <div style={{position: 'absolute', left: 560, top: 300, width: 460, height: 900, background: '#C9744A', border: `8px solid ${INK}`}} />
      <Hose x={790} y={520} s={0.95} />
      <Toy who="gus" x={20} h={580} at={0} bottom={1220} />
      <svg width={1080} height={1920} style={{position: 'absolute'}}><Arrow x1={420} y1={760} x2={620} y2={700} p={lerp(f, 40, 70, 0, 1)} color={YEL} /></svg>
    </Street>
  );
};

const HoseScene: React.FC = () => {
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #2EC4B6, #127A72)'}}>
      <Hose x={540} y={480} s={1.4} drip={1} />
      <Pill text="empty = nothing to freeze" x={540} y={1300} at={10} bg={CREAM} color={INK} size={52} />
    </AbsoluteFill>
  );
};

const Deep: React.FC = () => {
  const f = useCurrentFrame();
  const z = lerp(f, 0, 200, 1, 1.08);
  return (
    <Street ground={G} snow>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '50% 70%'}}>
        <Cutaway frost={1} labels={<>
          {f > 70 && <Lbl x={1040} y={G + 236} t="FROST LINE" anchor="end" />}
          {f > 120 && <><Arrow x1={820} y1={G + 300} x2={620} y2={G + 312} p={lerp(f, 120, 145, 0, 1)} color={YEL} /><Lbl x={1045} y={G + 290} t="MAIN VALVE" c={YEL} anchor="end" /></>}
        </>} />
      </div>
      <Pill text="COLD-CLIMATE HYDRANT" x={540} y={470} at={10} bg={TEAL} color={INK} size={52} />
    </Street>
  );
};

const Rod: React.FC = () => {
  const f = useCurrentFrame();
  const turn = lerp(f, 60, 110, 0, 360);
  const open = lerp(f, 90, 120, 0, 1);
  return (
    <Street ground={G}>
      <Cutaway frost={1} rod={lerp(f, 10, 30, 0, 1)} nutTurn={turn} open={open} level={lerp(f, 115, 150, 0, 1)}
        labels={f > 20 ? <Lbl x={600} y={G - 380} t="TURN THE NUT" c={YEL} /> : null} />
    </Street>
  );
};

const Drain: React.FC = () => {
  const f = useCurrentFrame();
  const open = 1 - lerp(f, 10, 40, 0, 1);
  return (
    <Street ground={G}>
      <Cutaway frost={1} open={open} level={lerp(f, 60, 220, 1, 0)} drain={f > 60 && f < 230 ? 1 : 0}
        labels={f > 60 ? <><Arrow x1={260} y1={G + 220} x2={460} y2={G + 310} p={lerp(f, 60, 85, 0, 1)} color={YEL} /><Lbl x={60} y={G + 200} t="DRAIN VALVE" c={YEL} /></> : null} />
      {f > 200 && <Pill text="EMPTY ABOVE GROUND" x={540} y={470} at={200} bg={TEAL} color={INK} size={54} />}
    </Street>
  );
};

const Crash: React.FC = () => {
  const f = useCurrentFrame();
  const carX = lerp(f, 0, 42, -500, 120);
  const hit = f >= 42;
  return (
    <Street ground={1180}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(${carX} 960)`} stroke={INK} strokeWidth={7}>
          <rect x={0} y={60} width={420} height={120} rx={30} fill={RED} />
          <path d="M 70 60 L 130 0 L 300 0 L 360 60 Z" fill="#E85A5A" />
          <circle cx={90} cy={190} r={36} fill={INK} /><circle cx={330} cy={190} r={36} fill={INK} />
        </g>
        {hit && [0, 1, 2].map((i) => {
          const t = lerp(f, 42, 70, 0, 1);
          return <circle key={i} cx={720 + i * 30 + t * (80 + i * 40)} cy={1170 - t * (160 - i * 30) + t * t * 140} r={9} fill={PIPE} stroke={INK} strokeWidth={4} />;
        })}
      </svg>
      <HydrantStreet x={680} y={1180} s={0.9} tip={hit ? lerp(f, 42, 56, 0, 80) : 0} />
      {f > 90 && <Pill text="VALVE STILL SHUT" x={540} y={470} at={90} bg={TEAL} color={INK} size={60} />}
      {f > 170 && <Pill text="bolts made to snap" x={540} y={580} at={170} bg={CREAM} color={INK} size={46} />}
    </Street>
  );
};

const Warm: React.FC = () => {
  const f = useCurrentFrame();
  const g = f >= 120;
  const h = lerp(f, 120, 140, 0, 640);
  return (
    <Street sky="#7FD0FF" ground={1180}>
      {/* palm tree */}
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <path d="M 170 1180 Q 150 900 200 640" fill="none" stroke={INK} strokeWidth={44} strokeLinecap="round" />
        <path d="M 170 1180 Q 150 900 200 640" fill="none" stroke="#9A6A3A" strokeWidth={30} strokeLinecap="round" />
        {[-60, -20, 20, 60, 100].map((a) => <path key={a} d={`M 200 640 q ${Math.cos((a * Math.PI) / 180) * 120} ${-40 + Math.abs(a)} ${Math.cos((a * Math.PI) / 180) * 220} ${40 + Math.abs(a) * 0.6}`} fill="none" stroke="#2E9E5A" strokeWidth={30} strokeLinecap="round" />)}
        {g && (
          <g>
            <path d={`M 690 1170 L 650 ${1170 - h} L 730 ${1170 - h} Z`} fill={WATER} opacity={0.85} stroke={INK} strokeWidth={5} />
            {Array.from({length: 14}, (_, i) => {
              const t = ((f * 2 + i * 13) % 60) / 60;
              return <ellipse key={i} cx={690 + (i % 2 ? 1 : -1) * t * (80 + i * 10)} cy={1170 - h + t * t * 300} rx={10} ry={14} fill={WATER} stroke={INK} strokeWidth={2} opacity={1 - t} />;
            })}
          </g>
        )}
      </svg>
      <HydrantStreet x={690} y={1180} s={0.85} tip={g ? 80 : 0} wet />
      <Pill text="FLORIDA" x={760} y={460} at={10} bg={ORG} size={60} />
      {g && <Pill text="FULL HYDRANT = GEYSER" x={540} y={1290} at={124} bg={RED} size={50} />}
    </Street>
  );
};

const Nut: React.FC = () => {
  const f = useCurrentFrame();
  const slip = f < 90;
  const rot = slip ? Math.sin(f / 4) * 10 : lerp(f, 110, 160, 0, 72);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #FFE7A8, #E8A93A)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <circle cx={540} cy={800} r={300} fill={HYD} stroke={INK} strokeWidth={10} />
        <polygon points={penta(540, 800, 150, slip ? 0 : (rot * Math.PI) / 180)} fill={PIPE} stroke={INK} strokeWidth={10} />
        {slip ? (
          <g transform={`rotate(${rot} 540 800)`}>
            <polygon points={Array.from({length: 6}, (_, k) => { const a = (k / 6) * Math.PI * 2; return `${540 + Math.cos(a) * 175},${800 + Math.sin(a) * 175}`; }).join(' ')} fill="none" stroke={RED} strokeWidth={22} />
            <rect x={700} y={770} width={300} height={60} rx={20} fill={RED} stroke={INK} strokeWidth={8} />
          </g>
        ) : (
          <g transform={`rotate(${rot} 540 800)`} opacity={sp(f, 90, 10)}>
            <polygon points={penta(540, 800, 178)} fill="none" stroke={TEAL} strokeWidth={22} />
            <rect x={710} y={770} width={300} height={60} rx={20} fill={TEAL} stroke={INK} strokeWidth={8} />
          </g>
        )}
      </svg>
      <Pill text={slip ? 'normal wrench: slips' : 'hydrant wrench: fits'} x={540} y={1260} at={slip ? 10 : 90} bg={slip ? RED : TEAL} color={slip ? '#fff' : INK} size={56} />
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Street sky="#2B3A6B" ground={1200}>
      <div style={{position: 'absolute', left: 560, top: 300, width: 460, height: 900, background: '#C9744A', border: `8px solid ${INK}`}} />
      <Hose x={790} y={520} s={0.95} at={10} drip={1} />
      <Toy who="you" x={40} h={480} at={0} bottom={1220} />
      {f > 100 && <Face name="laugh" x={300} y={560} size={200} at={100} />}
    </Street>
  );
};

/* ---------- overlay: pinned WHY title + HYDRANT READY meter ---------- */

const READY: Record<string, number> = {hook: 0.7, gus: 0.7, job: 0.6, instinct: 0.6, swap: 0.8, night: 0.45, burst: 0.15, fire: 0, back: 0.05, hose: 0.3, deep: 0.6, rod: 0.85, drain: 0.95, crash: 0.95, warm: 0.95, nut: 1, end: 1};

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
        WHY ARE FIRE HYDRANTS <span style={{color: YEL}}>EMPTY?</span>
      </div>
      <div style={{position: 'absolute', top: 250, right: 50, width: 330, background: CREAM, border: `5px solid ${INK}`, borderRadius: 22, padding: '10px 16px', boxShadow: `0 6px 0 ${INK}`}}>
        <div style={{fontFamily: 'B8', fontSize: 30, color: INK, display: 'flex', justifyContent: 'space-between'}}><span>HYDRANT READY</span><span style={{color: col}}>{Math.round(v * 100)}%</span></div>
        <div style={{marginTop: 6, height: 22, background: '#ddd', borderRadius: 11, border: `3px solid ${INK}`, overflow: 'hidden'}}>
          <div style={{width: `${v * 100}%`, height: '100%', background: col}} />
        </div>
      </div>
    </>
  );
};

export const scenes: SceneMap = {
  hook: {hue: YEL, C: Hook},
  gus: {hue: TEAL, C: Gus},
  job: {hue: ORG, C: Job},
  instinct: {hue: YEL, C: Instinct},
  swap: {hue: ORG, C: Swap},
  night: {hue: RED, C: Night},
  burst: {hue: RED, C: Burst},
  fire: {hue: RED, C: Fire},
  back: {hue: TEAL, C: Back},
  hose: {hue: TEAL, C: HoseScene},
  deep: {hue: TEAL, C: Deep},
  rod: {hue: YEL, C: Rod},
  drain: {hue: TEAL, C: Drain},
  crash: {hue: ORG, C: Crash},
  warm: {hue: RED, C: Warm},
  nut: {hue: YEL, C: Nut},
  end: {hue: YEL, C: End},
};
