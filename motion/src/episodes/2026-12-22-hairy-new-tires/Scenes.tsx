import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, RED, CREAM, clamp, ease, layout, Pill, SceneMap} from '../../kit';
import timing from './timing.json';

// Things Explained format: rookie at a tire factory, Gus with his frying pan (lid with a steam hole).
// Facts (research.md): uncured tire is pressed into a hot mold by an inflating bladder; tiny vent holes let trapped
// air out; rubber flows into the vents and cures as "vent spews" (the hairs). No effect on grip; not an age sign.
// All pictures are code; toy characters are cut-outs in public/powerline/.
export const title = 'why new tires have hairs';
export const segs = timing;

const ORG = '#FF8A3D', STEEL = '#9AA5B1', STEEL2 = '#6B7785', RUB = '#2B2B33', AIR = '#9FE3FF', BAL = '#FF7AA8';
const sp = (f: number, at: number, d = 11) => spring({frame: f - at, fps: FPS, config: {damping: d}});
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});

/* ---------- shared pieces ---------- */

const Factory: React.FC<{children?: React.ReactNode; tint?: string}> = ({children, tint = '#33415C'}) => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${tint} 0%, #5C6B86 70%)`}}>
    {[160, 420, 680, 940].map((x) => <div key={x} style={{position: 'absolute', left: x - 70, top: 1180, width: 140, height: 90, borderRadius: 12, background: '#FFE9A8', opacity: 0.25}} />)}
    <div style={{position: 'absolute', left: 0, right: 0, top: 1330, bottom: 0, background: '#3A3F4B', borderTop: `14px solid ${INK}`}} />
    {children}
  </AbsoluteFill>
);

const Toy: React.FC<{who: 'you' | 'gus'; x: number; h?: number; at?: number; bottom?: number; rot?: number}> = ({who, x, h = 500, at = 0, bottom = 1420, rot = 0}) => {
  const f = useCurrentFrame();
  const s = f < at ? 0 : sp(f, at, 12);
  return <Img src={staticFile(`powerline/${who}.png`)} style={{position: 'absolute', left: x, top: bottom - h + Math.sin(f / 9) * 4, height: h, transformOrigin: '50% 100%', transform: `scale(${s}) rotate(${rot}deg)`, filter: 'drop-shadow(0 10px 0 rgba(20,20,43,0.35))'}} />;
};

const Face: React.FC<{name: string; x: number; y: number; size?: number; at?: number}> = ({name, x, y, size = 280, at = 0}) => {
  const f = useCurrentFrame();
  const s = f < at ? 0 : sp(f, at, 10);
  return (
    <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: '50%', background: CREAM, border: `8px solid ${INK}`, overflow: 'hidden', transform: `scale(${s})`, boxShadow: `0 10px 0 ${INK}`}}>
      <Img src={staticFile(`powerline/face-${name}.png`)} style={{position: 'absolute', left: '50%', top: 10, height: size * 1.05, transform: 'translateX(-50%)'}} />
    </div>
  );
};

