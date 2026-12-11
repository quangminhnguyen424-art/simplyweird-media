import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'new car vs 3 years old';
export const segs = timing;

const GREEN = '#3DBE7A', SKIN = '#F2C39B', PURPLE = '#9B7BFF', HAIR = '#4A2E22', CARBLUE = '#3D7BFF', GOLD = '#FFC93C', BILL = '#7ED69B';

const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const bigNum = (size: number, color = YEL): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 8px 0 ${INK}`, whiteSpace: 'nowrap'});

/* ---------- characters & props ---------- */

/** Max (orange hoodie, spiky hair) or Leo (teal shirt, cap). */
const Person: React.FC<{who: 'max' | 'leo'; x: number; y: number; s?: number; mood?: 'happy' | 'wow' | 'sad' | 'smug'; at?: number; flip?: boolean; wave?: boolean}> = ({who, x, y, s = 1, mood = 'happy', at = 0, flip, wave}) => {
  const f = useCurrentFrame();
  const p = sp(f, at);
  const bob = Math.sin(f / 7 + (who === 'max' ? 0 : 2)) * 5;
  const shirt = who === 'max' ? ORG : TEAL;
  const arm = wave ? Math.sin(f / 4) * 20 : 0;
  return (
    <svg width={320 * s} height={480 * s} viewBox="0 0 320 480" style={{position: 'absolute', left: x - 160 * s, top: y + bob + (1 - p) * 400, overflow: 'visible', opacity: p > 0.02 ? 1 : 0, transform: flip ? 'scaleX(-1)' : undefined}}>
      <rect x={70} y={240} width={180} height={220} rx={80} fill={shirt} stroke={INK} strokeWidth={10} />
      {who === 'max' && <path d="M 120 250 Q 160 300 200 250" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />}
      {who === 'leo' && <rect x={145} y={260} width={30} height={60} rx={8} fill="#fff" stroke={INK} strokeWidth={6} />}
      <g transform={`rotate(${-30 + arm} 240 280)`}>
        <rect x={232} y={270} width={44} height={130} rx={22} fill={shirt} stroke={INK} strokeWidth={9} />
        <circle cx={254} cy={404} r={24} fill={SKIN} stroke={INK} strokeWidth={8} />
      </g>
      <circle cx={160} cy={145} r={96} fill={SKIN} stroke={INK} strokeWidth={10} />
      <circle cx={125} cy={152} r={11} fill={INK} /><circle cx={195} cy={152} r={11} fill={INK} />
      <circle cx={105} cy={186} r={14} fill={PINK} opacity={0.5} /><circle cx={215} cy={186} r={14} fill={PINK} opacity={0.5} />
      {mood === 'happy' && <path d="M 130 198 Q 160 224 190 198" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />}
      {mood === 'smug' && <path d="M 128 202 Q 170 222 196 192" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />}
      {mood === 'wow' && <ellipse cx={160} cy={206} rx={15} ry={19} fill={INK} />}
      {mood === 'sad' && <path d="M 132 214 Q 160 192 188 214" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />}
      {who === 'max' ? (
        <path d="M 66 120 L 80 60 L 104 90 L 120 44 L 146 82 L 166 38 L 186 80 L 212 46 L 222 90 L 248 62 L 254 124 Q 160 80 66 120 Z" fill={HAIR} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      ) : (
        <g>
          <path d="M 68 112 Q 70 34 160 34 Q 250 34 252 112 Z" fill={PURPLE} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <path d="M 250 106 L 316 116 Q 306 94 248 90" fill={PURPLE} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
};

/** SUV side view, drawn around origin (bottom center at 0,0), ~620 wide at s=1. spin = wheel angle. dusty = 0..1 wear. */
const SUV: React.FC<{color?: string; spin?: number; dusty?: number; shine?: number}> = ({color = CARBLUE, spin = 0, dusty = 0, shine = 0}) => (
  <g>
    <path d="M -300 -70 L -300 -150 Q -298 -170 -270 -176 L -190 -184 L -120 -270 Q -110 -282 -90 -282 L 150 -282 Q 172 -282 186 -266 L 250 -184 L 290 -176 Q 312 -170 312 -146 L 312 -70 Q 312 -56 296 -56 L -286 -56 Q -300 -56 -300 -70 Z"
      fill={color} stroke={INK} strokeWidth={11} strokeLinejoin="round" />
    <path d="M -168 -186 L -106 -258 L 20 -258 L 20 -186 Z" fill="#CFE8FF" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M 44 -258 L 150 -258 Q 160 -258 168 -248 L 222 -186 L 44 -186 Z" fill="#CFE8FF" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <line x1={32} y1={-186} x2={32} y2={-70} stroke={INK} strokeWidth={6} />
    <rect x={-20} y={-160} width={34} height={10} rx={5} fill={INK} /><rect x={70} y={-160} width={34} height={10} rx={5} fill={INK} />
    <rect x={284} y={-160} width={24} height={30} rx={8} fill={YEL} stroke={INK} strokeWidth={6} />
    <rect x={-300} y={-156} width={18} height={28} rx={6} fill={RED} stroke={INK} strokeWidth={6} />
    <path d="M -100 -248 L -60 -248" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
    {dusty > 0 && <g opacity={dusty}>
      <path d="M -260 -110 q 40 -14 80 0 M 120 -100 q 30 -10 70 4 M -60 -96 q 30 10 60 -2" stroke="#8a6a4a" strokeWidth={9} fill="none" strokeLinecap="round" />
      <circle cx={-200} cy={-130} r={6} fill="#8a6a4a" /><circle cx={230} cy={-120} r={7} fill="#8a6a4a" /><circle cx={70} cy={-120} r={5} fill="#8a6a4a" />
    </g>}
    {[-180, 196].map((wx) => (
      <g key={wx} transform={`translate(${wx} -56) rotate(${spin})`}>
        <circle r={62} fill={INK} /><circle r={34} fill="#C9CCD6" stroke={INK} strokeWidth={6} />
        {[0, 72, 144, 216, 288].map((a) => <line key={a} x1={0} y1={0} x2={30 * Math.cos((a * Math.PI) / 180)} y2={30 * Math.sin((a * Math.PI) / 180)} stroke={INK} strokeWidth={6} />)}
      </g>
    ))}
    {shine > 0 && [[-230, -230], [120, -300], [300, -210], [-40, -320]].map(([sx, sy], i) => {
      const k = shine * (0.6 + 0.4 * Math.sin(i * 2 + shine * 10));
      return <path key={i} transform={`translate(${sx} ${sy}) scale(${k})`} d="M 0 -30 L 8 -8 L 30 0 L 8 8 L 0 30 L -8 8 L -30 0 L -8 -8 Z" fill={YEL} stroke={INK} strokeWidth={4} />;
    })}
  </g>
);

/** Price tag on a string, origin at the string top. */
const Tag: React.FC<{text: string; color?: string; swing?: number; w?: number}> = ({text, color = CREAM, swing = 0, w = 330}) => (
  <g transform={`rotate(${swing})`}>
    <line x1={0} y1={0} x2={0} y2={50} stroke="#fff" strokeWidth={5} />
    <path d={`M ${-w / 2} 70 L ${-w / 2 + 30} 50 L ${w / 2 - 30} 50 L ${w / 2} 70 L ${w / 2} 170 L ${-w / 2} 170 Z`} fill={color} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <circle cx={0} cy={66} r={9} fill={INK} />
    <text x={0} y={145} textAnchor="middle" fontFamily="B8" fontSize={72} fill={INK}>{text}</text>
  </g>
);

const Bill: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-60} y={-32} width={120} height={64} rx={8} fill={BILL} stroke={INK} strokeWidth={6} />
    <circle r={18} fill="#5FB97C" stroke={INK} strokeWidth={4} />
    <text y={10} textAnchor="middle" fontFamily="B8" fontSize={28} fill={INK}>$</text>
  </g>
);

const Card: React.FC<{text: string; top: number; at: number; bg?: string; size?: number}> = ({text, top, at, bg = CREAM, size = 46}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 120, right: 120, top, background: bg, color: INK, borderRadius: 30, padding: '18px 26px', fontFamily: 'B8', fontSize: size, textAlign: 'center', boxShadow: `0 10px 0 ${INK}`, transform: `scale(${sp(f, at, 12)})`}}>{text}</div>;
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const drive = interpolate(f, [0, 30], [-700, 0], {...clamp, easing: ease});
  const fly = interpolate(f, [34, 110], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <rect x={0} y={1150} width={1080} height={22} fill="#ffffff22" />
        {Array.from({length: 7}).map((_, i) => {
          const k = Math.max(0, Math.min(1, fly * 1.6 - i * 0.12));
          return k > 0 ? <Bill key={i} x={540 + (i - 3) * 60 + k * (i - 3) * 160} y={820 - k * 260 + Math.sin(i + f / 5) * 20} r={k * (i % 2 ? 200 : -160)} s={0.9} /> : null;
        })}
        <g transform={`translate(${540 + drive} 1150) scale(1.15)`}><SUV spin={f * 14} shine={0.8} /></g>
      </svg>
      <div style={{position: 'absolute', top: 220, width: '100%', textAlign: 'center', ...bigNum(150, '#fff')}}>
        $<Count from={50000} to={42000} at={34} len={60} />
      </div>
      {f > 40 && <Slam words={['-$8,000']} y={420} size={130} color={RED} at={40} />}
      {f > 60 && <Pill text="year one" x={540} y={620} at={60} bg={PINK} size={50} />}
      <Huh mood="shocked" x={900} y={1030} h={300} at={50} />
      <div style={{position: 'absolute', left: 40, top: 1250, fontFamily: 'B6', fontSize: 34, color: '#ffffffaa'}}>example numbers</div>
    </AbsoluteFill>
  );
};

const Meet: React.FC = () => {
  const f = useCurrentFrame();
  const bub = sp(f, 70, 10);
  return (
    <AbsoluteFill>
      <Person who="max" x={230} y={820} s={0.95} at={0} wave={f < 60} />
      <Person who="leo" x={850} y={820} s={0.95} at={14} flip wave={f > 14 && f < 70} />
      {f > 10 && <Pill text="Max" x={230} y={1320} at={10} bg={ORG} size={56} />}
      {f > 24 && <Pill text="Leo" x={850} y={1320} at={24} bg={TEAL} size={56} />}
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(540 520) scale(${bub})`}>
          <ellipse cx={0} cy={0} rx={360} ry={230} fill={CREAM} stroke={INK} strokeWidth={10} />
          <circle cx={-170} cy={250} r={26} fill={CREAM} stroke={INK} strokeWidth={8} />
          <circle cx={170} cy={250} r={26} fill={CREAM} stroke={INK} strokeWidth={8} />
          <g transform={`translate(0 120) scale(0.75)`}><SUV spin={0} shine={0.5 + 0.3 * Math.sin(f / 6)} /></g>
        </g>
        {f > 110 && <g transform={`translate(720 300) scale(${sp(f, 110)})`}><Tag text="$50,000" swing={Math.sin(f / 9) * 6} /></g>}
      </svg>
      {f > 160 && <Card text="≈ average new car: $51,091 (Nov 2026)" top={232} at={160} bg={YEL} size={36} />}
      {f > 40 && <Card text="example numbers · not financial advice" top={150} at={40} size={40} />}
    </AbsoluteFill>
  );
};

