import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring, Sequence} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'how a key opens a lock';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const BRASS = '#E0B44A', PLUGC = '#F6D985', HOLE = '#2B2B45', STEEL = '#C9D3DF', GREEN = '#5BC27A', WOOD = '#A8693A', WOOD2 = '#C98A4F', PURPLE = '#9B5CFF';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 130, size = 100, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, left: 40, right: 40, textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

/* ---------- geometry of the side cut-away ---------- */
const PX = [250, 370, 490, 610, 730]; // pin centres
const LK = [100, 70, 120, 80, 110]; // key pin lengths
const LD = 100; // driver pin length
const REST = 930; // bottom of a key pin with no key
const SHEAR = 780; // plug top = shear line
const RIGHT = LK.map((l) => REST - SHEAR - l); // lifts that put every gap on the shear line: 50,80,30,70,40
const WRONG = [50, 80, 75, 70, 40]; // third bump too tall
const TIP = 160, SHOULDER = 850;

/** Key top profile (lift above REST) at key-local x. */
const profile = (lifts: number[]) => {
  const pts: [number, number][] = [[TIP, 8], [TIP + 30, 16]];
  PX.forEach((p, i) => {
    pts.push([p - 18, lifts[i]], [p + 18, lifts[i]]);
    if (i < PX.length - 1) pts.push([(p + PX[i + 1]) / 2, Math.max(10, Math.min(lifts[i], lifts[i + 1]) - 22)]);
  });
  pts.push([PX[4] + 50, Math.max(10, lifts[4] - 20)], [SHOULDER - 10, 100], [SHOULDER, 100]);
  return pts;
};
const liftAt = (pts: [number, number][], x: number) => {
  if (x < pts[0][0] || x > pts[pts.length - 1][0]) return 0;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    if (x <= x1) return y0 + ((y1 - y0) * (x - x0)) / Math.max(1e-6, x1 - x0);
  }
  return 0;
};

/** The key drawn side-on. dx = how far it is pulled out to the right. */
const KeySide: React.FC<{lifts: number[]; dx: number; color?: string}> = ({lifts, dx, color = STEEL}) => {
  const pts = profile(lifts);
  const top = pts.map(([x, h]) => `${x + dx},${REST - h}`).join(' ');
  const blade = `${top} ${SHOULDER + dx + 10},${REST - 100} ${SHOULDER + dx + 10},955 ${TIP + dx},955`;
  return (
    <g>
      <polygon points={blade} fill={color} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <line x1={TIP + 40 + dx} y1={942} x2={SHOULDER + dx} y2={942} stroke="#8F9BAA" strokeWidth={6} />
      <rect x={SHOULDER + dx + 5} y={800} width={40} height={180} rx={10} fill={color} stroke={INK} strokeWidth={7} />
      <circle cx={SHOULDER + dx + 140} cy={890} r={105} fill={color} stroke={INK} strokeWidth={8} />
      <circle cx={SHOULDER + dx + 170} cy={890} r={32} fill={HOLE} stroke={INK} strokeWidth={6} />
    </g>
  );
};

const Spring: React.FC<{x: number; y0: number; y1: number}> = ({x, y0, y1}) => {
  const n = 7, h = (y1 - y0) / n;
  let d = `M ${x} ${y0}`;
  for (let i = 0; i < n; i++) d += ` L ${x + (i % 2 ? -18 : 18)} ${y0 + h * (i + 0.5)}`;
  d += ` L ${x} ${y1}`;
  return <path d={d} fill="none" stroke="#D8DEE8" strokeWidth={6} strokeLinejoin="round" />;
};

