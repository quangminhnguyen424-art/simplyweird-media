import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, YEL, TEAL, RED, clamp, ease, Pill, SceneMap} from '../../kit';
import timing from './timing.json';

// Zack D Films style (recipe 2Z): "what happens if" hook, deadpan "you", x-ray cutaway of the gut, a new shot every 1.5-3 s.
// Pictures are code (Higgsfield result host blocked in this session). Anatomy is simplified but in the right order:
// mouth -> esophagus (food pipe) -> stomach -> small intestine coils -> large intestine -> out.
export const title = 'what happens if you swallow your gum';
export const segs = timing;

const BG = '#0A0820', GLOW = '#7FD8FF', SKIN = '#9AB6FF', GUM = '#FF6FB5', GUT = '#FF9A8A';
const sp = (f: number, at: number, d = 11) => spring({frame: f - at, fps: FPS, config: {damping: d}});
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});

/* ---------- the gut path, as points the gum can travel along ---------- */
type P = [number, number];
const MOUTH: P = [575, 520];
const ESO: P[] = [[575, 520], [545, 600], [540, 700], [545, 820], [560, 930], [600, 1000]];
const STOM: P = [660, 1060];
const SERP: P[] = (() => {
  const pts: P[] = [[640, 1150], [600, 1220]];
  for (let r = 0; r < 5; r++) {
    const y = 1260 + r * 70;
    const [a, b] = r % 2 ? [690, 400] : [400, 690];
    for (let i = 0; i <= 12; i++) pts.push([a + ((b - a) * i) / 12, y]);
  }
  // large intestine: up the right side, across the top, down the left, then out
  pts.push([760, 1580], [780, 1300], [770, 1180], [540, 1160], [320, 1180], [300, 1400], [320, 1620], [480, 1660], [540, 1700], [540, 1800]);
  return pts;
})();
const along = (pts: P[], t: number): P => {
  const L: number[] = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const want = Math.max(0, Math.min(1, t)) * L[L.length - 1];
  let i = 1;
  while (i < L.length - 1 && L[i] < want) i++;
  const k = (want - L[i - 1]) / (L[i] - L[i - 1] || 1);
  return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k];
};
const poly = (pts: P[]) => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0]} ${p[1]}`).join(' ');

const STOMACH = 'M 590 990 C 640 960 760 960 790 1040 C 820 1120 780 1190 700 1200 C 640 1205 610 1180 600 1150 C 640 1150 700 1130 700 1080 C 700 1030 640 1020 600 1010 Z';
const BODY = 'M 470 600 L 470 650 C 360 660 280 700 270 800 L 270 1780 L 810 1780 L 810 800 C 800 700 720 660 610 650 L 610 600';

type Cam = {cx: number; cy: number; s: number};
const pick = (f: number, cuts: [number, Cam][]) => {
  let c = cuts[0][1], last = 0;
  for (const [at, cam] of cuts) if (f >= at) { c = cam; last = at; }
  return {...c, s: c.s * (1 + Math.min(1, (f - last) / 90) * 0.06)}; // slow push-in on every shot
};

const Body: React.FC<{cam: Cam; gum?: P | null; gumR?: number; acid?: number; glowGut?: number; plug?: number; scope?: number; children?: React.ReactNode}> = ({cam, gum, gumR = 26, acid = 0, glowGut = 0, plug = 0, scope = 0, children}) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <defs>
        <radialGradient id="gum" cx="35%" cy="30%"><stop offset="0%" stopColor="#FFD0E8" /><stop offset="100%" stopColor={GUM} /></radialGradient>
      </defs>
      <g transform={`translate(540 860) scale(${cam.s}) translate(${-cam.cx} ${-cam.cy})`}>
        <circle cx={540} cy={430} r={160} fill="rgba(154,182,255,0.07)" stroke={SKIN} strokeWidth={6} />
        <path d="M 560 515 Q 600 530 640 512" fill="none" stroke={SKIN} strokeWidth={6} />
        <path d={BODY} fill="rgba(154,182,255,0.06)" stroke={SKIN} strokeWidth={6} opacity={0.8} />
        {/* glow = a wide faint stroke under each tube (no SVG blur filter: big blurs on a zoomed layer made Chrome tile the frame) */}
        <g opacity={0.9}>
          <path d={poly(ESO)} fill="none" stroke={GUT} strokeWidth={62} strokeLinecap="round" strokeLinejoin="round" opacity={0.18} />
          <path d={poly(SERP)} fill="none" stroke={GUT} strokeWidth={56 + glowGut * 10} strokeLinecap="round" strokeLinejoin="round" opacity={0.14 + glowGut * 0.1} />
          <path d={STOMACH} fill="none" stroke={GUT} strokeWidth={30} opacity={0.18} />
          <path d={poly(ESO)} fill="none" stroke={GUT} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" opacity={0.75} />
          <path d={STOMACH} fill="rgba(255,154,138,0.35)" stroke={GUT} strokeWidth={8} />
          <path d={poly(SERP)} fill="none" stroke={GUT} strokeWidth={30 + glowGut * 6} strokeLinecap="round" strokeLinejoin="round" opacity={0.55 + glowGut * 0.3} />
        </g>
        {/* acid in the stomach */}
        {acid > 0 && <path d="M 610 1120 C 650 1150 720 1150 780 1110 C 790 1160 760 1190 700 1198 C 640 1203 612 1178 604 1150 Z" fill="#B6FF5C" opacity={0.35 * acid} />}
        {acid > 0 && Array.from({length: 12}, (_, i) => {
          const t = ((f * 1.2 + i * 23) % 80) / 80;
          return <circle key={i} cx={640 + ((i * 37) % 130)} cy={1180 - t * 120} r={6 + (i % 3) * 2} fill="none" stroke="#D8FF8A" strokeWidth={3} opacity={(1 - t) * acid} />;
        })}
        {plug > 0 && <ellipse cx={540} cy={1680} rx={70 * plug} ry={44 * plug} fill="url(#gum)" stroke="#fff" strokeWidth={4} />}
        {scope > 0 && <path d={`M 840 470 L 575 520 ${poly(ESO.slice(1)).replace('M', 'L')} L 640 1040`} fill="none" stroke="#C9D2DD" strokeWidth={14} strokeDasharray={`${scope * 900} 3000`} strokeLinecap="round" />}
        {gum && <g><circle cx={gum[0]} cy={gum[1]} r={gumR * 1.6} fill={GUM} opacity={0.22} /><circle cx={gum[0]} cy={gum[1]} r={gumR} fill="url(#gum)" stroke="#fff" strokeWidth={4} /></g>}
        {children}
      </g>
    </svg>
  );
};

const Dark: React.FC<{children?: React.ReactNode; tint?: string}> = ({children, tint = BG}) => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 42%, #1E1650 0%, ${tint} 72%)`}}>{children}</AbsoluteFill>
);
const Big: React.FC<{text: string; at: number; y: number; color?: string; size?: number}> = ({text, at, y, color = '#fff', size = 140}) => {
  const f = useCurrentFrame();
  return f < at ? null : (
    <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, transform: `scale(${sp(f, at, 9)})`, textShadow: '0 8px 30px rgba(0,0,0,0.85)'}}>{text}</div>
  );
};
const Tag: React.FC<{text: string; at: number; y?: number; color?: string}> = ({text, at, y = 330, color = GLOW}) => {
  const f = useCurrentFrame();
  return f < at ? null : (
    <div style={{position: 'absolute', left: 60, top: y, fontFamily: 'B8', fontSize: 40, color, letterSpacing: 2, opacity: lerp(f, at, at + 8, 0, 1), borderLeft: `8px solid ${color}`, paddingLeft: 18}}>{text}</div>
  );
};

