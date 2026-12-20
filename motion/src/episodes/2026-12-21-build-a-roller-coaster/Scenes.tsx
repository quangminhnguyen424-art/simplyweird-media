import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Pill, Huh, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'build a roller coaster';
export const segs = timing;

const BODY = '#E8433A', BODY2 = '#B82F28', STEEL = '#C9D3E0', DARK = '#3B3F55', GREEN = '#3DBE7A', SKIN = '#F2B98F';
const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const lab = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 5px 0 ${INK}`, whiteSpace: 'nowrap'});

/** Yellow uppercase part label with ">>" like the build-up format. */
const Part: React.FC<{text: string; x: number; y: number; at: number}> = ({text, x, y, at}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${sp(f, at, 9)})`, background: YEL, border: `7px solid ${INK}`, borderRadius: 18, padding: '6px 22px', fontFamily: 'B8', fontSize: 54, color: INK, boxShadow: `0 8px 0 ${INK}`, whiteSpace: 'nowrap'}}>
      &gt;&gt; {text}
    </div>
  );
};

const Wheel: React.FC<{x: number; y: number; r?: number; spin?: number}> = ({x, y, r = 26, spin = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${spin})`}>
    <circle r={r} fill={DARK} stroke={INK} strokeWidth={7} />
    <circle r={r * 0.4} fill={STEEL} stroke={INK} strokeWidth={5} />
    <line x1={-r * 0.8} y1={0} x2={r * 0.8} y2={0} stroke={STEEL} strokeWidth={4} />
  </g>
);

/** Rail drawn as a thick tube centered on y=0, from x0 to x1. */
const Rail: React.FC<{x0: number; x1: number}> = ({x0, x1}) => (
  <g>
    <rect x={x0} y={-16} width={x1 - x0} height={32} rx={16} fill={STEEL} stroke={INK} strokeWidth={7} />
    {[...Array(Math.floor((x1 - x0) / 90))].map((_, i) => <rect key={i} x={x0 + 20 + i * 90} y={16} width={22} height={60} fill={DARK} stroke={INK} strokeWidth={5} />)}
  </g>
);

type Opts = {upstop?: number; dog?: number; bar?: number; fin?: number; rider?: boolean; lift?: number; spin?: number; float?: number};
/** The ONE coaster car, side view, rail at y=0. Every part is attached in place (0..1 = slide-in progress). */
const Car: React.FC<Opts> = ({upstop = 0, dog = 0, bar = 0, fin = 0, rider = false, lift = 0, spin = 0, float = 0}) => {
  const up = -lift * 70;
  return (
    <g>
      {/* body + road wheels, lifted together when nothing holds the car down */}
      <g transform={`translate(0 ${up})`}>
        {rider && (
          <g transform={`translate(-10 ${-215 - float * 60})`}>
            <circle cx={0} cy={-70} r={46} fill={SKIN} stroke={INK} strokeWidth={7} />
            <circle cx={-14} cy={-76} r={7} fill={INK} /><circle cx={14} cy={-76} r={7} fill={INK} />
            <ellipse cx={0} cy={-48} rx={12} ry={8 + float * 8} fill={INK} />
            <rect x={-38} y={-28} width={76} height={90} rx={30} fill={SKY} stroke={INK} strokeWidth={7} />
            <line x1={-38} y1={-10} x2={-80} y2={-70 - float * 30} stroke={INK} strokeWidth={14} strokeLinecap="round" />
            <line x1={38} y1={-10} x2={80} y2={-70 - float * 30} stroke={INK} strokeWidth={14} strokeLinecap="round" />
          </g>
        )}
        <path d="M -190 -60 L -190 -200 Q -190 -230 -150 -230 L 120 -230 Q 200 -230 210 -150 L 210 -60 Z" fill={BODY} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <rect x={-150} y={-215} width={250} height={60} rx={24} fill={BODY2} stroke={INK} strokeWidth={6} />
        <path d="M 140 -200 L 190 -150" stroke="#fff8" strokeWidth={10} strokeLinecap="round" />
        {/* lap bar pivots on the front of the seat */}
        {bar > 0 && (
          <g transform={`translate(110 -215) rotate(${-90 + 90 * bar})`} opacity={Math.min(1, bar * 4)}>
            <rect x={-12} y={-12} width={170} height={24} rx={12} fill={YEL} stroke={INK} strokeWidth={6} transform="rotate(180)" />
          </g>
        )}
        <rect x={-150} y={-62} width={300} height={36} fill={DARK} stroke={INK} strokeWidth={7} />
        <Wheel x={-110} y={-26} spin={spin} />
        <Wheel x={110} y={-26} spin={spin} />
        {/* anti-rollback dog hangs from the chassis */}
        {dog > 0 && (
          <g transform={`translate(${-40} ${-30 + (1 - dog) * 120})`} opacity={Math.min(1, dog * 3)}>
            <path d="M -14 0 L 14 0 L 6 44 L -30 60 Z" fill={ORG} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          </g>
        )}
        {/* brake fin under the car */}
        {fin > 0 && (
          <g transform={`translate(0 ${-26 + (1 - fin) * 160})`} opacity={Math.min(1, fin * 3)}>
            <rect x={-90} y={30} width={180} height={70} rx={10} fill="#E9C46A" stroke={INK} strokeWidth={7} />
            <line x1={-70} y1={50} x2={70} y2={50} stroke="#fff8" strokeWidth={6} />
          </g>
        )}
      </g>
      {/* upstop wheels slide in under the rail and lock the car down */}
      {upstop > 0 && (
        <g transform={`translate(${(1 - upstop) * -700} 0)`}>
          {[-110, 110].map((x) => (
            <g key={x}>
              <rect x={x - 12} y={-30} width={24} height={64} fill={DARK} stroke={INK} strokeWidth={5} />
              <Wheel x={x} y={42} r={20} spin={-spin} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};

const Stage: React.FC<{children: React.ReactNode; y?: number; s?: number; rot?: number}> = ({children, y = 980, s = 1.25, rot = 0}) => (
  <svg width={1080} height={1420} style={{position: 'absolute'}}>
    <g transform={`translate(540 ${y}) rotate(${rot}) scale(${s})`}>
      <Rail x0={-700} x1={700} />
      {children}
    </g>
  </svg>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const ring = 0.5 + 0.5 * Math.sin(f / 4);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', ...lab(70)}}>if you build a</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 270, textAlign: 'center', ...lab(118, YEL), transform: `scale(${sp(f, 4, 9)})`}}>ROLLER COASTER</div>
      <Stage s={1.5} y={1000}>
        <Car upstop={1} dog={1} bar={1} fin={1} rider spin={f * 8} />
        <circle cx={-110} cy={42} r={48 + ring * 10} fill="none" stroke={YEL} strokeWidth={9} />
        <circle cx={110} cy={42} r={48 + ring * 10} fill="none" stroke={YEL} strokeWidth={9} />
      </Stage>
      {f > 40 && <div style={{position: 'absolute', left: 0, right: 0, top: 1200, textAlign: 'center', ...lab(64, YEL), transform: `scale(${sp(f, 40)})`}}>don't forget THESE</div>}
    </AbsoluteFill>
  );
};

const CarScene: React.FC = () => {
  const f = useCurrentFrame();
  const lift = f > 120 ? Math.min(1, (f - 120) / 12) * (0.8 + 0.2 * Math.sin(f / 2)) : 0;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', ...lab(70)}}>step 1: a car on a rail</div>
      <Stage><Car lift={lift} spin={f * 6} /></Stage>
      {f > 120 && <div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', ...lab(110, RED), transform: `scale(${sp(f, 120, 7)}) rotate(-6deg)`}}>LIFT-OFF?!</div>}
      {f > 125 && <Pill text="top of a hill = you get lighter" x={540} y={1250} at={125} bg={CREAM} color={INK} size={42} />}
    </AbsoluteFill>
  );
};

const Upstop: React.FC = () => {
  const f = useCurrentFrame();
  const slide = interpolate(f, [20, 55], [0, 1], {...clamp, easing: ease});
  const tug = f > 120 ? Math.abs(Math.sin(f / 4)) * 0.08 : 0;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', ...lab(70)}}>so you add wheels <span style={{color: YEL}}>under</span> the rail</div>
      <Stage><Car upstop={slide} lift={tug} spin={f * 6} /></Stage>
      <Part text="UPSTOP WHEELS" x={540} y={1180} at={60} />
      {f > 150 && <div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', ...lab(90, GREEN), transform: `scale(${sp(f, 150, 8)})`}}>locked on ✓</div>}
    </AbsoluteFill>
  );
};

const Lift: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = interpolate(f, [10, 50], [0, -28], {...clamp, easing: ease});
  const chain = (f * 4) % 60;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', ...lab(70)}}>no engine? <span style={{color: YEL}}>a chain</span></div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(540 1000) rotate(${tilt}) scale(1.15)`}>
          <Rail x0={-800} x1={800} />
          {[...Array(26)].map((_, i) => <rect key={i} x={-780 + i * 60 + chain} y={-6} width={40} height={12} rx={6} fill={ORG} stroke={INK} strokeWidth={3} />)}
          <Car upstop={1} spin={f * 3} />
        </g>
      </svg>
      <Part text="LIFT HILL" x={540} y={1260} at={70} />
      {f > 150 && <Pill text="then gravity does the rest" x={540} y={420} at={150} bg={SKY} color={INK} size={46} />}
    </AbsoluteFill>
  );
};

