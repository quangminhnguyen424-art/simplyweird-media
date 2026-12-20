import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, YEL, TEAL, RED, clamp, ease, Pill, SceneMap} from '../../kit';
import timing from './timing.json';

// Zack D Films style (recipe 2Z): "what happens if" hook, deadpan "you", a new shot every 1.5-3 s.
// Facts (research.md): side flash from a struck tree (NWS), millions of volts in a fraction of a second, cardiac arrest
// causes most deaths, eardrums, clothes on fire, Lichtenberg figures gone in 2 days in a 2020 NEJM case, ~90% survive,
// long-term nerve pain / memory / concentration (Live Science; NWS lightning odds). All code, no SVG blur filters.
export const title = 'what happens if you get struck by lightning';
export const segs = timing;

const NIGHT = '#0A0E24', SKIN = '#F2C9A0', SHIRT = '#3A7BD5', BOLT = '#EAF4FF', GLOW = '#9FD4FF';
const sp = (f: number, at: number, d = 11) => spring({frame: f - at, fps: FPS, config: {damping: d}});
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

type Cam = {x: number; y: number; s: number};
const Shot: React.FC<{cuts: [number, Cam][]; children: React.ReactNode}> = ({cuts, children}) => {
  const f = useCurrentFrame();
  let c = cuts[0][1], last = 0;
  for (const [at, cam] of cuts) if (f >= at) { c = cam; last = at; }
  const s = c.s * (1 + Math.min(1, (f - last) / 90) * 0.06);
  return <AbsoluteFill style={{transform: `translate(${540 - c.x * s}px, ${860 - c.y * s}px) scale(${s})`, transformOrigin: '0 0'}}>{children}</AbsoluteFill>;
};

/** Jagged bolt from (x1,y1) to (x2,y2). */
const boltPath = (x1: number, y1: number, x2: number, y2: number, seed: number, n = 9) => {
  let d = `M ${x1} ${y1}`;
  for (let i = 1; i < n; i++) {
    const t = i / n;
    d += ` L ${x1 + (x2 - x1) * t + (rnd(seed + i) - 0.5) * 90} ${y1 + (y2 - y1) * t}`;
  }
  return d + ` L ${x2} ${y2}`;
};
const Bolt: React.FC<{d: string; on: number}> = ({d, on}) => on <= 0 ? null : (
  <g opacity={on}>
    <path d={d} fill="none" stroke={GLOW} strokeWidth={40} strokeLinejoin="round" opacity={0.25} />
    <path d={d} fill="none" stroke={GLOW} strokeWidth={18} strokeLinejoin="round" opacity={0.6} />
    <path d={d} fill="none" stroke={BOLT} strokeWidth={8} strokeLinejoin="round" />
  </g>
);

/** Storm field: clouds, rain, grass. flash 0..1 brightens everything. */
const Storm: React.FC<{flash?: number; children?: React.ReactNode}> = ({flash = 0, children}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, #1A2040 0%, #2A3358 60%, #1E3A24 60%, #12261A 100%)`}}>
      {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{position: 'absolute', left: -100 + i * 260, top: 120 + (i % 2) * 60, width: 420, height: 200, borderRadius: 100, background: '#3A4266'}} />)}
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 60}, (_, i) => {
          const y = ((i * 97 + f * 38) % 1500) + 250;
          const x = (i * 71) % 1080;
          return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 46} stroke="#9FB4E0" strokeWidth={3} opacity={0.5} />;
        })}
      </svg>
      {children}
      <AbsoluteFill style={{background: '#fff', opacity: flash * 0.7}} />
    </AbsoluteFill>
  );
};