const FACE: Cam = {cx: 560, cy: 470, s: 2.1};
const NECK: Cam = {cx: 560, cy: 760, s: 1.3};
const STOMACH_CAM: Cam = {cx: 690, cy: 1080, s: 2.3};
const BELLY: Cam = {cx: 540, cy: 1400, s: 1.35};
const WIDE: Cam = {cx: 540, cy: 1150, s: 0.72};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const chew = Math.abs(Math.sin(f / 4));
  const swallow = lerp(f, 38, 60, 0, 1);
  const g: P = swallow > 0 ? along(ESO, swallow * 0.45) : [575 + chew * 6, 520];
  return (
    <Dark>
      <Body cam={pick(f, [[0, FACE], [36, NECK]])} gum={g} gumR={24 - chew * 4} />
    </Dark>
  );
};

/** A calendar of seven years, then a red stamp: myth. */
const Myth: React.FC = () => {
  const f = useCurrentFrame();
  const yrs = Math.min(7, Math.floor(lerp(f, 6, 60, 0, 7)));
  return (
    <Dark>
      <Body cam={pick(f, [[0, STOMACH_CAM]])} gum={[680, 1100]} gumR={30} />
      <div style={{position: 'absolute', left: 140, right: 140, top: 300, height: 300, background: '#F6F2FF', borderRadius: 26, border: '6px solid #fff', boxShadow: '0 20px 50px rgba(0,0,0,0.6)', overflow: 'hidden'}}>
        <div style={{height: 80, background: RED}} />
        <div style={{fontFamily: 'B8', fontSize: 150, color: '#1A1530', textAlign: 'center', marginTop: -6}}>{yrs} <span style={{fontSize: 80}}>YEARS</span></div>
      </div>
      {f > 72 && (
        <div style={{position: 'absolute', left: 180, top: 360, fontFamily: 'B8', fontSize: 130, color: RED, border: `12px solid ${RED}`, borderRadius: 20, padding: '0 30px', transform: `rotate(-12deg) scale(${1.6 - 0.6 * sp(f, 72, 8)})`, background: 'rgba(255,255,255,0.85)'}}>MYTH</div>
      )}
    </Dark>
  );
};

