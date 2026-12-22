import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, RED, SKY, clamp, ease, Slam, Pill, Huh, SceneMap} from '../../kit';
import timing from './timing.json';

// Simply Weird classic (2M): do goldfish really have a 3-second memory? Sources (research.md): Live Science (Culum Brown,
// Macquarie: myth says 2, 3 or 10 s; good memory known since the 1950s-60s; red paddle = food kept after the experiment;
// fed on one side, they go there at feeding time without food; memories last days, weeks, months or years; can live 20
// years), ScienceBlog (1994 Plymouth: 8 goldfish, lever, reward limited to one hour a day, pressing concentrated around
// that hour; odour discrimination kept at least 3 months). Flat drawings, no SVG blur filters.
export const title = 'do goldfish really have a 3-second memory?';
export const segs = timing;

const WATER = '#5EC8F2', WATER2 = '#2E8FCB', GOLD = '#FF8A1F', GOLD2 = '#E0600A', GRAVEL = '#C9A27A';
const sp = (f: number, at: number, d = 11) => spring({frame: f - at, fps: FPS, config: {damping: d}});
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});
const lab = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 5px 0 ${INK}`, whiteSpace: 'nowrap'});

const Bg: React.FC<{c1: string; c2: string; children?: React.ReactNode}> = ({c1, c2, children}) => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${c1}, ${c2})`}}>{children}</AbsoluteFill>
);

/* Tank: glass box x 120..960, water from WT to WB, gravel at the bottom. */
const TX0 = 120, TX1 = 960, WT = 560, WB = 1240;
const Tank: React.FC<{children?: React.ReactNode; top?: React.ReactNode}> = ({children, top}) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <rect x={TX0} y={WT - 90} width={TX1 - TX0} height={WB - WT + 120} rx={18} fill="rgba(255,255,255,0.18)" stroke={INK} strokeWidth={8} />
      <rect x={TX0 + 6} y={WT} width={TX1 - TX0 - 12} height={WB - WT} fill={WATER} />
      <rect x={TX0 + 6} y={WT + (WB - WT) * 0.55} width={TX1 - TX0 - 12} height={(WB - WT) * 0.45} fill={WATER2} opacity={0.35} />
      <path d={`M ${TX0 + 6} ${WT} ${Array.from({length: 15}, (_, i) => `Q ${TX0 + 30 + i * 56} ${WT + Math.sin(f / 8 + i) * 6} ${TX0 + 58 + i * 56} ${WT}`).join(' ')}`} fill="none" stroke="#fff" strokeWidth={5} opacity={0.8} />
      {Array.from({length: 22}, (_, i) => <circle key={i} cx={TX0 + 30 + i * 38} cy={WB - 18 - (i % 3) * 8} r={18 + (i % 4) * 4} fill={i % 2 ? GRAVEL : '#A9835E'} stroke={INK} strokeWidth={3} />)}
      {Array.from({length: 6}, (_, i) => {
        const t = ((f * 1.5 + i * 37) % 200) / 200;
        return <circle key={'b' + i} cx={TX0 + 80 + i * 140 + Math.sin(f / 10 + i) * 8} cy={WB - 60 - t * (WB - WT - 80)} r={6 + (i % 3) * 3} fill="none" stroke="#fff" strokeWidth={3} opacity={1 - t} />;
      })}
      {top}
      {children}
    </svg>
  );
};

/** Goldfish facing right (dir 1) or left (-1); wobble tail. */
const Fish: React.FC<{x: number; y: number; s?: number; dir?: number}> = ({x, y, s = 1, dir = 1}) => {
  const f = useCurrentFrame();
  const wag = Math.sin(f / 3 + x) * 10;
  return (
    <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <path d={`M -70 0 L -130 ${-40 + wag} L -118 0 L -130 ${40 + wag} Z`} fill={GOLD2} />
      <path d="M -10 -46 Q 10 -80 40 -50 Z" fill={GOLD2} />
      <ellipse cx={0} cy={0} rx={80} ry={50} fill={GOLD} />
      <path d="M 10 30 Q 0 60 -20 40 Z" fill={GOLD2} />
      <circle cx={44} cy={-12} r={13} fill="#fff" />
      <circle cx={48} cy={-12} r={6} fill={INK} stroke="none" />
      <path d="M 72 10 Q 78 14 72 18" fill="none" strokeWidth={4} />
    </g>
  );
};

/** Pellet that falls from y0 to the water surface quickly, then sinks slowly. */
const pelletY = (f: number, at: number, y0: number, stop: number) => {
  const t = f - at;
  if (t < 0) return -999;
  const fall = y0 + 0.9 * t * t;
  if (fall < WT) return fall;
  const tw = t - Math.sqrt((WT - y0) / 0.9);
  return Math.min(stop, WT + tw * 3);
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#FF7AA2" c2="#E03C6E">
      <Tank>
        <Fish x={lerp(f, 0, 90, 300, 560)} y={900 + Math.sin(f / 12) * 20} s={1.4} />
      </Tank>
      <Slam words={['3', 'SECONDS?']} at={6} size={150} y={180} />
      <Huh mood="curious" x={900} y={1272} h={190} at={20} />
    </Bg>
  );
};

