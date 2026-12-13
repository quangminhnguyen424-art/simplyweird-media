import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, CTA, SwapCards, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'rent vs buy, part 2';
export const segs = timing;

const GREEN = '#3DBE7A', SKIN = '#E8B38E', SKIN2 = '#C98E66', PURPLE = '#9B7BFF', HAIR = '#3B2A20', HAIR2 = '#1E1A2E', GOLD = '#FFC93C', BILL = '#7ED69B', BRICK = '#E46F5A';

const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const bigNum = (size: number, color = YEL): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 8px 0 ${INK}`, whiteSpace: 'nowrap'});
const small: React.CSSProperties = {fontFamily: 'B6', fontSize: 32, color: '#ffffffaa'};

/* ---------- characters & props ---------- */

/** Ben (green shirt, short hair, beard) buys. Ana (purple sweater, bun) rents. */
const Person: React.FC<{who: 'ben' | 'ana'; x: number; y: number; s?: number; mood?: 'happy' | 'wow' | 'sad' | 'smug'; at?: number; flip?: boolean; wave?: boolean}> = ({who, x, y, s = 1, mood = 'happy', at = 0, flip, wave}) => {
  const f = useCurrentFrame();
  const p = sp(f, at);
  const bob = Math.sin(f / 7 + (who === 'ben' ? 0 : 2)) * 5;
  const shirt = who === 'ben' ? GREEN : PURPLE;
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

/** A small house, bottom center at (0,0), ~420 wide at scale 1. */
const House: React.FC<{lit?: number; sign?: string}> = ({lit = 0, sign}) => (
  <g>
    <rect x={150} y={-400} width={50} height={110} fill={BRICK} stroke={INK} strokeWidth={9} />
    <rect x={-190} y={-250} width={380} height={250} fill={CREAM} stroke={INK} strokeWidth={10} />
    <path d="M -230 -240 L 0 -420 L 230 -240 Z" fill={BRICK} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <rect x={-40} y={-140} width={80} height={140} rx={8} fill={ORG} stroke={INK} strokeWidth={8} />
    <circle cx={22} cy={-70} r={7} fill={INK} />
    {[-130, 130].map((wx) => (
      <g key={wx}>
        <rect x={wx - 45} y={-200} width={90} height={80} rx={6} fill={lit > 0 ? `rgba(255,210,63,${0.4 + 0.6 * lit})` : '#CFE8FF'} stroke={INK} strokeWidth={7} />
        <line x1={wx} y1={-200} x2={wx} y2={-120} stroke={INK} strokeWidth={5} /><line x1={wx - 45} y1={-160} x2={wx + 45} y2={-160} stroke={INK} strokeWidth={5} />
      </g>
    ))}
    {sign && (
      <g transform="translate(260 0)">
        <line x1={0} y1={0} x2={0} y2={-200} stroke={INK} strokeWidth={10} />
        <rect x={-10} y={-210} width={170} height={80} rx={10} fill={RED} stroke={INK} strokeWidth={7} />
        <text x={75} y={-155} textAnchor="middle" fontFamily="B8" fontSize={46} fill="#fff">{sign}</text>
      </g>
    )}
  </g>
);

const Bill: React.FC<{x: number; y: number; r?: number; s?: number; o?: number}> = ({x, y, r = 0, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-60} y={-32} width={120} height={64} rx={8} fill={BILL} stroke={INK} strokeWidth={6} />
    <circle r={18} fill="#5FB97C" stroke={INK} strokeWidth={4} />
    <text y={10} textAnchor="middle" fontFamily="B8" fontSize={28} fill={INK}>$</text>
  </g>
);

const Key: React.FC = () => (
  <g>
    <circle r={30} fill="none" stroke={GOLD} strokeWidth={13} />
    <rect x={24} y={-9} width={90} height={18} rx={6} fill={GOLD} stroke={INK} strokeWidth={4} />
    <rect x={88} y={6} width={14} height={20} fill={GOLD} stroke={INK} strokeWidth={4} />
  </g>
);

/** Bank building, bottom center at (0,0). */
const Bank: React.FC = () => (
  <g>
    <path d="M -150 -200 L 0 -280 L 150 -200 Z" fill={SKY} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <rect x={-150} y={-200} width={300} height={24} fill={CREAM} stroke={INK} strokeWidth={8} />
    {[-110, -40, 40, 110].map((cx) => <rect key={cx} x={cx - 16} y={-176} width={32} height={150} fill={CREAM} stroke={INK} strokeWidth={7} />)}
    <rect x={-170} y={-26} width={340} height={26} fill={CREAM} stroke={INK} strokeWidth={8} />
    <text y={-215} textAnchor="middle" fontFamily="B8" fontSize={40} fill={INK}>BANK</text>
  </g>
);

const Card: React.FC<{text: string; top: number; at: number; bg?: string; size?: number}> = ({text, top, at, bg = CREAM, size = 44}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 110, right: 110, top, background: bg, color: INK, borderRadius: 30, padding: '16px 26px', fontFamily: 'B8', fontSize: size, textAlign: 'center', boxShadow: `0 10px 0 ${INK}`, transform: `scale(${sp(f, at, 12)})`}}>{text}</div>;
};


const Pot: React.FC<{fill?: number; label?: string}> = ({fill = 0.5, label}) => (
  <g>
    <path d="M -130 -200 L 130 -200 L 105 0 L -105 0 Z" fill="#ffffff14" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <clipPath id="potclip"><path d="M -130 -200 L 130 -200 L 105 0 L -105 0 Z" /></clipPath>
    <rect x={-140} y={-200 * fill} width={280} height={200 * fill} fill={GOLD} clipPath="url(#potclip)" />
    {[...Array(5)].map((_, i) => <circle key={i} cx={-80 + i * 40} cy={-200 * fill + 4} r={20} fill={GOLD} stroke={INK} strokeWidth={4} clipPath="url(#potclip)" />)}
    <path d="M -130 -200 L 130 -200 L 105 0 L -105 0 Z" fill="none" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <rect x={-150} y={-228} width={300} height={34} rx={14} fill={ORG} stroke={INK} strokeWidth={8} />
    {label && <text y={-90} textAnchor="middle" fontFamily="B8" fontSize={46} fill={INK}>{label}</text>}
  </g>
);

const Coin: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={26} fill={GOLD} stroke={INK} strokeWidth={6} />
    <text y={11} textAnchor="middle" fontFamily="B8" fontSize={32} fill={INK}>$</text>
  </g>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const q = 1 + 0.12 * Math.sin(f / 5);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(780 1300) scale(${0.66 + 0.02 * Math.sin(f / 9)})`}><House lit={0.5 + 0.5 * Math.sin(f / 6)} /></g>
        <g transform="translate(290 1320)"><Pot fill={0.25 + 0.5 * Math.min(1, f / 110)} /></g>
        {[0, 1, 2, 3].map((i) => {
          const t = ((f + i * 11) % 44) / 44;
          return <Coin key={i} x={250 + i * 30} y={860 + t * 380} s={0.9} o={1 - t * 0.3} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', fontFamily: 'B8', fontSize: 120, color: '#fff', textShadow: `0 8px 0 ${INK}`}}>
        <span style={{color: PURPLE}}>Ana</span> <span style={{display: 'inline-block', color: YEL, transform: `scale(${q}) rotate(${Math.sin(f / 4) * 8}deg)`}}>?</span> <span style={{color: GREEN}}>Ben</span>
      </div>
      <Slam words={['renter', 'vs', 'owner']} y={170} size={100} at={-40} />
      <Person who="ana" x={300} y={500} s={0.75} mood="smug" at={-30} />
      <Person who="ben" x={790} y={540} s={0.6} mood="wow" at={-30} flip />
      {f > 40 && <Pill text="owns nothing" x={300} y={1385} at={40} bg={PURPLE} size={46} />}
      {f > 60 && <Pill text="part 2" x={900} y={320} at={60} bg={PINK} size={44} />}
    </AbsoluteFill>
  );
};

const Recap: React.FC = () => {
  const f = useCurrentFrame();
  const fly = interpolate(f, [150, 200], [0, 1], {...clamp, easing: ease});
  const rows: [string, string, number][] = [['down', '$40,000', 30], ['closing', '$12,000', 60]];
  return (
    <AbsoluteFill>
      <Card text="part 1 recap" top={170} at={0} bg={YEL} size={50} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(270 820) scale(${0.55 * sp(f, 5)})`}><House sign="SOLD" /></g>
      </svg>
      <div style={{position: 'absolute', left: 120, top: 860, fontFamily: 'B8', fontSize: 44, color: GREEN, textShadow: `0 4px 0 ${INK}`, opacity: sp(f, 10)}}>Ben: $400k house</div>
      {rows.map(([lab, val, at], i) => f > at ? (
        <div key={i} style={{position: 'absolute', left: 560, right: 70, top: 420 + i * 90, display: 'flex', justifyContent: 'space-between', fontFamily: 'B8', fontSize: 46, color: '#fff', textShadow: `0 4px 0 ${INK}`, transform: `translateX(${(1 - sp(f, at)) * 500}px)`, opacity: 1 - fly}}>
          <span>{lab}</span><span style={{color: YEL}}>{val}</span>
        </div>
      ) : null)}
      {f > 95 && <div style={{position: 'absolute', left: 560 - fly * 330, top: 620 + fly * 330, width: 450, textAlign: 'center', ...bigNum(100, YEL), transform: `scale(${sp(f, 95, 9) * (1 - 0.3 * fly)})`}}>$52,000</div>}
      {f > 200 && <Arrow d="M 700 760 Q 560 900 470 960" color={PURPLE} progress={interpolate(f, [150, 190], [0, 1], clamp)} w={10} />}
      <Person who="ana" x={810} y={950} s={0.55} mood={f > 200 ? 'happy' : 'smug'} at={110} wave={f > 205} />
      {f > 205 && <Pill text="Ana keeps it" x={800} y={1360} at={205} bg={PURPLE} size={46} />}
    </AbsoluteFill>
  );
};

const Lump: React.FC = () => {
  const f = useCurrentFrame();
  const drop = interpolate(f, [10, 55], [0, 1], {...clamp, easing: ease});
  const draw = interpolate(f, [110, 220], [0, 1], clamp);
  const pts = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => [560 + i * 52, 1060 - i * 34 + (i % 3 === 1 ? 28 : i % 3 === 2 ? -10 : 0)]);
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'} ${x} ${y}`).join(' ');
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {/* fund box */}
        <g transform={`translate(300 1180) scale(${sp(f, 0)})`}>
          <rect x={-200} y={-300} width={400} height={300} rx={30} fill={TEAL} stroke={INK} strokeWidth={10} />
          <path d="M -150 -60 L -80 -120 L -20 -90 L 60 -190 L 140 -230" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
          <rect x={-90} y={-318} width={180} height={22} rx={10} fill={INK} />
          <text y={-24} textAnchor="middle" fontFamily="B8" fontSize={40} fill={INK}>stock fund</text>
        </g>
        {/* bills drop into the slot */}
        {[0, 1, 2].map((i) => {
          const k = Math.max(0, Math.min(1, drop * 1.6 - i * 0.3));
          return k < 1 ? <Bill key={i} x={300 + (i - 1) * 50} y={560 + k * 300} r={(i - 1) * 12} s={1.4} o={1 - k * 0.8} /> : null;
        })}
        <line x1={540} y1={1100} x2={1000} y2={1100} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
        <Arrow d={d} color={GREEN} progress={draw} w={14} />
      </svg>
      <div style={{position: 'absolute', left: 120, top: 380, ...bigNum(100, YEL), transform: `scale(${sp(f, 0, 9)})`}}>$52,000</div>
      {f > 80 && <div style={{position: 'absolute', left: 600, top: 520, ...bigNum(120, GREEN), transform: `scale(${sp(f, 80, 8)})`}}>7%</div>}
      {f > 95 && <Pill text="a year (assumed)" x={780} y={720} at={95} bg={GREEN} size={42} />}
      {f > 170 && <div style={{position: 'absolute', left: 560, right: 40, top: 1150, ...small, fontSize: 30, opacity: sp(f, 170)}}>S&P 500 avg ~10%/yr since 1928</div>}
      <Slam words={['invest', 'it', 'all']} y={170} size={110} at={0} />
      <Huh mood="thinking" x={940} y={860} h={200} at={200} />
    </AbsoluteFill>
  );
};

