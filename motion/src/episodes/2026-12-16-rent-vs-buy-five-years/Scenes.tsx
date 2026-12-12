import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, CTA, SwapCards, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'rent vs buy: same house, 5 years';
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

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const split = interpolate(f, [4, 60], [0, 1], {...clamp, easing: ease});
  const W = 860, X0 = 110, Y = 700;
  const iw = W * 0.885 * split;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 170, width: '100%', textAlign: 'center', ...bigNum(150, '#fff'), transform: `scale(${0.6 + 0.4 * sp(f, 0, 9)})`}}>
        $<Count from={0} to={2451} at={0} len={24} />
      </div>
      <div style={{position: 'absolute', top: 360, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 50, color: PINK, textShadow: `0 5px 0 ${INK}`, opacity: sp(f, 4)}}>Ben's first house payment</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <rect x={X0} y={Y} width={W} height={150} rx={26} fill="#ffffff18" stroke="#fff" strokeWidth={7} />
        <rect x={X0} y={Y} width={Math.max(0, iw)} height={150} rx={26} fill={RED} stroke={INK} strokeWidth={8} />
        {split > 0.95 && <rect x={X0 + W * 0.885} y={Y} width={W * 0.115} height={150} rx={20} fill={GREEN} stroke={INK} strokeWidth={8} />}
        {split > 0.6 && <text x={X0 + iw / 2} y={Y + 98} textAnchor="middle" fontFamily="B8" fontSize={70} fill="#fff" stroke={INK} strokeWidth={3} paintOrder="stroke">interest</text>}
        {split > 0.95 && <text x={X0 + W * 0.94} y={Y + 210} textAnchor="middle" fontFamily="B8" fontSize={44} fill={GREEN} stroke={INK} strokeWidth={3} paintOrder="stroke">house</text>}
        {Array.from({length: 6}).map((_, i) => {
          const t = ((f + i * 14) % 60) / 60;
          return f > 30 ? <Bill key={i} x={300 + i * 90 + t * 120} y={1000 + t * 120} r={t * 160} s={0.7} o={1 - t} /> : null;
        })}
        <g transform="translate(300 1300) scale(0.9)"><Bank /></g>
      </svg>
      {f > 60 && <Slam words={['~90%']} y={470} size={170} color={RED} at={60} />}
      <Huh mood="shocked" x={860} y={1000} h={300} at={40} />
      <div style={{position: 'absolute', left: 40, top: 1360, ...small}}>example numbers</div>
    </AbsoluteFill>
  );
};

const Meet: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <ellipse cx={540} cy={1080} rx={300} ry={30} fill="#ffffff22" />
        <g transform={`translate(540 1080) scale(${0.95 * sp(f, 0)})`}><House lit={0.5 + 0.5 * Math.sin(f / 8)} /></g>
      </svg>
      <div style={{position: 'absolute', top: 360, width: '100%', textAlign: 'center', ...bigNum(120, YEL), transform: `scale(${sp(f, 20)})`}}>$<Count to={400000} at={20} len={45} /></div>
      {f > 90 && <Card text="U.S. median home: $409,400 (Nov 2026, NAR)" top={520} at={90} bg={YEL} size={36} />}
      <Person who="ben" x={170} y={960} s={0.72} at={140} wave={f > 150 && f < 200} />
      <Person who="ana" x={910} y={960} s={0.72} at={170} flip wave={f > 180} />
      {f > 150 && <Pill text="Ben buys" x={190} y={1360} at={150} bg={GREEN} size={50} />}
      {f > 180 && <Pill text="Ana rents" x={890} y={1360} at={180} bg={PURPLE} size={50} />}
      <Card text="example numbers · not financial advice" top={180} at={0} size={38} />
    </AbsoluteFill>
  );
};

