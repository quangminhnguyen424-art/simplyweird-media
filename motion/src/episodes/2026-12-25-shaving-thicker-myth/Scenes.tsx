import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, RED, SKY, clamp, ease, Slam, Pill, Huh, SceneMap} from '../../kit';
import timing from './timing.json';

// Simply Weird classic (2M): does shaving make hair grow back thicker? Sources (research.md): Scientific American
// (1928 face-shaving study; 1970 one-leg study, 5 men, no difference in width, coarseness or growth rate; tapered tip,
// slightly darker new hair not yet lightened by sun; waxing can weaken some follicles over time), UT Austin Think Twice
// (follicle untouched, growth set by hormones and genetics). Flat drawings, no SVG blur filters.
export const title = 'does shaving make hair grow back thicker?';
export const segs = timing;

const SKIN = '#F6C9A8', DERM = '#F0A890', FAT = '#FFE2A0', HAIR = '#3A2416', SURF = 760;
const sp = (f: number, at: number, d = 11) => spring({frame: f - at, fps: FPS, config: {damping: d}});
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});
const lab = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 5px 0 ${INK}`, whiteSpace: 'nowrap'});

const Bg: React.FC<{c1: string; c2: string; children?: React.ReactNode}> = ({c1, c2, children}) => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${c1}, ${c2})`}}>{children}</AbsoluteFill>
);

/** A hair shaft as a polygon: from base (x, yBase) up `len` px; tapered = pointy tip, else blunt cut. */
const hairPoly = (x: number, yBase: number, len: number, w: number, tapered: boolean) => {
  const top = yBase - len;
  if (tapered) return `M ${x - w / 2} ${yBase} L ${x - w / 2} ${top + len * 0.35} Q ${x - w * 0.3} ${top + 20} ${x} ${top} Q ${x + w * 0.3} ${top + 20} ${x + w / 2} ${top + len * 0.35} L ${x + w / 2} ${yBase} Z`;
  return `M ${x - w / 2} ${yBase} L ${x - w / 2} ${top} L ${x + w / 2} ${top} L ${x + w / 2} ${yBase} Z`;
};

/** Skin cross-section with one follicle. above = hair length above surface; cut = blunt; glow = follicle glow. */
const Skin: React.FC<{above?: number; tapered?: boolean; glow?: number; follicleScale?: number; children?: React.ReactNode}> = ({above = 380, tapered = true, glow = 0, follicleScale = 1, children}) => (
  <svg width={1080} height={1920} style={{position: 'absolute'}}>
    <rect x={0} y={SURF} width={1080} height={70} fill={SKIN} stroke={INK} strokeWidth={6} />
    <rect x={0} y={SURF + 70} width={1080} height={420} fill={DERM} />
    <rect x={0} y={SURF + 490} width={1080} height={200} fill={FAT} />
    {Array.from({length: 9}, (_, i) => <circle key={i} cx={60 + i * 120} cy={SURF + 590} r={40} fill="#FFD57A" stroke="#E8B860" strokeWidth={4} />)}
    {glow > 0 && <ellipse cx={540} cy={SURF + 420} rx={110} ry={120} fill={YEL} opacity={0.35 * glow} />}
    <g transform={`translate(540 ${SURF + 420}) scale(${follicleScale}) translate(-540 ${-(SURF + 420)})`}>
      <path d={`M 500 ${SURF + 20} L 505 ${SURF + 380} Q 540 ${SURF + 480} 575 ${SURF + 380} L 580 ${SURF + 20}`} fill="#E88A7A" stroke={INK} strokeWidth={6} />
      <ellipse cx={540} cy={SURF + 420} rx={48} ry={54} fill="#B5523E" stroke={INK} strokeWidth={6} />
    </g>
    <rect x={528} y={SURF + 40} width={24} height={370} fill={HAIR} />
    {above > 0 && <path d={hairPoly(540, SURF + 2, above, 24, tapered)} fill={HAIR} stroke={INK} strokeWidth={3} />}
    {children}
  </svg>
);

