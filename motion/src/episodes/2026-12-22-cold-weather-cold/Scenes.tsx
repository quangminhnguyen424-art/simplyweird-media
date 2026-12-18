import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Count, SwapCards, SceneMap} from '../../kit';
import timing from './timing.json';

// Simply Weird classic (2M): does cold weather give you a cold? Sources in research.md
// (CDC; Foxman/Iwasaki, PNAS 2015; Huang/Bleier, J Allergy Clin Immunol 2022).
export const title = 'does cold weather give you a cold?';
export const segs = timing;

const GREEN = '#3DBE7A', PURPLE = '#9B7BFF', SKIN = '#E8B38E', ICE = '#BFE6FF';
const sp = (f: number, at: number, d = 11) => spring({frame: f - at, fps: FPS, config: {damping: d}});
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});
const lab = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 5px 0 ${INK}`, whiteSpace: 'nowrap'});

/** Rhinovirus: small ball with spikes (drawn flat). */
const Virus: React.FC<{x: number; y: number; r?: number; at?: number; color?: string; wob?: number}> = ({x, y, r = 50, at = 0, color = GREEN, wob = 0}) => {
  const f = useCurrentFrame();
  const s = f < at ? 0 : sp(f, at, 9);
  const dx = Math.sin(f / 9 + x) * wob, dy = Math.cos(f / 11 + y) * wob;
  return (
    <svg width={r * 3} height={r * 3} style={{position: 'absolute', left: x - r * 1.5 + dx, top: y - r * 1.5 + dy, transform: `scale(${s}) rotate(${f * 1.5}deg)`, overflow: 'visible'}}>
      {Array.from({length: 10}, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return <circle key={i} cx={r * 1.5 + Math.cos(a) * r * 1.15} cy={r * 1.5 + Math.sin(a) * r * 1.15} r={r * 0.22} fill={color} stroke={INK} strokeWidth={5} />;
      })}
      <circle cx={r * 1.5} cy={r * 1.5} r={r} fill={color} stroke={INK} strokeWidth={7} />
      <circle cx={r * 1.25} cy={r * 1.35} r={r * 0.12} fill={INK} /><circle cx={r * 1.75} cy={r * 1.35} r={r * 0.12} fill={INK} />
      <path d={`M ${r * 1.2} ${r * 1.8} Q ${r * 1.5} ${r * 1.6} ${r * 1.8} ${r * 1.8}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    </svg>
  );
};

/** Big flat nose in side view with the nasal passage cut open. */
const Nose: React.FC<{x: number; y: number; s?: number; tint?: string}> = ({x, y, s = 1, tint = '#FFD0B0'}) => (
  <svg width={600 * s} height={600 * s} viewBox="0 0 600 600" style={{position: 'absolute', left: x - 300 * s, top: y - 300 * s, overflow: 'visible'}}>
    <path d="M 60 40 L 60 560 L 300 560 Q 330 500 380 480 L 470 470 Q 540 460 520 400 L 360 60 Q 340 20 300 30 Z" fill={SKIN} stroke={INK} strokeWidth={10} />
    <path d="M 90 380 Q 250 330 420 420 Q 400 450 330 450 Q 200 440 90 450 Z" fill={tint} stroke={INK} strokeWidth={7} />
  </svg>
);

const Thermo: React.FC<{x: number; y: number; v: number; label: string; color?: string}> = ({x, y, v, label, color = RED}) => (
  <div style={{position: 'absolute', left: x - 50, top: y}}>
    <div style={{width: 60, height: 300, margin: '0 auto', background: CREAM, border: `7px solid ${INK}`, borderRadius: 30, position: 'relative', overflow: 'hidden'}}>
      <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: `${v * 100}%`, background: color}} />
    </div>
    <div style={{width: 100, height: 100, marginTop: -20, borderRadius: 50, background: color, border: `7px solid ${INK}`, boxSizing: 'border-box'}} />
    <div style={{...lab(56), textAlign: 'center', marginTop: 10, marginLeft: -60, width: 220}}>{label}</div>
  </div>
);

