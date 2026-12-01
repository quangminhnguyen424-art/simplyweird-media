import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring, random} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Arrow, Count, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = "napoleon's whole life, explained simply";
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const BLUE = '#2B4C9B', GOLD = '#F4C430', SEA = '#2F7FC1', LAND = '#7FB069', SKIN = '#F2C39B';

/** Generic cartoon general: bicorne hat, blue coat. Draw inside <svg>. */
const Nap: React.FC<{x: number; y: number; s?: number; mood?: 'proud' | 'sad' | 'wow'; crown?: number}> = ({x, y, s = 1, mood = 'proud', crown = 0}) => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 8) * 4;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <rect x={-75} y={60} width={150} height={190} rx={50} fill={BLUE} stroke={INK} strokeWidth={9} />
      <rect x={-22} y={65} width={44} height={180} fill="#fff" stroke={INK} strokeWidth={6} />
      <rect x={-95} y={70} width={40} height={22} rx={8} fill={GOLD} stroke={INK} strokeWidth={5} />
      <rect x={55} y={70} width={40} height={22} rx={8} fill={GOLD} stroke={INK} strokeWidth={5} />
      <circle cx={0} cy={0} r={72} fill={SKIN} stroke={INK} strokeWidth={9} />
      <circle cx={-25} cy={5} r={8} fill={INK} /><circle cx={25} cy={5} r={8} fill={INK} />
      {mood === 'proud' && <path d="M -22 35 Q 0 48 22 35" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />}
      {mood === 'sad' && <path d="M -22 45 Q 0 30 22 45" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />}
      {mood === 'wow' && <ellipse cx={0} cy={40} rx={12} ry={15} fill={INK} />}
      {/* bicorne */}
      <path d="M -130 -40 Q 0 -150 130 -40 Q 0 -70 -130 -40 Z" fill="#1d1d2e" stroke={INK} strokeWidth={8} />
      <circle cx={0} cy={-75} r={14} fill={RED} stroke={INK} strokeWidth={5} />
      {crown > 0 && (
        <g transform={`translate(0 ${-130 - (1 - crown) * 300})`} opacity={crown}>
          <path d="M -60 20 L -60 -30 L -30 0 L 0 -45 L 30 0 L 60 -30 L 60 20 Z" fill={GOLD} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          {[-30, 0, 30].map((cx) => <circle key={cx} cx={cx} cy={5} r={7} fill={RED} />)}
        </g>
      )}
    </g>
  );
};

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 140, size = 100, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};
const Year: React.FC<{y: number; at?: number; children: React.ReactNode}> = ({y, at = 0, children}) => <Pill text={String(children)} x={540} y={y} at={at} bg={GOLD} color={INK} size={52} />;

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const grow = interpolate(f, [60, 120], [0.55, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      {f < 60 ? <Slam words={['NAPOLEON', 'WAS', 'SHORT?']} at={2} y={130} size={96} gap={6} /> : <Big y={130} size={96} at={60} color="#fff">nope. <span style={{color: GREENISH}}>~5'6"</span></Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* ruler */}
        <rect x={760} y={420} width={90} height={760} fill={CREAM} stroke={INK} strokeWidth={8} />
        {Array.from({length: 13}).map((_, i) => <line key={i} x1={760} y1={440 + i * 58} x2={i % 2 ? 790 : 815} y2={440 + i * 58} stroke={INK} strokeWidth={5} />)}
        <Nap x={470} y={1180 - 470 * grow} s={1.5 * grow} mood={f < 60 ? 'sad' : 'proud'} />
        <line x1={600} y1={1180 - 690 * grow} x2={760} y2={1180 - 690 * grow} stroke={YEL} strokeWidth={8} strokeDasharray="18 12" opacity={f > 100 ? 1 : 0} />
      </svg>
      <Pill text="average for his time" x={540} y={1260} at={110} bg={TEAL} size={46} />
      {f > 170 && <Pill text="the tiny version? a British cartoon ✏️" x={540} y={360} at={175} bg={PINK} size={38} />}
    </AbsoluteFill>
  );
};
const GREENISH = '#7CFC9A';

const Born: React.FC = () => {
  const f = useCurrentFrame();
  const school = f > 150;
  return (
    <AbsoluteFill>
      <Year y={210} at={0}>{school ? 'school in France 🏫' : 'born 1769 · Corsica'}</Year>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!school ? <g>
          <rect x={60} y={360} width={960} height={820} rx={40} fill={SEA} stroke={INK} strokeWidth={8} />
          <path d="M 520 470 Q 610 480 600 600 Q 640 700 600 820 Q 560 980 480 1000 Q 430 900 440 800 Q 400 700 450 600 Q 450 500 520 470 Z" fill={LAND} stroke={INK} strokeWidth={8} />
          <circle cx={470} cy={860} r={18} fill={RED} stroke={INK} strokeWidth={6} />
          <text x={410} y={845} textAnchor="end" fontFamily="B8" fontSize={44} fill="#fff">Ajaccio</text>
          <text x={540} y={1120} textAnchor="middle" fontFamily="B8" fontSize={48} fill="#fff" opacity={interpolate(f, [60, 80], [0, 1], clamp)}>just became French 🇫🇷</text>
        </g> : <g>
          <rect x={240} y={560} width={600} height={420} fill={CREAM} stroke={INK} strokeWidth={10} />
          <polygon points="200,560 540,380 880,560" fill={RED} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          {[320, 460, 600, 740].map((x) => <rect key={x} x={x - 30} y={640} width={60} height={80} rx={6} fill={SKY} stroke={INK} strokeWidth={6} />)}
          <Nap x={540} y={900} s={0.6} />
          {['+', '×', '÷', '='].map((m, i) => <text key={m} x={180 + i * 240} y={1120 + Math.sin(f / 6 + i) * 14} textAnchor="middle" fontFamily="B8" fontSize={90} fill={YEL}>{m}</text>)}
        </g>}
      </svg>
      {school && <Pill text="great at math 🧮" x={540} y={1260} at={170} bg={TEAL} size={48} />}
    </AbsoluteFill>
  );
};

