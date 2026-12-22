import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, random} from 'remotion';
import {INK, YEL, RED, OUTLINE, clamp, ease, layout} from '../../kit';
import {LadderEpisode, LScene, LSeg, Chip, cue} from '../../ladder';
import timing from './timing.json';

export const title = "what if your phone's volume never stopped?";
export const segs = timing as LSeg[];
const P = (n: string) => `hf/volume/${n}`;
const HOT = '#FF6A3D';

/** Battery that empties between two frames. */
const Battery: React.FC<{at: number; end: number}> = ({at, end}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = interpolate(f, [at, at + 7], [0, 1], {...clamp, easing: ease});
  const left = interpolate(f, [at + 8, end], [1, 0], clamp);
  const dead = left <= 0, col = left > 0.5 ? '#3DDC84' : left > 0.22 ? YEL : RED;
  return <svg width={1080} height={1920} style={{position: 'absolute'}}>
    <g transform={`translate(540 620) scale(${s}) rotate(${dead ? 0 : Math.sin(f * 1.9) * 2})`}>
      <rect x={-210} y={-85} width={400} height={170} rx={34} fill="#14142B" stroke="#fff" strokeWidth={14} /><rect x={198} y={-36} width={30} height={72} rx={10} fill="#fff" />
      <rect x={-188} y={-63} width={356 * left} height={126} rx={18} fill={col} />
      <text x={-10} y={32} textAnchor="middle" fontFamily="B8" fontSize={92} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">{dead ? 'DEAD' : `${Math.ceil(4 * left)} s`}</text>
    </g>
  </svg>;
};

/** Air as dots. Density follows 1 + A sin(kx - wt), so at A = 1 the stretched part really is empty. */
const Air: React.FC<{seg: LSeg}> = ({seg}) => {
  const f0 = cue(seg, 'Every sound'), f = useCurrentFrame() - f0;
  if (f < 0) return null;
  const vol = cue(seg, 'At this volume') - f0, vac = cue(seg, 'perfect') - f0, sq = cue(seg, 'squeezes') - f0, st = cue(seg, 'stretches') - f0;
  const A = interpolate(f, [0, 14, vol, vac], [0, 0.5, 0.55, 1], clamp);
  const k = (2 * Math.PI) / 720, w = f * 0.045, x0 = -60, x1 = 1660;
  const F = (x: number) => x - (A / k) * (Math.cos(k * x - w) - Math.cos(k * x0 - w));
  const inv = (v: number) => { let a = x0 - 200, b = x1 + 200; for (let i = 0; i < 22; i++) { const m = (a + b) / 2; if (F(m) < v) a = m; else b = m; } return (a + b) / 2; };
  const cols = 89, rows = 11, top = 600, gap = 34;
  // crest and trough nearest the middle
  const near = (ph: number) => { let x = (ph + w) / k; while (x > 900) x -= 720; while (x < 180) x += 720; return x; };
  const crest = near(Math.PI / 2), trough = near(-Math.PI / 2);
  const mid = 1175, amp = 170, floor = mid + amp;
  const wave = Array.from({length: 109}, (_, i) => { const x = i * 10; return `${x},${mid - A * amp * Math.sin(k * x - w)}`; }).join(' ');
  const inn = interpolate(f, [0, 8], [0, 1], clamp);
  const hit = f > vac;
  return <AbsoluteFill style={{opacity: inn, background: 'linear-gradient(180deg,#0B1030 0%,#16205A 45%,#0B1030 100%)'}}>
    <svg width={1080} height={1920}>
      {Array.from({length: cols * rows}, (_, i) => {
        const c = i % cols, r = Math.floor(i / cols);
        const x = inv(x0 + ((c + 0.5 + (random('j' + i) - 0.5) * 0.9) / cols) * (x1 - x0));
        const y = top + r * gap + (random('k' + i) - 0.5) * 22 + Math.sin(f / 4 + i) * 2;
        return <circle key={i} cx={x} cy={y} r={11} fill={['#8FD9FF', '#BFEBFF', '#5CB8F5'][i % 3]} />;
      })}
      <line x1={0} x2={1080} y1={mid} y2={mid} stroke="#fff" strokeWidth={5} strokeDasharray="18 18" opacity={0.55} />
      <text x={40} y={mid - 16} fontFamily="B6" fontSize={40} fill="#fff" opacity={0.85}>normal air</text>
      <line x1={0} x2={1080} y1={floor + 8} y2={floor + 8} stroke={hit ? RED : '#fff'} strokeWidth={hit ? 16 + 4 * Math.sin(f / 2) : 10} />
      <text x={40} y={floor + 62} fontFamily="B8" fontSize={46} fill={hit ? '#FF8080' : '#fff'}>ZERO AIR</text>
      <polyline points={wave} fill="none" stroke={YEL} strokeWidth={16} strokeLinejoin="round" />
    </svg>
    {f >= sq ? <Tag x={crest} y={540} text="SQUEEZE" bg={YEL} age={f - sq} /> : null}
    {f >= st ? <Tag x={trough} y={hit ? 780 : 540} text={hit ? 'NOTHING HERE' : 'STRETCH'} bg={hit ? RED : '#BFEBFF'} color={hit ? '#fff' : INK} age={f - (hit ? vac : st)} /> : null}
  </AbsoluteFill>;
};
const Tag: React.FC<{x: number; y: number; text: string; bg: string; color?: string; age: number}> = ({x, y, text, bg, color = INK, age}) =>
  <div style={{position: 'absolute', left: Math.min(880, Math.max(200, x)), top: y, transform: `translate(-50%,-50%) scale(${interpolate(age, [0, 4, 8], [0, 1.15, 1], clamp)})`, background: bg, color, border: `7px solid ${INK}`, borderRadius: 20, padding: '2px 26px', fontFamily: 'B8', fontSize: 52, whiteSpace: 'nowrap'}}>{text}</div>;

