import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, RED, CREAM, clamp, ease, layout, Pill, SceneMap} from '../../kit';
import timing from './timing.json';

// Things Explained format: "you" are the rookie lineworker, Gus is the mentor with the hammock gag.
// Pictures are drawn in code (poles, wire, trees, sky) with the channel's toy characters as cut-outs in public/powerline/.
// Physics: horizontal pull H = w*S^2 / (8*D) (USDA RUS Bulletin 1724E-152), so half the sag = double the pull.
export const title = 'why power lines droop';
export const segs = timing;

const ORG = '#FF8A3D';
const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});

/* ---------- the world: sky, ground, two poles, one wire, one tree ---------- */

type Sky = 'day' | 'night' | 'hot' | 'dark';
const SKIES: Record<Sky, [string, string]> = {day: ['#7EC8F2', '#D8F0FF'], night: ['#16224A', '#3B4F8C'], hot: ['#FF9F43', '#FFE29A'], dark: ['#0B0F22', '#1B2242']};

const PX = [150, 930], TOPY = 720, TREE_TOP = 1090;

/** Wire as a parabola with midpoint sag `sag` px (a hanging wire is close to a parabola when sag is small). */
const wirePath = (sag: number, tilt = 0) => {
  const x0 = PX[0] + tilt, x1 = PX[1] - tilt, mx = (x0 + x1) / 2;
  return `M ${x0} ${TOPY} Q ${mx} ${TOPY + 2 * sag} ${x1} ${TOPY}`;
};

const Pole: React.FC<{x: number; tilt?: number; glow?: number}> = ({x, tilt = 0, glow = 0}) => (
  <g transform={`rotate(${tilt} ${x} 1330)`}>
    <rect x={x - 22} y={660} width={44} height={680} rx={12} fill="#8B5A2B" stroke={INK} strokeWidth={6} />
    <rect x={x - 110} y={690} width={220} height={30} rx={10} fill="#A0703F" stroke={INK} strokeWidth={6} />
    {[-80, 80].map((d) => <circle key={d} cx={x + d} cy={712} r={15} fill={glow > 0.5 ? RED : '#7FD1C7'} stroke={INK} strokeWidth={5} />)}
  </g>
);

const Tree: React.FC<{top?: number; trimmed?: boolean}> = ({top = TREE_TOP, trimmed}) => (
  <g>
    <rect x={515} y={top + 120} width={50} height={1330 - top - 120} fill="#7A4A22" stroke={INK} strokeWidth={6} />
    {trimmed ? (
      <ellipse cx={540} cy={top + 150} rx={150} ry={80} fill="#3DAE5C" stroke={INK} strokeWidth={6} />
    ) : (
      <>
        <circle cx={460} cy={top + 120} r={90} fill="#3DAE5C" stroke={INK} strokeWidth={6} />
        <circle cx={620} cy={top + 120} r={90} fill="#3DAE5C" stroke={INK} strokeWidth={6} />
        <circle cx={540} cy={top + 70} r={100} fill="#4CC36B" stroke={INK} strokeWidth={6} />
      </>
    )}
  </g>
);

