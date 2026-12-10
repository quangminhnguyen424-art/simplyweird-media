import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'how a zipper works';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const METAL = '#D9DEE8', METAL2 = '#AEB7C6', TAPE_L = '#3D5AFE', TAPE_R = '#FF5C8A', GREEN = '#5BC27A', PURPLE = '#9B5CFF', NAVY = '#24325F', SKIN = '#F2C29B', RUBBER = '#E8B23A';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 130, size = 100, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, left: 40, right: 40, textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

/* ---------- the zipper, front view, centred on x = 0 ---------- */
const P = 60; // pitch between teeth in one row
const TH = 27; // tooth height
const TL = 66; // tooth length (tape edge -> head)
const EDGE = 40; // tape inner edge distance from centre when closed
const TAPE = 130;

/** sideways spread of the two rows at height y, given the slider at sy (closed above, open below). */
const spreadAt = (y: number, sy: number | null, fixed?: number) => {
  if (fixed !== undefined) return fixed;
  if (sy === null) return 0;
  return Math.max(0, Math.min(150, (y - (sy - 20)) * 0.55));
};

const Tooth: React.FC<{x: number; y: number; dir: 1 | -1; hl?: boolean}> = ({x, y, dir, hl}) => {
  // dir 1 = left row (points right), -1 = right row (points left)
  const x0 = x, x1 = x + dir * TL;
  const xa = Math.min(x0, x1), w = Math.abs(x1 - x0);
  return (
    <g>
      <rect x={xa} y={y - TH / 2} width={w} height={TH} rx={9} fill={hl ? YEL : METAL} stroke={INK} strokeWidth={5} />
      <circle cx={x1 - dir * 18} cy={y} r={6} fill={hl ? ORG : METAL2} />
    </g>
  );
};

type ZipProps = {sy?: number | null; top?: number; bottom?: number; scroll?: number; fixed?: number; xray?: number; wedge?: number; walls?: number; slider?: boolean; hlFrom?: number};
const Zipper: React.FC<ZipProps> = ({sy = null, top = 380, bottom = 1400, scroll = 0, fixed, xray = 0, wedge = 0, walls = 0, slider = true, hlFrom}) => {
  const rows: React.ReactNode[] = [];
  const off = ((scroll % P) + P) % P;
  const n = Math.ceil((bottom - top) / P) + 3;
  // tape polygons
  const ys: number[] = [];
  for (let y = top; y <= bottom; y += 20) ys.push(y);
  const lIn = ys.map((y) => `${-EDGE - spreadAt(y, sy, fixed)},${y}`);
  const lOut = ys.slice().reverse().map((y) => `${-EDGE - TAPE - spreadAt(y, sy, fixed)},${y}`);
  const rIn = ys.map((y) => `${EDGE + spreadAt(y, sy, fixed)},${y}`);
  const rOut = ys.slice().reverse().map((y) => `${EDGE + TAPE + spreadAt(y, sy, fixed)},${y}`);
  for (let i = -1; i < n; i++) {
    const yl = top + i * P - off;
    const yr = yl + P / 2;
    if (yl > top - 10 && yl < bottom + 10) {
      const d = spreadAt(yl, sy, fixed);
      rows.push(<Tooth key={'l' + i} x={-EDGE - 2 - d} y={yl} dir={1} hl={hlFrom !== undefined && yl < hlFrom && yl > hlFrom - 260} />);
    }
    if (yr > top - 10 && yr < bottom + 10) {
      const d = spreadAt(yr, sy, fixed);
      rows.push(<Tooth key={'r' + i} x={EDGE + 2 + d} y={yr} dir={-1} hl={hlFrom !== undefined && yr < hlFrom && yr > hlFrom - 260} />);
    }
  }
  return (
    <g>
      <polygon points={[...lIn, ...lOut].join(' ')} fill={TAPE_L} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <polygon points={[...rIn, ...rOut].join(' ')} fill={TAPE_R} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {rows}
      {slider && sy !== null && <Slider y={sy} xray={xray} wedge={wedge} walls={walls} />}
    </g>
  );
};

