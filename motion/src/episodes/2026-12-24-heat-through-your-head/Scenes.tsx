import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, RED, SKY, clamp, ease, Slam, Pill, Huh, Count, SwapCards, SceneMap} from '../../kit';
import timing from './timing.json';

// Simply Weird classic (2M): do you lose most of your heat through your head?
// Sources (research.md): Vreeman & Carroll, BMJ Dec 2008 (Indiana University) via Live Science and grough;
// Pretorius et al. 2006, Aviation, Space, and Environmental Medicine (8 men, 17 °C water, head ~7% of
// body surface, head submersion +10% total heat loss, +42% core cooling rate).
// No SVG blur filters (they tiled frames in the Dec 18 renders).
export const title = 'do you lose most of your heat through your head?';
export const segs = timing;

const SKIN = '#F2C9A0', SHIRT = TEAL, SUIT = ORG, HEAT = '#FF7A1A', WATER = '#3FA9F5';
const sp = (f: number, at: number, d = 11) => spring({frame: f - at, fps: FPS, config: {damping: d}});
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});
const lab = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 5px 0 ${INK}`, whiteSpace: 'nowrap'});

const Bg: React.FC<{c1: string; c2: string; children?: React.ReactNode}> = ({c1, c2, children}) => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${c1}, ${c2})`}}>{children}</AbsoluteFill>
);

/** Rising heat squiggles from a point. n waves, strength 0..1. */
const Heat: React.FC<{x: number; y: number; k: number; n?: number; spread?: number; color?: string}> = ({x, y, k, n = 3, spread = 60, color = HEAT}) => {
  const f = useCurrentFrame();
  if (k <= 0) return null;
  return (
    <g opacity={Math.min(1, k)}>
      {Array.from({length: n}, (_, i) => {
        const t = ((f * 1.4 + i * 17) % 50) / 50;
        const ox = x + (i - (n - 1) / 2) * spread;
        const oy = y - t * 120 * (0.6 + k * 0.6);
        return (
          <path key={i} d={`M ${ox} ${oy} q 14 -20 0 -40 q -14 -20 0 -40`} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" opacity={1 - t} />
        );
      })}
    </g>
  );
};

