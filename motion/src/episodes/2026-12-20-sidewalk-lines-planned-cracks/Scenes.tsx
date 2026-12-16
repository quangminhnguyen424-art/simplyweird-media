import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, CTA, SwapCards, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'sidewalk lines are planned cracks';
export const segs = timing;

const GREEN = '#3DBE7A', SKIN = '#E8B38E', SKIN2 = '#C98E66', PURPLE = '#9B7BFF', HAIR = '#3B2A20', HAIR2 = '#1E1A2E', GOLD = '#FFC93C', BILL = '#7ED69B';
const CON = '#C9C6BF', CON2 = '#A9A59C', DIRT = '#8A5A3B', CHOC = '#6B3A22';
const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const bigNum = (size: number, color = YEL): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 8px 0 ${INK}`, whiteSpace: 'nowrap'});
const small: React.CSSProperties = {fontFamily: 'B6', fontSize: 32, color: '#ffffffaa'};

/* ---------- characters & props ---------- */

/** Ben (green shirt, short hair, beard) buys. Ana (purple sweater, bun) rents. */
const Person: React.FC<{who: 'ben' | 'ana'; x: number; y: number; s?: number; mood?: 'happy' | 'wow' | 'sad' | 'smug'; at?: number; flip?: boolean; wave?: boolean}> = ({who, x, y, s = 1, mood = 'happy', at = 0, flip, wave}) => {
  const f = useCurrentFrame();
  const p = sp(f, at);
  const bob = Math.sin(f / 7 + (who === 'ben' ? 0 : 2)) * 5;
  const shirt = who === 'ben' ? ORG : TEAL;
  const skin = who === 'ben' ? SKIN : SKIN2;
  const arm = wave ? Math.sin(f / 4) * 22 : 0;
  return (
    <svg width={320 * s} height={480 * s} viewBox="0 0 320 480" style={{position: 'absolute', left: x - 160 * s, top: y + bob + (1 - p) * 90, overflow: 'visible', opacity: Math.min(1, p * 1.5), transform: flip ? 'scaleX(-1)' : undefined}}>
      {who === 'ana' && <circle cx={160} cy={40} r={44} fill={HAIR2} stroke={INK} strokeWidth={9} />}
      <rect x={70} y={240} width={180} height={220} rx={80} fill={shirt} stroke={INK} strokeWidth={10} />
      {who === 'ben' && <path d="M 130 246 L 160 290 L 190 246" fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round" />}
      {who === 'ana' && <path d="M 100 300 L 220 300 M 100 340 L 220 340" stroke="#ffffff55" strokeWidth={10} />}
      <g transform={`rotate(${-30 + arm} 240 280)`}>
        <rect x={232} y={270} width={44} height={130} rx={22} fill={shirt} stroke={INK} strokeWidth={9} />
        <circle cx={254} cy={404} r={24} fill={skin} stroke={INK} strokeWidth={8} />
      </g>
      <circle cx={160} cy={145} r={96} fill={skin} stroke={INK} strokeWidth={10} />
      {who === 'ben' && <path d="M 72 160 Q 80 250 160 252 Q 240 250 248 160 Q 230 200 200 206 Q 160 214 120 206 Q 90 200 72 160 Z" fill={HAIR} stroke={INK} strokeWidth={8} strokeLinejoin="round" />}
      <circle cx={125} cy={148} r={11} fill={INK} /><circle cx={195} cy={148} r={11} fill={INK} />
      {who === 'ana' && <><circle cx={105} cy={184} r={14} fill={PINK} opacity={0.5} /><circle cx={215} cy={184} r={14} fill={PINK} opacity={0.5} /></>}
      {mood === 'happy' && <path d="M 132 192 Q 160 216 188 192" fill="none" stroke={who === 'ben' ? '#fff' : INK} strokeWidth={8} strokeLinecap="round" />}
      {mood === 'smug' && <path d="M 130 196 Q 170 214 194 186" fill="none" stroke={who === 'ben' ? '#fff' : INK} strokeWidth={8} strokeLinecap="round" />}
      {mood === 'wow' && <ellipse cx={160} cy={200} rx={15} ry={19} fill={who === 'ben' ? '#fff' : INK} stroke={INK} strokeWidth={4} />}
      {mood === 'sad' && <path d="M 134 208 Q 160 188 186 208" fill="none" stroke={who === 'ben' ? '#fff' : INK} strokeWidth={8} strokeLinecap="round" />}
      {who === 'ben' ? (
        <path d="M 66 130 Q 60 50 160 46 Q 262 50 254 130 Q 230 96 200 104 Q 170 82 140 100 Q 100 88 66 130 Z" fill={HAIR} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      ) : (
        <path d="M 64 150 Q 56 56 160 54 Q 264 56 256 150 Q 236 104 160 96 Q 84 104 64 150 Z" fill={HAIR2} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      )}
    </svg>
  );
};
const Card: React.FC<{text: string; top: number; at: number; bg?: string; size?: number}> = ({text, top, at, bg = CREAM, size = 44}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 110, right: 110, top, background: bg, color: INK, borderRadius: 30, padding: '16px 26px', fontFamily: 'B8', fontSize: size, textAlign: 'center', boxShadow: `0 10px 0 ${INK}`, transform: `scale(${sp(f, at, 12)})`}}>{text}</div>;
};

const lab = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 5px 0 ${INK}`, whiteSpace: 'nowrap'});

