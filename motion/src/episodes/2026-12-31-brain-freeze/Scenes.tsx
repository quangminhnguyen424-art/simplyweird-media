import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, YEL, TEAL, RED, clamp, ease, SceneMap} from '../../kit';
import timing from './timing.json';

// Zack D Films style (recipe 2Z): "what happens" hook, deadpan "you", a new shot every 1.5-3 s, glossy dark look.
// Facts (research.md): cold on the roof of the mouth makes the vessels there constrict, then they reopen quickly
// ("rebound dilation") and the trigeminal nerve sends pain felt in the forehead or temples (Johns Hopkins Medicine);
// press the tongue or thumb on the roof of the mouth, lasts seconds to two minutes, not serious (Cleveland Clinic);
// 13 volunteers sipped ice water through a straw against the palate, blood flow rose in the anterior cerebral artery
// behind the eyes, pain eased when it constricted, skull pressure theory (Serrador, Harvard Medical School, Experimental
// Biology 2012, Live Science). All pictures drawn in code (Higgsfield download host blocked this run).
export const title = 'what happens in your head when you get brain freeze';
export const segs = timing;

const DARK = '#0B1020', SKIN = '#F3C9A2', SKIN2 = '#C98E62', BRAIN = '#F2A7B8', BRAIN2 = '#C96F89', BONE = '#EDE6D6', MOUTH = '#7A2B3A', TONGUE = '#E46A7C', SLUSH = '#4FC3F7', SLUSH2 = '#1E88E5', VEIN = '#D3263C', COLD = '#6FB7FF';
const sp = (f: number, at: number, d = 11) => spring({frame: f - at, fps: FPS, config: {damping: d}});
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const dur = (id: string) => Math.round(((timing as {id: string; dur: number}[]).find((s) => s.id === id)!.dur + 0.35) * FPS);

