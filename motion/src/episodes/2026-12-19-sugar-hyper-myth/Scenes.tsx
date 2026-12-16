import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'does sugar make kids hyper?';
export const segs = timing;

const SKIN = '#E8B38E', SKIN2 = '#C98E66', GREEN = '#3DBE7A', PURPLE = '#9B7BFF', FROST = '#FFB3D1';
const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const lab = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 5px 0 ${INK}`, whiteSpace: 'nowrap'});

/** "Hyper meter" pinned top-right. */
const Meter: React.FC<{from: number; to: number; label?: string}> = ({from, to, label = 'hyper'}) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [8, 40], [from, to], {...clamp, easing: ease}) + (to > 0.7 ? Math.sin(f * 1.2) * 0.02 : 0);
  return (
    <div style={{position: 'absolute', right: 30, top: 40, width: 120, transform: 'scale(0.85)', transformOrigin: '100% 0%'}}>
      <div style={{height: 220, width: 60, margin: '0 auto', borderRadius: 30, border: `6px solid ${INK}`, background: CREAM, position: 'relative', overflow: 'hidden'}}>
        <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: `${Math.max(0, Math.min(1, v)) * 100}%`, background: v > 0.66 ? RED : v > 0.33 ? ORG : GREEN}} />
      </div>
      <div style={{textAlign: 'center', fontFamily: 'B8', fontSize: 28, color: '#fff', textShadow: `0 3px 0 ${INK}`}}>{label}</div>
    </div>
  );
};

/** Kid, feet at bottom of the box. bounce in px. */
const Kid: React.FC<{x: number; y: number; s?: number; bounce?: number; color?: string; at?: number; mood?: 'wild' | 'calm'}> = ({x, y, s = 1, bounce = 0, color = PURPLE, at = 0, mood = 'wild'}) => {
  const f = useCurrentFrame();
  const p = sp(f, at);
  const b = mood === 'wild' ? Math.abs(Math.sin(f / 5)) * bounce : 0;
  const arm = mood === 'wild' ? Math.sin(f / 3) * 30 : 0;
  return (
    <svg width={240 * s} height={340 * s} viewBox="0 0 240 340" style={{position: 'absolute', left: x - 120 * s, top: y - b + (1 - p) * 60, opacity: Math.min(1, p * 1.5), overflow: 'visible'}}>
      <g transform={`rotate(${-40 + arm} 70 190)`}><rect x={30} y={180} width={34} height={100} rx={17} fill={SKIN} stroke={INK} strokeWidth={7} /></g>
      <g transform={`rotate(${40 - arm} 170 190)`}><rect x={176} y={180} width={34} height={100} rx={17} fill={SKIN} stroke={INK} strokeWidth={7} /></g>
      <rect x={60} y={170} width={120} height={120} rx={40} fill={color} stroke={INK} strokeWidth={8} />
      <rect x={75} y={280} width={34} height={56} rx={12} fill={INK} /><rect x={131} y={280} width={34} height={56} rx={12} fill={INK} />
      <circle cx={120} cy={100} r={70} fill={SKIN} stroke={INK} strokeWidth={8} />
      <path d="M 52 90 Q 60 30 120 30 Q 180 30 188 90 Q 160 60 120 62 Q 80 60 52 90 Z" fill="#4A3426" stroke={INK} strokeWidth={6} />
      <circle cx={95} cy={100} r={9} fill={INK} /><circle cx={145} cy={100} r={9} fill={INK} />
      {mood === 'wild' ? <ellipse cx={120} cy={138} rx={20} ry={16} fill={INK} /> : <path d="M 100 135 Q 120 150 140 135" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />}
    </svg>
  );
};

const Mom: React.FC<{x: number; y: number; s?: number; at?: number; lean?: number}> = ({x, y, s = 1, at = 0, lean = 0}) => {
  const f = useCurrentFrame();
  const p = sp(f, at);
  return (
    <svg width={300 * s} height={460 * s} viewBox="0 0 300 460" style={{position: 'absolute', left: x - 150 * s, top: y + (1 - p) * 60, opacity: Math.min(1, p * 1.5), overflow: 'visible'}}>
      <g transform={`rotate(${lean} 150 450)`}>
        <rect x={70} y={200} width={160} height={250} rx={60} fill={TEAL} stroke={INK} strokeWidth={9} />
        <circle cx={150} cy={120} r={80} fill={SKIN2} stroke={INK} strokeWidth={9} />
        <path d="M 64 140 Q 50 30 150 30 Q 250 30 236 140 Q 230 80 150 72 Q 70 80 64 140 Z" fill="#2A1E16" stroke={INK} strokeWidth={8} />
        <circle cx={120} cy={122} r={9} fill={INK} /><circle cx={180} cy={122} r={9} fill={INK} />
        <path d="M 125 165 Q 150 155 175 165" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      </g>
    </svg>
  );
};

const Cake: React.FC<{s?: number}> = ({s = 1}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`scale(${s})`}>
      <rect x={-150} y={-120} width={300} height={120} rx={16} fill={CREAM} stroke={INK} strokeWidth={8} />
      <path d="M -150 -100 Q -120 -60 -90 -100 Q -60 -60 -30 -100 Q 0 -60 30 -100 Q 60 -60 90 -100 Q 120 -60 150 -100 L 150 -120 L -150 -120 Z" fill={FROST} stroke={INK} strokeWidth={6} />
      {[-80, 0, 80].map((cx) => (
        <g key={cx}>
          <rect x={cx - 8} y={-190} width={16} height={70} fill={SKY} stroke={INK} strokeWidth={4} />
          <ellipse cx={cx} cy={-205 + Math.sin(f / 3 + cx) * 3} rx={10} ry={18} fill={YEL} stroke={ORG} strokeWidth={4} />
        </g>
      ))}
    </g>
  );
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const strike = interpolate(f, [35, 48], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center'}}>
        <span style={{position: 'relative', display: 'inline-block', ...lab(120)}}>
          sugar = <span style={{color: PINK}}>hyper</span>
          <span style={{position: 'absolute', left: -20, right: -20, top: '48%', height: 20, borderRadius: 10, background: RED, transformOrigin: 'left', transform: `scaleX(${strike}) rotate(-4deg)`}} />
        </span>
      </div>
      {f > 50 && <div style={{position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', ...lab(80, YEL), transform: `scale(${sp(f, 50, 8)})`}}>nope.</div>}
      <Kid x={540} y={720} s={1.6} bounce={120} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const k = ((f + i * 8) % 48) / 48;
        return <div key={i} style={{position: 'absolute', left: 540 + Math.cos(i * 1.1) * (150 + k * 300), top: 980 - k * 500 + Math.sin(i) * 60, fontSize: 70, opacity: 1 - k, transform: `rotate(${f * 8 + i * 60}deg)`}}>{['🍬', '🍭', '🧁'][i % 3]}</div>;
      })}
      <Meter from={0.9} to={0.95} />
    </AbsoluteFill>
  );
};

const Party: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 60, top: 190, ...lab(64)}}>your kid's party</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {[[180, 500, PINK], [900, 560, SKY], [300, 380, YEL]].map(([x, y, c], i) => (
          <g key={i} transform={`translate(${x} ${(y as number) + Math.sin(f / 15 + i) * 20})`} opacity={i === 0 && f > 28 && f < 34 ? 0 : 1}>
            <line x1={0} y1={60} x2={0} y2={260} stroke="#fff" strokeWidth={3} />
            <ellipse cx={0} cy={0} rx={60} ry={72} fill={c as string} stroke={INK} strokeWidth={7} />
          </g>
        ))}
        <g transform="translate(540 1240)"><Cake s={1.1} /></g>
      </svg>
      <Kid x={300} y={720} s={1} bounce={interpolate(f, [100, 200], [20, 140], clamp)} at={10} />
      <Kid x={780} y={740} s={0.9} bounce={interpolate(f, [100, 200], [10, 120], clamp)} color={GREEN} at={30} />
      {f > 150 && <Pill text="obviously... the sugar?" x={540} y={1330} at={150} bg={PINK} size={46} />}
      <Meter from={0.2} to={0.95} />
    </AbsoluteFill>
  );
};

const Test: React.FC = () => {
  const f = useCurrentFrame();
  const weeks: [string, string][] = [['weeks 1-3', 'sugar'], ['weeks 4-6', 'sweetener A'], ['weeks 7-9', 'sweetener B']];
  const reveal = interpolate(f, [150, 175], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Pill text="1994 study" x={540} y={230} at={0} bg={TEAL} size={56} />
      {weeks.map(([w, what], i) => (
        <div key={i} style={{position: 'absolute', left: 70 + i * 320, top: 470, width: 300, textAlign: 'center', transform: `translateY(${(1 - sp(f, 20 + i * 25)) * 400}px)`}}>
          <div style={{...lab(36)}}>{w}</div>
          <svg width={260} height={320} viewBox="0 0 260 320" style={{display: 'block', margin: '10px auto'}}>
            <path d="M 50 30 L 210 30 L 190 300 L 70 300 Z" fill="#ffffff22" stroke={INK} strokeWidth={8} />
            <path d="M 58 110 L 202 110 L 190 300 L 70 300 Z" fill={FROST} opacity={0.9} />
            <rect x={110} y={0} width={14} height={140} rx={6} fill={RED} transform="rotate(12 117 70)" />
          </svg>
          <div style={{position: 'relative', height: 64}}>
            <div style={{...lab(38, YEL), position: 'absolute', left: 0, right: 0, top: 0, opacity: reveal, transform: `scale(${0.6 + 0.4 * reveal})`}}>{what}</div>
            <div style={{...lab(46), position: 'absolute', left: 0, right: 0, top: 0, opacity: 1 - reveal}}>???</div>
          </div>
        </div>
      ))}
      {f > 120 && <Pill text="same taste. same look." x={540} y={1180} at={120} bg={PINK} size={48} />}
      <Meter from={0.95} to={0.5} label="?" />
    </AbsoluteFill>
  );
};

const Blind: React.FC = () => {
  const f = useCurrentFrame();
  const fold = (i: number) => sp(f, 20 + i * 18);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', ...lab(72)}}>nobody knew</div>
      <Kid x={220} y={620} s={0.9} mood="calm" at={0} />
      <Mom x={540} y={540} s={0.9} at={5} />
      <Mom x={860} y={540} s={0.9} at={10} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {[[220, 710, 120], [540, 650, 150], [860, 650, 150]].map(([x, y, w], i) => (
          <rect key={i} x={x - w / 2} y={y} width={w} height={34} rx={10} fill={INK} transform={`scale(${fold(i)} 1)`} style={{transformOrigin: `${x}px ${y}px`}} />
        ))}
      </svg>
      {['kids', 'parents', 'testers'].map((t, i) => f > 40 + i * 18 ? <div key={t} style={{position: 'absolute', left: 120 + i * 320, width: 200, top: 1050, textAlign: 'center', ...lab(46, YEL), transform: `scale(${sp(f, 40 + i * 18)})`}}>{t}</div> : null)}
      <Meter from={0.5} to={0.5} label="?" />
    </AbsoluteFill>
  );
};

const Result: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', ...lab(60)}}>"sugar-sensitive" kids</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {[...Array(39)].map((_, i) => {
          const c = i % 8, r = Math.floor(i / 8);
          const x = 150 + c * 112, y = 430 + r * 112;
          const s = sp(f, 10 + i * 2.2, 13);
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
              <rect x={-40} y={-40} width={80} height={80} rx={14} fill={CREAM} stroke={INK} strokeWidth={6} />
              <text y={18} textAnchor="middle" fontFamily="B8" fontSize={52} fill={GREEN}>=</text>
            </g>
          );
        })}
      </svg>
      {f > 110 && <div style={{position: 'absolute', left: 0, right: 0, top: 1060, textAlign: 'center', ...lab(80, YEL), transform: `scale(${sp(f, 110, 8)})`}}>no difference</div>}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1180, textAlign: 'center', ...lab(40)}}><Count to={39} at={10} len={90} /> measures</div>
      <Huh mood="shocked" x={920} y={1180} h={170} at={120} />
      <Meter from={0.5} to={0.15} />
    </AbsoluteFill>
  );
};

const Review: React.FC = () => {
  const f = useCurrentFrame();
  const stamp = sp(f, 135, 7);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 60, top: 190, ...lab(64)}}>1995: <span style={{color: YEL}}>16 reports</span></div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {[...Array(16)].map((_, i) => (
          <g key={i} transform={`translate(${540 + (i % 2 ? 10 : -10)} ${1150 - i * 26}) rotate(${(i % 3 - 1) * 3}) scale(${sp(f, i * 4, 14)})`}>
            <rect x={-220} y={-24} width={440} height={30} rx={4} fill={i % 2 ? CREAM : '#F1E6C8'} stroke={INK} strokeWidth={5} />
          </g>
        ))}
        {f > 135 && (
          <g transform={`translate(540 640) rotate(-10) scale(${2 - stamp})`} opacity={Math.min(1, stamp * 1.4)}>
            <rect x={-260} y={-70} width={520} height={140} rx={16} fill="none" stroke={RED} strokeWidth={12} />
            <text y={28} textAnchor="middle" fontFamily="B8" fontSize={78} fill={RED}>NO EFFECT</text>
          </g>
        )}
      </svg>
      <Meter from={0.15} to={0.1} />
    </AbsoluteFill>
  );
};

const Weird: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Slam words={['the', 'weird', 'part']} y={170} size={110} at={0} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {[...Array(35)].map((_, i) => {
          const c = i % 7, r = Math.floor(i / 7);
          return (
            <g key={i} transform={`translate(${200 + c * 110} ${420 + r * 70}) scale(${sp(f, 20 + i * 1.5, 14)})`}>
              <circle cx={0} cy={-14} r={14} fill={SKIN} stroke={INK} strokeWidth={3} />
              <rect x={-14} y={0} width={28} height={30} rx={10} fill={i < 18 ? PINK : SKY} stroke={INK} strokeWidth={3} />
            </g>
          );
        })}
        <g transform={`translate(330 1120) scale(${sp(f, 60)})`}>
          <path d="M -70 -130 L 70 -130 L 55 60 L -55 60 Z" fill="#ffffff22" stroke={INK} strokeWidth={8} />
          <path d="M -64 -60 L 64 -60 L 55 60 L -55 60 Z" fill={SKY} opacity={0.8} />
          <text y={10} textAnchor="middle" fontFamily="B8" fontSize={40} fill={INK}>0 g</text>
        </g>
      </svg>
      {f > 70 && <div style={{position: 'absolute', left: 180, top: 1210, ...lab(36, SKY)}}>no sugar at all</div>}
      <Mom x={790} y={820} s={0.7} at={140} />
      {f > 165 && <div style={{position: 'absolute', left: 480, top: 760, background: '#fff', borderRadius: 24, border: `5px solid ${INK}`, padding: '10px 20px', fontFamily: 'B8', fontSize: 36, color: INK, transform: `scale(${sp(f, 165)})`}}>"it's full of sugar!" 🤫</div>}
      <Meter from={0.1} to={0.1} />
    </AbsoluteFill>
  );
};

const Moms: React.FC = () => {
  const f = useCurrentFrame();
  const lean = interpolate(f, [40, 100], [0, -14], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 90, top: 400, right: 90, height: 720, border: `8px solid #fff`, borderRadius: 24}} />
      <div style={{position: 'absolute', left: 130, top: 430, ...lab(40, RED), opacity: Math.floor(f / 15) % 2 ? 1 : 0.3}}>● REC</div>
      <Kid x={360} y={700} s={1} mood="calm" at={0} color={PINK} />
      <Mom x={700 - lean * 10} y={640} s={1} at={0} lean={lean} />
      {f > 90 && <div style={{position: 'absolute', left: 520, top: 470, background: '#fff', borderRadius: 24, border: `5px solid ${INK}`, padding: '8px 18px', fontFamily: 'B8', fontSize: 38, color: INK, transform: `scale(${sp(f, 90)})`}}>"sit still!"</div>}
      {f > 20 && <Pill text="mom's rating: MORE HYPER" x={540} y={1210} at={20} bg={RED} size={46} />}
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', ...lab(60)}}>same drink. <span style={{color: YEL}}>different mom.</span></div>
      <Meter from={0.1} to={0.8} label="mom's view" />
    </AbsoluteFill>
  );
};

