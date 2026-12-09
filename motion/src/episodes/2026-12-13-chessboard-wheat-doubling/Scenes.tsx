import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring, random} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'the king who lost to one grain';
export const segs = timing;

const GREEN = '#3DBE7A', PURPLE = '#9B7BFF', BURLAP = '#C99A5B', WOOD = '#8A5A32', GOLD = '#FFC93C', SKIN = '#F2C39B', WHEAT = '#F0B648', DARKSQ = '#B97A45', LIGHTSQ = '#F6E2B8';

const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const bigNum = (size: number, color = YEL): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 8px 0 ${INK}`, whiteSpace: 'nowrap'});

/* ---------- characters & props ---------- */

type Mood = 'happy' | 'laugh' | 'shock' | 'worried';

const Face: React.FC<{mood: Mood}> = ({mood}) => (
  <g>
    {mood === 'laugh' ? (
      <g>
        <path d="M 112 150 Q 125 138 138 150" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <path d="M 182 150 Q 195 138 208 150" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      </g>
    ) : (
      <g>
        <circle cx={125} cy={150} r={mood === 'shock' ? 14 : 11} fill={INK} />
        <circle cx={195} cy={150} r={mood === 'shock' ? 14 : 11} fill={INK} />
      </g>
    )}
    {mood === 'worried' && <path d="M 105 118 L 140 130 M 215 118 L 180 130" stroke={INK} strokeWidth={7} strokeLinecap="round" />}
    <circle cx={102} cy={184} r={14} fill={PINK} opacity={0.5} /><circle cx={218} cy={184} r={14} fill={PINK} opacity={0.5} />
  </g>
);

/** The king: gold crown, purple robe, white beard. */
const King: React.FC<{x: number; y: number; s?: number; mood?: Mood; at?: number; flip?: boolean; crownDrop?: number}> = ({x, y, s = 1, mood = 'happy', at = 0, flip, crownDrop = 0}) => {
  const f = useCurrentFrame();
  const p = sp(f, at);
  const bob = mood === 'laugh' ? Math.abs(Math.sin(f / 3)) * -14 : Math.sin(f / 7) * 5;
  return (
    <svg width={320 * s} height={480 * s} viewBox="0 0 320 480" style={{position: 'absolute', left: x - 160 * s, top: y + bob + (1 - p) * 400, overflow: 'visible', opacity: p > 0.02 ? 1 : 0, transform: flip ? 'scaleX(-1)' : undefined}}>
      <path d="M 60 470 Q 50 300 110 250 L 210 250 Q 270 300 260 470 Z" fill={PURPLE} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d="M 60 470 Q 56 330 96 270 L 120 470 Z M 260 470 Q 264 330 224 270 L 200 470 Z" fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {[300, 350, 400, 440].map((yy) => <circle key={yy} cx={108 - (yy - 300) * 0.05} cy={yy} r={5} fill={INK} />)}
      <circle cx={160} cy={145} r={92} fill={SKIN} stroke={INK} strokeWidth={10} />
      <path d="M 78 170 Q 90 290 160 300 Q 230 290 242 170 Q 210 215 160 212 Q 110 215 78 170 Z" fill="#fff" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <Face mood={mood} />
      {mood === 'laugh' && <path d="M 128 222 Q 160 262 192 222 Z" fill={INK} />}
      {mood === 'happy' && <path d="M 134 228 Q 160 246 186 228" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />}
      {mood === 'shock' && <ellipse cx={160} cy={236} rx={16} ry={20} fill={INK} />}
      {mood === 'worried' && <path d="M 134 240 Q 147 228 160 240 Q 173 252 186 240" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />}
      <g transform={`translate(${crownDrop * 30} ${crownDrop * 22}) rotate(${crownDrop * 22} 160 60)`}>
        <path d="M 82 82 L 82 10 L 120 46 L 160 0 L 200 46 L 238 10 L 238 82 Z" fill={GOLD} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <circle cx={160} cy={58} r={11} fill={RED} stroke={INK} strokeWidth={5} />
        <circle cx={112} cy={64} r={8} fill={TEAL} stroke={INK} strokeWidth={4} /><circle cx={208} cy={64} r={8} fill={TEAL} stroke={INK} strokeWidth={4} />
      </g>
    </svg>
  );
};

/** The chess inventor: teal robe, orange cap, holding a pawn. */
const Inventor: React.FC<{x: number; y: number; s?: number; at?: number; flip?: boolean}> = ({x, y, s = 1, at = 0, flip}) => {
  const f = useCurrentFrame();
  const p = sp(f, at);
  const bob = Math.sin(f / 7 + 1) * 5;
  return (
    <svg width={320 * s} height={480 * s} viewBox="0 0 320 480" style={{position: 'absolute', left: x - 160 * s, top: y + bob + (1 - p) * 400, overflow: 'visible', opacity: p > 0.02 ? 1 : 0, transform: flip ? 'scaleX(-1)' : undefined}}>
      <rect x={70} y={240} width={180} height={230} rx={80} fill={TEAL} stroke={INK} strokeWidth={10} />
      <circle cx={160} cy={145} r={92} fill={SKIN} stroke={INK} strokeWidth={10} />
      <Face mood="happy" />
      <path d="M 132 200 Q 160 224 188 200" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M 72 108 Q 74 36 160 36 Q 246 36 248 108 Z" fill={ORG} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <circle cx={160} cy={30} r={16} fill={ORG} stroke={INK} strokeWidth={7} />
      {/* pawn in hand */}
      <g transform="translate(262 330)">
        <circle cx={0} cy={-58} r={20} fill="#fff" stroke={INK} strokeWidth={7} />
        <path d="M -18 -38 L 18 -38 L 26 10 L -26 10 Z" fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <circle cx={-6} cy={18} r={26} fill={SKIN} stroke={INK} strokeWidth={8} />
      </g>
    </svg>
  );
};

/** One wheat grain, origin at center. */
const Grain: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse rx={11} ry={17} fill={WHEAT} stroke={INK} strokeWidth={4} />
    <path d="M 0 -12 L 0 12" stroke="#B8812A" strokeWidth={3} strokeLinecap="round" />
  </g>
);

/** n grains scattered inside a square cell (top-left cx,cy, size c), appearing with progress a. */
const CellGrains: React.FC<{n: number; cx: number; cy: number; c: number; a: number; seed: string; s?: number}> = ({n, cx, cy, c, a, seed, s = 0.7}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const k = interpolate(a, [i / Math.max(1, n), Math.min(1, (i + 1) / Math.max(1, n) + 0.2)], [0, 1], clamp);
      if (k <= 0) return null;
      const gx = cx + c * (0.22 + 0.56 * random(seed + 'x' + i)), gy = cy + c * (0.22 + 0.56 * random(seed + 'y' + i));
      return <Grain key={i} x={gx} y={gy - (1 - k) * 60} s={s} rot={random(seed + 'r' + i) * 180} />;
    })}
  </g>
);

/** 8x8 board drawn at (x,y) with cell size c. glow: fn(index) -> 0..1 highlight. dim: fn(index) -> opacity of a dark veil. */
const Board: React.FC<{x: number; y: number; c: number; glow?: (i: number) => number; veil?: (i: number) => number}> = ({x, y, c, glow, veil}) => (
  <g>
    <rect x={x - 18} y={y - 18} width={c * 8 + 36} height={c * 8 + 36} rx={22} fill={WOOD} stroke={INK} strokeWidth={10} />
    {Array.from({length: 64}).map((_, i) => {
      const r = Math.floor(i / 8), col = i % 8;
      const g = glow ? glow(i) : 0, v = veil ? veil(i) : 0;
      return (
        <g key={i}>
          <rect x={x + col * c} y={y + r * c} width={c} height={c} fill={(r + col) % 2 ? DARKSQ : LIGHTSQ} />
          {g > 0 && <rect x={x + col * c} y={y + r * c} width={c} height={c} fill={YEL} opacity={0.75 * g} />}
          {v > 0 && <rect x={x + col * c} y={y + r * c} width={c} height={c} fill={INK} opacity={0.7 * v} />}
        </g>
      );
    })}
    <rect x={x} y={y} width={c * 8} height={c * 8} fill="none" stroke={INK} strokeWidth={6} />
  </g>
);

/** Sack of wheat, origin center, ~200 x 240. */
const Sack: React.FC = () => (
  <g>
    <path d="M -80 -90 Q -110 20 -96 100 Q -90 120 -60 120 L 60 120 Q 90 120 96 100 Q 110 20 80 -90 Z" fill={BURLAP} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <path d="M -80 -90 Q -60 -130 -40 -96 Q -10 -140 0 -96 Q 20 -140 40 -96 Q 60 -130 80 -90" fill={BURLAP} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <rect x={-70} y={-96} width={140} height={18} rx={8} fill={RED} stroke={INK} strokeWidth={6} />
    <Grain x={-22} y={30} s={1.5} rot={-20} /><Grain x={22} y={34} s={1.5} rot={25} /><Grain x={0} y={0} s={1.5} />
  </g>
);

/** Little servant carrying a sack; tired = sweat + flat mouth. */
const Servant: React.FC<{x: number; y: number; s?: number; tired?: boolean; phase?: number}> = ({x, y, s = 1, tired, phase = 0}) => {
  const f = useCurrentFrame();
  const step = Math.sin(f / 4 + phase) * 6;
  return (
    <g transform={`translate(${x} ${y + Math.abs(step)}) scale(${s})`}>
      <rect x={-50} y={0} width={100} height={120} rx={40} fill={SKY} stroke={INK} strokeWidth={8} />
      <circle cx={0} cy={-40} r={48} fill={SKIN} stroke={INK} strokeWidth={8} />
      <circle cx={-16} cy={-44} r={6} fill={INK} /><circle cx={16} cy={-44} r={6} fill={INK} />
      {tired ? <path d="M -14 -16 L 14 -16" stroke={INK} strokeWidth={6} strokeLinecap="round" /> : <path d="M -14 -20 Q 0 -6 14 -20" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />}
      {tired && <path d={`M 44 ${-70 + ((f * 2 + phase * 20) % 40)} q 8 14 0 20 q -8 -6 0 -20`} fill={SKY} stroke={INK} strokeWidth={3} />}
      <g transform="translate(0 -120) scale(0.5)"><Sack /></g>
    </g>
  );
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const shock = f > 95;
  const glow = 0.6 + 0.4 * Math.sin(f / 5);
  const grainY = interpolate(f, [10, 45], [-120, 760], {...clamp, easing: ease});
  const crown = interpolate(f, [100, 125], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <King x={270} y={330} s={1} mood={shock ? 'shock' : 'happy'} at={0} crownDrop={crown} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(780 ${grainY})`}>
          <circle r={110} fill={YEL} opacity={0.25 * glow} />
          <Grain x={0} y={0} s={4.2} rot={f * 2} />
        </g>
        {/* board sliding in at the bottom */}
        <g transform={`translate(0 ${(1 - sp(f, 50, 13)) * 500})`}>
          <Board x={170} y={980} c={92} />
        </g>
      </svg>
      <Pill text="1 grain" x={780} y={610} at={45} bg={YEL} color={INK} size={60} />
      {shock && <Pill text="vs. a whole kingdom" x={540} y={250} at={96} bg={PURPLE} size={56} />}
      {f > 130 && <Slam words={['sneaky', 'math']} y={1150} size={120} at={130} gap={6} />}
      <Huh mood="curious" x={930} y={330} h={160} at={140} />
    </AbsoluteFill>
  );
};

