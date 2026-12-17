import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Arrow, Count, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'your phone screen was cooked in salt';
export const segs = timing;

const GREEN = '#3DBE7A', PURPLE = '#9B7BFF', GLASS = '#BFE8FF', NA = '#FFB020', K = '#9B7BFF', SALT = '#FF7A3D', CON = '#A9A59C';
const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const lab = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 5px 0 ${INK}`, whiteSpace: 'nowrap'});
const big = (size: number, color = YEL): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 8px 0 ${INK}`, whiteSpace: 'nowrap'});
const Card: React.FC<{text: string; top: number; at: number; bg?: string; size?: number}> = ({text, top, at, bg = CREAM, size = 44}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 110, right: 110, top, background: bg, color: INK, borderRadius: 30, padding: '16px 26px', fontFamily: 'B8', fontSize: size, textAlign: 'center', boxShadow: `0 10px 0 ${INK}`, transform: `scale(${sp(f, at, 12)})`}}>{text}</div>;
};

const Meter: React.FC<{from: number; to: number; label?: string}> = ({from, to, label = 'crack risk'}) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [8, 40], [from, to], {...clamp, easing: ease});
  return (
    <div style={{position: 'absolute', right: 26, top: 40, width: 150, transform: 'scale(0.8)', transformOrigin: '100% 0%'}}>
      <div style={{height: 220, width: 60, margin: '0 auto', borderRadius: 30, border: `6px solid ${INK}`, background: CREAM, position: 'relative', overflow: 'hidden'}}>
        <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: `${Math.max(0, Math.min(1, v)) * 100}%`, background: v > 0.66 ? RED : v > 0.33 ? ORG : GREEN}} />
      </div>
      <div style={{textAlign: 'center', fontFamily: 'B8', fontSize: 26, color: '#fff', textShadow: `0 3px 0 ${INK}`, whiteSpace: 'nowrap'}}>{label}</div>
    </div>
  );
};

/** Generic phone (no brand), screen glass with optional cracks. */
const Phone: React.FC<{x: number; y: number; s?: number; r?: number; cracks?: number; bend?: number}> = ({x, y, s = 1, r = 0, cracks = 0, bend = 0}) => (
  <svg width={360 * s} height={700 * s} viewBox="0 0 360 700" style={{position: 'absolute', left: x - 180 * s, top: y, overflow: 'visible', transform: `rotate(${r}deg)`}}>
    <rect x={10} y={10} width={340} height={680} rx={56} fill="#2B2B40" stroke={INK} strokeWidth={10} />
    <path d={`M 34 50 Q ${180} ${50 + bend * 40} 326 50 L 326 650 Q 180 ${650 + bend * 40} 34 650 Z`} fill={GLASS} stroke={INK} strokeWidth={5} />
    <rect x={140} y={30} width={80} height={14} rx={7} fill={INK} />
    {cracks > 0 && <g stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={Math.min(1, cracks * 2)}>
      <path d={`M 120 380 L ${120 - 90 * cracks} ${380 - 120 * cracks} M 120 380 L ${120 + 160 * cracks} ${380 - 60 * cracks} M 120 380 L ${120 + 60 * cracks} ${380 + 180 * cracks} M 120 380 L ${120 - 80 * cracks} ${380 + 110 * cracks}`} />
    </g>}
  </svg>
);