const MaxBuys: React.FC = () => {
  const f = useCurrentFrame();
  const sold = sp(f, 140, 8);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <path d="M 540 120 L 160 1080 L 920 1080 Z" fill={YEL} opacity={0.12 + 0.05 * Math.sin(f / 5)} />
        <ellipse cx={540} cy={1080} rx={420} ry={40} fill="#ffffff22" />
        <g transform={`translate(560 1060) scale(1.05)`}><SUV shine={1} spin={0} /></g>
        {[0, 1, 2].map((i) => {
          const t = ((f + i * 25) % 75) / 75;
          return f > 50 ? <path key={i} d={`M ${380 + i * 120} ${760 - t * 260} q 20 -30 0 -60 q -20 -30 0 -60`} stroke={PINK} strokeWidth={10} fill="none" strokeLinecap="round" opacity={1 - t} /> : null;
        })}
        <g transform={`translate(800 400) scale(${sp(f, 90)})`}><Tag text="$50,000" swing={Math.sin(f / 8) * 8} /></g>
        {f > 140 && <g transform={`translate(800 510) rotate(-14) scale(${sold})`}>
          <rect x={-150} y={-50} width={300} height={100} rx={16} fill="none" stroke={RED} strokeWidth={12} />
          <text y={32} textAnchor="middle" fontFamily="B8" fontSize={84} fill={RED}>SOLD</text>
        </g>}
      </svg>
      <Person who="max" x={200} y={880} s={0.8} mood="happy" at={0} wave />
      {f > 20 && <Slam words={['brand', 'new']} y={180} size={130} at={20} />}
      {f > 55 && <Pill text="new-car smell" x={330} y={460} at={55} bg={PINK} size={46} />}
    </AbsoluteFill>
  );
};