const Deal: React.FC = () => {
  const f = useCurrentFrame();
  const C = 95, BX = 160, BY = 470;
  const steps = [0, 1, 2, 3, 4];
  const at = (k: number) => 55 + k * 32;
  return (
    <AbsoluteFill>
      <Inventor x={210} y={115} s={0.62} at={0} />
      <Pill text="my reward:" x={700} y={220} at={20} bg={ORG} size={56} />
      <div style={{position: 'absolute', left: 430, width: 560, top: 290, textAlign: 'center', fontFamily: 'B6', fontSize: 40, color: CREAM, opacity: sp(f, 30)}}>just some wheat, please</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <Board x={BX} y={BY} c={C} glow={(i) => (i < 5 ? interpolate(f, [at(i), at(i) + 6, at(i) + 26], [0, 1, 0.25], clamp) : 0)} />
        {steps.map((k) => (
          <CellGrains key={k} n={2 ** k} cx={BX + k * C} cy={BY} c={C} a={interpolate(f, [at(k), at(k) + 18], [0, 1], clamp)} seed={'d' + k} s={k > 2 ? 0.5 : 0.75} />
        ))}
        {steps.slice(1).map((k) => (
          <Arrow key={k} d={`M ${BX + (k - 1) * C + 50} ${BY - 20} Q ${BX + (k - 0.5) * C} ${BY - 80} ${BX + k * C + 40} ${BY - 20}`} progress={interpolate(f, [at(k) - 12, at(k)], [0, 1], clamp)} w={9} />
        ))}
      </svg>
      {steps.map((k) => (
        <div key={k} style={{position: 'absolute', left: BX + k * C, width: C, top: BY + C + 14, textAlign: 'center', fontFamily: 'B8', fontSize: 46, color: '#fff', textShadow: `0 5px 0 ${INK}`, opacity: f > at(k) ? 1 : 0, transform: `scale(${sp(f, at(k), 9)})`}}>{2 ** k}</div>
      ))}
      {f > 215 && <Slam words={['×2', 'every', 'square']} y={1240} size={104} at={215} gap={5} />}
    </AbsoluteFill>
  );
};