/** Cross-section strip of glass with surface flaws. */
const Section: React.FC<{y: number; open?: number; squeeze?: number; deep?: number}> = ({y, open = 0, squeeze = 0, deep = 0}) => (
  <svg width={1080} height={420} style={{position: 'absolute', left: 0, top: y}}>
    <rect x={80} y={60} width={920} height={260} rx={20} fill={GLASS} stroke={INK} strokeWidth={8} />
    {squeeze > 0 && <><rect x={88} y={68} width={904} height={60 * squeeze} fill={PURPLE} opacity={0.45} /><rect x={88} y={312 - 60 * squeeze} width={904} height={60 * squeeze} fill={PURPLE} opacity={0.45} /></>}
    {[220, 420, 640, 840].map((cx, i) => {
      const w = 6 + open * 26 * (1 - squeeze * 0.9);
      return <path key={i} d={`M ${cx - w} 60 L ${cx} ${100 + open * 30} L ${cx + w} 60 Z`} fill={INK} />;
    })}
    {deep > 0 && <path d={`M 520 60 L 540 ${60 + deep * 170} L 560 60 Z`} fill={RED} stroke={INK} strokeWidth={4} />}
  </svg>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Slam words={['cooked', 'in', 'salt']} at={0} size={120} y={190} color={YEL} />
      <svg width={1080} height={1000} style={{position: 'absolute', left: 0, top: 420}}>
        <path d="M 160 300 L 920 300 L 860 760 L 220 760 Z" fill="#4A4A66" stroke={INK} strokeWidth={10} />
        <rect x={190} y={330} width={700} height={400} fill={SALT} opacity={0.85} />
        {[...Array(10)].map((_, i) => <circle key={i} cx={240 + i * 66} cy={700 - ((f * 6 + i * 113) % 340)} r={14} fill="#FFD29A" stroke={INK} strokeWidth={3} />)}
        {[0, 1, 2].map((i) => <path key={i} d={`M ${380 + i * 140} 280 q 20 -40 0 -80 q -20 -40 0 -80`} fill="none" stroke="#ffffff88" strokeWidth={10} strokeLinecap="round" transform={`translate(0 ${-((f * 2 + i * 20) % 40)})`} />)}
      </svg>
      <Phone x={540} y={interpolate(f, [0, 40], [380, 640], {...clamp, easing: ease})} s={0.55} r={8} />
    </AbsoluteFill>
  );
};

const GlassScene: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [20, 40], [0, 1], clamp), pull = interpolate(f, [80, 100], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', ...lab(64)}}>glass is <span style={{color: YEL}}>weird</span></div>
      <svg width={1080} height={700} style={{position: 'absolute', left: 0, top: 330}}>
        <rect x={340} y={40} width={400} height={110} rx={14} fill={GLASS} stroke={INK} strokeWidth={8} />
        <Arrow d="M 200 95 L 320 95" progress={push} color={GREEN} /><Arrow d="M 880 95 L 760 95" progress={push} color={GREEN} />
        <text x={540} y={210} textAnchor="middle" fontFamily="B8" fontSize={56} fill={GREEN} opacity={push}>squeeze: strong</text>
        <rect x={340} y={300} width={400} height={110} rx={14} fill={GLASS} stroke={INK} strokeWidth={8} />
        <Arrow d="M 320 355 L 200 355" progress={pull} color={RED} /><Arrow d="M 760 355 L 880 355" progress={pull} color={RED} />
        <text x={540} y={470} textAnchor="middle" fontFamily="B8" fontSize={56} fill={RED} opacity={pull}>pull: weak</text>
      </svg>
      {f > 150 && <><Section y={900} /><div style={{position: 'absolute', left: 0, right: 0, top: 1260, textAlign: 'center', ...lab(40)}}>zoomed in: tiny surface cracks</div></>}
      <Meter from={0.2} to={0.4} />
    </AbsoluteFill>
  );
};

const Drop: React.FC = () => {
  const f = useCurrentFrame();
  const fall = interpolate(f, [0, 45], [0, 1], {...clamp, easing: (t) => t * t});
  const bend = f > 45 && f < 75 ? Math.sin((f - 45) / 30 * Math.PI) : 0;
  const open = interpolate(f, [110, 140], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Phone x={540} y={180 + fall * 260} s={0.5} r={fall * 80} bend={bend} />
      <div style={{position: 'absolute', left: 80, right: 80, top: 860, height: 40, background: '#7A6B5A', border: `6px solid ${INK}`, borderRadius: 10}} />
      {f > 95 && <Section y={940} open={open} />}
      {f > 95 && <div style={{position: 'absolute', left: 0, right: 0, top: 1300, textAlign: 'center', ...lab(48, RED), opacity: open}}>the bend pulls them open</div>}
      <Meter from={0.4} to={0.9} />
    </AbsoluteFill>
  );
};

