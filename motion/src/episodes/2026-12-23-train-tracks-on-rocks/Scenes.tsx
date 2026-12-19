import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, YEL, TEAL, RED, CREAM, ORG, clamp, ease, layout, Pill, SceneMap} from '../../kit';
import timing from './timing.json';

// Things Explained format: rookie on a railroad track crew, Gus and his cactus in a gravel pot (running gag).
// Facts (research.md): ballast spreads tie loads and holds ties laterally (Wikipedia / Solomon 2001), drains water,
// good ballast is angular (Rail Engineer); welded rail above its neutral temperature builds compressive force and
// buckles where ballast resistance is weak (US DOT Volpe Center): 12-28 in on tangent track, ~38 buckling derailments a year.
// All pictures are code; toy characters are the cut-outs in public/powerline/.
export const title = 'why train tracks sit on rocks';
export const segs = timing;

const RAIL = '#A9B3BF', TIE = '#7A4A2A', STONE = '#8E9198', STONE2 = '#6F737B', PEB = '#C9B79A', SOIL = '#7B5A3C', WATER = '#7FD3FF', CACT = '#3DBE7A';
const sp = (f: number, at: number, d = 11) => spring({frame: f - at, fps: FPS, config: {damping: d}});
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/* ---------- shared pieces ---------- */

const Yard: React.FC<{children?: React.ReactNode; sky?: string; ground?: number}> = ({children, sky = '#8EC5FF', ground = 1180}) => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${sky} 0%, #D9EEFF ${(ground / 1920) * 100}%, #9C8F6E ${(ground / 1920) * 100}%, #7E7256 100%)`}}>
    {children}
  </AbsoluteFill>
);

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

/** One stone: angular polygon, or a round pebble. */
const Stone: React.FC<{x: number; y: number; r: number; i: number; round?: boolean; fill?: string}> = ({x, y, r, i, round, fill}) => {
  if (round) return <ellipse cx={x} cy={y} rx={r} ry={r * 0.85} fill={fill ?? PEB} stroke={INK} strokeWidth={3} />;
  const n = 5 + (i % 3);
  const pts = Array.from({length: n}, (_, k) => {
    const a = (k / n) * Math.PI * 2 + rnd(i) * 2;
    const rr = r * (0.7 + 0.45 * rnd(i * 7 + k));
    return `${x + Math.cos(a) * rr},${y + Math.sin(a) * rr}`;
  }).join(' ');
  return <polygon points={pts} fill={fill ?? (i % 2 ? STONE : STONE2)} stroke={INK} strokeWidth={3} strokeLinejoin="round" />;
};

/** Side view of the track: ballast mound, ties, rail. round = pebbles instead of crushed stone. */
const TrackSide: React.FC<{y?: number; round?: number; sink?: number; rain?: number; children?: React.ReactNode}> = ({y = 900, round = 0, sink = 0, rain = 0, children}) => {
  const f = useCurrentFrame();
  const stones: React.ReactNode[] = [];
  let k = 0;
  for (let row = 0; row < 6; row++) {
    const yy = y + 60 + row * 34;
    const half = 380 + row * 40;
    for (let x = 540 - half; x <= 540 + half; x += 40) {
      k++;
      stones.push(<Stone key={k} i={k} x={x + (row % 2) * 18} y={yy} r={20} round={rnd(k) < round} />);
    }
  }
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
      <rect x={0} y={y + 250} width={1080} height={400} fill={SOIL} />
      {stones}
      {[-1, 0, 1, 2, -2].map((d) => <rect key={d} x={540 + d * 170 - 50} y={y + 18 + sink} width={100} height={46} rx={6} fill={TIE} stroke={INK} strokeWidth={5} />)}
      <rect x={60} y={y - 10 + sink} width={960} height={30} rx={6} fill={RAIL} stroke={INK} strokeWidth={5} />
      {rain > 0 && Array.from({length: 18}, (_, i) => {
        const t = ((f * 4 + i * 37) % 420) / 420;
        return <ellipse key={i} cx={120 + (i * 53) % 860} cy={y - 200 + t * 600} rx={6} ry={12} fill={WATER} stroke={INK} strokeWidth={2} opacity={rain} />;
      })}
      {children}
    </svg>
  );
};