/** Side cut-away of a pin tumbler lock. */
const LockSide: React.FC<{keyDx?: number | null; lifts?: number[]; pinsIn?: number; shear?: number; labels?: number; bad?: number; good?: number; jiggle?: number}> = ({keyDx = null, lifts = RIGHT, pinsIn = 1, shear = 0, labels = 0, bad = -1, good = 0, jiggle = 0}) => {
  const f = useCurrentFrame();
  const pts = profile(lifts);
  return (
    <g transform={`translate(${keyDx === null ? 50 : -60} 0)`}>
      <rect x={100} y={532} width={780} height={470} rx={30} fill="#0006" />
      <rect x={100} y={520} width={780} height={470} rx={30} fill={BRASS} stroke={INK} strokeWidth={10} />
      <g transform={`translate(0 ${jiggle})`}>
        <rect x={140} y={SHEAR} width={700} height={190} rx={16} fill={PLUGC} stroke={INK} strokeWidth={8} />
        <rect x={140} y={845} width={700} height={115} fill={HOLE} />
      </g>
      {PX.map((p, i) => <rect key={i} x={p - 30} y={560} width={60} height={290} fill={HOLE} stroke={INK} strokeWidth={5} />)}
      {PX.map((p, i) => {
        const drop = spring({frame: f - i * 7, fps: FPS, config: {damping: 13}});
        const inP = pinsIn >= 1 ? 1 : drop * Math.min(1, Math.max(0, pinsIn * 6 - i));
        const lift = keyDx === null ? 0 : liftAt(pts, p - keyDx);
        const kb = REST - lift, kt = kb - LK[i], dt = kt - LD;
        const off = (1 - inP) * -600;
        const isBad = i === bad;
        const crosses = dt < SHEAR - 2 && kt > SHEAR + 2 ? 'driver' : kt < SHEAR - 2 ? 'key' : '';
        return (
          <g key={i} transform={`translate(0 ${off})`} opacity={inP > 0.02 ? 1 : 0}>
            <Spring x={p} y0={562} y1={dt} />
            <rect x={p - 24} y={dt} width={48} height={LD} rx={10} fill={isBad && crosses === 'driver' ? RED : SKY} stroke={INK} strokeWidth={6} />
            <path d={`M ${p - 24} ${kt + 10} Q ${p - 24} ${kt} ${p - 14} ${kt} L ${p + 14} ${kt} Q ${p + 24} ${kt} ${p + 24} ${kt + 10} L ${p + 24} ${kb - 22} L ${p} ${kb} L ${p - 24} ${kb - 22} Z`}
              fill={isBad ? RED : ORG} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            {good > 0 && <circle cx={p} cy={SHEAR} r={18 * good} fill={GREEN} stroke={INK} strokeWidth={5} />}
          </g>
        );
      })}
      {keyDx !== null && <KeySide lifts={lifts} dx={keyDx} />}
      {shear > 0 && (
        <g>
          <line x1={80} y1={SHEAR} x2={80 + 820 * shear} y2={SHEAR} stroke={YEL} strokeWidth={10} strokeDasharray="26 16" strokeDashoffset={-f * 2} />
        </g>
      )}
      {labels > 0 && (
        <g fontFamily="B8" fontSize={44} stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={labels}>
          <text x={260} y={505} fill="#fff" textAnchor="middle">spring</text>
          <text x={500} y={505} fill={SKY} textAnchor="middle">top pin</text>
          <text x={730} y={1068} fill={ORG} textAnchor="middle">bottom pin</text>
          <text x={300} y={1068} fill={PLUGC} textAnchor="middle">the plug</text>
          <line x1={730} y1={1020} x2={730} y2={940} stroke={ORG} strokeWidth={6} />
          <line x1={490} y1={515} x2={490} y2={690} stroke={SKY} strokeWidth={6} />
        </g>
      )}
    </g>
  );
};

/* ---------- front view: the face you see on the door ---------- */
const LockFront: React.FC<{cx: number; cy: number; r?: number; rot?: number; key?: boolean; glow?: string}> = ({cx, cy, r = 220, rot = 0, key = false, glow}) => {
  const pr = r * 0.62;
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <circle r={r + 14} fill="#0006" cy={12} />
      <circle r={r} fill={BRASS} stroke={INK} strokeWidth={10} />
      <rect x={-r * 0.09} y={-r * 0.97} width={r * 0.18} height={r * 0.36} rx={8} fill={HOLE} />
      <g transform={`rotate(${rot})`}>
        <circle r={pr} fill={glow ?? PLUGC} stroke={INK} strokeWidth={9} />
        <path d={`M ${-pr * 0.1} ${-pr * 0.75} L ${pr * 0.1} ${-pr * 0.75} L ${pr * 0.1} ${-pr * 0.2} L ${pr * 0.2} 0 L ${pr * 0.1} ${pr * 0.2} L ${pr * 0.1} ${pr * 0.75} L ${-pr * 0.1} ${pr * 0.75} Z`} fill={HOLE} />
        {key && (
          <g>
            <rect x={-pr * 0.14} y={-pr * 0.8} width={pr * 0.28} height={pr * 1.6} rx={10} fill={STEEL} stroke={INK} strokeWidth={7} />
            <rect x={-pr * 0.55} y={-pr * 0.95} width={pr * 1.1} height={pr * 1.9} rx={pr * 0.5} fill={STEEL} stroke={INK} strokeWidth={8} opacity={0.92} />
            <circle cy={-pr * 0.55} r={pr * 0.16} fill={HOLE} stroke={INK} strokeWidth={5} />
          </g>
        )}
      </g>
    </g>
  );
};