const Tree: React.FC<{x: number; y: number; burn?: number}> = ({x, y, burn = 0}) => (
  <svg width={1080} height={1920} style={{position: 'absolute'}}>
    <path d={`M ${x - 30} ${y} L ${x - 20} ${y - 420} L ${x + 20} ${y - 420} L ${x + 30} ${y} Z`} fill="#4A2E1A" stroke="#1A0F08" strokeWidth={6} />
    {burn > 0 && <path d={`M ${x - 4} ${y - 420} l 8 120 l -10 90 l 8 120 l -6 90`} fill="none" stroke="#FF8A3D" strokeWidth={6} opacity={burn} />}
    {[[0, -560, 190], [-120, -470, 140], [120, -470, 140], [0, -440, 150]].map(([dx, dy, r], i) => (
      <circle key={i} cx={x + dx} cy={y + dy} r={r} fill={i % 2 ? '#1F4A2A' : '#2A5E36'} stroke="#0E2414" strokeWidth={6} />
    ))}
  </svg>
);

/** Full-body figure. xray = see-through with nerve/vessel lines; current 0..1 lights them up. */
const Person: React.FC<{x: number; y: number; s?: number; xray?: number; current?: number; fire?: number; scared?: boolean}> = ({x, y, s = 1, xray = 0, current = 0, fire = 0, scared}) => {
  const f = useCurrentFrame();
  const body = xray ? 'rgba(154,182,255,0.12)' : SHIRT;
  const skin = xray ? 'rgba(154,182,255,0.12)' : SKIN;
  const st = xray ? '#9AB6FF' : '#1A1A2A';
  const paths = ['M 0 -170 L 0 140', 'M 0 -60 L -110 60', 'M 0 -60 L 110 60', 'M 0 140 L -50 380', 'M 0 140 L 50 380'];
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
      <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
        <rect x={-70} y={140} width={56} height={250} rx={22} fill={xray ? skin : '#2A3560'} stroke={st} strokeWidth={6} />
        <rect x={14} y={140} width={56} height={250} rx={22} fill={xray ? skin : '#2A3560'} stroke={st} strokeWidth={6} />
        <rect x={-130} y={-70} width={50} height={200} rx={24} fill={body} stroke={st} strokeWidth={6} />
        <rect x={80} y={-70} width={50} height={200} rx={24} fill={body} stroke={st} strokeWidth={6} />
        <rect x={-85} y={-90} width={170} height={250} rx={40} fill={body} stroke={st} strokeWidth={6} />
        <circle cx={0} cy={-170} r={80} fill={skin} stroke={st} strokeWidth={6} />
        {!xray && <><circle cx={-26} cy={-175} r={scared ? 11 : 8} fill="#1A1A2A" /><circle cx={26} cy={-175} r={scared ? 11 : 8} fill="#1A1A2A" />
          {scared ? <ellipse cx={0} cy={-130} rx={14} ry={18} fill="#7A3B2A" /> : <path d="M -22 -130 L 22 -130" stroke="#7A3B2A" strokeWidth={6} />}</>}
        {xray > 0 && <path d="M -20 -40 C -50 -70 -60 -20 -20 10 L 0 30 L 20 10 C 60 -20 50 -70 20 -40 C 10 -50 -10 -50 -20 -40 Z" fill="#FF5A6E" opacity={0.85} />}
        {xray > 0 && paths.map((d, i) => (
          <g key={i}>
            <path d={d} stroke={GLOW} strokeWidth={22} opacity={0.2 * current} strokeLinecap="round" />
            <path d={d} stroke={current > 0 ? '#fff' : '#6F86C8'} strokeWidth={6} strokeLinecap="round" strokeDasharray={current > 0 ? '30 18' : 'none'} strokeDashoffset={-f * 12} opacity={0.6 + 0.4 * current} />
          </g>
        ))}
        {fire > 0 && Array.from({length: 7}, (_, i) => {
          const t = ((f * 1.5 + i * 13) % 40) / 40;
          return <path key={i} d={`M ${-60 + i * 20} ${120 - t * 80} q 12 -30 0 -60 q -12 30 0 60`} fill={i % 2 ? '#FF8A3D' : YEL} opacity={fire * (1 - t)} />;
        })}
      </g>
    </svg>
  );
};