const Keys: React.FC = () => {
  const f = useCurrentFrame();
  const burn = interpolate(f, [120, 190], [0, 1], clamp);
  const key = interpolate(f, [10, 50], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {/* down payment stack (stays: it becomes equity) */}
        {Array.from({length: 8}).map((_, i) => {
          const k = Math.max(0, Math.min(1, (f - 40) / 6 - i));
          return k > 0 ? <Bill key={i} x={380} y={1180 - i * 32 - (1 - k) * 150} r={(i % 3) * 4 - 4} s={1.5} /> : null;
        })}
        {/* closing costs stack: flies off and fades */}
        {Array.from({length: 3}).map((_, i) => {
          const k = Math.max(0, Math.min(1, (f - 80) / 6 - i));
          const dx = burn * (300 + i * 60), dy = -burn * (500 + i * 90);
          return k > 0 ? <Bill key={i} x={780 + dx} y={1180 - i * 32 - (1 - k) * 150 + dy} r={burn * (200 + i * 90)} s={1.5} o={1 - burn} /> : null;
        })}
        <g transform={`translate(${880 - key * 420} ${330 + Math.sin(key * Math.PI) * -80}) rotate(${key * 360 - 360}) scale(1.4)`}><Key /></g>
      </svg>
      <div style={{position: 'absolute', left: 230, top: 760, ...bigNum(84, '#fff'), opacity: sp(f, 45)}}>$<Count to={40000} at={45} len={40} /></div>
      {f > 55 && <Pill text="down payment" x={380} y={1290} at={55} bg={GREEN} size={44} />}
      {f > 85 && <div style={{position: 'absolute', left: 640, top: 900, ...bigNum(84, RED), transform: `scale(${sp(f, 85)})`}}>$12,000</div>}
      {f > 95 && <Pill text="closing costs" x={780} y={1290} at={95} bg={RED} size={44} />}
      {f > 150 && <div style={{position: 'absolute', left: 620, top: 1010, fontFamily: 'B8', fontSize: 58, color: '#fff', textShadow: `0 5px 0 ${INK}`, transform: `scale(${sp(f, 150)})`}}><Marker at={160} color={RED}>never back</Marker></div>}
      <Slam words={['the', 'keys']} y={170} size={120} at={0} />
      <div style={{position: 'absolute', left: 40, top: 1360, ...small}}>buyers pay ~2-5% closing (Freddie Mac)</div>
    </AbsoluteFill>
  );
};

const Ana: React.FC = () => {
  const f = useCurrentFrame();
  const grow = interpolate(f, [30, 110], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {/* pot with a money plant */}
        <g transform="translate(330 980)">
          <path d={`M 0 0 C ${-10} ${-120 * grow} ${10} ${-220 * grow} 0 ${-300 * grow}`} stroke={GREEN} strokeWidth={14} fill="none" strokeLinecap="round" />
          {[0.35, 0.6, 0.85].map((t, i) => grow > t ? (
            <g key={i} transform={`translate(0 ${-300 * t}) scale(${Math.min(1, (grow - t) * 5)})`}>
              <ellipse cx={i % 2 ? -50 : 50} cy={0} rx={50} ry={24} fill={GREEN} stroke={INK} strokeWidth={6} />
            </g>
          ) : null)}
          {grow > 0.95 && <g transform={`translate(0 ${-320}) scale(${sp(f, 110)})`}><circle r={34} fill={GOLD} stroke={INK} strokeWidth={6} /><text y={14} textAnchor="middle" fontFamily="B8" fontSize={40} fill={INK}>$</text></g>}
          <path d="M -110 0 L 110 0 L 85 150 L -85 150 Z" fill={ORG} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        </g>
        {/* coins dropping in */}
        {[0, 1, 2].map((i) => {
          const t = ((f + i * 18) % 54) / 54;
          return f < 120 ? <circle key={i} cx={330 + (i - 1) * 40} cy={500 + t * 460} r={22} fill={GOLD} stroke={INK} strokeWidth={5} opacity={1 - t * 0.4} /> : null;
        })}
        {/* rent going up each year */}
        {[0, 1, 2, 3, 4].map((i) => {
          const at = 140 + i * 12;
          const h = 120 + i * 50;
          const g = interpolate(f, [at, at + 14], [0, 1], {...clamp, easing: ease});
          return (
            <g key={i}>
              <rect x={620 + i * 80} y={1060 - h * g} width={60} height={h * g} rx={10} fill={i === 4 ? RED : PINK} stroke={INK} strokeWidth={6} />
              {g > 0.9 && <text x={650 + i * 80} y={1110} textAnchor="middle" fontFamily="B8" fontSize={34} fill="#ffffffcc">{i + 1}</text>}
            </g>
          );
        })}
        {f > 200 && <Arrow d="M 630 900 Q 800 840 960 700" color={YEL} progress={interpolate(f, [200, 220], [0, 1], clamp)} w={12} />}
      </svg>
      <div style={{position: 'absolute', left: 160, top: 360, ...bigNum(92, YEL), transform: `scale(${sp(f, 10)})`}}>$52,000</div>
      {f > 25 && <Pill text="invested" x={330} y={520} at={25} bg={TEAL} size={48} />}
      {f > 130 && <div style={{position: 'absolute', left: 600, top: 520, fontFamily: 'B8', fontSize: 64, color: '#fff', textShadow: `0 6px 0 ${INK}`, transform: `scale(${sp(f, 130)})`}}>the catch:</div>}
      {f > 150 && <Pill text="rent can go up" x={790} y={680} at={150} bg={RED} size={46} />}
      <Person who="ana" x={170} y={1000} s={0.55} mood="smug" at={0} />
      {f > 160 && <div style={{position: 'absolute', left: 700, top: 1150, fontFamily: 'B6', fontSize: 36, color: '#ffffffaa'}}>year</div>}
      <Slam words={['Ana', 'rents']} y={170} size={110} at={0} />
    </AbsoluteFill>
  );
};