const Laugh: React.FC = () => {
  const f = useCurrentFrame();
  const W = 112, X0 = 92, Y = 880;
  const bubble = sp(f, 25, 9);
  return (
    <AbsoluteFill>
      <King x={280} y={200} s={0.95} mood="laugh" at={0} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(760 320) scale(${bubble})`}>
          <path d="M -230 -90 Q -230 -140 -180 -140 L 180 -140 Q 230 -140 230 -90 L 230 40 Q 230 90 180 90 L -110 90 L -200 150 L -170 90 Q -230 90 -230 40 Z" fill={CREAM} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <text x={0} y={-20} textAnchor="middle" fontFamily="B8" fontSize={74} fill={INK}>that's it?</text>
          <text x={0} y={58} textAnchor="middle" fontFamily="B8" fontSize={60} fill={RED}>a snack?</text>
        </g>
        {Array.from({length: 8}).map((_, i) => {
          const a = sp(f, 70 + i * 13, 12);
          const fillA = interpolate(f, [72 + i * 13, 90 + i * 13], [0, 1], clamp);
          const cx = X0 + i * W;
          return (
            <g key={i} opacity={a > 0.02 ? 1 : 0} transform={`translate(${cx + W / 2} ${Y + W / 2}) scale(${a}) translate(${-cx - W / 2} ${-Y - W / 2})`}>
              <rect x={cx} y={Y} width={W} height={W} fill={i % 2 ? DARKSQ : LIGHTSQ} stroke={INK} strokeWidth={6} />
              {i === 7 && <rect x={cx} y={Y} width={W} height={W} fill={YEL} opacity={0.5 + 0.3 * Math.sin(f / 4)} stroke={INK} strokeWidth={6} />}
              <CellGrains n={Math.min(2 ** i, 40)} cx={cx} cy={Y} c={W} a={fillA} seed={'l' + i} s={i < 3 ? 0.8 : 0.45} />
            </g>
          );
        })}
      </svg>
      {Array.from({length: 8}).map((_, i) => (
        <div key={i} style={{position: 'absolute', left: X0 + i * W, width: W, top: Y - 70, textAlign: 'center', fontFamily: 'B8', fontSize: i < 7 ? 42 : 50, color: i < 7 ? '#fff' : YEL, textShadow: `0 4px 0 ${INK}`, opacity: f > 70 + i * 13 ? 1 : 0}}>{2 ** i}</div>
      ))}
      <Pill text="first row" x={540} y={1080} at={66} bg={TEAL} color={INK} size={50} />
      {f > 175 && <div style={{position: 'absolute', top: 1150, width: '100%', textAlign: 'center', ...bigNum(130), transform: `scale(${sp(f, 175, 8)})`}}>
        <Count to={128} at={175} len={30} /><span style={{fontSize: 60, color: '#fff'}}> grains</span>
      </div>}
      <Huh mood="laughing" x={940} y={540} h={150} at={40} />
    </AbsoluteFill>
  );
};

const Sneaky: React.FC = () => {
  const f = useCurrentFrame();
  const rows = [
    {sq: 8, to: 128, at: 15, color: '#ffffff33', txt: '#fff'},
    {sq: 21, to: 1048576, at: 70, color: ORG, txt: INK},
    {sq: 41, to: 1099511627776, at: 140, color: RED, txt: '#fff'},
  ];
  const tired = f > 190;
  return (
    <AbsoluteFill>
      <Pill text="doubling is sneaky" x={540} y={220} at={0} bg={PINK} size={58} />
      {rows.map((r, i) => {
        const a = sp(f, r.at, 12);
        return (
          <div key={i} style={{position: 'absolute', left: 70, right: 70, top: 330 + i * 190, height: 150, borderRadius: 34, background: r.color, border: `8px solid ${INK}`, boxSizing: 'border-box',
            display: 'flex', alignItems: 'center', padding: '0 26px', gap: 22, opacity: a > 0.02 ? 1 : 0, transform: `translateX(${(1 - a) * 300}px) scale(${0.85 + 0.15 * a})`}}>
            <div style={{background: CREAM, color: INK, fontFamily: 'B8', fontSize: 40, padding: '6px 18px', borderRadius: 16, whiteSpace: 'nowrap'}}>sq {r.sq}</div>
            <div style={{fontFamily: 'B8', fontSize: i === 2 ? 74 : 80, color: r.txt, whiteSpace: 'nowrap'}}><Count to={r.to} at={r.at} len={45} /></div>
          </div>
        );
      })}
      {f > 100 && <div style={{position: 'absolute', left: 700, top: 462, fontFamily: 'B8', fontSize: 52, color: YEL, textShadow: `0 5px 0 ${INK}`, transform: `rotate(-6deg) scale(${sp(f, 100, 9)})`}}>million!</div>}
      {f > 175 && <div style={{position: 'absolute', left: 640, top: 866, fontFamily: 'B8', fontSize: 52, color: YEL, textShadow: `0 5px 0 ${INK}`, transform: `rotate(-6deg) scale(${sp(f, 175, 9)})`}}>trillion!!</div>}
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {[0, 1, 2, 3].map((k) => {
          const enter = interpolate(f, [20 + k * 25, 80 + k * 25], [1200, 180 + k * 220], {...clamp, easing: ease});
          return <Servant key={k} x={enter} y={1210} s={0.85} tired={tired} phase={k} />;
        })}
      </svg>
      {tired && <Huh mood="shocked" x={960} y={1010} h={150} at={190} />}
    </AbsoluteFill>
  );
};

const Half: React.FC = () => {
  const f = useCurrentFrame();
  const C = 90, BX = 180, BY = 360;
  const sweep = interpolate(f, [15, 75], [0, 32], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <Board x={BX} y={BY} c={C} glow={(i) => (i < 32 ? interpolate(sweep, [i, i + 1], [0, 1], clamp) : 0)} veil={(i) => (i >= 32 ? 0.8 : 0)} />
        {Array.from({length: 32}).map((_, i) => {
          const r = 4 + Math.floor(i / 8), c = i % 8;
          return <text key={i} x={BX + c * C + C / 2} y={BY + r * C + C / 2 + 20} textAnchor="middle" fontFamily="B8" fontSize={54} fill="#ffffff" opacity={(0.35 + 0.25 * Math.sin(f / 6 + i)) * (f > 80 ? 1 : 0)}>?</text>;
        })}
        <path d={`M ${BX - 40} ${BY + 4 * C} L ${BX + 8 * C + 40} ${BY + 4 * C}`} stroke={PINK} strokeWidth={10} strokeDasharray="24 14" opacity={sp(f, 70)} />
      </svg>
      <Pill text="squares 1 to 32" x={540} y={250} at={10} bg={YEL} color={INK} size={54} />
      {f > 85 && <div style={{position: 'absolute', top: 1110, width: '100%', textAlign: 'center', ...bigNum(120), transform: `scale(${sp(f, 85, 9)})`}}>
        ~<Count to={280} at={85} len={45} /><span style={{fontSize: 64, color: '#fff'}}> tonnes</span>
      </div>}
      {f > 150 && <div style={{position: 'absolute', top: 1265, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 62, color: '#fff', textShadow: `0 6px 0 ${INK}`}}>
        a rich king <Marker at={160} color={GREEN}>could pay</Marker></div>}
      <King x={930} y={1030} s={0.42} mood="happy" at={150} />
    </AbsoluteFill>
  );
};

const Last: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = interpolate(f, [90, 140], [-14, 3], {...clamp, easing: ease}) + (f > 140 ? Math.sin((f - 140) / 5) * Math.max(0, 1.5 - (f - 140) / 40) : 0);
  const rad = (tilt * Math.PI) / 180;
  const L = 330;
  const lx = 540 - L * Math.cos(rad), ly = 640 - L * Math.sin(rad);
  const rx = 540 + L * Math.cos(rad), ry = 640 + L * Math.sin(rad);
  const pile = (cx: number, cy: number, n: number, seed: string, a: number) => (
    <g>
      <path d={`M ${cx - 150} ${cy + 170} Q ${cx} ${cy + 20 - 110 * a} ${cx + 150} ${cy + 170} Z`} fill={WHEAT} stroke={INK} strokeWidth={8} opacity={a > 0.02 ? 1 : 0} />
      {Array.from({length: n}).map((_, i) => <Grain key={i} x={cx - 100 + random(seed + i) * 200} y={cy + 150 - random(seed + 'y' + i) * 90 * a} s={0.7} rot={random(seed + 'r' + i) * 180} />)}
    </g>
  );
  return (
    <AbsoluteFill>
      <Pill text="the second half" x={540} y={230} at={0} bg={PINK} size={60} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {/* stand */}
        <path d="M 540 640 L 540 1150 M 400 1170 L 680 1170" stroke={INK} strokeWidth={30} strokeLinecap="round" />
        <path d="M 540 640 L 540 1150 M 400 1170 L 680 1170" stroke={GOLD} strokeWidth={16} strokeLinecap="round" />
        {/* beam */}
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={INK} strokeWidth={30} strokeLinecap="round" />
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={GOLD} strokeWidth={16} strokeLinecap="round" />
        <circle cx={540} cy={640} r={26} fill={RED} stroke={INK} strokeWidth={8} />
        {/* pans hang from ends */}
        {[[lx, ly, 'a'], [rx, ry, 'b']].map(([x, y, k]) => (
          <g key={k as string}>
            <path d={`M ${x} ${y} L ${(x as number) - 140} ${(y as number) + 190} M ${x} ${y} L ${(x as number) + 140} ${(y as number) + 190}`} stroke="#fff" strokeWidth={6} />
            {k === 'a' ? pile(x as number, (y as number) + 20, 14, 'pa', sp(f, 20)) : pile(x as number, (y as number) + 20, 14, 'pb', sp(f, 55))}
            <path d={`M ${(x as number) - 170} ${(y as number) + 190} Q ${x} ${(y as number) + 290} ${(x as number) + 170} ${(y as number) + 190} Z`} fill={SKY} stroke={INK} strokeWidth={9} />
          </g>
        ))}
      </svg>
      <div style={{position: 'absolute', left: lx - 170, width: 340, top: ly + 300, textAlign: 'center', fontFamily: 'B8', fontSize: 46, color: '#fff', textShadow: `0 5px 0 ${INK}`, opacity: sp(f, 20)}}>squares 1–63</div>
      <div style={{position: 'absolute', left: rx - 170, width: 340, top: ry + 300, textAlign: 'center', fontFamily: 'B8', fontSize: 46, color: YEL, textShadow: `0 5px 0 ${INK}`, opacity: sp(f, 55)}}>square 64</div>
      {f > 150 && <Slam words={['1', 'square', 'wins']} y={1220} size={104} at={150} gap={5} />}
      {f > 175 && <Pill text="by exactly 1 grain" x={540} y={380} at={175} bg={YEL} color={INK} size={46} />}
      <Huh mood="thinking" x={130} y={300} h={150} at={100} />
    </AbsoluteFill>
  );
};

const Total: React.FC = () => {
  const f = useCurrentFrame();
  const digits = '18,446,744,073,709,551,615';
  const shown = Math.round(interpolate(f, [55, 105], [0, digits.length], clamp));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 210, width: '100%', textAlign: 'center', ...bigNum(150), transform: `scale(${sp(f, 0, 9)})`}}>
        <Count to={18} at={0} len={40} /><span style={{fontSize: 92, color: '#fff'}}> quintillion</span>
      </div>
      <div style={{position: 'absolute', top: 420, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 62, color: CREAM, textShadow: `0 5px 0 ${INK}`, letterSpacing: 1}}>
        {digits.slice(0, shown)}<span style={{opacity: f % 16 < 8 && shown < digits.length ? 1 : 0}}>|</span>
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {/* one-year world harvest: a globe with a wheat band */}
        <g transform={`translate(230 780) scale(${sp(f, 100)})`}>
          <circle r={120} fill={SKY} stroke={INK} strokeWidth={10} />
          <path d="M -80 -60 Q -30 -100 20 -60 Q 40 -20 -10 0 Q -60 20 -80 -60 Z M 30 20 Q 90 10 100 50 Q 70 100 30 80 Z" fill={GREEN} stroke={INK} strokeWidth={6} />
          {[-60, -20, 20, 60].map((x) => <path key={x} d={`M ${x} 110 L ${x} 60 M ${x} 70 l -12 -14 M ${x} 70 l 12 -14 M ${x} 86 l -12 -14 M ${x} 86 l 12 -14`} stroke={WHEAT} strokeWidth={7} strokeLinecap="round" />)}
        </g>
        {/* many sacks popping */}
        {Array.from({length: 24}).map((_, i) => {
          const a = sp(f, 140 + i * 2, 12);
          return <g key={i} transform={`translate(${460 + (i % 6) * 95} ${640 + Math.floor(i / 6) * 105}) scale(${0.3 * a})`}><Sack /></g>;
        })}
      </svg>
      <Pill text="the world's wheat, 1 year" x={250} y={960} at={110} bg={GREEN} color={INK} size={38} />
      {f > 150 && <div style={{position: 'absolute', top: 1110, width: '100%', textAlign: 'center', ...bigNum(150, PINK), transform: `scale(${sp(f, 150, 8)})`}}>
        ×<Count to={1400} at={150} len={45} />+
      </div>}
      <Huh mood="shocked" x={930} y={1180} h={150} at={180} />
    </AbsoluteFill>
  );
};

const CountScene: React.FC = () => {
  const f = useCurrentFrame();
  const tick = Math.floor(f / 30);
  const hand = (f / 30) * 6 * 6; // sped-up second hand
  const uni = interpolate(f, [100, 125], [0, 1], {...clamp, easing: ease});
  const us = interpolate(f, [130, 190], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(300 460) scale(${sp(f, 0)})`}>
          <rect x={-26} y={-200} width={52} height={40} rx={10} fill={GOLD} stroke={INK} strokeWidth={8} />
          <circle r={170} fill={CREAM} stroke={INK} strokeWidth={12} />
          {Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={-150} x2={0} y2={-130} stroke={INK} strokeWidth={8} transform={`rotate(${i * 30})`} />)}
          <line x1={0} y1={0} x2={0} y2={-125} stroke={RED} strokeWidth={10} strokeLinecap="round" transform={`rotate(${hand})`} />
          <circle r={14} fill={INK} />
        </g>
        {/* a grain hops into the tally every second */}
        {[0, 1, 2].map((k) => {
          const t = ((f + k * 10) % 30) / 30;
          return <Grain key={k} x={560 + t * 300} y={420 - Math.sin(t * Math.PI) * 160} s={1.6} rot={t * 300} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 560, width: 440, top: 470, textAlign: 'center', ...bigNum(92, '#fff')}}>{tick + 1} …</div>
      <Pill text="1 grain / second" x={760} y={260} at={10} bg={TEAL} color={INK} size={48} />
      {/* bars */}
      <div style={{position: 'absolute', left: 70, top: 760, fontFamily: 'B8', fontSize: 44, color: '#fff', opacity: uni}}>age of the universe</div>
      <div style={{position: 'absolute', left: 70, top: 820, height: 90, width: 40 + 22 * uni, background: SKY, border: `8px solid ${INK}`, borderRadius: 20, boxSizing: 'border-box', opacity: uni > 0.02 ? 1 : 0}} />
      <div style={{position: 'absolute', left: 150, top: 830, fontFamily: 'B8', fontSize: 50, color: SKY, textShadow: `0 5px 0 ${INK}`, opacity: uni}}>13.8 billion yrs</div>
      <div style={{position: 'absolute', left: 70, top: 960, fontFamily: 'B8', fontSize: 44, color: '#fff', opacity: us}}>counting every grain</div>
      <div style={{position: 'absolute', left: 70, top: 1020, height: 110, width: 62 + 878 * us, background: PINK, border: `8px solid ${INK}`, borderRadius: 24, boxSizing: 'border-box', opacity: us > 0.02 ? 1 : 0}} />
      {f > 170 && <div style={{position: 'absolute', top: 1180, width: '100%', textAlign: 'center', ...bigNum(96), transform: `scale(${sp(f, 170, 9)})`}}>~½ trillion years</div>}
      <Huh mood="shocked" x={960} y={640} h={140} at={185} />
    </AbsoluteFill>
  );
};