const World: React.FC<{sag: number; sky?: Sky; wire?: string; tilt?: number; tree?: boolean; trimmed?: boolean; treeTop?: number; ghost?: React.ReactNode; children?: React.ReactNode; shake?: number}> = ({sag, sky = 'day', wire = INK, tilt = 0, tree = true, trimmed, treeTop, ghost, children, shake = 0}) => {
  const f = useCurrentFrame();
  const [a, b] = SKIES[sky];
  const sx = shake ? Math.sin(f * 2.3) * shake : 0;
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${a} 0%, ${b} 70%)`, transform: `translateX(${sx}px)`}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {sky === 'hot' && <circle cx={860} cy={480} r={90} fill="#FFF3B0" stroke={ORG} strokeWidth={10} />}
        {sky === 'night' && [80, 260, 420, 700, 980].map((x, i) => <circle key={x} cx={x} cy={420 + (i % 2) * 60} r={5} fill="#fff" />)}
        <rect x={0} y={1330} width={1080} height={590} fill={sky === 'dark' || sky === 'night' ? '#26402E' : '#6CC46A'} />
        <rect x={0} y={1330} width={1080} height={14} fill={INK} />
        {tree && <Tree top={treeTop} trimmed={trimmed} />}
        <Pole x={PX[0]} tilt={tilt} />
        <Pole x={PX[1]} tilt={-tilt} />
        {ghost}
        <path d={wirePath(sag, tilt * 10)} fill="none" stroke={wire} strokeWidth={10} strokeLinecap="round" />
      </svg>
      {children}
    </AbsoluteFill>
  );
};

/** Toy character cut-out standing on the ground. */
const Toy: React.FC<{who: 'you' | 'gus'; x: number; h?: number; at?: number; bottom?: number; flip?: boolean; rot?: number}> = ({who, x, h = 520, at = 0, bottom = 1420, flip, rot = 0}) => {
  const f = useCurrentFrame();
  const s = f < at ? 0 : sp(f, at, 12);
  const bob = Math.sin(f / 9) * 4;
  return (
    <Img src={staticFile(`powerline/${who}.png`)} style={{position: 'absolute', left: x, top: bottom - h + bob, height: h, transformOrigin: '50% 100%', transform: `scale(${flip ? -s : s}, ${s}) rotate(${rot}deg)`, filter: 'drop-shadow(0 10px 0 rgba(20,20,43,0.35))'}} />
  );
};

/** Rookie reaction face in a round badge. */
const Face: React.FC<{name: string; x: number; y: number; size?: number; at?: number}> = ({name, x, y, size = 300, at = 0}) => {
  const f = useCurrentFrame();
  const s = f < at ? 0 : sp(f, at, 10);
  return (
    <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: '50%', background: CREAM, border: `8px solid ${INK}`, overflow: 'hidden', transform: `scale(${s})`, boxShadow: `0 10px 0 ${INK}`}}>
      <Img src={staticFile(`powerline/face-${name}.png`)} style={{position: 'absolute', left: '50%', top: 10, height: size * 1.05, transform: 'translateX(-50%)'}} />
    </div>
  );
};

const Big: React.FC<{text: string; at: number; y: number; color?: string; size?: number}> = ({text, at, y, color = YEL, size = 160}) => {
  const f = useCurrentFrame();
  return f < at ? null : (
    <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, transform: `scale(${sp(f, at, 9)})`, textShadow: `0 10px 0 ${INK}, 6px 6px 0 ${INK}, -6px 6px 0 ${INK}`}}>{text}</div>
  );
};

const SagTag: React.FC<{sag: number}> = ({sag}) => (
  <svg width={1080} height={1920} style={{position: 'absolute'}}>
    <line x1={540} y1={TOPY} x2={540} y2={TOPY + sag} stroke={PINK} strokeWidth={6} strokeDasharray="14 10" />
    <line x1={500} y1={TOPY} x2={580} y2={TOPY} stroke={PINK} strokeWidth={6} />
  </svg>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <World sag={180}>
      <SagTag sag={180 * lerp(f, 20, 60, 0, 1)} />
      <Pill text="DAY 1 · LINE CREW" x={540} y={450} at={4} bg={PINK} />
      <Toy who="you" x={40} at={0} />
    </World>
  );
};

const Gus: React.FC = () => (
  <World sag={180}>
    <Toy who="gus" x={640} h={560} at={0} />
    <Pill text="30 YEARS ON POLES" x={540} y={450} at={20} bg={INK} />
    <Pill text="RULE: never pull a wire tight" x={540} y={560} at={150} bg={RED} size={42} />
  </World>
);

const Job: React.FC = () => (
  <World sag={180}>
    <Toy who="you" x={40} />
    <Pill text="NEW LINE: pole to pole" x={540} y={450} at={10} bg={TEAL} />
    <Pill text="INSPECTION: MONDAY" x={540} y={560} at={95} bg={INK} />
  </World>
);

const Instinct: React.FC = () => {
  const f = useCurrentFrame();
  const g = lerp(f, 60, 100, 0, 1);
  return (
    <World sag={180} ghost={<line x1={PX[0]} y1={TOPY} x2={PX[1]} y2={TOPY} stroke={YEL} strokeWidth={10} strokeDasharray="22 16" opacity={g} />}>
      <Pill text="sloppy?" x={540} y={1000} at={20} bg={ORG} />
      <Pill text="tight + straight = higher?" x={540} y={450} at={70} bg={TEAL} size={42} />
      <Face name="think" x={830} y={1250} at={8} size={280} />
    </World>
  );
};

const Crank: React.FC = () => {
  const f = useCurrentFrame();
  const sag = lerp(f, 10, 95, 180, 40);
  return (
    <World sag={sag} wire={sag < 60 ? RED : INK}>
      <SagTag sag={sag} />
      <Toy who="you" x={20} h={480} rot={Math.sin(f / 2) * (f < 95 ? 3 : 0)} />
      <Pill text="CRANK IT TIGHT" x={540} y={450} at={4} bg={RED} />
      <Big text="TWANG!" at={92} y={900} color="#fff" size={130} />
    </World>
  );
};

/** Code diagram: same wire, half the sag, double the pull. */
const Math_: React.FC = () => {
  const f = useCurrentFrame();
  const panel = (y: number, sag: number, pull: string, col: string, at: number, label: string) => {
    const s = f < at ? 0 : sp(f, at, 12);
    return (
      <div style={{position: 'absolute', left: 60, right: 60, top: y, height: 380, background: CREAM, border: `6px solid ${INK}`, borderRadius: 34, boxShadow: `0 10px 0 ${INK}`, transform: `scale(${s})`}}>
        <svg width={960} height={380} style={{position: 'absolute'}}>
          <rect x={60} y={60} width={24} height={300} fill="#8B5A2B" stroke={INK} strokeWidth={5} />
          <rect x={556} y={60} width={24} height={300} fill="#8B5A2B" stroke={INK} strokeWidth={5} />
          <path d={`M 72 80 Q 320 ${80 + 2 * sag} 568 80`} fill="none" stroke={col} strokeWidth={9} />
          <line x1={320} y1={80} x2={320} y2={80 + sag} stroke={PINK} strokeWidth={5} strokeDasharray="10 8" />
        </svg>
        <div style={{position: 'absolute', left: 620, top: 60, fontFamily: 'B6', fontSize: 40, color: INK}}>{label}</div>
        <div style={{position: 'absolute', left: 620, top: 140, fontFamily: 'B8', fontSize: 120, color: col}}>{pull}</div>
        <div style={{position: 'absolute', left: 620, top: 290, fontFamily: 'B6', fontSize: 36, color: INK}}>pull on poles</div>
      </div>
    );
  };
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, #2A3366, #4A5BA8)`}}>
      {panel(380, 120, '1×', TEAL, 40, 'droop: 1')}
      {panel(820, 60, '2×', RED, 150, 'droop: ½')}
      <Pill text="half the droop = double the pull" x={540} y={1300} at={170} bg={YEL} color={INK} size={44} />
    </AbsoluteFill>
  );
};

