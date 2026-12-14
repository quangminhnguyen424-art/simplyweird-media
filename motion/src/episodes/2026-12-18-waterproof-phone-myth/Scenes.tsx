import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, SwapCards, Count, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'is your waterproof phone waterproof?';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const WATER = '#5FB8FF', DEEP = '#2F6FD6', PURPLE = '#9B5CFF', GREEN = '#5BC27A', SCREEN = '#3B4BA8', GLUE = '#FFD23F', SAND = '#E8C77A';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 140, size = 100, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, left: 40, right: 40, textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

const T: React.FC<{x: number; y: number; size?: number; children: React.ReactNode; o?: number; color?: string; anchor?: 'middle' | 'start' | 'end'}> = ({x, y, size = 60, children, o = 1, color = '#fff', anchor = 'middle'}) => (
  <text x={x} y={y} fontSize={size} textAnchor={anchor} fontFamily="B8" fill={color} stroke={INK} strokeWidth={7} paintOrder="stroke" opacity={o}>{children}</text>
);

/* ---------- the phone: origin = centre, 300 x 600 at s=1 ---------- */
const Phone: React.FC<{x: number; y: number; s?: number; rot?: number; f: number; face?: 'ok' | 'worried' | 'dead'; shine?: boolean}> = ({x, y, s = 1, rot = 0, f, face = 'ok', shine}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-300} width={300} height={600} rx={46} fill="#2B2B45" stroke={INK} strokeWidth={10} />
    <rect x={-128} y={-270} width={256} height={540} rx={30} fill={face === 'dead' ? '#111122' : SCREEN} />
    <rect x={-40} y={-262} width={80} height={18} rx={9} fill={INK} />
    <rect x={-18} y={281} width={36} height={12} rx={6} fill="#9AA0C0" />
    {face !== 'dead' && (
      <g>
        <circle cx={-50} cy={-40} r={16} fill="#fff" />
        <circle cx={50} cy={-40} r={16} fill="#fff" />
        {face === 'ok'
          ? <path d="M-55,30 Q0,80 55,30" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" />
          : <path d="M-50,60 Q0,30 50,60" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" />}
        {face === 'worried' && <path d={`M60,${-20 + ((f * 2) % 50)} q10,18 0,26 q-10,-8 0,-26`} fill={WATER} />}
      </g>
    )}
    {face === 'dead' && <g stroke="#666688" strokeWidth={14} strokeLinecap="round"><path d="M-70,-60 l40,40 M-30,-60 l-40,40 M30,-60 l40,40 M70,-60 l-40,40" /></g>}
    {shine && [[-100, -230], [110, -180], [-110, 200]].map(([dx, dy], i) => (
      <path key={i} d={`M${dx},${dy - 22} l6,16 l16,6 l-16,6 l-6,16 l-6,-16 l-16,-6 l16,-6 Z`} fill="#fff" opacity={0.5 + 0.5 * Math.sin(f / 4 + i * 2)} />
    ))}
  </g>
);

/* a glass tank of water; water surface at y=top+40 */
const Tank: React.FC<{x: number; y: number; w: number; h: number; f: number; still?: boolean; color?: string}> = ({x, y, w, h, f, still, color = WATER}) => {
  const amp = still ? 3 : 14;
  const wave = Array.from({length: 13}).map((_, i) => {
    const px = x + (i / 12) * w;
    const py = y + 40 + Math.sin(f / 6 + i * 0.9) * amp;
    return `${i === 0 ? 'M' : 'L'}${px},${py}`;
  }).join(' ');
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={26} fill="#ffffff14" stroke={INK} strokeWidth={10} />
      <path d={`${wave} L${x + w},${y + h} L${x},${y + h} Z`} fill={color} opacity={0.55} />
      <path d={wave} fill="none" stroke="#fff" strokeWidth={6} opacity={0.7} />
    </g>
  );
};

const Bubbles: React.FC<{x: number; y: number; f: number; n?: number; spread?: number; rise?: number}> = ({x, y, f, n = 6, spread = 160, rise = 380}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const t = ((f + i * 11) % 48) / 48;
      return <circle key={i} cx={x - spread / 2 + (i / Math.max(1, n - 1)) * spread + Math.sin(f / 5 + i) * 10} cy={y - t * rise} r={9 + (i % 3) * 5} fill="none" stroke="#fff" strokeWidth={4} opacity={1 - t} />;
    })}
  </g>
);