/** Top view: two rails over ties, bent by an offset function off(yPos) in px. */
const TrackTop: React.FC<{off: (y: number) => number; round?: number; heat?: number; y0?: number; y1?: number}> = ({off, round = 0, heat = 0, y0 = 380, y1 = 1400}) => {
  const ys: number[] = [];
  for (let yy = y0; yy <= y1; yy += 10) ys.push(yy);
  const rail = (dx: number) => ys.map((yy, i) => `${i ? 'L' : 'M'} ${540 + dx + off(yy)} ${yy}`).join(' ');
  const ties: React.ReactNode[] = [];
  for (let yy = y0 + 20; yy < y1; yy += 64) ties.push(<rect key={yy} x={540 + off(yy) - 200} y={yy - 16} width={400} height={32} rx={5} fill={TIE} stroke={INK} strokeWidth={4} />);
  const bed: React.ReactNode[] = [];
  let k = 0;
  for (let yy = y0; yy < y1; yy += 38) for (let x = -280; x <= 280; x += 40) { k++; bed.push(<Stone key={k} i={k} x={540 + x + off(yy) * 0.3 + (Math.floor(yy / 38) % 2) * 15} y={yy} r={17} round={rnd(k) < round} />); }
  const col = heat > 0 ? `rgb(${169 + 86 * heat},${179 - 40 * heat},${191 - 120 * heat})` : RAIL;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      {bed}
      {ties}
      <path d={rail(-120)} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
      <path d={rail(120)} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
      <path d={rail(-120)} fill="none" stroke={col} strokeWidth={18} strokeLinecap="round" />
      <path d={rail(120)} fill="none" stroke={col} strokeWidth={18} strokeLinecap="round" />
    </svg>
  );
};

/** Gus's cactus in a clay pot of gravel; drain = water running through and out the bottom (0..1). */
const Cactus: React.FC<{x: number; y: number; s?: number; at?: number; pour?: number; drain?: number; cut?: boolean}> = ({x, y, s = 1, at = 0, pour = 0, drain = 0, cut}) => {
  const f = useCurrentFrame();
  const k = f < at ? 0 : sp(f, at, 11) * s;
  return (
    <svg width={400} height={520} viewBox="0 0 400 520" style={{position: 'absolute', left: x - 200, top: y - 260, transform: `scale(${k})`, overflow: 'visible'}}>
      <path d="M 200 220 L 200 70 Q 200 30 230 30 Q 260 30 260 70 L 260 220" fill={CACT} stroke={INK} strokeWidth={7} transform="translate(-30 0)" />
      <path d="M 170 150 L 130 150 Q 110 150 110 120 L 110 90" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
      <path d="M 170 150 L 130 150 Q 110 150 110 120 L 110 90" fill="none" stroke={CACT} strokeWidth={22} strokeLinecap="round" />
      <path d="M 80 220 L 320 220 L 290 440 L 110 440 Z" fill={cut ? '#F1D6B8' : '#D9774A'} stroke={INK} strokeWidth={8} />
      <rect x={70} y={200} width={260} height={36} rx={8} fill="#E58A5C" stroke={INK} strokeWidth={7} />
      {cut && Array.from({length: 30}, (_, i) => <Stone key={i} i={i + 400} x={115 + (i % 6) * 34 + (Math.floor(i / 6) % 2) * 14} y={255 + Math.floor(i / 6) * 36} r={15} />)}
      {cut && [170, 230].map((hx) => <rect key={hx} x={hx - 10} y={430} width={20} height={14} fill={INK} />)}
      <ellipse cx={200} cy={470} rx={140} ry={20} fill="#C96A3E" stroke={INK} strokeWidth={6} />
      {pour > 0 && Array.from({length: 6}, (_, i) => {
        const t = ((f * 3 + i * 20) % 120) / 120;
        return <ellipse key={i} cx={210 + Math.sin(i) * 20} cy={-20 + t * 240} rx={7} ry={12} fill={WATER} stroke={INK} strokeWidth={2} opacity={pour} />;
      })}
      {drain > 0 && Array.from({length: 10}, (_, i) => {
        const t = ((f * 2 + i * 23) % 200) / 200;
        return <ellipse key={i} cx={(i % 2 ? 170 : 230) + Math.sin(i * 3) * 30 * (1 - t)} cy={250 + t * 215} rx={6} ry={10} fill={WATER} stroke={INK} strokeWidth={2} opacity={drain} />;
      })}
    </svg>
  );
};