type Cam = {x: number; y: number; s: number};
const Shot: React.FC<{cuts: [number, Cam][]; children: React.ReactNode}> = ({cuts, children}) => {
  const f = useCurrentFrame();
  let c = cuts[0][1], last = 0;
  for (const [at, cam] of cuts) if (f >= at) { c = cam; last = at; }
  const s = c.s * (1 + Math.min(1, (f - last) / 90) * 0.06);
  return <AbsoluteFill style={{transform: `translate(${540 - c.x * s}px, ${860 - c.y * s}px) scale(${s})`, transformOrigin: '0 0'}}>{children}</AbsoluteFill>;
};
const Studio: React.FC<{children?: React.ReactNode; tint?: string}> = ({children, tint = '#1B2440'}) => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 42%, ${tint} 0%, ${DARK} 70%)`}}>{children}</AbsoluteFill>
);
const Tag: React.FC<{text: string; at: number; y?: number; color?: string}> = ({text, at, y = 1250, color = TEAL}) => {
  const f = useCurrentFrame();
  return f < at ? null : (
    <div style={{position: 'absolute', left: 60, top: y, fontFamily: 'B8', fontSize: 42, color, letterSpacing: 2, opacity: lerp(f, at, at + 8, 0, 1), borderLeft: `8px solid ${color}`, paddingLeft: 18, paddingRight: 18, background: 'rgba(11,16,32,0.78)', borderRadius: 6, textShadow: '0 3px 10px rgba(0,0,0,0.8)'}}>{text}</div>
  );
};
const Big: React.FC<{text: string; at: number; y: number; color?: string; size?: number}> = ({text, at, y, color = '#fff', size = 140}) => {
  const f = useCurrentFrame();
  return f < at ? null : (
    <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, transform: `scale(${sp(f, at, 9)})`, textShadow: '0 8px 30px rgba(0,0,0,0.85)'}}>{text}</div>
  );
};

const Defs: React.FC = () => (
  <defs>
    <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE0C2" /><stop offset="1" stopColor={SKIN2} /></linearGradient>
    <radialGradient id="brain" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#FFD3DE" /><stop offset="0.6" stopColor={BRAIN} /><stop offset="1" stopColor={BRAIN2} /></radialGradient>
    <linearGradient id="slush" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B3E5FC" /><stop offset="0.5" stopColor={SLUSH} /><stop offset="1" stopColor={SLUSH2} /></linearGradient>
    <linearGradient id="cup" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E3F2FD" stopOpacity="0.5" /><stop offset="0.4" stopColor="#FFFFFF" stopOpacity="0.85" /><stop offset="1" stopColor="#90A4AE" stopOpacity="0.5" /></linearGradient>
    <radialGradient id="shine" cx="0.3" cy="0.25" r="0.6"><stop offset="0" stopColor="#fff" stopOpacity="0.7" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
    <radialGradient id="pain" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FF3B3B" stopOpacity="0.8" /><stop offset="1" stopColor="#FF3B3B" stopOpacity="0" /></radialGradient>
    <radialGradient id="frost" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={COLD} stopOpacity="0.75" /><stop offset="1" stopColor={COLD} stopOpacity="0" /></radialGradient>
    <radialGradient id="warm" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FF8A3D" stopOpacity="0.7" /><stop offset="1" stopColor="#FF8A3D" stopOpacity="0" /></radialGradient>
  </defs>
);

// Head in profile facing right. Key points: palate (roof of mouth) y≈905 from x 610 to 830, eye (770,705), forehead (800,560).
const HEAD = 'M 330 1400 C 300 1250, 250 1100, 260 900 C 270 620, 420 430, 600 420 C 720 415, 800 480, 820 590 C 830 640, 820 680, 838 700 C 860 740, 900 790, 912 830 C 918 850, 890 860, 860 862 C 868 880, 872 900, 858 912 C 874 930, 868 950, 846 962 C 852 990, 860 1030, 836 1052 C 800 1090, 740 1100, 700 1110 C 690 1200, 690 1300, 700 1400 Z';
const PALATE = 'M 600 912 C 660 880, 760 878, 846 908';
const Head: React.FC<{cut?: number; vessel?: number; artery?: number; nerve?: number; pain?: number; cold?: number; tongueUp?: number; press?: number}> = ({cut = 1, vessel = 1, artery = 0, nerve = 0, pain = 0, cold = 0, tongueUp = 0, press = 0}) => {
  const f = useCurrentFrame();
  const vw = 3 + 9 * vessel, vc = vessel < 0.6 ? COLD : VEIN;
  return (
    <g>
      <path d={HEAD} fill="url(#skin)" stroke="#5A3420" strokeWidth={6} />
      {cut > 0 && <g opacity={cut}>
        {/* skull and brain cutaway */}
        <path d="M 300 980 C 300 640, 440 470, 600 462 C 720 458, 790 520, 800 640 C 760 700, 700 760, 620 800 C 520 850, 400 900, 300 980 Z" fill={BONE} stroke="#B9AE96" strokeWidth={5} transform={`translate(${press * Math.sin(f * 1.4) * 3} 0)`} />
        <path d="M 330 940 C 330 660, 450 505, 600 498 C 705 495, 765 548, 770 640 C 730 690, 680 735, 610 772 C 520 820, 420 870, 330 940 Z" fill="url(#brain)" stroke={BRAIN2} strokeWidth={4} />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M ${380 + i * 40} ${640 + (i % 3) * 40} q 20 -30 40 0 t 40 0`} stroke={BRAIN2} strokeWidth={4} fill="none" opacity={0.6} />)}
        {/* mouth cavity, palate, tongue */}
        <path d="M 600 912 C 660 880, 760 878, 846 908 L 852 956 C 780 990, 660 1000, 600 990 Z" fill={MOUTH} />
        <path d={`M 600 990 C 640 ${960 - tongueUp * 70}, 760 ${952 - tongueUp * 60}, 840 950 C 820 975, 700 995, 600 995 Z`} fill={TONGUE} stroke="#A83A4E" strokeWidth={4} />
        <path d={PALATE} stroke="#F7B2BF" strokeWidth={10} fill="none" />
        {cold > 0 && <ellipse cx={720} cy={890} rx={170} ry={60} fill="url(#frost)" opacity={cold} />}
        {/* palate blood vessels */}
        {Array.from({length: 6}, (_, i) => <path key={i} d={`M ${615 + i * 38} 897 q 10 -14 19 0 t 19 0`} stroke={vc} strokeWidth={vw} fill="none" strokeLinecap="round" opacity={0.95} />)}
        {vessel > 1.05 && <ellipse cx={720} cy={880} rx={150} ry={50} fill="url(#warm)" opacity={Math.min(1, vessel - 1)} />}
        {/* anterior cerebral artery behind the eyes */}
        {artery > 0 && <g>
          <path d="M 560 960 C 560 880, 600 800, 660 740 C 700 700, 720 650, 700 590" stroke={VEIN} strokeWidth={6 + 14 * artery} fill="none" strokeLinecap="round" />
          <path d="M 560 960 C 560 880, 600 800, 660 740 C 700 700, 720 650, 700 590" stroke="#FF9AA8" strokeWidth={3 + 4 * artery} fill="none" strokeLinecap="round" strokeDasharray="18 26" strokeDashoffset={-f * 6} />
        </g>}
        {/* trigeminal nerve */}
        {nerve > 0 && <g>
          <path d="M 700 900 C 660 860, 620 820, 640 780 C 660 740, 740 700, 790 620" stroke={YEL} strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray="900" strokeDashoffset={900 * (1 - nerve)} />
          {nerve >= 1 && <circle cx={lerp((f * 4) % 60, 0, 60, 700, 790)} cy={lerp((f * 4) % 60, 0, 60, 900, 620)} r={14} fill="#FFF59D" opacity={0.9} />}
        </g>}
      </g>}
      {/* eye and brow over everything */}
      <ellipse cx={770} cy={705} rx={30} ry={20} fill="#fff" stroke="#3A2418" strokeWidth={4} />
      <circle cx={782} cy={706} r={11} fill="#3A2418" />
      <path d={`M 735 ${672 - pain * 14} Q 775 ${660 + pain * 10} 815 ${676 + pain * 8}`} stroke="#3A2418" strokeWidth={9} fill="none" strokeLinecap="round" />
      {pain > 0 && <circle cx={790} cy={590} r={110 + 10 * Math.sin(f * 0.6)} fill="url(#pain)" opacity={pain} />}
    </g>
  );
};
const Cup: React.FC<{x: number; y: number; level?: number; tilt?: number}> = ({x, y, level = 1, tilt = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <path d="M -70 0 L 70 0 L 55 230 L -55 230 Z" fill="url(#cup)" stroke="#CFD8DC" strokeWidth={4} />
    <path d={`M ${-70 + 15 * (1 - level)} ${230 - 220 * level} L ${70 - 15 * (1 - level)} ${230 - 220 * level} L 55 228 L -55 228 Z`} fill="url(#slush)" />
    {Array.from({length: 10}, (_, i) => <circle key={i} cx={-45 + rnd(i) * 90} cy={230 - rnd(i + 5) * 200 * level} r={6} fill="#E1F5FE" opacity={0.7} />)}
    <rect x={-80} y={-14} width={160} height={18} rx={8} fill="#E53935" />
    <path d="M 10 -14 L -30 -140 L -118 -160" stroke="#FF5252" strokeWidth={16} fill="none" strokeLinecap="round" />
  </g>
);
const Arrow: React.FC<{x: number; y: number; rot: number; color?: string; s?: number}> = ({x, y, rot, color = RED, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M 0 -10 L 60 -10 L 60 -28 L 100 0 L 60 28 L 60 10 L 0 10 Z" fill={color} stroke="#0B1020" strokeWidth={4} /></g>
);
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}><Defs />{children}</svg>;

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Studio tint="#1F3550">
      <Shot cuts={[[0, {x: 700, y: 860, s: 1.15}], [45, {x: 760, y: 700, s: 1.7}]]}>
        <Svg><Head cut={0} pain={lerp(f, 40, 70, 0, 1)} /><Cup x={985} y={1100} level={0.8} tilt={-8} /></Svg>
      </Shot>
      {f > 55 && <Big text="OUCH" at={55} y={300} color={RED} size={150} />}
    </Studio>
  );
};
const Cold: React.FC = () => {
  const f = useCurrentFrame(), d = dur('cold');
  return (
    <Studio tint="#183A5A">
      <Shot cuts={[[0, {x: 780, y: 950, s: 1.0}], [Math.round(d * 0.45), {x: 720, y: 910, s: 2.1}]]}>
        <Svg>
          <Head cut={lerp(f, d * 0.4, d * 0.5, 0, 1)} cold={lerp(f, d * 0.55, d * 0.8, 0, 1)} vessel={1} />
          <Cup x={985} y={1100} level={lerp(f, 0, d * 0.4, 0.8, 0.55)} tilt={-8} />
          {f > d * 0.3 && Array.from({length: 14}, (_, i) => { const u = ((f - d * 0.3) / 40 + i / 14) % 1; return <circle key={i} cx={lerp(u, 0, 1, 840, 640)} cy={905 + Math.sin(u * 6 + i) * 8} r={10} fill={SLUSH} opacity={0.9} />; })}
        </Svg>
      </Shot>
      <Tag text="ROOF OF YOUR MOUTH" at={Math.round(d * 0.55)} color={TEAL} />
      {f > d * 0.75 && <Big text="ICE COLD" at={Math.round(d * 0.75)} y={300} color={COLD} size={130} />}
    </Studio>
  );
};
const Squeeze: React.FC = () => {
  const f = useCurrentFrame(), d = dur('squeeze');
  return (
    <Studio tint="#14304A">
      <Shot cuts={[[0, {x: 720, y: 900, s: 2.6}], [Math.round(d * 0.4), {x: 700, y: 895, s: 3.4}]]}>
        <Svg><Head cold={1} vessel={lerp(f, d * 0.4, d * 0.65, 1, 0.15)} /></Svg>
      </Shot>
      <Tag text="BLOOD VESSELS" at={10} color={RED} />
      {f > d * 0.5 && <Big text="SQUEEZE" at={Math.round(d * 0.5)} y={300} color={COLD} size={140} />}
    </Studio>
  );
};
const Rush: React.FC = () => {
  const f = useCurrentFrame(), d = dur('rush');
  return (
    <Studio tint="#3A1A24">
      <Shot cuts={[[0, {x: 700, y: 895, s: 3.4}], [Math.round(d * 0.5), {x: 680, y: 820, s: 1.8}]]}>
        <Svg><Head cold={lerp(f, 0, d * 0.4, 1, 0.2)} vessel={lerp(f, 8, 24, 0.15, 1.9)} artery={lerp(f, d * 0.5, d * 0.8, 0, 0.6)} /></Svg>
      </Shot>
      {f > 12 && <Big text="SNAP!" at={12} y={300} color="#FF8A3D" size={150} />}
      <Tag text="WARM BLOOD" at={Math.round(d * 0.45)} color="#FF8A3D" />
    </Studio>
  );
};
const Artery: React.FC = () => {
  const f = useCurrentFrame(), d = dur('artery');
  return (
    <Studio tint="#2A1838">
      <Shot cuts={[[0, {x: 560, y: 820, s: 1.3}], [Math.round(d * 0.45), {x: 650, y: 760, s: 2.2}]]}>
        <Svg>
          <Head artery={lerp(f, d * 0.5, d * 0.75, 0.3, 1)} vessel={1.3} />
        </Svg>
      </Shot>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
          {f < d * 0.45 && <g transform="translate(330 560)">
            {Array.from({length: 13}, (_, i) => <g key={i} transform={`translate(${(i % 7) * 70} ${Math.floor(i / 7) * 90}) scale(${sp(f, 4 + i * 2, 12)})`}><circle cx={0} cy={0} r={22} fill="#90CAF9" /><rect x={-24} y={24} width={48} height={50} rx={18} fill="#64B5F6" /></g>)}
          </g>}
      </svg>
      {f < d * 0.45 && <Big text="13 PEOPLE" at={8} y={300} color={TEAL} size={130} />}
      <Tag text="ARTERY BEHIND THE EYES" at={Math.round(d * 0.55)} color={RED} />
      {f > d * 0.7 && <Big text="SURGE" at={Math.round(d * 0.7)} y={300} color={RED} size={140} />}
    </Studio>
  );
};
const Pressure: React.FC = () => {
  const f = useCurrentFrame(), d = dur('pressure');
  const k = lerp(f, d * 0.25, d * 0.55, 0, 1);
  return (
    <Studio tint="#2A1A30">
      <Shot cuts={[[0, {x: 560, y: 700, s: 1.25}], [Math.round(d * 0.6), {x: 640, y: 800, s: 1.7}]]}>
        <Svg>
          <Head artery={1} vessel={1.3} press={k} nerve={lerp(f, d * 0.62, d * 0.85, 0, 1)} />
          {k > 0 && [[-90, 420, 560], [-30, 680, 520], [200, 360, 820], [150, 600, 870]].map(([r, x, y], i) => <Arrow key={i} x={x} y={y} rot={r} s={0.6 + 0.3 * k} color={RED} />)}
        </Svg>
      </Shot>
      {f < d * 0.6 && f > 8 && <Big text="CLOSED BOX" at={8} y={300} color="#fff" size={120} />}
      {f > d * 0.35 && f < d * 0.6 && <Big text="PRESSURE" at={Math.round(d * 0.35)} y={440} color={RED} size={110} />}
      <Tag text="TRIGEMINAL NERVE" at={Math.round(d * 0.65)} color={YEL} />
    </Studio>
  );
};
const Forehead: React.FC = () => {
  const f = useCurrentFrame(), d = dur('forehead');
  return (
    <Studio tint="#3A1420">
      <Shot cuts={[[0, {x: 700, y: 780, s: 1.6}], [Math.round(d * 0.55), {x: 760, y: 700, s: 2.0}]]}>
        <Svg><Head nerve={1} vessel={1.2} cold={f > d * 0.55 ? 1 : 0.3} pain={lerp(f, d * 0.35, d * 0.5, 0, 1)} /></Svg>
      </Shot>
      {f > d * 0.38 && f < d * 0.6 && <Big text="WRONG PLACE" at={Math.round(d * 0.38)} y={300} color={YEL} size={110} />}
      {f > d * 0.6 && <Big text="MOUTH: COLD" at={Math.round(d * 0.6)} y={260} color={COLD} size={100} />}
      {f > d * 0.78 && <Big text="FOREHEAD: OUCH" at={Math.round(d * 0.78)} y={390} color={RED} size={100} />}
    </Studio>
  );
};
const Fix: React.FC = () => {
  const f = useCurrentFrame(), d = dur('fix');
  const up = lerp(f, d * 0.2, d * 0.35, 0, 1), heal = lerp(f, d * 0.45, d * 0.85, 0, 1);
  return (
    <Studio tint="#173A30">
      <Shot cuts={[[0, {x: 720, y: 920, s: 2.4}], [Math.round(d * 0.6), {x: 700, y: 820, s: 1.4}]]}>
        <Svg><Head tongueUp={up} cold={1 - heal} vessel={1.2 - 0.2 * heal} pain={1 - heal} />{up > 0.9 && <ellipse cx={720} cy={900} rx={140} ry={44} fill="url(#warm)" opacity={1 - heal * 0.5} />}</Svg>
      </Shot>
      <Tag text="TONGUE UP" at={Math.round(d * 0.25)} color="#8FF07A" />
      {f > d * 0.7 && <Big text="SECONDS" at={Math.round(d * 0.7)} y={300} color="#8FF07A" size={130} />}
    </Studio>
  );
};
const End: React.FC = () => {
  const f = useCurrentFrame(), d = dur('end');
  return (
    <Studio tint="#1F3550">
      <Shot cuts={[[0, {x: 640, y: 760, s: 1.3}], [Math.round(d * 0.5), {x: 700, y: 860, s: 1.15}]]}>
        <Svg><Head cut={lerp(f, d * 0.4, d * 0.7, 1, 0)} artery={1} vessel={1.3} /><Cup x={985} y={1100} level={0.5} tilt={-8} /></Svg>
      </Shot>
      {f > d * 0.2 && <Big text="NEVER FROZE" at={Math.round(d * 0.2)} y={300} color={YEL} size={120} />}
    </Studio>
  );
};

export const scenes: SceneMap = {
  hook: {hue: RED, C: Hook},
  cold: {hue: TEAL, C: Cold},
  squeeze: {hue: TEAL, C: Squeeze},
  rush: {hue: RED, C: Rush},
  artery: {hue: RED, C: Artery},
  pressure: {hue: RED, C: Pressure},
  forehead: {hue: YEL, C: Forehead},
  fix: {hue: TEAL, C: Fix},
  end: {hue: YEL, C: End},
};