/* ---------- 1. hook: phone already sinking; "waterproof" sticker gets crossed out, warranty stamp ---------- */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const sink = interpolate(f, [0, 60], [560, 860], {...clamp, easing: ease});
  const strike = interpolate(f, [38, 52], [0, 1], {...clamp, easing: ease});
  const card = spring({frame: f - 72, fps: FPS, config: {damping: 9}});
  const stamp = spring({frame: f - 92, fps: FPS, config: {damping: 7, stiffness: 200}});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 130, width: '100%', textAlign: 'center'}}>
        <span style={{position: 'relative', display: 'inline-block', fontFamily: 'B8', fontSize: 120, color: '#fff', textShadow: OUT}}>
          "WATERPROOF"
          <span style={{position: 'absolute', left: -10, right: -10, top: '48%', height: 18, borderRadius: 9, background: RED, transformOrigin: 'left', transform: `scaleX(${strike}) rotate(-4deg)`}} />
        </span>
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Tank x={200} y={500} w={680} h={820} f={f} />
        <Phone x={540} y={sink} s={0.62} rot={Math.sin(f / 5) * 8} f={f} face={f > 50 ? 'worried' : 'ok'} />
        <Bubbles x={540} y={1250} f={f} n={7} spread={300} rise={600} />
      </svg>
      {f > 70 && (
        <div style={{position: 'absolute', left: 560, top: 1020, width: 440, padding: '22px 26px', borderRadius: 30, background: CREAM, boxShadow: OUT,
          transform: `scale(${card}) rotate(${-6 + (1 - card) * 10}deg)`, fontFamily: 'B8', color: INK, textAlign: 'center'}}>
          <div style={{fontSize: 50}}>📄 warranty</div>
          <div style={{fontFamily: 'B6', fontSize: 34, color: '#555'}}>liquid damage:</div>
          <div style={{height: 104}} />
          <div style={{position: 'absolute', left: 30, right: 30, top: 146, border: `8px solid ${RED}`, borderRadius: 18, color: RED, fontSize: 54, padding: '4px 0',
            transform: `scale(${2 - stamp}) rotate(-5deg)`, opacity: stamp > 0.05 ? 1 : 0, background: '#FFF6DEdd'}}>NOT COVERED</div>
        </div>
      )}
      <Huh mood="shocked" x={170} y={1030} h={230} at={14} />
    </AbsoluteFill>
  );
};

/* ---------- 2. IP68 decoded: 6 = dust, then at 7.0 s a dunk for 8 ---------- */
const Code: React.FC = () => {
  const f = useCurrentFrame();
  const dunk = f >= 122; // the word 'eight'
  const shield = f >= 79; // = 7.0 s into the video: dust shield pops (visual change for the Facebook drop-off point)
  const ring = spring({frame: f - 79, fps: FPS, config: {damping: 8}});
  const six = spring({frame: f - 79, fps: FPS, config: {damping: 9}});
  const drop = interpolate(f, [124, 175], [420, 1010], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      {/* the code itself, digits light up in turn */}
      <div style={{position: 'absolute', top: 130, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: dunk ? 120 : 200, lineHeight: 1, textShadow: OUT}}>
        <span style={{color: '#fff'}}>IP</span>
        <span style={{color: !dunk ? YEL : '#ffffff66', display: 'inline-block', transform: `scale(${!dunk ? 0.9 + 0.2 * six : 1})`}}>6</span>
        <span style={{color: dunk ? SKY : '#ffffff66', display: 'inline-block', transform: `scale(${dunk ? 1.25 : 1})`}}>8</span>
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!dunk && (
          <g>
            {/* dust storm bouncing off a phone */}
            <Phone x={540} y={860} s={0.8} f={f} face="ok" />
            {shield && <ellipse cx={540} cy={860} rx={190 + 120 * ring} ry={290 + 120 * ring} fill={TEAL} fillOpacity={0.15} stroke={TEAL} strokeWidth={14} opacity={Math.min(1, ring)} />}
            {Array.from({length: 22}).map((_, i) => {
              const t = ((f * 1.4 + i * 13) % 60) / 60;
              const side = i % 2 ? 1 : -1;
              const y0 = 560 + ((i * 71) % 560);
              const x = side > 0 ? 1040 - t * 360 * (t < 0.55 ? 1 : 0) - (t >= 0.55 ? 198 - (t - 0.55) * 300 : 0) : 40 + t * 360 * (t < 0.55 ? 1 : 0) + (t >= 0.55 ? 198 - (t - 0.55) * 300 : 0);
              const away = shield ? Math.min(1, (f - 79) / 25) : 0;
              const ang = (i / 22) * Math.PI * 2;
              const bx = shield ? 540 + Math.cos(ang) * (300 + away * 420) : x;
              const by = shield ? 860 + Math.sin(ang) * (360 + away * 420) : y0 + Math.sin(f / 4 + i) * 10;
              return <circle key={i} cx={bx} cy={by} r={8 + (i % 3) * 4} fill={SAND} stroke={INK} strokeWidth={3} opacity={1 - away * 0.7} />;
            })}
            <g transform={`translate(540 1330) scale(${six})`}><T x={0} y={0} size={68} color={YEL}>6 = top score for dust</T></g>
          </g>
        )}
        {dunk && (
          <g>
            <Tank x={170} y={420} w={740} h={940} f={f} />
            {/* depth ruler, 1 m mark */}
            <line x1={150} y1={470} x2={150} y2={1340} stroke="#fff" strokeWidth={8} />
            {[0, 1, 2, 3].map((k) => <g key={k}><line x1={130} y1={470 + k * 290} x2={170} y2={470 + k * 290} stroke="#fff" strokeWidth={8} /><T x={110} y={490 + k * 290} size={44} anchor="end">{k}m</T></g>)}
            <line x1={170} y1={760} x2={910} y2={760} stroke={YEL} strokeWidth={8} strokeDasharray="26 16" />
            <Phone x={540} y={drop} s={0.5} rot={Math.sin(f / 6) * 6} f={f} face="ok" />
            <Bubbles x={540} y={drop - 170} f={f} n={5} spread={160} rise={260} />
            <T x={880} y={1310} size={76} color={YEL} anchor="end">{Math.max(0, (drop - 470) / 290).toFixed(1)} m</T>
          </g>
        )}
      </svg>
      {dunk && <Pill text="8 = stays underwater past 1 m" x={540} y={340} at={126} bg={DEEP} size={52} />}
    </AbsoluteFill>
  );
};

