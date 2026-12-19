import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, YEL, TEAL, RED, clamp, ease, Pill, SceneMap} from '../../kit';
import timing from './timing.json';

// Zack D Films style (recipe 2Z): "what happens if" hook, deadpan "you", a new shot every 1.5-3 s.
// Pictures are code (Higgsfield result host blocked in this session). No SVG blur filters anywhere
// (they tiled frames in the Dec 18 renders); glows are wide faint strokes or CSS shadows.
// Facts: Randy Gardner, 17, San Diego, Dec 28 1963 - Jan 8 1964, 264.4 h; see research.md.
export const title = 'what happens if you stay awake for eleven days';
export const segs = timing;

const NIGHT = '#0B1030', WALL = '#1A2250', SKIN = '#F2C9A0', HOOD = '#3A7BD5', HAIR = '#3B2416', LAMP = '#FFD36B';
const sp = (f: number, at: number, d = 11) => spring({frame: f - at, fps: FPS, config: {damping: d}});
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});

type Cam = {x: number; y: number; s: number};
/** Hard cuts between camera framings, plus a slow push-in on every shot. */
const Shot: React.FC<{cuts: [number, Cam][]; children: React.ReactNode}> = ({cuts, children}) => {
  const f = useCurrentFrame();
  let c = cuts[0][1], last = 0;
  for (const [at, cam] of cuts) if (f >= at) { c = cam; last = at; }
  const s = c.s * (1 + Math.min(1, (f - last) / 90) * 0.06);
  return (
    <AbsoluteFill style={{transform: `translate(${540 - c.x * s}px, ${860 - c.y * s}px) scale(${s})`, transformOrigin: '0 0'}}>{children}</AbsoluteFill>
  );
};

/** The "you" / Randy figure. red = bloodshot, bags = dark circles, sick = green tint, old = gray hair, shut = eyes closed. */
const Kid: React.FC<{x: number; y: number; s?: number; red?: number; bags?: number; sick?: number; old?: boolean; shut?: number; shake?: number; look?: number; lying?: boolean}> = ({x, y, s = 1, red = 0, bags = 0, sick = 0, old = false, shut = 0, shake = 0, look = 0, lying = false}) => {
  const f = useCurrentFrame();
  const jx = shake ? Math.sin(f * 2.3) * 6 * shake : 0;
  const skin = sick > 0 ? `color-mix(in srgb, ${SKIN} ${100 - sick * 45}%, #9BD36A)` : SKIN;
  const eyeH = 26 * (1 - shut);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <g transform={`translate(${x + jx} ${y}) scale(${s}) rotate(${lying ? -90 : 0})`}>
        {/* hoodie */}
        <path d="M -150 330 C -150 200 -110 150 0 150 C 110 150 150 200 150 330 Z" fill={HOOD} stroke="#1E4E9A" strokeWidth={6} />
        <path d="M -40 160 L 0 220 L 40 160" fill="none" stroke="#1E4E9A" strokeWidth={6} />
        {/* neck + head */}
        <rect x={-28} y={110} width={56} height={50} fill={skin} />
        <ellipse cx={0} cy={20} rx={110} ry={125} fill={skin} stroke="#C99B74" strokeWidth={5} />
        <ellipse cx={-108} cy={30} rx={16} ry={28} fill={skin} stroke="#C99B74" strokeWidth={4} />
        <ellipse cx={108} cy={30} rx={16} ry={28} fill={skin} stroke="#C99B74" strokeWidth={4} />
        {/* hair */}
        <path d={`M -112 -10 C -120 -120 -40 -140 0 -138 C 60 -140 125 -110 112 -10 C 90 -60 60 -70 ${old ? 10 : 20} -60 C -20 -90 -80 -60 -112 -10 Z`} fill={old ? '#B9B9C4' : HAIR} />
        {/* bags under eyes */}
        {[-45, 45].map((ex) => <ellipse key={ex} cx={ex} cy={50} rx={36} ry={14} fill="#6A3F7A" opacity={bags * 0.6} />)}
        {/* eyes */}
        {[-45, 45].map((ex) => (
          <g key={ex}>
            {shut < 1 && <ellipse cx={ex} cy={20} rx={30} ry={Math.max(1, eyeH)} fill={`color-mix(in srgb, #FFFFFF ${100 - red * 35}%, #FF8A8A)`} stroke="#2A1A10" strokeWidth={4} />}
            {shut < 0.8 && <circle cx={ex + look * 10} cy={22} r={11 * (1 - shut)} fill="#1A1A2A" />}
            {red > 0.3 && shut < 0.6 && [0, 1, 2].map((k) => (
              <path key={k} d={`M ${ex + (ex < 0 ? -28 : 28)} ${12 + k * 8} l ${ex < 0 ? 12 : -12} ${k - 1} l ${ex < 0 ? 6 : -6} ${3 - k * 2}`} fill="none" stroke="#E0312B" strokeWidth={2.5} opacity={red} />
            ))}
            {shut >= 1 && <path d={`M ${ex - 28} 22 Q ${ex} 34 ${ex + 28} 22`} fill="none" stroke="#2A1A10" strokeWidth={5} />}
          </g>
        ))}
        {/* mouth */}
        <path d={sick > 0.3 ? 'M -30 88 Q 0 76 30 88' : 'M -26 84 L 26 84'} fill="none" stroke="#7A3B2A" strokeWidth={6} strokeLinecap="round" />
      </g>
    </svg>
  );
};