const Tag: React.FC<{text: string; at: number; y?: number; color?: string}> = ({text, at, y = 300, color = TEAL}) => {
  const f = useCurrentFrame();
  return f < at ? null : (
    <div style={{position: 'absolute', left: 60, top: y, fontFamily: 'B8', fontSize: 42, color, letterSpacing: 2, opacity: lerp(f, at, at + 8, 0, 1), borderLeft: `8px solid ${color}`, paddingLeft: 18, textShadow: '0 3px 10px rgba(0,0,0,0.8)'}}>{text}</div>
  );
};
const Big: React.FC<{text: string; at: number; y: number; color?: string; size?: number}> = ({text, at, y, color = '#fff', size = 140}) => {
  const f = useCurrentFrame();
  return f < at ? null : (
    <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, transform: `scale(${sp(f, at, 9)})`, textShadow: '0 8px 30px rgba(0,0,0,0.85)'}}>{text}</div>
  );
};

const TX = 340, GROUND = 1160, PX = 700;
const MAIN = boltPath(TX + 40, 0, TX, GROUND - 600, 3, 10);
const SIDE = boltPath(TX + 40, GROUND - 420, PX, GROUND - 620, 9, 5);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const on = f > 8 && f < 22 ? 1 : 0;
  return (
    <Storm flash={on}>
      <Shot cuts={[[0, {x: 540, y: 860, s: 1}], [40, {x: PX, y: GROUND - 650, s: 1.8}]]}>
        <svg width={1080} height={1920} style={{position: 'absolute'}}><Bolt d={boltPath(800, 0, 900, GROUND, 41, 10)} on={on} /></svg>
        <Tree x={TX} y={GROUND} />
        <Person x={PX} y={GROUND - 350} s={0.9} scared={f > 20} />
      </Shot>
    </Storm>
  );
};

const TreeScene: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Storm>
      <Shot cuts={[[0, {x: 520, y: 760, s: 0.95}], [50, {x: TX, y: GROUND - 520, s: 1.6}]]}>
        <Tree x={TX} y={GROUND} />
        <Person x={PX - 220} y={GROUND - 350} s={0.9} />
      </Shot>
      {f > 50 && <Pill text="under a tree" x={540} y={1300} at={50} bg={RED} size={56} />}
    </Storm>
  );
};

const Side: React.FC = () => {
  const f = useCurrentFrame();
  const main = f >= 28 && f < 48 ? 1 : 0;
  const side = f >= 32 && f < 52 ? 1 : 0;
  return (
    <Storm flash={main}>
      <Shot cuts={[[0, {x: 540, y: 860, s: 1}], [60, {x: (TX + PX) / 2, y: GROUND - 520, s: 1.5}]]}>
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <Bolt d={MAIN} on={main} />
          <Bolt d={SIDE} on={side} />
        </svg>
        <Tree x={TX} y={GROUND} burn={f > 30 ? 1 : 0} />
        <Person x={PX} y={GROUND - 350} s={0.9} scared />
      </Shot>
      {f > 60 && <Tag text="SIDE FLASH" at={60} y={300} color={GLOW} />}
    </Storm>
  );
};

const Volts: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, #1E2A5A 0%, ${NIGHT} 75%)`}}>
      <Shot cuts={[[0, {x: 540, y: 820, s: 1.1}], [55, {x: 540, y: 700, s: 1.9}]]}>
        <svg width={1080} height={1920} style={{position: 'absolute'}}><Bolt d={boltPath(540, 0, 540, 500, 17, 6)} on={f < 50 ? 1 : 0.4} /></svg>
        <Person x={540} y={720} s={1} xray={1} current={1} />
      </Shot>
      <Big text="MILLIONS OF VOLTS" at={4} y={300} color={YEL} size={86} />
      <Tag text="< 1 SECOND" at={40} y={1250} color={GLOW} />
    </AbsoluteFill>
  );
};

