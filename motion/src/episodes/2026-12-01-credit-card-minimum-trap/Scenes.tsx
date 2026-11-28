import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'why the credit card minimum is a trap';
export const segs = timing;

const GREEN = '#3DBE7A', SKIN = '#F2C39B', SKIN2 = '#B97A4E', PURPLE = '#9B7BFF';

/* ---------- characters & props ---------- */

/** Flat cartoon person. who: 'sam' (sky-blue hoodie, curly hair) or 'ava' (purple shirt, ponytail). */
const Person: React.FC<{who: 'sam' | 'ava'; x: number; y: number; s?: number; mood?: 'happy' | 'meh' | 'wow' | 'sad'; at?: number}> = ({who, x, y, s = 1, mood = 'happy', at = 0}) => {
  const f = useCurrentFrame();
  const p = spring({frame: f - at, fps: FPS, config: {damping: 11}});
  const bob = Math.sin((f + (who === 'sam' ? 0 : 9)) / 7) * 5;
  const shirt = who === 'sam' ? SKY : PURPLE, skin = who === 'sam' ? SKIN2 : SKIN, hair = who === 'sam' ? '#2a1c14' : '#B5482E';
  return (
    <svg width={300 * s} height={460 * s} viewBox="0 0 300 460" style={{position: 'absolute', left: x - 150 * s, top: y + bob + (1 - p) * 400, overflow: 'visible', opacity: p > 0.02 ? 1 : 0}}>
      <rect x={60} y={230} width={180} height={210} rx={80} fill={shirt} stroke={INK} strokeWidth={10} />
      {who === 'ava' && <path d="M 230 110 Q 300 150 262 250 Q 250 200 225 170 Z" fill={hair} stroke={INK} strokeWidth={8} strokeLinejoin="round" />}
      <circle cx={150} cy={140} r={100} fill={skin} stroke={INK} strokeWidth={10} />
      {who === 'sam' ? (
        <g fill={hair} stroke={INK} strokeWidth={7}>
          {[60, 92, 124, 156, 188, 220].map((cx, i) => <circle key={i} cx={cx + 8} cy={72 - Math.sin((i / 5) * Math.PI) * 26} r={30} />)}
        </g>
      ) : (
        <path d="M 52 130 Q 60 40 150 38 Q 240 40 248 130 Q 210 80 150 78 Q 90 80 52 130 Z" fill={hair} stroke={INK} strokeWidth={8} />
      )}
      <circle cx={115} cy={150} r={11} fill={INK} /><circle cx={185} cy={150} r={11} fill={INK} />
      <circle cx={95} cy={185} r={14} fill={PINK} opacity={0.45} /><circle cx={205} cy={185} r={14} fill={PINK} opacity={0.45} />
      {mood === 'happy' && <path d="M 115 190 Q 150 222 185 190" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />}
      {mood === 'meh' && <path d="M 120 200 L 180 196" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />}
      {mood === 'sad' && <path d="M 118 208 Q 150 184 182 208" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />}
      {mood === 'wow' && <ellipse cx={150} cy={203} rx={18} ry={22} fill={INK} />}
    </svg>
  );
};

/** Credit card. */
const Card: React.FC<{x: number; y: number; w?: number; rot?: number; label?: string; scale?: number}> = ({x, y, w = 420, rot = 0, label = '$3,000', scale = 1}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y - w * 0.315, width: w, height: w * 0.63, background: `linear-gradient(135deg, ${ORG}, ${PINK})`, border: `8px solid ${INK}`, borderRadius: 30,
    transform: `rotate(${rot}deg) scale(${scale})`, boxShadow: `0 12px 0 ${INK}`, boxSizing: 'border-box'}}>
    <div style={{position: 'absolute', left: w * 0.08, top: w * 0.12, width: w * 0.17, height: w * 0.13, background: YEL, border: `5px solid ${INK}`, borderRadius: 10}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: w * 0.3, textAlign: 'center', fontFamily: 'B8', fontSize: w * 0.2, color: '#fff', textShadow: `0 5px 0 ${INK}`}}>{label}</div>
    <div style={{position: 'absolute', left: w * 0.08, bottom: w * 0.06, fontFamily: 'B6', fontSize: w * 0.06, color: '#fff', letterSpacing: 4}}>•••• •••• •••• 2026</div>
  </div>
);