/** The bedroom: night window, wall clock, lamp, bed. */
const Room: React.FC<{dark?: number; clockSpeed?: number; clockAt?: number; tint?: string; clock?: boolean}> = ({dark = 0, clockSpeed = 0, clockAt = 0, tint = WALL, clock = true}) => {
  const f = useCurrentFrame();
  const m = clockAt + f * clockSpeed; // minutes
  const ha = (m / 720) * 360, ma = (m % 60) * 6;
  return (
    <AbsoluteFill style={{background: tint}}>
      {/* window with moon */}
      <div style={{position: 'absolute', left: 90, top: 330, width: 300, height: 360, background: NIGHT, border: '14px solid #2E3A78', borderRadius: 10}}>
        <div style={{position: 'absolute', left: 170, top: 60, width: 80, height: 80, borderRadius: 40, background: '#F4F1D0', boxShadow: '0 0 40px rgba(244,241,208,0.6)'}} />
        {Array.from({length: 8}, (_, i) => <div key={i} style={{position: 'absolute', left: (i * 71) % 260 + 10, top: (i * 113) % 300 + 20, width: 5, height: 5, borderRadius: 3, background: '#fff', opacity: 0.4 + 0.6 * Math.abs(Math.sin(f / 9 + i))}} />)}
      </div>
      {/* wall clock */}
      {clock && <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <circle cx={800} cy={470} r={120} fill="#F6F2E8" stroke="#2E3A78" strokeWidth={14} />
        {Array.from({length: 12}, (_, i) => <line key={i} x1={800 + Math.sin((i * Math.PI) / 6) * 96} y1={470 - Math.cos((i * Math.PI) / 6) * 96} x2={800 + Math.sin((i * Math.PI) / 6) * 108} y2={470 - Math.cos((i * Math.PI) / 6) * 108} stroke="#333" strokeWidth={6} />)}
        <line x1={800} y1={470} x2={800 + Math.sin((ha * Math.PI) / 180) * 55} y2={470 - Math.cos((ha * Math.PI) / 180) * 55} stroke="#222" strokeWidth={12} strokeLinecap="round" />
        <line x1={800} y1={470} x2={800 + Math.sin((ma * Math.PI) / 180) * 88} y2={470 - Math.cos((ma * Math.PI) / 180) * 88} stroke={RED} strokeWidth={7} strokeLinecap="round" />
        <circle cx={800} cy={470} r={10} fill="#222" />
      </svg>}
      {/* bed */}
      <div style={{position: 'absolute', left: 60, top: 1160, width: 960, height: 260, background: '#5B3A8C', borderRadius: '30px 30px 0 0', border: '8px solid #3A2460'}} />
      <div style={{position: 'absolute', left: 90, top: 1120, width: 260, height: 90, background: '#EDE8FF', borderRadius: 40}} />
      {/* lamp */}
      <div style={{position: 'absolute', left: 880, top: 900, width: 120, height: 90, background: LAMP, borderRadius: '20px 20px 6px 6px', boxShadow: `0 0 ${80 * (1 - dark)}px rgba(255,211,107,${0.7 * (1 - dark)})`, opacity: 1 - dark * 0.7}} />
      <div style={{position: 'absolute', left: 930, top: 990, width: 20, height: 170, background: '#888'}} />
      <AbsoluteFill style={{background: '#000', opacity: dark * 0.55}} />
    </AbsoluteFill>
  );
};

