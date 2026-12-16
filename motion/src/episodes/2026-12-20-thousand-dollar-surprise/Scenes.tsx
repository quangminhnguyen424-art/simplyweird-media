import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, CTA, SwapCards, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'a $1,000 surprise cost him $1,788';
export const segs = timing;

const GREEN = '#3DBE7A', SKIN = '#E8B38E', SKIN2 = '#C98E66', PURPLE = '#9B7BFF', HAIR = '#3B2A20', HAIR2 = '#1E1A2E', GOLD = '#FFC93C', BILL = '#7ED69B';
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

const Bill: React.FC<{x: number; y: number; r?: number; s?: number; o?: number}> = ({x, y, r = 0, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-60} y={-32} width={120} height={64} rx={8} fill={BILL} stroke={INK} strokeWidth={6} />
    <circle r={18} fill="#5FB97C" stroke={INK} strokeWidth={4} />
    <text y={10} textAnchor="middle" fontFamily="B8" fontSize={28} fill={INK}>$</text>
  </g>
);

const Card: React.FC<{text: string; top: number; at: number; bg?: string; size?: number}> = ({text, top, at, bg = CREAM, size = 44}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 110, right: 110, top, background: bg, color: INK, borderRadius: 30, padding: '16px 26px', fontFamily: 'B8', fontSize: size, textAlign: 'center', boxShadow: `0 10px 0 ${INK}`, transform: `scale(${sp(f, at, 12)})`}}>{text}</div>;
};

const Coin: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={26} fill={GOLD} stroke={INK} strokeWidth={6} />
    <text y={11} textAnchor="middle" fontFamily="B8" fontSize={32} fill={INK}>$</text>
  </g>
);

