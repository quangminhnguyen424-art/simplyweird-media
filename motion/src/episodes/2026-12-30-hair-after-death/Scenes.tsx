import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, RED, SKY, clamp, ease, Slam, Pill, Huh, SceneMap} from '../../kit';
import timing from './timing.json';

// Simply Weird classic (2M): do hair and nails keep growing after death? Sources (research.md): Live Science (skin dehydrates
// and shrinks, exposing nail and hair that were already there; nails grow about 0.1 mm a day; growth needs glucose; All Quiet
// on the Western Front imagines a dead friend's nails growing in corkscrews), BMJ 2007 "Medical myths" (Vreeman & Carroll:
// desiccation makes skin retract; growth needs hormonal regulation; same list as the 10% brain myth), ISO/IEC 7810 ID-1 card
// thickness 0.76 mm. Flat drawings, no SVG blur filters.
export const title = 'do your hair and nails keep growing after you die?';
export const segs = timing;

const SKIN = '#F2B98E', SKIN2 = '#D98E62', NAIL = '#FBE3E6', NAIL2 = '#E9B8C0', BONE = '#F4E9D0';
const sp = (f: number, at: number, d = 11) => spring({frame: f - at, fps: FPS, config: {damping: d}});
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const lab = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 5px 0 ${INK}`, whiteSpace: 'nowrap'});

const Bg: React.FC<{c1: string; c2: string; children?: React.ReactNode}> = ({c1, c2, children}) => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${c1}, ${c2})`}}>{children}</AbsoluteFill>
);

/** Finger seen from the side, pointing right. dry = 0..1 skin retraction (fold moves back, pad shrinks). Nail plate never changes. */
const Finger: React.FC<{dry?: number; y?: number; s?: number; x?: number; grey?: number; ruler?: boolean}> = ({dry = 0, y = 820, s = 1, x = 0, grey = 0}) => {
  const fold = 640 - dry * 70, pad = 880 - dry * 28, top = -70, bot = 90;
  const skin = grey > 0 ? '#C9B3A4' : SKIN;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* finger body with pad */}
      <path d={`M -200 ${top} L ${pad - 90} ${top + 6} Q ${pad + 10} ${top + 20} ${pad} 20 Q ${pad - 10} ${bot} ${pad - 110} ${bot} L -200 ${bot} Z`} fill={skin} stroke={INK} strokeWidth={7} />
      <path d={`M 120 ${bot - 4} q 30 -24 60 0 M 300 ${bot - 4} q 30 -24 60 0`} stroke={SKIN2} strokeWidth={5} fill="none" />
      {/* nail plate: base at x=560 (hidden under the fold), free edge at 912 */}
      <path d={`M 560 ${top - 4} L 880 ${top + 2} Q 918 ${top + 6} 912 ${top + 34} L 900 ${top + 40} L 560 ${top + 30} Z`} fill={NAIL} stroke={INK} strokeWidth={6} />
      <path d={`M 600 ${top + 6} L 850 ${top + 10}`} stroke="#fff" strokeWidth={6} opacity={0.8} />
      {/* cuticle skin fold covering the nail base */}
      <path d={`M 500 ${top - 14} Q ${fold - 20} ${top - 20} ${fold} ${top + 4} Q ${fold - 10} ${top + 30} ${fold - 60} ${top + 36} L 500 ${top + 36} Z`} fill={skin} stroke={INK} strokeWidth={6} />
    </g>
  );
};

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#3B2F63" c2="#1E1838">
      <svg width={1080} height={1920} style={{position: 'absolute'}}><Finger dry={lerp(f, 10, 90, 0, 1)} x={-580} y={860} s={1.5} /></svg>
      <Slam words={['HAIR', '+', 'NAILS']} at={4} size={140} y={230} gap={10} />
      <div style={{position: 'absolute', top: 430, width: '100%', textAlign: 'center', ...lab(70, YEL), opacity: lerp(f, 30, 40, 0, 1)}}>KEEP GROWING?</div>
      {f > 100 && <div style={{position: 'absolute', top: 1060, width: '100%', textAlign: 'center', ...lab(150, RED), transform: `rotate(-8deg) scale(${sp(f, 100, 8)})`}}>FALSE</div>}
      <Huh mood="shocked" x={930} y={1180} h={190} at={20} />
    </Bg>
  );
};