/* ---------- 3. the maker picks the depth: two water columns ---------- */
const Depth: React.FC = () => {
  const f = useCurrentFrame();
  const scale = 120; // px per metre
  const a = interpolate(f, [40, 130], [0, 6], {...clamp, easing: ease});
  const b = interpolate(f, [140, 190], [0, 1.5], {...clamp, easing: ease});
  const top = 420;
  return (
    <AbsoluteFill>
      <Big y={130} size={96} color="#fff">the maker picks 🎯</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* left column: 6 m */}
        <rect x={150} y={top} width={330} height={6 * scale + 90} rx={24} fill={DEEP} opacity={0.6} stroke={INK} strokeWidth={8} />
        {/* right column: 1.5 m */}
        <rect x={600} y={top} width={330} height={6 * scale + 90} rx={24} fill="#ffffff10" stroke={INK} strokeWidth={8} />
        <rect x={600} y={top} width={330} height={1.5 * scale + 60} rx={24} fill={WATER} opacity={0.6} />
        {[0, 1, 2, 3, 4, 5, 6].map((m) => <g key={m}><line x1={480} y1={top + 40 + m * scale} x2={600} y2={top + 40 + m * scale} stroke="#ffffff55" strokeWidth={4} /><T x={540} y={top + 56 + m * scale} size={40}>{m}m</T></g>)}
        <Phone x={315} y={top + 40 + a * scale} s={0.22} f={f} face="ok" />
        <Phone x={765} y={top + 40 + b * scale} s={0.22} f={f} face="ok" />
        <T x={315} y={top - 24} size={56} color={YEL}>newer iPhones</T>
        <T x={765} y={top - 24} size={56} color={YEL}>Galaxy</T>
        <T x={315} y={top + 40 + a * scale + 120} size={66} color="#fff">{a.toFixed(1)} m</T>
        {f > 140 && <T x={765} y={top + 40 + b * scale + 120} size={66} color="#fff">{b.toFixed(1)} m</T>}
      </svg>
      <Pill text="⏱ 30 min" x={315} y={1370} at={100} bg={PINK} size={50} />
      <Pill text="⏱ 30 min" x={765} y={1370} at={190} bg={PINK} size={50} />
      <Huh mood="thinking" x={540} y={1250} h={150} at={150} />
    </AbsoluteFill>
  );
};