const YearOne: React.FC = () => {
  const f = useCurrentFrame();
  const drop = interpolate(f, [70, 140], [0, 1], {...clamp, easing: ease});
  const page = interpolate(f, [10, 60], [0, 12], clamp);
  return (
    <AbsoluteFill>
      {/* calendar flipping months */}
      <div style={{position: 'absolute', left: 90, top: 190, width: 300, height: 300, background: CREAM, borderRadius: 30, boxShadow: `0 10px 0 ${INK}`, border: `8px solid ${INK}`, overflow: 'hidden', transform: `scale(${sp(f, 0)})`}}>
        <div style={{height: 80, background: RED, borderBottom: `8px solid ${INK}`}} />
        <div style={{textAlign: 'center', fontFamily: 'B8', fontSize: 120, color: INK, lineHeight: '200px'}}>{Math.min(12, Math.floor(page) + 1)}</div>
      </div>
      <div style={{position: 'absolute', left: 90, top: 510, width: 300, textAlign: 'center', fontFamily: 'B8', fontSize: 48, color: '#fff', textShadow: `0 5px 0 ${INK}`}}>months</div>
      {/* value bar */}
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <rect x={470} y={240} width={160} height={800} rx={20} fill="#ffffff18" stroke="#fff" strokeWidth={6} />
        <rect x={480} y={250 + 128} width={140} height={652} rx={14} fill={GREEN} stroke={INK} strokeWidth={6} />
        {/* 16% chunk falling off */}
        <g transform={`translate(${drop * 260} ${drop * 700}) rotate(${drop * 50} 550 314)`} opacity={1 - drop * 0.6}>
          <rect x={480} y={250} width={140} height={128} rx={14} fill={RED} stroke={INK} strokeWidth={6} />
          <text x={550} y={330} textAnchor="middle" fontFamily="B8" fontSize={50} fill="#fff">16%</text>
        </g>
        <g transform={`translate(800 ${1120 - 40 * Math.abs(Math.sin(f / 10))}) scale(0.45)`}><SUV spin={f * 8} /></g>
      </svg>
      <div style={{position: 'absolute', left: 660, top: 520, ...bigNum(90, '#fff')}}>$<Count from={50000} to={42000} at={70} len={60} /></div>
      {f > 140 && <div style={{position: 'absolute', left: 100, top: 620, ...bigNum(110, RED), transform: `scale(${sp(f, 140, 8)})`}}>gone!</div>}
      <Huh mood="shocked" x={190} y={980} h={300} at={100} />
    </AbsoluteFill>
  );
};