const Hat: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <svg width={240 * s} height={120 * s} viewBox="0 0 240 120" style={{position: 'absolute', left: x - 120 * s, top: y, overflow: 'visible'}}>
    <path d="M 30 100 Q 30 10 120 10 Q 210 10 210 100 Z" fill={GOLD} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <rect x={5} y={92} width={230} height={22} rx={11} fill={GOLD} stroke={INK} strokeWidth={8} />
    <rect x={108} y={14} width={24} height={80} fill="#E8B020" />
  </svg>
);
/** Engineer = 'ben' with a hard hat. */
const Eng: React.FC<{x: number; y: number; s?: number; mood?: 'happy' | 'wow' | 'sad' | 'smug'; at?: number}> = ({x, y, s = 1, mood = 'happy', at = 0}) => {
  const f = useCurrentFrame();
  const p = sp(f, at);
  const bob = Math.sin(f / 7) * 5;
  return <><Person who="ben" x={x} y={y} s={s} mood={mood} at={at} /><div style={{opacity: Math.min(1, p * 1.5)}}><Hat x={x} y={y + bob + (1 - p) * 90 + 8 * s} s={0.95 * s} /></div></>;
};

/** "crack risk" meter pinned top-right. */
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

/** Top view of a sidewalk running up the screen (perspective-free). fill 0..1 poured. grooves = y fractions. */
const Walk: React.FC<{x?: number; y: number; w?: number; h: number; fill?: number; grooves?: number[]; crack?: number; crackAt?: number; straight?: boolean}> = ({x = 540, y, w = 420, h, fill = 1, grooves = [], crack = 0, crackAt = 0.45, straight}) => {
  const cy = y + h * crackAt;
  const pts = straight ? [[0, 0], [1, 0]] : [[0, 0], [0.15, -18], [0.3, 14], [0.45, -10], [0.6, 22], [0.78, -6], [1, 10]];
  const d = pts.map(([px, py], i) => `${i ? 'L' : 'M'} ${x - w / 2 + px * w} ${cy + py}`).join(' ');
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={x - w / 2 - 70} y={y - 20} width={w + 140} height={h + 40} fill="#4E8F4A" stroke={INK} strokeWidth={6} />
      <rect x={x - w / 2} y={y + h * (1 - fill)} width={w} height={h * fill} fill={CON} stroke={INK} strokeWidth={8} />
      {grooves.map((g, i) => <line key={i} x1={x - w / 2} x2={x + w / 2} y1={y + h * g} y2={y + h * g} stroke={CON2} strokeWidth={10} />)}
      {crack > 0 && <path d={d} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={w * 1.6} strokeDashoffset={w * 1.6 * (1 - crack)} />}
    </svg>
  );
};