const Down: React.FC = () => {
  const f = useCurrentFrame();
  const t = lerp(f, 0, 80, 0.3, 1);
  const g: P = f < 80 ? along(ESO, t) : [690, 1100];
  const drop = f >= 80 ? lerp(f, 80, 100, 1040, 1110) : 0;
  return (
    <Dark>
      <Body cam={pick(f, [[0, NECK], [75, STOMACH_CAM]])} gum={f < 80 ? g : [690, drop]} acid={lerp(f, 100, 130, 0, 1)} />
      {f < 75 && <Tag text="FOOD PIPE" at={4} />}
      <Tag text="STOMACH ACID" at={112} color="#D8FF8A" />
    </Dark>
  );
};

/** Sugar and flavor specks leave the ball; then a molecule view: the polymer chain the acid can't cut. */
const Acid: React.FC = () => {
  const f = useCurrentFrame();
  const leave = lerp(f, 10, 90, 0, 1);
  if (f < 105) {
    return (
      <Dark>
        <Body cam={pick(f, [[0, STOMACH_CAM], [55, {cx: 690, cy: 1110, s: 3.2}]])} gum={[690, 1110]} gumR={34} acid={1}>
          {Array.from({length: 22}, (_, i) => {
            const a = i * 2.4, r = 20 + leave * (70 + (i % 4) * 25);
            return <circle key={i} cx={690 + Math.cos(a) * r} cy={1110 + Math.sin(a) * r} r={5} fill={i % 2 ? YEL : '#fff'} opacity={1 - leave} />;
          })}
        </Body>
        <Tag text="SUGAR + FLAVOR: GONE" at={30} color={YEL} />
      </Dark>
    );
  }
  const g = f - 105;
  const n = 14;
  return (
    <Dark tint="#05040F">
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(540 820) scale(${1 + g / 400})`}>
          {Array.from({length: n}, (_, i) => {
            const x = -420 + i * 64, y = Math.sin(i * 0.9 + g / 8) * 40 + (i % 2 ? 30 : -30);
            const nx = -420 + (i + 1) * 64, ny = Math.sin((i + 1) * 0.9 + g / 8) * 40 + ((i + 1) % 2 ? 30 : -30);
            return (
              <g key={i}>
                {i < n - 1 && <line x1={x} y1={y} x2={nx} y2={ny} stroke="#FFC2E0" strokeWidth={10} />}
                <circle cx={x} cy={y} r={22} fill={GUM} stroke="#fff" strokeWidth={4} />
              </g>
            );
          })}
          {/* acid "scissors" bounce off */}
          {Array.from({length: 4}, (_, i) => {
            const t = ((g * 2 + i * 30) % 60) / 60;
            const x = -300 + i * 200, y = -260 + (t < 0.5 ? t * 2 : 2 - t * 2) * 200;
            return <circle key={i} cx={x} cy={y} r={18} fill="#B6FF5C" opacity={0.9} />;
          })}
        </g>
      </svg>
      <Tag text="GUM BASE = RUBBERY POLYMER" at={0} color={GUM} />
      <Big text="CAN'T BE DIGESTED" at={150} y={1150} color="#fff" size={84} />
    </Dark>
  );
};

const Ride: React.FC = () => {
  const f = useCurrentFrame();
  const t = lerp(f, 0, 160, 0.02, 0.53);
  const g = along(SERP, t);
  const follow: Cam = {cx: g[0], cy: g[1], s: 2.4};
  return (
    <Dark>
      <Body cam={pick(f, [[0, follow], [55, BELLY], [110, {...follow}]])} gum={g} glowGut={0.5} />
      <Tag text="SMALL INTESTINE · ~6 m" at={60} color={GUT} />
    </Dark>
  );
};

const Out: React.FC = () => {
  const f = useCurrentFrame();
  const h = Math.round(lerp(f, 0, 60, 0, 40));
  const t = lerp(f, 0, 70, 0.54, 1);
  return (
    <Dark>
      <Body cam={pick(f, [[0, WIDE], [64, {cx: 540, cy: 1650, s: 1.6}]])} gum={along(SERP, t)} />
      <div style={{position: 'absolute', right: 70, top: 300, fontFamily: 'B8', fontSize: 150, color: '#fff', textShadow: '0 0 30px rgba(127,216,255,0.7)'}}>{h}<span style={{fontSize: 70}}> h</span></div>
      <Big text="STILL WHOLE" at={78} y={1220} color={TEAL} size={100} />
    </Dark>
  );
};

const But: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Dark tint="#2A0612">
      {Array.from({length: 30}, (_, i) => {
        const y = -80 + ((f * (14 + (i % 5) * 3) + i * 97) % 1500);
        return <div key={i} style={{position: 'absolute', left: (i * 113) % 1000, top: y, width: 70, height: 70, borderRadius: 35, background: `radial-gradient(circle at 35% 30%, #FFD0E8, ${GUM})`, border: '4px solid #fff'}} />;
      })}
      <Big text="BUT..." at={4} y={700} color="#fff" size={190} />
    </Dark>
  );
};

