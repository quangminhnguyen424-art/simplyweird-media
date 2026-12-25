import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, random} from 'remotion';
import {FPS, INK, YEL, OUTLINE, clamp, ease, layout} from '../../kit';
import {LadderEpisode, LScene, LSeg, Chip, PushArrow, cue, rnd} from '../../ladder';
import timing from './timing.json';

export const title = "what if your fridge never stopped?";
export const segs = timing as LSeg[];
const P = (n: string) => `hf/fridge/${n}`;
const ICE = '#BFF0FF';

/** Drifting specks so stills never sit frozen. */
const Specks: React.FC<{n?: number; color?: string; vx?: number; vy?: number; r?: number}> = ({n = 34, color = '#fff', vx = 1.2, vy = 2.2, r = 5}) => {
  const f = useCurrentFrame();
  return <svg width={1080} height={1920} style={{position: 'absolute'}}>{Array.from({length: n}, (_, i) => {
    const s = 0.5 + random('s' + i);
    const x = (random('x' + i) * 1080 + f * vx * s + 40 * Math.sin(f / 20 + i) + 10800) % 1080, y = (random('y' + i) * 1920 + f * vy * s + 19200) % 1920;
    return <circle key={i} cx={x} cy={y} r={r * s} fill={color} opacity={0.35 + 0.5 * random('o' + i)} />;
  })}</svg>;
};

/** Kitchen air and loose paper rushing at the door. */
const Suck: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame() - at;
  if (f < 0) return null;
  const tx = 610, ty = 980;
  return <svg width={1080} height={1920} style={{position: 'absolute'}}>
    {Array.from({length: 26}, (_, i) => {
      const a = random('a' + i) * Math.PI * 2, d = 26, p = ((f + random('p' + i) * d) % d) / d;
      const R = 1050 * (1 - p) + 190, r2 = R + 130 * (1 - p) + 25;
      return <line key={i} x1={tx + Math.cos(a) * R} y1={ty + Math.sin(a) * R} x2={tx + Math.cos(a) * r2} y2={ty + Math.sin(a) * r2} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.75 * Math.sin(Math.PI * p)} />;
    })}
    {Array.from({length: 9}, (_, i) => {
      const a = rnd('pa' + i, -0.5, 3.6), d = 30, p = Math.min(1, ((f + i * 7) % d) / d), q = p * p;
      const R = 900 * (1 - q) + 150, s = 1.1 - 0.75 * q;
      return <g key={i} transform={`translate(${tx + Math.cos(a) * R} ${ty + Math.sin(a) * R}) rotate(${f * 14 + i * 50}) scale(${s})`}>
        <rect x={-38} y={-50} width={76} height={100} rx={6} fill={['#FFF6DE', '#fff', '#FFD23F'][i % 3]} stroke={INK} strokeWidth={6} />
        <path d="M -22 -24 H 22 M -22 -2 H 22 M -22 20 H 8" stroke={INK} strokeWidth={5} opacity={0.55} />
      </g>;
    })}
  </svg>;
};

/** Curve that keeps getting closer to the line and never lands on it. */
const Never: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame() - at;
  if (f < 0) return null;
  const inn = interpolate(f, [0, 9], [0, 1], {...clamp, easing: ease});
  const u = interpolate(f, [4, 95], [0, 1], clamp);
  const px = (t: number) => 80 + 760 * t, py = (t: number) => 60 + 300 * (1 - Math.exp(-4.2 * t)) ;
  const N = 60, pts = Array.from({length: Math.max(2, Math.ceil(N * u) + 1)}, (_, i) => { const t = Math.min(u, i / N); return `${px(t)},${py(t)}`; }).join(' ');
  return <div style={{position: 'absolute', left: 80, top: 830, width: 920, height: 500, background: 'rgba(12,16,44,.93)', border: `8px solid ${INK}`, outline: `5px solid ${ICE}`, borderRadius: 34, transform: `translateY(${(1 - inn) * 240}px) scale(${0.8 + 0.2 * inn})`, opacity: inn}}>
    <svg width={904} height={484}>
      <line x1={40} y1={385} x2={864} y2={385} stroke="#fff" strokeWidth={8} strokeDasharray="26 18" />
      <text x={452} y={446} textAnchor="middle" fontFamily="B8" fontSize={48} fill="#fff">ABSOLUTE ZERO</text>
      <polyline points={pts} fill="none" stroke={YEL} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={px(u)} cy={py(u)} r={18 + 3 * Math.sin(f / 3)} fill={YEL} stroke={INK} strokeWidth={6} />
      <text x={820} y={70} textAnchor="end" fontFamily="B6" fontSize={42} fill={YEL}>your fridge</text>
    </svg>
  </div>;
};