const Lbl: React.FC<{x: number; y: number; t: string; c?: string; anchor?: 'start' | 'end' | 'middle'; size?: number}> = ({x, y, t, c = '#fff', anchor = 'start', size = 44}) => (
  <text x={x} y={y} fill={c} stroke={INK} strokeWidth={9} paintOrder="stroke" fontFamily="B8" fontSize={size} textAnchor={anchor}>{t}</text>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#FF6B8B" c2="#C2185B">
      <Slam words={['THICKER?']} y={260} size={150} />
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 9}, (_, i) => <path key={i} d={hairPoly(300 + i * 60, 1100, 220 + (i % 3) * 40, 22, false)} fill={HAIR} stroke={INK} strokeWidth={4} />)}
        <rect x={220} y={1100} width={640} height={60} rx={20} fill={SKIN} stroke={INK} strokeWidth={6} />
      </svg>
      {f > 60 && (
        <div style={{position: 'absolute', left: 250, top: 760, ...lab(170, RED), border: `14px solid ${RED}`, borderRadius: 26, padding: '0 34px', background: '#fffffff0', textShadow: 'none', transform: `rotate(-12deg) scale(${1.6 - 0.6 * sp(f, 60, 8)})`}}>NOPE</div>
      )}
      <Huh mood="shocked" x={880} y={1120} h={280} at={14} />
    </Bg>
  );
};

const Follicle: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#BFE3FF" c2="#7FB2FF">
      <Skin />
      {f > 40 && <svg width={1080} height={1920} style={{position: 'absolute'}}><Lbl x={640} y={SURF + 430} t="FOLLICLE" c={YEL} /><Lbl x={640} y={SURF + 40} t="SKIN" /></svg>}
      <Huh mood="explaining" x={200} y={478} h={280} at={10} />
    </Bg>
  );
};

const Razor: React.FC = () => {
  const f = useCurrentFrame();
  const rx = lerp(f, 20, 60, -300, 1200);
  const cut = rx > 540;
  return (
    <Bg c1="#BFE3FF" c2="#7FB2FF">
      <Skin above={cut ? 0 : 380} />
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(${rx} ${SURF - 30})`} stroke={INK} strokeWidth={6}>
          <rect x={-120} y={-40} width={240} height={50} rx={12} fill={SKY} />
          <rect x={-110} y={8} width={220} height={14} fill="#E8EEF5" />
          <rect x={-20} y={-300} width={40} height={270} rx={18} fill={PINK} />
        </g>
        {cut && <path d={hairPoly(540 + (f - 60) * 4, SURF - 20 + (f - 60) * 5, 380, 24, true)} fill={HAIR} opacity={lerp(f, 60, 100, 1, 0)} transform={`rotate(${(f - 60) * 2} 540 ${SURF})`} />}
        {f > 70 && <Lbl x={640} y={SURF + 430} t="NEVER REACHED" c={YEL} />}
      </svg>
    </Bg>
  );
};

const Genes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#2B2B55" c2="#14142B">
      <Skin above={60} tapered={false} glow={lerp(f, 10, 40, 0, 1)} />
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {/* DNA helix */}
        <g transform="translate(180 360)">
          {Array.from({length: 12}, (_, i) => {
            const y = i * 26, a = Math.sin(i * 0.7 + f / 8) * 50;
            return <g key={i}><line x1={-a} y1={y} x2={a} y2={y} stroke="#fff" strokeWidth={4} opacity={0.6} /><circle cx={-a} cy={y} r={9} fill={TEAL} /><circle cx={a} cy={y} r={9} fill={PINK} /></g>;
          })}
        </g>
        {/* hormone molecules drifting to the follicle */}
        {Array.from({length: 6}, (_, i) => {
          const t = ((f + i * 25) % 150) / 150;
          return <polygon key={i} points={Array.from({length: 6}, (_, k) => `${900 - t * 340 + Math.cos(k * 1.047) * 18},${420 + i * 40 + t * (SURF + 380 - 420 - i * 40) + Math.sin(k * 1.047) * 18}`).join(' ')} fill="none" stroke={ORG} strokeWidth={5} opacity={1 - t * 0.5} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 300, top: 320, ...lab(56, YEL)}}>GENES + HORMONES</div>
      {f > 120 && <Pill text="not the razor" x={540} y={1340} at={120} bg={RED} size={56} />}
    </Bg>
  );
};

const Taper: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#FFE7A8" c2="#FFC65C">
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(540 1300) scale(${lerp(f, 0, 140, 1, 1.15)}) translate(-540 -1300)`}>
          <path d={hairPoly(540, 1300, 900, 110, true)} fill={HAIR} stroke={INK} strokeWidth={6} />
        </g>
        {f > 96 && <><Lbl x={640} y={480} t="THIN, SOFT TIP" c="#fff" /><path d="M 630 470 L 570 440" stroke={INK} strokeWidth={8} /></>}
      </svg>
      <Huh mood="curious" x={220} y={1000} h={300} at={10} />
    </Bg>
  );
};