/** Paper bill / statement. children = lines. */
const Paper: React.FC<{x: number; y: number; w: number; h: number; at?: number; rot?: number; children?: React.ReactNode}> = ({x, y, w, h, at = 0, rot = 0, children}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 13}});
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y + (1 - s) * 700, width: w, height: h, background: '#fff', border: `8px solid ${INK}`, borderRadius: 22,
      transform: `rotate(${rot}deg)`, boxShadow: `0 14px 0 ${INK}`, boxSizing: 'border-box', padding: 36, fontFamily: 'B8', color: INK, overflow: 'hidden'}}>
      {children}
    </div>
  );
};
const Lines: React.FC<{n: number; w?: number}> = ({n, w = 100}) => (
  <>{Array.from({length: n}).map((_, i) => <div key={i} style={{height: 18, borderRadius: 9, background: '#d9dbe6', margin: '0 0 22px', width: `${w - (i % 3) * 18}%`}} />)}</>
);

/** Horizontal bar with label. */
const HBar: React.FC<{x: number; y: number; w: number; color: string; at?: number; h?: number; children?: React.ReactNode}> = ({x, y, w, color, at = 0, h = 110, children}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 24], [0, 1], {...clamp, easing: ease});
  return (
    <div style={{position: 'absolute', left: x, top: y, width: Math.max(1, w * p), height: h, background: color, border: `7px solid ${INK}`, borderRadius: 22, boxSizing: 'border-box',
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'B8', fontSize: 54, color: '#fff', textShadow: `0 4px 0 ${INK}`, overflow: 'hidden', whiteSpace: 'nowrap', opacity: p > 0.02 ? 1 : 0}}>
      {p > 0.6 ? children : null}
    </div>
  );
};

/** Snail (the slow lane). */
const Snail: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const f = useCurrentFrame();
  const sq = 1 + Math.sin(f / 5) * 0.04;
  return (
    <svg width={300 * s} height={200 * s} viewBox="0 0 300 200" style={{position: 'absolute', left: x - 150 * s, top: y - 100 * s, overflow: 'visible'}}>
      <g transform={`scale(${sq} 1)`} style={{transformOrigin: '150px 180px'}}>
        <path d="M 20 180 Q 20 140 80 140 L 250 140 Q 290 140 290 175 L 290 185 L 20 185 Z" fill="#F7C873" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <line x1={250} y1={140} x2={262} y2={80} stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <line x1={272} y1={145} x2={292} y2={90} stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <circle cx={262} cy={78} r={12} fill={INK} /><circle cx={292} cy={88} r={12} fill={INK} />
      </g>
      <circle cx={140} cy={110} r={80} fill={ORG} stroke={INK} strokeWidth={10} />
      <path d="M 140 110 m -45 0 a 45 45 0 1 1 45 45 a 28 28 0 1 1 -28 -28 a 12 12 0 1 1 12 12" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    </svg>
  );
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const later = f > 120;
  const yrsA = Math.round(interpolate(f, [130, 170], [0, 3], clamp));
  const yrsS = Math.round(interpolate(f, [170, 240], [0, 15], clamp));
  return (
    <AbsoluteFill>
      <Slam words={['same', '$3,000']} y={160} size={136} />
      <Person who="sam" x={260} y={430} s={0.9} mood={later ? 'sad' : 'happy'} at={6} />
      <Person who="ava" x={820} y={430} s={0.9} mood="happy" at={14} />
      {!later && <Card x={540} y={1050} w={460} rot={Math.sin(f / 9) * 4} scale={spring({frame: f - 20, fps: FPS, config: {damping: 10}})} />}
      {later && (
        <>
          <div style={{position: 'absolute', left: 60, width: 400, top: 900, textAlign: 'center', fontFamily: 'B8', fontSize: 128, color: RED, textShadow: `0 8px 0 ${INK}`}}>{yrsS} yrs</div>
          <div style={{position: 'absolute', left: 620, width: 400, top: 900, textAlign: 'center', fontFamily: 'B8', fontSize: 128, color: GREEN, textShadow: `0 8px 0 ${INK}`}}>{yrsA} yrs</div>
          <Pill text="still paying…" x={260} y={1110} at={175} bg={RED} size={44} />
          <Pill text="debt free ✓" x={820} y={1110} at={140} bg={GREEN} size={44} />
          <Huh mood="shocked" x={540} y={1170} h={230} at={200} />
        </>
      )}
    </AbsoluteFill>
  );
};