const Bath: React.FC = () => {
  const f = useCurrentFrame();
  const dip = interpolate(f, [15, 40], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', ...lab(60)}}>melted <span style={{color: SALT}}>potassium salt</span></div>
      <svg width={1080} height={1000} style={{position: 'absolute', left: 0, top: 330}}>
        <rect x={420} y={40 + dip * 260} width={240} height={30} fill={GLASS} stroke={INK} strokeWidth={6} />
        <line x1={540} x2={540} y1={0} y2={40 + dip * 260} stroke={INK} strokeWidth={6} />
        <path d="M 160 240 L 920 240 L 870 720 L 210 720 Z" fill="#4A4A66" stroke={INK} strokeWidth={10} />
        <rect x={185} y={270} width={710} height={430} fill={SALT} opacity={0.85} />
        <rect x={420} y={40 + dip * 260} width={240} height={30} fill={GLASS} stroke={INK} strokeWidth={6} opacity={dip > 0.5 ? 0.9 : 0} />
        {[...Array(12)].map((_, i) => <circle key={i} cx={230 + i * 56} cy={680 - ((f * 5 + i * 97) % 400)} r={12} fill="#FFD29A" stroke={INK} strokeWidth={3} />)}
      </svg>
      {f > 80 && <div style={{position: 'absolute', left: 0, right: 0, top: 1080, textAlign: 'center', transform: `scale(${sp(f, 80)})`}}><span style={big(120, ORG)}>~400 °C</span></div>}
      {f > 150 && <div style={{position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center', ...lab(44)}}>(home oven: ~250 °C max)</div>}
      <Meter from={0.9} to={0.9} />
    </AbsoluteFill>
  );
};

const Swap: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', ...lab(56)}}>the glass surface, up close</div>
      <svg width={1080} height={1000} style={{position: 'absolute', left: 0, top: 330}}>
        <rect x={60} y={360} width={960} height={500} fill={GLASS} stroke={INK} strokeWidth={8} />
        <rect x={60} y={60} width={960} height={300} fill={SALT} opacity={0.35} />
        {[...Array(6)].map((_, i) => {
          const cx = 150 + i * 156, out = interpolate(f, [30 + i * 10, 70 + i * 10], [0, 1], {...clamp, easing: ease}), inn = interpolate(f, [80 + i * 10, 120 + i * 10], [0, 1], {...clamp, easing: ease});
          return <g key={i}>
            <circle cx={cx} cy={430 - out * 260} r={30} fill={NA} stroke={INK} strokeWidth={5} opacity={1 - out * 0.6} />
            <circle cx={cx} cy={170 + inn * 260} r={48} fill={K} stroke={INK} strokeWidth={6} opacity={0.4 + inn * 0.6} />
          </g>;
        })}
        {[...Array(12)].map((_, i) => <circle key={i} cx={120 + (i % 6) * 156} cy={560 + Math.floor(i / 6) * 120} r={26} fill="#ffffff66" stroke={INK} strokeWidth={3} />)}
      </svg>
      <div style={{position: 'absolute', left: 110, top: 1220, ...lab(44, NA)}}>● sodium (small)</div>
      <div style={{position: 'absolute', left: 560, top: 1220, ...lab(44, K)}}>● potassium (big)</div>
      <Meter from={0.9} to={0.7} />
    </AbsoluteFill>
  );
};

const Squeeze: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [20, 60], [0, 1], {...clamp, easing: ease});
  const cols = ['#FF5C8A', '#2EC4B6', '#FFD23F', '#7FB2FF', '#FF8A3D', '#9B7BFF', '#3DBE7A'];
  return (
    <AbsoluteFill>
      <svg width={1080} height={700} style={{position: 'absolute', left: 0, top: 250}}>
        <rect x={120} y={80} width={840} height={360} fill="none" stroke={INK} strokeWidth={10} />
        <rect x={110} y={440} width={860} height={26} fill="#8A5A3B" stroke={INK} strokeWidth={6} />
        {cols.map((c, i) => <rect key={i} x={128 + i * 118 - push * i * 2} y={110} width={110 + push * 14} height={330} rx={6} fill={c} stroke={INK} strokeWidth={6} />)}
        <Arrow d="M 40 260 L 110 260" progress={push} color={RED} /><Arrow d="M 1040 260 L 970 260" progress={push} color={RED} />
      </svg>
      {f > 70 && <Section y={850} squeeze={interpolate(f, [70, 100], [0, 1], clamp)} />}
      {f > 100 && <div style={{position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center', ...lab(48, PURPLE)}}>a squeezed skin</div>}
      <Meter from={0.7} to={0.5} />
    </AbsoluteFill>
  );
};

const Result: React.FC = () => {
  const f = useCurrentFrame();
  const bend = Math.sin(f / 8) * 0.6;
  return (
    <AbsoluteFill>
      <Phone x={540} y={170} s={0.48} r={90} bend={bend} />
      <Section y={720} squeeze={1} open={0.6} />
      {f > 50 && <div style={{position: 'absolute', left: 0, right: 0, top: 1150, textAlign: 'center', ...big(90, GREEN), transform: `scale(${sp(f, 50)})`}}>cracks stay shut ✓</div>}
      <Meter from={0.5} to={0.1} />
    </AbsoluteFill>
  );
};

const Weird: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', ...lab(70)}}>the <span style={{color: YEL}}>weird</span> part</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', transform: `scale(${sp(f, 60)})`}}><span style={big(200)}>{Math.round(interpolate(f, [60, 100], [1990, 2007], {...clamp, easing: ease}))}</span></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 600, textAlign: 'center', ...lab(52)}}>{f > 100 ? 'the very first iPhone' : ''}</div>
      <Phone x={540} y={720} s={0.62} />
      <Meter from={0.1} to={0.1} />
    </AbsoluteFill>
  );
};