const MAXC = ORG, ZOEC = TEAL;
const lab = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 5px 0 ${INK}`, whiteSpace: 'nowrap'});
/** Leo = 'ben' (orange shirt, beard). Mia = 'ana' (teal, bun). */
const LEO = 'ben' as const, MIA = 'ana' as const;
const LEOC = ORG, MIAC = TEAL;

/** Debt meter pinned top-right. */
const Meter: React.FC<{from: number; to: number; label?: string}> = ({from, to, label = "Leo's debt"}) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [8, 60], [from, to], {...clamp, easing: ease});
  return (
    <div style={{position: 'absolute', right: 26, top: 40, width: 150, transform: 'scale(0.8)', transformOrigin: '100% 0%'}}>
      <div style={{height: 220, width: 60, margin: '0 auto', borderRadius: 30, border: `6px solid ${INK}`, background: CREAM, position: 'relative', overflow: 'hidden'}}>
        <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: `${Math.max(0, Math.min(1, v)) * 100}%`, background: v > 0.66 ? RED : v > 0.33 ? ORG : GREEN}} />
      </div>
      <div style={{textAlign: 'center', fontFamily: 'B8', fontSize: 26, color: '#fff', textShadow: `0 3px 0 ${INK}`, whiteSpace: 'nowrap'}}>{label}</div>
    </div>
  );
};

/** Tank water heater; burst 0..1 sprays water and makes a puddle. */
const Heater: React.FC<{x: number; y: number; s?: number; burst?: number; drip?: number}> = ({x, y, s = 1, burst = 0, drip = 0}) => {
  const f = useCurrentFrame();
  const dy = ((f * 6) % 120);
  return (
    <svg width={240 * s} height={420 * s} viewBox="-120 -20 240 420" style={{position: 'absolute', left: x - 120 * s, top: y, overflow: 'visible'}}>
      <ellipse cx={0} cy={390} rx={110 * (0.3 + burst)} ry={18 * (0.3 + burst)} fill={SKY} opacity={Math.min(1, burst * 2 + drip * 0.5)} />
      <rect x={-20} y={-20} width={14} height={40} fill="#B8B8C8" stroke={INK} strokeWidth={5} />
      <rect x={10} y={-20} width={14} height={40} fill="#B8B8C8" stroke={INK} strokeWidth={5} />
      <rect x={-80} y={10} width={160} height={360} rx={40} fill="#E8E8F0" stroke={INK} strokeWidth={9} />
      <rect x={-40} y={240} width={80} height={60} rx={10} fill="#C8C8D8" stroke={INK} strokeWidth={6} />
      <circle cx={0} cy={270} r={12} fill={burst > 0.2 ? RED : ORG} stroke={INK} strokeWidth={4} />
      {drip > 0 && burst < 0.1 && <ellipse cx={60} cy={300 + dy * 0.7} rx={8} ry={12} fill={SKY} stroke={INK} strokeWidth={3} />}
      {burst > 0 && [...Array(7)].map((_, i) => {
        const a = -1.3 + i * 0.25, r = 40 + burst * 120 + Math.sin(f / 2 + i) * 10;
        return <path key={i} d={`M 70 200 Q ${70 + Math.cos(a) * r * 0.6} ${200 + Math.sin(a) * r * 0.9} ${70 + Math.cos(a) * r} ${200 + Math.sin(a) * r + 40}`} fill="none" stroke={SKY} strokeWidth={10} strokeLinecap="round" opacity={0.9} />;
      })}
    </svg>
  );
};

/** Jar of savings, fill 0..1. */
const Jar: React.FC<{x: number; y: number; fill: number; label?: string; s?: number}> = ({x, y, fill, label, s = 1}) => (
  <svg width={300 * s} height={360 * s} viewBox="-150 -40 300 360" style={{position: 'absolute', left: x - 150 * s, top: y, overflow: 'visible'}}>
    <clipPath id="jarclip"><rect x={-110} y={20} width={220} height={280} rx={50} /></clipPath>
    <rect x={-110} y={20} width={220} height={280} rx={50} fill="#ffffff18" />
    <rect x={-120} y={300 - 280 * fill} width={240} height={280 * fill} fill={BILL} clipPath="url(#jarclip)" />
    {[...Array(6)].map((_, i) => <text key={i} x={-70 + (i % 3) * 70} y={290 - Math.floor(i / 3) * 70} textAnchor="middle" fontFamily="B8" fontSize={40} fill="#2E7D4F" opacity={fill > 0.12 + Math.floor(i / 3) * 0.25 ? 1 : 0}>$</text>)}
    <rect x={-110} y={20} width={220} height={280} rx={50} fill="none" stroke={INK} strokeWidth={10} />
    <rect x={-90} y={-10} width={180} height={40} rx={12} fill={GOLD} stroke={INK} strokeWidth={8} />
    {label && <text y={350} textAnchor="middle" fontFamily="B8" fontSize={36} fill="#fff" stroke={INK} strokeWidth={2}>{label}</text>}
  </svg>
);

/** Credit card graphic. */
const CCard: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = -8, s = 1}) => (
  <svg width={340 * s} height={220 * s} viewBox="0 0 340 220" style={{position: 'absolute', left: x - 170 * s, top: y, overflow: 'visible', transform: `rotate(${r}deg)`}}>
    <rect x={5} y={5} width={330} height={210} rx={24} fill={PURPLE} stroke={INK} strokeWidth={9} />
    <rect x={5} y={50} width={330} height={36} fill={INK} />
    <rect x={30} y={110} width={56} height={42} rx={8} fill={GOLD} stroke={INK} strokeWidth={4} />
    <text x={30} y={190} fontFamily="B8" fontSize={30} fill="#fff">•••• 2236</text>
  </svg>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const strike = interpolate(f, [40, 52], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', ...bigNum(150, '#fff'), transform: `scale(${sp(f, 0)})`}}>
        <span style={{position: 'relative'}}>$1,000<span style={{position: 'absolute', left: -10, right: -10, top: '50%', height: 16, background: RED, borderRadius: 8, transformOrigin: 'left', transform: `scaleX(${strike})`}} /></span>
      </div>
      {f > 46 && <div style={{position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', transform: `scale(${sp(f, 46)}) rotate(-3deg)`}}><Count to={1788} from={1000} at={46} len={30} prefix="$" style={bigNum(190, RED)} /></div>}
      <Person who={LEO} x={540} y={660} s={1.25} mood={f > 50 ? 'wow' : 'happy'} at={4} />
    </AbsoluteFill>
  );
};

const Setup: React.FC = () => {
  const f = useCurrentFrame();
  const burst = interpolate(f, [78, 100], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Person who={LEO} x={270} y={250} s={0.8} at={0} mood={f > 80 ? 'wow' : 'happy'} />
      <Person who={MIA} x={810} y={250} s={0.8} at={8} mood={f > 80 ? 'wow' : 'happy'} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', ...lab(48)}}>same pay</div>
      <Heater x={270} y={690} s={0.95} drip={f > 45 ? 1 : 0} burst={burst} />
      <Heater x={810} y={690} s={0.95} drip={f > 45 ? 1 : 0} burst={burst} />
      {f > 128 && <Card text="BILL: $1,000 each" top={1160} at={128} bg={CREAM} size={60} />}
    </AbsoluteFill>
  );
};

const Mia: React.FC = () => {
  const f = useCurrentFrame();
  const fill = f < 50 ? 1 : f < 75 ? interpolate(f, [50, 75], [1, 0], clamp) : interpolate(f, [135, 175], [0, 0.12], clamp);
  return (
    <AbsoluteFill>
      <Person who={MIA} x={300} y={420} s={1} mood={f > 60 ? 'smug' : 'happy'} at={0} />
      <Jar x={760} y={430} fill={fill} label="emergency fund" s={1.05} />
      {f > 40 && <Pill text="-$1,000" x={760} y={330} at={40} bg={PINK} size={56} />}
      {f > 75 && <div style={{position: 'absolute', left: 120, top: 980, ...lab(80, GREEN), transform: `scale(${sp(f, 75)})`}}>done.</div>}
      {f > 135 && <Pill text="+$29 a month" x={760} y={1180} at={135} bg={GREEN} size={56} />}
    </AbsoluteFill>
  );
};

const Leo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Person who={LEO} x={290} y={420} s={1} at={0} mood="happy" />
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, transform: `translateX(${(1 - sp(f, 15)) * 700}px)`}}>
        <CCard x={780} y={480} />
      </div>
      {f > 45 && <Pill text="22% a year" x={780} y={330} at={45} bg={RED} size={60} />}
      {f > 75 && <div style={{position: 'absolute', left: 760, top: 760, ...small, fontSize: 34, color: '#fff', transform: `scale(${sp(f, 75)})`}}>US avg, Q3 2026</div>}
      {f > 150 && <Card text="minimum due: $29" top={1120} at={150} size={64} />}
      <Meter from={0} to={1} />
    </AbsoluteFill>
  );
};

const Inside: React.FC = () => {
  const f = useCurrentFrame();
  const split = interpolate(f, [40, 70], [0, 1], {...clamp, easing: ease});
  const W = 840, wi = W * 18.63 / 28.63;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', ...lab(64)}}>Leo's $29 payment</div>
      <div style={{position: 'absolute', left: 120, top: 420, width: W, height: 180}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: wi, height: 180, background: RED, border: `8px solid ${INK}`, borderRadius: '30px 0 0 30px', transform: `translateY(${-split * 40}px)`}} />
        <div style={{position: 'absolute', left: wi, top: 0, width: W - wi, height: 180, background: TEAL, border: `8px solid ${INK}`, borderRadius: '0 30px 30px 0', transform: `translateY(${split * 40}px)`}} />
      </div>
      {split > 0.5 && <div style={{position: 'absolute', left: 120, width: wi, top: 680, textAlign: 'center', ...bigNum(96, RED), transform: `scale(${sp(f, 60)})`}}>$19</div>}
      {split > 0.5 && <div style={{position: 'absolute', left: 120, width: wi, top: 800, textAlign: 'center', ...lab(44)}}>interest</div>}
      {f > 95 && <div style={{position: 'absolute', left: 120 + wi, width: W - wi, top: 680, textAlign: 'center', ...bigNum(96, TEAL), transform: `scale(${sp(f, 95)})`}}>$10</div>}
      {f > 95 && <div style={{position: 'absolute', left: 120 + wi, width: W - wi, top: 800, textAlign: 'center', ...lab(44)}}>debt</div>}
      <Huh mood="shocked" x={540} y={1000} h={300} at={100} />
      <Meter from={1} to={0.99} />
    </AbsoluteFill>
  );
};

const Time: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.floor(interpolate(f, [50, 160], [0, 71], clamp));
  const min = Math.round(interpolate(f, [10, 60], [29, 25], clamp));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', ...lab(56)}}>minimum: <span style={{color: YEL}}>${min}</span></div>
      <div style={{position: 'absolute', left: 140, top: 340, width: 800, display: 'flex', flexWrap: 'wrap', gap: 10}}>
        {[...Array(72)].map((_, i) => (
          <div key={i} style={{width: 90, height: 64, borderRadius: 10, border: `5px solid ${INK}`, background: i < n ? LEOC : '#ffffff18', opacity: i === 71 ? 0 : 1}} />
        ))}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1000, textAlign: 'center', ...bigNum(110)}}>{n}</div>
      {f > 160 && <div style={{position: 'absolute', left: 0, right: 0, top: 1150, textAlign: 'center', ...bigNum(72), transform: `scale(${sp(f, 160)})`}}>payments ≈ 6 years</div>}
      <Meter from={0.99} to={0.05} />
    </AbsoluteFill>
  );
};

const Result: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', ...lab(56)}}>Leo paid in total</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 320, textAlign: 'center', transform: `scale(${sp(f, 0)})`}}><Count to={1788} at={0} len={40} prefix="$" style={bigNum(220, RED)} /></div>
      {f > 50 && <Card text="$1,000 water heater" top={700} at={50} size={54} />}
      {f > 75 && <Card text="+ $788 interest" top={830} at={75} bg={RED} size={54} />}
      <Heater x={540} y={1000} s={0.85} />
    </AbsoluteFill>
  );
};

const Weird: React.FC = () => {
  const f = useCurrentFrame();
  const fill = interpolate(f, [90, 220], [0.1, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 160, textAlign: 'center', ...lab(70)}}>the <span style={{color: YEL}}>weird</span> part</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', ...small, fontSize: 38, color: '#fff'}}>same money, every month</div>
      <Person who={LEO} x={270} y={360} s={0.75} at={10} mood={f > 200 ? 'sad' : 'happy'} />
      <Person who={MIA} x={810} y={360} s={0.75} at={18} mood={f > 200 ? 'smug' : 'happy'} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {[...Array(6)].map((_, i) => {
          const t = ((f - 40 - i * 12) % 72) / 72;
          if (f < 40 + i * 12) return null;
          return <g key={i}><Coin x={270 + t * 120} y={780 + t * 140} s={0.8} o={1 - t} /><Coin x={810} y={720 + t * 120} s={0.8} o={1 - t} /></g>;
        })}
      </svg>
      <div style={{position: 'absolute', left: 120, top: 920, ...lab(40)}}>to the bank</div>
      <Jar x={810} y={880} fill={fill} s={0.9} />
      {f > 210 && <div style={{position: 'absolute', left: 140, top: 1080, ...bigNum(130, RED), transform: `scale(${sp(f, 210)})`}}>$0</div>}
      {f > 230 && <div style={{position: 'absolute', left: 560, right: 0, top: 1240, textAlign: 'center', transform: `scale(${sp(f, 230)})`}}><Count to={1788} at={230} len={25} prefix="$" style={bigNum(90, GREEN)} /></div>}
    </AbsoluteFill>
  );
};

const Real: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', ...lab(50)}}>$1,000 surprise: who pays from savings?</div>
      <div style={{position: 'absolute', left: 115, top: 380, width: 850, display: 'flex', flexWrap: 'wrap', gap: 20, justifyContent: 'center'}}>
        {[...Array(10)].map((_, i) => {
          const on = i < 3 && f > 90;
          return (
            <svg key={i} width={150} height={220} viewBox="0 0 150 220" style={{transform: `scale(${sp(f, 6 + i * 4)})`}}>
              <circle cx={75} cy={50} r={40} fill={on ? GREEN : '#ffffff33'} stroke={INK} strokeWidth={7} />
              <rect x={25} y={100} width={100} height={110} rx={40} fill={on ? GREEN : '#ffffff33'} stroke={INK} strokeWidth={7} />
            </svg>
          );
        })}
      </div>
      {f > 100 && <div style={{position: 'absolute', left: 0, right: 0, top: 900, textAlign: 'center', ...bigNum(150, GREEN), transform: `scale(${sp(f, 100)})`}}>only 30%</div>}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1110, textAlign: 'center', ...small, fontSize: 30}}>Bankrate survey, Jan 2026 (2,564 US adults)</div>
    </AbsoluteFill>
  );
};

const Catch: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', ...lab(64)}}>the honest catch</div>
      <Card text="pay in full by the due date → usually $0 interest" top={340} at={5} size={42} />
      <Card text="real minimums vary by card" top={530} at={60} size={42} />
      {f > 110 && <Card text="simplified story, not financial advice" top={690} at={110} bg={YEL} size={40} />}
      {f > 170 && <div style={{position: 'absolute', left: 60, right: 60, top: 900, textAlign: 'center', fontFamily: 'B8', fontSize: 66, color: '#fff', textShadow: `0 6px 0 ${INK}`, lineHeight: 1.15, transform: `scale(${sp(f, 170)})`}}>emergency fund =<br /><span style={{color: GREEN}}>insurance you pay yourself</span></div>}
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', ...lab(64)}}>who are you right now?</div>
      <Person who={MIA} x={300} y={290} s={0.7} at={0} mood="smug" />
      <Person who={LEO} x={780} y={290} s={0.7} at={6} mood="sad" />
      <div style={{position: 'absolute', left: 170, top: 650, ...bigNum(110, MIAC), transform: `scale(${sp(f, 10)})`}}>A</div>
      <div style={{position: 'absolute', left: 860, top: 650, ...bigNum(110, LEOC), transform: `scale(${sp(f, 16)})`}}>B</div>
      <div style={{position: 'absolute', left: 0, top: 640, width: 1080, height: 1030, transform: 'scale(0.7)', transformOrigin: '50% 40%', opacity: f > 40 ? 1 : 0}}>
        <Sequence from={40}><CTA /></Sequence>
      </div>
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: RED},
  setup: {C: Setup, hue: SKY},
  mia: {C: Mia, hue: TEAL},
  leo: {C: Leo, hue: ORG},
  inside: {C: Inside, hue: RED},
  time: {C: Time, hue: PURPLE},
  result: {C: Result, hue: RED},
  weird: {C: Weird, hue: YEL},
  real: {C: Real, hue: GREEN},
  catch: {C: Catch, hue: ORG},
  cta: {C: Outro, hue: PINK},
};
