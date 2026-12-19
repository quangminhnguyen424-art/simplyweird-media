import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, RED, clamp, ease, Slam, Pill, Huh, Count, SwapCards, SceneMap} from '../../kit';
import timing from './timing.json';

// Simply Weird classic (2M): is the five-second rule real? Source: Miranda & Schaffner, Rutgers,
// Applied and Environmental Microbiology 2016 (see research.md). No transfer percentages are shown
// on purpose: the video only states the rankings the study reported (watermelon most, gummy least;
// carpet lowest, tile and steel highest, wood variable).
export const title = 'is the five-second rule real?';
export const segs = timing;

const GERM = '#4CD964', WOOD = '#B9783F';
const sp = (f: number, at: number, d = 11) => spring({frame: f - at, fps: FPS, config: {damping: d}});
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});
const lab = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 5px 0 ${INK}`, whiteSpace: 'nowrap'});

const Bg: React.FC<{c1: string; c2: string; children?: React.ReactNode}> = ({c1, c2, children}) => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${c1}, ${c2})`}}>{children}</AbsoluteFill>
);

/** A cartoon germ: green blob with eyes. */
const Germ: React.FC<{x: number; y: number; r?: number; at?: number}> = ({x, y, r = 16, at = 0}) => {
  const f = useCurrentFrame();
  const s = f < at ? 0 : sp(f, at, 9);
  return (
    <svg width={r * 3} height={r * 3} style={{position: 'absolute', left: x - r * 1.5, top: y - r * 1.5 + Math.sin(f / 5 + x) * 3, transform: `scale(${s})`, overflow: 'visible'}}>
      <circle cx={r * 1.5} cy={r * 1.5} r={r} fill={GERM} stroke={INK} strokeWidth={4} />
      <circle cx={r * 1.2} cy={r * 1.35} r={r * 0.18} fill={INK} /><circle cx={r * 1.8} cy={r * 1.35} r={r * 0.18} fill={INK} />
    </svg>
  );
};

/* ---------- foods (flat drawings) ---------- */
type Food = 'gummy' | 'melon' | 'bread' | 'butter';
const FoodIcon: React.FC<{kind: Food; x: number; y: number; s?: number; at?: number}> = ({kind, x, y, s = 1, at = 0}) => {
  const f = useCurrentFrame();
  const k = f < at ? 0 : sp(f, at, 10) * s;
  return (
    <svg width={220} height={220} viewBox="0 0 220 220" style={{position: 'absolute', left: x - 110, top: y - 110, transform: `scale(${k})`, overflow: 'visible'}}>
      {kind === 'gummy' && (
        <g stroke={INK} strokeWidth={7} fill="#FF4F6D">
          <circle cx={75} cy={55} r={22} /><circle cx={145} cy={55} r={22} />
          <ellipse cx={110} cy={95} rx={52} ry={45} />
          <ellipse cx={110} cy={165} rx={58} ry={50} />
          <circle cx={58} cy={140} r={20} /><circle cx={162} cy={140} r={20} />
          <circle cx={92} cy={88} r={6} fill={INK} stroke="none" /><circle cx={128} cy={88} r={6} fill={INK} stroke="none" />
        </g>
      )}
      {kind === 'melon' && (
        <g stroke={INK} strokeWidth={7}>
          <path d="M 10 70 A 100 100 0 0 0 210 70 Z" fill="#3DBE7A" />
          <path d="M 28 70 A 82 82 0 0 0 192 70 Z" fill="#FF5C6E" stroke="none" />
          {[60, 95, 130, 160].map((cx, i) => <ellipse key={i} cx={cx} cy={100 + (i % 2) * 20} rx={6} ry={10} fill={INK} stroke="none" />)}
        </g>
      )}
      {(kind === 'bread' || kind === 'butter') && (
        <g stroke={INK} strokeWidth={7}>
          <path d="M 30 200 L 30 90 Q 10 30 70 25 L 150 25 Q 210 30 190 90 L 190 200 Z" fill="#E0A65B" />
          <path d="M 48 185 L 48 95 Q 32 48 75 45 L 145 45 Q 188 48 172 95 L 172 185 Z" fill="#FFE2A8" stroke="none" />
          {kind === 'butter' && <rect x={70} y={90} width={80} height={55} rx={10} fill={YEL} />}
        </g>
      )}
    </svg>
  );
};