const Myth: React.FC = () => {
  const f = useCurrentFrame();
  const open = lerp(f, 10, 40, 0, 1), curl = lerp(f, 95, 180, 0, 1);
  const spiral = Array.from({length: 60}, (_, i) => { const t = i / 59 * curl * 4 * Math.PI, r = 10 + t * 9; return `${i ? 'L' : 'M'} ${700 + r * Math.cos(t)} ${760 + r * Math.sin(t)}`; }).join(' ');
  return (
    <Bg c1="#E9D8B4" c2="#C9A979">
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <rect x={160} y={560} width={760} height={520} rx={18} fill="#7A3B2E" stroke={INK} strokeWidth={8} />
        <path d={`M 540 580 L ${540 - 360 * open} 600 L ${540 - 360 * open} 1060 L 540 1060 Z`} fill={CREAM} stroke={INK} strokeWidth={6} />
        <path d="M 540 580 L 900 600 L 900 1060 L 540 1060 Z" fill={CREAM} stroke={INK} strokeWidth={6} />
        {Array.from({length: 9}, (_, i) => <line key={i} x1={210} y1={660 + i * 42} x2={210 + 300 * open} y2={660 + i * 42} stroke="#B9A98A" strokeWidth={8} opacity={open} />)}
        {curl > 0 && <g><rect x={600} y={700} width={40} height={120} rx={14} fill={SKIN} stroke={INK} strokeWidth={5} /><path d={spiral} stroke={NAIL2} strokeWidth={14} fill="none" strokeLinecap="round" /><path d={spiral} stroke={INK} strokeWidth={3} fill="none" opacity={0.5} /></g>}
      </svg>
      <Pill text="A FAMOUS WAR NOVEL" x={540} y={420} at={8} bg={PINK} />
      {curl > 0 && <div style={{position: 'absolute', top: 1140, width: '100%', textAlign: 'center', ...lab(80, YEL), opacity: lerp(f, 110, 120, 0, 1)}}>"CORKSCREWS"</div>}
      <Huh mood="laughing" x={930} y={1200} h={170} at={150} />
    </Bg>
  );
};

/** Nail root close-up: matrix cells dividing and pushing the plate right. alive 0..1 controls the motion and colour. */
const Matrix: React.FC<{alive: number; push: number}> = ({alive, push}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-100} y={560} width={1300} height={640} fill={alive > 0.5 ? '#F4A98A' : '#C9B3A4'} />
      <rect x={-100} y={560} width={1300} height={70} fill={alive > 0.5 ? SKIN : '#C9B3A4'} stroke={INK} strokeWidth={6} />
      <rect x={260 + push} y={700} width={900} height={60} rx={10} fill={NAIL} stroke={INK} strokeWidth={6} />
      {Array.from({length: 18}, (_, i) => {
        const cx = 90 + (i % 6) * 34, cy = 690 + Math.floor(i / 6) * 34, b = alive * (0.5 + 0.5 * Math.sin(f / 6 + i));
        return <g key={i}><circle cx={cx} cy={cy} r={15 + 2 * b} fill={alive > 0.5 ? '#FF8FA3' : '#A99' } stroke={INK} strokeWidth={4} />{b > 0.85 && <circle cx={cx + 12} cy={cy} r={9} fill="#FF8FA3" stroke={INK} strokeWidth={3} />}</g>;
      })}
      <path d="M 300 820 C 420 840, 560 800, 700 830 S 980 820, 1180 840" stroke="#C0392B" strokeWidth={14} fill="none" opacity={alive * 0.8 + 0.2} />
    </g>
  );
};

const Grow: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#FFD9C2" c2="#FFB38A">
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <Matrix alive={1} push={lerp(f, 0, 300, 0, 40)} />
        {f > 180 && Array.from({length: 6}, (_, i) => { const t = ((f - 180) / 50 + i / 6) % 1; return <g key={i} transform={`translate(${1150 - t * 1000} ${830 + Math.sin(t * 9 + i) * 10})`}><polygon points="0,-14 12,-7 12,7 0,14 -12,7 -12,-7" fill={YEL} stroke={INK} strokeWidth={3} /></g>; })}
      </svg>
      <Pill text="CELLS DIVIDING" x={540} y={420} at={70} bg={TEAL} />
      {f > 200 && <Pill text="FUEL: GLUCOSE" x={540} y={1100} at={200} bg={ORG} />}
      {f > 250 && <Pill text="+ HORMONE SIGNALS" x={540} y={1200} at={250} bg={PINK} />}
    </Bg>
  );
};