/* ========== scenes ========== */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const k = spring({frame: f - 4, fps: FPS, config: {damping: 11}});
  const ruler = interpolate(f, [70, 100], [0, 1], {...clamp, easing: ease});
  const pts = profile(RIGHT);
  return (
    <AbsoluteFill>
      {f < 70 ? <Slam words={['not', 'a', 'key?']} at={4} size={140} y={150} />
        : <Big y={150} size={120} at={70}>it's a ruler 📏</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 800) rotate(${(1 - k) * -25 + Math.sin(f / 14) * 2}) scale(${0.95 * k}) translate(-630 -880)`}>
          <KeySide lifts={RIGHT} dx={0} />
          {ruler > 0 && PX.map((p, i) => {
            const s = spring({frame: f - 100 - i * 10, fps: FPS, config: {damping: 9}});
            const y = REST - liftAt(pts, p);
            return (
              <g key={i}>
                <line x1={p} y1={y - 8} x2={p} y2={y - 8 - 120 * ruler} stroke={YEL} strokeWidth={6} strokeDasharray="12 10" />
                <g transform={`translate(${p} ${y - 175}) scale(${s})`}>
                  <circle r={44} fill={YEL} stroke={INK} strokeWidth={7} />
                  <text y={18} textAnchor="middle" fontFamily="B8" fontSize={54} fill={INK}>{Math.round(RIGHT[i] / 10)}</text>
                </g>
              </g>
            );
          })}
        </g>
      </svg>
      {f > 170 && <Pill text="secret numbers 🤫" x={540} y={1200} at={170} bg={PINK} size={54} />}
      <Huh mood="curious" x={900} y={1150} h={210} at={20} />
    </AbsoluteFill>
  );
};

const Inside: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [40, 80], [0, 1], {...clamp, easing: ease});
  const door = spring({frame: f, fps: FPS, config: {damping: 12}});
  const tryTurn = f > 150 ? Math.sin((f - 150) * 0.9) * 7 * Math.max(0, 1 - (f - 150) / 60) : f > 110 ? interpolate(f, [110, 125], [0, 9], clamp) : 0;
  return (
    <AbsoluteFill>
      {f < 90 ? <Big y={130} size={96} color="#fff">inside the lock 🔍</Big>
        : <Big y={130} size={110} at={90}>the plug 🔄</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g opacity={1 - zoom} transform={`translate(540 820) scale(${door * (1 + zoom * 2.5)}) translate(${-540 + zoom * -180} -820)`}>
          <rect x={230} y={360} width={620} height={1000} rx={20} fill={WOOD2} stroke={INK} strokeWidth={12} />
          <rect x={300} y={430} width={480} height={360} rx={14} fill="none" stroke={WOOD} strokeWidth={10} />
          <rect x={300} y={880} width={480} height={400} rx={14} fill="none" stroke={WOOD} strokeWidth={10} />
          <circle cx={720} cy={860} r={46} fill={BRASS} stroke={INK} strokeWidth={9} />
          <circle cx={720} cy={860} r={18} fill={PLUGC} stroke={INK} strokeWidth={5} />
        </g>
        {zoom > 0.3 && (
          <g opacity={interpolate(zoom, [0.3, 0.8], [0, 1], clamp)}>
            <LockFront cx={540} cy={780} r={300} rot={tryTurn} glow={f > 90 ? '#FFE8A3' : undefined} />
            {f > 100 && (
              <g>
                <Arrow d="M 330 520 A 290 290 0 0 1 750 520" color={YEL} progress={interpolate(f, [100, 125], [0, 1], clamp)} w={14} />
                <path d="M 742 500 L 780 535 L 728 548" fill={YEL} stroke={INK} strokeWidth={4} opacity={f > 125 ? 1 : 0} />
              </g>
            )}
          </g>
        )}
      </svg>
      {f > 150 && <Pill text="jammed! 🚫" x={540} y={1200} at={150} bg={RED} size={64} />}
    </AbsoluteFill>
  );
};