/** Flat front-view person. suit = puffy arctic suit (head bare). pants=false = boxers. */
const Person: React.FC<{x: number; y: number; s?: number; suit?: boolean; hat?: number; pants?: boolean; headHeat?: number; bodyHeat?: number; shiver?: number; face?: 'ok' | 'cold' | 'happy'}> = ({x, y, s = 1, suit = false, hat = 0, pants = true, headHeat = 0, bodyHeat = 0, shiver = 0, face = 'ok'}) => {
  const f = useCurrentFrame();
  const jx = shiver ? Math.sin(f * 2.1) * 4 * shiver : 0;
  const body = suit ? SUIT : SHIRT;
  const legs = suit ? SUIT : pants ? '#3A4A8A' : SKIN;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <g transform={`translate(${x + jx} ${y}) scale(${s})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
        {/* legs */}
        <rect x={-70} y={170} width={62} height={230} rx={suit ? 30 : 18} fill={legs} />
        <rect x={8} y={170} width={62} height={230} rx={suit ? 30 : 18} fill={legs} />
        {!pants && !suit && <path d="M -78 160 L 78 160 L 78 240 L 6 240 L 0 205 L -6 240 L -78 240 Z" fill={PINK} />}
        <rect x={-80} y={390} width={76} height={30} rx={14} fill={INK} />
        <rect x={4} y={390} width={76} height={30} rx={14} fill={INK} />
        {/* arms */}
        <rect x={-140} y={-40} width={56} height={210} rx={28} fill={suit ? SUIT : SKIN} />
        <rect x={84} y={-40} width={56} height={210} rx={28} fill={suit ? SUIT : SKIN} />
        {suit && <><circle cx={-112} cy={180} r={30} fill="#5A3A1A" /><circle cx={112} cy={180} r={30} fill="#5A3A1A" /></>}
        {/* torso */}
        <rect x={suit ? -105 : -95} y={-60} width={suit ? 210 : 190} height={suit ? 250 : 240} rx={suit ? 70 : 40} fill={body} />
        {!suit && <rect x={-95} y={-60} width={190} height={70} rx={30} fill={body} />}
        {suit && <path d="M -105 -10 L 105 -10 M -105 60 L 105 60 M -105 130 L 105 130" stroke="#C25A1A" strokeWidth={6} />}
        {suit && <rect x={-60} y={-95} width={120} height={50} rx={24} fill="#EDEDED" />}
        {/* head */}
        <rect x={-24} y={-90} width={48} height={40} fill={SKIN} />
        <circle cx={-92} cy={-170} r={22} fill={SKIN} />
        <circle cx={92} cy={-170} r={22} fill={SKIN} />
        <circle cx={0} cy={-175} r={95} fill={SKIN} />
        <path d="M -95 -190 C -90 -280 90 -280 95 -190 C 60 -230 -40 -235 -95 -190 Z" fill="#4A2C1A" />
        <circle cx={-32} cy={-170} r={9} fill={INK} stroke="none" />
        <circle cx={32} cy={-170} r={9} fill={INK} stroke="none" />
        {face === 'ok' && <path d="M -26 -125 L 26 -125" fill="none" />}
        {face === 'happy' && <path d="M -32 -132 Q 0 -100 32 -132" fill="none" />}
        {face === 'cold' && <path d="M -30 -122 l 10 -8 l 10 8 l 10 -8 l 10 8 l 10 -8" fill="none" strokeWidth={5} />}
        {/* beanie */}
        {hat > 0 && (
          <g transform={`translate(0 ${-(1 - hat) * 260}) `} opacity={Math.min(1, hat * 3)}>
            <path d="M -100 -195 C -100 -300 100 -300 100 -195 Z" fill={RED} />
            <rect x={-106} y={-210} width={212} height={44} rx={18} fill="#FFFFFF" />
            <circle cx={0} cy={-292} r={26} fill="#FFFFFF" />
          </g>
        )}
      </g>
      <g transform={`translate(${x + jx} ${y}) scale(${s})`}>
        <Heat x={0} y={-290} k={headHeat} n={3} spread={55} />
        <Heat x={-150} y={-30} k={bodyHeat} n={2} spread={40} />
        <Heat x={150} y={-30} k={bodyHeat} n={2} spread={40} />
        <Heat x={0} y={-60} k={bodyHeat} n={3} spread={60} />
      </g>
    </svg>
  );
};

/** Falling snow. */
const Snow: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {Array.from({length: 40}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: (i * 131) % 1080 + Math.sin(f / 15 + i) * 20, top: ((i * 223 + f * (4 + (i % 4))) % 1500) + 200, width: 14, height: 14, borderRadius: 7, background: '#fff', opacity: 0.8}} />
      ))}
    </>
  );
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#FF6B8B" c2="#C2185B">
      <Slam words={['HALF', 'YOUR', 'HEAT?']} y={250} size={120} />
      <Person x={540} y={900} s={1.05} headHeat={f < 72 ? 1.3 : 0.4} />
      {f > 72 && (
        <div style={{position: 'absolute', left: 250, top: 640, ...lab(170, RED), border: `14px solid ${RED}`, borderRadius: 26, padding: '0 34px', background: '#fffffff0', textShadow: 'none', transform: `rotate(-12deg) scale(${1.6 - 0.6 * sp(f, 72, 8)})`}}>NOPE</div>
      )}
      <Huh mood="shocked" x={880} y={1060} h={300} at={20} />
    </Bg>
  );
};

/** An army-green survival manual; the 40-45% claim. */
const Manual: React.FC = () => {
  const f = useCurrentFrame();
  const open = sp(f, 0, 12);
  return (
    <Bg c1="#5E6B3A" c2="#2F3A1C">
      <div style={{position: 'absolute', left: 240, top: 300, width: 600, height: 560, background: '#6B7A3E', border: `8px solid ${INK}`, borderRadius: 18, boxShadow: `0 14px 0 ${INK}`, transform: `scale(${open}) rotate(-3deg)`}}>
        <div style={{position: 'absolute', top: 60, width: '100%', textAlign: 'center', ...lab(56, CREAM), lineHeight: '64px'}}>U.S. ARMY<br />SURVIVAL<br />MANUAL</div>
        <div style={{position: 'absolute', left: 230, top: 330, width: 140, height: 140, borderRadius: 70, border: `8px solid ${CREAM}`, ...lab(80, CREAM), textAlign: 'center', lineHeight: '130px'}}>★</div>
      </div>
      <div style={{position: 'absolute', top: 920, width: '100%', textAlign: 'center', ...lab(200, YEL)}}>
        <Count from={0} to={40} at={20} len={30} />–<Count from={0} to={45} at={30} len={34} suffix="%" />
      </div>
      <Pill text="through your head" x={540} y={1260} at={102} bg={RED} size={66} />
    </Bg>
  );
};

/** 1950s cold test: everything covered by a puffy suit except the head. */
const Origin: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#BFD9F2" c2="#6E9CC9">
      <Snow />
      <div style={{position: 'absolute', left: 60, top: 280, ...lab(70, '#fff')}}>1950s</div>
      <div style={{position: 'absolute', left: 60, top: 370, ...lab(42, INK), textShadow: 'none'}}>COLD-WEATHER TESTS</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1330, height: 120, background: '#F4F8FF', borderTop: `7px solid ${INK}`}} />
      <Person x={540} y={920} s={lerp(f, 0, 40, 0.8, 1)} suit headHeat={lerp(f, 150, 200, 0, 1.3)} face="cold" />
      {f > 150 && <Pill text="only the head is bare" x={540} y={1240} at={150} bg={INK} color={YEL} size={50} />}
    </Bg>
  );
};

const Obvious: React.FC = () => {
  const f = useCurrentFrame();
  const z = lerp(f, 0, 30, 1, 1.25);
  return (
    <Bg c1="#BFD9F2" c2="#6E9CC9">
      <Snow />
      <div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '50% 45%'}}>
        <Person x={540} y={940} s={1} suit headHeat={1.4} face="cold" />
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <path d={`M 160 420 Q 250 ${560} 380 600`} fill="none" stroke={RED} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lerp(f, 10, 40, 0, 1)} />
      </svg>
      <div style={{position: 'absolute', left: 40, top: 300, ...lab(56, RED), textShadow: `0 5px 0 ${INK}`, color: '#fff'}}>ONLY PART<br />UNCOVERED</div>
      <Huh mood="laughing" x={880} y={1120} h={300} at={84} />
    </Bg>
  );
};

/** Head = about 7% of the body's skin. */
const Area: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#7FB2FF" c2="#3A6FD8">
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform="translate(330 900) scale(0.95)" stroke={INK} strokeWidth={7}>
          <rect x={-70} y={170} width={62} height={230} rx={18} fill="#9AA8C8" />
          <rect x={8} y={170} width={62} height={230} rx={18} fill="#9AA8C8" />
          <rect x={-140} y={-40} width={56} height={210} rx={28} fill="#9AA8C8" />
          <rect x={84} y={-40} width={56} height={210} rx={28} fill="#9AA8C8" />
          <rect x={-95} y={-60} width={190} height={240} rx={40} fill="#9AA8C8" />
          <circle cx={0} cy={-175} r={95} fill={YEL} transform={`scale(${0.6 + 0.4 * sp(f, 8, 8)})`} style={{transformOrigin: '0px -175px'}} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 560, top: 620, ...lab(230, YEL)}}><Count to={7} at={14} len={26} suffix="%" /></div>
      <div style={{position: 'absolute', left: 580, top: 900, ...lab(54)}}>of your skin</div>
    </Bg>
  );
};

/** Heat loss tracks exposed skin: two bars rise together. */
const Rule: React.FC = () => {
  const f = useCurrentFrame();
  const k = lerp(f, 10, 110, 0.1, 0.9);
  return (
    <Bg c1="#2B2B55" c2="#14142B">
      <div style={{position: 'absolute', top: 280, width: '100%', textAlign: 'center', ...lab(64)}}>MORE SKIN OUT =<br /><span style={{color: HEAT}}>MORE HEAT OUT</span></div>
      {[['SKIN', SKY], ['HEAT', HEAT]].map(([t, c], i) => (
        <div key={t}>
          <div style={{position: 'absolute', left: 260 + i * 330, bottom: 560, width: 220, height: 640 * k, background: c, border: `7px solid ${INK}`, borderRadius: '24px 24px 0 0'}} />
          <div style={{position: 'absolute', left: 260 + i * 330, width: 220, top: 1380, textAlign: 'center', ...lab(52)}}>{t}</div>
        </div>
      ))}
      <Huh mood="explaining" x={900} y={560} h={260} at={30} />
    </Bg>
  );
};

/** BMJ 2008: myth card crossed out, 7-10% card. */
const Bmj: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 140) {
    return (
      <Bg c1="#F4F1E8" c2="#D9D2BE">
        <div style={{position: 'absolute', left: 200, top: 300, width: 680, height: 820, background: '#fff', border: `8px solid ${INK}`, borderRadius: 14, boxShadow: `0 14px 0 ${INK}`, transform: `scale(${sp(f, 0, 12)})`}}>
          <div style={{height: 150, background: '#1F4E8C', ...lab(88), textShadow: 'none', textAlign: 'center', lineHeight: '150px'}}>BMJ</div>
          <div style={{textAlign: 'center', ...lab(64, INK), textShadow: 'none', marginTop: 40}}>DEC 2008</div>
          <div style={{textAlign: 'center', ...lab(42, '#555'), textShadow: 'none', marginTop: 30, whiteSpace: 'normal', padding: '0 40px'}}>Medical myths</div>
          {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{margin: '26px 60px 0', height: 18, borderRadius: 9, background: '#DDD', width: `${80 - i * 8}%`}} />)}
        </div>
        <Pill text="Indiana University" x={540} y={1240} at={40} bg="#7A0019" size={56} />
      </Bg>
    );
  }
  return (
    <Bg c1="#2EC4B6" c2="#127A72">
      <SwapCards before="40–45% through your head" after="about 7–10%" label="actually..." at={150} y={420} />
      <Huh mood="thinking" x={540} y={1000} h={330} at={200} />
    </Bg>
  );
};

/** The joke: no pants vs no hat. */
const Pants: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#FFD23F" c2="#FF8A3D">
      <Person x={290} y={900} s={0.82} pants={false} bodyHeat={0.9} shiver={1} face="cold" />
      <Person x={790} y={900} s={0.82} headHeat={0.5} />
      <div style={{position: 'absolute', left: 140, top: 330, ...lab(60)}}>NO PANTS</div>
      <div style={{position: 'absolute', left: 660, top: 330, ...lab(60)}}>NO HAT</div>
      <div style={{position: 'absolute', left: 490, top: 720, ...lab(130, RED), transform: `scale(${sp(f, 78, 8)})`}}>≠</div>
      <Huh mood="laughing" x={540} y={1180} h={260} at={90} />
    </Bg>
  );
};

/** Water tank, person lying in 17 °C water, head out. */
const Tank: React.FC<{dunk: number; children?: React.ReactNode}> = ({dunk, children}) => {
  const f = useCurrentFrame();
  const headY = 650 + dunk * 230;
  return (
    <>
      <div style={{position: 'absolute', left: 90, top: 700, width: 900, height: 560, border: `8px solid ${INK}`, borderTop: 'none', borderRadius: '0 0 30px 30px', background: '#E8F4FF'}} />
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g stroke={INK} strokeWidth={7}>
          {/* lying body, feet right */}
          <rect x={360} y={930} width={420} height={140} rx={60} fill={SHIRT} />
          <rect x={760} y={950} width={200} height={100} rx={40} fill="#3A4A8A" />
          <line x1={300} y1={headY + 150} x2={390} y2={1000} stroke={INK} strokeWidth={56} strokeLinecap="round" />
          <line x1={300} y1={headY + 150} x2={390} y2={1000} stroke={SKIN} strokeWidth={42} strokeLinecap="round" />
          <circle cx={290} cy={headY + 140} r={80} fill={SKIN} />
          <circle cx={262} cy={headY + 128} r={8} fill={INK} stroke="none" />
          <circle cx={318} cy={headY + 128} r={8} fill={INK} stroke="none" />
        </g>
        <path d={`M 98 ${880 + Math.sin(f / 6) * 6} Q 300 ${860 + Math.sin(f / 6 + 1) * 10} 540 ${880} T 982 ${880}`} fill="none" stroke={WATER} strokeWidth={8} />
      </svg>
      <div style={{position: 'absolute', left: 98, top: 880, width: 884, height: 372, background: WATER, opacity: 0.45, borderRadius: '0 0 24px 24px'}} />
      {children}
    </>
  );
};

const But: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 70) {
    return (
      <Bg c1="#FF4040" c2="#A3122A">
        <Slam words={['BUT...']} y={700} size={200} />
      </Bg>
    );
  }
  return (
    <Bg c1="#BFE3FF" c2="#6FB4F0">
      <div style={{position: 'absolute', left: 60, top: 300, ...lab(64)}}>2006 STUDY</div>
      <Pill text="17 °C water" x={780} y={560} at={100} bg={WATER} size={64} />
      <Tank dunk={0} />
    </Bg>
  );
};

const Dunk: React.FC = () => {
  const f = useCurrentFrame();
  const d = lerp(f, 10, 34, 0, 1);
  return (
    <Bg c1="#BFE3FF" c2="#6FB4F0">
      <Tank dunk={d}>
        {d > 0.6 && Array.from({length: 6}, (_, i) => {
          const t = ((f * 2 + i * 15) % 60) / 60;
          return <div key={i} style={{position: 'absolute', left: 260 + (i % 3) * 30, top: 960 - t * 100, width: 22, height: 22, borderRadius: 11, border: `4px solid #fff`, opacity: 1 - t}} />;
        })}
      </Tank>
      <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', ...lab(70)}}>TOTAL HEAT LOSS</div>
      <div style={{position: 'absolute', top: 400, width: '100%', textAlign: 'center', ...lab(170, YEL)}}>+<Count to={10} at={50} len={30} suffix="%" /></div>
    </Bg>
  );
};