/* ---------- floors ---------- */
type Floor = 'steel' | 'tile' | 'wood' | 'carpet';
const floorBg: Record<Floor, string> = {
  steel: 'linear-gradient(135deg, #D9DEE6, #9AA3B2 50%, #E6EAF0)',
  tile: 'repeating-linear-gradient(0deg, #F4F4F4 0 76px, #B8BEC9 76px 82px), repeating-linear-gradient(90deg, #F4F4F4 0 76px, #B8BEC9 76px 82px)',
  wood: `repeating-linear-gradient(0deg, ${WOOD} 0 46px, #8E5A2B 46px 50px)`,
  carpet: 'radial-gradient(circle, #8F6BD9 2px, transparent 3px) 0 0 / 14px 14px, #6E4BC0',
};
const FloorTile: React.FC<{kind: Floor; x: number; y: number; w?: number; at?: number; children?: React.ReactNode}> = ({kind, x, y, w = 220, at = 0, children}) => {
  const f = useCurrentFrame();
  const s = f < at ? 0 : sp(f, at, 11);
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - w / 2, width: w, height: w, borderRadius: 26, border: `7px solid ${INK}`, background: floorBg[kind], backgroundBlendMode: kind === 'tile' ? 'multiply' : undefined, transform: `scale(${s})`, overflow: 'hidden', boxShadow: `0 10px 0 ${INK}`}}>
      {children}
    </div>
  );
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const fall = lerp(f, 0, 14, -300, 0);
  return (
    <Bg c1="#FF6B8B" c2="#C2185B">
      <Slam words={['5-SECOND', 'RULE?']} y={250} size={130} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 780, height: 360, background: floorBg.tile, backgroundBlendMode: 'multiply', borderTop: `8px solid ${INK}`}} />
      <FoodIcon kind="gummy" x={540} y={760 + fall} s={1.1} />
      {Array.from({length: 7}, (_, i) => <Germ key={i} x={420 + i * 40} y={lerp(f, 20 + i * 2, 34 + i * 2, 900, 790 - (i % 3) * 30)} at={18} />)}
      {f > 50 && <div style={{position: 'absolute', top: 1180, width: '100%', textAlign: 'center', ...lab(130, YEL), transform: `scale(${sp(f, 50, 8)})`}}>&lt; 1 SECOND</div>}
    </Bg>
  );
};

const Drop: React.FC = () => {
  const f = useCurrentFrame();
  const y = lerp(f, 0, 16, 300, 760);
  const secs = Math.min(4, Math.floor(lerp(f, 18, 78, 0, 4.99)));
  const grab = f > 80 ? lerp(f, 80, 98, 0, 1) : 0;
  return (
    <Bg c1="#7FB2FF" c2="#3A6FD8">
      <div style={{position: 'absolute', left: 0, right: 0, top: 860, height: 400, background: floorBg.tile, backgroundBlendMode: 'multiply', borderTop: `8px solid ${INK}`}} />
      <FoodIcon kind="gummy" x={540} y={y - 40 - grab * 500} s={1.4} />
      {grab > 0 && <div style={{position: 'absolute', left: 560, top: 640 - grab * 500, width: 170, height: 120, borderRadius: 60, background: '#F2C9A0', border: `7px solid ${INK}`}} />}
      <div style={{position: 'absolute', top: 260, width: '100%', textAlign: 'center', ...lab(200, '#fff')}}>{secs}<span style={{fontSize: 100}}> s</span></div>
      <Huh mood="curious" x={210} y={1000} h={330} at={30} />
      {f > 92 && <Pill text="SAFE?" x={800} y={1180} at={92} bg={YEL} color={INK} size={70} />}
    </Bg>
  );
};

const Lab: React.FC = () => {
  const f = useCurrentFrame();
  const spray = lerp(f, 120, 175, 0, 1);
  const dry = lerp(f, 200, 260, 0, 1);
  return (
    <Bg c1="#2EC4B6" c2="#167A73">
      <Pill text="RUTGERS · 2016" x={540} y={260} at={6} bg={INK} size={60} />
      <FloorTile kind="tile" x={540} y={760} w={560} at={40}>
        {Array.from({length: 24}, (_, i) => (i / 24 < spray ? <Germ key={i} x={40 + (i % 6) * 90 + (i % 2) * 20} y={50 + Math.floor(i / 6) * 120} r={14} at={120 + i * 2} /> : null))}
        {dry > 0 && dry < 1 && Array.from({length: 10}, (_, i) => <div key={i} style={{position: 'absolute', left: 30 + i * 50, top: 400 - dry * 300 - (i % 3) * 40, width: 14, height: 20, borderRadius: 10, background: '#9FE7FF', opacity: 1 - dry}} />)}
      </FloorTile>
      {f > 125 && <Pill text="harmless cousin of salmonella" x={540} y={1130} at={125} bg={GERM} color={INK} size={44} />}
      {f > 205 && <Pill text="then dried ☀" x={540} y={1240} at={205} bg={YEL} color={INK} size={48} />}
      <Huh mood="explaining" x={900} y={1080} h={300} at={20} />
    </Bg>
  );
};

