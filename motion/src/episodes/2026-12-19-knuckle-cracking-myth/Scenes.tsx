import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'knuckle cracking myth';
export const segs = timing;

const SKIN = '#F2B98F', SKIN2 = '#D8956A', BONE = '#FFF1D0', FLUID = '#9FD8FF', PURPLE = '#9B7BFF', GREEN = '#3DBE7A';
const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const lab = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 5px 0 ${INK}`, whiteSpace: 'nowrap'});

/** Flat hand, palm facing viewer, wrist at (0,0) bottom; bend 0..1 curls the index finger. */
const Hand: React.FC<{bend?: number; skin?: string; flip?: boolean}> = ({bend = 0, skin = SKIN, flip}) => (
  <g transform={flip ? 'scale(-1 1)' : undefined}>
    <rect x={-120} y={-260} width={240} height={260} rx={70} fill={skin} stroke={INK} strokeWidth={10} />
    {/* thumb */}
    <rect x={-210} y={-250} width={70} height={170} rx={35} fill={skin} stroke={INK} strokeWidth={10} transform="rotate(-35 -150 -120)" />
    {[-90, -30, 30, 90].map((x, i) => {
      const len = [190, 220, 205, 160][i];
      const b = i === 0 ? bend : 0;
      return (
        <g key={x} transform={`translate(${x} -240)`}>
          <rect x={-27} y={-len * 0.5} width={54} height={len * 0.5 + 20} rx={27} fill={skin} stroke={INK} strokeWidth={9} />
          <g transform={`translate(0 ${-len * 0.5 + 10}) rotate(${-b * 95})`}>
            <rect x={-27} y={-len * 0.5} width={54} height={len * 0.5 + 10} rx={27} fill={skin} stroke={INK} strokeWidth={9} />
          </g>
          <circle cx={0} cy={-len * 0.5 + 10} r={8} fill={SKIN2} />
        </g>
      );
    })}
  </g>
);

/** Close-up of a finger joint: two bone ends in a capsule with fluid. gap 0..1, bubble 0..1 */
const Joint: React.FC<{gap: number; bubble: number}> = ({gap, bubble}) => {
  const g = 40 + gap * 70;
  return (
    <g>
      <rect x={-230} y={-g / 2 - 120} width={460} height={g + 240} rx={120} fill={FLUID} stroke={INK} strokeWidth={10} opacity={0.95} />
      <path d={`M -120 ${-g / 2 - 380} L 120 ${-g / 2 - 380} L 120 ${-g / 2 - 60} Q 0 ${-g / 2 + 10} -120 ${-g / 2 - 60} Z`} fill={BONE} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d={`M -120 ${g / 2 + 380} L 120 ${g / 2 + 380} L 120 ${g / 2 + 60} Q 0 ${g / 2 - 10} -120 ${g / 2 + 60} Z`} fill={BONE} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      {bubble > 0 && <circle cx={0} cy={0} r={10 + 70 * bubble} fill="#ffffffcc" stroke={INK} strokeWidth={7} />}
      {bubble > 0 && <circle cx={-20 - 20 * bubble} cy={-15 - 15 * bubble} r={8 + 10 * bubble} fill="#fff" />}
    </g>
  );
};

const Burst: React.FC<{x: number; y: number; at: number; text: string; color?: string}> = ({x, y, at, text, color = YEL}) => {
  const f = useCurrentFrame();
  const s = sp(f, at, 8);
  if (f < at) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s}) rotate(-8deg)`}}>
      <svg width={360} height={220} viewBox="-180 -110 360 220" style={{position: 'absolute', left: -180, top: -110}}>
        <path d="M -170 0 L -110 -40 L -130 -100 L -50 -60 L 0 -110 L 40 -60 L 120 -100 L 110 -30 L 175 0 L 110 35 L 130 100 L 40 60 L 0 110 L -50 65 L -130 100 L -110 40 Z" fill={color} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      </svg>
      <div style={{position: 'relative', fontFamily: 'B8', fontSize: 64, color: INK, transform: 'translate(-50%,-50%)', left: 0, top: 0, whiteSpace: 'nowrap'}}>{text}</div>
    </div>
  );
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const bend = 0.5 + 0.5 * Math.sin(f / 4);
  const strike = interpolate(f, [30, 44], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center'}}>
        <span style={{position: 'relative', display: 'inline-block', ...lab(140)}}>
          arthritis?
          <span style={{position: 'absolute', left: -20, right: -20, top: '48%', height: 22, borderRadius: 11, background: RED, transformOrigin: 'left', transform: `scaleX(${strike}) rotate(-4deg)`}} />
        </span>
      </div>
      {f > 46 && <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', ...lab(80, YEL), transform: `scale(${sp(f, 46, 8)})`}}>nope.</div>}
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(560 1380) scale(1.45) rotate(${Math.sin(f / 6) * 4})`}><Hand bend={bend} /></g>
      </svg>
      <Burst x={300} y={720} at={0} text="CRACK!" />
      {f > 14 && <Burst x={820} y={860} at={14} text="POP!" color={PINK} />}
    </AbsoluteFill>
  );
};

const Pop: React.FC = () => {
  const f = useCurrentFrame();
  const pull = interpolate(f, [60, 120], [0, 1], {...clamp, easing: ease});
  const bubble = interpolate(f, [125, 140], [0, 1], {...clamp, easing: ease});
  const needle = -60 + pull * -80;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', ...lab(64)}}>
        <span style={{position: 'relative'}}>bones grinding<span style={{position: 'absolute', left: -10, right: -10, top: '50%', height: 12, background: RED, borderRadius: 6, transformOrigin: 'left', transform: `scaleX(${interpolate(f, [20, 32], [0, 1], clamp)})`}} /></span>
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform="translate(400 820) scale(1.05)"><Joint gap={pull} bubble={bubble} /></g>
        {/* pull arrows */}
        <Arrow d="M 170 560 L 170 420" color={YEL} progress={interpolate(f, [55, 75], [0, 1], clamp)} w={16} />
        <Arrow d="M 170 1080 L 170 1220" color={YEL} progress={interpolate(f, [55, 75], [0, 1], clamp)} w={16} />
        {/* pressure gauge */}
        <g transform={`translate(860 640) scale(${sp(f, 30)})`}>
          <circle r={120} fill={CREAM} stroke={INK} strokeWidth={10} />
          <path d="M -90 40 A 100 100 0 1 1 90 40" fill="none" stroke={TEAL} strokeWidth={14} />
          <line x1={0} y1={0} x2={85 * Math.cos((needle * Math.PI) / 180)} y2={85 * Math.sin((needle * Math.PI) / 180)} stroke={RED} strokeWidth={10} strokeLinecap="round" />
          <circle r={14} fill={INK} />
          <text y={90} textAnchor="middle" fontFamily="B8" fontSize={32} fill={INK}>pressure</text>
        </g>
      </svg>
      {f > 125 && <Pill text="gas bubble forms!" x={540} y={1300} at={125} bg={SKY} color={INK} size={50} />}
      {f > 75 && <Pill text="pressure drops" x={860} y={830} at={75} bg={ORG} size={38} />}
      <Huh mood="curious" x={860} y={1000} h={200} at={20} />
    </AbsoluteFill>
  );
};

const Mri: React.FC = () => {
  const f = useCurrentFrame();
  const slide = interpolate(f, [0, 40], [-300, 0], {...clamp, easing: ease});
  const bubble = interpolate(f, [90, 105], [0, 1], {...clamp, easing: ease});
  const scan = (f * 9) % 360;
  return (
    <AbsoluteFill>
      <Pill text="2015" x={540} y={210} at={0} bg={PINK} size={60} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {/* MRI ring */}
        <g transform="translate(330 640)">
          <circle r={230} fill={CREAM} stroke={INK} strokeWidth={12} />
          <circle r={130} fill="#1E1A2E" stroke={INK} strokeWidth={10} />
          <circle r={180} fill="none" stroke={TEAL} strokeWidth={8} strokeDasharray="40 30" transform={`rotate(${scan})`} />
          <g transform={`translate(${slide} 0) rotate(90)`}><rect x={-30} y={-120} width={60} height={240} rx={30} fill={SKIN} stroke={INK} strokeWidth={8} /></g>
        </g>
        {/* screen */}
        <g transform={`translate(790 980) scale(${sp(f, 30)})`}>
          <rect x={-220} y={-260} width={440} height={400} rx={30} fill={INK} stroke="#fff" strokeWidth={8} />
          <g transform="translate(0 -60) scale(0.42)"><Joint gap={0.8} bubble={bubble} /></g>
          <rect x={-60} y={160} width={120} height={50} fill="#555" stroke={INK} strokeWidth={6} />
          <text x={0} y={-285} textAnchor="middle" fontFamily="B8" fontSize={40} fill="#fff" stroke={INK} strokeWidth={2}>live MRI</text>
        </g>
      </svg>
      {f > 100 && <div style={{position: 'absolute', left: 60, top: 1000, width: 460, ...lab(52, YEL), whiteSpace: 'normal', transform: `scale(${sp(f, 100)})`}}>crack = bubble <Marker at={110} color={PINK}>appearing</Marker></div>}
      {f > 150 && <div style={{position: 'absolute', left: 60, top: 1180, ...lab(46, '#ffffffaa')}}>not popping</div>}
    </AbsoluteFill>
  );
};

const Wait: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [20, 170], [0, 20], clamp);
  const bub = 1 - t / 20;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', ...lab(64)}}>crack again? <span style={{color: RED}}>not yet</span></div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform="translate(300 720)">
          <circle r={210} fill={CREAM} stroke={INK} strokeWidth={12} />
          <circle r={150} fill="none" stroke={YEL} strokeWidth={70} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - t / 60} transform="rotate(-90)" />
          <line x1={0} y1={0} x2={150 * Math.sin((t / 60) * 2 * Math.PI)} y2={-150 * Math.cos((t / 60) * 2 * Math.PI)} stroke={INK} strokeWidth={12} strokeLinecap="round" />
          <circle r={16} fill={INK} />
        </g>
        <g transform="translate(790 760) scale(0.75)"><Joint gap={0.3 + 0.5 * bub} bubble={Math.max(0.02, bub)} /></g>
        {[...Array(8)].map((_, i) => {
          const k = ((f + i * 13) % 60) / 60;
          return <circle key={i} cx={790 + Math.cos(i) * (60 + k * 150)} cy={760 + Math.sin(i * 1.7) * (40 + k * 120)} r={8} fill="#fff" opacity={(1 - k) * (t < 19 ? 1 : 0)} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 150, top: 980, width: 300, textAlign: 'center', ...lab(80, YEL)}}><Count to={20} at={20} len={150} /> min</div>
      {f > 120 && <Pill text="gas dissolves back" x={790} y={1180} at={120} bg={SKY} color={INK} size={44} />}
      <Huh mood="thinking" x={940} y={300} h={180} at={30} />
    </AbsoluteFill>
  );
};

const Evidence: React.FC<{n: number}> = ({n}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', right: 50, top: 300, background: CREAM, borderRadius: 20, border: `6px solid ${INK}`, boxShadow: `0 8px 0 ${INK}`, padding: '8px 20px', fontFamily: 'B8', fontSize: 38, color: INK, transform: `scale(${sp(f, 10)})`}}>
      evidence {n}/2 <span style={{color: GREEN}}>✓</span>
    </div>
  );
};

const Doctor: React.FC = () => {
  const f = useCurrentFrame();
  const crack = Math.max(0, Math.sin(f / 3));
  return (
    <AbsoluteFill>
      <Evidence n={1} />
      <div style={{position: 'absolute', left: 70, top: 180, ...lab(60)}}>one doctor's test</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform="translate(300 1050) scale(0.95)"><Hand bend={f < 150 ? crack : 0} /></g>
        <g transform="translate(780 1050) scale(0.95)"><Hand flip /></g>
      </svg>
      <div style={{position: 'absolute', left: 170, top: 1080, ...lab(44, ORG)}}>left: cracked</div>
      <div style={{position: 'absolute', left: 640, top: 1080, ...lab(44, TEAL)}}>right: never</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', ...lab(100, YEL)}}><Count to={50} at={10} len={110} /> years</div>
      {f > 140 && <Pill text="no arthritis ✓" x={300} y={1220} at={140} bg={GREEN} size={42} />}
      {f > 150 && <Pill text="no arthritis ✓" x={780} y={1220} at={150} bg={GREEN} size={42} />}
      {f > 190 && <div style={{position: 'absolute', left: 820, top: 440, fontSize: 130, transform: `scale(${sp(f, 190, 8)}) rotate(${Math.sin(f / 5) * 8}deg)`}}>🏆</div>}
      {f > 195 && <Pill text="Ig Nobel 2009" x={860} y={640} at={195} bg={PINK} size={40} />}
    </AbsoluteFill>
  );
};

const Study: React.FC = () => {
  const f = useCurrentFrame();
  const scanY = interpolate(f, [30, 130], [520, 1000], clamp);
  const grip = interpolate(f, [210, 260], [1, 0.78], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Evidence n={2} />
      <div style={{position: 'absolute', left: 70, top: 180, ...lab(60)}}><Count to={215} at={0} len={40} /> people</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {[...Array(215)].map((_, i) => {
          const c = i % 18, r = Math.floor(i / 18);
          const x = 130 + c * 46, y = 540 + r * 40;
          const isCracker = i % 5 === 0;
          const seen = y < scanY;
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${sp(f, i * 0.12, 14)})`}>
              <rect x={-14} y={-16} width={28} height={30} rx={10} fill={seen ? (isCracker ? ORG : '#cfd8e8') : '#ffffff33'} stroke={INK} strokeWidth={3} />
            </g>
          );
        })}
        <rect x={100} y={scanY - 6} width={860} height={12} rx={6} fill={TEAL} opacity={f < 135 ? 1 : 0} />
      </svg>
      {f > 140 && <Pill text="crackers: no extra arthritis" x={540} y={1090} at={140} bg={GREEN} size={46} />}
      {f > 200 && (
        <div style={{position: 'absolute', left: 140, right: 140, top: 1170, transform: `scale(${sp(f, 200)})`}}>
          <div style={{...lab(40, YEL), textAlign: 'center'}}>the catch: weaker grip? (another study)</div>
          <div style={{marginTop: 14, height: 44, borderRadius: 22, background: '#ffffff22', border: `5px solid ${INK}`}}>
            <div style={{width: `${grip * 100}%`, height: '100%', borderRadius: 18, background: RED}} />
          </div>
        </div>
      )}
      <Huh mood="shocked" x={950} y={420} h={160} at={150} />
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', ...lab(70)}}>cracking ≠ <span style={{color: YEL}}>arthritis</span></div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(200 1400) scale(0.5) rotate(12)`}><Hand bend={0.5 + 0.5 * Math.sin(f / 4)} /></g>
      </svg>
      <div style={{position: 'absolute', left: 0, top: 380, width: 1080, height: 1030, transform: 'scale(0.8)', transformOrigin: '50% 30%'}}>
        <Sequence from={0}><CTA /></Sequence>
      </div>
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: RED},
  pop: {C: Pop, hue: SKY},
  mri: {C: Mri, hue: TEAL},
  wait: {C: Wait, hue: YEL},
  doctor: {C: Doctor, hue: ORG},
  study: {C: Study, hue: GREEN},
  cta: {C: Outro, hue: PINK},
};