const Minimum: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [40, 80], [1, 1.25], {...clamp, easing: ease});
  const stamp = spring({frame: f - 140, fps: FPS, config: {damping: 9, stiffness: 180}});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '540px 640px'}}>
        <Paper x={540} y={300} w={700} h={700} at={4} rot={-2}>
          <div style={{fontSize: 52, marginBottom: 26}}>STATEMENT</div>
          <Lines n={4} />
          <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 46, margin: '10px 0 26px'}}><span>Balance</span><span>$3,000</span></div>
          <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 50, padding: '14px 18px', borderRadius: 16, background: f > 50 ? YEL : '#f1f1f5'}}>
            <span>Minimum due</span><span style={{color: PINK}}>$85</span>
          </div>
          <div style={{height: 26}} />
          <Lines n={3} w={90} />
        </Paper>
      </div>
      <Pill text="Sam's bill" x={540} y={200} bg={SKY} color={INK} at={0} size={52} />
      <div style={{position: 'absolute', left: 470, top: 860, transform: `rotate(-14deg) scale(${stamp})`, border: `10px solid ${GREEN}`, color: GREEN, borderRadius: 20, padding: '8px 30px', fontFamily: 'B8', fontSize: 92, background: '#ffffffdd', opacity: stamp > 0.02 ? 1 : 0}}>PAID ✓</div>
      {f > 95 && <Person who="sam" x={860} y={1100} s={0.6} mood="happy" at={95} />}
      <Pill text="easy! 😎" x={850} y={1030} at={110} bg={YEL} color={INK} size={44} />
      <Huh mood="laughing" x={180} y={1170} h={220} at={170} />
    </AbsoluteFill>
  );
};

const Split: React.FC = () => {
  const f = useCurrentFrame();
  const sep = interpolate(f, [70, 110], [0, 1], {...clamp, easing: ease});
  const W = 860, wI = (W * 55) / 85, wD = W - wI;
  return (
    <AbsoluteFill>
      <Slam words={['look', 'inside']} y={170} size={120} />
      <div style={{position: 'absolute', top: 400, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 120, color: '#fff', textShadow: `0 8px 0 ${INK}`}}>$85</div>
      <div style={{position: 'absolute', left: 110, top: 600, width: W, height: 150}}>
        <div style={{position: 'absolute', left: 0, top: sep * -10, width: wI, height: 150, background: RED, border: `8px solid ${INK}`, borderRadius: 26, boxSizing: 'border-box', transform: `translateX(${-sep * 20}px) rotate(${-sep * 2}deg)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'B8', fontSize: 62, color: '#fff', textShadow: `0 4px 0 ${INK}`}}>{sep > 0.5 ? '$55' : ''}</div>
        <div style={{position: 'absolute', left: wI, top: sep * 10, width: wD, height: 150, background: GREEN, border: `8px solid ${INK}`, borderRadius: 26, boxSizing: 'border-box', transform: `translateX(${sep * 30}px) rotate(${sep * 3}deg)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'B8', fontSize: 62, color: '#fff', textShadow: `0 4px 0 ${INK}`}}>{sep > 0.5 ? '$30' : ''}</div>
      </div>
      <Pill text="interest 🔥" x={110 + wI / 2} y={830} at={110} bg={RED} size={44} />
      <Pill text="your debt" x={110 + wI + wD / 2 + 10} y={830} at={125} bg={GREEN} size={40} />
      <div style={{position: 'absolute', left: 120, right: 120, top: 960, background: CREAM, color: INK, borderRadius: 30, padding: '20px 30px', fontFamily: 'B8', fontSize: 52, textAlign: 'center', boxShadow: `0 10px 0 ${INK}`,
        transform: `scale(${spring({frame: f - 20, fps: FPS, config: {damping: 12}})})`}}>
        <Count to={22} at={22} len={30} suffix="%" /> a year
        <div style={{fontFamily: 'B6', fontSize: 34, color: '#666'}}>≈ US average for cards charging interest</div>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <Arrow d="M 330 1180 Q 300 1000 330 900" color={RED} w={10} progress={interpolate(f, [150, 175], [0, 1], clamp)} />
      </svg>
      {f > 165 && <div style={{position: 'absolute', top: 1220, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 78, color: '#fff', textShadow: `0 6px 0 ${INK}`}}>
        <Marker at={170} color={RED}>pure interest</Marker></div>}
    </AbsoluteFill>
  );
};