/** Heart close-up then an ECG trace: normal, scrambled, flat. */
const Heart: React.FC = () => {
  const f = useCurrentFrame();
  const pts: string[] = [];
  for (let x = 0; x <= 1080; x += 6) {
    const tt = x + f * 10;
    let y = 0;
    if (f < 50) y = (tt % 260 > 120 && tt % 260 < 150) ? -Math.sin(((tt % 260) - 120) / 30 * Math.PI) * 180 : 0;
    else if (f < 102) y = Math.sin(tt / 9) * 70 + Math.sin(tt / 4.3) * 40;
    else y = 0;
    pts.push(`${x},${900 + y}`);
  }
  return (
    <AbsoluteFill style={{background: '#06140C'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 18}, (_, i) => <line key={i} x1={i * 60} y1={500} x2={i * 60} y2={1300} stroke="#0E3A20" strokeWidth={2} />)}
        <polyline points={pts.join(' ')} fill="none" stroke="#38E07A" strokeWidth={10} strokeLinejoin="round" />
        <polyline points={pts.join(' ')} fill="none" stroke="#38E07A" strokeWidth={26} opacity={0.2} />
      </svg>
      <Tag text={f < 50 ? 'NORMAL RHYTHM' : f < 102 ? 'RHYTHM THROWN OFF' : 'CARDIAC ARREST'} at={0} y={330} color={f < 102 ? '#38E07A' : RED} />
      {f > 130 && <Pill text="the #1 killer" x={540} y={1250} at={130} bg={RED} size={60} />}
    </AbsoluteFill>
  );
};

const Ears: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 70) {
    const ring = lerp(f, 10, 40, 0, 1);
    return (
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, #2A1E40 0%, ${NIGHT} 75%)`}}>
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <path d="M 620 500 C 860 460 880 760 760 860 C 700 910 720 1000 640 1040 C 560 1080 520 980 560 940" fill={SKIN} stroke="#1A1A2A" strokeWidth={10} />
          <path d="M 660 600 C 780 600 780 760 700 800" fill="none" stroke="#C99B74" strokeWidth={10} />
          {[1, 2, 3].map((i) => <circle key={i} cx={600} cy={760} r={ring * 120 * i} fill="none" stroke={GLOW} strokeWidth={8} opacity={(1 - ring) * 0.9} />)}
        </svg>
        <Tag text="EARDRUMS" at={4} y={330} color={GLOW} />
      </AbsoluteFill>
    );
  }
  return (
    <Storm>
      <Shot cuts={[[70, {x: PX, y: GROUND - 450, s: 1.6}]]}>
        <Tree x={TX} y={GROUND} burn={1} />
        <Person x={PX} y={GROUND - 350} s={0.9} fire={lerp(f, 76, 90, 0, 1)} scared />
      </Shot>
    </Storm>
  );
};

/** Lichtenberg figure: branching red lines grow on an arm, then fade (2 days). */
const Fern: React.FC = () => {
  const f = useCurrentFrame();
  const grow = lerp(f, 10, 90, 0, 1);
  const fade = f > 190 ? lerp(f, 190, 240, 1, 0.08) : 1;
  const branches: React.ReactNode[] = [];
  const draw = (x: number, y: number, a: number, len: number, depth: number, id: number) => {
    if (depth > 5 || len < 14) return;
    const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
    const show = Math.max(0, Math.min(1, grow * 6 - depth));
    if (show <= 0) return;
    branches.push(<line key={id} x1={x} y1={y} x2={x + (x2 - x) * show} y2={y + (y2 - y) * show} stroke="#D9455A" strokeWidth={Math.max(2, 14 - depth * 2.5)} strokeLinecap="round" />);
    draw(x2, y2, a - 0.45 - rnd(id) * 0.3, len * 0.72, depth + 1, id * 2 + 1);
    draw(x2, y2, a + 0.45 + rnd(id + 7) * 0.3, len * 0.72, depth + 1, id * 2 + 2);
  };
  draw(540, 1300, -Math.PI / 2, 230, 0, 1);
  return (
    <AbsoluteFill style={{background: '#2A1A22'}}>
      <div style={{position: 'absolute', left: 140, top: 380, width: 800, height: 1000, borderRadius: 300, background: SKIN, transform: `scale(${1 + f / 1500})`}} />
      <svg width={1080} height={1920} style={{position: 'absolute', opacity: fade}}>{branches}</svg>
      <Tag text="LICHTENBERG FIGURE" at={60} y={280} color="#FF8FA0" />
      {f > 190 && <Pill text="gone in 2 days" x={540} y={1300} at={190} bg={TEAL} color="#06232A" size={56} />}
    </AbsoluteFill>
  );
};