const Pins: React.FC = () => {
  const f = useCurrentFrame();
  const draw = spring({frame: f, fps: FPS, config: {damping: 13}});
  const pinsIn = interpolate(f, [40, 41], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 130, width: '100%', textAlign: 'center', fontFamily: 'B8', color: YEL, textShadow: OUT, lineHeight: 1}}>
        <div style={{fontSize: 130, transform: `scale(${draw})`}}>5–6 holes</div>
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 760) scale(${draw}) translate(-540 -760)`}>
          {f > 40 ? <PinsDrop /> : <LockSide pinsIn={0} />}
        </g>
      </svg>
      {f > 170 && <Pill text="2 pins + 1 spring each" x={540} y={1160} at={170} bg={TEAL} color={INK} size={52} />}
    </AbsoluteFill>
  );
};
const PinsDrop: React.FC = () => {
  const f = useCurrentFrame();
  // re-based clock so pins fall one by one after the housing is drawn
  return <Offset by={40}><LockSide pinsIn={0.999} labels={interpolate(f, [120, 140], [0, 1], clamp)} /></Offset>;
};
/** Shift the frame clock for children. */
const Offset: React.FC<{by: number; children: React.ReactNode}> = ({by, children}) => <Sequence from={by} layout="none">{children}</Sequence>;

const Blocked: React.FC = () => {
  const f = useCurrentFrame();
  const jig = f > 60 ? Math.sin(f * 1.3) * 5 * (f % 50 < 22 ? 1 : 0) : 0;
  const hl = interpolate(f, [40, 55], [0, 1], clamp);
  return (
    <AbsoluteFill>
      {f < 120 ? <Big y={130} size={100} color="#fff">no key 🙅</Big>
        : <Big y={130} size={104} at={120}>pins = bolts 🔩</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <LockSide jiggle={jig} />
        {hl > 0 && PX.map((p, i) => (
          <g key={i} transform={`translate(${p + 50} ${SHEAR}) scale(${hl})`}>
            <circle r={30} fill={RED} stroke={INK} strokeWidth={6} />
            <path d="M -12 -12 L 12 12 M 12 -12 L -12 12" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
          </g>
        ))}
      </svg>
      {f > 70 && <Pill text="halfway across = stuck" x={540} y={1160} at={70} bg={RED} size={50} />}
      <Huh mood="shocked" x={920} y={1190} h={200} at={95} />
    </AbsoluteFill>
  );
};

const Shear: React.FC = () => {
  const f = useCurrentFrame();
  const line = interpolate(f, [20, 60], [0, 1], {...clamp, easing: ease});
  const zoomIn = interpolate(f, [0, 175], [1, 1.04], clamp);
  return (
    <AbsoluteFill>
      <Big y={130} size={96} color="#fff" at={0}>the magic gap ✨</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 780) scale(${zoomIn}) translate(-540 -780)`}>
          <LockSide shear={line} />
        </g>
      </svg>
      {f > 70 && (
        <div style={{position: 'absolute', top: 1110, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 96, color: '#fff', textShadow: OUT, transform: `scale(${spring({frame: f - 70, fps: FPS, config: {damping: 10}})})`}}>
          <Marker at={85}>shear line</Marker>
        </div>
      )}
      {f > 40 && <Pill text="plug ↓  housing ↑" x={540} y={1300} at={40} bg={PURPLE} size={44} />}
    </AbsoluteFill>
  );
};