/* ---------- 4. the gentle lab test, then what it never tests ---------- */
const Lab: React.FC = () => {
  const f = useCurrentFrame();
  const part2 = f >= 130;
  const lower = interpolate(f, [10, 110], [520, 900], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      {!part2 && <Big y={130} size={100} color="#fff">the lab test 🧪</Big>}
      {!part2 && (
        <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
          {/* crane arm lowering the phone on a string */}
          <rect x={160} y={330} width={760} height={30} rx={15} fill="#9AA6BD" stroke={INK} strokeWidth={6} />
          <line x1={540} y1={360} x2={540} y2={lower - 190} stroke="#fff" strokeWidth={5} />
          <Tank x={240} y={640} w={600} h={680} f={f} still />
          <Phone x={540} y={lower} s={0.6} f={f} face="ok" shine />
          <T x={540} y={1390} size={54} color={SKY}>still · fresh · slow</T>
        </svg>
      )}
      {!part2 && <Pill text="brand-new ✨" x={860} y={520} at={50} bg={TEAL} size={48} />}
      {part2 && <SwapCards before="pool · sea · splashes" after="none of those are tested" label="the test skips..." at={132} y={300} />}
      {part2 && (
        <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
          {[0, 1, 2].map((i) => {
            const s = spring({frame: f - 180 - i * 8, fps: FPS, config: {damping: 9}});
            return <g key={i} transform={`translate(${250 + i * 290} 1150) scale(${s})`}>
              <circle r={100} fill="#ffffff18" stroke={INK} strokeWidth={8} />
              <text y={40} fontSize={110} textAnchor="middle">{['🏊', '🌊', '💦'][i]}</text>
              <path d="M-70,-70 L70,70 M70,-70 L-70,70" stroke={RED} strokeWidth={18} strokeLinecap="round" />
            </g>;
          })}
        </svg>
      )}
      <Huh mood="curious" x={f < 130 ? 160 : 930} y={f < 130 ? 500 : 760} h={170} at={20} />
    </AbsoluteFill>
  );
};

/* ---------- 5. it's mostly glue, and glue wears out ---------- */
const Glue: React.FC = () => {
  const f = useCurrentFrame();
  const lift = interpolate(f, [20, 60], [0, 1], {...clamp, easing: ease});
  const years = interpolate(f, [110, 200], [0, 2], clamp);
  const aging = f >= 110;
  const gaps = Math.min(1, Math.max(0, (years - 0.4) / 1.4));
  const cx = 540, cy = 880;
  // glue ring as a dashed path; dash gaps grow with age
  const dash = 60 - gaps * 40, gap = 2 + gaps * 34;
  return (
    <AbsoluteFill>
      {f < 100 ? <Slam words={['MOSTLY', 'GLUE']} at={0} y={130} size={150} gap={7} /> : <Big y={140} size={100}>year <Count to={2} at={110} len={90} /> ⏳</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* phone body (frame) */}
        <rect x={cx - 230} y={cy - 420} width={460} height={840} rx={60} fill="#2B2B45" stroke={INK} strokeWidth={10} />
        <rect x={cx - 190} y={cy - 360} width={380} height={300} rx={20} fill="#2E9E6A" stroke={INK} strokeWidth={6} />
        <rect x={cx - 120} y={cy - 300} width={160} height={120} rx={12} fill="#1C1C30" />
        <rect x={cx - 190} y={cy - 20} width={380} height={360} rx={20} fill="#C0C6DA" stroke={INK} strokeWidth={6} />
        <T x={cx} y={cy + 190} size={54} color={INK}>battery</T>
        {/* glue gasket */}
        <rect x={cx - 210} y={cy - 400} width={420} height={800} rx={50} fill="none" stroke={GLUE} strokeWidth={22}
          strokeDasharray={`${dash} ${gap}`} opacity={1} />
        {/* screen lifting off to reveal the glue */}
        <g transform={`translate(${lift * 250} ${-lift * 140}) rotate(${lift * 12} ${cx} ${cy})`} opacity={aging ? 0 : 1}>
          <rect x={cx - 230} y={cy - 420} width={460} height={840} rx={60} fill={SCREEN} stroke={INK} strokeWidth={10} opacity={0.92} />
          <rect x={cx - 40} y={cy - 405} width={80} height={20} rx={10} fill={INK} />
        </g>
        {/* water sneaking through the gaps */}
        {aging && Array.from({length: 8}).map((_, i) => {
          const t = ((f + i * 9) % 40) / 40;
          const side = i % 2 ? 1 : -1;
          const y = cy - 300 + ((i * 113) % 600);
          return <path key={i} d={`M${cx + side * (330 - t * 140)},${y} q12,20 0,30 q-12,-10 0,-30`} fill={WATER} stroke={INK} strokeWidth={4} opacity={gaps * (1 - t * 0.5)} />;
        })}
        {!aging && f > 60 && <T x={cx} y={cy + 520} size={60} color={GLUE}>this yellow line = the seal</T>}
      </svg>
      {aging && <Pill text="repair experts: iFixit 🔧" x={540} y={1370} at={150} bg={PINK} size={50} />}
      <Huh mood="explaining" x={920} y={1080} h={200} at={30} />
    </AbsoluteFill>
  );
};