const Stop: React.FC = () => {
  const f = useCurrentFrame();
  const flat = f > 25;
  const line = Array.from({length: 60}, (_, i) => { const x = 80 + i * 16, ph = (i + f) % 20; const yy = !flat || i > 40 - (f - 25) ? 0 : 0; const beat = !flat && ph > 8 && ph < 12 ? (ph === 10 ? -120 : 60) : 0; return `${i ? 'L' : 'M'} ${x} ${380 + beat + yy}`; }).join(' ');
  return (
    <Bg c1="#2B3A55" c2="#151B2B">
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <rect x={60} y={240} width={960} height={280} rx={24} fill="#0B1220" stroke={INK} strokeWidth={8} />
        <path d={line} stroke={flat ? RED : '#5CFF8A'} strokeWidth={8} fill="none" />
        <g transform="translate(0 260)"><Matrix alive={lerp(f, 60, 110, 1, 0)} push={0} /></g>
      </svg>
      {f > 110 && <Slam words={['FACTORY', 'CLOSED']} at={110} size={120} y={1180} gap={8} color={YEL} />}
      <Huh mood="thinking" x={940} y={1460} h={150} at={20} />
    </Bg>
  );
};

const Dry: React.FC = () => {
  const f = useCurrentFrame();
  const d = lerp(f, 90, 210, 0, 1);
  return (
    <Bg c1="#FFE7A8" c2="#FFC15E">
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <Finger dry={d} x={-580} y={860} s={1.5} />
        {Array.from({length: 10}, (_, i) => { const t = ((f - 60) / 70 + rnd(i)) % 1; return f > 60 ? <path key={i} d={`M ${200 + rnd(i + 3) * 600} ${760 - t * 300} q 14 22 0 34 q -14 -12 0 -34`} fill={SKY} stroke={INK} strokeWidth={3} opacity={1 - t} /> : null; })}
        {d > 0.1 && <path d="M 520 640 L 400 640" stroke={RED} strokeWidth={12} />}
        {d > 0.1 && <polygon points="380,640 410,622 410,658" fill={RED} />}
      </svg>
      <Huh mood="curious" x={160} y={1180} h={170} at={6} flip />
      {f > 90 && <Pill text="SKIN SHRINKS BACK" x={540} y={420} at={90} bg={ORG} />}
    </Bg>
  );
};

/** Chin profile with whiskers; drop = how far the skin surface sinks. */
const Chin: React.FC<{drop: number; x: number}> = ({drop, x}) => (
  <g transform={`translate(${x} 0)`}>
    {Array.from({length: 7}, (_, i) => <line key={i} x1={40 + i * 40} y1={900} x2={40 + i * 40} y2={862 - (i % 2) * 6} stroke={INK} strokeWidth={8} strokeLinecap="round" />)}
    <path d={`M 0 ${900 + drop} Q 160 ${880 + drop} 320 ${900 + drop} L 320 1080 L 0 1080 Z`} fill={SKIN} stroke={INK} strokeWidth={6} />
  </g>
);

const PullS: React.FC = () => {
  const f = useCurrentFrame();
  const k = lerp(f, 20, 90, 0, 1);
  return (
    <Bg c1="#C7F0E8" c2="#7FD8C8">
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <Finger dry={0} x={-120} y={600} s={0.7} />
        <Finger dry={k} x={-120} y={820} s={0.7} />
        <line x1={232} y1={500} x2={232} y2={900} stroke={INK} strokeWidth={4} strokeDasharray="12 10" />
        <line x1={518} y1={500} x2={518} y2={900} stroke={INK} strokeWidth={4} strokeDasharray="12 10" />
        <g transform="translate(0 160)"><Chin drop={0} x={170} /><Chin drop={k * 22} x={590} /></g>
      </svg>
      <div style={{position: 'absolute', top: 450, left: 60, ...lab(46, INK), textShadow: 'none'}}>ALIVE</div>
      <div style={{position: 'absolute', top: 670, left: 60, ...lab(46, INK), textShadow: 'none'}}>DRIED</div>
      <div style={{position: 'absolute', top: 1250, left: 230, ...lab(44, INK), textShadow: 'none'}}>ALIVE</div>
      <div style={{position: 'absolute', top: 1250, left: 650, ...lab(44, INK), textShadow: 'none'}}>DRIED</div>
      {f > 120 && <Slam words={['NOTHING', 'GREW']} at={120} size={120} y={220} gap={8} color={PINK} />}
    </Bg>
  );
};