/** A pack of gum, pieces flying out, a counter to forty. */
const Ohio: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.min(40, Math.floor(lerp(f, 20, 140, 0, 40)));
  const z = f < 85 ? 1 : 1.35;
  return (
    <Dark>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${z * (1 + ((f % 85) / 85) * 0.05)})`, transformOrigin: '50% 45%'}}>
        <div style={{position: 'absolute', left: 290, top: 620, width: 500, height: 300, borderRadius: 30, background: 'linear-gradient(135deg,#2EC4B6,#1A7F9E)', border: '8px solid #fff', fontFamily: 'B8', fontSize: 90, color: '#fff', textAlign: 'center', lineHeight: '300px', transform: `rotate(${Math.sin(f / 6) * 3}deg)`}}>GUM</div>
        {Array.from({length: n}, (_, i) => {
          const a = i * 0.6;
          const r = 260 + (i % 6) * 40;
          return <div key={i} style={{position: 'absolute', left: 540 + Math.cos(a) * r - 40, top: 770 + Math.sin(a) * r * 0.9 - 18, width: 80, height: 36, borderRadius: 10, background: '#F3F6FF', border: `4px solid ${GUM}`, transform: `rotate(${i * 23}deg)`}} />;
        })}
      </div>
      <Tag text="OHIO" at={4} color={YEL} />
      <div style={{position: 'absolute', right: 70, top: 300, fontFamily: 'B8', fontSize: 160, color: GUM, textShadow: '0 0 30px rgba(255,111,181,0.8)'}}>×{n}</div>
    </Dark>
  );
};

/** CT-style slice of the belly: stomach outline, one bright ball filling about a quarter of it. */
const Scan: React.FC = () => {
  const f = useCurrentFrame();
  const z = f < 95 ? 1 : 1.45;
  const s = z * (1 + Math.min(1, (f % 95) / 95) * 0.06);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(540 860) scale(${s})`}>
          <ellipse rx={420} ry={330} fill="#1C1C1C" stroke="#4A4A4A" strokeWidth={6} />
          <ellipse cx={0} cy={250} rx={60} ry={50} fill="#DADADA" />
          <path d="M -60 -230 C 60 -290 300 -260 330 -120 C 360 20 280 110 140 120 C 10 130 -90 80 -110 -20 C -130 -120 -120 -200 -60 -230 Z" fill="#3A3A3A" stroke="#8A8A8A" strokeWidth={6} />
          {f > 30 && <circle cx={120} cy={-60} r={lerp(f, 30, 60, 0, 100)} fill="#E8E8E8" stroke="#fff" strokeWidth={4} />}
          {f > 70 && <circle cx={120} cy={-60} r={124 + 6 * Math.sin(f / 4)} fill="none" stroke={RED} strokeWidth={10} />}
        </g>
      </svg>
      <div style={{position: 'absolute', left: 60, top: 300, fontFamily: 'B6', fontSize: 34, color: '#9AA', letterSpacing: 3}}>CT · ABDOMEN</div>
      {f > 120 && <Pill text="¼ of his stomach" x={540} y={1290} at={120} bg={RED} size={60} />}
    </AbsoluteFill>
  );
};