const RightKey: React.FC = () => {
  const f = useCurrentFrame();
  const dx = interpolate(f, [15, 150], [760, 0], {...clamp, easing: Easing2});
  const good = spring({frame: f - 160, fps: FPS, config: {damping: 9}});
  return (
    <AbsoluteFill>
      {f < 160 ? <Big y={130} size={96} color="#fff">right key 🔑</Big>
        : <Big y={130} size={104} at={160} color={GREEN}>all lined up ✅</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <LockSide keyDx={dx} lifts={RIGHT} shear={f > 160 ? 1 : 0} good={f > 160 ? good : 0} />
      </svg>
      {f > 60 && f < 160 && <Pill text="bumps lift the pins ⬆️" x={540} y={1160} at={60} bg={TEAL} color={INK} size={50} />}
      {f >= 160 && <Pill text="every gap on the line" x={540} y={1160} at={165} bg={GREEN} color={INK} size={50} />}
    </AbsoluteFill>
  );
};
const Easing2 = (t: number) => t; // steady slide so you can watch the pins ride the bumps

const Turn: React.FC = () => {
  const f = useCurrentFrame();
  const rot = interpolate(f, [10, 55], [0, 90], {...clamp, easing: ease});
  const bolt = interpolate(f, [20, 60], [0, 1], {...clamp, easing: ease});
  const open = interpolate(f, [95, 140], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      {f < 90 ? <Slam words={['click!']} at={50} size={170} y={130} />
        : <Big y={130} size={104} at={90}>you're home 🏠</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={900} y={360} width={140} height={1000} fill="#6C6C8A" stroke={INK} strokeWidth={10} />
        <rect x={925} y={800} width={60} height={110} rx={8} fill={HOLE} stroke={INK} strokeWidth={6} />
        <g transform={`translate(140 0) scale(${1 - open * 0.75} 1) translate(-140 0)`}>
          <rect x={140} y={360} width={760} height={1000} rx={14} fill={WOOD2} stroke={INK} strokeWidth={12} />
          <rect x={210} y={440} width={540} height={330} rx={14} fill="none" stroke={WOOD} strokeWidth={10} />
          <rect x={210} y={1000} width={540} height={290} rx={14} fill="none" stroke={WOOD} strokeWidth={10} />
          <rect x={560 - bolt * 120} y={825} width={400} height={60} rx={10} fill={STEEL} stroke={INK} strokeWidth={8} />
          <LockFront cx={520} cy={855} r={150} rot={rot} key glow={rot > 80 ? '#C8F7D2' : undefined} />
        </g>
        {f > 100 && <text x={1000} y={700} fontSize={90} textAnchor="middle" opacity={open}>✨</text>}
      </svg>
      {f > 25 && f < 95 && <Pill text="bolt slides back ⬅️" x={540} y={1300} at={25} bg={TEAL} color={INK} size={50} />}
    </AbsoluteFill>
  );
};

const WrongKey: React.FC = () => {
  const f = useCurrentFrame();
  const dx = interpolate(f, [10, 100], [760, 0], {...clamp, easing: ease});
  const fail = f > 110;
  const shake = fail && f < 140 ? Math.sin(f * 2) * 8 : 0;
  return (
    <AbsoluteFill>
      {!fail ? <Big y={130} size={96} color="#fff">wrong key? 🤨</Big>
        : <Big y={130} size={104} at={110} color={RED}>one pin off ❌</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(${shake} 0)`}>
          <LockSide keyDx={dx} lifts={WRONG} shear={fail ? 1 : 0} bad={fail ? 2 : -1} />
        </g>
      </svg>
      {fail && <Pill text="plug stays stuck 🔒" x={540} y={1160} at={130} bg={RED} size={52} />}
      <Huh mood="laughing" x={920} y={1200} h={190} at={140} />
    </AbsoluteFill>
  );
};

const Year: React.FC<{to: number; from: number; at: number; len: number}> = ({to, from, at, len}) => {
  const f = useCurrentFrame();
  return <span>{Math.round(interpolate(f, [at, at + len], [from, to], {...clamp, easing: ease}))}</span>;
};

const History: React.FC = () => {
  const f = useCurrentFrame();
  const c1 = spring({frame: f - 10, fps: FPS, config: {damping: 11}});
  const c2 = spring({frame: f - 120, fps: FPS, config: {damping: 11}});
  const line = interpolate(f, [100, 130], [0, 1], {...clamp, easing: ease});
  const card = (s: number, top: number, bg: string): React.CSSProperties => ({position: 'absolute', left: 90, width: 900, top, height: 440, background: bg, borderRadius: 40, boxShadow: `0 14px 0 ${INK}`, transform: `scale(${s}) rotate(${(1 - s) * -6}deg)`, boxSizing: 'border-box', padding: '26px 40px', fontFamily: 'B8', color: INK});
  return (
    <AbsoluteFill>
      <Big y={135} size={86} color="#fff">the Yales 🔐</Big>
      <div style={card(c1, 290, CREAM)}>
        <div style={{fontSize: 120, lineHeight: 1, color: PINK}}><Year to={1848} from={1800} at={12} len={35} /></div>
        <div style={{fontSize: 58}}>Linus Yale Sr.</div>
        <div style={{fontSize: 42, fontFamily: 'B6', color: '#555'}}>builds the pin lock</div>
      </div>
      <div style={card(c2, 830, '#DFF4FF')}>
        <div style={{fontSize: 120, lineHeight: 1, color: TEAL}}><Year to={1861} from={1848} at={122} len={30} /></div>
        <div style={{fontSize: 58}}>his son, Linus Jr.</div>
        <div style={{fontSize: 42, fontFamily: 'B6', color: '#555'}}>patents the flat, jagged key</div>
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(820 460) scale(${c1 * 0.38})`}>
          <LockFront cx={0} cy={0} r={220} />
        </g>
        <g transform={`translate(800 930) scale(${c2 * 0.3}) rotate(${Math.sin(f / 12) * 3}) translate(-630 -880)`}>
          <KeySide lifts={RIGHT} dx={0} />
        </g>
        <Arrow d="M 140 735 L 140 825" color={YEL} progress={line} w={12} />
      </svg>
    </AbsoluteFill>
  );
};

const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const scene = spring({frame: f - 4, fps: FPS, config: {damping: 12}});
  const keyIn = interpolate(f, [80, 125], [0, 1], {...clamp, easing: ease});
  const lift = interpolate(f, [130, 150], [0, 1], {...clamp, easing: ease});
  const slide = interpolate(f, [160, 195], [0, 1], {...clamp, easing: ease});
  const holes = [380, 470, 560, 650];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 110, width: '100%', textAlign: 'center', fontFamily: 'B8', color: YEL, textShadow: OUT, lineHeight: 1, transform: `scale(${scene})`}}>
        <div style={{fontSize: 130}}>≈ <Count to={4000} at={10} len={50} /></div>
        <div style={{fontSize: 60, color: '#fff'}}>years ago 🏺</div>
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 860) scale(${scene}) translate(-540 -860)`}>
          {/* wall + doorway */}
          <rect x={60} y={520} width={960} height={720} fill="#E8C98E" stroke={INK} strokeWidth={10} />
          {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={60} y1={640 + i * 130} x2={1020} y2={640 + i * 130} stroke="#C9A66A" strokeWidth={6} />)}
          {/* the bolt */}
          <g transform={`translate(${-slide * 220} 0)`}>
            <rect x={240} y={800} width={700} height={100} rx={12} fill={WOOD} stroke={INK} strokeWidth={9} />
            {holes.map((x, i) => <rect key={i} x={x - 18} y={800} width={36} height={50} fill="#5A3518" />)}
          </g>
          {/* lock box with pins */}
          <rect x={320} y={620} width={400} height={185} rx={10} fill={WOOD2} stroke={INK} strokeWidth={9} />
          {holes.map((x, i) => (
            <rect key={i} x={x - 15} y={735 - 50 * lift} width={30} height={110} rx={8} fill="#F1D3A0" stroke={INK} strokeWidth={6} />
          ))}
          {/* the giant wooden key */}
          <g transform={`translate(${(1 - keyIn) * 700 - slide * 220} ${-lift * 50})`}>
            <rect x={340} y={890} width={820} height={60} rx={14} fill={WOOD2} stroke={INK} strokeWidth={9} />
            {holes.map((x, i) => <rect key={i} x={x - 13} y={850} width={26} height={44} rx={6} fill={WOOD2} stroke={INK} strokeWidth={6} />)}
          </g>
        </g>
      </svg>
      {f > 120 && <Pill text="wooden key: up to 2 feet 📏" x={540} y={1330} at={120} bg={ORG} color={INK} size={50} />}
      {f > 40 && f <= 120 && <Pill text="wooden pins, same trick" x={540} y={1330} at={40} bg={TEAL} color={INK} size={50} />}
      <Huh mood="shocked" x={940} y={1140} h={190} at={170} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: YEL}, inside: {C: Inside, hue: SKY}, pins: {C: Pins, hue: TEAL}, blocked: {C: Blocked, hue: RED},
  shear: {C: Shear, hue: YEL}, rightkey: {C: RightKey, hue: TEAL}, turn: {C: Turn, hue: GREEN}, wrongkey: {C: WrongKey, hue: RED},
  history: {C: History, hue: PURPLE}, twist: {C: Twist, hue: ORG}, cta: {C: CTA, hue: PINK},
};