const Catch: React.FC = () => {
  const f = useCurrentFrame();
  const items: [string, string][] = [['👯', 'friends'], ['🎯', 'games'], ['📢', 'noise'], ['🌙', 'late night']];
  return (
    <AbsoluteFill>
      {f < 110 && <div style={{position: 'absolute', left: 100, right: 100, top: 220, textAlign: 'center', ...lab(46, '#ffffffcc'), whiteSpace: 'normal'}}>small effect in a few kids? <span style={{color: YEL}}>can't rule it out</span></div>}
      {f >= 110 && <div style={{position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', ...lab(68)}}>the real party fuel</div>}
      {items.map(([e, t], i) => f > 120 + i * 18 ? (
        <div key={t} style={{position: 'absolute', left: 120 + (i % 2) * 450, top: 480 + Math.floor(i / 2) * 340, width: 380, textAlign: 'center', transform: `scale(${sp(f, 120 + i * 18, 9)})`}}>
          <div style={{fontSize: 150}}>{e}</div>
          <div style={{...lab(52, YEL)}}>{t}</div>
        </div>
      ) : null)}
      <Huh mood="thinking" x={540} y={1150} h={180} at={20} />
      <Meter from={0.4} to={0.9} label="party" />
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const strike = interpolate(f, [5, 18], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', ...lab(64)}}>
        <span style={{position: 'relative'}}>sugar → wild<span style={{position: 'absolute', left: -10, right: -10, top: '50%', height: 12, background: RED, borderRadius: 6, transformOrigin: 'left', transform: `scaleX(${strike})`}} /></span>
      </div>
      {f > 25 && <div style={{position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center', ...lab(80, YEL), transform: `scale(${sp(f, 25)})`}}>party → wild</div>}
      <div style={{position: 'absolute', left: 0, top: 420, width: 1080, height: 1030, transform: 'scale(0.78)', transformOrigin: '50% 40%', opacity: f > 40 ? 1 : 0}}>
        <Sequence from={40}><CTA /></Sequence>
      </div>
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: PINK},
  party: {C: Party, hue: YEL},
  test: {C: Test, hue: TEAL},
  blind: {C: Blind, hue: PURPLE},
  result: {C: Result, hue: GREEN},
  review: {C: Review, hue: SKY},
  weird: {C: Weird, hue: PINK},
  moms: {C: Moms, hue: RED},
  catch: {C: Catch, hue: ORG},
  cta: {C: Outro, hue: PINK},
};
