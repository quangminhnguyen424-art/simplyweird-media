import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Arrow, Count, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'two friends, same approval letter';
export const segs = timing;

const GREEN = '#3DBE7A', SKIN = '#F2C39B', SKIN2 = '#C98B5E', WALL = '#F6D7A7', ROOF = '#B5483B';
const OUT = `0 8px 0 ${INK}`;

/* ---------- characters & props ---------- */

/** Flat cartoon person. 'max' = orange shirt, spiky hair. 'sam' = teal shirt, short hair + cap. */
const Person: React.FC<{who: 'max' | 'sam'; x: number; y: number; s?: number; mood?: 'happy' | 'meh' | 'wow' | 'sad'; at?: number}> = ({who, x, y, s = 1, mood = 'happy', at = 0}) => {
  const f = useCurrentFrame();
  const p = spring({frame: f - at, fps: FPS, config: {damping: 11}});
  const bob = Math.sin((f + (who === 'sam' ? 0 : 9)) / 7) * 5;
  const shirt = who === 'sam' ? TEAL : ORG, skin = who === 'sam' ? SKIN : SKIN2;
  return (
    <svg width={300 * s} height={460 * s} viewBox="0 0 300 460" style={{position: 'absolute', left: x - 150 * s, top: y + bob + (1 - p) * 400, overflow: 'visible', opacity: p > 0.02 ? 1 : 0}}>
      <rect x={60} y={230} width={180} height={210} rx={80} fill={shirt} stroke={INK} strokeWidth={10} />
      <circle cx={150} cy={140} r={100} fill={skin} stroke={INK} strokeWidth={10} />
      {who === 'sam' ? (
        <>
          <path d="M 50 120 Q 60 30 150 30 Q 240 30 250 120 Q 200 95 150 95 Q 100 95 50 120 Z" fill="#2E86AB" stroke={INK} strokeWidth={8} />
          <path d="M 230 110 Q 285 112 290 128 Q 250 132 225 125 Z" fill="#2E86AB" stroke={INK} strokeWidth={7} />
        </>
      ) : (
        <path d="M 55 120 L 70 50 L 100 85 L 120 30 L 150 75 L 180 28 L 200 82 L 232 48 L 245 120 Q 150 80 55 120 Z" fill="#1d1d2e" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      )}
      <circle cx={115} cy={150} r={11} fill={INK} /><circle cx={185} cy={150} r={11} fill={INK} />
      <circle cx={95} cy={185} r={14} fill={PINK} opacity={0.45} /><circle cx={205} cy={185} r={14} fill={PINK} opacity={0.45} />
      {mood === 'happy' && <path d="M 115 190 Q 150 222 185 190" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />}
      {mood === 'meh' && <path d="M 120 200 L 180 196" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />}
      {mood === 'sad' && <><path d="M 118 208 Q 150 184 182 208" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" /><ellipse cx={92} cy={178} rx={9} ry={14} fill={SKY} /></>}
      {mood === 'wow' && <ellipse cx={150} cy={203} rx={18} ry={22} fill={INK} />}
    </svg>
  );
};

const Letter: React.FC<{x: number; y: number; s?: number; at?: number}> = ({x, y, s = 1, at = 0}) => {
  const f = useCurrentFrame();
  const p = spring({frame: f - at, fps: FPS, config: {damping: 12}});
  return (
    <div style={{position: 'absolute', left: x - 150 * s, top: y, width: 300 * s, padding: 18 * s, background: CREAM, border: `7px solid ${INK}`, borderRadius: 16, boxShadow: OUT, transform: `scale(${p}) rotate(${Math.sin(f / 15) * 3}deg)`, textAlign: 'center', fontFamily: 'B8', boxSizing: 'border-box'}}>
      <div style={{fontSize: 30 * s, color: GREEN}}>✅ APPROVED</div>
      <div style={{fontSize: 50 * s, color: INK}}>$450,000</div>
    </div>
  );
};

/** Big single-family house. Draw inside <svg>. g = 0..1 build-up. */
const BigHouse: React.FC<{x: number; y: number; s?: number; g?: number}> = ({x, y, s = 1, g = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s * g})`}>
    <rect x={-260} y={-150} width={520} height={300} fill={WALL} stroke={INK} strokeWidth={10} />
    <polygon points="-300,-150 0,-340 300,-150" fill={ROOF} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    {[-180, -60, 60, 180].map((wx) => <rect key={wx} x={wx - 40} y={-100} width={80} height={70} rx={8} fill={SKY} stroke={INK} strokeWidth={7} />)}
    <rect x={-40} y={20} width={80} height={130} rx={8} fill="#8B5A3C" stroke={INK} strokeWidth={7} />
    <rect x={280} y={10} width={190} height={140} fill={WALL} stroke={INK} strokeWidth={10} />
    {[0, 1, 2].map((i) => <line key={i} x1={295} y1={50 + i * 30} x2={455} y2={50 + i * 30} stroke={INK} strokeWidth={6} />)}
  </g>
);

/** Duplex: one building, two doors. Draw inside <svg>. */
const Duplex: React.FC<{x: number; y: number; s?: number; left?: string; right?: string}> = ({x, y, s = 1, left = '', right = ''}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-160} width={600} height={320} fill={WALL} stroke={INK} strokeWidth={10} />
    <polygon points="-340,-160 0,-330 340,-160" fill={ROOF} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <line x1={0} y1={-160} x2={0} y2={160} stroke={INK} strokeWidth={10} />
    {[-150, 150].map((dx) => (
      <g key={dx}>
        <rect x={dx - 115} y={-110} width={80} height={70} rx={8} fill={SKY} stroke={INK} strokeWidth={7} />
        <rect x={dx + 35} y={-110} width={80} height={70} rx={8} fill={SKY} stroke={INK} strokeWidth={7} />
        <rect x={dx - 40} y={20} width={80} height={140} rx={8} fill={dx < 0 ? TEAL : PINK} stroke={INK} strokeWidth={7} />
      </g>
    ))}
    {left && <text x={-150} y={-190 + 400} textAnchor="middle" fontFamily="B8" fontSize={44} fill="#fff" stroke={INK} strokeWidth={3}>{left}</text>}
    {right && <text x={150} y={-190 + 400} textAnchor="middle" fontFamily="B8" fontSize={44} fill="#fff" stroke={INK} strokeWidth={3}>{right}</text>}
  </g>
);

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 140, size = 100, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};
const Note: React.FC<{y?: number}> = ({y = 1350}) => <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 30, color: '#ffffffaa'}}>example numbers · not financial advice</div>;

/** Line item that slides in with a counting amount. */
const Row: React.FC<{y: number; label: string; to: number; at: number; color?: string}> = ({y, label, to, at, color = '#fff'}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 15], [0, 1], {...clamp, easing: ease});
  return (
    <div style={{position: 'absolute', left: 120, right: 120, top: y, display: 'flex', justifyContent: 'space-between', fontFamily: 'B8', fontSize: 54, color, textShadow: `0 5px 0 ${INK}`, opacity: p, transform: `translateX(${(1 - p) * 120}px)`}}>
      <span>{label}</span><span><Count to={to} at={at} len={25} prefix="$" /></span>
    </div>
  );
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const split = interpolate(f, [210, 240], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      {f < 210 ? <Big y={130} size={88} at={0}>same letter 📩</Big> : <Slam words={['SAME', 'LETTER.', 'OPPOSITE', 'ENDING.']} at={212} y={110} size={62} gap={5} />}
      <AbsoluteFill style={{background: `linear-gradient(90deg, rgba(255,70,70,${0.28 * split}) 0 50%, rgba(61,190,122,${0.28 * split}) 50% 100%)`}} />
      <Person who="max" x={290} y={620} s={1} at={5} mood={split > 0.5 ? 'sad' : 'happy'} />
      <Person who="sam" x={790} y={620} s={1} at={15} mood="happy" />
      <Letter x={290} y={460} s={0.85} at={40} />
      <Letter x={790} y={460} s={0.85} at={50} />
      {split > 0 && <Pill text="drowning 😰" x={290} y={1160} at={225} bg={RED} size={46} />}
      {split > 0 && <Pill text="house pays for itself 🏠💵" x={790} y={1160} at={240} bg={GREEN} size={40} />}
    </AbsoluteFill>
  );
};

const MaxScene: React.FC = () => {
  const f = useCurrentFrame();
  const g = interpolate(f, [60, 110], [0.2, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Big y={130} size={92} at={0} color={ORG}>Max goes BIG 🏡</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={0} y={1000} width={1080} height={420} fill={GREEN} opacity={0.6} />
        <BigHouse x={470} y={850} s={0.95} g={g} />
      </svg>
      <Pill text="4 bedrooms" x={250} y={470} at={110} bg={YEL} color={INK} size={44} />
      <Pill text="big yard 🌳" x={560} y={1120} at={150} bg={GREEN} size={44} />
      <Pill text="garage full of stuff 📦" x={760} y={470} at={200} bg={PINK} size={40} />
      <Person who="max" x={170} y={960} s={0.6} at={20} />
    </AbsoluteFill>
  );
};

const Payment: React.FC = () => {
  const f = useCurrentFrame();
  const gauge = interpolate(f, [290, 360], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Big y={120} size={80} at={0} color="#fff">Max's monthly payment</Big>
      <Pill text="~6.5% FHA rate" x={540} y={290} at={10} bg={SKY} color={INK} size={44} />
      <Row y={420} label="loan (principal + interest)" to={2793} at={60} />
      <Row y={510} label="mortgage insurance" to={203} at={110} />
      <Row y={600} label="taxes + insurance" to={500} at={150} />
      <div style={{position: 'absolute', left: 120, right: 120, top: 690, height: 8, background: '#fff', opacity: interpolate(f, [180, 195], [0, 1], clamp)}} />
      <Big y={720} size={130} at={190} color={RED}>≈ <Count to={3500} at={195} len={30} prefix="$" />/mo</Big>
      {/* 28% gauge */}
      <div style={{position: 'absolute', left: 140, right: 140, top: 1000, height: 70, borderRadius: 35, background: '#ffffff22', border: `6px solid ${INK}`, overflow: 'hidden', opacity: interpolate(f, [270, 290], [0, 1], clamp)}}>
        <div style={{width: `${28 * 1.6}%`, height: '100%', background: GREEN}} />
        <div style={{position: 'absolute', left: `${28 * 1.6}%`, top: 0, width: `${(38 - 28) * 1.6 * gauge}%`, height: '100%', background: RED}} />
      </div>
      <div style={{position: 'absolute', top: 1085, left: 140 + (800 * 0.448) - 120, width: 240, textAlign: 'center', fontFamily: 'B8', fontSize: 40, color: GREEN, opacity: interpolate(f, [280, 295], [0, 1], clamp)}}>28% rule ▲</div>
      <Pill text="way past the safe line ⚠️" x={540} y={1240} at={340} bg={RED} size={44} />
      <Note />
    </AbsoluteFill>
  );
};

const Broke: React.FC = () => {
  const f = useCurrentFrame();
  const drop = (at: number) => interpolate(f, [at, at + 20], [-300, 0], {...clamp, easing: ease});
  const card = spring({frame: f - 120, fps: FPS, config: {damping: 9}});
  return (
    <AbsoluteFill>
      <Big y={130} size={96} at={0} color={RED}>then...</Big>
      <div style={{position: 'absolute', left: 170, top: 380 + drop(20), fontSize: 170}}>🚿💥</div>
      <div style={{position: 'absolute', left: 610, top: 380 + drop(70), fontSize: 170}}>🚗💨</div>
      <div style={{position: 'absolute', left: 290, top: 700, width: 500, height: 300, borderRadius: 30, background: 'linear-gradient(135deg,#5b6cff,#a64dff)', border: `8px solid ${INK}`, boxShadow: OUT, transform: `scale(${card}) rotate(-6deg)`, fontFamily: 'B8', color: '#fff', padding: 30, boxSizing: 'border-box'}}>
        <div style={{fontSize: 40}}>CREDIT CARD 💳</div>
        <div style={{fontSize: 70, marginTop: 40, color: YEL}}>– <Count to={8400} at={125} len={40} prefix="$" /></div>
      </div>
      <Person who="max" x={540} y={1000} s={0.7} mood="sad" at={160} />
      <Pill text="the house owns his paycheck" x={540} y={1340} at={200} bg={RED} size={44} />
    </AbsoluteFill>
  );
};

const SamScene: React.FC = () => {
  const f = useCurrentFrame();
  const b = spring({frame: f - 10, fps: FPS, config: {damping: 12}});
  return (
    <AbsoluteFill>
      <Big y={120} size={92} at={0} color={TEAL}>Sam buys a duplex</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 640) scale(${b}) translate(-540 -640)`}><Duplex x={540} y={640} s={0.9} left="door 1" right="door 2" /></g>
      </svg>
      <div style={{position: 'absolute', left: 140, right: 140, top: 900, padding: 28, background: CREAM, border: `8px solid ${INK}`, borderRadius: 24, boxShadow: OUT, fontFamily: 'B8', textAlign: 'center', opacity: interpolate(f, [200, 220], [0, 1], clamp), transform: `translateY(${interpolate(f, [200, 225], [60, 0], {...clamp, easing: ease})}px)`}}>
        <div style={{fontSize: 46, color: INK}}>FHA loan · live in one side</div>
        <div style={{fontSize: 92, color: GREEN}}>3.5% down</div>
        <div style={{fontSize: 46, color: INK}}>with a 580+ credit score</div>
      </div>
      <Person who="sam" x={150} y={940} s={0.55} at={20} />
    </AbsoluteFill>
  );
};