/** Slider body; wide end at the bottom (two lanes in), narrow end on top (one lane out). */
const Slider: React.FC<{y: number; xray?: number; wedge?: number; walls?: number; solidY?: number}> = ({y, xray = 0, wedge = 0, walls = 0, solidY = 0}) => {
  const f = useCurrentFrame();
  const body = `M ${-95} ${y - 80} L ${95} ${y - 80} L ${150} ${y + 110} Q ${150} ${y + 130} ${130} ${y + 130} L ${-130} ${y + 130} Q ${-150} ${y + 130} ${-150} ${y + 110} Z`;
  return (
    <g>
      <path d={body} transform="translate(0 12)" fill="#0007" />
      <path d={body} fill="#C3CBD8" fillOpacity={1 - 0.75 * xray} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {xray > 0 && (
        <g opacity={xray}>
          {solidY > 0 && <path d={`M -100 ${y + 130} L 0 ${y + 5} L 100 ${y + 130} M 0 ${y + 5} L 0 ${y - 80}`} fill="none" stroke={TEAL} strokeWidth={46} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - solidY} opacity={0.85} />}
          {/* Y channel: two lanes in from the bottom, one lane out at the top */}
          <path d={`M -105 ${y + 130} L -40 ${y + 10} L -40 ${y - 80} M 105 ${y + 130} L 40 ${y + 10} L 40 ${y - 80}`} fill="none" stroke={walls > 0 ? YEL : '#fff'} strokeWidth={10 + walls * 6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={walls > 0 ? undefined : '18 12'} />
          <polygon points={`-55,${y + 130} 55,${y + 130} 0,${y + 15}`} fill={wedge > 0 ? ORG : '#8C95A6'} stroke={INK} strokeWidth={7} strokeLinejoin="round" transform={`translate(0 ${wedge > 0 ? Math.sin(f / 4) * 3 : 0})`} />
        </g>
      )}
      {/* pull tab */}
      <g opacity={1 - xray * (solidY > 0 ? 1 : 0.6)}>
        <rect x={-38} y={y - 30} width={76} height={190} rx={34} fill={METAL} stroke={INK} strokeWidth={8} />
        <rect x={-16} y={y + 90} width={32} height={46} rx={14} fill={INK} />
      </g>
    </g>
  );
};

/* ---------- one tooth, side view (hook on top, hollow underneath) ---------- */
const TOOTH_SIDE = 'M -130 60 L -130 -60 L -40 -60 A 40 40 0 0 1 40 -60 L 130 -60 L 130 60 L 42 60 A 42 42 0 0 0 -42 60 Z';
const SideTooth: React.FC<{x: number; y: number; s?: number; fill?: string; hook?: string; hollow?: string}> = ({x, y, s = 1, fill = METAL, hook, hollow}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={TOOTH_SIDE} transform="translate(0 10)" fill="#0007" />
    <path d={TOOTH_SIDE} fill={fill} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {hook && <path d="M -40 -60 A 40 40 0 0 1 40 -60 Z" fill={hook} stroke={INK} strokeWidth={6} />}
    {hollow && <path d="M 42 60 A 42 42 0 0 0 -42 60 Z" fill={hollow} stroke={INK} strokeWidth={6} />}
    <rect x={-110} y={-42} width={40} height={14} rx={7} fill="#fff8" />
  </g>
);