/** Tire seen from the side: tread blocks around the rim, optional hairs and bald spots. */
const Tire: React.FC<{x: number; y: number; r?: number; tread?: boolean; hairs?: number; bald?: boolean; spin?: number; at?: number}> = ({x, y, r = 300, tread = true, hairs = 0, bald, spin = 0, at = 0}) => {
  const f = useCurrentFrame();
  const s = f < at ? 0 : sp(f, at, 12);
  const N = 28;
  const badSet = new Set([3, 4, 11, 19, 20, 25]);
  return (
    <svg width={r * 2 + 80} height={r * 2 + 80} style={{position: 'absolute', left: x - r - 40, top: y - r - 40, transform: `scale(${s}) rotate(${spin}deg)`, overflow: 'visible'}}>
      <g transform={`translate(${r + 40} ${r + 40})`}>
        <circle r={r} fill={RUB} stroke={INK} strokeWidth={8} />
        {tread && Array.from({length: N}, (_, i) => {
          if (bald && badSet.has(i)) return null;
          const a = (i / N) * 360;
          return <rect key={i} x={-18} y={-r - 2} width={36} height={44} rx={6} fill="#3A3A44" stroke={INK} strokeWidth={4} transform={`rotate(${a})`} />;
        })}
        {bald && Array.from(badSet).map((i) => <g key={i} transform={`rotate(${(i / N) * 360})`}><ellipse cx={0} cy={-r + 12} rx={30} ry={14} fill="#55555F" /><circle cx={0} cy={-r + 4} r={40} fill="none" stroke={RED} strokeWidth={7} /></g>)}
        <circle r={r * 0.58} fill="#44444E" stroke={INK} strokeWidth={8} />
        <circle r={r * 0.4} fill="#C8CED6" stroke={INK} strokeWidth={8} />
        {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * r * 0.22} cy={Math.sin((a * Math.PI) / 180) * r * 0.22} r={r * 0.04} fill={INK} />)}
        {hairs > 0 && Array.from({length: 60}, (_, i) => {
          const a = (i / 60) * Math.PI * 2 + 0.05;
          const rr = i % 2 ? r + 40 : r * 0.78;
          const L = (i % 3 === 0 ? 26 : 18) * hairs;
          return <line key={i} x1={Math.cos(a) * rr} y1={Math.sin(a) * rr} x2={Math.cos(a) * (rr + L)} y2={Math.sin(a) * (rr + L)} stroke="#4A4A55" strokeWidth={5} strokeLinecap="round" />;
        })}
      </g>
    </svg>
  );
};

/**
 * Cross-section of the mold (steel, top) pressing on the tread (rubber, below), pushed up by the bladder.
 * Each tread pocket has a tiny vent hole. fill = how far rubber has filled the pockets (0..1).
 * vents open: air escapes up the hole and a thread of rubber follows (the hair). plugged: air stays, rubber stops short.
 */
const Mold: React.FC<{fill: number; plugged?: number; zoom?: number; showAir?: boolean; hair?: number; y?: number}> = ({fill, plugged = 0, zoom = 1, showAir = true, hair = 0, y = 520}) => {
  const f = useCurrentFrame();
  const xs = [180, 360, 540, 720, 900];
  const cap = plugged > 0.5 ? 0.55 : 1;
  const h = Math.min(fill, cap) * 160;
  return (
    <svg width={1080} height={1000} style={{position: 'absolute', left: 0, top: y, transform: `scale(${zoom})`, transformOrigin: '540px 260px', overflow: 'visible'}}>
      <rect x={60} y={0} width={960} height={260} fill={STEEL} stroke={INK} strokeWidth={8} rx={10} />
      {xs.map((x) => (
        <g key={x}>
          <rect x={x - 60} y={100} width={120} height={160} fill="#DCE3EA" stroke={INK} strokeWidth={4} />
          <rect x={x - 7} y={0} width={14} height={100} fill="#DCE3EA" stroke={INK} strokeWidth={3} />
          {plugged > 0 && <circle cx={x} cy={96} r={22 * plugged} fill={ORG} stroke={INK} strokeWidth={4} />}
          <rect x={x - 60} y={260 - h} width={120} height={h} fill={RUB} />
          {showAir && plugged > 0.5 && fill > 0.2 && <ellipse cx={x} cy={100 + (160 - h) / 2} rx={56} ry={(160 - h) / 2} fill={AIR} opacity={0.85} />}
          {showAir && !plugged && fill < 1 && Array.from({length: 3}, (_, k) => {
            const t = ((f * 2 + k * 20 + x) % 60) / 60;
            return <circle key={k} cx={x} cy={95 - t * 110} r={7} fill={AIR} opacity={1 - t} />;
          })}
          {hair > 0 && <rect x={x - 6} y={100 - 100 * hair} width={12} height={100 * hair} fill={RUB} />}
          {hair > 0 && <rect x={x - 6} y={-60 * hair} width={12} height={60 * hair} fill={RUB} rx={6} />}
        </g>
      ))}
      <rect x={60} y={260} width={960} height={110} fill={RUB} stroke={INK} strokeWidth={8} />
      <rect x={60} y={370} width={960} height={110 + 40 * Math.min(1, fill)} rx={50} fill={BAL} stroke={INK} strokeWidth={8} />
      <path d="M 540 520 L 540 420" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={fill < 1 ? 0.9 : 0} />
      <path d="M 510 450 L 540 410 L 570 450" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={fill < 1 ? 0.9 : 0} />
    </svg>
  );
};