const Shrink: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [120, 270], [0, 1], {...clamp, easing: ease});
  const bal = 3000 - 2000 * t; // illustrative path down the years
  const minPay = bal * 0.01 + bal * 0.22 / 12;
  const W = 840 * (bal / 3000);
  return (
    <AbsoluteFill>
      <Pill text="only $30 hits the debt" x={540} y={230} at={0} bg={GREEN} size={50} />
      <div style={{position: 'absolute', left: 120, right: 120, top: 340, background: '#ffffff22', borderRadius: 28, padding: '18px 0', fontFamily: 'B8', fontSize: 58, color: '#fff', textAlign: 'center',
        transform: `scale(${spring({frame: f - 50, fps: FPS, config: {damping: 12}})})`, boxShadow: `0 10px 0 ${INK}`}}>
        min = <span style={{color: YEL}}>1%</span> of balance <span style={{color: RED}}>+ interest</span>
      </div>
      <div style={{position: 'absolute', left: 120, top: 560, fontFamily: 'B8', fontSize: 46, color: CREAM}}>debt</div>
      <div style={{position: 'absolute', left: 120, top: 630, width: W, height: 130, background: ORG, border: `8px solid ${INK}`, borderRadius: 24, boxSizing: 'border-box',
        display: 'flex', alignItems: 'center', paddingLeft: 30, fontFamily: 'B8', fontSize: 62, color: '#fff', textShadow: `0 4px 0 ${INK}`}}>${Math.round(bal).toLocaleString('en-US')}</div>
      <div style={{position: 'absolute', left: 120, top: 830, fontFamily: 'B8', fontSize: 46, color: CREAM}}>minimum payment</div>
      <div style={{position: 'absolute', left: 120, top: 900, width: 840, height: 380, display: 'flex', alignItems: 'center', justifyContent: 'flex-start'}}>
        <div style={{background: YEL, color: INK, fontFamily: 'B8', fontSize: 70 + 110 * (minPay / 85), padding: '0 36px', borderRadius: 30, border: `8px solid ${INK}`, boxShadow: `0 10px 0 ${INK}`}}>${Math.round(minPay)}</div>
        <div style={{marginLeft: 40, fontFamily: 'B8', fontSize: 120, color: RED, opacity: interpolate(f, [150, 165], [0, 1], clamp), transform: `translateY(${Math.sin(f / 4) * 8}px)`}}>⬇</div>
      </div>
      {f > 200 && <Slam words={['it', 'shrinks', 'too']} y={1290} size={82} at={200} gap={5} />}
    </AbsoluteFill>
  );
};