const Ratchet: React.FC = () => {
  const f = useCurrentFrame();
  const dog = interpolate(f, [70, 95], [0, 1], {...clamp, easing: ease});
  const snap = f > 150;
  const step = Math.floor(f / 10) % 2;
  const slip = snap ? Math.min(30, (f - 150) * 3) : 0;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', ...lab(70)}}>but what if the chain <span style={{color: RED}}>snaps?</span></div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform="translate(540 960) rotate(-28) scale(1.3)">
          <Rail x0={-800} x1={800} />
          {/* ratchet teeth on the track */}
          {[...Array(24)].map((_, i) => <path key={i} d={`M ${-760 + i * 64} 20 l 40 0 l -40 30 z`} fill={ORG} stroke={INK} strokeWidth={4} transform="translate(0 -6)" />)}
          {!snap && [...Array(26)].map((_, i) => <rect key={i} x={-780 + i * 60 + (f * 4) % 60} y={-6} width={40} height={12} rx={6} fill={ORG} stroke={INK} strokeWidth={3} />)}
          <g transform={`translate(${-slip + (snap ? 0 : step * 2)} 0)`}><Car upstop={1} dog={dog} spin={f * 3} /></g>
        </g>
      </svg>
      <Part text="ANTI-ROLLBACK" x={540} y={1250} at={95} />
      {f > 105 && f < 150 && step === 0 && <div style={{position: 'absolute', left: 120, top: 520, ...lab(80, YEL), transform: 'rotate(-10deg)'}}>CLACK!</div>}
      {snap && <div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', ...lab(80, GREEN), transform: `scale(${sp(f, 162, 8)})`}}>caught ✓</div>}
    </AbsoluteFill>
  );
};