/** HUD: day counter, top right (Zack-style minimal label). */
const Hud: React.FC<{day: number | string; hours?: number}> = ({day, hours}) => (
  <div style={{position: 'absolute', right: 50, top: 1150, textAlign: 'right', fontFamily: 'B8', color: '#fff', textShadow: '0 4px 18px rgba(0,0,0,0.8)'}}>
    <div style={{fontSize: 44, letterSpacing: 3, color: YEL}}>DAY</div>
    <div style={{fontSize: 130, lineHeight: '120px'}}>{day}</div>
    {hours !== undefined && <div style={{fontSize: 36, color: '#BFD0FF'}}>{hours} h awake</div>}
  </div>
);
const Big: React.FC<{text: string; at: number; y: number; color?: string; size?: number}> = ({text, at, y, color = '#fff', size = 140}) => {
  const f = useCurrentFrame();
  return f < at ? null : (
    <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, transform: `scale(${sp(f, at, 9)})`, textShadow: '0 8px 30px rgba(0,0,0,0.85)'}}>{text}</div>
  );
};
const Tag: React.FC<{text: string; at: number; y?: number; color?: string}> = ({text, at, y = 300, color = TEAL}) => {
  const f = useCurrentFrame();
  return f < at ? null : (
    <div style={{position: 'absolute', left: 60, top: y, fontFamily: 'B8', fontSize: 40, color, letterSpacing: 2, opacity: lerp(f, at, at + 8, 0, 1), borderLeft: `8px solid ${color}`, paddingLeft: 18, textShadow: '0 3px 10px rgba(0,0,0,0.8)'}}>{text}</div>
  );
};

const WIDE: Cam = {x: 540, y: 860, s: 1};
const FACE: Cam = {x: 540, y: 820, s: 1.9};
const EYES: Cam = {x: 540, y: 800, s: 3.2};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const day = Math.min(11, Math.floor(lerp(f, 4, 70, 0, 11)));
  return (
    <AbsoluteFill>
      <Shot cuts={[[0, WIDE], [44, EYES]]}>
        <Room clockSpeed={120} />
        <Kid x={540} y={820} s={1.15} red={day / 11} bags={day / 11} />
      </Shot>
      <Hud day={day} />
    </AbsoluteFill>
  );
};