const Rate: React.FC = () => {
  const f = useCurrentFrame();
  const days = lerp(f, 20, 120, 0, 3);
  const card = f > 140;
  const MM = 300; // px per mm
  return (
    <Bg c1="#DDE7FF" c2="#9FB7F5">
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <rect x={140} y={760} width={800} height={110} fill="#FFF" stroke={INK} strokeWidth={6} />
        {Array.from({length: 11}, (_, i) => <line key={i} x1={200 + i * 0.1 * MM * 2} y1={760} x2={200 + i * 0.1 * MM * 2} y2={i % 5 ? 800 : 830} stroke={INK} strokeWidth={4} />)}
        <rect x={200} y={640} width={days * 0.1 * MM} height={90} fill={NAIL} stroke={INK} strokeWidth={5} />
        {card && <g opacity={lerp(f, 140, 155, 0, 1)}><rect x={200} y={930} width={0.76 * MM} height={240} fill={SKY} stroke={INK} strokeWidth={5} /><rect x={200} y={930} width={0.76 * MM} height={30} fill="#2F6FE0" /></g>}
      </svg>
      <div style={{position: 'absolute', top: 400, width: '100%', textAlign: 'center', ...lab(90, INK), textShadow: 'none'}}>{`DAY ${Math.min(3, Math.floor(days + 0.001))}: ${(days * 0.1).toFixed(2)} MM`}</div>
      {card && <div style={{position: 'absolute', top: 1000, left: 470, ...lab(52, INK), textShadow: 'none', opacity: lerp(f, 150, 160, 0, 1)}}>CREDIT CARD: 0.76 MM</div>}
      {f > 60 && <Pill text="~0.1 MM A DAY" x={540} y={560} at={60} bg={TEAL} />}
    </Bg>
  );
};

const Bmj: React.FC = () => {
  const f = useCurrentFrame();
  const items = ['8 GLASSES OF WATER A DAY', 'WE USE ONLY 10% OF OUR BRAINS', 'HAIR + NAILS GROW AFTER DEATH', 'SHAVING MAKES HAIR THICKER', 'DIM LIGHT RUINS YOUR EYES'];
  return (
    <Bg c1="#F4F1EA" c2="#D9D2C2">
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <rect x={110} y={360} width={860} height={900} rx={14} fill="#FFF" stroke={INK} strokeWidth={8} />
        <rect x={110} y={360} width={860} height={130} rx={14} fill="#2F4F8F" />
      </svg>
      <div style={{position: 'absolute', top: 385, width: '100%', textAlign: 'center', ...lab(64, '#fff')}}>MEDICAL MYTHS · BMJ 2007</div>
      {items.map((t, i) => {
        const at = 20 + i * 14, hl = i === 2 && f > 150, br = i === 1 && f > 200;
        return f < at ? null : (
          <div key={i} style={{position: 'absolute', top: 560 + i * 130, left: 160, width: 760, padding: '14px 18px', fontFamily: 'B8', fontSize: 40, color: INK, background: hl ? YEL : br ? '#FFD0DC' : 'transparent', borderRadius: 10, transform: `scale(${hl ? 1 + 0.05 * sp(f, 150) : 1})`, opacity: lerp(f, at, at + 8, 0, 1)}}>✗ {t}</div>
        );
      })}
      <Huh mood="explaining" x={940} y={1300} h={170} at={40} />
    </Bg>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#3B2F63" c2="#1E1838">
      <svg width={1080} height={1920} style={{position: 'absolute'}}><Finger dry={lerp(f, 0, 80, 0, 1)} x={-580} y={860} s={1.5} /></svg>
      <Slam words={['NOTHING', 'GROWS']} at={60} size={108} y={230} gap={8} color={YEL} />
      <Huh mood="laughing" x={930} y={1180} h={190} at={20} />
    </Bg>
  );
};

export const scenes: SceneMap = {
  hook: {hue: PINK, C: Hook},
  myth: {hue: ORG, C: Myth},
  grow: {hue: TEAL, C: Grow},
  stop: {hue: SKY, C: Stop},
  dry: {hue: YEL, C: Dry},
  pull: {hue: TEAL, C: PullS},
  rate: {hue: SKY, C: Rate},
  bmj: {hue: PINK, C: Bmj},
  end: {hue: YEL, C: End},
};