const Money: React.FC = () => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [20, 140], [0, 1], {...clamp, easing: ease});
  const X0 = 130, X1 = 960, Y0 = 1220, Y1 = 470;
  const pts = Array.from({length: 65}).map((_, i) => {
    const x = X0 + ((X1 - X0) * i) / 64;
    const y = Y0 - (Y0 - Y1) * ((Math.pow(2, i / 8) - 1) / (Math.pow(2, 8) - 1));
    return [x, y];
  });
  const d = 'M ' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ');
  const dDebt = 'M ' + pts.map(([x, y]) => `${x.toFixed(1)} ${(y + 0.35 * (Y0 - y)).toFixed(1)}`).join(' L ');
  const ci = Math.min(64, Math.floor(draw * 64));
  const [cx, cy] = pts[ci];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 70, right: 70, top: 180, background: CREAM, color: INK, borderRadius: 30, padding: '18px 20px', fontFamily: 'B8', fontSize: 42, whiteSpace: 'nowrap', textAlign: 'center', boxShadow: `0 10px 0 ${INK}`,
        transform: `scale(${sp(f, 150, 12)})`, opacity: f > 150 ? 1 : 0}}>simplified story · not financial advice</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <path d={`M ${X0} ${Y1 - 60} L ${X0} ${Y0} L ${X1 + 40} ${Y0}`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={sp(f, 0)} />
        <Arrow d={dDebt} color={RED} progress={interpolate(f, [60, 170], [0, 1], {...clamp, easing: ease})} w={10} />
        <Arrow d={d} color={GREEN} progress={draw} w={16} />
        <g transform={`translate(${cx} ${cy}) scale(${sp(f, 20)})`}>
          <circle r={34} fill={GOLD} stroke={INK} strokeWidth={7} />
          <text y={13} textAnchor="middle" fontFamily="B8" fontSize={38} fill={INK}>$</text>
        </g>
      </svg>
      <Pill text="growing money" x={300} y={400} at={10} bg={GREEN} color={INK} size={46} />
      <Pill text="debt too" x={720} y={400} at={60} bg={RED} size={46} />
      <Pill text="boring squares" x={380} y={1110} at={40} bg={'#ffffff33'} size={42} />
      {f > 110 && <Pill text="second half!" x={760} y={620} at={110} bg={YEL} color={INK} size={46} />}
      <div style={{position: 'absolute', top: 1270, width: '100%', textAlign: 'center', fontFamily: 'B6', fontSize: 42, color: CREAM, opacity: sp(f, 90)}}>way slower · never guaranteed</div>
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: ORG},
  deal: {C: Deal, hue: YEL},
  laugh: {C: Laugh, hue: TEAL},
  sneaky: {C: Sneaky, hue: RED},
  half: {C: Half, hue: SKY},
  last: {C: Last, hue: PINK},
  total: {C: Total, hue: ORG},
  count: {C: CountScene, hue: PURPLE},
  money: {C: Money, hue: GREEN},
  cta: {C: CTA, hue: PINK},
};