/** 24 hours awake: face, then a BAC gauge with the 0.08 legal line. */
const Drunk: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 70) {
    return (
      <AbsoluteFill>
        <Shot cuts={[[0, FACE], [38, {x: 800, y: 470, s: 2.2}]]}>
          <Room clockSpeed={10} clockAt={600} />
          <Kid x={540} y={820} s={1.15} red={0.3} bags={0.4} />
        </Shot>
        <Hud day={1} hours={24} />
      </AbsoluteFill>
    );
  }
  const g = f - 70;
  const v = lerp(g, 10, 70, 0, 0.1);
  const ang = -120 + (v / 0.12) * 240;
  const lim = -120 + (0.08 / 0.12) * 240;
  const rad = (a: number) => ((a - 90) * Math.PI) / 180;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #2A1A40 0%, #0A0718 75%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(540 860) scale(${1 + g / 600})`}>
          <path d={`M ${Math.cos(rad(-120)) * 300} ${Math.sin(rad(-120)) * 300} A 300 300 0 1 1 ${Math.cos(rad(120)) * 300} ${Math.sin(rad(120)) * 300}`} fill="none" stroke="#2E2A55" strokeWidth={50} />
          <path d={`M ${Math.cos(rad(lim)) * 300} ${Math.sin(rad(lim)) * 300} A 300 300 0 0 1 ${Math.cos(rad(120)) * 300} ${Math.sin(rad(120)) * 300}`} fill="none" stroke={RED} strokeWidth={50} opacity={0.8} />
          <line x1={0} y1={0} x2={Math.cos(rad(ang)) * 260} y2={Math.sin(rad(ang)) * 260} stroke="#fff" strokeWidth={14} strokeLinecap="round" />
          <circle r={30} fill="#fff" />
          <text x={Math.cos(rad(lim)) * 380} y={Math.sin(rad(lim)) * 380} fill={RED} fontFamily="B8" fontSize={40} textAnchor="middle">0.08 LIMIT</text>
        </g>
      </svg>
      <div style={{position: 'absolute', top: 1100, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 130, color: '#fff'}}>{v.toFixed(2)}%</div>
      <Tag text="24 H AWAKE ≈ BLOOD ALCOHOL" at={0} color={YEL} />
    </AbsoluteFill>
  );
};

/** San Diego, 1963: a newspaper-style photo card, then the science fair board with a ribbon. */
const Randy: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 100) {
    return (
      <AbsoluteFill style={{background: '#E9E1CC'}}>
        <Shot cuts={[[0, {x: 540, y: 820, s: 0.95}], [52, {x: 540, y: 760, s: 1.35}]]}>
          <div style={{position: 'absolute', left: 140, top: 330, width: 800, height: 760, background: '#C9BFA6', border: '10px solid #fff', boxShadow: '0 20px 40px rgba(0,0,0,0.35)', overflow: 'hidden', filter: 'grayscale(1) contrast(1.1)'}}>
            <div style={{position: 'absolute', inset: 0, background: '#7C88A8'}} />
            <div style={{position: 'absolute', left: -140, top: -60, width: 1080, height: 1920}}><Kid x={540} y={500} s={1.3} /></div>
          </div>
          <div style={{position: 'absolute', left: 140, top: 1120, width: 800, textAlign: 'center', fontFamily: 'B8', fontSize: 64, color: '#2A2418'}}>RANDY GARDNER, 17</div>
        </Shot>
        <Tag text="SAN DIEGO · DEC 1963" at={6} y={250} color="#7A2E1A" />
      </AbsoluteFill>
    );
  }
  const g = f - 100;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #3A4A8A 0%, #141A3A 80%)'}}>
      <Shot cuts={[[100, {x: 540, y: 820, s: 1}], [160, {x: 540, y: 700, s: 1.4}]]}>
        {/* tri-fold board */}
        <div style={{position: 'absolute', left: 90, top: 470, width: 900, height: 620, display: 'flex', gap: 0}}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{flex: i === 1 ? 1.4 : 1, background: '#F6F2E8', border: '6px solid #C8C0A8', transform: i === 0 ? 'skewY(6deg)' : i === 2 ? 'skewY(-6deg)' : 'none'}} />
          ))}
        </div>
        <div style={{position: 'absolute', left: 300, top: 510, width: 480, textAlign: 'center', fontFamily: 'B8', fontSize: 58, lineHeight: '68px', color: '#1E2A5A'}}>HOW LONG CAN YOU STAY AWAKE?</div>
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <polyline points="320,960 400,900 480,930 560,860 640,880 720,800" fill="none" stroke={RED} strokeWidth={10} />
          {g > 8 && (
            <g transform={`translate(860 640) scale(${sp(g, 8, 8)})`}>
              <path d="M -30 40 L -50 140 L -10 115 L 0 150 L 20 40 Z" fill="#2E6BD8" />
              <path d="M 30 40 L 50 140 L 10 115 L 0 150 L -20 40 Z" fill="#2E6BD8" />
              <circle r={70} fill={YEL} stroke="#C79A1E" strokeWidth={8} />
              <text y={18} textAnchor="middle" fontFamily="B8" fontSize={56} fill="#5A3E00">1st</text>
            </g>
          )}
        </svg>
      </Shot>
      <Tag text="SCIENCE FAIR PROJECT" at={0} y={250} color={YEL} />
    </AbsoluteFill>
  );
};