const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; color?: string; w?: number; p?: number}> = ({x1, y1, x2, y2, color = RED, w = 16, p = 1}) => {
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

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Yard>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + f / 900})`, transformOrigin: '50% 60%'}}>
        <TrackSide y={950} />
      </div>
      <Toy who="you" x={60} h={420} at={6} bottom={1000} />
      {f > 70 && <Pill text="ROCKS?" x={760} y={560} at={70} bg={YEL} color={INK} size={72} />}
    </Yard>
  );
};

const Gus: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Yard>
      <TrackSide y={1080} />
      <Toy who="gus" x={40} h={560} at={4} bottom={1180} />
      <Cactus x={760} y={930} s={0.9} at={60} pour={f > 90 && f < 170 ? 1 : 0} />
      {f > 160 && <Pill text="RULE: every tie gets its rocks" x={540} y={470} at={160} bg={INK} size={44} />}
    </Yard>
  );
};

const Job: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Yard sky="#BFE1FF" ground={300}>
      <TrackTop off={(y) => ((y - 380) / 1020) ** 2 * 260} />
      <Toy who="you" x={640} h={380} at={10} bottom={1420} />
      <Pill text="DUE: MONDAY" x={300} y={470} at={20} bg={RED} size={56} />
      {f > 100 && <Face name="sweat" x={260} y={1200} size={220} at={100} />}
    </Yard>
  );
};

const Instinct: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #FFE7A8, #FFC65C)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 12}, (_, i) => <Stone key={i} i={i} x={180 + (i % 4) * 60} y={700 + Math.floor(i / 4) * 60} r={34} />)}
        {f > 60 && Array.from({length: 12}, (_, i) => <Stone key={'r' + i} i={i} round x={720 + (i % 4) * 60} y={700 + Math.floor(i / 4) * 60} r={30} />)}
      </svg>
      <div style={{position: 'absolute', left: 120, width: 360, top: 900, textAlign: 'center', fontFamily: 'B8', fontSize: 50, color: INK}}>sharp + dirty</div>
      {f > 60 && <div style={{position: 'absolute', left: 600, width: 360, top: 900, textAlign: 'center', fontFamily: 'B8', fontSize: 50, color: INK}}>smooth + clean</div>}
      <Face name="idea" x={540} y={1200} size={240} at={20} />
      <Pill text="why not pebbles?" x={540} y={470} at={8} bg={TEAL} color={INK} size={56} />
    </AbsoluteFill>
  );
};

const How: React.FC = () => {
  const f = useCurrentFrame();
  const press = f > 40 ? Math.min(1, (f - 40) / 30) : 0;
  return (
    <Yard>
      <TrackSide y={760} sink={press * 6}>
        <Arrow x1={540} y1={480} x2={540} y2={740} p={press} color={ORG} />
        {f > 110 && [-1, -0.5, 0, 0.5, 1].map((d, i) => <Arrow key={i} x1={540} y1={840} x2={540 + d * 330} y2={1080} p={lerp(f, 110 + i * 4, 140 + i * 4, 0, 1)} color={YEL} w={10} />)}
        {f > 190 && [-170, 170].map((dx) => <g key={dx}><Arrow x1={540 + dx - 120} y1={800} x2={540 + dx - 62} y2={800} p={1} color={TEAL} w={9} /><Arrow x1={540 + dx + 120} y1={800} x2={540 + dx + 62} y2={800} p={1} color={TEAL} w={9} /></g>)}
      </TrackSide>
      {f > 40 && <Pill text="train weight" x={760} y={540} at={40} bg={ORG} size={44} />}
      {f > 120 && <Pill text="spread into the ground" x={540} y={1150} at={120} bg={YEL} color={INK} size={44} />}
      {f > 190 && <Pill text="hold each tie" x={540} y={1260} at={190} bg={TEAL} color={INK} size={44} />}
    </Yard>
  );
};

const Swap: React.FC = () => {
  const f = useCurrentFrame();
  const r = lerp(f, 40, 110, 0, 1);
  return (
    <Yard>
      <TrackSide y={1000} round={r}>
        {f > 40 && f < 120 && Array.from({length: 14}, (_, i) => {
          const t = ((f - 40) * 2 + i * 13) % 80 / 80;
          return <Stone key={i} i={i} round x={700 + (i % 5) * 30} y={560 + t * 420} r={18} />;
        })}
      </TrackSide>
      <Toy who="you" x={640} h={400} at={4} bottom={1000} />
      <Cactus x={300} y={880} s={0.5} at={0} pour={1} />
      <Toy who="gus" x={-20} h={330} at={0} bottom={1000} flip />
    </Yard>
  );
};

const Train: React.FC = () => {
  const f = useCurrentFrame();
  const creep = lerp(f, 90, 240, 0, 70);
  const ty = lerp(f, 0, 140, -500, 1800);
  return (
    <Yard sky="#BFE1FF" ground={300}>
      <TrackTop off={(y) => ((y - 380) / 1020) ** 2 * 260 + creep * Math.sin(((y - 380) / 1020) * Math.PI)} round={1} />
      {f < 150 && <div style={{position: 'absolute', left: 540 + ((Math.max(380, Math.min(1400, ty + 300)) - 380) / 1020) ** 2 * 260 - 190, top: ty, width: 380, height: 600, borderRadius: 40, background: '#E84855', border: `8px solid ${INK}`, boxShadow: `0 14px 0 ${INK}`}}><div style={{margin: 40, height: 140, borderRadius: 20, background: '#9FD8FF', border: `6px solid ${INK}`}} /></div>}
      {f > 120 && <svg width={1080} height={1920} style={{position: 'absolute'}}><Arrow x1={840} y1={900} x2={1000} y2={900} p={lerp(f, 120, 150, 0, 1)} /></svg>}
      {f > 120 && <Pill text="ties creep sideways" x={540} y={470} at={120} bg={RED} size={50} />}
    </Yard>
  );
};

const Heat: React.FC = () => {
  const f = useCurrentFrame();
  const h = lerp(f, 0, 120, 0, 1);
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${h > 0.5 ? '#FFB25C' : '#FFD58A'}, #FF7A3D)`}}>
      <div style={{position: 'absolute', left: 760, top: 340, width: 200, height: 200, borderRadius: 100, background: YEL, border: `8px solid ${INK}`, boxShadow: `0 0 ${60 * h}px ${YEL}`}} />
      <TrackTop off={() => 0} heat={h} round={1} y0={620} y1={1400} />
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {f > 100 && <><Arrow x1={540} y1={640} x2={540} y2={780} p={lerp(f, 100, 125, 0, 1)} /><Arrow x1={540} y1={1390} x2={540} y2={1250} p={lerp(f, 100, 125, 0, 1)} /></>}
        {f > 160 && <Arrow x1={680} y1={1010} x2={860} y2={1010} p={lerp(f, 160, 185, 0, 1)} color={ORG} w={20} />}
      </svg>
      <Pill text="STEEL GROWS IN HEAT" x={330} y={470} at={30} bg={RED} size={46} />
    </AbsoluteFill>
  );
};