const YearThree: React.FC = () => {
  const f = useCurrentFrame();
  const vals = [100, 84, 72, 61];
  const labels = ['new', 'yr 1', 'yr 2', 'yr 3'];
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <line x1={110} y1={1100} x2={990} y2={1100} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
        {vals.map((v, i) => {
          const g = interpolate(f, [10 + i * 30, 40 + i * 30], [0, 1], {...clamp, easing: ease});
          const h = (v / 100) * 640 * g;
          const x = 150 + i * 215;
          return (
            <g key={i}>
              <rect x={x} y={1100 - h} width={160} height={h} rx={16} fill={i === 0 ? SKY : i === 3 ? YEL : GREEN} stroke={INK} strokeWidth={8} />
              {g > 0.6 && <text x={x + 80} y={1100 - h - 22} textAnchor="middle" fontFamily="B8" fontSize={54} fill="#fff" stroke={INK} strokeWidth={3} paintOrder="stroke">{v}%</text>}
              <text x={x + 80} y={1160} textAnchor="middle" fontFamily="B8" fontSize={44} fill="#ffffffcc">{labels[i]}</text>
            </g>
          );
        })}
        {f > 130 && <Arrow d="M 230 380 Q 600 330 860 560" color={RED} progress={interpolate(f, [130, 160], [0, 1], clamp)} w={14} />}
      </svg>
      {f > 150 && <Slam words={['-39%']} y={190} size={140} color={RED} at={150} />}
      {f > 175 && <div style={{position: 'absolute', left: 0, right: 0, top: 1210, textAlign: 'center', ...bigNum(84, '#fff'), transform: `scale(${sp(f, 175)})`}}>worth <Marker at={185}>$<Count from={50000} to={30500} at={180} len={50} /></Marker></div>}
    </AbsoluteFill>
  );
};