/** Core thermometer drops fast: 42% faster cooling. */
const Core: React.FC = () => {
  const f = useCurrentFrame();
  const lvl = lerp(f, 0, 70, 0.8, 0.35);
  return (
    <Bg c1="#1B2B5A" c2="#0B1030">
      <div style={{position: 'absolute', left: 170, top: 330, width: 120, height: 820, borderRadius: 60, background: '#fff', border: `8px solid ${INK}`}}>
        <div style={{position: 'absolute', left: 22, right: 22, bottom: 30, height: 760 * lvl, borderRadius: 40, background: lerp(f, 0, 70, 0, 1) > 0.5 ? SKY : RED}} />
      </div>
      <div style={{position: 'absolute', left: 140, top: 1110, width: 180, height: 180, borderRadius: 90, background: lerp(f, 0, 70, 0, 1) > 0.5 ? SKY : RED, border: `8px solid ${INK}`}} />
      <div style={{position: 'absolute', left: 380, top: 420, ...lab(60)}}>CORE TEMP<br />DROPPED</div>
      <div style={{position: 'absolute', left: 380, top: 620, ...lab(220, YEL), transform: `scale(${sp(f, 48, 8)})`, transformOrigin: 'left center'}}>42%</div>
      <div style={{position: 'absolute', left: 390, top: 880, ...lab(90, '#fff'), opacity: f > 60 ? 1 : 0}}>FASTER</div>
    </Bg>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#FF6B8B" c2="#C2185B">
      <div style={{position: 'absolute', top: 270, width: '100%', textAlign: 'center', ...lab(70)}}>NOT A HEAT<br /><span style={{color: YEL}}>CHIMNEY</span></div>
      <Person x={540} y={980} s={1} hat={lerp(f, 160, 176, 0, 1)} face={f > 170 ? 'happy' : 'ok'} headHeat={f < 160 ? 0.3 : 0} />
      <Huh mood="explaining" x={880} y={1120} h={280} at={20} />
    </Bg>
  );
};

export const scenes: SceneMap = {
  hook: {hue: PINK, C: Hook},
  manual: {hue: YEL, C: Manual},
  origin: {hue: SKY, C: Origin},
  obvious: {hue: SKY, C: Obvious},
  area: {hue: YEL, C: Area},
  rule: {hue: ORG, C: Rule},
  bmj: {hue: TEAL, C: Bmj},
  pants: {hue: ORG, C: Pants},
  but: {hue: RED, C: But},
  dunk: {hue: SKY, C: Dunk},
  core: {hue: SKY, C: Core},
  end: {hue: PINK, C: End},
};