const Secret: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Big y={130} size={80} at={0}>the part most people miss 🤫</Big>
      <div style={{position: 'absolute', top: 430, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 70, color: '#fff', textShadow: OUT}}>
        <span style={{opacity: interpolate(f, [40, 55], [0, 1], clamp)}}>rent </span>
        <span style={{color: GREEN, opacity: interpolate(f, [40, 55], [0, 1], clamp)}}>$1,800</span>
        <span style={{opacity: interpolate(f, [90, 105], [0, 1], clamp)}}> × </span>
        <span style={{color: YEL, opacity: interpolate(f, [90, 105], [0, 1], clamp)}}>75%</span>
      </div>
      <Big y={600} size={140} at={140} color={GREEN}>= <Count to={1350} at={140} len={30} prefix="$" /></Big>
      <div style={{position: 'absolute', top: 800, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 56, color: '#fff', textShadow: OUT, opacity: interpolate(f, [170, 185], [0, 1], clamp)}}>counts as Sam's income 📈</div>
      <Pill text="helps him qualify" x={540} y={950} at={190} bg={TEAL} size={50} />
      <Huh mood="explaining" x={540} y={1070} h={190} at={20} />
    </AbsoluteFill>
  );
};

const Renter: React.FC = () => {
  const f = useCurrentFrame();
  const split = interpolate(f, [120, 180], [0, 1], {...clamp, easing: ease});
  const H = 640, top = 360, tenantH = H * (1800 / 3500) * split;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 330, top, width: 420, height: H, border: `8px solid ${INK}`, borderRadius: 28, overflow: 'hidden', background: ORG, boxShadow: OUT}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: tenantH, background: GREEN}} />
        <div style={{position: 'absolute', top: 40, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 56, color: '#fff', textShadow: `0 5px 0 ${INK}`}}>Sam pays<br />~<Count to={1700} from={3500} at={130} len={40} prefix="$" /></div>
        <div style={{position: 'absolute', bottom: 40, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 56, color: '#fff', textShadow: `0 5px 0 ${INK}`, opacity: split}}>tenant<br />$1,800</div>
      </div>
      <Big y={130} size={84} at={0} color="#fff">same <span style={{color: RED}}>$3,500</span> payment</Big>
      <Pill text="tenant pays down his loan 🏦" x={540} y={1110} at={230} bg={GREEN} size={46} />
      <Person who="sam" x={170} y={700} s={0.55} at={10} mood="happy" />
      <Note />
    </AbsoluteFill>
  );
};