const Grow: React.FC = () => {
  const f = useCurrentFrame();
  const vals = [52000, 55640, 59535, 63702, 68161, 72933];
  const t = interpolate(f, [5, 110], [0, 5], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 180, width: '100%', textAlign: 'center', ...bigNum(130, YEL), transform: `scale(${0.7 + 0.3 * sp(f, 0, 9)})`}}>$<Count from={52000} to={72933} at={5} len={105} /></div>
      <div style={{position: 'absolute', top: 350, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 50, color: '#fff', textShadow: `0 5px 0 ${INK}`}}>year {Math.min(5, Math.floor(t + 0.001))}</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <line x1={110} y1={1250} x2={970} y2={1250} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
        {vals.map((v, i) => {
          const g = Math.max(0, Math.min(1, t - i + 1));
          const h = (v / 72933) * 640 * g;
          return (
            <g key={i}>
              <rect x={130 + i * 140} y={1250 - h} width={110} height={h} rx={14} fill={i === 5 ? GOLD : TEAL} stroke={INK} strokeWidth={7} />
              <text x={185 + i * 140} y={1305} textAnchor="middle" fontFamily="B8" fontSize={36} fill="#ffffffaa">{i === 0 ? 'now' : 'yr ' + i}</text>
            </g>
          );
        })}
      </svg>
      {f > 115 && <Pill text="+$20,933, zero effort" x={540} y={470} at={115} bg={GREEN} size={46} />}
      <Huh mood="shocked" x={170} y={470} h={190} at={120} />
    </AbsoluteFill>
  );
};