const Day3: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Shot cuts={[[0, FACE], [55, {x: 540, y: 700, s: 1.4}]]}>
        <Room clockSpeed={30} clockAt={200} />
        <Kid x={540} y={820} s={1.15} red={0.5} bags={0.6} sick={lerp(f, 20, 50, 0, 1)} />
      </Shot>
      {f > 55 && ['KEYS?', 'NAME?', 'WHY AM I HERE?'].map((t, i) => (
        <div key={t} style={{position: 'absolute', left: 60 + i * 280, top: 300 + i * 70 - (f - 55 - i * 8) * 0.8, fontFamily: 'B8', fontSize: 40, color: '#1A1A2A', background: '#FFF6A8', padding: '14px 20px', transform: `rotate(${(i - 1) * 8}deg) scale(${sp(f, 55 + i * 8, 9)})`, opacity: lerp(f, 95 + i * 4, 110, 1, 0.2)}}>{t}</div>
      ))}
      <Hud day={3} hours={72} />
    </AbsoluteFill>
  );
};

/** Paranoia and hallucinations: room goes red-dark, shadows with eyes creep in. */
const Dark: React.FC = () => {
  const f = useCurrentFrame();
  const creep = lerp(f, 90, 125, 0, 1);
  return (
    <AbsoluteFill>
      <Shot cuts={[[0, WIDE], [50, FACE], [100, {x: 540, y: 840, s: 1.2}]]}>
        <Room dark={lerp(f, 0, 30, 0.2, 0.9)} clockSpeed={-40} clockAt={300} tint="#2A0E24" />
        <Kid x={540} y={820} s={1.15} red={0.8} bags={0.8} shake={lerp(f, 30, 60, 0, 1)} look={Math.sin(f / 7)} />
        {[[110, 820], [960, 760], [200, 1300], [900, 1320]].map(([x, y], i) => (
          <div key={i} style={{position: 'absolute', left: x - 110, top: y - 160, width: 220, height: 320, borderRadius: '110px 110px 30px 30px', background: '#05020A', opacity: creep * 0.92, transform: `translateX(${(1 - creep) * (x < 540 ? -200 : 200)}px)`}}>
            {[-34, 34].map((ex) => <div key={ex} style={{position: 'absolute', left: 110 + ex - 12, top: 90, width: 24, height: 14, borderRadius: 8, background: '#FF3B3B', boxShadow: '0 0 18px #FF3B3B'}} />)}
          </div>
        ))}
      </Shot>
      <Hud day={6} hours={144} />
      <Tag text="PARANOIA · HALLUCINATIONS" at={8} y={300} color={RED} />
    </AbsoluteFill>
  );
};