const Year: React.FC = () => {
  const f = useCurrentFrame();
  const months = Math.min(12, Math.floor(interpolate(f, [10, 110], [0, 12], clamp)));
  const bars = f > 150;
  return (
    <AbsoluteFill>
      <Big y={120} size={84} at={0} color="#fff">{bars ? 'then: rent both sides' : 'live there 1 year 📅'}</Big>
      {!bars && (
        <div style={{position: 'absolute', left: 180, top: 400, width: 720, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18}}>
          {Array.from({length: 12}).map((_, i) => (
            <div key={i} style={{height: 140, borderRadius: 18, border: `6px solid ${INK}`, background: i < months ? TEAL : '#ffffff22', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'B8', fontSize: 50, color: '#fff'}}>{i < months ? '✓' : ''}</div>
          ))}
        </div>
      )}
      {bars && (
        <>
          <svg width={1080} height={600} style={{position: 'absolute', top: 280}}><Duplex x={540} y={300} s={0.6} left="rented" right="rented" /></svg>
          <div style={{position: 'absolute', top: 880, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 80, textShadow: OUT}}>
            <span style={{color: GREEN}}>+ <Count to={3600} at={190} len={25} prefix="$" /></span>
            <span style={{color: '#fff'}}> in</span>
          </div>
          <div style={{position: 'absolute', top: 990, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 80, textShadow: OUT, opacity: interpolate(f, [240, 255], [0, 1], clamp)}}>
            <span style={{color: RED}}>– $3,500</span><span style={{color: '#fff'}}> out</span>
          </div>
        </>
      )}
      <Note />
    </AbsoluteFill>
  );
};

