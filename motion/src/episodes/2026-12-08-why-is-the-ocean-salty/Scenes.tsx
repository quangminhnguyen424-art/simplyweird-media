import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'why is the ocean salty?';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const SEA = '#2E86DE', SEA2 = '#1B5FA8', RIVER = '#7FD3FF', ROCK = '#9A96AD', ROCK2 = '#6E6A85', GRASS = '#4FAF5A', SAND = '#E9C46A', LAVA = '#FF5A1F', CLOUD = '#E8F1FF', VIO = '#9B7BFF';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 140, size = 96, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

/* ---------- helpers & drawings (inside <svg>) ---------- */

/** Point at fraction t along a polyline. */
const along = (pts: [number, number][], t: number): [number, number] => {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const tot = seg.reduce((a, b) => a + b, 0);
  let d = Math.max(0, Math.min(1, t)) * tot;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i]) { const k = seg[i] ? d / seg[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]; }
    d -= seg[i];
  }
  return pts[pts.length - 1];
};

/** Little salt cube. */
const Salt: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-16} y={-16} width={32} height={32} rx={5} fill="#fff" stroke={INK} strokeWidth={5} />
    <path d="M -9 -8 L 2 -8" stroke={SKY} strokeWidth={4} strokeLinecap="round" />
  </g>
);

/** Water drop with optional face. */
const Drop: React.FC<{x: number; y: number; s?: number; color?: string; face?: 'calm' | 'grin' | 'none'}> = ({x, y, s = 1, color = RIVER, face = 'calm'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -70 C 20 -40 48 -10 48 20 C 48 50 26 70 0 70 C -26 70 -48 50 -48 20 C -48 -10 -20 -40 0 -70 Z" fill={color} stroke={INK} strokeWidth={8} />
    <ellipse cx={-20} cy={6} rx={8} ry={14} fill="#fff" opacity={0.6} />
    {face !== 'none' && <><circle cx={-12} cy={22} r={6} fill={INK} /><circle cx={14} cy={22} r={6} fill={INK} /></>}
    {face === 'calm' && <path d="M -8 40 Q 1 48 10 40" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />}
    {face === 'grin' && <path d="M -14 36 Q 1 54 16 36 Z" fill={INK} />}
  </g>
);

const Cloud: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -170 50 C -230 50 -230 -30 -160 -30 C -160 -100 -60 -110 -40 -60 C -10 -130 110 -120 110 -40 C 190 -50 210 50 140 50 Z" fill={CLOUD} stroke={INK} strokeWidth={10} />
    <circle cx={-50} cy={0} r={8} fill={INK} /><circle cx={30} cy={0} r={8} fill={INK} />
    <path d="M -20 22 Q -10 32 0 22" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);

/** Rolling sea surface (filled down to bottom). */
const Sea: React.FC<{y: number; f: number; color?: string; amp?: number; h?: number}> = ({y, f, color = SEA, amp = 14, h = 1420}) => {
  const pts = Array.from({length: 25}).map((_, i) => {
    const x = i * 45;
    return `${x},${y + Math.sin(i * 0.8 + f / 7) * amp}`;
  });
  return <polygon points={`0,${h} ${pts.join(' ')} 1080,${h}`} fill={color} stroke={INK} strokeWidth={10} strokeLinejoin="round" />;
};

/* ---------- scenes ---------- */