const Zs: React.FC = () => {
  const f = useCurrentFrame();
  return <>{[0, 1, 2].map((i) => { const p = ((f + i * 22) % 66) / 66; return <div key={i} style={{position: 'absolute', left: 330 + 90 * p + 20 * Math.sin(p * 8), top: 880 - 230 * p, fontFamily: 'B8', fontSize: 50 + 40 * p, color: '#fff', opacity: Math.sin(Math.PI * p), textShadow: OUTLINE(3)}}>z</div>; })}</>;
};

const scenes: Record<string, LScene> = {
  hook: {shots: [{src: P('hook.mp4'), z: [1, 1.06]}]},
  start: {
    shots: [{src: P('base.jpg'), z: [1.1, 1.3], x: 52, y: 52}, {src: P('base.jpg'), on: 'milk', z: [2.5, 2.7], x: 42, y: 53}, {src: P('base.jpg'), on: 'pickles', z: [2.5, 2.7], x: 63, y: 54}, {src: P('base.jpg'), on: 'one', z: [2.0, 2.5], x: 44, y: 36},
      {src: P('thermo.jpg'), on: 'Then', z: [1.05, 1.15], x: 55, y: 50}, {src: P('thermo.jpg'), on: 'thermostat', z: [1.35, 1.5], x: 58, y: 52, shake: 7}],
  },
  milk: {
    shots: [{src: P('milk.mp4'), rate: 0.78, z: [1.08, 1.02], y: 60}],
    over: ({seg}) => <Chip text="ICE TAKES 9% MORE ROOM" at={cue(seg, 'swells')} y={520} size={50} bg={ICE} rot={-2} />,
  },
  zero: {
    shots: [{src: P('zero.jpg'), z: [1.02, 1.1]}, {src: P('zero.jpg'), on: 'Congratulations', z: [1.75, 1.9], x: 14, y: 76}, {src: P('zero.jpg'), on: 'own', off: -0.1, z: [1.12, 1.04], y: 60}],
    over: ({seg}) => <><Specks n={26} vy={-1.5} vx={0.6} color={ICE} /><Chip text="FREEZER #1" at={cue(seg, 'two')} x={640} y={840} size={50} rot={-4} /><Chip text="FREEZER #2" at={cue(seg, 'freezers')} x={640} y={1180} size={50} bg={YEL} rot={3} /></>,
  },
  forty: {
    shots: [{src: P('forty.jpg'), z: [1.0, 1.06], y: 60}, {src: P('forty.jpg'), on: 'And the mercury', z: [1.5, 1.72], x: 49, y: 70, shake: 2}],
    over: ({seg}) => { const a = cue(seg, 'agree'), m = cue(seg, 'And the mercury'); return <>
      <Chip text="−40 °F" at={cue(seg, 'Fahrenheit')} until={m} x={270} y={530} size={76} rot={-3} /><Chip text="−40 °C" at={cue(seg, 'Celsius')} until={m} x={810} y={530} size={76} rot={3} />
      <Chip text="=" at={a} until={m} x={540} y={530} size={92} bg={YEL} />
      <Chip text="MERCURY: SOLID" at={cue(seg, 'froze')} y={540} size={64} bg={ICE} rot={-2} /></>; },
  },
  antarctica: {
    shots: [{src: P('antarctica.mp4'), rate: 0.6, z: [1.0, 1.08], x: 65, y: 70}, {src: P('antarctica.mp4'), on: 'colder', from: 1.6, rate: 0.6, z: [1.5, 1.7], x: 74, y: 66}],
    over: ({seg}) => <><Specks vx={9} vy={2} /><Chip text="ANTARCTICA, 1983: −128.6 °F" at={cue(seg, 'coldest')} y={530} size={50} rot={-2} /></>,
  },
  snow: {
    shots: [{src: P('snow.mp4'), rate: 0.9, z: [1.02, 1.12]}],
    over: ({seg}) => <Chip text="CO₂ SNOW" at={cue(seg, 'carbon')} y={540} size={76} bg={ICE} rot={-3} />,
  },
  liquid: {
    shots: [{src: P('puddle.mp4'), rate: 0.85, z: [1.02, 1.08]}, {src: P('puddle.mp4'), on: 'A pale', from: 3.0, rate: 0.85, z: [1.45, 1.6], x: 62, y: 70}, {src: P('suck.jpg'), on: 'And your', z: [1.04, 1.2], x: 56, y: 52, shake: 6}],
    over: ({seg}) => <><Chip text="LIQUID AIR" at={cue(seg, 'liquid')} until={cue(seg, 'And your')} y={540} size={76} bg={ICE} rot={-3} /><Suck at={cue(seg, 'And your')} /></>,
  },
  door: {
    shots: [{src: P('puddle.jpg'), z: [1.1, 1.3], x: 35, y: 72}, {src: P('door.jpg'), on: 'Inside', z: [1.9, 2.1], x: 38, y: 45}, {src: P('door.jpg'), on: 'Outside', z: [1.0, 1.04]}, {src: P('door.jpg'), on: 'shoves', z: [1.04, 1.12], x: 45, y: 45, shake: 5}, {src: P('door.mp4'), on: 'So', off: -0.35, rate: 0.8, z: [1.15, 1.25], x: 60, y: 65}],
    over: ({seg}) => { const o = cue(seg, 'shoves'), e = cue(seg, 'So', -0.35), f = useCurrentFrame(); return <>
      <Specks n={22} vy={0.6} vx={0.4} />
      <Chip text="NEAR VACUUM" at={cue(seg, 'almost')} until={cue(seg, 'Outside')} y={560} size={70} bg="#14142B" color="#fff" rot={-2} />
      {f < e ? <>{[0, 1, 2].map((i) => <PushArrow key={i} x={600} y={[475, 610, 745][i]} len={[420, 400, 290][i]} at={o + i * 4} />)}</> : null}
      <Chip text="≈ 14 TONS" at={cue(seg, 'fourteen')} until={e} x={330} y={1010} size={84} bg={YEL} rot={-6} /></>; },
  },
  balloon: {
    shots: [{src: P('balloon.jpg'), z: [1.0, 1.06]}, {src: P('base.jpg'), on: 'Remember', z: [2.0, 2.4], x: 44, y: 36}, {src: P('balloon.jpg'), on: 'Its', z: [1.3, 1.5], x: 45, y: 62}],
    over: ({seg}) => <><Specks n={24} vy={0.8} color={ICE} /><Chip text="LIQUID HELIUM" at={cue(seg, 'liquid')} y={540} size={70} bg={ICE} rot={-3} /></>,
  },
  climb: {
    shots: [{src: P('climb.jpg'), z: [1.0, 1.06]}, {src: P('space.jpg'), on: 'Colder', z: [1.05, 1.2]}, {src: P('climb.mp4'), on: 'And that', rate: 1, z: [1.0, 1.05], y: 50}],
    over: ({seg}) => { const u = cue(seg, 'climbs'); return <><Specks n={30} vy={0.7} />
      <Chip text="OUTER SPACE: −455 °F" at={cue(seg, 'Colder')} until={cue(seg, 'And that')} y={530} size={58} rot={-2} />
      <PushArrow x={235} y={690} len={260} dir="up" at={u} color={ICE} w={38} /><PushArrow x={845} y={690} len={260} dir="up" at={u + 5} color={ICE} w={38} />
      <Chip text="IT REALLY DOES THIS" at={cue(seg, 'walls')} y={530} size={58} bg={YEL} rot={2} /></>; },
  },
  abszero: {
    shots: [{src: P('space.jpg'), z: [1.0, 1.08]}, {src: P('space.jpg'), on: 'Absolute', z: [1.25, 1.4], x: 58, y: 45, shake: 2}, {src: P('space.jpg'), on: 'And here', z: [1.7, 1.85], x: 22, y: 76}, {src: P('space.jpg'), on: 'You can', z: [1.08, 1.16]}],
    over: ({seg}) => <><Specks n={40} vy={-0.8} vx={0.3} /><Chip text="ABSOLUTE ZERO" at={cue(seg, 'Absolute')} until={cue(seg, 'And here')} y={560} size={84} bg={ICE} rot={-3} /><Chip text="NOPE" at={cue(seg, 'no')} until={cue(seg, 'You can')} x={700} y={620} size={110} bg="#FF4040" color="#fff" rot={-8} /><Never at={cue(seg, 'You can')} /></>,
  },
  real: {
    shots: [{src: P('base.jpg'), z: [1.06, 1.14]}, {src: P('base.jpg'), on: 'a switch', z: [1.7, 1.85], x: 55, y: 42}, {src: P('night.jpg'), on: 'That click', z: [1.02, 1.1]}, {src: P('night.jpg'), on: "That's your", z: [1.5, 1.3], x: 24, y: 76}],
    over: ({seg}) => { const f = useCurrentFrame(), c = cue(seg, 'That click'); return <>{f > c ? <Zs /> : null}<Chip text="CLICK!" at={cue(seg, 'off', 0.35)} until={c} x={600} y={620} size={96} bg={YEL} rot={-7} /><Chip text="CLICK!" at={cue(seg, 'click')} until={cue(seg, "That's your")} x={680} y={620} size={96} bg={YEL} rot={6} /></>; },
  },
};