const Blunt: React.FC = () => {
  const f = useCurrentFrame();
  const snipped = f >= 36;
  const regrow = lerp(f, 90, 160, 0, 1);
  return (
    <Bg c1="#FFE7A8" c2="#FFC65C">
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {!snipped && <path d={hairPoly(540, 1300, 900, 110, true)} fill={HAIR} stroke={INK} strokeWidth={6} />}
        {snipped && <>
          <path d={hairPoly(540, 1300, 300 + regrow * 200, 110, false)} fill={HAIR} stroke={INK} strokeWidth={6} />
          <g transform={`translate(${(f - 36) * 6} ${(f - 36) * 9}) rotate(${(f - 36) * 3} 540 600)`} opacity={lerp(f, 36, 80, 1, 0)}>
            <path d={`M 485 1000 L 485 715 Q 507 420 540 400 Q 573 420 595 715 L 595 1000 Z`} fill={HAIR} stroke={INK} strokeWidth={6} />
          </g>
        </>}
        <line x1={380} y1={1000} x2={700} y2={1000} stroke={RED} strokeWidth={8} strokeDasharray="20 14" opacity={f < 40 ? 1 : 0} />
        {regrow > 0.3 && <><Lbl x={640} y={1300 - 300 - regrow * 200 + 10} t="BLUNT END" c={YEL} /></>}
      </svg>
      <Huh mood="thinking" x={220} y={1000} h={300} at={100} />
    </Bg>
  );
};

const Dark: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#7FB2FF" c2="#3A6FD8">
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <defs>
          <linearGradient id="faded" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stopColor={HAIR} /><stop offset="100%" stopColor="#B88A5A" /></linearGradient>
        </defs>
        <circle cx={300} cy={480} r={80} fill={YEL} stroke={INK} strokeWidth={6} />
        {Array.from({length: 8}, (_, i) => <line key={i} x1={300 + Math.cos(i * 0.785) * 100} y1={480 + Math.sin(i * 0.785) * 100} x2={300 + Math.cos(i * 0.785) * 140} y2={480 + Math.sin(i * 0.785) * 140} stroke={YEL} strokeWidth={10} strokeLinecap="round" />)}
        <path d={hairPoly(330, 1300, 620, 70, true)} fill="url(#faded)" stroke={INK} strokeWidth={5} />
        <path d={hairPoly(750, 1300, 260 * sp(f, 30, 12), 70, false)} fill={HAIR} stroke={INK} strokeWidth={5} />
        <Lbl x={330} y={1370} t="OLD HAIR" anchor="middle" />
        <Lbl x={750} y={1370} t="NEW STUBBLE" anchor="middle" c={YEL} />
      </svg>
      {f > 90 && <Pill text="not sun-faded yet" x={700} y={560} at={90} bg={CREAM} color={INK} size={50} />}
    </Bg>
  );
};

const Test28: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#F4F1E8" c2="#D9D2BE">
      <div style={{position: 'absolute', top: 290, width: '100%', textAlign: 'center', ...lab(200, INK), textShadow: 'none'}}>1928</div>
      {/* microscope slide with hairs */}
      <div style={{position: 'absolute', left: 140, top: 620, width: 800, height: 300, background: '#E8F4FF', border: `8px solid ${INK}`, borderRadius: 16, transform: `scale(${sp(f, 10, 12)})`}}>
        <svg width={800} height={300} style={{position: 'absolute'}}>
          {Array.from({length: 10}, (_, i) => <line key={i} x1={60 + i * 70} y1={60} x2={70 + i * 70} y2={240} stroke={HAIR} strokeWidth={8} strokeLinecap="round" />)}
        </svg>
      </div>
      {f > 78 && <div style={{position: 'absolute', left: 300, top: 980, ...lab(80, TEAL), textShadow: 'none', border: `10px solid ${TEAL}`, borderRadius: 20, padding: '0 26px', transform: `rotate(-6deg) scale(${1.5 - 0.5 * sp(f, 78, 8)})`}}>MEASURED</div>}
      <Huh mood="curious" x={880} y={1120} h={260} at={30} />
    </Bg>
  );
};

const Result28: React.FC = () => (
  <Bg c1="#2EC4B6" c2="#127A72">
    <Slam words={['NO', 'FASTER', 'GROWTH']} y={620} size={130} gap={4} />
  </Bg>
);