const LeoBuys: React.FC = () => {
  const f = useCurrentFrame();
  const walk = interpolate(f, [0, 40], [500, 0], {...clamp, easing: ease});
  const keys = interpolate(f, [130, 175], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <ellipse cx={540} cy={1000} rx={420} ry={36} fill="#ffffff22" />
        <g transform="translate(540 990) scale(0.95)"><SUV dusty={0.8} /></g>
        <g transform={`translate(560 260) scale(${sp(f, 50)})`}><Tag text="$30,500" color={YEL} swing={Math.sin(f / 8) * 7} /></g>
        {/* keys flying Max -> Leo */}
        {f > 130 && <g transform={`translate(${200 + keys * 640} ${1120 - Math.sin(keys * Math.PI) * 300}) rotate(${keys * 720})`}>
          <circle r={26} fill="none" stroke={GOLD} strokeWidth={10} />
          <rect x={20} y={-8} width={60} height={16} rx={6} fill={GOLD} stroke={INK} strokeWidth={4} />
        </g>}
      </svg>
      <Person who="max" x={170} y={960} s={0.65} mood="happy" at={0} />
      <div style={{position: 'absolute', left: walk, top: 0, width: 1080, height: 1420}}>
        <Person who="leo" x={900} y={940} s={0.7} mood="smug" at={0} flip />
      </div>
      {f > 80 && <Pill text="same model · 3 years old" x={540} y={1300} at={80} bg={TEAL} size={48} />}
      {f > 15 && <Slam words={['enter', 'Leo']} y={150} size={120} at={15} />}
    </AbsoluteFill>
  );
};