const Toulon: React.FC = () => {
  const f = useCurrentFrame();
  const fire = (t: number) => f > t && f < t + 12;
  const badge = spring({frame: f - 220, fps: FPS, config: {damping: 9}});
  return (
    <AbsoluteFill>
      <Year y={210} at={0}>1793 · Toulon</Year>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={0} y={700} width={1080} height={420} fill={SEA} />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${620 + i * 160} ${760 + Math.sin(f / 10 + i) * 6})`} opacity={interpolate(f, [150 + i * 15, 170 + i * 15], [1, 0.25], clamp)}>
            <path d="M -70 0 L 70 0 L 50 40 L -50 40 Z" fill="#8B5A3C" stroke={INK} strokeWidth={6} />
            <line x1={0} y1={0} x2={0} y2={-110} stroke={INK} strokeWidth={6} />
            <path d="M 0 -105 L 60 -40 L 0 -40 Z" fill="#fff" stroke={INK} strokeWidth={5} />
          </g>
        ))}
        {/* cannon */}
        <g transform="translate(200 720)">
          <rect x={-30} y={-40} width={190} height={70} rx={30} fill="#333" stroke={INK} strokeWidth={8} transform="rotate(-12)" />
          <circle cx={0} cy={40} r={45} fill="#8B5A3C" stroke={INK} strokeWidth={8} />
          {(fire(60) || fire(110) || fire(160)) && <circle cx={190} cy={-50} r={50} fill={ORG} stroke={YEL} strokeWidth={10} />}
        </g>
        <Nap x={200} y={480} s={0.7} />
      </svg>
      <div style={{position: 'absolute', left: 290, top: 1150, width: 500, textAlign: 'center', transform: `scale(${badge})`, fontFamily: 'B8'}}>
        <div style={{fontSize: 70, color: GOLD, textShadow: OUT}}>★ ★</div>
        <div style={{fontSize: 70, color: '#fff', textShadow: OUT}}>general at 24</div>
      </div>
    </AbsoluteFill>
  );
};

const Crown: React.FC = () => {
  const f = useCurrentFrame();
  const c = interpolate(f, [200, 250], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Year y={210} at={0}>{f < 90 ? '1799 · coup' : '1804 · Notre-Dame'}</Year>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* cathedral silhouette */}
        <g opacity={interpolate(f, [80, 110], [0, 0.9], clamp)}>
          <rect x={200} y={420} width={220} height={560} fill="#4b4b6b" stroke={INK} strokeWidth={8} />
          <rect x={660} y={420} width={220} height={560} fill="#4b4b6b" stroke={INK} strokeWidth={8} />
          <rect x={420} y={560} width={240} height={420} fill="#5a5a7d" stroke={INK} strokeWidth={8} />
          <circle cx={540} cy={680} r={80} fill={PINK} opacity={0.6} stroke={INK} strokeWidth={8} />
        </g>
        <Nap x={540} y={1000} s={1.3} crown={c} mood={c > 0.9 ? 'proud' : 'wow'} />
      </svg>
      <Pill text="he crowned himself 👑" x={540} y={1300} at={230} bg={GOLD} color={INK} size={50} />
    </AbsoluteFill>
  );
};

const Empire: React.FC = () => {
  const f = useCurrentFrame();
  const spread = interpolate(f, [120, 240], [0, 1], {...clamp, easing: ease});
  const blobs: [number, number, number][] = [[540, 760, 130], [400, 700, 110], [680, 650, 120], [450, 900, 100], [700, 860, 115], [300, 820, 90], [600, 980, 95], [820, 760, 90]];
  return (
    <AbsoluteFill>
      <Year y={210} at={0}>{f < 120 ? '1805 · Austerlitz' : '1807 · empire'}</Year>
      {f < 120 && <Big y={420} size={130} at={10}>1 vs 👑👑</Big>}
      {f < 120 && <Pill text="beat two emperors at once" x={540} y={700} at={40} bg={RED} size={46} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}} opacity={f >= 120 ? 1 : 0}>
        <rect x={80} y={420} width={920} height={760} rx={40} fill={SEA} stroke={INK} strokeWidth={8} />
        {blobs.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={LAND} stroke={INK} strokeWidth={6} />)}
        {blobs.map(([x, y, r], i) => <circle key={'b' + i} cx={x} cy={y} r={r * interpolate(spread, [i / blobs.length, (i + 1) / blobs.length], [0, 1], clamp)} fill={BLUE} opacity={0.85} />)}
      </svg>
      {f >= 120 && <Pill text="most of Europe 🇪🇺" x={540} y={1260} at={200} bg={BLUE} size={48} />}
    </AbsoluteFill>
  );
};

const Code: React.FC = () => {
  const f = useCurrentFrame();
  const open = spring({frame: f - 20, fps: FPS, config: {damping: 12}});
  return (
    <AbsoluteFill>
      <Big y={150} size={86} at={0} color="#fff">his proudest work 📜</Big>
      <div style={{position: 'absolute', left: 290, top: 380, width: 500, height: 620, background: '#7a2e2e', border: `10px solid ${INK}`, borderRadius: 24, boxShadow: OUT, transform: `scale(${open}) rotate(-3deg)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'B8', color: GOLD}}>
        <div style={{fontSize: 60}}>CODE</div><div style={{fontSize: 60}}>CIVIL</div><div style={{fontSize: 44, marginTop: 30, color: CREAM}}>1804</div>
      </div>
      <Big y={1060} size={130} at={150} color={GOLD}><Count to={70} at={150} len={30} suffix="+" /></Big>
      <div style={{position: 'absolute', top: 1220, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 54, color: '#fff', textShadow: OUT, opacity: interpolate(f, [170, 185], [0, 1], clamp)}}>countries' laws shaped by it</div>
    </AbsoluteFill>
  );
};