const Pull: React.FC = () => {
  const f = useCurrentFrame();
  const up = lerp(f, 30, 70, 0, 1);
  const g = along([[640, 1040], ...[...ESO].reverse(), [860, 470]], up);
  return (
    <Dark>
      <Body cam={pick(f, [[0, {cx: 600, cy: 900, s: 1.0}], [40, NECK]])} scope={lerp(f, 0, 28, 0, 1) * (1 - up * 0.98)} gum={up > 0 ? g : [640, 1040]} gumR={46} />
      <Tag text="PULLED OUT THROUGH THE THROAT" at={8} y={330} />
    </Dark>
  );
};

/** Day after day, one piece more: the 1998 report. Gum builds into a plug near the exit. */
const Habit: React.FC = () => {
  const f = useCurrentFrame();
  const days = Math.min(28, Math.floor(lerp(f, 0, 80, 1, 28)));
  if (f < 82) {
    return (
      <Dark>
        <div style={{position: 'absolute', left: 120, right: 120, top: 520, display: 'flex', flexWrap: 'wrap', gap: 14}}>
          {Array.from({length: 28}, (_, i) => (
            <div key={i} style={{width: 106, height: 106, borderRadius: 16, background: i < days ? '#2A1E5A' : '#14102E', border: '3px solid #4B3F8A', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              {i < days && <div style={{width: 46, height: 46, borderRadius: 23, background: `radial-gradient(circle at 35% 30%, #FFD0E8, ${GUM})`}} />}
            </div>
          ))}
        </div>
        <Tag text="1998 · PEDIATRICS" at={4} color={YEL} />
        <Tag text="GUM EVERY DAY" at={30} y={390} color={GUM} />
      </Dark>
    );
  }
  const p = lerp(f, 90, 200, 0.2, 1);
  return (
    <Dark tint="#1A0610">
      <Body cam={pick(f, [[82, {cx: 540, cy: 1560, s: 1.4}], [160, {cx: 540, cy: 1660, s: 2.6}]])} plug={p} glowGut={0.2} />
      <Big text="BLOCKED" at={185} y={1180} color={RED} size={110} />
    </Dark>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Dark>
      <div style={{position: 'absolute', left: 390, top: 560, width: 300, height: 300, borderRadius: 150, background: `radial-gradient(circle at 35% 30%, #FFD0E8, ${GUM})`, border: '8px solid #fff', transform: `scale(${sp(f, 0, 10)})`}} />
      <Big text="1 PIECE ✓" at={6} y={940} color={TEAL} size={110} />
      <Big text="EVERY DAY ✗" at={44} y={1100} color={RED} size={110} />
    </Dark>
  );
};

export const scenes: SceneMap = {
  hook: {hue: GUM, C: Hook},
  myth: {hue: RED, C: Myth},
  down: {hue: GLOW, C: Down},
  acid: {hue: GUM, C: Acid},
  ride: {hue: GUT, C: Ride},
  out: {hue: TEAL, C: Out},
  but: {hue: RED, C: But},
  ohio: {hue: YEL, C: Ohio},
  scan: {hue: RED, C: Scan},
  pull: {hue: GLOW, C: Pull},
  habit: {hue: RED, C: Habit},
  end: {hue: TEAL, C: End},
};