/* ---------- 6. the A$14 million fine ---------- */
const Fine: React.FC = () => {
  const f = useCurrentFrame();
  const court = f >= 105;
  const bang = court ? spring({frame: f - 112, fps: FPS, config: {damping: 7, stiffness: 220}}) : 0;
  const hammer = court ? interpolate(f, [105, 112, 120], [-50, 10, -20], clamp) : 0;
  return (
    <AbsoluteFill>
      {!court ? <Big y={130} size={92} color="#fff">2016-2018 ads 📺</Big> : <Big y={130} size={92} at={105}>2022 · Australia ⚖️</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!court && (
          <g>
            {/* billboard: phone in the sea */}
            <rect x={120} y={380} width={840} height={760} rx={36} fill={CREAM} stroke={INK} strokeWidth={10} />
            <rect x={150} y={410} width={780} height={700} rx={24} fill="#8FD3FF" />
            <circle cx={800} cy={520} r={70} fill={YEL} stroke={INK} strokeWidth={6} />
            <path d={`M150,${820 + Math.sin(f / 6) * 10} Q350,${780 + Math.sin(f / 5) * 20} 540,${820} T930,${820} L930,1110 L150,1110 Z`} fill={DEEP} opacity={0.85} />
            <Phone x={460} y={850 + Math.sin(f / 7) * 18} s={0.4} rot={-10 + Math.sin(f / 9) * 8} f={f} face="ok" />
            {Array.from({length: 6}).map((_, i) => {
              const t = ((f + i * 8) % 30) / 30;
              return <circle key={i} cx={420 + i * 20} cy={760 - t * 120} r={10} fill="#fff" opacity={1 - t} />;
            })}
            <T x={540} y={1230} size={66} color={YEL}>pools! the sea! 🏖</T>
          </g>
        )}
        {court && (
          <g>
            <g transform={`translate(540 640) rotate(${hammer} 120 60)`}>
              <rect x={-40} y={-60} width={240} height={120} rx={26} fill="#B5652B" stroke={INK} strokeWidth={8} />
              <rect x={150} y={-14} width={300} height={30} rx={14} fill="#8A4A1E" stroke={INK} strokeWidth={6} />
            </g>
            <rect x={330} y={760} width={420} height={60} rx={20} fill="#8A4A1E" stroke={INK} strokeWidth={8} />
            {bang > 0.1 && Array.from({length: 8}).map((_, i) => {
              const a = (i / 8) * Math.PI * 2;
              return <line key={i} x1={540 + Math.cos(a) * 140} y1={760 + Math.sin(a) * 60} x2={540 + Math.cos(a) * (180 + 60 * bang)} y2={760 + Math.sin(a) * (80 + 40 * bang)} stroke={YEL} strokeWidth={10} strokeLinecap="round" opacity={1 - Math.min(1, (f - 112) / 30)} />;
            })}
          </g>
        )}
      </svg>
      {court && (
        <div style={{position: 'absolute', top: 900, width: '100%', textAlign: 'center', fontFamily: 'B8', textShadow: OUT, transform: `scale(${0.6 + 0.4 * bang})`}}>
          <div style={{fontSize: 150, color: YEL, lineHeight: 1}}>$<Count to={14000000} at={112} len={50} /></div>
          <div style={{fontSize: 64, color: '#fff'}}>Australian dollars</div>
        </div>
      )}
      {court && <Pill text="fined for 'pool and sea' ads" x={540} y={1340} at={150} bg={RED} size={50} />}
    </AbsoluteFill>
  );
};