const Snow: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      {Array.from({length: 40}, (_, i) => {
        const x = (i * 263) % 1080, y = ((i * 149 + f * (4 + (i % 3))) % 1500) + 300;
        return <circle key={i} cx={x + Math.sin((f + i * 10) / 20) * 20} cy={y} r={6 + (i % 3) * 2} fill="#fff" opacity={0.85} />;
      })}
    </svg>
  );
};

const Cold: React.FC = () => {
  const f = useCurrentFrame();
  const sag = lerp(f, 60, 200, 40, 16);
  return (
    <World sag={sag} sky="night" wire={RED}>
      <Snow />
      <Pill text="SUNDAY NIGHT · COLD SNAP" x={540} y={450} at={4} bg="#3B5BDB" size={42} />
      <Big text="METAL SHRINKS" at={70} y={880} color="#BFE6FF" size={110} />
      <Pill text="no slack → pulls harder" x={540} y={1180} at={150} bg={RED} />
    </World>
  );
};

const Pole_: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = lerp(f, 10, 120, 0, 3.5);
  return (
    <World sag={14} sky="night" wire={RED} tilt={tilt} shake={f % 40 < 8 ? 3 : 0}>
      <Pill text="CLAMPS GROANING" x={540} y={450} at={10} bg={RED} />
      <Pill text="load poles weren't built for" x={540} y={560} at={80} bg={INK} size={40} />
      <Face name="shocked" x={540} y={1180} at={30} size={300} />
    </World>
  );
};

const Loose: React.FC = () => {
  const f = useCurrentFrame();
  const sag = lerp(f, 15, 100, 16, 270);
  return (
    <World sag={sag}>
      <SagTag sag={sag} />
      <Toy who="gus" x={680} h={480} at={0} />
      <Pill text="Gus lets it back out" x={540} y={450} at={6} bg={TEAL} />
      <Pill text="REALLY loose?" x={540} y={560} at={95} bg={ORG} />
    </World>
  );
};