const Myth: React.FC = () => {
  const items = [{t: '3 s', at: 20}, {t: '2 s', at: 52}, {t: '10 s', at: 84}];
  return (
    <Bg c1="#2B2D4F" c2="#1A1B33">
      {items.map((it, i) => <Pill key={i} text={it.t} x={270 + i * 270} y={760} at={it.at} bg={[PINK, ORG, TEAL][i]} color={i === 2 ? INK : '#fff'} size={72} />)}
      <Pill text="always short" x={540} y={1060} at={110} bg={CREAM} color={INK} size={60} />
      <Huh mood="thinking" x={540} y={1150} h={250} at={10} />
    </Bg>
  );
};

/** Lever hanging into the water from a feeder on the rim; press 0..1 tilts it. */
const Lever: React.FC<{x: number; press: number}> = ({x, press}) => (
  <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <rect x={x - 60} y={WT - 170} width={120} height={90} rx={14} fill="#9AA4B5" />
    <text x={x} y={WT - 112} fontFamily="B8" fontSize={30} textAnchor="middle" fill={INK} stroke="none">FOOD</text>
    <g transform={`rotate(${press * 14} ${x} ${WT - 80})`}>
      <rect x={x - 8} y={WT - 80} width={16} height={260} fill="#6B7385" />
      <rect x={x - 26} y={WT + 170} width={52} height={40} rx={10} fill={YEL} />
    </g>
  </g>
);

const LeverScene: React.FC = () => {
  const f = useCurrentFrame();
  const fx = lerp(f, 60, 130, 330, 560);
  const press = f > 130 && f < 150 ? 1 : 0;
  const py = pelletY(f, 150, WT - 80, WB - 40);
  return (
    <Bg c1="#7FD0FF" c2="#3E9BE0">
      <Tank top={<Lever x={660} press={press} />}>
        <Fish x={fx} y={760} s={1.1} />
        {py > 0 && <circle cx={680} cy={py} r={12} fill="#8B5A2B" stroke={INK} strokeWidth={4} />}
      </Tank>
      <Pill text="1994 · PLYMOUTH" x={540} y={220} at={6} bg={INK} size={56} />
      <Pill text="8 goldfish" x={540} y={320} at={40} bg={ORG} size={48} />
    </Bg>
  );
};

/** One day as 24 bars; presses pile up around the one food hour (hour 10). */
const Hour: React.FC = () => {
  const f = useCurrentFrame();
  const grow = lerp(f, 70, 170, 0, 1);
  return (
    <Bg c1="#FFE7A8" c2="#FFC65C">
      <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', ...lab(64)}}>FOOD: 1 HOUR A DAY</div>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <rect x={60 + 10 * 39} y={560} width={39} height={620} fill={TEAL} opacity={sp(f, 20, 12) * 0.5} />
        {Array.from({length: 24}, (_, h) => {
          const d = Math.abs(h - 10);
          const v = d === 0 ? 1 : d === 1 ? 0.55 : d === 2 ? 0.22 : 0.05 + ((h * 7) % 3) * 0.02;
          const ht = 560 * v * grow;
          return <rect key={h} x={66 + h * 39} y={1180 - ht} width={28} height={ht} fill={d <= 1 ? ORG : '#B88A5A'} stroke={INK} strokeWidth={4} />;
        })}
        <line x1={50} y1={1180} x2={1030} y2={1180} stroke={INK} strokeWidth={8} />
        <text x={60} y={1240} fontFamily="B8" fontSize={36} fill={INK}>MIDNIGHT</text>
        <text x={1020} y={1240} fontFamily="B8" fontSize={36} fill={INK} textAnchor="end">MIDNIGHT</text>
        {f > 150 && <text x={66 + 10 * 39 + 14} y={520} fontFamily="B8" fontSize={42} fill={INK} textAnchor="middle">LEVER PRESSES</text>}
      </svg>
    </Bg>
  );
};

const Schedule: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#2EC4B6" c2="#127A72">
      <div style={{position: 'absolute', left: 190, top: 420, width: 700, height: 560, background: CREAM, border: `8px solid ${INK}`, borderRadius: 26, boxShadow: `0 12px 0 ${INK}`}}>
        <div style={{height: 110, background: RED, borderBottom: `8px solid ${INK}`, borderRadius: '18px 18px 0 0', ...lab(60), textAlign: 'center', lineHeight: '110px'}}>FISH SCHEDULE</div>
        {['MON', 'TUE', 'WED', 'THU'].map((d, i) => (
          <div key={d} style={{position: 'absolute', left: 50, top: 150 + i * 95, ...lab(46, INK), textShadow: 'none'}}>{d} · 10:00</div>
        ))}
      </div>
      {f > 100 && <div style={{position: 'absolute', left: 300, top: 640, transform: `rotate(-12deg) scale(${sp(f, 100, 8)})`, border: `10px solid ${TEAL}`, borderRadius: 20, padding: '8px 30px', ...lab(80, TEAL), background: '#fff'}}>KEPT IT</div>}
      <Huh mood="shocked" x={540} y={1060} h={260} at={30} />
    </Bg>
  );
};