const Slow: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [10, 200], [0, 1], clamp);
  const year = Math.round(15 * t);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <rect x={40} y={560} width={1000} height={60} rx={30} fill="#ffffff22" />
        {Array.from({length: 16}).map((_, i) => <line key={i} x1={80 + i * 61} y1={600} x2={80 + i * 61} y2={630} stroke="#ffffff66" strokeWidth={5} />)}
        <path d="M 1000 380 L 1000 560 M 1000 380 L 1060 405 L 1000 430" fill={GREEN} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      </svg>
      <Snail x={110 + 860 * t} y={505} s={0.75} />
      <Pill text={`year ${year}`} x={540} y={250} at={0} bg={ORG} size={62} />
      <div style={{position: 'absolute', left: 90, top: 760, fontFamily: 'B8', fontSize: 50, color: CREAM}}>borrowed</div>
      <HBar x={90} y={830} w={600} color={SKY} at={150}>$3,000</HBar>
      <div style={{position: 'absolute', left: 90, top: 980, fontFamily: 'B8', fontSize: 50, color: CREAM}}>interest paid</div>
      <HBar x={90} y={1050} w={600 * 4433 / 3000} color={RED} at={175}><Count to={4433} at={180} len={40} prefix="≈$" /></HBar>
      {f > 225 && <Slam words={['more', 'than', 'he', 'borrowed!']} y={1230} size={72} at={225} gap={4} />}
      <Huh mood="shocked" x={900} y={680} h={200} at={200} />
    </AbsoluteFill>
  );
};

const Ava: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Pill text="Ava" x={260} y={260} bg={PURPLE} at={2} size={56} />
      <Person who="ava" x={260} y={360} s={0.85} mood="happy" at={0} />
      <div style={{position: 'absolute', left: 500, top: 330, width: 500, padding: 24, background: CREAM, borderRadius: 30, border: `8px solid ${INK}`, boxShadow: `0 12px 0 ${INK}`, boxSizing: 'border-box',
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14}}>
        {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m, i) => {
          const s = spring({frame: f - 30 - i * 9, fps: FPS, config: {damping: 10}});
          return (
            <div key={m} style={{height: 112, borderRadius: 16, background: '#fff', border: `5px solid ${INK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{fontFamily: 'B6', fontSize: 28, color: '#666'}}>{m}</div>
              <div style={{fontFamily: 'B8', fontSize: 40, color: GREEN, transform: `scale(${s}) rotate(${(1 - s) * -20}deg)`}}>$115</div>
            </div>
          );
        })}
      </div>
      <Pill text="same amount, every month" x={540} y={1000} at={60} bg={GREEN} size={50} />
      <Pill text="boring = powerful 💪" x={540} y={1130} at={120} bg={YEL} color={INK} size={46} />
    </AbsoluteFill>
  );
};

const AvaDone: React.FC = () => {
  const f = useCurrentFrame();
  const flag = spring({frame: f - 6, fps: FPS, config: {damping: 9}});
  return (
    <AbsoluteFill>
      <Slam words={['3', 'years:', 'done!']} y={160} size={110} />
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(860 300) scale(${flag})`}>
          <line x1={0} y1={0} x2={0} y2={240} stroke={INK} strokeWidth={12} strokeLinecap="round" />
          {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={c * 32} y={r * 32 + Math.sin(f / 5 + c) * 4} width={32} height={32} fill={(r + c) % 2 ? '#fff' : INK} />))}
        </g>
      </svg>
      <div style={{position: 'absolute', left: 90, top: 600, fontFamily: 'B8', fontSize: 46, color: CREAM}}>interest paid</div>
      <HBar x={90} y={665} w={860} color={RED} at={30}>Sam ≈ $4,433</HBar>
      <HBar x={90} y={800} w={860 * 1125 / 4433} color={GREEN} at={55} h={110}>{' '}</HBar>
      <div style={{position: 'absolute', left: 90 + 860 * 1125 / 4433 + 24, top: 820, fontFamily: 'B8', fontSize: 54, color: '#fff', textShadow: `0 4px 0 ${INK}`, opacity: interpolate(f, [70, 80], [0, 1], clamp)}}>Ava ≈ $1,125</div>
      <div style={{position: 'absolute', left: 100, right: 100, top: 1000, background: CREAM, borderRadius: 32, padding: '24px 0', textAlign: 'center', fontFamily: 'B8', fontSize: 64, color: INK, boxShadow: `0 12px 0 ${INK}`,
        transform: `scale(${spring({frame: f - 120, fps: FPS, config: {damping: 11}})})`}}>
        kept <span style={{color: GREEN}}><Count to={3308} at={125} len={50} prefix="$" /></span> more
      </div>
      <Person who="ava" x={200} y={1170} s={0.42} mood="wow" at={150} />
    </AbsoluteFill>
  );
};