const Payment: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [120, 200], [0, 1], {...clamp, easing: ease});
  const R = 230, C = 2 * Math.PI * R;
  const cx = 540, cy = 880;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 170, width: '100%', textAlign: 'center', transform: `scale(${sp(f, 0)})`}}>
        <span style={{...bigNum(76, '#fff')}}>loan $360,000</span>
      </div>
      {f > 40 && <Pill text="7.2% · 30 years" x={540} y={330} at={40} bg={ORG} size={54} />}
      <div style={{position: 'absolute', left: 0, right: 0, top: 390, textAlign: 'center', ...small, opacity: sp(f, 50)}}>Freddie Mac avg 7.23%, Dec 10 2026</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="#ffffff22" strokeWidth={110} />
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={RED} strokeWidth={110} strokeDasharray={`${C * 0.885 * p} ${C}`} transform={`rotate(-90 ${cx} ${cy})`} />
        {p > 0.98 && <circle cx={cx} cy={cy} r={R} fill="none" stroke={GREEN} strokeWidth={110} strokeDasharray={`${C * 0.115 * sp(f, 200)} ${C}`} strokeDashoffset={-C * 0.885} transform={`rotate(-90 ${cx} ${cy})`} />}
      </svg>
      <div style={{position: 'absolute', left: cx - 200, top: cy - 70, width: 400, textAlign: 'center', ...bigNum(110, '#fff'), transform: `scale(${sp(f, 90)})`, opacity: f > 90 ? 1 : 0}}>$<Count to={2451} at={90} len={30} /></div>
      {f > 170 && <Pill text="bank $2,169" x={300} y={1200} at={170} bg={RED} size={50} />}
      {f > 215 && <Pill text="house $282" x={800} y={1200} at={215} bg={GREEN} size={50} />}
      {f > 230 && <Arrow d="M 760 1150 Q 760 1080 730 1000" color={GREEN} progress={interpolate(f, [230, 250], [0, 1], clamp)} w={10} />}
      {f > 250 && <div style={{position: 'absolute', left: 0, right: 0, top: 1290, textAlign: 'center', ...small}}>month 1 · principal + interest only</div>}
    </AbsoluteFill>
  );
};

const FiveYears: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [10, 150], [0, 1], clamp);
  const yr = Math.min(5, Math.floor(t * 5) + 1);
  const hi = 127, hp = 20; // thousands
  const scale = 6;
  return (
    <AbsoluteFill>
      {/* year flipper */}
      <div style={{position: 'absolute', left: 90, top: 200, width: 250, height: 250, background: CREAM, borderRadius: 30, border: `8px solid ${INK}`, boxShadow: `0 10px 0 ${INK}`, overflow: 'hidden', transform: `scale(${sp(f, 0)})`}}>
        <div style={{height: 64, background: PURPLE, borderBottom: `8px solid ${INK}`}} />
        <div style={{textAlign: 'center', fontFamily: 'B8', fontSize: 110, color: INK, lineHeight: '170px'}}>{yr}</div>
      </div>
      <div style={{position: 'absolute', left: 90, top: 470, width: 250, textAlign: 'center', fontFamily: 'B8', fontSize: 46, color: '#fff', textShadow: `0 5px 0 ${INK}`}}>years</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <line x1={420} y1={1200} x2={1000} y2={1200} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
        <rect x={450} y={1200 - hi * scale * t} width={220} height={hi * scale * t} rx={18} fill={RED} stroke={INK} strokeWidth={8} />
        <rect x={740} y={1200 - hp * scale * t} width={220} height={hp * scale * t} rx={14} fill={GREEN} stroke={INK} strokeWidth={8} />
        <text x={560} y={1255} textAnchor="middle" fontFamily="B8" fontSize={42} fill="#ffffffcc">interest</text>
        <text x={850} y={1255} textAnchor="middle" fontFamily="B8" fontSize={42} fill="#ffffffcc">loan paid</text>
      </svg>
      <div style={{position: 'absolute', left: 430, top: 1200 - hi * scale * t - 110, width: 260, textAlign: 'center', ...bigNum(70, '#fff')}}>$<Count to={127} at={10} len={140} />k</div>
      <div style={{position: 'absolute', left: 720, top: 1200 - hp * scale * t - 100, width: 260, textAlign: 'center', ...bigNum(70, GREEN)}}>$<Count to={20} at={10} len={140} />k</div>
      {f > 165 && <div style={{position: 'absolute', left: 90, top: 560, width: 250, textAlign: 'center', transform: `scale(${sp(f, 165, 8)})`}}><div style={{...bigNum(150, RED)}}>6x</div><div style={{fontFamily: 'B8', fontSize: 40, color: '#fff', textShadow: `0 4px 0 ${INK}`}}>more to the bank</div></div>}
      <Huh mood="shocked" x={210} y={900} h={280} at={160} />
    </AbsoluteFill>
  );
};