const Pinball: React.FC = () => {
  const f = useCurrentFrame();
  const lights = ['#FF4D6D', YEL, TEAL, '#8A7BFF'];
  const bx = 540 + Math.sin(f / 5) * 260, by = 760 + Math.cos(f / 3.3) * 220;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #3A1660 0%, #0E0620 80%)'}}>
      <Shot cuts={[[0, {x: 540, y: 860, s: 1}], [70, {x: 540, y: 560, s: 1.6}]]}>
        <div style={{position: 'absolute', left: 200, top: 330, width: 680, height: 1040, background: '#14103A', border: '16px solid #E04A9A', borderRadius: 40}} />
        {Array.from({length: 12}, (_, i) => (
          <div key={i} style={{position: 'absolute', left: 260 + (i % 4) * 150, top: 420 + Math.floor(i / 4) * 140, width: 80, height: 80, borderRadius: 40, background: lights[(i + Math.floor(f / 5)) % 4], boxShadow: `0 0 30px ${lights[(i + Math.floor(f / 5)) % 4]}`}} />
        ))}
        <div style={{position: 'absolute', left: bx - 26, top: by - 26, width: 52, height: 52, borderRadius: 26, background: 'radial-gradient(circle at 35% 30%, #fff, #9AA4B8)'}} />
        <div style={{position: 'absolute', left: 330, top: 1220, width: 180, height: 34, background: YEL, borderRadius: 17, transform: `rotate(${f % 20 < 6 ? -25 : 15}deg)`, transformOrigin: '0 50%'}} />
        <div style={{position: 'absolute', left: 570, top: 1220, width: 180, height: 34, background: YEL, borderRadius: 17, transform: `rotate(${f % 26 < 6 ? 25 : -15}deg)`, transformOrigin: '100% 50%'}} />
      </Shot>
      <Tag text="DAY 10" at={0} y={260} color={YEL} />
      {f > 72 && (
        <div style={{position: 'absolute', left: 60, right: 60, top: 1170, display: 'flex', justifyContent: 'space-between', fontFamily: 'B8'}}>
          <div style={{background: TEAL, color: '#06232A', fontSize: 48, padding: '14px 26px', borderRadius: 16, transform: `scale(${sp(f, 72, 9)})`}}>RANDY ★ WIN</div>
          <div style={{background: '#3A3A5A', color: '#fff', fontSize: 34, padding: '18px 22px', borderRadius: 16, transform: `scale(${sp(f, 80, 9)})`}}>STANFORD SLEEP<br />SCIENTIST</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/** Serial sevens: 100, 93, 86, 79, 72, 65 ... then nothing. */
const Math7: React.FC = () => {
  const f = useCurrentFrame();
  const seq = [100, 93, 86, 79, 72, 65];
  const step = 18, start = 56;
  const shown = Math.max(0, Math.min(seq.length, Math.floor((f - start) / step) + 1));
  const stopAt = start + seq.length * step + 6;
  if (f < 52) {
    return (
      <AbsoluteFill>
        <Shot cuts={[[0, FACE], [26, EYES]]}>
          <Room clockSpeed={8} clockAt={900} dark={0.3} />
          <Kid x={540} y={820} s={1.15} red={1} bags={1} />
        </Shot>
        <Hud day={11} hours={260} />
        <Big text="100 − 7 − 7 − 7..." at={14} y={300} color={YEL} size={86} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: '#0A0D24'}}>
      <div style={{position: 'absolute', left: 80, right: 80, top: 330, display: 'flex', flexWrap: 'wrap', gap: 30, justifyContent: 'center'}}>
        {seq.slice(0, shown).map((n, i) => (
          <div key={n} style={{width: 270, height: 200, borderRadius: 24, background: i === seq.length - 1 ? '#3A1A2A' : '#1B2150', border: `6px solid ${i === seq.length - 1 ? RED : '#4F5BB0'}`, fontFamily: 'B8', fontSize: 120, color: '#fff', textAlign: 'center', lineHeight: '190px', transform: `scale(${sp(f, start + i * step, 9)})`}}>{n}</div>
        ))}
      </div>
      {f > stopAt && (
        <div style={{position: 'absolute', top: 1000, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 300, color: RED, transform: `scale(${sp(f, stopAt, 7)}) rotate(${Math.sin(f / 6) * 4}deg)`}}>?</div>
      )}
      <Tag text="DAY 11 · SUBTRACT 7" at={0} y={250} color={YEL} />
    </AbsoluteFill>
  );
};

/** 264 hours, then lights out and a sleep timer to 14:46. */
const Sleep: React.FC = () => {
  const f = useCurrentFrame();
  const off = f >= 78;
  const mins = Math.round(lerp(f, 90, 170, 0, 14 * 60 + 46));
  const hh = Math.floor(mins / 60), mm = mins % 60;
  return (
    <AbsoluteFill>
      <Shot cuts={[[0, {x: 540, y: 900, s: 1}], [78, {x: 540, y: 1100, s: 1.25}]]}>
        <Room dark={off ? 0.85 : 0} clockSpeed={60} clockAt={0} clock={off} />
        {!off && <Kid x={540} y={820} s={1.15} red={1} bags={1} />}
        {off && <Kid x={560} y={1160} s={0.9} shut={1} lying />}
        {off && Array.from({length: 3}, (_, i) => {
          const t = ((f - 80 + i * 20) % 60) / 60;
          return <div key={i} style={{position: 'absolute', left: 300 + t * 120, top: 1000 - t * 260, fontFamily: 'B8', fontSize: 60 + i * 14, color: '#BFD0FF', opacity: 1 - t}}>Z</div>;
        })}
      </Shot>
      {!off && <Big text="264 HOURS" at={6} y={330} color={YEL} size={130} />}
      {off && <div style={{position: 'absolute', top: 330, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 150, color: '#fff', textShadow: '0 0 30px rgba(127,170,255,0.7)'}}>{hh}h {String(mm).padStart(2, '0')}m</div>}
    </AbsoluteFill>
  );
};

const Later: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Shot cuts={[[0, WIDE], [62, FACE]]}>
        <Room dark={0.75} clockAt={180} clockSpeed={0.5} />
        <Kid x={540} y={820} s={1.15} old bags={0.7} red={0.3} />
      </Shot>
      <Tag text="DECADES LATER" at={4} y={260} color="#BFD0FF" />
      {f > 62 && <Pill text="insomnia" x={540} y={1250} at={62} bg="#5B3A8C" size={64} />}
    </AbsoluteFill>
  );
};