const Smell: React.FC = () => {
  const f = useCurrentFrame();
  const later = f > 110;
  return (
    <Bg c1="#B57BFF" c2="#7A3FD1">
      <Tank>
        {[[300, '#FF9BD0'], [780, '#9BFFB0']].map(([x, c], i) => (
          <g key={i}>
            {Array.from({length: 5}, (_, k) => <circle key={k} cx={(x as number) + Math.sin(f / 9 + k) * 40} cy={640 + k * 60} r={26 + k * 6} fill={c as string} opacity={0.45} />)}
          </g>
        ))}
        <Fish x={later ? lerp(f, 120, 170, 540, 720) : lerp(f, 20, 80, 540, 330)} y={1000} s={1.1} dir={later ? 1 : -1} />
      </Tank>
      <Pill text="SMELL A vs SMELL B" x={540} y={300} at={6} bg={INK} size={52} />
      {later && <Pill text="3 MONTHS LATER: STILL KNOWS" x={540} y={1340} at={110} bg={YEL} color={INK} size={46} />}
    </Bg>
  );
};

const Paddle: React.FC = () => {
  const f = useCurrentFrame();
  const over = f > 130;
  const push = Math.floor(f / 30) % 2 === 0 && f % 30 < 10 ? 1 : 0;
  return (
    <Bg c1="#7FD0FF" c2="#3E9BE0">
      <Tank top={
        <g stroke={INK} strokeWidth={6}>
          {[[360, RED], [720, '#3A6BFF']].map(([x, c], i) => (
            <g key={i} transform={`rotate(${i === 0 ? push * 10 : 0} ${x} ${WT - 60})`}>
              <rect x={(x as number) - 8} y={WT - 60} width={16} height={240} fill="#6B7385" />
              <rect x={(x as number) - 60} y={WT + 160} width={120} height={90} rx={16} fill={c as string} />
            </g>
          ))}
        </g>
      }>
        <Fish x={290} y={WT + 262} s={1} dir={1} />
        {!over && f % 60 > 12 && f % 60 < 50 && <circle cx={380} cy={WT + 300 + (f % 60 - 12) * 6} r={11} fill="#8B5A2B" stroke={INK} strokeWidth={4} />}
      </Tank>
      <Pill text={over ? 'EXPERIMENT OVER. STILL RED.' : 'RED = FOOD · BLUE = NOTHING'} x={540} y={320} at={over ? 130 : 8} bg={over ? YEL : INK} color={over ? INK : '#fff'} size={46} />
    </Bg>
  );
};

const Side: React.FC = () => {
  const f = useCurrentFrame();
  const crowd = lerp(f, 40, 110, 0, 1);
  return (
    <Bg c1="#FF9E5E" c2="#E86A2A">
      <Tank>
        {[0, 1, 2].map((i) => <Fish key={i} x={lerp(crowd, 0, 1, 620 + i * 90, 260 + i * 40)} y={760 + i * 140} s={0.85} dir={crowd > 0.1 ? -1 : 1} />)}
      </Tank>
      <Pill text="DINNER TIME · NO FOOD" x={540} y={320} at={10} bg={INK} size={50} />
      {f > 100 && <Pill text="they still show up" x={540} y={1340} at={100} bg={CREAM} color={INK} size={48} />}
    </Bg>
  );
};

const Years: React.FC = () => {
  const f = useCurrentFrame();
  const steps = ['DAYS', 'WEEKS', 'MONTHS', 'YEARS'];
  return (
    <Bg c1="#2EC4B6" c2="#127A72">
      {steps.map((s, i) => <Pill key={s} text={s} x={540} y={420 + i * 150} at={10 + i * 22} bg={[CREAM, YEL, ORG, PINK][i]} color={i < 2 ? INK : '#fff'} size={64 + i * 8} />)}
      {f > 120 && <div style={{position: 'absolute', top: 1060, width: '100%', textAlign: 'center', transform: `scale(${sp(f, 120, 9)})`, ...lab(96, YEL)}}>LIVES UP TO 20 YEARS</div>}
    </Bg>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#FF7AA2" c2="#E03C6E">
      <Tank>
        <Fish x={540} y={900 + Math.sin(f / 12) * 16} s={1.4} />
      </Tank>
      <Slam words={['WHO', 'HAS', '3 SECONDS?']} at={4} size={110} y={200} gap={8} />
      <Huh mood="laughing" x={900} y={1272} h={190} at={60} />
    </Bg>
  );
};

export const scenes: SceneMap = {
  hook: {hue: PINK, C: Hook},
  myth: {hue: SKY, C: Myth},
  lever: {hue: SKY, C: LeverScene},
  hour: {hue: YEL, C: Hour},
  schedule: {hue: TEAL, C: Schedule},
  smell: {hue: PINK, C: Smell},
  paddle: {hue: SKY, C: Paddle},
  side: {hue: ORG, C: Side},
  years: {hue: TEAL, C: Years},
  end: {hue: PINK, C: End},
};