const Summer: React.FC = () => {
  const f = useCurrentFrame();
  const sag = lerp(f, 30, 220, 255, 300);
  return (
    <World sag={sag} sky="hot">
      <Pill text="HEAT = LONGER WIRE" x={540} y={450} at={6} bg={ORG} />
      <Pill text="+ current for A/C" x={540} y={560} at={120} bg={RED} />
      {f > 120 && [140, 940].map((x) => (
        <div key={x} style={{position: 'absolute', left: x - 70, top: 1220, width: 140, height: 110, background: '#E9EEF2', border: `6px solid ${INK}`, borderRadius: 16, transform: `scale(${sp(f, 120)})`}}>
          <div style={{margin: 16, height: 66, borderRadius: '50%', border: `6px solid ${INK}`, transform: `rotate(${f * 20}deg)`, background: `repeating-conic-gradient(${INK} 0 20deg, #E9EEF2 20deg 60deg)`}} />
        </div>
      ))}
    </World>
  );
};

const Blackout: React.FC = () => {
  const f = useCurrentFrame();
  const hit = 150;
  const sag = lerp(f, 0, hit, 300, 345);
  const flash = f > hit && f < hit + 10 ? 1 - (f - hit) / 10 : 0;
  const dark = lerp(f, hit + 8, hit + 30, 0, 1);
  return (
    <AbsoluteFill>
      <World sag={sag} sky={dark > 0.5 ? 'dark' : 'hot'} />
      <AbsoluteFill style={{background: '#000', opacity: dark * 0.45}} />
      {f > hit && f < hit + 30 && (
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={540} y1={1065} x2={540 + Math.cos(i + f) * 120} y2={1065 + Math.sin(i * 2 + f) * 120} stroke={YEL} strokeWidth={8} />)}
        </svg>
      )}
      <AbsoluteFill style={{background: '#fff', opacity: flash}} />
      <Pill text="AUG 14, 2003 · OHIO" x={540} y={450} at={6} bg={INK} />
      <Pill text="sagging lines + untrimmed trees" x={540} y={560} at={90} bg={RED} size={40} />
      <Big text="50 MILLION" at={245} y={700} color={YEL} size={130} />
      <Pill text="people lost power" x={540} y={900} at={258} bg={INK} />
    </AbsoluteFill>
  );
};

const Stuck: React.FC = () => {
  const f = useCurrentFrame();
  const half = (y: number, sag: number, label: string, col: string, at: number, sky: string) => (
    <div style={{position: 'absolute', left: 50, right: 50, top: y, height: 400, background: sky, border: `6px solid ${INK}`, borderRadius: 34, overflow: 'hidden', transform: `scale(${f < at ? 0 : sp(f, at, 12)})`}}>
      <svg width={980} height={400} style={{position: 'absolute'}}>
        <rect x={80} y={60} width={26} height={340} fill="#8B5A2B" stroke={INK} strokeWidth={5} />
        <rect x={874} y={60} width={26} height={340} fill="#8B5A2B" stroke={INK} strokeWidth={5} />
        <circle cx={490} cy={360} r={90} fill="#4CC36B" stroke={INK} strokeWidth={5} />
        <path d={`M 93 80 Q 490 ${80 + 2 * sag} 887 80`} fill="none" stroke={col} strokeWidth={9} />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 20, textAlign: 'center', fontFamily: 'B8', fontSize: 52, color: '#fff', textShadow: `0 5px 0 ${INK}`}}>{label}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{background: '#2A3366'}}>
      {half(380, 8, 'TOO TIGHT → cold pulls it apart', RED, 4, '#3B4F8C')}
      {half(820, 185, 'TOO LOOSE → heat drops it in trees', ORG, 70, '#FFB86B')}
      <Face name="sweat" x={540} y={1300} at={110} size={200} />
    </AbsoluteFill>
  );
};