const Saved: React.FC = () => {
  const f = useCurrentFrame();
  const items = ['same seats', 'same engine', 'same cup holders'];
  const stack = interpolate(f, [130, 220], [0, 1], clamp);
  return (
    <AbsoluteFill>
      {items.map((t, i) => {
        const at = 5 + i * 30;
        return f > at ? (
          <div key={i} style={{position: 'absolute', left: 120, top: 180 + i * 120, fontFamily: 'B8', fontSize: 64, color: '#fff', textShadow: `0 6px 0 ${INK}`, transform: `translateX(${(1 - sp(f, at)) * -500}px)`}}>
            <span style={{display: 'inline-block', width: 70, height: 70, lineHeight: '70px', textAlign: 'center', background: GREEN, borderRadius: 16, marginRight: 24, boxShadow: `0 6px 0 ${INK}`, fontSize: 52}}>✓</span>{t}
          </div>
        ) : null;
      })}
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {Array.from({length: 12}).map((_, i) => {
          const k = Math.max(0, Math.min(1, stack * 12 - i));
          return k > 0 ? <Bill key={i} x={760} y={1180 - i * 34 - (1 - k) * 200} r={(i % 3) * 4 - 4} s={1.6} /> : null;
        })}
      </svg>
      {f > 120 && <div style={{position: 'absolute', left: 70, top: 640, ...bigNum(150, YEL), transform: `scale(${sp(f, 120, 9)})`}}>$<Count to={19500} at={125} len={80} /></div>}
      {f > 130 && <Pill text="Leo keeps it" x={300} y={880} at={130} bg={TEAL} size={52} />}
      <Person who="leo" x={260} y={960} s={0.6} mood="smug" at={110} />
      {f > 230 && <Card text="Max paid for the steepest part of the drop" top={1270} at={230} size={40} bg={PINK} />}
    </AbsoluteFill>
  );
};

const Slower: React.FC = () => {
  const f = useCurrentFrame();
  const pts = [100, 84, 72, 61, 52, 45];
  const X = (i: number) => 150 + i * 160, Y = (v: number) => 1120 - (v / 100) * 760;
  const d1 = `M ${X(0)} ${Y(pts[0])} L ${X(1)} ${Y(pts[1])} L ${X(2)} ${Y(pts[2])} L ${X(3)} ${Y(pts[3])}`;
  const d2 = `M ${X(3)} ${Y(pts[3])} L ${X(4)} ${Y(pts[4])} L ${X(5)} ${Y(pts[5])}`;
  const p1 = interpolate(f, [10, 70], [0, 1], {...clamp, easing: ease});
  const p2 = interpolate(f, [120, 170], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <line x1={120} y1={1120} x2={1000} y2={1120} stroke="#fff" strokeWidth={6} />
        <line x1={120} y1={1120} x2={120} y2={320} stroke="#fff" strokeWidth={6} />
        {pts.map((_, i) => <text key={i} x={X(i)} y={1180} textAnchor="middle" fontFamily="B8" fontSize={40} fill="#ffffffaa">{i === 0 ? 'new' : 'yr ' + i}</text>)}
        <rect x={X(0)} y={300} width={X(3) - X(0)} height={820} fill={RED} opacity={0.12 * p1} />
        <rect x={X(3)} y={300} width={X(5) - X(3)} height={820} fill={TEAL} opacity={0.14 * p2} />
        <Arrow d={d1} color={RED} progress={p1} w={18} />
        <Arrow d={d2} color={TEAL} progress={p2} w={18} />
        {pts.map((v, i) => {
          const on = i <= 3 ? p1 * 3 >= i - 0.05 : p2 * 2 >= i - 3 - 0.05;
          return on ? <circle key={i} cx={X(i)} cy={Y(v)} r={16} fill="#fff" stroke={INK} strokeWidth={6} /> : null;
        })}
        {p2 > 0.95 && <g transform={`translate(${X(5)} ${Y(45) - 60}) scale(0.3)`}><SUV dusty={0.6} spin={f * 4} /></g>}
      </svg>
      {f > 60 && <Pill text="Max's years: -39%" x={330} y={350} at={60} bg={RED} size={44} />}
      {f > 170 && <Pill text="Leo's years: -16%" x={780} y={470} at={170} bg={TEAL} size={44} />}
      {f > 20 && <Slam words={['steep', 'then', 'gentle']} y={170} size={92} at={20} gap={6} />}
      <Huh mood="thinking" x={900} y={1200} h={210} at={80} />
    </AbsoluteFill>
  );
};