const Catch: React.FC = () => {
  const items: [string, string, number][] = [['🔧', 'repairs are on you', 70], ['🚪', 'empty months = no rent', 130], ['🧾', 'FHA insurance for the life of the loan*', 210]];
  return (
    <AbsoluteFill>
      <Big y={130} size={96} at={0} color={ORG}>the honest catch</Big>
      {items.map(([icon, text, at], i) => (
        <div key={i} style={{position: 'absolute', left: 90, right: 90, top: 380 + i * 230}}>
          <Pill text={`${icon}  ${text}`} x={450} y={60} at={at} bg={i === 2 ? PINK : CREAM} color={INK} size={i === 2 ? 36 : 48} />
        </div>
      ))}
      <div style={{position: 'absolute', top: 1110, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 32, color: '#ffffffcc'}}>*with under 10% down</div>
      <Huh mood="thinking" x={900} y={1160} h={170} at={30} />
    </AbsoluteFill>
  );
};

const Close: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Big y={120} size={90} at={0} color="#fff">same bank. same letter.</Big>
      <Person who="max" x={290} y={420} s={0.8} mood="sad" at={40} />
      <Person who="sam" x={790} y={420} s={0.8} mood="happy" at={50} />
      <div style={{position: 'absolute', top: 820, left: 40, width: 500, textAlign: 'center', fontFamily: 'B8', fontSize: 60, color: RED, textShadow: OUT, opacity: interpolate(f, [80, 95], [0, 1], clamp)}}>bought<br />a house</div>
      <div style={{position: 'absolute', top: 820, left: 540, width: 500, textAlign: 'center', fontFamily: 'B8', fontSize: 60, color: GREEN, textShadow: OUT, opacity: interpolate(f, [130, 145], [0, 1], clamp)}}>bought<br />a paycheck 💵</div>
      <Pill text="talk to a lender before you buy" x={540} y={1180} at={200} bg={YEL} color={INK} size={42} />
      <Note y={1300} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: GREEN}, max: {C: MaxScene, hue: ORG}, payment: {C: Payment, hue: RED}, broke: {C: Broke, hue: RED},
  sam: {C: SamScene, hue: TEAL}, secret: {C: Secret, hue: YEL}, renter: {C: Renter, hue: GREEN}, year: {C: Year, hue: TEAL},
  catch: {C: Catch, hue: ORG}, close: {C: Close, hue: PINK}, cta: {C: CTA, hue: PINK},
};