const Receipt: React.FC<{x: number; who: string; color: string; rows: [string, string][]; total: string; at: number}> = ({x, who, color, rows, total, at}) => {
  const f = useCurrentFrame();
  const s = sp(f, at);
  return (
    <div style={{position: 'absolute', left: x, top: 330, width: 430, background: CREAM, borderRadius: 24, border: `8px solid ${INK}`, boxShadow: `0 12px 0 ${INK}`, transform: `translateY(${(1 - s) * 500}px) rotate(${x < 500 ? -3 : 3}deg)`, padding: '22px 26px', boxSizing: 'border-box'}}>
      <div style={{fontFamily: 'B8', fontSize: 52, color, textAlign: 'center'}}>{who}</div>
      {rows.map(([a, b], i) => (
        <div key={i} style={{display: 'flex', justifyContent: 'space-between', fontFamily: 'B8', fontSize: 38, color: INK, opacity: f > at + 20 + i * 18 ? 1 : 0}}>
          <span>{a}</span><span>{b}</span>
        </div>
      ))}
      <div style={{borderTop: `5px dashed ${INK}`, marginTop: 12, paddingTop: 8, display: 'flex', justifyContent: 'space-between', fontFamily: 'B8', fontSize: 50, color: INK, opacity: f > at + 20 + rows.length * 18 + 10 ? 1 : 0}}>
        <span>month</span><span style={{color}}>{total}</span>
      </div>
    </div>
  );
};