const Box: React.FC = () => {
  const f = useCurrentFrame();
  const glass = interpolate(f, [70, 200], [0, 1], {...clamp, easing: ease});
  const gx = 300 + 420 * Math.sin(glass * Math.PI * 0.9), gy = 760 + 220 * glass;
  const hl = (at: number): React.CSSProperties => ({background: f > at ? '#FFF3B0' : 'transparent', borderRadius: 12, padding: '8px 12px', margin: '10px 0'});
  return (
    <AbsoluteFill>
      <Pill text="the weird part" x={540} y={230} at={0} bg={PINK} size={56} />
      <Paper x={540} y={330} w={820} h={960} at={6}>
        <div style={{fontSize: 46, marginBottom: 20}}>YOUR STATEMENT</div>
        <Lines n={3} />
        <div style={{border: `7px solid ${INK}`, borderRadius: 18, padding: '18px 22px', marginTop: 10, transform: `scale(${1 + 0.03 * Math.sin(f / 6) * (f > 40 ? 1 : 0)})`}}>
          <div style={{fontSize: 40, color: RED}}>⚠ Minimum Payment Warning</div>
          <div style={{fontSize: 36, ...hl(110)}}>pay only the minimum → <span style={{color: RED}}>years</span></div>
          <div style={{fontSize: 36, ...hl(175)}}>pay $X a month → done in <span style={{color: GREEN}}>3 yrs</span></div>
        </div>
        <div style={{height: 24}} />
        <Lines n={4} w={85} />
      </Paper>
      <svg width={1080} height={1920} style={{position: 'absolute', opacity: f > 60 ? 1 : 0}}>
        <g transform={`translate(${gx} ${gy})`}>
          <circle r={90} fill="#ffffff33" stroke={INK} strokeWidth={14} />
          <circle r={90} fill="none" stroke="#fff" strokeWidth={5} />
          <line x1={64} y1={64} x2={150} y2={150} stroke={INK} strokeWidth={30} strokeLinecap="round" />
        </g>
      </svg>
      <Huh mood="thinking" x={160} y={1180} h={220} at={30} />
    </AbsoluteFill>
  );
};

const Catch: React.FC = () => {
  const f = useCurrentFrame();
  const run = interpolate(f, [10, 240], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 110, right: 110, top: 200, background: CREAM, color: INK, borderRadius: 30, padding: '22px 30px', fontFamily: 'B8', fontSize: 50, textAlign: 'center', boxShadow: `0 10px 0 ${INK}`,
        transform: `scale(${spring({frame: f - 4, fps: FPS, config: {damping: 12}})})`}}>simplified story · not financial advice</div>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <rect x={0} y={520} width={1080} height={190} fill="#ffffff14" />
        <rect x={0} y={760} width={1080} height={190} fill="#ffffff14" />
        {Array.from({length: 12}).map((_, i) => <rect key={i} x={((i * 110 - f * 4) % 1320 + 1320) % 1320 - 120} y={728} width={70} height={14} rx={7} fill={YEL} />)}
        <g transform={`translate(${120 + 820 * Math.min(1, run * 2.2)} 855)`}>
          <circle r={58} fill={GREEN} stroke={INK} strokeWidth={9} />
          <text y={22} textAnchor="middle" fontFamily="B8" fontSize={64} fill="#fff">$</text>
        </g>
      </svg>
      <Snail x={130 + 160 * run} y={640} s={0.6} />
      <Pill text="minimum" x={830} y={600} at={30} bg={RED} size={44} />
      <Pill text="pay more" x={300} y={1010} at={60} bg={GREEN} size={44} />
      {f > 150 && <Slam words={['minimum', '=', 'slow', 'lane']} y={1140} size={88} at={150} gap={5} />}
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: ORG},
  minimum: {C: Minimum, hue: SKY},
  split: {C: Split, hue: RED},
  shrink: {C: Shrink, hue: YEL},
  slow: {C: Slow, hue: ORG},
  ava: {C: Ava, hue: PURPLE},
  avadone: {C: AvaDone, hue: GREEN},
  box: {C: Box, hue: PINK},
  catch: {C: Catch, hue: TEAL},
  cta: {C: CTA, hue: PINK},
};