const RIVER_PTS: [number, number][] = [[140, 470], [330, 560], [250, 720], [520, 790], [430, 940], [700, 1010], [620, 1130]];

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const flow = (f * 0.012) % 1;
  const cup = spring({frame: f - 120, fps: FPS, config: {damping: 9}});
  const d = `M ${RIVER_PTS.map((p) => p.join(' ')).join(' L ')}`;
  return (
    <AbsoluteFill>
      <Slam words={['WHY', 'SO', 'SALTY?']} at={0} y={140} size={118} gap={8} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* mountains */}
        <path d="M -20 560 L 120 380 L 230 520 L 330 400 L 460 560 Z" fill={ROCK} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <path d="M 120 380 L 160 432 L 90 432 Z" fill="#fff" />
        <path d="M 0 560 Q 540 520 1080 600 L 1080 1100 L 0 1100 Z" fill={GRASS} stroke={INK} strokeWidth={10} />
        <path d={d} fill="none" stroke={INK} strokeWidth={66} strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} fill="none" stroke={RIVER} strokeWidth={48} strokeLinecap="round" strokeLinejoin="round" />
        {[0, 0.25, 0.5, 0.75].map((o, i) => { const [x, y] = along(RIVER_PTS, (flow + o) % 1); return <circle key={i} cx={x} cy={y} r={10} fill="#fff" opacity={0.85} />; })}
        <Sea y={1080} f={f} />
        {/* glass of seawater */}
        <g transform={`translate(830 1230) scale(${cup}) rotate(${Math.sin(f / 5) * 4})`}>
          <path d="M -80 -110 L 80 -110 L 62 110 L -62 110 Z" fill="#ffffff33" stroke="#fff" strokeWidth={9} />
          <path d="M -72 -40 L 72 -40 L 62 110 L -62 110 Z" fill={SEA} opacity={0.9} />
          <circle r={95} fill="none" stroke={RED} strokeWidth={16} />
          <line x1={-66} y1={66} x2={66} y2={-66} stroke={RED} strokeWidth={16} strokeLinecap="round" />
        </g>
      </svg>
      <Pill text="rivers: fresh 💧" x={720} y={700} at={25} bg={TEAL} color={INK} size={44} />
      {f >= 70 && <Pill text="ocean: SALTY 🧂" x={330} y={1250} at={70} bg={PINK} size={50} />}
      <Huh mood="shocked" x={900} y={420} h={190} at={95} />
    </AbsoluteFill>
  );
};