/** Gus's hammock between two trees: pulling it flat makes the ropes pull hard (same physics as the wire). */
const HammockArt: React.FC<{sag: number; pull?: number; gus?: boolean}> = ({sag, pull = 0, gus = true}) => {
  const f = useCurrentFrame();
  const y0 = 900;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {[110, 970].map((x) => (
          <g key={x}>
            <rect x={x - 28} y={700} width={56} height={640} fill="#7A4A22" stroke={INK} strokeWidth={6} />
            <circle cx={x} cy={650} r={130} fill="#3DAE5C" stroke={INK} strokeWidth={6} />
          </g>
        ))}
        <path d={`M 140 ${y0} Q 540 ${y0 + 2 * sag} 940 ${y0}`} fill="none" stroke="#E0533D" strokeWidth={34} strokeLinecap="round" />
        <path d={`M 140 ${y0} Q 540 ${y0 + 2 * sag} 940 ${y0}`} fill="none" stroke={INK} strokeWidth={6} strokeDasharray="30 20" />
        {pull > 0 && [[140, -1], [940, 1]].map(([x, d]) => (
          <line key={x} x1={x} y1={y0} x2={x + d * 140 * pull} y2={y0 - 20 * pull} stroke={RED} strokeWidth={18} strokeLinecap="round" markerEnd="" />
        ))}
      </svg>
      {gus && <Img src={staticFile('powerline/gus.png')} style={{position: 'absolute', left: 420, top: y0 + sag - 330, height: 380, transform: `rotate(${-72 + Math.sin(f / 12) * 4}deg)`, transformOrigin: '50% 60%'}} />}
    </>
  );
};

const Hammock: React.FC = () => {
  const f = useCurrentFrame();
  const sag = lerp(f, 30, 140, 170, 70);
  const pull = lerp(f, 30, 140, 0.2, 1);
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, #7EC8F2, #D8F0FF)`}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1330, bottom: 0, background: '#6CC46A', borderTop: `14px solid ${INK}`}} />
      <HammockArt sag={sag} pull={pull} />
      <Toy who="you" x={40} h={380} at={0} rot={Math.sin(f / 3) * 2} />
      <Pill text="LUNCH" x={540} y={450} at={4} bg={PINK} />
      <Pill text="flatter = ropes pull harder" x={540} y={560} at={110} bg={RED} size={42} />
    </AbsoluteFill>
  );
};

const Eureka: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, #FFF3B0, ${YEL})`}}>
    <Face name="idea" x={540} y={820} at={0} size={460} />
    <Pill text="SAME PHYSICS!" x={540} y={1200} at={20} bg={INK} size={60} />
  </AbsoluteFill>
);

const Answer: React.FC = () => {
  const f = useCurrentFrame();
  const g1 = lerp(f, 40, 70, 0, 1), g2 = lerp(f, 120, 150, 0, 1);
  return (
    <World sag={170} trimmed={f > 200} treeTop={f > 200 ? 1150 : TREE_TOP} ghost={
      <>
        <path d={wirePath(110)} fill="none" stroke="#5AA9FF" strokeWidth={9} strokeDasharray="20 14" opacity={g1} />
        <path d={wirePath(250)} fill="none" stroke={ORG} strokeWidth={9} strokeDasharray="20 14" opacity={g2} />
      </>
    }>
      <Pill text="PICK THE DROOP ON PURPOSE" x={540} y={450} at={4} bg={TEAL} size={42} />
      <Pill text="coldest night: still slack" x={540} y={560} at={45} bg="#3B5BDB" size={38} />
      <Pill text="hottest day: still high" x={540} y={650} at={125} bg={ORG} size={38} />
      <Pill text="+ trim the trees" x={540} y={1250} at={205} bg="#2F9E44" size={40} />
    </World>
  );
};

const Payoff: React.FC = () => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, #7EC8F2, #D8F0FF)`}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1330, bottom: 0, background: '#6CC46A', borderTop: `14px solid ${INK}`}} />
    <HammockArt sag={170} />
    <Pill text="Loose is strong, rookie." x={540} y={470} at={40} bg={PINK} size={52} />
  </AbsoluteFill>
);