const Kink: React.FC = () => {
  const f = useCurrentFrame();
  const k = lerp(f, 40, 60, 0, 1);
  const bump = (y: number) => k * 95 * Math.exp(-(((y - 900) / 200) ** 2)) * Math.sin((y - 900) / 130 + 0.6);
  return (
    <Yard sky="#FFD58A" ground={300}>
      <TrackTop off={bump} round={1} heat={0.6} />
      {f > 44 && f < 56 && <AbsoluteFill style={{background: '#fff', opacity: (56 - f) / 12 * 0.6}} />}
      {f > 120 && <Pill text="1-2 ft out of line" x={540} y={470} at={120} bg={RED} size={56} />}
      {f > 70 && <Face name="shocked" x={880} y={1250} size={220} at={70} />}
    </Yard>
  );
};

const Count: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(lerp(f, 6, 50, 0, 38));
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #2A2F45, #12162A)'}}>
      <div style={{position: 'absolute', top: 560, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 260, color: YEL, textShadow: `0 10px 0 ${INK}`}}>≈{n}</div>
      <div style={{position: 'absolute', top: 880, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 64, color: '#fff'}}>buckling derailments a year</div>
      <div style={{position: 'absolute', top: 980, width: '100%', textAlign: 'center', fontFamily: 'B6', fontSize: 40, color: '#AAB'}}>U.S., 5-year average (US DOT Volpe Center)</div>
    </AbsoluteFill>
  );
};