const Rain: React.FC = () => {
  const f = useCurrentFrame();
  const fall = (i: number) => ((f * 9 + i * 97) % 520);
  const co2 = interpolate(f, [40, 90], [0, 1], {...clamp, easing: ease});
  const bite = interpolate(f, [130, 250], [0, 1], {...clamp, easing: ease});
  const chips = Array.from({length: 8}).map((_, i) => {
    const t = ((f - 140 - i * 12) % 60) / 60;
    return f > 140 + i * 12 ? [700 + (i % 4) * 40 + t * 120, 1000 + t * 260 - Math.sin(t * Math.PI) * 120, t] : null;
  });
  // rock outline gets "eaten": top edge sinks with bites
  const top = (x: number) => 960 + bite * (40 + 30 * Math.sin(x / 30));
  const rockPts = Array.from({length: 13}).map((_, i) => { const x = 330 + i * 40; return `${x},${top(x)}`; }).join(' ');
  return (
    <AbsoluteFill>
      <Big y={140} size={100} at={0} color="#fff">it starts with <span style={{color: SKY}}>RAIN</span> 🌧️</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Cloud x={540} y={420} s={1.25} />
        {Array.from({length: 9}).map((_, i) => {
          const x = 300 + i * 60; const y = 520 + fall(i);
          return y < 940 ? <Drop key={i} x={x} y={y} s={0.32} color={co2 > 0.5 ? '#B8F28A' : RIVER} face="none" /> : null;
        })}
        {/* CO2 bubbles drifting into the cloud */}
        {[[120, 640], [960, 600], [880, 780]].map(([bx, by], i) => {
          const x = interpolate(co2, [0, 1], [bx, 430 + i * 110]); const y = interpolate(co2, [0, 1], [by, 430]);
          return co2 < 0.98 ? (
            <g key={i} transform={`translate(${x} ${y})`}>
              <circle r={50} fill="#ffffff22" stroke="#fff" strokeWidth={6} />
              <text textAnchor="middle" y={14} fontFamily="B8" fontSize={38} fill="#fff">CO₂</text>
            </g>) : null;
        })}
        {/* rock */}
        <polygon points={`290,1260 ${rockPts} 830,1260`} fill={ROCK} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <path d="M 400 1120 L 470 1180 M 640 1100 L 700 1170" stroke={ROCK2} strokeWidth={10} strokeLinecap="round" />
        <circle cx={480} cy={top(480) + 90} r={10} fill={INK} /><circle cx={620} cy={top(620) + 90} r={10} fill={INK} />
        <path d={bite > 0.3 ? `M 520 ${top(550) + 140} Q 550 ${top(550) + 120} 580 ${top(550) + 140}` : `M 520 ${top(550) + 125} Q 550 ${top(550) + 150} 580 ${top(550) + 125}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
        {chips.map((c, i) => c && <Salt key={i} x={c[0] as number} y={c[1] as number} s={0.7} rot={(c[2] as number) * 300} />)}
      </svg>
      {f >= 60 && <Pill text="rain + CO₂ = weak acid 🧪" x={540} y={680} at={60} bg="#8BD45A" color={INK} size={44} />}
      {f >= 150 && <Pill text="slow-motion rock eater 🪨" x={540} y={1350} at={150} bg={PINK} size={46} />}
    </AbsoluteFill>
  );
};

const Rivers: React.FC = () => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [0, 40], [0, 1], {...clamp, easing: ease});
  const pts: [number, number][] = [[150, 560], [380, 620], [260, 780], [600, 820], [480, 990], [820, 1040], [760, 1160]];
  const d = `M ${pts.map((p) => p.join(' ')).join(' L ')}`;
  const num = spring({frame: f - 120, fps: FPS, config: {damping: 11}});
  return (
    <AbsoluteFill>
      <Big y={140} size={92} at={0}>the salt conveyor belt 🧂</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <path d="M 20 620 L 150 440 L 290 600 Z" fill={ROCK} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <path d={d} fill="none" stroke={INK} strokeWidth={70} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
        <path d={d} fill="none" stroke={RIVER} strokeWidth={52} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
        {Array.from({length: 9}).map((_, i) => {
          const t = ((f - 30) * 0.008 + i / 9) % 1;
          if (f < 30) return null;
          const [x, y] = along(pts, t);
          return <Salt key={i} x={x} y={y - 6} s={0.9} rot={f * 4 + i * 40} />;
        })}
        <path d="M 600 1180 Q 840 1120 1080 1160 L 1080 1420 L 560 1420 Z" fill={SEA} stroke={INK} strokeWidth={10} />
        {/* salt pile growing in the sea */}
        <path d={`M 800 1400 Q 900 ${1400 - interpolate(f, [40, 220], [10, 120], clamp)} 1000 1400 Z`} fill="#fff" stroke={INK} strokeWidth={8} />
      </svg>
      <div style={{position: 'absolute', top: 330, left: 0, right: 0, textAlign: 'center', transform: `scale(${num})`}}>
        <div style={{display: 'inline-block', background: CREAM, color: INK, borderRadius: 32, padding: '14px 40px', boxShadow: OUT, fontFamily: 'B8'}}>
          <Count to={4000000000} at={120} len={50} style={{fontSize: 76}} /> <span style={{fontSize: 46}}>tons / year</span>
        </div>
      </div>
      <Huh mood="explaining" x={900} y={560} h={180} at={50} />
    </AbsoluteFill>
  );
};

const Fresh: React.FC = () => {
  const f = useCurrentFrame();
  const needle = -60 + Math.sin(f / 9) * 6;
  const meter = spring({frame: f - 70, fps: FPS, config: {damping: 10}});
  return (
    <AbsoluteFill>
      <Big y={140} size={92} at={0} color="#fff">so why are rivers <span style={{color: RIVER}}>fresh?</span></Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Cloud x={420} y={400} s={0.9} />
        {Array.from({length: 7}).map((_, i) => { const y = 470 + ((f * 8 + i * 70) % 260); return <Drop key={i} x={250 + i * 55} y={y} s={0.26} face="none" />; })}
        {/* river channel (side view) */}
        <rect x={60} y={760} width={960} height={210} rx={30} fill={SAND} stroke={INK} strokeWidth={10} />
        <rect x={90} y={780} width={900} height={160} rx={20} fill={RIVER} stroke={INK} strokeWidth={8} />
        {Array.from({length: 9}).map((_, i) => { const x = 90 + ((i * 120 + f * 6) % 900); return <path key={i} d={`M ${x} ${830 + (i % 2) * 50} l 60 0`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} />; })}
        {[0, 1, 2].map((i) => { const x = 160 + ((f * 6 + i * 300) % 820); return <Drop key={i} x={x} y={860} s={0.38} face="grin" />; })}
        <Arrow d="M 1000 1020 L 1000 1060 L 860 1060" progress={interpolate(f, [30, 60], [0, 1], clamp)} color={YEL} w={16} />
        {/* saltiness meter */}
        <g transform={`translate(300 1210) scale(${meter})`}>
          <path d="M -170 0 A 170 170 0 0 1 170 0 Z" fill={CREAM} stroke={INK} strokeWidth={9} />
          <path d="M -150 0 A 150 150 0 0 1 -75 -130" stroke={TEAL} strokeWidth={26} fill="none" />
          <path d="M 75 -130 A 150 150 0 0 1 150 0" stroke={RED} strokeWidth={26} fill="none" />
          <line x1={0} y1={0} x2={0} y2={-130} stroke={INK} strokeWidth={12} strokeLinecap="round" transform={`rotate(${needle})`} />
          <circle r={16} fill={INK} />
          <text x={0} y={60} textAnchor="middle" fontFamily="B8" fontSize={40} fill="#fff" stroke={INK} strokeWidth={2}>saltiness</text>
        </g>
      </svg>
      {f >= 20 && <Pill text="IN: fresh rain 🌧️" x={820} y={420} at={20} bg={TEAL} color={INK} size={42} />}
      {f >= 50 && <Pill text="OUT: to the sea ➡️" x={760} y={1110} at={50} bg={ORG} size={42} />}
      {f >= 120 && <Pill text="never stops 🔁" x={760} y={1270} at={120} bg={YEL} color={INK} size={46} />}
    </AbsoluteFill>
  );
};

const Trap: React.FC = () => {
  const f = useCurrentFrame();
  const sun = spring({frame: f - 10, fps: FPS, config: {damping: 10}});
  const pile = interpolate(f, [60, 220], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Slam words={['ONE-WAY', 'TRAP 🚧']} at={0} y={140} size={104} gap={8} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(880 420) scale(${sun}) rotate(${f})`}>
          {Array.from({length: 10}).map((_, i) => <rect key={i} x={-10} y={-150} width={20} height={50} rx={10} fill={YEL} transform={`rotate(${i * 36})`} />)}
          <circle r={88} fill={YEL} stroke={INK} strokeWidth={10} />
        </g>
        {/* ocean tank */}
        <rect x={120} y={760} width={840} height={560} rx={30} fill="#ffffff14" stroke="#fff" strokeWidth={8} />
        <rect x={130} y={800} width={820} height={510} rx={24} fill={SEA} opacity={0.9} />
        <path d={`M 140 ${1300 - pile * 90} Q 540 ${1270 - pile * 120} 940 ${1300 - pile * 90} L 940 1305 L 140 1305 Z`} fill="#fff" stroke={INK} strokeWidth={6} />
        {/* salt cubes that try to go up but bounce */}
        {Array.from({length: 6}).map((_, i) => {
          const t = ((f + i * 23) % 70) / 70;
          const y = 1180 - Math.sin(t * Math.PI) * 220;
          return <Salt key={i} x={220 + i * 130} y={y} s={0.9} rot={t * 180} />;
        })}
        {/* vapour drops escaping */}
        {Array.from({length: 7}).map((_, i) => {
          const t = ((f * 1.2 + i * 40) % 260) / 260;
          const y = 800 - t * 520;
          return <g key={i} opacity={1 - t}><Drop x={200 + i * 110 + Math.sin(f / 10 + i) * 20} y={y} s={0.28} color="#D8F0FF" face="none" /></g>;
        })}
        <line x1={120} y1={790} x2={960} y2={790} stroke={YEL} strokeWidth={8} strokeDasharray="24 18" />
      </svg>
      {f >= 30 && <Pill text="water ⬆️ escapes" x={330} y={430} at={30} bg={TEAL} color={INK} size={44} />}
      {f >= 90 && <Pill text="salt 🧂 stays" x={540} y={1360} at={90} bg={PINK} size={50} />}
    </AbsoluteFill>
  );
};