const Bills: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Slam words={['monthly', 'bills']} y={170} size={110} at={0} />
      <Receipt x={70} who="Ben owns" color={GREEN} at={10} rows={[['mortgage', '$2,451'], ['tax 0.9%', '$300'], ['insurance', '$208']]} total="$2,959" />
      <Receipt x={580} who="Ana rents" color={PURPLE} at={130} rows={[['rent', '$2,300']]} total="$2,300" />
      <Person who="ben" x={280} y={880} s={0.7} mood="sad" at={60} />
      <Person who="ana" x={790} y={880} s={0.7} mood="happy" at={150} />
      <div style={{position: 'absolute', left: 40, right: 40, top: 1370, ...small, fontSize: 26, textAlign: 'center'}}>tax: ATTOM 2025 · insurance: NerdWallet 2026 · rent: Zillow ~$2,266</div>
    </AbsoluteFill>
  );
};

const Gap: React.FC = () => {
  const f = useCurrentFrame();
  const yrF = interpolate(f, [90, 190], [0, 4], clamp);
  const yr = Math.floor(yrF + 0.001);
  const rent = 2300 * Math.pow(1.033, yrF);
  const sc = 0.26; // px per dollar
  const base = 1300;
  const benH = 2959 * sc, anaH = rent * sc;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <line x1={120} y1={base} x2={760} y2={base} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
        <rect x={160} y={base - benH * sp(f, 0)} width={220} height={benH * sp(f, 0)} rx={16} fill={GREEN} stroke={INK} strokeWidth={8} />
        <rect x={480} y={base - anaH * sp(f, 10)} width={220} height={anaH * sp(f, 10)} rx={16} fill={PURPLE} stroke={INK} strokeWidth={8} />
        {f > 30 && <rect x={480} y={base - benH} width={220} height={benH - anaH} rx={10} fill={GOLD} stroke={INK} strokeWidth={6} strokeDasharray="18 10" opacity={sp(f, 30)} />}
        <text x={270} y={base + 50} textAnchor="middle" fontFamily="B8" fontSize={40} fill="#ffffffcc">Ben</text>
        <text x={590} y={base + 55} textAnchor="middle" fontFamily="B8" fontSize={40} fill="#ffffffcc">Ana rent</text>
        {/* gap coins fly to the pot */}
        {f > 50 && [0, 1, 2].map((i) => {
          const t = ((f + i * 16) % 48) / 48;
          return <Coin key={i} x={600 + t * 290} y={base - benH + 40 + Math.sin(t * Math.PI) * -120 + t * 300} s={0.8} o={1 - t * 0.4} />;
        })}
        <g transform="translate(900 1300) scale(0.62)"><Pot fill={0.2 + 0.6 * interpolate(f, [50, 220], [0, 1], clamp)} /></g>
      </svg>
      <div style={{position: 'absolute', left: 470, top: base - benH - 120, width: 240, textAlign: 'center', ...bigNum(70, GOLD)}}>${Math.round(2959 - rent)}</div>
      <div style={{position: 'absolute', left: 150, top: 200, ...bigNum(60, '#fff'), opacity: sp(f, 0)}}>the gap, every month</div>
      {f > 90 && <div style={{position: 'absolute', left: 150, top: 270, fontFamily: 'B8', fontSize: 52, color: PURPLE, textShadow: `0 5px 0 ${INK}`, transform: `scale(${sp(f, 90)})`}}>rent year {yr + 1}: ${Math.round(rent).toLocaleString('en-US')}</div>}
      {f > 100 && <Pill text="rent +3.3%/yr" x={880} y={410} at={100} bg={RED} size={40} />}
      <div style={{position: 'absolute', left: 840, top: 1320, ...small, fontSize: 30}}>invested</div>
    </AbsoluteFill>
  );
};