const Survive: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, #1E3A5A 0%, ${NIGHT} 75%)`}}>
      <div style={{position: 'absolute', left: 110, right: 110, top: 420, display: 'flex', flexWrap: 'wrap', gap: 26, justifyContent: 'center'}}>
        {Array.from({length: 10}, (_, i) => {
          const s = sp(f, 4 + i * 4, 10);
          const dead = i === 9;
          return (
            <svg key={i} width={140} height={220} viewBox="-90 -260 180 520" style={{transform: `scale(${s})`}}>
              <circle cx={0} cy={-170} r={80} fill={dead && f > 60 ? '#555' : TEAL} />
              <rect x={-85} y={-80} width={170} height={300} rx={50} fill={dead && f > 60 ? '#555' : TEAL} />
            </svg>
          );
        })}
      </div>
      <Big text="9 OUT OF 10 SURVIVE" at={64} y={1000} color={YEL} size={88} />
    </AbsoluteFill>
  );
};

const After: React.FC = () => {
  const f = useCurrentFrame();
  const items = ['NERVE PAIN', 'MEMORY LOSS', 'TROUBLE FOCUSING'];
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 40%, #3A1E2A 0%, ${NIGHT} 75%)`}}>
      <Shot cuts={[[0, {x: 540, y: 820, s: 1}], [60, {x: 540, y: 600, s: 1.5}]]}>
        <Person x={540} y={720} s={0.95} xray={1} current={0} />
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <path d="M 510 520 C 480 470 540 440 570 480 C 610 470 620 530 590 550 C 600 590 540 600 520 570 C 480 580 470 540 510 520 Z" fill="#FF8FA0" opacity={0.85} />
        </svg>
      </Shot>
      {items.map((t, i) => f > 20 + i * 25 && (
        <div key={t} style={{position: 'absolute', left: 60, top: 1050 + i * 100, fontFamily: 'B8', fontSize: 58, color: '#fff', background: '#5A1E2E', padding: '6px 24px', borderRadius: 14, transform: `scale(${sp(f, 20 + i * 25, 10)})`, transformOrigin: 'left center'}}>{t}</div>
      ))}
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  const inside = f >= 60;
  return (
    <Storm flash={f > 80 && f < 90 ? 0.6 : 0}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <rect x={560} y={760} width={440} height={400} fill="#C9744A" stroke="#1A0F08" strokeWidth={8} />
        <path d="M 530 770 L 780 560 L 1030 770 Z" fill="#5A2E1A" stroke="#1A0F08" strokeWidth={8} />
        <rect x={720} y={920} width={120} height={240} fill={inside ? '#5A3A1A' : '#FFD36B'} stroke="#1A0F08" strokeWidth={6} />
        <rect x={600} y={830} width={90} height={80} fill="#FFD36B" stroke="#1A0F08" strokeWidth={6} />
        {f > 80 && f < 90 && <Bolt d={boltPath(TX + 40, 0, TX, GROUND - 600, 5, 10)} on={1} />}
      </svg>
      <Tree x={TX - 120} y={GROUND} />
      {!inside && <Person x={lerp(f, 0, 58, 480, 780)} y={GROUND - 312} s={0.8} />}
      <Big text="GO INDOORS" at={10} y={300} color={YEL} size={110} />
    </Storm>
  );
};

export const scenes: SceneMap = {
  hook: {hue: GLOW, C: Hook},
  tree: {hue: TEAL, C: TreeScene},
  side: {hue: GLOW, C: Side},
  volts: {hue: YEL, C: Volts},
  heart: {hue: RED, C: Heart},
  ears: {hue: RED, C: Ears},
  fern: {hue: RED, C: Fern},
  survive: {hue: YEL, C: Survive},
  after: {hue: RED, C: After},
  end: {hue: YEL, C: End},
};