const Vents: React.FC = () => {
  const f = useCurrentFrame();
  const erupt = interpolate(f, [80, 120], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Slam words={['IT', 'GETS', 'WEIRDER']} at={0} y={140} size={104} gap={7} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={0} y={320} width={1080} height={1100} fill={SEA2} opacity={0.55} />
        {/* seafloor */}
        <path d="M 0 1240 Q 270 1200 540 1240 T 1080 1230 L 1080 1420 L 0 1420 Z" fill="#3B3355" stroke={INK} strokeWidth={10} />
        {/* black smoker chimney */}
        <path d="M 210 1240 L 240 960 L 300 960 L 330 1240 Z" fill="#2A2540" stroke={INK} strokeWidth={10} />
        <path d="M 236 1000 L 306 1000 M 230 1080 L 312 1080" stroke="#4A4266" strokeWidth={10} />
        {Array.from({length: 10}).map((_, i) => {
          const t = ((f + i * 14) % 140) / 140;
          return <circle key={i} cx={270 + Math.sin(t * 6 + i) * 30 * t} cy={950 - t * 520} r={22 + t * 50} fill="#1A1626" opacity={0.85 * (1 - t)} />;
        })}
        {/* volcano */}
        <path d="M 560 1240 L 740 940 L 820 940 L 1000 1240 Z" fill={ROCK2} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <path d="M 740 940 L 760 1000 L 790 970 L 820 940 Z" fill={LAVA} />
        {erupt > 0 && Array.from({length: 9}).map((_, i) => {
          const t = ((f - 80 + i * 9) % 60) / 60;
          const x = 780 + (i - 4) * 30 * t; const y = 930 - Math.sin(t * Math.PI) * 260 * erupt;
          return <circle key={i} cx={x} cy={y} r={18 * (1 - t) + 6} fill={i % 2 ? LAVA : YEL} stroke={INK} strokeWidth={4} />;
        })}
        {/* salts floating up */}
        {Array.from({length: 6}).map((_, i) => { const t = ((f * 0.8 + i * 30) % 180) / 180; return <Salt key={i} x={420 + i * 70} y={1180 - t * 600} s={0.7} rot={f * 3 + i * 50} />; })}
      </svg>
      {f >= 30 && <Pill text="hot seafloor vents ♨️" x={280} y={700} at={30} bg={ORG} size={42} />}
      {f >= 85 && <Pill text="underwater volcanoes 🌋" x={760} y={820} at={85} bg={RED} size={42} />}
      {f >= 140 && <Pill text="more salt, from BELOW ⬆️" x={540} y={1340} at={140} bg={YEL} color={INK} size={46} />}
      <Huh mood="shocked" x={920} y={380} h={180} at={50} />
    </AbsoluteFill>
  );
};