/** Two-part contrast ending: top = tight wire fighting the cold, bottom = droopy wire riding it out. */
const End: React.FC = () => {
  const f = useCurrentFrame();
  const segsT = timing as {dur: number}[];
  const askAt = Math.max(0, Math.round((segsT[segsT.length - 1].dur - 2.2) * FPS));
  const half = (top: number, sag: number, label: string, col: string, at: number, sky: string) => (
    <div style={{position: 'absolute', left: 0, right: 0, top, height: 440, background: sky, borderBottom: `8px solid ${INK}`, overflow: 'hidden'}}>
      <svg width={1080} height={440} style={{position: 'absolute'}}>
        <rect x={130} y={110} width={36} height={340} fill="#8B5A2B" stroke={INK} strokeWidth={6} />
        <rect x={914} y={110} width={36} height={340} fill="#8B5A2B" stroke={INK} strokeWidth={6} />
        <path d={`M 148 140 Q 540 ${140 + 2 * sag} 932 140`} fill="none" stroke={col} strokeWidth={11} />
      </svg>
      <div style={{position: 'absolute', left: 540, top: 330, transform: `translate(-50%,0) scale(${f < at ? 0 : sp(f, at, 10)})`, background: col, color: '#fff', fontFamily: 'B8', fontSize: 54, padding: '10px 34px', borderRadius: 999, boxShadow: `0 8px 0 ${INK}`, whiteSpace: 'nowrap'}}>{label}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{background: '#2A3366'}}>
      <div style={{position: 'absolute', top: 360, left: 0, right: 0}}>{half(0, 6 + Math.sin(f / 2) * 2, 'TIGHT = fights the weather', RED, 6, '#3B4F8C')}</div>
      <div style={{position: 'absolute', top: 830, left: 0, right: 0}}>{half(0, 110 + Math.sin(f / 15) * 8, 'DROOPY = rides it out', TEAL, 60, '#7EC8F2')}</div>
      <Pill text="Would you have cranked it tight?" x={540} y={1350} at={askAt} bg={PINK} size={44} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {hue: YEL, C: Hook},
  gus: {hue: YEL, C: Gus},
  job: {hue: TEAL, C: Job},
  instinct: {hue: TEAL, C: Instinct},
  crank: {hue: RED, C: Crank},
  math: {hue: RED, C: Math_},
  cold: {hue: '#3B5BDB', C: Cold},
  pole: {hue: RED, C: Pole_},
  loose: {hue: TEAL, C: Loose},
  summer: {hue: ORG, C: Summer},
  blackout: {hue: RED, C: Blackout},
  stuck: {hue: ORG, C: Stuck},
  hammock: {hue: YEL, C: Hammock},
  eureka: {hue: YEL, C: Eureka},
  answer: {hue: TEAL, C: Answer},
  payoff: {hue: PINK, C: Payoff},
  end: {hue: PINK, C: End},
};

/* ---------- pinned overlay: WHY title on top + wire-pull meter (HUD) ---------- */

const PULL: Record<string, number> = {hook: 0.35, gus: 0.35, job: 0.35, instinct: 0.35, crank: 0.75, math: 0.75, cold: 0.97, pole: 0.97, loose: 0.15, summer: 0.1, blackout: 0.1, stuck: 0.5, hammock: 0.9, eureka: 0.5, answer: 0.45, payoff: 0.4, end: 0.45};

export const Overlay: React.FC = () => {
  const f = useCurrentFrame();
  const {starts, lens} = layout(timing);
  let i = starts.findIndex((s, k) => f >= s && f < s + lens[k]);
  if (i < 0) i = f < starts[0] ? 0 : starts.length - 1;
  const id = timing[i].id, prev = i > 0 ? timing[i - 1].id : id;
  const v = interpolate(f - starts[i], [0, 25], [PULL[prev], PULL[id]], {...clamp, easing: ease});
  const col = v > 0.7 ? RED : v > 0.4 ? ORG : TEAL;
  return (
    <>
      <div style={{position: 'absolute', top: 80, left: 40, right: 40, textAlign: 'center', fontFamily: 'B8', fontSize: 70, lineHeight: 1.05, color: '#fff', textShadow: `0 6px 0 ${INK}, 4px 4px 0 ${INK}, -4px 4px 0 ${INK}`}}>
        WHY DO POWER LINES <span style={{color: YEL}}>DROOP?</span>
      </div>
      <div style={{position: 'absolute', top: 250, right: 50, width: 300, background: CREAM, border: `5px solid ${INK}`, borderRadius: 22, padding: '10px 16px', boxShadow: `0 6px 0 ${INK}`}}>
        <div style={{fontFamily: 'B8', fontSize: 30, color: INK, display: 'flex', justifyContent: 'space-between'}}><span>WIRE PULL</span><span style={{color: col}}>{Math.round(v * 100)}%</span></div>
        <div style={{marginTop: 6, height: 22, background: '#ddd', borderRadius: 11, border: `3px solid ${INK}`, overflow: 'hidden'}}>
          <div style={{width: `${v * 100}%`, height: '100%', background: col}} />
        </div>
      </div>
    </>
  );
};