/** Record book, stamp, then lights out: go to bed (loops back to the bedroom of the hook). */
const End: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 132) {
    return (
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #2A3A7A 0%, #0B1030 80%)'}}>
        <Shot cuts={[[0, {x: 540, y: 820, s: 1}], [72, {x: 540, y: 760, s: 1.2}]]}>
          <div style={{position: 'absolute', left: 230, top: 400, width: 620, height: 780, background: '#1A3C8C', borderRadius: '10px 26px 26px 10px', border: '8px solid #0F2660', boxShadow: '0 30px 60px rgba(0,0,0,0.5)'}}>
            <div style={{position: 'absolute', left: 40, top: 60, right: 40, fontFamily: 'B8', fontSize: 64, color: '#fff', textAlign: 'center', lineHeight: '76px'}}>WORLD<br />RECORDS</div>
            <div style={{position: 'absolute', left: 40, top: 330, right: 40, fontFamily: 'B8', fontSize: 44, color: YEL, textAlign: 'center'}}>LONGEST TIME<br />WITHOUT SLEEP</div>
          </div>
          {f > 72 && (
            <div style={{position: 'absolute', left: 190, top: 700, fontFamily: 'B8', fontSize: 84, color: RED, border: `12px solid ${RED}`, borderRadius: 20, padding: '0 26px', background: 'rgba(255,255,255,0.9)', transform: `rotate(-12deg) scale(${1.6 - 0.6 * sp(f, 72, 8)})`}}>CLOSED · 1997</div>
          )}
        </Shot>
        <Tag text="TOO DANGEROUS" at={90} y={1260} color={RED} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <Shot cuts={[[132, WIDE]]}>
        <Room dark={lerp(f, 138, 160, 0, 0.85)} clock={false} />
        <Kid x={540} y={820} s={1.15} shut={lerp(f, 140, 165, 0, 1)} />
      </Shot>
      <Big text="GO TO BED." at={140} y={330} color={YEL} size={120} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {hue: YEL, C: Hook},
  drunk: {hue: RED, C: Drunk},
  randy: {hue: YEL, C: Randy},
  day3: {hue: TEAL, C: Day3},
  dark: {hue: RED, C: Dark},
  pinball: {hue: TEAL, C: Pinball},
  math: {hue: YEL, C: Math7},
  sleep: {hue: TEAL, C: Sleep},
  later: {hue: TEAL, C: Later},
  end: {hue: RED, C: End},
};