const Back: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Yard>
      <TrackSide y={1080} round={1} />
      <Toy who="gus" x={60} h={560} at={4} bottom={1180} />
      <Cactus x={820} y={900} s={0.9} at={0} />
      {f > 60 && <svg width={1080} height={1920} style={{position: 'absolute'}}><Arrow x1={420} y1={760} x2={640} y2={820} p={lerp(f, 60, 80, 0, 1)} color={YEL} /></svg>}
      <Pill text="MONDAY" x={540} y={470} at={6} bg={INK} size={50} />
    </Yard>
  );
};

const Pot: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #CFF3E3, #7FD1B0)'}}>
      <Cactus x={540} y={860} s={1.6} at={0} cut pour={f < 110 ? 1 : 0} drain={f > 40 ? 1 : 0} />
      {f > 100 && <Pill text="no puddle, no mud" x={540} y={1330} at={100} bg={TEAL} color={INK} size={52} />}
    </AbsoluteFill>
  );
};

const Drain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Yard sky="#7F8FA8">
      <TrackSide y={760} rain={1}>
        {f > 60 && [300, 540, 780].map((x, i) => <Arrow key={x} x1={x} y1={880} x2={x} y2={1080} p={lerp(f, 60 + i * 6, 90 + i * 6, 0, 1)} color={WATER} w={12} />)}
      </TrackSide>
      <Pill text="JOB 2: DRAINAGE" x={540} y={470} at={10} bg={WATER} color={INK} size={54} />
    </Yard>
  );
};

const Sharp: React.FC = () => {
  const f = useCurrentFrame();
  const shake = Math.sin(f / 2) * 8;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #FFE7A8, #FFC65C)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform="translate(0 0)">{Array.from({length: 16}, (_, i) => <Stone key={i} i={i + 50} x={150 + (i % 4) * 66} y={640 + Math.floor(i / 4) * 66} r={40} />)}</g>
        {f > 150 && <g transform={`translate(${shake} 0)`}>{Array.from({length: 16}, (_, i) => <Stone key={'r' + i} i={i} round x={690 + (i % 4) * 66 + (f > 160 ? Math.sin(f / 4 + i) * 14 : 0)} y={640 + Math.floor(i / 4) * 66} r={30} />)}</g>}
      </svg>
      <Pill text="LOCK" x={250} y={1000} at={50} bg={TEAL} color={INK} size={64} />
      {f > 150 && <Pill text="ROLL" x={790} y={1000} at={150} bg={RED} size={64} />}
      {f > 90 && <Pill text="railroads want angular stone" x={540} y={470} at={90} bg={INK} size={44} />}
    </AbsoluteFill>
  );
};

/** End-on cross-section: tie with rails, ballast shoulder past the tie ends pushing back. */
const Shoulder: React.FC = () => {
  const f = useCurrentFrame();
  const stones: React.ReactNode[] = [];
  let k = 0;
  for (let row = 0; row < 5; row++) {
    const half = 300 + row * 70;
    for (let x = 540 - half; x <= 540 + half; x += 44) { k++; stones.push(<Stone key={k} i={k + 900} x={x} y={880 + row * 40} r={22} />); }
  }
  return (
    <Yard>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <rect x={0} y={1080} width={1080} height={400} fill={SOIL} />
        {stones}
        <rect x={280} y={820} width={520} height={54} rx={8} fill={TIE} stroke={INK} strokeWidth={6} />
        {[400, 680].map((x) => <path key={x} d={`M ${x - 40} 820 L ${x + 40} 820 L ${x + 14} 790 L ${x + 14} 750 L ${x + 30} 740 L ${x - 30} 740 L ${x - 14} 750 L ${x - 14} 790 Z`} fill={RAIL} stroke={INK} strokeWidth={5} />)}
        {f > 40 && [0, 1].map((i) => <ellipse key={i} cx={i ? 870 : 210} cy={900} rx={110} ry={60} fill="none" stroke={YEL} strokeWidth={10} opacity={lerp(f, 40, 60, 0, 1)} />)}
        {f > 110 && <Arrow x1={560} y1={700} x2={760} y2={700} p={lerp(f, 110, 135, 0, 1)} color={ORG} w={18} />}
        {f > 150 && <Arrow x1={980} y1={860} x2={830} y2={860} p={lerp(f, 150, 175, 0, 1)} color={TEAL} w={18} />}
      </svg>
      <Pill text="SHOULDER" x={870} y={1010} at={40} bg={YEL} color={INK} size={44} />
      {f > 110 && <Pill text="hot rail pushes" x={660} y={600} at={110} bg={ORG} size={42} />}
      {f > 150 && <Pill text="rocks push back" x={540} y={1180} at={150} bg={TEAL} color={INK} size={46} />}
    </Yard>
  );
};