/** Side view of a slab on dirt. groove 0..1 depth of cut (fraction of thickness). crack 0..1 down from groove. */
const Side: React.FC<{y: number; groove?: number; crack?: number; pull?: number; label?: boolean}> = ({y, groove = 0, crack = 0, pull = 0, label}) => {
  const L = 100, R = 980, T = 160, gx = 540;
  return (
    <svg width={1080} height={600} style={{position: 'absolute', left: 0, top: y}}>
      <rect x={40} y={T + 10} width={1000} height={260} fill={DIRT} stroke={INK} strokeWidth={6} />
      {[...Array(18)].map((_, i) => <circle key={i} cx={70 + i * 55} cy={T + 60 + (i % 3) * 50} r={8} fill="#6E4329" />)}
      <rect x={L - pull * 40} y={T - 160} width={gx - L} height={170} fill={CON} stroke={INK} strokeWidth={8} />
      <rect x={gx + pull * 40} y={T - 160} width={R - gx} height={170} fill={CON} stroke={INK} strokeWidth={8} />
      {pull === 0 && <rect x={gx - 6} y={T - 156} width={12} height={162} fill={CON} />}
      {groove > 0 && <path d={`M ${gx - 24} ${T - 164} L ${gx - 8} ${T - 160 + 170 * 0.25 * groove} L ${gx + 8} ${T - 160 + 170 * 0.25 * groove} L ${gx + 24} ${T - 164} Z`} fill="#2A2A3A" />}
      {crack > 0 && <line x1={gx} x2={gx} y1={T - 160 + 170 * 0.25} y2={T - 160 + 170 * 0.25 + 128 * crack} stroke={INK} strokeWidth={6} />}
      {label && groove > 0.9 && <g><line x1={gx + 30} x2={gx + 130} y1={T - 160 + 42} y2={T - 160 + 42} stroke={YEL} strokeWidth={6} /><text x={gx + 145} y={T - 160 + 58} fontFamily="B8" fontSize={54} fill={YEL} stroke={INK} strokeWidth={3}>¼ deep</text></g>}
    </svg>
  );
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Slam words={['planned', 'cracks']} at={0} size={130} y={200} color={YEL} />
      <Walk y={470} h={900} grooves={[0.25, 0.5, 0.75]} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {[0.25, 0.5, 0.75].map((g, i) => <Arrow key={i} d={`M 860 ${470 + 900 * g - 60} Q 800 ${470 + 900 * g - 40} 770 ${470 + 900 * g - 6}`} progress={interpolate(f, [20 + i * 8, 40 + i * 8], [0, 1], clamp)} color={PINK} />)}
      </svg>
    </AbsoluteFill>
  );
};

const Boss: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', ...lab(64)}}>you're the engineer</div>
      <Eng x={300} y={430} s={0.9} at={0} />
      <Person who="ana" x={790} y={430} s={0.9} at={20} mood="smug" />
      <div style={{position: 'absolute', left: 640, top: 360, ...lab(40)}}>boss</div>
      {f > 60 && <Card text="100 ft of sidewalk" top={960} at={60} size={54} />}
      {f > 130 && <Card text="RULE: no ugly cracks" top={1110} at={130} bg={YEL} size={58} />}
      <Meter from={0} to={0.15} />
    </AbsoluteFill>
  );
};

const Pour: React.FC = () => {
  const f = useCurrentFrame();
  const fill = interpolate(f, [10, 80], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Walk y={250} h={900} fill={fill} />
      {f > 85 && [...Array(4)].map((_, i) => <div key={i} style={{position: 'absolute', left: 400 + (i % 2) * 220, top: 380 + i * 190, ...lab(60, '#fff'), opacity: 0.5 + 0.5 * Math.sin(f / 4 + i), transform: `scale(${sp(f, 85 + i * 5)})`}}>✦</div>)}
      {f > 90 && <Pill text="smooth as glass" x={540} y={1230} at={90} bg={TEAL} size={54} />}
      <Eng x={880} y={900} s={0.6} at={30} mood="smug" />
      <Meter from={0.15} to={0.15} />
    </AbsoluteFill>
  );
};

const Crack: React.FC = () => {
  const f = useCurrentFrame();
  const c = interpolate(f, [28, 46], [0, 1], clamp);
  const shake = f > 28 && f < 50 ? Math.sin(f * 3) * 8 : 0;
  return (
    <AbsoluteFill style={{transform: `translateX(${shake}px)`}}>
      <Pill text="next morning" x={540} y={200} at={0} bg={PURPLE} size={50} />
      <Walk y={300} h={900} crack={c} crackAt={0.4} />
      <Eng x={880} y={900} s={0.6} at={0} mood={f > 40 ? 'wow' : 'smug'} />
      <Meter from={0.15} to={1} />
    </AbsoluteFill>
  );
};