const Bars: React.FC = () => {
  const f = useCurrentFrame();
  const float = f < 70 ? Math.min(1, f / 30) : Math.max(0, 1 - (f - 70) / 15);
  const bar = interpolate(f, [60, 120], [0, 1], clamp);
  const clicks = Math.min(4, Math.floor(interpolate(f, [70, 130], [0, 4], clamp)));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', ...lab(70)}}>over the top you <span style={{color: YEL}}>float</span></div>
      <Stage s={1.35} y={1060}><Car upstop={1} dog={1} bar={bar} rider float={float} spin={f * 6} /></Stage>
      <Part text="LAP BAR" x={540} y={1260} at={120} />
      {clicks > 0 && <div style={{position: 'absolute', right: 80, top: 430, ...lab(60, YEL)}}>{'click '.repeat(clicks)}</div>}
    </AbsoluteFill>
  );
};

const Loop: React.FC = () => {
  const f = useCurrentFrame();
  const t = (f % 90) / 90 * Math.PI * 2;
  const circle = (cx: number, cy: number) => `M ${cx} ${cy + 180} A 180 180 0 1 1 ${cx + 0.1} ${cy + 180}`;
  const tear = (cx: number, cy: number) => `M ${cx} ${cy + 200} C ${cx + 260} ${cy + 200} ${cx + 160} ${cy - 220} ${cx} ${cy - 220} C ${cx - 160} ${cy - 220} ${cx - 260} ${cy + 200} ${cx} ${cy + 200}`;
  const showTear = f > 170;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', ...lab(70)}}>want a loop? <span style={{color: RED}}>not a circle</span></div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g opacity={showTear ? 0.35 : 1}>
          <path d={circle(290, 700)} fill="none" stroke={STEEL} strokeWidth={22} />
          <circle cx={290 + Math.sin(t) * 180} cy={700 + Math.cos(t) * 180} r={26} fill={BODY} stroke={INK} strokeWidth={6} />
          <text x={290} y={980} textAnchor="middle" fontFamily="B8" fontSize={64} fill="#fff" stroke={INK} strokeWidth={3} paintOrder="stroke">1895</text>
          {f > 90 && <text x={290} y={720} textAnchor="middle" fontFamily="B8" fontSize={130} fill={RED} stroke={INK} strokeWidth={4} paintOrder="stroke">✕</text>}
        </g>
        {showTear && (
          <g transform={`translate(780 720) scale(${sp(f, 170, 10)}) translate(-780 -720)`}>
            <path d={tear(780, 720)} fill="none" stroke={STEEL} strokeWidth={22} />
            <text x={780} y={1010} textAnchor="middle" fontFamily="B8" fontSize={60} fill={GREEN} stroke={INK} strokeWidth={3} paintOrder="stroke">teardrop ✓</text>
          </g>
        )}
      </svg>
      {f > 90 && f < 200 && <Pill text="whiplash 😵" x={290} y={1080} at={90} bg={RED} size={50} />}
      {showTear && <Part text="TEARDROP LOOP" x={540} y={1200} at={200} />}
    </AbsoluteFill>
  );
};