const Lbl: React.FC<{text: string; x: number; y: number; at: number; color?: string; size?: number}> = ({text, x, y, at, color = '#fff', size = 40}) => {
  const f = useCurrentFrame();
  return f < at ? null : <div style={{position: 'absolute', left: x, top: y, fontFamily: 'B8', fontSize: size, color, textShadow: `0 4px 0 ${INK}`, opacity: lerp(f, at, at + 8, 0, 1), whiteSpace: 'nowrap'}}>{text}</div>;
};

/** Frying pan with a lid; the lid has a small steam hole. */
const Pan: React.FC<{lift: number; steam: number; x?: number; y?: number; s?: number}> = ({lift, steam, x = 540, y = 950, s = 1}) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={900} style={{position: 'absolute', left: x - 540, top: y - 450, transform: `scale(${s})`, overflow: 'visible'}}>
      <rect x={720} y={500} width={300} height={40} rx={20} fill="#3B2A1F" stroke={INK} strokeWidth={7} />
      <path d="M 260 470 L 820 470 L 780 560 Q 540 600 300 560 Z" fill="#2E2E36" stroke={INK} strokeWidth={8} />
      <g transform={`translate(0 ${-lift * 120}) rotate(${-lift * 8} 540 470)`}>
        <path d="M 270 470 Q 540 300 810 470 Z" fill="#B9C4D0" stroke={INK} strokeWidth={8} />
        <rect x={510} y={330} width={60} height={34} rx={12} fill="#3B2A1F" stroke={INK} strokeWidth={6} />
        <circle cx={660} cy={400} r={10} fill={INK} />
        {steam > 0 && Array.from({length: 7}, (_, k) => {
          const t = ((f * 3 + k * 12) % 80) / 80;
          return <circle key={k} cx={660 + Math.sin(t * 6 + k) * 18 * t} cy={390 - t * 260 * steam} r={12 + t * 26} fill="#fff" opacity={(1 - t) * 0.8 * steam} />;
        })}
      </g>
    </svg>
  );
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Factory>
      <Tire x={640} y={900} r={300} hairs={1} spin={f * 0.3} />
      <Toy who="you" x={10} h={440} />
      <Pill text="DAY 1 · TIRE FACTORY" x={540} y={470} at={4} bg={PINK} />
    </Factory>
  );
};

const Gus: React.FC = () => (
  <Factory>
    <Toy who="gus" x={620} h={600} />
    <Pan lift={0} steam={0} x={330} y={1090} s={0.5} />
    <Pill text="20 YEARS ON THE PRESS" x={540} y={470} at={20} bg={INK} />
    <Pill text="RULE: every mold needs its holes" x={540} y={580} at={200} bg={RED} size={40} />
  </Factory>
);

const Job: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Factory>
      <Tire x={280} y={860} r={170} tread={false} at={6} />
      <svg width={1080} height={1920} style={{position: 'absolute'}}><path d="M 470 860 L 590 860 M 560 830 L 595 860 L 560 890" stroke={YEL} strokeWidth={14} fill="none" strokeLinecap="round" opacity={lerp(f, 40, 55, 0, 1)} /></svg>
      <Tire x={790} y={860} r={170} at={60} />
      <Lbl text="plain rubber" x={160} y={1060} at={20} />
      <Lbl text="with tread" x={690} y={1060} at={70} />
      <Pill text="BOSS: clean, smooth tires" x={540} y={470} at={150} bg={TEAL} />
    </Factory>
  );
};

const How: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Factory tint="#26324A">
      <Mold fill={lerp(f, 120, 250, 0, 1)} hair={lerp(f, 230, 270, 0, 0.6)} />
      <Lbl text="HOT STEEL MOLD" x={90} y={440} at={60} color={YEL} />
      <Lbl text="soft rubber tire" x={90} y={805} at={70} />
      <Lbl text="balloon (bladder)" x={90} y={925} at={120} color={INK} />
      <Lbl text="tiny vent holes" x={640} y={440} at={180} color={TEAL} />
    </Factory>
  );
};