const Why: React.FC = () => {
  const f = useCurrentFrame();
  const shrink = interpolate(f, [30, 90], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', ...lab(64)}}>drying concrete <span style={{color: YEL}}>shrinks</span></div>
      <svg width={1080} height={700} style={{position: 'absolute', left: 0, top: 360}}>
        <rect x={100 + shrink * 40} y={100} width={880 - shrink * 80} height={160} fill={CON} stroke={INK} strokeWidth={8} />
        <Arrow d="M 60 180 L 150 180" progress={shrink} color={PINK} />
        <Arrow d="M 1020 180 L 930 180" progress={shrink} color={PINK} />
      </svg>
      {f > 100 && <div style={{position: 'absolute', left: 0, right: 0, top: 700, textAlign: 'center', ...bigNum(130), transform: `scale(${sp(f, 100)})`}}>0.05%</div>}
      {f > 100 && <div style={{position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', ...small, fontSize: 34, color: '#fff'}}>a common limit for drying shrinkage</div>}
      {f > 180 && <Card text="100 ft → over ½ inch shorter" top={1000} at={180} size={54} />}
      <Meter from={1} to={1} />
    </AbsoluteFill>
  );
};

const Pull: React.FC = () => {
  const f = useCurrentFrame();
  const pull = interpolate(f, [30, 70], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', ...lab(56)}}>the ground grips the bottom</div>
      <Side y={380} pull={pull} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <Arrow d="M 420 330 L 230 330" progress={pull} color={RED} />
        <Arrow d="M 660 330 L 850 330" progress={pull} color={RED} />
      </svg>
      {f > 120 && <Card text="squeeze: strong 💪" top={900} at={120} bg={GREEN} size={56} />}
      {f > 160 && <Card text="pull: weak 😬" top={1040} at={160} bg={RED} size={56} />}
      <Meter from={1} to={1} />
    </AbsoluteFill>
  );
};

const Water: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Pill text="try #2" x={540} y={210} at={0} bg={PURPLE} size={56} />
      <svg width={1080} height={800} style={{position: 'absolute', left: 0, top: 320}}>
        <g transform={`translate(540 260) rotate(${interpolate(f, [10, 30], [0, -50], clamp)})`}>
          <path d="M -110 -120 L 110 -120 L 90 120 L -90 120 Z" fill={SKY} stroke={INK} strokeWidth={10} />
          <rect x={-120} y={-140} width={240} height={30} rx={12} fill="#7A8BA8" stroke={INK} strokeWidth={7} />
        </g>
        {f > 25 && [...Array(6)].map((_, i) => <circle key={i} cx={420 - i * 18} cy={230 + ((f * 9 + i * 40) % 260)} r={16} fill={SKY} stroke={INK} strokeWidth={4} />)}
      </svg>
      {f > 100 && <div style={{position: 'absolute', left: 0, right: 0, top: 900, textAlign: 'center', ...bigNum(96, RED), transform: `scale(${sp(f, 100)})`}}>worse ✗</div>}
      {f > 140 && <Card text="+1% water → about +3% shrinkage" top={1080} at={140} size={46} />}
      <Meter from={1} to={1} />
    </AbsoluteFill>
  );
};

const Eureka: React.FC = () => {
  const f = useCurrentFrame();
  const snap = interpolate(f, [72, 82], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Pill text="lunch break" x={540} y={210} at={0} bg={ORG} size={54} />
      <svg width={1080} height={900} style={{position: 'absolute', left: 0, top: 360}}>
        {[0, 1].map((half) => (
          <g key={half} transform={`translate(${half ? 30 * snap : -30 * snap} 0) rotate(${(half ? 8 : -8) * snap} ${half ? 700 : 380} 300)`}>
            {[0, 1].map((col) => [0, 1, 2].map((row) => (
              <rect key={col + '-' + row} x={(half ? 540 : 300) + col * 120} y={140 + row * 120} width={120} height={120} fill={CHOC} stroke="#4A2614" strokeWidth={8} />
            )))}
          </g>
        ))}
      </svg>
      {f > 85 && <div style={{position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', ...lab(64, YEL), transform: `scale(${sp(f, 85)})`}}>it breaks on the grooves</div>}
      {f > 95 && <div style={{position: 'absolute', left: 0, right: 0, top: 960, textAlign: 'center', fontSize: 150, transform: `scale(${sp(f, 95)})`}}>💡</div>}
      <Eng x={880} y={1000} s={0.55} at={10} mood={f > 85 ? 'wow' : 'happy'} />
      <Meter from={1} to={0.6} />
    </AbsoluteFill>
  );
};

const Groove: React.FC = () => {
  const f = useCurrentFrame();
  const g = interpolate(f, [115, 145], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 60, right: 60, top: 200, textAlign: 'center', fontFamily: 'B8', fontSize: 62, color: '#fff', textShadow: `0 5px 0 ${INK}`, lineHeight: 1.15}}>can't stop the crack?<br /><span style={{color: YEL}}>tell it where to go</span></div>
      <Side y={520} groove={g} label />
      {f > 110 && f < 160 && <div style={{position: 'absolute', left: 380, top: 430 + interpolate(f, [110, 150], [-40, 20], clamp), fontSize: 110}}>🪚</div>}
      <Meter from={0.6} to={0.4} />
    </AbsoluteFill>
  );
};

const Spacing: React.FC = () => {
  const f = useCurrentFrame();
  const gs = [0.2, 0.4, 0.6, 0.8].filter((_, i) => f > 20 + i * 15);
  return (
    <AbsoluteFill>
      <Walk x={360} y={230} w={300} h={1000} grooves={gs} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {f > 80 && <><line x1={560} x2={560} y1={430} y2={630} stroke={YEL} strokeWidth={8} /><line x1={540} x2={580} y1={430} y2={430} stroke={YEL} strokeWidth={8} /><line x1={540} x2={580} y1={630} y2={630} stroke={YEL} strokeWidth={8} /></>}
      </svg>
      {f > 80 && <div style={{position: 'absolute', left: 600, top: 480, ...lab(52, YEL), transform: `scale(${sp(f, 80)})`, transformOrigin: 'left'}}>8-12 ft</div>}
      {f > 40 && <div style={{position: 'absolute', left: 600, top: 300, ...lab(42), transform: `scale(${sp(f, 40)})`, transformOrigin: 'left'}}>4-inch slab</div>}
      {f > 150 && <div style={{position: 'absolute', left: 580, top: 760, fontSize: 130, transform: `scale(${sp(f, 150)})`}}>⏱️</div>}
      {f > 155 && <div style={{position: 'absolute', left: 580, top: 920, ...lab(48), transform: `scale(${sp(f, 155)})`, transformOrigin: 'left'}}>cut within hours</div>}
      <Meter from={0.4} to={0.25} />
    </AbsoluteFill>
  );
};

const Hidden: React.FC = () => {
  const f = useCurrentFrame();
  const c = interpolate(f, [30, 50], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', ...lab(62)}}>the crack still happens...</div>
      <Side y={420} groove={1} crack={c} />
      {f > 70 && <div style={{position: 'absolute', left: 0, right: 0, top: 960, textAlign: 'center', ...lab(64, GREEN), transform: `scale(${sp(f, 70)})`}}>...hidden in the groove ✓</div>}
      <Meter from={0.25} to={0.05} />
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 60, right: 60, top: 180, textAlign: 'center', fontFamily: 'B8', fontSize: 64, color: '#fff', textShadow: `0 5px 0 ${INK}`, lineHeight: 1.15, transform: `scale(${sp(f, 0)})`}}>every line =<br /><span style={{color: YEL}}>a planned crack</span></div>
      <Walk y={420} h={420} grooves={[0.33, 0.66]} />
      <div style={{position: 'absolute', left: 0, top: 640, width: 1080, height: 1030, transform: 'scale(0.7)', transformOrigin: '50% 40%', opacity: f > 30 ? 1 : 0}}>
        <Sequence from={30}><CTA /></Sequence>
      </div>
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: YEL},
  boss: {C: Boss, hue: SKY},
  pour: {C: Pour, hue: TEAL},
  crack: {C: Crack, hue: RED},
  why: {C: Why, hue: PURPLE},
  pull: {C: Pull, hue: RED},
  water: {C: Water, hue: SKY},
  eureka: {C: Eureka, hue: ORG},
  groove: {C: Groove, hue: YEL},
  spacing: {C: Spacing, hue: TEAL},
  hidden: {C: Hidden, hue: GREEN},
  cta: {C: Outro, hue: PINK},
};