const Brakes: React.FC = () => {
  const f = useCurrentFrame();
  const fin = interpolate(f, [55, 85], [0, 1], {...clamp, easing: ease});
  const x = interpolate(f, [110, 220], [-500, 120], {...clamp, easing: (k) => 1 - Math.pow(1 - k, 3)});
  const speed = Math.round(interpolate(f, [0, 110, 220], [55, 55, 5], clamp));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', ...lab(70)}}>way too <span style={{color: RED}}>fast</span></div>
      <div style={{position: 'absolute', right: 70, top: 300, ...lab(80, speed > 20 ? RED : GREEN)}}>{speed} mph</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform="translate(540 940) scale(1.2)">
          <Rail x0={-700} x1={700} />
          {[...Array(6)].map((_, i) => (
            <g key={i} transform={`translate(${-40 + i * 80} 0)`} opacity={f > 95 ? 1 : 0}>
              <rect x={-26} y={40} width={52} height={90} rx={8} fill={i % 2 ? '#4C7BD9' : RED} stroke={INK} strokeWidth={5} />
            </g>
          ))}
          <g transform={`translate(${f < 110 ? -100 : x} 0)`}><Car upstop={1} dog={1} bar={1} fin={fin} rider spin={f * 10} /></g>
        </g>
      </svg>
      <Part text="MAGNETIC BRAKES" x={540} y={1230} at={100} />
      {f > 200 && <Pill text="no touching, no wear" x={540} y={440} at={200} bg={SKY} color={INK} size={46} />}
    </AbsoluteFill>
  );
};