const Contrast: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #2A2F45, #12162A)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 6}, (_, i) => <Stone key={i} i={i} round x={270 + (i % 3) * 96} y={660 + Math.floor(i / 3) * 96} r={42} />)}
        {f > 60 && Array.from({length: 6}, (_, i) => <Stone key={'s' + i} i={i + 30} x={620 + (i % 3) * 96} y={660 + Math.floor(i / 3) * 96} r={50} />)}
      </svg>
      <Pill text="smooth ✗" x={370} y={950} at={6} bg={RED} size={60} />
      {f > 60 && <Pill text="sharp ✓" x={710} y={950} at={60} bg={TEAL} color={INK} size={60} />}
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  return (
    <Yard>
      <TrackSide y={1080} />
      <Cactus x={780} y={880} s={0.9} at={0} />
      <Toy who="gus" x={20} h={520} at={0} bottom={1180} />
      <Face name="laugh" x={760} y={1300} size={200} at={20} />
    </Yard>
  );
};

/* ---------- pinned title + HUD meter ---------- */
const GRIP: Record<string, number> = {hook: 0.9, gus: 0.9, job: 0.9, instinct: 0.85, how: 0.9, swap: 0.5, train: 0.3, heat: 0.2, kink: 0.05, count: 0.05, back: 0.1, pot: 0.3, drain: 0.6, sharp: 0.85, shoulder: 0.95, contrast: 0.95, end: 0.95};
export const Overlay: React.FC = () => {
  const f = useCurrentFrame();
  const {starts, lens} = layout(timing);
  let i = starts.findIndex((s, k) => f >= s && f < s + lens[k]);
  if (i < 0) i = f < starts[0] ? 0 : starts.length - 1;
  const id = timing[i].id, prev = i > 0 ? timing[i - 1].id : id;
  const v = interpolate(f - starts[i], [0, 25], [GRIP[prev], GRIP[id]], {...clamp, easing: ease});
  const col = v < 0.3 ? RED : v < 0.6 ? ORG : TEAL;
  return (
    <>
      <div style={{position: 'absolute', top: 80, left: 40, right: 40, textAlign: 'center', fontFamily: 'B8', fontSize: 68, lineHeight: 1.05, color: '#fff', textShadow: `0 6px 0 ${INK}, 4px 4px 0 ${INK}, -4px 4px 0 ${INK}`}}>
        WHY ARE TRAIN TRACKS ON <span style={{color: YEL}}>ROCKS?</span>
      </div>
      <div style={{position: 'absolute', top: 250, right: 50, width: 300, background: CREAM, border: `5px solid ${INK}`, borderRadius: 22, padding: '10px 16px', boxShadow: `0 6px 0 ${INK}`}}>
        <div style={{fontFamily: 'B8', fontSize: 30, color: INK, display: 'flex', justifyContent: 'space-between'}}><span>TRACK GRIP</span><span style={{color: col}}>{Math.round(v * 100)}%</span></div>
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
  job: {hue: RED, C: Job},
  instinct: {hue: YEL, C: Instinct},
  how: {hue: ORG, C: How},
  swap: {hue: YEL, C: Swap},
  train: {hue: RED, C: Train},
  heat: {hue: ORG, C: Heat},
  kink: {hue: RED, C: Kink},
  count: {hue: RED, C: Count},
  back: {hue: TEAL, C: Back},
  pot: {hue: TEAL, C: Pot},
  drain: {hue: TEAL, C: Drain},
  sharp: {hue: YEL, C: Sharp},
  shoulder: {hue: ORG, C: Shoulder},
  contrast: {hue: TEAL, C: Contrast},
  end: {hue: YEL, C: End},
};