const Rings: React.FC<{x: number; y: number; n?: number; speed?: number}> = ({x, y, n = 4, speed = 26}) => {
  const f = useCurrentFrame();
  return <svg width={1080} height={1920} style={{position: 'absolute'}}>{Array.from({length: n}, (_, i) => { const p = ((f + (i * speed) / n) % speed) / speed; return <circle key={i} cx={x} cy={y} r={120 + 620 * p} fill="none" stroke="#fff" strokeWidth={16 * (1 - p)} opacity={0.75 * (1 - p)} />; })}</svg>;
};

const scenes: Record<string, LScene> = {
  hook: {shots: [{src: P('hook.mp4'), z: [1, 1.05]}, {src: P('base.jpg'), on: 'going', z: [1.5, 2.1], x: 57, y: 54, shake: 9}], over: ({seg}) => { const f = useCurrentFrame(); return f > cue(seg, 'going') ? <Rings x={610} y={1030} speed={14} /> : null; }},
  start: {
    shots: [{src: P('base.jpg'), z: [1.04, 1.12]}, {src: P('base.jpg'), on: 'Normal', z: [1.7, 1.85], x: 22, y: 72}, {src: P('click.jpg'), on: 'But every', z: [1.0, 1.12], x: 60, y: 62}, {src: P('click.jpg'), on: 'the sound', z: [1.35, 1.5], x: 35, y: 62, shake: 3}],
    over: ({seg}) => <Chip text="+10 dB = ×10 POWER" at={cue(seg, 'gets')} y={600} size={70} bg={YEL} rot={-3} />,
  },
  eightyfive: {shots: [{src: P('dance.mp4'), z: [1.0, 1.08], y: 65}], over: ({seg}) => <Chip text="8 HOURS A DAY" at={cue(seg, 'eight')} y={590} size={74} rot={-3} />},
  onefive: {
    shots: [{src: P('dance.mp4'), from: 2.2, rate: 1.3, z: [1.5, 1.6], x: 22, y: 68}, {src: P('hook.mp4'), on: 'And this', from: 0.7, z: [1.25, 1.35], x: 45, y: 62}, {src: P('click.jpg'), on: 'Yours', off: -0.15, z: [1.2, 1.4], x: 58, y: 64, shake: 6}],
    over: ({seg}) => <><Chip text="5 MINUTES A DAY" at={cue(seg, 'five')} until={cue(seg, 'And this')} y={590} size={70} rot={-3} /><Chip text="REAL PHONES STOP HERE" at={cue(seg, 'real')} until={cue(seg, 'Yours', -0.15)} y={590} size={60} bg={RED} color="#fff" rot={2} /></>,
  },
  pain: {shots: [{src: P('pain.mp4'), z: [1.0, 1.05], shake: 4}, {src: P('pain.mp4'), on: 'and starts', from: 2.6, z: [1.6, 1.75], x: 22, y: 68, shake: 6}], over: ({seg}) => <Chip text="PAIN STARTS HERE" at={cue(seg, 'pain')} y={590} size={70} bg={RED} color="#fff" rot={-3} />},
  battery: {
    shots: [{src: P('jet.mp4'), rate: 0.95, z: [1.0, 1.06], shake: 6}, {src: P('jet.mp4'), on: 'eighty', from: 2.4, z: [1.5, 1.65], x: 18, y: 58, shake: 8}, {src: P('jet.mp4'), on: 'Your battery', from: 1, rate: 1, z: [1.45, 1.6], x: 58, y: 56, shake: 7}, {src: P('real.jpg'), on: 'So', off: -0.2, z: [1.5, 1.6], x: 50, y: 60}],
    over: ({seg}) => <><Chip text="JET TAKEOFF, 80 FT AWAY" at={cue(seg, 'jet')} until={cue(seg, 'Your battery')} y={590} size={58} rot={-2} /><Battery at={cue(seg, 'Your battery')} end={cue(seg, 'seconds', 0.35)} /></>,
  },
  windows: {
    shots: [{src: P('windows.jpg'), z: [1.1, 1.3], x: 50, y: 40, shake: 9}, {src: P('windows.mp4'), on: 'The windows', rate: 1.25, z: [1.04, 1.1], shake: 5}, {src: P('windows.mp4'), on: 'Sorry', from: 3.4, z: [1.25, 1.35], x: 50, y: 62}],
  },
  krakatoa: {
    shots: [{src: P('krak.mp4'), rate: 0.85, z: [1.05, 1.1], x: 70, y: 50, shake: 3}, {src: P('krak.mp4'), on: 'From', from: 1.2, rate: 0.7, z: [1.0, 1.04], y: 70}],
    over: ({seg}) => <><Chip text="KRAKATOA, 1883" at={cue(seg, 'Krakatoa')} until={cue(seg, 'From')} y={600} size={70} bg={HOT} color="#fff" rot={-3} /><Chip text="← 100 MILES →" at={cue(seg, 'hundred')} y={1010} size={70} bg={YEL} /></>,
  },
  eardrum: {
    shots: [{src: P('ear.jpg'), z: [1.15, 1.3], x: 50, y: 52, shake: 5}, {src: P('ear.jpg'), on: 'start', z: [2.2, 2.7], x: 60, y: 55, shake: 9}, {src: P('hook.mp4'), on: 'The good', from: 1.2, rate: 0.9, z: [1.3, 1.4], x: 25, y: 66}],
    over: ({seg}) => { const f = useCurrentFrame(), g = cue(seg, 'The good'); return <><Chip text="EARDRUMS BURST" at={cue(seg, 'burst')} until={g} y={600} size={74} bg={RED} color="#fff" rot={-3} />{f > g ? null : <Rings x={150} y={1050} n={3} speed={16} />}<Chip text="WHAT?" at={cue(seg, "can't")} x={330} y={790} size={96} rot={-7} /></>; },
  },
  limit: {
    shots: [{src: P('windows.jpg'), z: [1.7, 2.0], x: 60, y: 55, shake: 10}, {src: P('windows.jpg'), on: 'sound itself', z: [2.4, 2.8], x: 60, y: 55, shake: 14}],
    over: ({seg}) => <><Chip text="THE END OF SOUND" at={cue(seg, 'sound itself')} until={cue(seg, 'Every sound')} y={600} size={70} bg={RED} color="#fff" rot={-3} /><Air seg={seg} /></>,
  },
  shock: {
    shots: [{src: P('click.jpg'), z: [1.2, 1.35], x: 58, y: 64, shake: 8}, {src: P('shock.jpg'), on: 'and it', z: [1.7, 1.2], x: 62, y: 55, shake: 7}, {src: P('shock.mp4'), on: 'shock', off: -0.05, z: [1.05, 1.0], rate: 1.1, shake: 10}],
    over: ({seg}) => <Chip text="SHOCK WAVE" at={cue(seg, 'shock')} y={600} size={96} bg="#fff" rot={-4} />,
  },
  blackhole: {
    shots: [{src: P('shock.mp4'), from: 3.6, z: [1.0, 1.05]}, {src: P('hole.mp4'), on: 'At eleven', z: [1.0, 1.08]}, {src: P('hole.mp4'), on: 'Bigger', from: 3.4, z: [1.2, 1.0], x: 60, y: 50}],
    over: ({seg}) => <><Chip text="(JUST THE MATH)" at={cue(seg, 'math')} until={cue(seg, 'At eleven')} y={600} size={62} rot={2} /><Chip text="BIGGER THAN ALL WE CAN SEE" at={cue(seg, 'Bigger')} y={600} size={52} bg={YEL} rot={-2} /></>,
  },
  real: {
    shots: [{src: P('real.jpg'), z: [1.04, 1.12]}, {src: P('real.jpg'), on: 'your ears', z: [1.7, 1.85], x: 22, y: 68}, {src: P('real.jpg'), on: 'So maybe', z: [1.5, 1.35], x: 48, y: 60}],
    over: ({seg}) => <Chip text="15 MINUTES A DAY" at={cue(seg, 'fifteen')} until={cue(seg, 'So maybe')} y={590} size={70} rot={-3} />,
  },
};