const Total: React.FC = () => {
  const f = useCurrentFrame();
  const a = sp(f, 0), b = sp(f, 50);
  const merge = interpolate(f, [130, 165], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 90, top: 260 + merge * 180, ...bigNum(80, '#fff'), transform: `scale(${a})`, opacity: 1 - merge}}>$72,933</div>
      <div style={{position: 'absolute', left: 120, top: 360 + merge * 80, ...small, opacity: 1 - merge}}>the $52k pile</div>
      {f > 50 && <div style={{position: 'absolute', right: 90, top: 260 + merge * 180, ...bigNum(80, GOLD), transform: `scale(${b})`, opacity: 1 - merge}}>+$<Count to={36478} at={50} len={50} /></div>}
      {f > 50 && <div style={{position: 'absolute', right: 110, top: 360 + merge * 80, ...small, opacity: 1 - merge}}>monthly leftovers</div>}
      {f > 160 && <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', ...bigNum(150, YEL), transform: `scale(${sp(f, 160, 8)})`}}>$109,411</div>}
      {f > 185 && <Pill text="Ana, after 5 years" x={540} y={610} at={185} bg={PURPLE} size={50} />}
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(540 1250) scale(${0.9 + 0.1 * merge})`}><Pot fill={0.4 + 0.55 * merge} /></g>
        {f < 165 && [0, 1, 2, 3].map((i) => {
          const t = ((f + i * 12) % 48) / 48;
          return <Coin key={i} x={380 + i * 100} y={720 + t * 380} o={1 - t * 0.3} />;
        })}
      </svg>
      <Person who="ana" x={200} y={820} s={0.65} mood="happy" at={0} wave={f > 170} />
      <Huh mood="laughing" x={900} y={820} h={240} at={175} />
    </AbsoluteFill>
  );
};

const Versus: React.FC = () => {
  const f = useCurrentFrame();
  const sw = interpolate(f, [175, 200], [0, 1], {...clamp, easing: ease}); // 0 = flat, 1 = +4%
  const ben = 36306 + (117768 - 36306) * sw, ana = 109411;
  const sc = 0.0056, base = 1250;
  return (
    <AbsoluteFill>
      {/* toggle */}
      <div style={{position: 'absolute', left: 140, right: 140, top: 190, height: 110, borderRadius: 60, background: '#ffffff22', border: `6px solid #fff`, transform: `scale(${sp(f, 0)})`}}>
        <div style={{position: 'absolute', top: 6, left: `calc(${sw * 50}% + 6px)`, width: 'calc(50% - 12px)', height: 86, borderRadius: 50, background: sw > 0.5 ? GREEN : SKY, boxShadow: `0 6px 0 ${INK}`}} />
        <div style={{position: 'absolute', inset: 0, display: 'flex', justifyContent: 'space-around', alignItems: 'center', fontFamily: 'B8', fontSize: 44, color: INK}}>
          <span>prices flat</span><span>prices +4%/yr</span>
        </div>
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <line x1={140} y1={base} x2={940} y2={base} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
        <rect x={220} y={base - ben * sc * sp(f, 10)} width={250} height={ben * sc * sp(f, 10)} rx={16} fill={GREEN} stroke={INK} strokeWidth={8} />
        <rect x={610} y={base - ana * sc * sp(f, 30)} width={250} height={ana * sc * sp(f, 30)} rx={16} fill={PURPLE} stroke={INK} strokeWidth={8} />
        <text x={345} y={base + 55} textAnchor="middle" fontFamily="B8" fontSize={44} fill="#ffffffcc">Ben</text>
        <text x={735} y={base + 55} textAnchor="middle" fontFamily="B8" fontSize={44} fill="#ffffffcc">Ana</text>
      </svg>
      <div style={{position: 'absolute', left: 195, top: base - ben * sc - 100, width: 300, textAlign: 'center', ...bigNum(64, '#fff')}}>${Math.round(ben / 1000)}k</div>
      <div style={{position: 'absolute', left: 585, top: base - ana * sc - 100, width: 300, textAlign: 'center', ...bigNum(64, '#fff')}}>$109k</div>
      {f > 60 && f < 175 && <div style={{position: 'absolute', left: 150, top: 330, ...bigNum(150, YEL), transform: `scale(${sp(f, 60, 8)}) rotate(-6deg)`}}>3x</div>}
      {f > 60 && f < 175 && <Pill text="Ana wins" x={330} y={560} at={60} bg={PURPLE} size={48} />}
      {f > 215 && <div style={{position: 'absolute', left: 90, top: 320, ...bigNum(100, GREEN), transform: `scale(${sp(f, 215, 8)}) rotate(4deg)`}}>+$8,357</div>}
      {f > 225 && <Pill text="Ben wins" x={760} y={400} at={225} bg={GREEN} size={48} />}
      <div style={{position: 'absolute', left: 40, top: 1360, ...small, fontSize: 28}}>example numbers · Ben's cash after selling (part 1)</div>
    </AbsoluteFill>
  );
};