const Blocks: React.FC = () => {
  const f = useCurrentFrame();
  const t2 = interpolate(f, [60, 150], [60, 380], {...clamp, easing: ease});
  const go = f > 250;
  const t1 = go ? interpolate(f, [250, 290], [700, 1100], clamp) : 700;
  const blocks = [{x: 40, c: SKY}, {x: 360, c: ORG}, {x: 680, c: GREEN}];
  const occupied2 = t1 < 1000;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', ...lab(64)}}>one block = <span style={{color: YEL}}>one train</span></div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {blocks.map((b, i) => (
          <g key={i} transform={`translate(${b.x} 760)`}>
            <rect width={320} height={70} fill={b.c} opacity={0.4} stroke={INK} strokeWidth={6} />
            <text x={160} y={52} textAnchor="middle" fontFamily="B8" fontSize={40} fill="#fff" stroke={INK} strokeWidth={2} paintOrder="stroke">block {i + 1}</text>
          </g>
        ))}
        <g transform={`translate(${t2} 740) scale(0.45)`}><Car upstop={1} dog={1} bar={1} fin={1} spin={f * 6} /></g>
        <g transform={`translate(${t1 + 40} 740) scale(0.45)`}><Car upstop={1} dog={1} bar={1} fin={1} /></g>
        {/* signal light */}
        <g transform="translate(680 560)">
          <rect x={-30} y={-70} width={60} height={140} rx={20} fill={INK} />
          <circle cy={-32} r={22} fill={occupied2 ? RED : '#552222'} />
          <circle cy={32} r={22} fill={occupied2 ? '#225522' : GREEN} />
        </g>
      </svg>
      {f > 150 && f < 250 && <Pill text="wait!" x={380} y={960} at={150} bg={RED} size={56} />}
      <Part text="BLOCK SYSTEM" x={540} y={1120} at={180} />
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const ring = 0.5 + 0.5 * Math.sin(f / 4);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', ...lab(70)}}>remember these?</div>
      <Stage s={1.4} y={900}>
        <Car upstop={1} dog={1} bar={1} fin={1} rider spin={f * 8} />
        <circle cx={-110} cy={42} r={48 + ring * 10} fill="none" stroke={YEL} strokeWidth={9} />
        <circle cx={110} cy={42} r={48 + ring * 10} fill="none" stroke={YEL} strokeWidth={9} />
      </Stage>
      {['upstop wheels', 'lift hill', 'anti-rollback', 'lap bar', 'teardrop loop', 'magnetic brakes', 'blocks'].map((t, i) =>
        f > 20 + i * 12 ? <div key={t} style={{position: 'absolute', left: 60 + (i % 2) * 500, top: 1080 + Math.floor(i / 2) * 64, ...lab(40, YEL), transform: `scale(${sp(f, 20 + i * 12)})`}}>✓ {t}</div> : null
      )}
      {f > 130 && <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', ...lab(64, '#fff'), transform: `scale(${sp(f, 130)})`}}>and that's how you build a...</div>}
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: RED},
  car: {C: CarScene, hue: SKY},
  upstop: {C: Upstop, hue: TEAL},
  lift: {C: Lift, hue: ORG},
  ratchet: {C: Ratchet, hue: YEL},
  bars: {C: Bars, hue: PINK},
  loop: {C: Loop, hue: SKY},
  brakes: {C: Brakes, hue: RED},
  blocks: {C: Blocks, hue: GREEN},
  cta: {C: Outro, hue: YEL},
};