/* ========== scenes ========== */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const icons = ['🧴', '🧲', '⚙️'];
  const sy = interpolate(f, [110, 215], [1330, 560], {...clamp, easing: ease});
  const zipIn = spring({frame: f - 100, fps: FPS, config: {damping: 13}});
  const locked = Math.round(interpolate(f, [110, 215], [0, 100], {...clamp, easing: ease}));
  return (
    <AbsoluteFill>
      {f < 105 ? <Slam words={['no', 'glue?']} at={4} size={130} y={150} />
        : <Big y={140} size={104} at={105}>one tug 👆</Big>}
      {f < 105 && (
        <div style={{position: 'absolute', top: 560, width: '100%', display: 'flex', justifyContent: 'center', gap: 50}}>
          {icons.map((ic, i) => {
            const s = spring({frame: f - 8 - i * 22, fps: FPS, config: {damping: 10}});
            const x = spring({frame: f - 22 - i * 22, fps: FPS, config: {damping: 9}});
            return (
              <div key={i} style={{position: 'relative', width: 240, height: 240, borderRadius: 40, background: CREAM, boxShadow: `0 12px 0 ${INK}`, transform: `scale(${s}) rotate(${(i - 1) * 5}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 140}}>
                {ic}
                <div style={{position: 'absolute', fontFamily: 'B8', fontSize: 230, color: RED, textShadow: OUT, transform: `scale(${x})`, lineHeight: 1}}>✕</div>
              </div>
            );
          })}
        </div>
      )}
      {f < 105 && <Pill text="no magnets · no motor" x={540} y={1000} at={40} bg={PURPLE} size={56} />}
      {f >= 100 && (
        <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
          <g transform={`translate(540 0) scale(${zipIn} 1)`}>
            <Zipper sy={sy} top={330} bottom={1400} />
          </g>
        </svg>
      )}
      {f > 120 && (
        <div style={{position: 'absolute', left: 20, top: 330, width: 330, textAlign: 'center', fontFamily: 'B8', color: '#fff', textShadow: OUT, lineHeight: 1}}>
          <div style={{fontSize: 120, color: YEL}}>~{locked}</div>
          <div style={{fontSize: 50}}>teeth locked</div>
        </div>
      )}
      <Huh mood="curious" x={900} y={1130} h={230} at={150} />
    </AbsoluteFill>
  );
};

const Teeth: React.FC = () => {
  const f = useCurrentFrame();
  const a = spring({frame: f - 2, fps: FPS, config: {damping: 11}});
  const hook = interpolate(f, [30, 40], [0, 1], clamp);
  const hollow = interpolate(f, [75, 85], [0, 1], clamp);
  const drop = spring({frame: f - 125, fps: FPS, config: {damping: 14, stiffness: 120}});
  const AY = 860;
  return (
    <AbsoluteFill>
      {f < 120 ? <Big y={130} size={104} color="#fff">one tooth 🔍</Big>
        : <Big y={130} size={104} at={120} color={GREEN}>they nest! 🧩</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 ${AY}) scale(${1.5 * a}) rotate(${(1 - a) * -20}) translate(-540 ${-AY})`}>
          <SideTooth x={540} y={AY} hook={hook > 0 ? PINK : undefined} hollow={hollow > 0 ? TEAL : undefined} />
          {f > 120 && <SideTooth x={540} y={AY - 120 - (1 - drop) * 500} fill="#EEF1F6" hollow={TEAL} />}
        </g>
        {hook > 0 && f < 120 && (
          <g opacity={hook}>
            <Arrow d="M 250 520 Q 360 520 470 690" color={PINK} progress={hook} w={12} />
          </g>
        )}
        {hollow > 0 && f < 120 && (
          <g opacity={hollow}>
            <Arrow d="M 830 1250 Q 720 1240 610 1010" color={TEAL} progress={hollow} w={12} />
          </g>
        )}
      </svg>
      {f > 30 && f < 120 && <Pill text="hook ⬆️" x={230} y={470} at={30} bg={PINK} size={58} />}
      {f > 75 && f < 120 && <Pill text="hollow ⬇️" x={830} y={1300} at={75} bg={TEAL} color={INK} size={58} />}
      {f > 140 && <Pill text="hook fits the hollow" x={540} y={1300} at={140} bg={GREEN} color={INK} size={54} />}
    </AbsoluteFill>
  );
};

const Offset: React.FC = () => {
  const f = useCurrentFrame();
  const show = spring({frame: f, fps: FPS, config: {damping: 12}});
  const together = interpolate(f, [70, 115], [170, 0], {...clamp, easing: ease});
  const guide = interpolate(f, [25, 55], [0, 1], clamp);
  const hands = f > 135;
  const hs = interpolate(f, [150, 195], [260, 0], {...clamp, easing: ease});
  const fy = [560, 700, 840, 980];
  return (
    <AbsoluteFill>
      {!hands ? <Big y={130} size={110} color="#fff">offset ↕️</Big>
        : <Big y={130} size={104} at={135}>like your fingers 🤲</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!hands && (
          <g transform={`translate(540 0) scale(${show} 1)`}>
            {/* horizontal guides: every left tooth points at a right-side gap */}
            {guide > 0 && together > 20 && [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((i) => {
              const y = 430 + i * P;
              return <line key={i} x1={-150} y1={y} x2={-150 + 300 * guide} y2={y} stroke={YEL} strokeWidth={5} strokeDasharray="12 10" />;
            })}
            <Zipper fixed={together} top={380} bottom={1260} slider={false} />
          </g>
        )}
        {hands && (
          <g>
            {/* left hand */}
            <g transform={`translate(${-hs} 0)`}>
              <rect x={40} y={520} width={300} height={560} rx={110} fill={SKIN} stroke={INK} strokeWidth={9} />
              {fy.map((y, i) => <rect key={i} x={250} y={y - 30} width={330} height={62} rx={31} fill={SKIN} stroke={INK} strokeWidth={8} />)}
              <rect x={90} y={1060} width={200} height={260} fill={TAPE_L} stroke={INK} strokeWidth={9} />
            </g>
            {/* right hand, fingers offset by half a step */}
            <g transform={`translate(${hs} 0)`}>
              <rect x={740} y={590} width={300} height={560} rx={110} fill="#E8B48C" stroke={INK} strokeWidth={9} />
              {fy.map((y, i) => <rect key={i} x={500} y={y + 70 - 30} width={330} height={62} rx={31} fill="#E8B48C" stroke={INK} strokeWidth={8} />)}
              <rect x={790} y={1130} width={200} height={200} fill={TAPE_R} stroke={INK} strokeWidth={9} />
            </g>
          </g>
        )}
      </svg>
      {f > 30 && !hands && <Pill text="tooth ➜ gap" x={540} y={1330} at={30} bg={YEL} color={INK} size={56} />}
      {hands && f > 200 && <Pill text="every finger in a gap" x={540} y={1330} at={200} bg={TEAL} color={INK} size={52} />}
    </AbsoluteFill>
  );
};

const SliderScene: React.FC = () => {
  const f = useCurrentFrame();
  const pop = spring({frame: f - 2, fps: FPS, config: {damping: 10}});
  const xray = interpolate(f, [60, 85], [0, 1], clamp);
  const yl = interpolate(f, [100, 130], [0, 1], clamp);
  const SY = 820;
  return (
    <AbsoluteFill>
      {f < 95 ? <Big y={130} size={104} color="#fff">the slider 🕵️</Big>
        : <Slam words={['a', 'Y', 'inside']} at={95} size={130} y={120} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 ${SY}) scale(${2.1 * pop}) translate(0 ${-SY})`}>
          <Slider y={SY} xray={xray} solidY={interpolate(f, [90, 125], [0, 1], clamp)} />
        </g>
        {yl > 0 && (
          <g>
            <Arrow d={`M 220 1320 L 290 1160`} color={TEAL} progress={yl} w={14} />
            <Arrow d={`M 860 1320 L 790 1160`} color={TEAL} progress={yl} w={14} />
            <Arrow d={`M 540 600 L 540 430`} color={PINK} progress={interpolate(f, [140, 165], [0, 1], clamp)} w={14} />
          </g>
        )}
      </svg>
      {f > 110 && <Pill text="2 lanes in" x={540} y={1340} at={110} bg={TEAL} color={INK} size={52} />}
      {f > 150 && <Pill text="1 lane out" x={800} y={400} at={150} bg={PINK} size={52} />}
    </AbsoluteFill>
  );
};

const Close: React.FC = () => {
  const f = useCurrentFrame();
  const scroll = f * 3.2; // teeth flow upward through the slider
  const walls = interpolate(f, [30, 45], [0, 1], clamp);
  const push = Math.sin(f / 5) * 6;
  const SY = 840;
  return (
    <AbsoluteFill>
      <Big y={120} size={110} color="#fff">zip up ⬆️</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform="translate(540 0)">
          <Zipper sy={SY} top={300} bottom={1400} scroll={scroll} xray={1} walls={walls} hlFrom={SY - 70} />
        </g>
        {walls > 0 && (
          <g>
            <text x={330 + push} y={900} fontFamily="B8" fontSize={110} fill={YEL} stroke={INK} strokeWidth={8} paintOrder="stroke" textAnchor="middle">➡</text>
            <text x={750 - push} y={900} fontFamily="B8" fontSize={110} fill={YEL} stroke={INK} strokeWidth={8} paintOrder="stroke" textAnchor="middle">⬅</text>
          </g>
        )}
      </svg>
      {f > 40 && <Pill text="walls squeeze 🫸🫷" x={540} y={1060} at={40} bg={YEL} color={INK} size={50} />}
      {f > 110 && <Pill text="hook ➜ hollow, one by one" x={540} y={1300} at={110} bg={GREEN} color={INK} size={50} />}
    </AbsoluteFill>
  );
};

const Open: React.FC = () => {
  const f = useCurrentFrame();
  const scroll = -f * 3.2; // teeth flow downward and split
  const wedge = interpolate(f, [35, 50], [0, 1], clamp);
  const ring = spring({frame: f - 40, fps: FPS, config: {damping: 9}});
  const SY = 760;
  return (
    <AbsoluteFill>
      {f < 100 ? <Big y={120} size={110} color="#fff">zip down ⬇️</Big>
        : <Big y={120} size={104} at={100}>the plow 🚜</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform="translate(540 0)">
          <Zipper sy={SY} top={300} bottom={1400} scroll={scroll} xray={1} wedge={wedge} />
          {wedge > 0 && <circle cx={0} cy={SY + 85} r={95 * ring} fill="none" stroke={ORG} strokeWidth={9} strokeDasharray="20 12" />}
        </g>
      </svg>
      {f > 45 && <Pill text="the wedge" x={830} y={860} at={45} bg={ORG} color={INK} size={52} />}
      {f > 130 && <Pill text="pop! rows split apart" x={540} y={1330} at={130} bg={TEAL} color={INK} size={52} />}
      <Huh mood="laughing" x={160} y={1130} h={200} at={150} />
    </AbsoluteFill>
  );
};

const Year: React.FC<{to: number; from: number; at: number; len: number}> = ({to, from, at, len}) => {
  const f = useCurrentFrame();
  return <span>{Math.round(interpolate(f, [at, at + len], [from, to], {...clamp, easing: ease}))}</span>;
};

const FerrisWheel: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => {
  const f = useCurrentFrame();
  const rot = f * 0.6;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M ${-r * 0.7} ${r * 1.35} L 0 0 L ${r * 0.7} ${r * 1.35}`} fill="none" stroke={CREAM} strokeWidth={12} strokeLinecap="round" />
      <g transform={`rotate(${rot})`}>
        <circle r={r} fill="none" stroke={CREAM} strokeWidth={12} />
        {Array.from({length: 8}).map((_, i) => {
          const a = (i * Math.PI) / 4;
          return <line key={i} x1={0} y1={0} x2={Math.cos(a) * r} y2={Math.sin(a) * r} stroke={CREAM} strokeWidth={6} />;
        })}
        {Array.from({length: 8}).map((_, i) => {
          const a = (i * Math.PI) / 4;
          return <g key={'c' + i} transform={`translate(${Math.cos(a) * r} ${Math.sin(a) * r}) rotate(${-rot})`}><rect x={-20} y={0} width={40} height={30} rx={8} fill={[PINK, YEL, TEAL, ORG][i % 4]} stroke={INK} strokeWidth={5} /></g>;
        })}
      </g>
      <circle r={16} fill={YEL} stroke={INK} strokeWidth={5} />
    </g>
  );
};

const Judson: React.FC = () => {
  const f = useCurrentFrame();
  const card = spring({frame: f - 4, fps: FPS, config: {damping: 11}});
  const jam = f > 150 && f < 200 ? Math.sin(f * 2.2) * 10 : 0;
  const slide = interpolate(f, [100, 150], [0, 160], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 110, width: '100%', textAlign: 'center', fontFamily: 'B8', color: YEL, textShadow: OUT, lineHeight: 1, transform: `scale(${card})`}}>
        <div style={{fontSize: 150}}><Year to={1893} from={1850} at={8} len={40} /></div>
        <div style={{fontSize: 56, color: '#fff'}}>Chicago World's Fair 🎡</div>
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g opacity={0.9} transform={`scale(${card})`} style={{transformOrigin: '200px 700px'}}>
          <FerrisWheel x={190} y={640} r={130} />
        </g>
        {/* the clasp locker: a strip of hooks and eyes with a clumsy slide */}
        <g transform={`translate(${jam} 0)`}>
          <rect x={430} y={560} width={110} height={760} rx={14} fill={NAVY} stroke={INK} strokeWidth={8} />
          <rect x={620} y={560} width={110} height={760} rx={14} fill={NAVY} stroke={INK} strokeWidth={8} />
          {Array.from({length: 7}).map((_, i) => (
            <g key={i}>
              <path d={`M 540 ${620 + i * 100} q 50 0 50 25 q 0 25 -30 25`} fill="none" stroke={METAL} strokeWidth={12} strokeLinecap="round" />
              <circle cx={620} cy={645 + i * 100} r={20} fill="none" stroke={METAL2} strokeWidth={10} />
            </g>
          ))}
          <rect x={455} y={1100 - slide} width={250} height={130} rx={24} fill={f > 150 ? RED : METAL} stroke={INK} strokeWidth={9} />
        </g>
        {f > 150 && <text x={890} y={980} fontSize={110} textAnchor="middle">💢</text>}
      </svg>
      {f > 40 && f < 150 && <Pill text="the clasp locker" x={540} y={1360} at={40} bg={PURPLE} size={54} />}
      {f >= 150 && f < 205 && <Pill text="jammed a lot 😬" x={540} y={1360} at={150} bg={RED} size={56} />}
      {f >= 205 && <Pill text="people: meh 🥱" x={540} y={1360} at={205} bg={SKY} color={INK} size={56} />}
      <Huh mood="thinking" x={920} y={1100} h={210} at={190} />
    </AbsoluteFill>
  );
};

const Strip: React.FC<{y: number; n: number; at: number; color: string}> = ({y, n, at, color}) => {
  const f = useCurrentFrame();
  const w = 760, x0 = 160;
  return (
    <g>
      <rect x={x0} y={y} width={w} height={50} rx={10} fill={color} stroke={INK} strokeWidth={7} />
      {Array.from({length: n}).map((_, i) => {
        const s = spring({frame: f - at - i * 5, fps: FPS, config: {damping: 10}});
        const x = x0 + (w / n) * (i + 0.5);
        return <rect key={i} x={x - (w / n) * 0.3} y={y - 70} width={(w / n) * 0.6} height={80} rx={8} fill={METAL} stroke={INK} strokeWidth={6} transform={`translate(${x} ${y}) scale(1 ${s}) translate(${-x} ${-y})`} />;
      })}
    </g>
  );
};

const Sundback: React.FC = () => {
  const f = useCurrentFrame();
  const done = f > 190;
  const c = spring({frame: f - 190, fps: FPS, config: {damping: 9}});
  return (
    <AbsoluteFill>
      {!done ? <Big y={120} size={96} color="#fff">Gideon Sundback 🔧</Big>
        : <div style={{position: 'absolute', top: 100, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 150, color: GREEN, textShadow: OUT, transform: `scale(${c})`}}>1913 ✅</div>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* one-inch ruler */}
        <g>
          <rect x={160} y={330} width={760} height={70} rx={10} fill={YEL} stroke={INK} strokeWidth={7} />
          {Array.from({length: 17}).map((_, i) => <line key={i} x1={160 + i * 47.5} y1={330} x2={160 + i * 47.5} y2={i % 4 === 0 ? 380 : 360} stroke={INK} strokeWidth={5} />)}
          <text x={540} y={460} fontFamily="B8" fontSize={50} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke" textAnchor="middle">1 inch</text>
        </g>
        <Strip y={680} n={4} at={10} color={SKY} />
        <Strip y={1010} n={11} at={70} color={PINK} />
      </svg>
      <div style={{position: 'absolute', top: 750, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 64, color: '#fff', textShadow: OUT}}>before: 4 per inch</div>
      {f > 70 && (
        <div style={{position: 'absolute', top: 1080, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 64, color: YEL, textShadow: OUT}}>
          after: <Count to={11} from={4} at={70} len={55} /> per inch
        </div>
      )}
      {done && <Pill text="it finally works!" x={540} y={1310} at={195} bg={GREEN} color={INK} size={56} />}
    </AbsoluteFill>
  );
};

const Belts: React.FC = () => {
  const f = useCurrentFrame();
  const shirt = spring({frame: f - 4, fps: FPS, config: {damping: 11}});
  const belt = spring({frame: f - 110, fps: FPS, config: {damping: 11}});
  const zipP = interpolate(f, [175, 215], [0, 1], {...clamp, easing: ease});
  const coins = [0, 1, 2];
  return (
    <AbsoluteFill>
      {f < 105 ? <Big y={120} size={96} color="#fff">first big hit? 🤔</Big>
        : <Big y={120} size={100} at={105}>money belts 💵</Big>}
      <div style={{position: 'absolute', top: 245, width: '100%', textAlign: 'center', opacity: f > 20 ? 1 : 0}}>
        <span style={{display: 'inline-block', background: NAVY, color: '#fff', fontFamily: 'B8', fontSize: 44, padding: '4px 26px', borderRadius: 14, boxShadow: `0 6px 0 ${INK}`}}>World War One ⚓</span>
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* sailor shirt, no pockets */}
        <g transform={`translate(540 760) scale(${shirt * (f > 110 ? 0.8 : 1)}) translate(-540 -760)`}>
          <path d="M 330 430 L 440 390 Q 540 470 640 390 L 750 430 L 870 600 L 780 660 L 740 610 L 740 1050 L 340 1050 L 340 610 L 300 660 L 210 600 Z" fill="#F4F6FB" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <path d="M 440 390 L 540 560 L 640 390 L 600 390 L 540 500 L 480 390 Z" fill={NAVY} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <path d="M 510 560 L 540 620 L 570 560 Z" fill={RED} stroke={INK} strokeWidth={6} />
          {f > 50 && f < 110 && (
            <g>
              <rect x={600} y={700} width={100} height={110} rx={10} fill="none" stroke={RED} strokeWidth={8} strokeDasharray="14 10" />
              <text x={650} y={780} fontFamily="B8" fontSize={70} fill={RED} textAnchor="middle">?</text>
            </g>
          )}
          {/* the money belt */}
          <g opacity={belt > 0.02 ? 1 : 0} transform={`translate(${(1 - belt) * -700} 0)`}>
            <rect x={250} y={930} width={580} height={110} rx={20} fill="#7A5A3A" stroke={INK} strokeWidth={9} />
            <line x1={300} y1={985} x2={300 + 480 * zipP} y2={985} stroke={METAL} strokeWidth={16} strokeDasharray="8 6" />
            <rect x={290 + 480 * zipP} y={960} width={40} height={50} rx={8} fill={METAL} stroke={INK} strokeWidth={6} />
            {coins.map((i) => {
              const fall = interpolate(f, [140 + i * 10, 165 + i * 10], [-420, 0], {...clamp, easing: ease});
              return f > 140 + i * 10 && zipP < 0.5 ? <text key={i} x={450 + i * 90} y={990 + fall} fontSize={70} textAnchor="middle">💵</text> : null;
            })}
          </g>
        </g>
      </svg>
      {f > 55 && f < 110 && <Pill text="no pockets! 😱" x={540} y={1310} at={55} bg={RED} size={56} />}
      {f > 200 && <Pill text="zip it, keep it safe 🔒" x={540} y={1310} at={200} bg={GREEN} color={INK} size={52} />}
      <Huh mood="shocked" x={920} y={1080} h={210} at={60} />
    </AbsoluteFill>
  );
};

const Name: React.FC = () => {
  const f = useCurrentFrame();
  const boot = spring({frame: f - 60, fps: FPS, config: {damping: 11}});
  const zipP = interpolate(f, [175, 200], [0, 1], {...clamp, easing: ease});
  const shake = f > 200 && f < 215 ? Math.sin(f * 3) * 8 : 0;
  return (
    <AbsoluteFill>
      {f < 55 ? <Big y={140} size={104} color="#fff">no name? 🏷️</Big>
        : f < 195 ? (
          <div style={{position: 'absolute', top: 100, width: '100%', textAlign: 'center', fontFamily: 'B8', color: YEL, textShadow: OUT, lineHeight: 1}}>
            <div style={{fontSize: 150}}><Year to={1923} from={1913} at={58} len={40} /></div>
            <div style={{fontSize: 52, color: '#fff'}}>rubber boots 🥾</div>
          </div>
        ) : <Slam words={['ZIP!']} at={195} size={200} y={110} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(${540 + shake} 860) scale(${boot}) translate(-540 -860)`}>
          {/* rubber boot (galosh) */}
          <path d="M 400 420 L 640 420 L 650 900 Q 880 920 900 1080 L 900 1160 L 300 1160 L 300 1080 Q 300 1000 380 960 Z" fill={RUBBER} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <rect x={295} y={1140} width={610} height={50} rx={16} fill={INK} />
          {/* zipper running up the boot front */}
          <line x1={520} y1={440} x2={520} y2={1120} stroke="#8A6A1E" strokeWidth={26} />
          {Array.from({length: 17}).map((_, i) => {
            const y = 450 + i * 40;
            const closed = 1120 - 680 * zipP <= y;
            return <rect key={i} x={closed ? 506 : 494} y={y} width={28} height={16} rx={4} fill={METAL} stroke={INK} strokeWidth={3} />;
          })}
          <rect x={496} y={1090 - 680 * zipP} width={48} height={60} rx={10} fill={METAL} stroke={INK} strokeWidth={6} />
        </g>
        {f > 195 && [0, 1, 2].map((i) => (
          <path key={i} d={`M ${640 + i * 40} ${520 + i * 30} q 60 -40 120 0`} fill="none" stroke={YEL} strokeWidth={10} strokeLinecap="round" opacity={interpolate(f, [195 + i * 4, 210 + i * 4], [0, 1], clamp)} />
        ))}
      </svg>
      {f > 210 && (
        <div style={{position: 'absolute', top: 1250, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 90, color: '#fff', textShadow: OUT}}>
          zip ➜ <Marker at={215}>zipper</Marker>
        </div>
      )}
      <Huh mood="laughing" x={900} y={1120} h={200} at={205} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: YEL}, teeth: {C: Teeth, hue: SKY}, offset: {C: Offset, hue: TEAL}, slider: {C: SliderScene, hue: PURPLE},
  close: {C: Close, hue: GREEN}, open: {C: Open, hue: ORG}, judson: {C: Judson, hue: RED}, sundback: {C: Sundback, hue: TEAL},
  belts: {C: Belts, hue: SKY}, name: {C: Name, hue: YEL}, cta: {C: CTA, hue: PINK},
};