/* ------------------------------------------------------------------ live temperature */
const T: Record<string, number> = {hook: 37, start: 37, milk: 31, zero: 0, forty: -40, antarctica: -129, snow: -222, liquid: -318, door: -370, balloon: -452, climb: -456, abszero: -459.67, real: 37};
const {starts: ST} = layout(segs);
const at = (id: string, phrase = '') => { const i = segs.findIndex((s) => s.id === id); return ST[i] + cue(segs[i], phrase); };
const tempAt = (f: number) => {
  const h = at('hook', 'never'), st = at('start');
  if (f < st) return interpolate(f, [h, st - 4], [37, -459], {...clamp, easing: (t) => t * t});
  let i = segs.length - 1; while (i > 0 && f < ST[i]) i--;
  const id = segs[i].id, prev = segs[i - 1].id;
  if (id === 'start') return interpolate(f, [at('start', 'breaks'), ST[i + 1]], [37, 33], clamp);
  return interpolate(f, [ST[i], ST[i] + 17], [prev === 'start' ? 33 : T[prev], T[id]], {...clamp, easing: ease});
};
const minus = (s: string) => s.replace('-', '−');
const Hud: React.FC<{starts: number[]}> = () => {
  const f = useCurrentFrame();
  const t = tempAt(f), z0 = at('abszero', 'And here'), z1 = at('real');
  let big = Math.round(t).toString(), small = Math.round((t - 32) / 1.8).toString(), size = 210;
  if (f >= at('abszero') && f < z1) {
    big = t < -459.6 ? '-459.67' : t.toFixed(2); small = '-273.15'; size = 170;
    if (f >= z0) { const n = Math.min(8, 1 + Math.floor((f - z0) / 9)); big = '-459.66' + '9'.repeat(n); small = '-273.14' + '9'.repeat(n); size = 170 - 9 * n; }
  }
  let i = segs.length - 1; while (i > 0 && f < ST[i]) i--;
  const k = f - ST[i], bump = 1 + 0.16 * Math.exp(-Math.max(0, k - 14) / 5) * (k >= 14 && i > 1 ? 1 : 0);
  const color = t > 32 ? '#FFD23F' : t > -41 ? '#DDF6FF' : t > -330 ? '#9BE4FF' : '#7FD0FF';
  const frost = interpolate(t, [-459, -200, -40, 32], [0.95, 0.75, 0.45, 0], clamp) * (f < at('start') ? 0.6 : 1);
  return <AbsoluteFill>
    <AbsoluteFill style={{opacity: frost, background: 'radial-gradient(ellipse 80% 76% at 50% 50%, rgba(190,235,255,0) 66%, rgba(190,235,255,.35) 86%, rgba(225,247,255,.8) 100%)'}} />
    <div style={{position: 'absolute', top: 130, left: 0, right: 0, textAlign: 'center', transform: `scale(${bump})`, fontFamily: 'B8', color, fontSize: size, lineHeight: 1, height: 212, display: 'flex', alignItems: 'center', justifyContent: 'center', textShadow: OUTLINE(8), fontVariantNumeric: 'tabular-nums'}}>{minus(big)}<span style={{fontSize: size * 0.62, marginLeft: 10}}>°F</span></div>
    <div style={{position: 'absolute', top: 340, left: 0, right: 0, textAlign: 'center', fontFamily: 'B8', color: '#fff', fontSize: 70, textShadow: OUTLINE(5)}}>{minus(small)} °C</div>
  </AbsoluteFill>;
};

export {scenes};
export const Comp: React.FC = () => <LadderEpisode segs={segs} scenes={scenes} Hud={Hud} />;