const Setup: React.FC = () => {
  const foods: Food[] = ['melon', 'bread', 'butter', 'gummy'];
  const floors: Floor[] = ['steel', 'tile', 'wood', 'carpet'];
  const names = ['steel', 'tile', 'wood', 'carpet'];
  const f = useCurrentFrame();
  return (
    <Bg c1="#FFD23F" c2="#FF9F1C">
      <div style={{position: 'absolute', top: 240, width: '100%', textAlign: 'center', ...lab(70)}}>4 FOODS</div>
      {foods.map((k, i) => <FoodIcon key={k} kind={k} x={150 + i * 260} y={500} s={1.1} at={10 + i * 18} />)}
      {f > 110 && <div style={{position: 'absolute', top: 680, width: '100%', textAlign: 'center', ...lab(70)}}>4 FLOORS</div>}
      {floors.map((k, i) => <FloorTile key={k} kind={k} x={150 + i * 260} y={960} w={220} at={120 + i * 14} />)}
      {floors.map((k, i) => f > 130 + i * 14 && <div key={k} style={{position: 'absolute', left: 150 + i * 260 - 100, width: 200, top: 1095, textAlign: 'center', ...lab(46)}}>{names[i]}</div>)}
    </Bg>
  );
};

const Times: React.FC = () => {
  const f = useCurrentFrame();
  const t = ['< 1 s', '5 s', '30 s', '5 min'];
  return (
    <Bg c1="#9B7BFF" c2="#5B3FC4">
      <div style={{position: 'absolute', top: 260, width: '100%', textAlign: 'center', ...lab(70)}}>CONTACT TIME</div>
      {t.map((x, i) => <Pill key={x} text={x} x={540} y={470 + i * 150} at={14 + i * 34} bg={i === 0 ? RED : '#fff'} color={i === 0 ? '#fff' : INK} size={70} />)}
      {f > 165 && <div style={{position: 'absolute', left: 640, top: 980, ...lab(150, YEL), transform: `rotate(-8deg) scale(${sp(f, 165, 8)})`}}>×20</div>}
      <Huh mood="thinking" x={220} y={1000} h={320} at={150} />
    </Bg>
  );
};

const CountScene: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#FF5C8A" c2="#B3123F">
      <div style={{position: 'absolute', top: 520, width: '100%', textAlign: 'center', ...lab(230, '#fff')}}><Count to={2560} at={4} len={50} /></div>
      <div style={{position: 'absolute', top: 820, width: '100%', textAlign: 'center', ...lab(90, YEL)}}>DROPS</div>
      {Array.from({length: 16}, (_, i) => <FoodIcon key={i} kind={(['gummy', 'melon', 'bread', 'butter'] as Food[])[i % 4]} x={80 + (i % 8) * 132} y={(i < 8 ? 300 : 1090) + lerp(f, i * 3, i * 3 + 20, -60, 0)} s={0.45} at={i * 3} />)}
    </Bg>
  );
};

const Instant: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#1B1B3A" c2="#0B0B1E">
      <div style={{position: 'absolute', left: 0, right: 0, top: 820, height: 320, background: floorBg.tile, backgroundBlendMode: 'multiply', borderTop: `8px solid ${INK}`}} />
      <FoodIcon kind="bread" x={540} y={760} s={1.3} at={0} />
      {Array.from({length: 12}, (_, i) => <Germ key={i} x={420 + (i % 6) * 48} y={lerp(f, 40 + i, 52 + i, 900, 690 + Math.floor(i / 6) * 70)} at={38} />)}
      {f > 45 && <div style={{position: 'absolute', top: 260, width: '100%', textAlign: 'center', ...lab(150, YEL), transform: `scale(${sp(f, 45, 8)})`}}>&lt; 1 s</div>}
      {f > 120 && <Pill text="“instantaneously”" x={540} y={1240} at={120} bg={RED} size={62} />}
      <Huh mood="shocked" x={880} y={440} h={300} at={60} />
    </Bg>
  );
};