const Catch: React.FC = () => {
  const f = useCurrentFrame();
  const deep = interpolate(f, [110, 160], [0, 1], clamp);
  const crack = interpolate(f, [196, 215], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', ...lab(56)}}>so why does yours still break?</div>
      {f > 40 && <Card text="concrete & asphalt" top={320} at={40} bg={CON} size={60} />}
      <Section y={520} squeeze={1} deep={deep} />
      <svg width={1080} height={300} style={{position: 'absolute', left: 0, top: 360}}>
        <path d={`M 540 ${150 + deep * 60} l -40 -80 l 70 10 Z`} fill={CON} stroke={INK} strokeWidth={6} opacity={f > 100 ? 1 : 0} />
      </svg>
      {f > 165 && <div style={{position: 'absolute', left: 0, right: 0, top: 920, textAlign: 'center', ...lab(46, RED)}}>deeper than the squeezed skin</div>}
      <Phone x={540} y={1010} s={0.3} cracks={crack} />
      <Meter from={0.1} to={crack > 0 ? 1 : 0.6} />
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 180, textAlign: 'center', ...lab(64)}}>where did yours crack?</div>
      {['concrete', 'tile', 'kitchen floor'].map((t, i) => <Pill key={i} text={t} x={[250, 540, 830][i]} y={330} at={6 + i * 8} bg={[CON, TEAL, ORG][i]} size={44} />)}
      <div style={{position: 'absolute', left: 0, top: 480, width: 1080, height: 1030, transform: 'scale(0.75)', transformOrigin: '50% 40%', opacity: f > 40 ? 1 : 0}}>
        <Sequence from={40}><CTA /></Sequence>
      </div>
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: ORG},
  glass: {C: GlassScene, hue: SKY},
  drop: {C: Drop, hue: RED},
  bath: {C: Bath, hue: ORG},
  swap: {C: Swap, hue: PURPLE},
  squeeze: {C: Squeeze, hue: TEAL},
  result: {C: Result, hue: GREEN},
  weird: {C: Weird, hue: YEL},
  catch: {C: Catch, hue: RED},
  cta: {C: Outro, hue: PINK},
};