/* ------------------------------------------------------------------ live decibels */
const T: Record<string, number> = {hook: 60, start: 60, eightyfive: 85, onefive: 105, pain: 125, battery: 150, windows: 165, krakatoa: 172, eardrum: 185, limit: 194, shock: 195, blackhole: 1100, real: 100};
const {starts: ST} = layout(segs);
const at = (id: string, phrase = '', off = 0) => { const i = segs.findIndex((s) => s.id === id); return ST[i] + cue(segs[i], phrase, off); };
const roll = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});
const dbAt = (f: number) => {
  if (f < at('start')) return interpolate(f, [at('hook', 'never'), at('start') - 3], [60, 1100], {...clamp, easing: (t) => t * t * t});
  let i = segs.length - 1; while (i > 0 && f < ST[i]) i--;
  const id = segs[i].id, a = ST[i];
  if (id === 'start') return interpolate(f, [at('start', 'every'), at('start', 'from', 0.2)], [60, 70], clamp);
  if (id === 'eightyfive') return roll(f, a, a + 15, 70, 85);
  if (id === 'shock') return f < at('shock', 'click') ? 194 : 195;
  if (id === 'blackhole') return interpolate(f, [at('blackhole', 'keep'), at('blackhole', 'eleven', 0.2)], [195, 1100], {...clamp, easing: (t) => t * t});
  if (id === 'real') { const d = [at('real', 'few'), at('real', 'clicks'), at('real', 'down')].filter((x) => f >= x).length; return d ? 100 - 5 * d : roll(f, a, a + 20, 1100, 100); }
  return roll(f, a, a + 15, T[segs[i - 1].id], T[id]);
};
const power = (db: number) => {
  const e = (Math.round(db) - 60) / 10;
  if (e <= 0) return 'normal talking';
  if (e >= 15) return `×10^${Math.round(e)} the power`;
  const v = 10 ** e, [d, n] = v >= 1e12 ? [1e12, ' trillion'] : v >= 1e9 ? [1e9, ' billion'] : v >= 1e6 ? [1e6, ' million'] : [1, ''];
  const x = v / d; return `×${x >= 100 || d === 1 ? Math.round(Number(x.toPrecision(2))).toLocaleString('en-US') : x >= 10 ? Math.round(x) : Number(x.toPrecision(2))}${n} the power`;
};
const Hud: React.FC<{starts: number[]}> = () => {
  const f = useCurrentFrame(), db = dbAt(f);
  let i = segs.length - 1; while (i > 0 && f < ST[i]) i--;
  const k = f - ST[i], bump = 1 + 0.16 * Math.exp(-Math.max(0, k - 12) / 5) * (k >= 12 && i > 1 ? 1 : 0);
  const color = db < 84 ? '#7CF29A' : db < 104 ? YEL : db < 149 ? '#FF9A3D' : db < 1000 ? '#FF5A5A' : '#fff';
  const heat = interpolate(db, [85, 125, 194], [0, 0.35, 0.8], clamp) * (db > 400 ? 0 : 1);
  const j = interpolate(db, [100, 194], [0, 5], clamp) * (db > 400 ? 0.3 : 1);
  const pw = power(db), m = pw.match(/^×10\^(\d+)(.*)$/);
  const fill = Math.min(1, db / 200);
  return <AbsoluteFill>
    <AbsoluteFill style={{opacity: heat, background: 'radial-gradient(ellipse 80% 76% at 50% 50%, rgba(255,60,30,0) 62%, rgba(255,60,30,.35) 84%, rgba(255,90,40,.85) 100%)'}} />
    <div style={{position: 'absolute', top: 130, left: 0, right: 0, height: 212, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translate(${Math.sin(f * 2.3) * j}px, ${Math.cos(f * 3.1) * j}px) scale(${bump})`, fontFamily: 'B8', color, fontSize: 210, lineHeight: 1, textShadow: OUTLINE(8), fontVariantNumeric: 'tabular-nums'}}>{Math.round(db).toLocaleString('en-US')}<span style={{fontSize: 120, marginLeft: 20}}>dB</span></div>
    <div style={{position: 'absolute', left: 240, top: 340, width: 600, height: 34, borderRadius: 20, background: 'rgba(20,20,43,.8)', border: '6px solid #fff', overflow: 'hidden'}}><div style={{width: `${fill * 100}%`, height: '100%', background: color}} /></div>
    <div style={{position: 'absolute', top: 398, left: 0, right: 0, textAlign: 'center', fontFamily: 'B8', color: '#fff', fontSize: 54, textShadow: OUTLINE(4)}}>{m ? <>×10<sup style={{fontSize: 36}}>{m[1]}</sup>{m[2]}</> : pw}</div>
  </AbsoluteFill>;
};

export {scenes};
export const Comp: React.FC = () => <LadderEpisode segs={segs} scenes={scenes} Hud={Hud} />;