const Russia: React.FC = () => {
  const f = useCurrentFrame();
  const drop = interpolate(f, [150, 300], [612, 112], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Year y={210} at={0}>1812 · Russia</Year>
      {Array.from({length: 60}).map((_, i) => {
        const x = random('x' + i) * 1080, sp = 2 + random('s' + i) * 4;
        const y = ((f * sp + random('y' + i) * 1900) % 1900) - 50;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 14, height: 14, borderRadius: 7, background: '#fff', opacity: interpolate(f, [100, 140], [0, 0.85], clamp)}} />;
      })}
      <div style={{position: 'absolute', left: 140, right: 140, top: 520, display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center'}}>
        {Array.from({length: 60}).map((_, i) => <div key={i} style={{width: 52, height: 52, borderRadius: 26, background: i < Math.round(drop / 612 * 60) ? BLUE : '#ffffff18', border: `4px solid ${INK}`}} />)}
      </div>
      <Big y={1000} size={130} at={20} color={drop < 300 ? RED : '#fff'}>{Math.round(drop)},000</Big>
      <div style={{position: 'absolute', top: 1160, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 50, color: '#fff', textShadow: OUT}}>{f < 200 ? 'marched in' : 'made it back'}</div>
      <Pill text="❄️ cold · hunger · disease" x={540} y={420} at={120} bg={SKY} color={INK} size={44} />
    </AbsoluteFill>
  );
};