const Instinct: React.FC = () => (
  <Factory>
    <Tire x={540} y={880} r={360} hairs={1.4} />
    <Pill text="plug the holes?" x={540} y={470} at={60} bg={ORG} />
    <Face name="think" x={840} y={1250} at={10} size={250} />
  </Factory>
);

const Plug: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Factory tint="#26324A">
      <Mold fill={0} plugged={lerp(f, 15, 60, 0, 1)} showAir={false} />
      <Toy who="you" x={20} h={380} rot={Math.sin(f / 3) * 2} />
      <Lbl text="putty in every hole" x={380} y={440} at={20} color={ORG} />
    </Factory>
  );
};

const Press: React.FC = () => {
  const f = useCurrentFrame();
  const sh = f < 12 ? Math.sin(f * 3) * 10 : 0;
  return (
    <Factory tint="#26324A">
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${sh}px)`}}>
        <Mold fill={lerp(f, 20, 120, 0, 1)} plugged={1} />
      </div>
      <Lbl text="CLOSE · INFLATE · SQUEEZE" x={150} y={440} at={4} color={YEL} />
    </Factory>
  );
};

const Trapped: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Factory tint="#26324A">
      <Mold fill={1} plugged={1} zoom={lerp(f, 0, 60, 1, 1.5)} />
      <Pill text="TRAPPED AIR" x={540} y={470} at={60} bg="#3B8FD9" />
    </Factory>
  );
};

const Bald: React.FC = () => (
  <Factory>
    <Tire x={540} y={860} r={340} bald />
    <Pill text="bald spots = no tread" x={540} y={470} at={30} bg={RED} />
    <Face name="shocked" x={860} y={1250} at={20} size={240} />
  </Factory>
);

const Reject: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Factory>
      {[0, 1, 2].map((i) => <Tire key={i} x={220 + i * 320} y={880} r={140} bald at={i * 30} />)}
      {[0, 1, 2].map((i) => f > 18 + i * 30 && (
        <div key={i} style={{position: 'absolute', left: 220 + i * 320 - 130, top: 850, width: 260, textAlign: 'center', fontFamily: 'B8', fontSize: 54, color: RED, border: `8px solid ${RED}`, borderRadius: 14, background: 'rgba(255,255,255,0.85)', transform: `rotate(-14deg) scale(${sp(f, 18 + i * 30, 8)})`}}>REJECT</div>
      ))}
    </Factory>
  );
};

const Lunch: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Factory tint="#4A3A5C">
      <Pan lift={lerp(f, 20, 50, 0, 0.35)} steam={lerp(f, 60, 80, 0, 1)} y={1000} />
      <Toy who="gus" x={40} h={420} />
      <Lbl text="tiny hole in the lid" x={560} y={470} at={80} color={YEL} />
    </Factory>
  );
};

const Eureka: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, #FFF3B0, ${YEL})`}}>
    <Face name="idea" x={540} y={800} at={0} size={440} />
    <Pill text="SAME TRICK!" x={540} y={1180} at={20} bg={INK} size={60} />
  </AbsoluteFill>
);

const Answer: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Factory tint="#26324A">
      <Mold fill={lerp(f, 10, 120, 0, 1)} hair={lerp(f, 110, 160, 0, 1)} />
      <Lbl text="air escapes" x={640} y={440} at={30} color={AIR} />
      <Pill text="rubber follows = THE HAIR" x={540} y={1150} at={150} bg={YEL} color={INK} size={46} />
    </Factory>
  );
};

const Myth: React.FC = () => {
  const f = useCurrentFrame();
  const row = (y: number, t: string, ok: boolean, at: number) => (
    <div style={{position: 'absolute', left: 80, right: 80, top: y, padding: '22px 30px', background: CREAM, border: `6px solid ${INK}`, borderRadius: 28, boxShadow: `0 8px 0 ${INK}`, fontFamily: 'B8', fontSize: 52, color: INK, display: 'flex', gap: 24, transform: `scale(${f < at ? 0 : sp(f, at, 11)})`}}>
      <span style={{color: ok ? '#2F9E44' : RED}}>{ok ? '✓' : '✗'}</span>{t}
    </div>
  );
  return (
    <Factory>
      {row(440, 'more grip', false, 6)}
      {row(590, 'tells tire age', false, 60)}
      {row(790, 'tread hairs: wear off fast', true, 130)}
      {row(940, 'side hairs: months', true, 175)}
    </Factory>
  );
};