/** Two legs: left shaved weekly, right left alone. */
const Legs: React.FC = () => {
  const f = useCurrentFrame();
  const week = Math.min(12, Math.floor(lerp(f, 30, 170, 1, 12)));
  const leg = (x: number, shaved: boolean) => (
    <g key={x}>
      <path d={`M ${x - 80} 420 L ${x - 60} 1250 L ${x + 60} 1250 L ${x + 80} 420 Z`} fill={SKIN} stroke={INK} strokeWidth={7} />
      <path d={`M ${x - 60} 1250 L ${x - 60} 1320 L ${x + 130} 1320 L ${x + 120} 1250 Z`} fill={SKIN} stroke={INK} strokeWidth={7} />
      {Array.from({length: 26}, (_, i) => {
        const yy = 520 + (i % 13) * 55, xx = x - 50 + Math.floor(i / 13) * 70 + (i % 2) * 20;
        return shaved ? <line key={i} x1={xx} y1={yy} x2={xx + 3} y2={yy - 8} stroke={HAIR} strokeWidth={5} /> : <path key={i} d={`M ${xx} ${yy} q 10 -20 20 -30`} fill="none" stroke={HAIR} strokeWidth={4} />;
      })}
    </g>
  );
  return (
    <Bg c1="#BFE3FF" c2="#7FB2FF">
      <div style={{position: 'absolute', left: 60, top: 290, ...lab(70)}}>1970</div>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {leg(330, true)}
        {leg(750, false)}
        <Lbl x={330} y={1400} t="SHAVED" anchor="middle" c={YEL} />
        <Lbl x={750} y={1400} t="LEFT ALONE" anchor="middle" />
      </svg>
      <Pill text={`week ${week}`} x={820} y={330} at={20} bg={INK} size={52} />
    </Bg>
  );
};

const Result70: React.FC = () => {
  const f = useCurrentFrame();
  const rows = ['WIDTH', 'COARSENESS', 'GROWTH RATE'];
  return (
    <Bg c1="#2EC4B6" c2="#127A72">
      {rows.map((r, i) => {
        const at = [12, 36, 66][i];
        return f < at ? null : (
          <div key={r} style={{position: 'absolute', left: 90, right: 90, top: 420 + i * 220, height: 170, borderRadius: 30, background: CREAM, boxShadow: `0 10px 0 ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 50px', transform: `scale(${sp(f, at, 10)})`}}>
            <span style={{...lab(66, INK), textShadow: 'none'}}>{r}</span>
            <span style={{...lab(100, TEAL), textShadow: 'none'}}>=</span>
          </div>
        );
      })}
    </Bg>
  );
};

const Wax: React.FC = () => {
  const f = useCurrentFrame();
  const rip = lerp(f, 40, 52, 0, 1);
  return (
    <Bg c1="#FFB3C7" c2="#E0577D">
      <Skin above={rip > 0 ? 0 : 200} tapered={false} follicleScale={f > 120 ? lerp(f, 120, 170, 1, 0.75) : 1}>
        {/* the wax strip with the whole hair pulled out */}
        <g transform={`translate(0 ${-rip * 500}) rotate(${-rip * 14} 200 ${SURF})`}>
          <rect x={200} y={SURF - 70} width={680} height={60} rx={10} fill={YEL} stroke={INK} strokeWidth={6} opacity={0.95} />
          {rip > 0 && <><rect x={528} y={SURF - 20} width={24} height={420} fill={HAIR} /><ellipse cx={540} cy={SURF + 410} rx={22} ry={26} fill={HAIR} /></>}
        </g>
      </Skin>
      <div style={{position: 'absolute', left: 60, top: 300, ...lab(64)}}>WAXING = FROM THE ROOT</div>
      {f > 120 && <Pill text="years → weaker follicles" x={540} y={1340} at={120} bg={INK} size={50} />}
    </Bg>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#FF6B8B" c2="#C2185B">
      <div style={{position: 'absolute', top: 280, width: '100%', textAlign: 'center', ...lab(80)}}>SAME HAIR.<br /><span style={{color: YEL}}>NO POINTY TIP.</span></div>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <path d={hairPoly(380, 1250, 520, 80, true)} fill={HAIR} stroke={INK} strokeWidth={5} />
        <path d={hairPoly(700, 1250, 520 * sp(f, 100, 10), 80, false)} fill={HAIR} stroke={INK} strokeWidth={5} />
        <Lbl x={540} y={1000} t="=" anchor="middle" size={110} c={YEL} />
      </svg>
      <Huh mood="laughing" x={880} y={1120} h={260} at={20} />
    </Bg>
  );
};

export const scenes: SceneMap = {
  hook: {hue: PINK, C: Hook},
  follicle: {hue: SKY, C: Follicle},
  razor: {hue: SKY, C: Razor},
  genes: {hue: YEL, C: Genes},
  taper: {hue: ORG, C: Taper},
  blunt: {hue: ORG, C: Blunt},
  dark: {hue: SKY, C: Dark},
  test28: {hue: TEAL, C: Test28},
  result28: {hue: TEAL, C: Result28},
  legs: {hue: SKY, C: Legs},
  result70: {hue: TEAL, C: Result70},
  wax: {hue: PINK, C: Wax},
  end: {hue: PINK, C: End},
};