/* ---------- 7. what to do + comment question + follow ---------- */
const End: React.FC = () => {
  const f = useCurrentFrame();
  const step = f < 70 ? 1 : f < 120 ? 2 : 3;
  const tap = f > 175;
  const hand = interpolate(f, [150, 175], [1, 0], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      {step < 3
        ? <div style={{position: 'absolute', top: 140, width: '100%', display: 'flex', justifyContent: 'center', gap: 24}}>
            {['rinse ✓', 'charge wet ✗'].map((s, i) => (
              <div key={s} style={{fontFamily: 'B8', fontSize: 64, padding: '8px 34px', borderRadius: 999, boxShadow: OUT,
                background: i + 1 === step ? (i === 0 ? GREEN : RED) : '#ffffff22', color: '#fff', transform: `scale(${i + 1 === step ? 1.08 : 0.92})`}}>{s}</div>
            ))}
          </div>
        : <Slam words={['EVER', 'DROWNED', 'ONE?']} at={120} y={130} size={124} gap={7} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {step === 1 && (
          <g>
            {/* tap rinsing the phone with fresh water */}
            <rect x={420} y={380} width={240} height={60} rx={24} fill="#9AA6BD" stroke={INK} strokeWidth={8} />
            <rect x={600} y={420} width={60} height={110} rx={18} fill="#9AA6BD" stroke={INK} strokeWidth={8} />
            {Array.from({length: 7}).map((_, i) => {
              const t = ((f + i * 5) % 20) / 20;
              return <path key={i} d={`M${615 + (i % 3) * 14},${540 + t * 260} q10,16 0,24 q-10,-8 0,-24`} fill={WATER} stroke={INK} strokeWidth={3} />;
            })}
            <Phone x={630} y={1000} s={0.55} rot={-8} f={f} face="ok" />
            <T x={300} y={700} size={56} color={SKY}>after the pool</T>
            <T x={300} y={770} size={56} color={SKY}>or the sea</T>
          </g>
        )}
        {step === 2 && (
          <g>
            <Phone x={460} y={860} s={0.7} f={f} face="worried" />
            {/* cable approaching the wet port, then blocked */}
            <g transform={`translate(0 ${interpolate(f, [70, 95], [200, 0], {...clamp, easing: ease})})`}>
              <rect x={442} y={1110} width={36} height={60} rx={8} fill="#C0C6DA" stroke={INK} strokeWidth={6} />
              <rect x={430} y={1165} width={60} height={110} rx={16} fill="#fff" stroke={INK} strokeWidth={6} />
              <path d="M460,1275 Q460,1360 620,1380" stroke="#fff" strokeWidth={16} fill="none" />
            </g>
            {f > 98 && <g transform={`translate(460 1150) scale(${spring({frame: f - 98, fps: FPS, config: {damping: 8}})})`}><circle r={110} fill="none" stroke={RED} strokeWidth={18} /><line x1={-78} y1={-78} x2={78} y2={78} stroke={RED} strokeWidth={18} /></g>}
            <T x={800} y={700} size={56} color={RED}>port can</T>
            <T x={800} y={770} size={56} color={RED}>corrode ⚡</T>
          </g>
        )}
        {step === 3 && (
          <g>
            <Tank x={300} y={560} w={480} h={560} f={f} />
            <Phone x={540} y={880 + Math.sin(f / 6) * 10} s={0.45} rot={Math.sin(f / 9) * 6} f={f} face="dead" />
            <Bubbles x={540} y={1080} f={f} n={5} spread={200} rise={420} />
            <T x={540} y={1200} size={64} color={YEL}>tell me below 👇</T>
          </g>
        )}
      </svg>
      {f > 145 && (
        <div style={{position: 'absolute', left: 330, top: 1260, width: 420, height: 104, borderRadius: 999, background: tap ? '#8A8FA8' : PINK, boxShadow: OUT,
          fontFamily: 'B8', fontSize: 54, color: '#fff', textAlign: 'center', lineHeight: '104px', transform: `scale(${spring({frame: f - 145, fps: FPS, config: {damping: 10}}) * (tap && f < 182 ? 0.9 : 1)})`}}>
          {tap ? 'following ✓' : 'follow 👆'}
        </div>
      )}
      {f > 148 && <div style={{position: 'absolute', left: 600 + hand * 260, top: 1290 + hand * 100, fontSize: 110}}>👆</div>}
      <Huh mood="curious" x={170} y={step === 3 ? 700 : 1060} h={200} at={10} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: SKY}, code: {C: Code, hue: TEAL}, depth: {C: Depth, hue: PURPLE}, lab: {C: Lab, hue: GREEN},
  glue: {C: Glue, hue: PINK}, fine: {C: Fine, hue: RED}, cta: {C: End, hue: ORG},
};