const Payoff: React.FC = () => (
  <Factory>
    <Tire x={330} y={950} r={220} hairs={1} />
    <Toy who="gus" x={580} h={560} />
    <Pill text="A hairy tire is a finished tire, rookie." x={540} y={470} at={30} bg={PINK} size={40} />
  </Factory>
);

const End: React.FC = () => {
  const f = useCurrentFrame();
  const segsT = timing as {dur: number}[];
  const askAt = Math.max(0, Math.round((segsT[segsT.length - 1].dur - 2.2) * FPS));
  return (
    <Factory>
      <Tire x={300} y={640} r={170} bald />
      <Pill text="NO HOLES = no tread" x={720} y={640} at={4} bg={RED} size={42} />
      <Tire x={300} y={1080} r={170} hairs={1} at={40} />
      <Pill text="TINY HOLES = tiny hairs" x={720} y={1080} at={50} bg={TEAL} size={42} />
      <Pill text="Would you have plugged them?" x={540} y={1330} at={askAt} bg={PINK} size={46} />
    </Factory>
  );
};

export const scenes: SceneMap = {
  hook: {hue: YEL, C: Hook},
  gus: {hue: YEL, C: Gus},
  job: {hue: TEAL, C: Job},
  how: {hue: TEAL, C: How},
  instinct: {hue: ORG, C: Instinct},
  plug: {hue: ORG, C: Plug},
  press: {hue: RED, C: Press},
  trapped: {hue: RED, C: Trapped},
  bald: {hue: RED, C: Bald},
  reject: {hue: RED, C: Reject},
  lunch: {hue: YEL, C: Lunch},
  eureka: {hue: YEL, C: Eureka},
  answer: {hue: TEAL, C: Answer},
  myth: {hue: TEAL, C: Myth},
  payoff: {hue: PINK, C: Payoff},
  end: {hue: PINK, C: End},
};

/* ---------- pinned overlay: WHY title + trapped-air meter ---------- */

const AIRV: Record<string, number> = {hook: 0.1, gus: 0.1, job: 0.1, how: 0.1, instinct: 0.1, plug: 0.3, press: 0.7, trapped: 0.95, bald: 0.95, reject: 0.9, lunch: 0.5, eureka: 0.3, answer: 0.05, myth: 0.05, payoff: 0.05, end: 0.05};

export const Overlay: React.FC = () => {
  const f = useCurrentFrame();
  const {starts, lens} = layout(timing);
  let i = starts.findIndex((s, k) => f >= s && f < s + lens[k]);
  if (i < 0) i = f < starts[0] ? 0 : starts.length - 1;
  const id = timing[i].id, prev = i > 0 ? timing[i - 1].id : id;
  const v = interpolate(f - starts[i], [0, 25], [AIRV[prev], AIRV[id]], {...clamp, easing: ease});
  const col = v > 0.7 ? RED : v > 0.4 ? ORG : TEAL;
  return (
    <>
      <div style={{position: 'absolute', top: 80, left: 40, right: 40, textAlign: 'center', fontFamily: 'B8', fontSize: 68, lineHeight: 1.05, color: '#fff', textShadow: `0 6px 0 ${INK}, 4px 4px 0 ${INK}, -4px 4px 0 ${INK}`}}>
        WHY DO NEW TIRES HAVE <span style={{color: YEL}}>HAIRS?</span>
      </div>
      <div style={{position: 'absolute', top: 250, right: 50, width: 300, background: CREAM, border: `5px solid ${INK}`, borderRadius: 22, padding: '10px 16px', boxShadow: `0 6px 0 ${INK}`}}>
        <div style={{fontFamily: 'B8', fontSize: 30, color: INK, display: 'flex', justifyContent: 'space-between'}}><span>TRAPPED AIR</span><span style={{color: col}}>{Math.round(v * 100)}%</span></div>
        <div style={{marginTop: 6, height: 22, background: '#ddd', borderRadius: 11, border: `3px solid ${INK}`, overflow: 'hidden'}}>
          <div style={{width: `${v * 100}%`, height: '100%', background: col}} />
        </div>
      </div>
    </>
  );
};