const Debate: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <SwapCards before="renters throw money away" after="early interest = rent you pay the bank" label="or is it..." at={5} y={300} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(780 1240) scale(${0.75 * sp(f, 90)})`}><Bank /></g>
        {Array.from({length: 4}).map((_, i) => {
          const t = ((f + i * 15) % 60) / 60;
          return f > 100 ? <Bill key={i} x={420 + t * 300} y={1120 - Math.sin(t * Math.PI) * 120} r={t * 120} s={0.6} o={1 - t * 0.5} /> : null;
        })}
      </svg>
      <Person who="ben" x={330} y={960} s={0.55} mood="wow" at={80} />
      {f > 150 && <Pill text="debatable? 👇" x={540} y={1360} at={150} bg={PINK} size={48} />}
      <Huh mood="curious" x={950} y={870} h={170} at={20} />
    </AbsoluteFill>
  );
};

const Sell: React.FC = () => {
  const f = useCurrentFrame();
  const rows: [string, string, string, number][] = [['sale price', '$400,000', '#fff', 60], ['loan left', '-$339,694', RED, 100], ['~6% to sell', '-$24,000', RED, 140]];
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(380 640) scale(${0.62 * sp(f, 0)})`}><House sign={f > 20 ? 'SOLD' : undefined} /></g>
      </svg>
      {rows.map(([lab, val, col, at], i) => f > at ? (
        <div key={i} style={{position: 'absolute', left: 110, right: 110, top: 720 + i * 110, display: 'flex', justifyContent: 'space-between', fontFamily: 'B8', fontSize: 58, color: '#fff', textShadow: `0 5px 0 ${INK}`, transform: `translateX(${(1 - sp(f, at)) * 600}px)`}}>
          <span>{lab}</span><span style={{color: col}}>{val}</span>
        </div>
      ) : null)}
      {f > 180 && <div style={{position: 'absolute', left: 110, right: 110, top: 1050, height: 8, background: '#fff', borderRadius: 4, transformOrigin: 'left', transform: `scaleX(${interpolate(f, [180, 195], [0, 1], clamp)})`}} />}
      {f > 195 && <div style={{position: 'absolute', left: 110, right: 110, top: 1080, display: 'flex', justifyContent: 'space-between', alignItems: 'center', transform: `scale(${sp(f, 195, 9)})`}}>
        <span style={{fontFamily: 'B8', fontSize: 56, color: '#fff', textShadow: `0 5px 0 ${INK}`}}>flat prices</span>
        <span style={{...bigNum(96, YEL)}}>$<Count to={36306} at={195} len={30} /></span>
      </div>}
      <div style={{position: 'absolute', left: 700, top: 300, ...small, opacity: sp(f, 40)}}>agent 5-6% (Experian)</div>
    </AbsoluteFill>
  );
};