const Bg: React.FC<{c1: string; c2: string; children?: React.ReactNode}> = ({c1, c2, children}) => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${c1}, ${c2})`}}>{children}</AbsoluteFill>
);

const Snow: React.FC<{n?: number}> = ({n = 34}) => {
  const f = useCurrentFrame();
  return (
    <>
      {Array.from({length: n}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: (i * 211) % 1080 + Math.sin((f + i * 9) / 18) * 20, top: ((i * 157 + f * (3 + (i % 3))) % 1300) + 120, width: 14 + (i % 3) * 6, height: 14 + (i % 3) * 6, borderRadius: '50%', background: '#fff', opacity: 0.85}} />
      ))}
    </>
  );
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#2B4C9B" c2="#6FA8FF">
      <Snow />
      <Slam words={['COLD', 'AIR', '≠', 'A COLD']} y={300} size={140} color="#fff" />
      <Huh mood="shocked" x={540} y={700} h={400} at={10} />
      <div style={{position: 'absolute', left: 0, right: 0, textAlign: 'center', top: 1180, ...lab(64, YEL), transform: `scale(${sp(f, 55)})`}}>...but it helps one</div>
    </Bg>
  );
};

const Grandma: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#FFB36B" c2="#FF7A59">
      <div style={{position: 'absolute', left: 90, right: 90, top: 330, background: CREAM, border: `8px solid ${INK}`, borderRadius: 50, padding: '40px 50px', ...lab(66, INK), textShadow: 'none', whiteSpace: 'normal', textAlign: 'center', transform: `scale(${sp(f, 4)})`}}>
        "Put a hat on, or you'll catch a cold!"
      </div>
      <div style={{position: 'absolute', left: 500, top: 628, width: 0, height: 0, borderLeft: '40px solid transparent', borderRight: '40px solid transparent', borderTop: `60px solid ${INK}`}} />
      <Huh mood="thinking" x={540} y={760} h={460} at={20} />
      {f > 110 && <Pill text="HALF RIGHT" x={540} y={1300} at={110} bg={INK} size={64} />}
    </Bg>
  );
};

const VirusScene: React.FC = () => {
  const f = useCurrentFrame();
  const empty = f > 110;
  return (
    <Bg c1="#173B3A" c2="#2E8C7A">
      {!empty && <Virus x={540} y={620} r={150} at={4} />}
      {!empty && <div style={{position: 'absolute', top: 920, width: '100%', textAlign: 'center', ...lab(64, YEL)}}>rhinovirus</div>}
      {empty && (
        <>
          <Snow n={20} />
          <div style={{position: 'absolute', top: 430, width: '100%', textAlign: 'center', ...lab(120, '#fff'), transform: `scale(${sp(f, 112)})`}}>NO VIRUS</div>
          <div style={{position: 'absolute', top: 600, width: '100%', textAlign: 'center', ...lab(120, ICE), transform: `scale(${sp(f, 128)})`}}>= NO COLD</div>
          <Thermo x={540} y={820} v={0.12} label="-20°C" color={SKY} />
        </>
      )}
    </Bg>
  );
};

/** 1 in 5 people carry rhinovirus in the nose (Yale, 2015). */
const Carry: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#3A2B6B" c2="#7A5CFF">
      <div style={{position: 'absolute', top: 330, width: '100%', textAlign: 'center', ...lab(130, YEL)}}>1 in 5</div>
      <div style={{position: 'absolute', left: 90, top: 620, display: 'flex', gap: 22}}>
        {Array.from({length: 5}, (_, i) => {
          const s = f < 30 + i * 8 ? 0 : sp(f, 30 + i * 8);
          const has = i === 2;
          return (
            <div key={i} style={{position: 'relative', width: 160, height: 380, transform: `scale(${s})`}}>
              <div style={{position: 'absolute', left: 30, top: 0, width: 100, height: 100, borderRadius: 50, background: SKIN, border: `7px solid ${INK}`}} />
              <div style={{position: 'absolute', left: 10, top: 110, width: 140, height: 240, borderRadius: 50, background: has ? GREEN : CREAM, border: `7px solid ${INK}`}} />
              {has && f > 75 && <Virus x={80} y={50} r={26} at={75} />}
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', top: 1080, width: '100%', textAlign: 'center', ...lab(54)}}>already have it in their nose</div>
    </Bg>
  );
};

const NoseScene: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#1E3C72" c2="#2A5298">
      <Nose x={400} y={760} s={1.05} tint={f > 70 ? '#9FD8FF' : '#FFD0B0'} />
      <Thermo x={880} y={380} v={lerp(f, 60, 110, 0.9, 0.72)} label={f > 75 ? '33°C' : '37°C'} color={f > 75 ? SKY : RED} />
      {f > 150 && <Pill text="coldest spot in your airway" x={540} y={1310} at={150} bg={INK} size={44} />}
    </Bg>
  );
};

/** Yale 2015: same virus, two dishes, 33°C vs 37°C. Weaker alarm at 33°C, so more virus. */
const Yale: React.FC = () => {
  const f = useCurrentFrame();
  const dish = (x: number, t: string, n: number, col: string, alarm: boolean, at: number) => (
    <div style={{position: 'absolute', left: x - 220, top: 470, width: 440}}>
      <div style={{width: 400, height: 400, margin: '0 auto', borderRadius: '50%', background: CREAM, border: `10px solid ${INK}`, position: 'relative', overflow: 'hidden', transform: `scale(${sp(f, at)})`}}>
        {Array.from({length: Math.round(lerp(f, at + 60, at + 200, 1, n))}, (_, i) => <Virus key={i} x={200 + Math.cos(i * 2.4) * (30 + i * 9)} y={200 + Math.sin(i * 2.4) * (30 + i * 9)} r={22} at={0} wob={3} />)}
      </div>
      <div style={{textAlign: 'center', marginTop: 18, ...lab(70, col)}}>{t}</div>
      {f > 170 && <div style={{textAlign: 'center', marginTop: 10, ...lab(44, alarm ? GREEN : RED)}}>{alarm ? 'alarm: LOUD' : 'alarm: weak'}</div>}
    </div>
  );
  return (
    <Bg c1="#0F4C5C" c2="#1F7A8C">
      <div style={{position: 'absolute', top: 320, width: '100%', textAlign: 'center', ...lab(64, YEL)}}>YALE · 2015</div>
      {dish(290, '37°C', 3, '#FF9A9A', true, 10)}
      {dish(790, '33°C', 16, ICE, false, 25)}
      {f > 175 && <div style={{position: 'absolute', left: 790 - 70, top: 400, fontSize: 90, transform: `rotate(${Math.sin(f / 3) * 10}deg)`, opacity: 0.5 + 0.5 * Math.sin(f / 4)}}>🔕</div>}
    </Bg>
  );
};

/** Harvard 2022: the nose fires out tiny decoy bubbles; viruses stick to them. */
const Decoys: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#5B1F4E" c2="#B23A7A">
      <div style={{position: 'absolute', top: 320, width: '100%', textAlign: 'center', ...lab(64, YEL)}}>HARVARD · 2022</div>
      <Nose x={300} y={820} s={0.9} />
      {Array.from({length: 14}, (_, i) => {
        const at = 60 + i * 6;
        const t = Math.max(0, (f - at) / 120);
        if (f < at) return null;
        const x = 520 + t * 420 + Math.sin(i) * 40, y = 820 + Math.sin(i * 1.7) * 220 * Math.min(1, t * 2);
        return <div key={i} style={{position: 'absolute', left: x - 30, top: y - 30, width: 60, height: 60, borderRadius: 30, background: 'rgba(255,255,255,0.75)', border: `5px solid ${INK}`}} />;
      })}
      {f > 170 && [0, 1, 2].map((i) => <Virus key={i} x={lerp(f, 170 + i * 10, 230 + i * 10, 1050, 860 - i * 60)} y={700 + i * 130} r={34} at={170 + i * 10} />)}
      {f > 200 && <Pill text="DECOYS" x={760} y={1260} at={200} bg={YEL} color={INK} size={60} />}
    </Bg>
  );
};

/** 15 min of ~4°C air: nose cools ~5°C (9°F), ~42% fewer decoys. */
const Chill: React.FC = () => {
  const f = useCurrentFrame();
  const bar = (y: number, w: number, label: string, col: string, at: number) => (
    <div style={{position: 'absolute', left: 90, top: y}}>
      <div style={lab(46)}>{label}</div>
      <div style={{marginTop: 10, height: 90, width: 900 * w * lerp(f, at, at + 30, 0, 1), background: col, border: `7px solid ${INK}`, borderRadius: 24}} />
    </div>
  );
  const phase2 = f > 150;
  return (
    <Bg c1="#14325C" c2="#4A86C5">
      <Snow n={18} />
      {!phase2 ? (
        <>
          <Thermo x={300} y={380} v={0.2} label="4°C air" color={SKY} />
          <div style={{position: 'absolute', left: 560, top: 420, ...lab(110, '#fff')}}><Count to={15} at={10} len={60} /> min</div>
          <div style={{position: 'absolute', left: 560, top: 600, ...lab(60, ICE), opacity: lerp(f, 80, 95, 0, 1)}}>nose: -5°C</div>
        </>
      ) : (
        <>
          {bar(380, 1, 'warm nose: decoys', GREEN, 155)}
          {bar(600, 0.58, 'chilled nose: decoys', ORG, 175)}
          <div style={{position: 'absolute', top: 860, width: '100%', textAlign: 'center', ...lab(150, YEL), transform: `scale(${sp(f, 215)})`}}>-42%</div>
        </>
      )}
    </Bg>
  );
};

const Answer: React.FC = () => (
  <Bg c1="#2E8C7A" c2="#173B3A">
    <SwapCards before="Cold air brings the virus" after="Cold air lowers your guard" at={4} y={330} />
    <Huh mood="explaining" x={540} y={950} h={420} at={50} />
  </Bg>
);

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#FF5C8A" c2="#FF9A5C">
      <div style={{position: 'absolute', top: 330, width: '100%', textAlign: 'center', ...lab(80)}}>Was Grandma...</div>
      <div style={{position: 'absolute', left: 90, top: 500, display: 'flex', gap: 60}}>
        {[['RIGHT', GREEN], ['WRONG', RED]].map(([t, c], i) => (
          <div key={t} style={{width: 390, padding: '40px 0', textAlign: 'center', background: c, border: `8px solid ${INK}`, borderRadius: 40, ...lab(70), transform: `scale(${sp(f, 10 + i * 10)})`}}>{t}</div>
        ))}
      </div>
      <Huh mood="laughing" x={540} y={820} h={440} at={20} />
    </Bg>
  );
};

export const scenes: SceneMap = {
  hook: {hue: SKY, C: Hook},
  grandma: {hue: ORG, C: Grandma},
  virus: {hue: GREEN, C: VirusScene},
  carry: {hue: PURPLE, C: Carry},
  nose: {hue: SKY, C: NoseScene},
  yale: {hue: TEAL, C: Yale},
  decoys: {hue: PINK, C: Decoys},
  chill: {hue: SKY, C: Chill},
  answer: {hue: TEAL, C: Answer},
  end: {hue: PINK, C: End},
};