const Table: React.FC = () => {
  const f = useCurrentFrame();
  const join = interpolate(f, [20, 60], [0, 1], {...clamp, easing: ease});
  const shaker = spring({frame: f - 60, fps: FPS, config: {damping: 9}});
  const fill = interpolate(f, [120, 200], [0, 3.5], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Big y={140} size={92} at={0} color="#fff">basically <Marker at={10} color={PINK}>table salt</Marker></Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* Na + Cl ions clicking together */}
        <g transform={`translate(${interpolate(join, [0, 1], [180, 330])} 420)`}>
          <circle r={70} fill={VIO} stroke={INK} strokeWidth={9} />
          <text textAnchor="middle" y={18} fontFamily="B8" fontSize={56} fill="#fff">Na</text>
        </g>
        <g transform={`translate(${interpolate(join, [0, 1], [640, 470])} 420)`}>
          <circle r={84} fill={TEAL} stroke={INK} strokeWidth={9} />
          <text textAnchor="middle" y={18} fontFamily="B8" fontSize={56} fill={INK}>Cl</text>
        </g>
        {/* salt shaker */}
        <g transform={`translate(830 420) scale(${shaker}) rotate(${Math.sin(f / 4) * 10 * (f > 60 && f < 120 ? 1 : 0)})`}>
          <path d="M -70 -60 L 70 -60 L 85 130 L -85 130 Z" fill="#fff" stroke={INK} strokeWidth={9} />
          <path d="M -70 -60 Q 0 -140 70 -60 Z" fill="#C9CED8" stroke={INK} strokeWidth={9} />
          {[[-25, -85], [0, -95], [25, -85]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill={INK} />)}
        </g>
        {/* 100-square grid: 3.5 squares turn white */}
        {Array.from({length: 100}).map((_, i) => {
          const col = i % 10, row = Math.floor(i / 10);
          const k = Math.max(0, Math.min(1, fill - i));
          const x = 290 + col * 52, y = 640 + row * 52;
          return (
            <g key={i}>
              <rect x={x} y={y} width={46} height={46} rx={8} fill={SEA} stroke={INK} strokeWidth={4} />
              {k > 0 && <rect x={x} y={y} width={46 * k} height={46} rx={8} fill="#fff" stroke={INK} strokeWidth={4} />}
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', top: 1190, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 120, color: YEL, textShadow: OUT}}>
        {fill.toFixed(1)}% <span style={{fontSize: 60, color: '#fff'}}>salt</span>
      </div>
      {f >= 50 && <Pill text="sodium + chloride" x={400} y={560} at={50} bg={ORG} size={40} />}
    </AbsoluteFill>
  );
};

const Layer: React.FC = () => {
  const f = useCurrentFrame();
  const rise = interpolate(f, [40, 190], [0, 1], {...clamp, easing: ease});
  const ground = 1260, topY = 520;
  const lvl = ground - rise * (ground - topY);
  const tower = spring({frame: f - 5, fps: FPS, config: {damping: 11}});
  return (
    <AbsoluteFill>
      <Big y={140} size={90} at={0}>spread it on the land... 🧂</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* town */}
        {[[90, 1080], [220, 1130], [740, 1100], [900, 1150]].map(([x, y], i) => (
          <g key={i}><rect x={x} y={y} width={110} height={ground - y} fill={[ORG, TEAL, SKY, PINK][i]} stroke={INK} strokeWidth={8} />
            <path d={`M ${x - 10} ${y} L ${x + 55} ${y - 60} L ${x + 120} ${y} Z`} fill={RED} stroke={INK} strokeWidth={8} /></g>
        ))}
        {/* 40-story tower */}
        <g transform={`translate(0 ${(1 - tower) * 700})`}>
          <rect x={430} y={topY} width={200} height={ground - topY} fill="#5C6B8A" stroke={INK} strokeWidth={10} />
          {Array.from({length: 14}).map((_, r) => [0, 1, 2].map((c) => <rect key={r + '-' + c} x={450 + c * 60} y={topY + 20 + r * 52} width={40} height={30} fill={YEL} opacity={0.8} />))}
        </g>
        <rect x={0} y={ground} width={1080} height={160} fill={GRASS} stroke={INK} strokeWidth={10} />
        {/* salt layer rising (translucent so the town shows through) */}
        <rect x={0} y={lvl} width={1080} height={ground + 160 - lvl} fill="#ffffff" opacity={0.42} />
        <line x1={0} y1={lvl} x2={1080} y2={lvl} stroke="#fff" strokeWidth={14} />
        {Array.from({length: 24}).map((_, i) => <Salt key={i} x={30 + (i % 12) * 90} y={lvl + 40 + Math.floor(i / 12) * 160 + (i % 3) * 25} s={0.6} rot={i * 20 + f} />)}
        {/* ruler */}
        <line x1={960} y1={ground} x2={960} y2={lvl} stroke={YEL} strokeWidth={12} />
        <path d={`M 935 ${lvl} L 985 ${lvl}`} stroke={YEL} strokeWidth={12} strokeLinecap="round" />
      </svg>
      <div style={{position: 'absolute', top: 330, right: 50, background: CREAM, color: INK, fontFamily: 'B8', fontSize: 64, padding: '8px 30px', borderRadius: 26, boxShadow: OUT}}>
        <Count to={500} at={40} len={150} suffix="+ ft" />
      </div>
      {f >= 150 && <Pill text="≈ a 40-story building 🏢" x={540} y={1350} at={150} bg={PINK} size={46} />}
    </AbsoluteFill>
  );
};

const Balance: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = interpolate(f, [0, 60, 110, 150], [0, -14, 8, 0], {...clamp, easing: ease}) + Math.sin(f / 12) * (f > 150 ? 1.5 : 0);
  const check = spring({frame: f - 160, fps: FPS, config: {damping: 9}});
  return (
    <AbsoluteFill>
      <Big y={140} size={96} at={0} color="#fff">good news 😮‍💨</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <path d="M 540 720 L 460 1180 L 620 1180 Z" fill={ROCK} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <rect x={380} y={1180} width={320} height={40} rx={14} fill={ROCK2} stroke={INK} strokeWidth={9} />
        <g transform={`rotate(${tilt} 540 720)`}>
          <rect x={150} y={705} width={780} height={30} rx={15} fill={SAND} stroke={INK} strokeWidth={9} />
          {/* left pan: salt in */}
          <g transform={`translate(230 720) rotate(${-tilt})`}>
            <line x1={-80} y1={0} x2={-80} y2={150} stroke="#fff" strokeWidth={6} /><line x1={80} y1={0} x2={80} y2={150} stroke="#fff" strokeWidth={6} />
            <path d="M -120 150 L 120 150 Q 100 220 0 220 Q -100 220 -120 150 Z" fill={TEAL} stroke={INK} strokeWidth={9} />
            {[-60, -20, 20, 60].map((x, i) => <Salt key={i} x={x} y={130} s={0.8} />)}
          </g>
          {/* right pan: salt out */}
          <g transform={`translate(850 720) rotate(${-tilt})`}>
            <line x1={-80} y1={0} x2={-80} y2={150} stroke="#fff" strokeWidth={6} /><line x1={80} y1={0} x2={80} y2={150} stroke="#fff" strokeWidth={6} />
            <path d="M -120 150 L 120 150 Q 100 220 0 220 Q -100 220 -120 150 Z" fill={ORG} stroke={INK} strokeWidth={9} />
            {[-60, -20, 20, 60].map((x, i) => <Salt key={i} x={x} y={130} s={0.8} />)}
          </g>
        </g>
        <g transform={`translate(540 560) scale(${check})`}>
          <circle r={70} fill={GRASS} stroke={INK} strokeWidth={9} />
          <path d="M -32 0 L -8 26 L 36 -24" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
      <Pill text="salt IN ⬇️" x={230} y={1010} at={20} bg={TEAL} color={INK} size={42} />
      <Pill text="salt OUT ⬆️" x={850} y={1010} at={45} bg={ORG} size={42} />
      {f >= 100 && <Pill text="not getting much saltier" x={540} y={340} at={100} bg={PINK} size={46} />}
      {f >= 170 && <Pill text="(probably 🤞)" x={540} y={1300} at={170} bg="#ffffff33" size={44} />}
      <Huh mood="thinking" x={920} y={1180} h={170} at={60} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: SEA}, rain: {C: Rain, hue: SKY}, rivers: {C: Rivers, hue: TEAL}, fresh: {C: Fresh, hue: RIVER},
  trap: {C: Trap, hue: ORG}, vents: {C: Vents, hue: RED}, table: {C: Table, hue: YEL}, layer: {C: Layer, hue: PINK},
  balance: {C: Balance, hue: TEAL}, cta: {C: CTA, hue: PINK},
};