/** Qualitative only: bars grow with time, no numbers on them. */
const Longer: React.FC = () => {
  const f = useCurrentFrame();
  const t = ['< 1 s', '5 s', '30 s', '5 min'];
  const h = [0.45, 0.55, 0.7, 0.9];
  return (
    <Bg c1="#7FB2FF" c2="#3A6FD8">
      <div style={{position: 'absolute', top: 260, width: '100%', textAlign: 'center', ...lab(64)}}>MORE TIME = MORE GERMS</div>
      {t.map((x, i) => (
        <div key={x}>
          <div style={{position: 'absolute', left: 150 + i * 210, bottom: 640, width: 150, height: 520 * h[i] * lerp(f, 10 + i * 8, 40 + i * 8, 0, 1), background: GERM, border: `7px solid ${INK}`, borderRadius: '20px 20px 0 0'}} />
          <div style={{position: 'absolute', left: 150 + i * 210 - 20, width: 190, top: 1300, textAlign: 'center', ...lab(44)}}>{x}</div>
        </div>
      ))}
      <div style={{position: 'absolute', left: 100, right: 100, top: 1280, height: 8, background: INK}} />
      {f > 70 && <Pill text="a little" x={540} y={460} at={70} bg={YEL} color={INK} size={56} />}
    </Bg>
  );
};

const Wet: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#3DBE7A" c2="#1F7A4C">
      <div style={{position: 'absolute', top: 250, width: '100%', textAlign: 'center', ...lab(70)}}>GERMS RIDE ON WATER</div>
      {Array.from({length: 8}, (_, i) => <div key={i} style={{position: 'absolute', left: 140 + i * 110, top: 380 + ((f * 6 + i * 40) % 140), width: 26, height: 36, borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%', background: '#9FE7FF', border: `4px solid ${INK}`}} />)}
      <FoodIcon kind="melon" x={290} y={800} s={1.3} at={60} />
      {f > 110 && Array.from({length: 14}, (_, i) => <Germ key={i} x={190 + (i % 5) * 50} y={740 + Math.floor(i / 5) * 55} r={15} at={110 + i * 2} />)}
      {f > 120 && <Pill text="MOST" x={290} y={1060} at={120} bg={RED} size={64} />}
      <FoodIcon kind="gummy" x={800} y={800} s={1.1} at={160} />
      {f > 200 && <Germ x={800} y={760} r={15} at={200} />}
      {f > 200 && <Pill text="LEAST" x={800} y={1060} at={200} bg={TEAL} color={INK} size={64} />}
    </Bg>
  );
};

const Carpet: React.FC = () => {
  const f = useCurrentFrame();
  const rows: [Floor, string, number, string][] = [['tile', 'tile', 10, 'MOST'], ['steel', 'steel', 10, 'MOST'], ['wood', 'wood', 5, 'varies'], ['carpet', 'carpet', 1, 'FEWEST']];
  return (
    <Bg c1="#FF8A3D" c2="#D9531E">
      {rows.map(([k, name, n, tag], i) => (
        <div key={k}>
          <FloorTile kind={k} x={300} y={330 + i * 270} w={200} at={k === 'carpet' ? 10 : 50 + i * 10}>
            {Array.from({length: n}, (_, j) => <Germ key={j} x={36 + (j % 4) * 42} y={40 + Math.floor(j / 4) * 55} r={13} at={(k === 'carpet' ? 20 : 60 + i * 10) + j * 2} />)}
          </FloorTile>
          {f > (k === 'carpet' ? 20 : 60 + i * 10) && <div style={{position: 'absolute', left: 450, top: 300 + i * 270, ...lab(56, k === 'carpet' ? YEL : k === 'wood' ? CREAM : '#fff')}}>{name} · {tag}</div>}
        </div>
      ))}
      <Huh mood="laughing" x={540} y={1250} h={200} at={30} />
    </Bg>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#FF6B8B" c2="#C2185B">
      <SwapCards before="5 seconds" after="How wet? Where did it land?" label="the real rule" at={4} y={260} />
      {f > 120 && <div style={{position: 'absolute', top: 960, width: '100%', textAlign: 'center', ...lab(80, YEL), transform: `scale(${sp(f, 120, 9)})`}}>Would you eat it?</div>}
      <Huh mood="thinking" x={540} y={1070} h={330} at={110} />
    </Bg>
  );
};

export const scenes: SceneMap = {
  hook: {hue: PINK, C: Hook},
  drop: {hue: YEL, C: Drop},
  lab: {hue: TEAL, C: Lab},
  setup: {hue: ORG, C: Setup},
  times: {hue: YEL, C: Times},
  count: {hue: PINK, C: CountScene},
  instant: {hue: RED, C: Instant},
  longer: {hue: TEAL, C: Longer},
  wet: {hue: TEAL, C: Wet},
  carpet: {hue: ORG, C: Carpet},
  end: {hue: PINK, C: End},
};