const Elba: React.FC = () => {
  const f = useCurrentFrame();
  const sail = interpolate(f, [120, 220], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Year y={210} at={0}>{f < 120 ? '1814 · exiled to Elba' : '1815 · escape!'}</Year>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={60} y={400} width={960} height={760} rx={40} fill={SEA} stroke={INK} strokeWidth={8} />
        <path d="M 120 420 L 1000 420 L 1000 640 Q 600 700 120 600 Z" fill={LAND} stroke={INK} strokeWidth={8} />
        <text x={560} y={520} textAnchor="middle" fontFamily="B8" fontSize={52} fill="#fff">FRANCE</text>
        <ellipse cx={700} cy={1000} rx={110} ry={60} fill={LAND} stroke={INK} strokeWidth={8} />
        <text x={700} y={1100} textAnchor="middle" fontFamily="B8" fontSize={44} fill="#fff">Elba</text>
        <g transform={`translate(${interpolate(sail, [0, 1], [640, 420])} ${interpolate(sail, [0, 1], [960, 660])})`}>
          <path d="M -60 0 L 60 0 L 45 30 L -45 30 Z" fill="#8B5A3C" stroke={INK} strokeWidth={6} />
          <line x1={0} y1={0} x2={0} y2={-80} stroke={INK} strokeWidth={6} />
          <path d="M 0 -78 L 50 -25 L 0 -25 Z" fill="#fff" stroke={INK} strokeWidth={5} />
        </g>
      </svg>
      {f > 220 && <Big y={1180} size={110} at={225}>Paris in <Count to={20} at={225} len={25} /> days</Big>}
    </AbsoluteFill>
  );
};

const Waterloo: React.FC = () => {
  const f = useCurrentFrame();
  const far = f > 150;
  const zoom = interpolate(f, [150, 280], [1, 0.25], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Year y={210} at={0}>{far ? 'exile: Saint Helena' : 'June 1815 · Waterloo'}</Year>
      {!far && <Big y={440} size={150} at={5} color="#fff">~<Count to={100} at={5} len={40} /> days</Big>}
      {!far && <Pill text="lost at Waterloo ⚔️" x={540} y={800} at={70} bg={RED} size={52} />}
      {far && (
        <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
          <rect x={60} y={400} width={960} height={800} rx={40} fill={SEA} stroke={INK} strokeWidth={8} />
          <g transform={`translate(540 800) scale(${zoom})`}>
            <ellipse cx={0} cy={0} rx={160} ry={100} fill={LAND} stroke={INK} strokeWidth={10 / zoom} />
          </g>
          {zoom < 0.6 && <text x={540} y={900} textAnchor="middle" fontFamily="B8" fontSize={46} fill="#fff">middle of the South Atlantic</text>}
        </svg>
      )}
      {far && <Pill text="one of the most remote islands on Earth 🏝️" x={540} y={1280} at={230} bg={TEAL} size={36} />}
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  const loop = f > 130;
  return (
    <AbsoluteFill>
      <Year y={210} at={0}>{loop ? 'what outlived him' : '1821 · age 51'}</Year>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!loop && <Nap x={540} y={760} s={1.2} mood="sad" />}
        {loop && <>
          <rect x={120} y={420} width={380} height={520} rx={20} fill={CREAM} stroke={INK} strokeWidth={10} transform="rotate(-4 310 680)" />
          <Nap x={310} y={720} s={0.45} mood="wow" />
          <text x={310} y={900} textAnchor="middle" fontFamily="B8" fontSize={38} fill={INK}>the cartoon</text>
          <Nap x={780} y={700} s={1} />
          <text x={780} y={990} textAnchor="middle" fontFamily="B8" fontSize={44} fill="#fff">the real guy</text>
        </>}
      </svg>
      {f > 230 && <div style={{position: 'absolute', left: 90, right: 90, top: 1080, padding: 26, background: CREAM, border: `8px solid ${INK}`, borderRadius: 24, boxShadow: OUT, fontFamily: 'B8', fontSize: 40, color: INK, textAlign: 'center', opacity: interpolate(f, [230, 250], [0, 1], clamp)}}>“one cartoonist did more to bring me down than all the armies of Europe”</div>}
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: BLUE}, born: {C: Born, hue: TEAL}, toulon: {C: Toulon, hue: RED}, crown: {C: Crown, hue: GOLD},
  empire: {C: Empire, hue: BLUE}, code: {C: Code, hue: '#7a2e2e'}, russia: {C: Russia, hue: SKY}, elba: {C: Elba, hue: TEAL},
  waterloo: {C: Waterloo, hue: RED}, end: {C: End, hue: '#5b6cff'}, cta: {C: CTA, hue: PINK},
};