const Catch: React.FC = () => {
  const f = useCurrentFrame();
  const g1 = interpolate(f, [40, 80], [0, 1], {...clamp, easing: ease});
  const crack = interpolate(f, [210, 250], [0, 1], clamp);
  return (
    <AbsoluteFill>
      {f > 0 && <Slam words={['the', 'catch']} y={150} size={120} at={0} />}
      <div style={{position: 'absolute', left: 80, top: 330, fontFamily: 'B8', fontSize: 50, color: '#fff', textShadow: `0 5px 0 ${INK}`, opacity: sp(f, 20)}}>average loan interest</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {[['new', 6.35, SKY], ['used', 11.19, RED]].map(([lab, v, col], i) => (
          <g key={i}>
            <text x={80} y={490 + i * 130} fontFamily="B8" fontSize={52} fill="#fff">{lab}</text>
            <rect x={240} y={440 + i * 130} width={(v as number) * 52 * g1} height={70} rx={14} fill={col as string} stroke={INK} strokeWidth={7} />
            {g1 > 0.8 && <text x={260 + (v as number) * 52} y={492 + i * 130} fontFamily="B8" fontSize={52} fill="#fff">{(v as number).toFixed(1)}%</text>}
          </g>
        ))}
        {/* warranty shield cracking */}
        <g transform={`translate(300 1010) scale(${sp(f, 160)})`}>
          <path d="M 0 -150 L 120 -110 Q 120 40 0 120 Q -120 40 -120 -110 Z" fill={GREEN} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <text y={-10} textAnchor="middle" fontFamily="B8" fontSize={54} fill={INK}>3 yr</text>
          <text y={46} textAnchor="middle" fontFamily="B8" fontSize={34} fill={INK}>36k mi</text>
          {crack > 0 && <Arrow d="M -10 -150 L 16 -90 L -14 -30 L 18 30 L -6 110" color={INK} progress={crack} w={10} />}
        </g>
      </svg>
      {f > 170 && <div style={{position: 'absolute', left: 470, top: 900, fontFamily: 'B8', fontSize: 58, color: '#fff', textShadow: `0 6px 0 ${INK}`, lineHeight: 1.1, transform: `scale(${sp(f, 170)})`}}>basic warranty<br /><Marker at={215} color={RED}>running out</Marker></div>}
      <div style={{position: 'absolute', left: 80, top: 720, fontFamily: 'B6', fontSize: 32, color: '#ffffffaa'}}>Experian, Q2 2026</div>
      <Huh mood="explaining" x={880} y={1130} h={260} at={100} />
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Slam words={['worth', '$19,500?']} y={170} size={118} at={0} gap={6} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', fontFamily: 'B8', fontSize: 52, color: PINK, textShadow: `0 5px 0 ${INK}`, opacity: sp(f, 15)}}>new-car smell vs 3 years old</div>
      <div style={{position: 'absolute', left: 0, top: 220, width: 1080, height: 1200}}>
        <CTA />
      </div>
      {f > 120 && <Pill text="new or used? 👇" x={540} y={1360} at={120} bg={TEAL} size={52} />}
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: RED},
  meet: {C: Meet, hue: SKY},
  max: {C: MaxBuys, hue: YEL},
  yearone: {C: YearOne, hue: ORG},
  yearthree: {C: YearThree, hue: PURPLE},
  leo: {C: LeoBuys, hue: TEAL},
  saved: {C: Saved, hue: GREEN},
  slower: {C: Slower, hue: '#5BA8FF'},
  catch: {C: Catch, hue: PINK},
  cta: {C: Outro, hue: PINK},
};