const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const X = (i: number) => 140 + i * 170;
  const flatY = 1000;
  const grow = [0, 1, 2, 3, 4, 5].map((i) => 1000 - (Math.pow(1.04, i) - 1) * 1700);
  const p1 = interpolate(f, [5, 45], [0, 1], {...clamp, easing: ease});
  const p2 = interpolate(f, [40, 110], [0, 1], {...clamp, easing: ease});
  const d2 = grow.map((y, i) => `${i ? 'L' : 'M'} ${X(i)} ${y}`).join(' ');
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <line x1={120} y1={1040} x2={1000} y2={1040} stroke="#fff" strokeWidth={6} />
        {[0, 1, 2, 3, 4, 5].map((i) => <text key={i} x={X(i)} y={1095} textAnchor="middle" fontFamily="B8" fontSize={38} fill="#ffffffaa">{i === 0 ? 'buy' : 'yr ' + i}</text>)}
        <Arrow d={`M ${X(0)} ${flatY} L ${X(5)} ${flatY}`} color={SKY} progress={p1} w={16} />
        <Arrow d={d2} color={GREEN} progress={p2} w={18} />
        {p2 > 0.95 && <g transform={`translate(${X(5)} ${grow[5] - 40}) scale(${0.3 * sp(f, 110)})`}><House /></g>}
      </svg>
      {f > 30 && <Pill text="flat: $36k" x={830} y={1150} at={30} bg={SKY} color={INK} size={46} />}
      {f > 110 && <div style={{position: 'absolute', left: 120, top: 400, ...bigNum(120, GREEN), transform: `scale(${sp(f, 110, 9)})`}}>$<Count to={117768} at={115} len={45} /></div>}
      {f > 120 && <Pill text="+4% a year" x={330} y={610} at={120} bg={GREEN} size={46} />}
      {f > 175 && <div style={{position: 'absolute', left: 150, top: 700, ...bigNum(170, YEL), transform: `scale(${sp(f, 175, 8)}) rotate(-6deg)`}}>3x</div>}
      <Huh mood="laughing" x={900} y={560} h={240} at={180} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 180, textAlign: 'center', fontFamily: 'B8', fontSize: 60, color: '#fff', textShadow: `0 5px 0 ${INK}`, opacity: sp(f, 0)}}>same house, 5 years</div>
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = Math.sin(f / 10) * 8;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', transform: `scale(${sp(f, 0)})`}}>
        <span style={{...bigNum(64, '#fff')}}>2026 prices: </span><span style={{...bigNum(64, SKY)}}>-0.1%</span>
      </div>
      {/* hourglass */}
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(540 470) rotate(${tilt}) scale(${sp(f, 20)})`}>
          <path d="M -70 -110 L 70 -110 L 10 0 L 70 110 L -70 110 L -10 0 Z" fill="#CFE8FF" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <path d={`M ${-50 + 40 * Math.min(1, f / 120)} -90 L ${50 - 40 * Math.min(1, f / 120)} -90 L 6 -6 L -6 -6 Z`} fill={GOLD} />
          <path d={`M -60 100 L 60 100 L ${30 - 20 * (1 - Math.min(1, f / 120))} ${100 - 60 * Math.min(1, f / 120)} L ${-30 + 20 * (1 - Math.min(1, f / 120))} ${100 - 60 * Math.min(1, f / 120)} Z`} fill={GOLD} />
          <rect x={-90} y={-130} width={180} height={22} rx={8} fill={ORG} stroke={INK} strokeWidth={7} />
          <rect x={-90} y={108} width={180} height={22} rx={8} fill={ORG} stroke={INK} strokeWidth={7} />
        </g>
      </svg>
      {f > 50 && <Pill text="time picks the winner" x={540} y={670} at={50} bg={YEL} color={INK} size={50} />}
      <div style={{position: 'absolute', left: 0, top: 390, width: 1080, height: 1030, transform: 'scale(0.82)', transformOrigin: '50% 30%', opacity: f > 130 ? 1 : 0}}>
        <Sequence from={130}><CTA /></Sequence>
      </div>
      {f > 150 && <Pill text="part 2: Ana's $52k →" x={540} y={1340} at={150} bg={PURPLE} size={52} />}
    </AbsoluteFill>
  );
};


export const scenes: SceneMap = {
  hook: {C: Hook, hue: RED},
  meet: {C: Meet, hue: SKY},
  keys: {C: Keys, hue: YEL},
  ana: {C: Ana, hue: PURPLE},
  payment: {C: Payment, hue: ORG},
  fiveyears: {C: FiveYears, hue: '#5BA8FF'},
  debate: {C: Debate, hue: PINK},
  sell: {C: Sell, hue: TEAL},
  twist: {C: Twist, hue: GREEN},
  cta: {C: Outro, hue: PINK},
};