const Catch: React.FC = () => {
  const f = useCurrentFrame();
  const crash = interpolate(f, [60, 110], [0, 1], {...clamp, easing: ease});
  const pts = [[110, 900], [190, 860], [260, 880], [330, 800], [400, 760]];
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'} ${x} ${y}`).join(' ') + ` L ${400 + 60 * crash} ${760 + 260 * crash}`;
  return (
    <AbsoluteFill>
      <Slam words={['the', 'catch']} y={170} size={120} at={0} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {/* Ana's side: chart that can crash */}
        <rect x={80} y={640} width={420} height={440} rx={26} fill="#ffffff12" stroke="#fff" strokeWidth={5} />
        <Arrow d={d} color={crash > 0.5 ? RED : GREEN} progress={interpolate(f, [5, 60], [0, 1], clamp)} w={14} />
        {/* Ben's side: house with a leaky roof */}
        <g transform={`translate(780 1080) scale(${0.6 * sp(f, 120)})`}><House /></g>
        {f > 150 && [0, 1, 2].map((i) => {
          const t = ((f + i * 10) % 30) / 30;
          return <path key={i} d={`M ${760 + i * 26} ${880 + t * 160} q 10 18 0 26 q -10 -8 0 -26`} fill={SKY} stroke={INK} strokeWidth={3} opacity={1 - t} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 80, top: 1100, width: 420, fontFamily: 'B8', fontSize: 40, color: '#fff', textShadow: `0 4px 0 ${INK}`, textAlign: 'center', opacity: sp(f, 20)}}>invest <Marker at={30} color={PURPLE}>every</Marker> dollar</div>
      {f > 70 && <Pill text="stocks can crash" x={290} y={560} at={70} bg={RED} size={42} />}
      {f > 170 && <Pill text="repairs: not counted" x={780} y={560} at={170} bg={ORG} size={42} />}
      {f > 190 && <div style={{position: 'absolute', left: 560, right: 40, top: 1110, ...small, fontSize: 30, textAlign: 'center'}}>debatable? 👇</div>}
      <Huh mood="thinking" x={540} y={1180} h={200} at={40} />
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const pick = Math.floor(f / 20) % 2;
  const btn = (txt: string, bg: string, on: boolean, x: number): React.CSSProperties => ({position: 'absolute', left: x, top: 330, width: 400, height: 150, borderRadius: 40, background: bg, boxShadow: `0 ${on ? 4 : 12}px 0 ${INK}`, transform: `translateY(${on ? 8 : 0}px) scale(${sp(f, 0)})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'B8', fontSize: 64, color: '#fff', textShadow: `0 4px 0 ${INK}`});
  return (
    <AbsoluteFill>
      <div style={btn('team Ben', GREEN, pick === 0, 90)}>team Ben</div>
      <div style={btn('team Ana', PURPLE, pick === 1, 590)}>team Ana</div>
      <div style={{position: 'absolute', left: pick === 0 ? 300 : 800, top: 420, fontSize: 110}}>👆</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 180, textAlign: 'center', fontFamily: 'B8', fontSize: 64, color: '#fff', textShadow: `0 6px 0 ${INK}`}}>who wins?</div>
      <div style={{position: 'absolute', left: 0, top: 420, width: 1080, height: 1030, transform: 'scale(0.78)', transformOrigin: '50% 40%', opacity: f > 50 ? 1 : 0}}>
        <Sequence from={50}><CTA /></Sequence>
      </div>
      {f > 30 && <Pill text="comment your rent or mortgage 👇" x={540} y={1360} at={30} bg={PINK} size={44} />}
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: PURPLE},
  recap: {C: Recap, hue: YEL},
  lump: {C: Lump, hue: TEAL},
  grow: {C: Grow, hue: GOLD},
  bills: {C: Bills, hue: ORG},
  gap: {C: Gap, hue: PINK},
  total: {C: Total, hue: PURPLE},
  versus: {C: Versus, hue: SKY},
  catch: {C: Catch, hue: RED},
  cta: {C: Outro, hue: PINK},
};
