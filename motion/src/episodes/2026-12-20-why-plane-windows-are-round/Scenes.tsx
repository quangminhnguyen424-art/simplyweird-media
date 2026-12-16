import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = "why plane windows are round";
export const segs = timing;

const METAL = '#D9E2EC', METAL2 = '#A9B7C6', GREEN = '#3DBE7A', SKIN = '#E8B38E', NAVY = '#2B3A67', WATER = '#3E8FD8', PAPER = '#FFFDF5';
const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const lab = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 5px 0 ${INK}`, whiteSpace: 'nowrap'});

/** Stress meter pinned top-right in every scene: animates from `from` to `to` (0..1). */
const Meter: React.FC<{from: number; to: number}> = ({from, to}) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [10, 40], [from, to], {...clamp, easing: ease}) + (to > 0.7 ? Math.sin(f * 1.3) * 0.015 : 0);
  const a = (-120 + 240 * v) * Math.PI / 180;
  return (
    <svg width={190} height={150} style={{position: 'absolute', right: 20, top: 40, transform: 'scale(0.8)', transformOrigin: '100% 0%'}}>
      <g transform="translate(95 105)">
        <path d="M -78 32 A 84 84 0 1 1 78 32" fill={CREAM} stroke={INK} strokeWidth={7} />
        <path d="M 42 -62 A 75 75 0 0 1 74 20" fill="none" stroke={RED} strokeWidth={12} />
        <line x1={0} y1={0} x2={62 * Math.sin(a)} y2={-62 * Math.cos(a)} stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <circle r={10} fill={INK} />
        <text y={36} textAnchor="middle" fontFamily="B8" fontSize={22} fill={INK}>stress</text>
      </g>
    </svg>
  );
};

/** Side-view Comet, nose right, center (0,0), ~900 wide at s=1. square: window shape. crack 0..1 */
const Plane: React.FC<{square?: boolean; crack?: number; split?: number}> = ({square = true, crack = 0, split = 0}) => (
  <g>
    <path d="M -380 30 L -470 -150 L -400 -150 L -300 -20 Z" fill={METAL2} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <g transform={`translate(${-split * 40} ${split * 30}) rotate(${-split * 8})`}>
      <path d="M -440 -50 Q -440 -70 -400 -70 L 60 -70 L 60 70 L -400 70 Q -440 70 -440 50 Z" fill={METAL} stroke={INK} strokeWidth={9} />
      {[...Array(7)].map((_, i) => <rect key={i} x={-360 + i * 58} y={-34} width={36} height={36} rx={square ? 4 : 18} fill={SKY} stroke={INK} strokeWidth={5} />)}
    </g>
    <g transform={`translate(${split * 40} ${split * 50}) rotate(${split * 10})`}>
      <path d="M 60 -70 L 330 -70 Q 470 -60 480 0 Q 470 60 330 70 L 60 70 Z" fill={METAL} stroke={INK} strokeWidth={9} />
      {[...Array(4)].map((_, i) => <rect key={i} x={86 + i * 58} y={-34} width={36} height={36} rx={square ? 4 : 18} fill={SKY} stroke={INK} strokeWidth={5} />)}
      <path d="M 410 -40 L 455 -30 L 455 -10 L 400 -14 Z" fill={NAVY} stroke={INK} strokeWidth={4} />
    </g>
    <path d="M -120 40 L -10 40 L -150 170 L -230 170 Z" fill={METAL2} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {crack > 0 && <path d={`M 56 -34 L ${56 + 10 * crack} ${-34 - 20 * crack} L ${50 + 4 * crack} ${-34 - 36 * crack}`} fill="none" stroke={RED} strokeWidth={7} strokeLinecap="round" />}
  </g>
);

/** Simple person bust. tie = boss. */
const Person: React.FC<{x: number; y: number; s?: number; boss?: boolean; at?: number; talk?: boolean}> = ({x, y, s = 1, boss, at = 0, talk}) => {
  const f = useCurrentFrame();
  const p = sp(f, at);
  const mouth = talk ? 6 + 6 * Math.abs(Math.sin(f / 3)) : 4;
  return (
    <svg width={300 * s} height={380 * s} viewBox="0 0 300 380" style={{position: 'absolute', left: x - 150 * s, top: y + (1 - p) * 80, opacity: Math.min(1, p * 1.5), overflow: 'visible'}}>
      <rect x={50} y={200} width={200} height={180} rx={70} fill={boss ? NAVY : TEAL} stroke={INK} strokeWidth={9} />
      {boss && <path d="M 150 210 L 135 260 L 150 330 L 165 260 Z" fill={RED} stroke={INK} strokeWidth={5} />}
      <circle cx={150} cy={130} r={85} fill={SKIN} stroke={INK} strokeWidth={9} />
      <path d={boss ? 'M 70 110 Q 80 40 150 40 Q 220 40 230 110 Q 200 80 150 78 Q 100 80 70 110 Z' : 'M 66 120 Q 60 36 150 36 Q 240 36 234 120 Q 210 70 150 70 Q 90 70 66 120 Z'} fill={boss ? '#999' : '#4A3426'} stroke={INK} strokeWidth={8} />
      <circle cx={118} cy={132} r={10} fill={INK} /><circle cx={182} cy={132} r={10} fill={INK} />
      {boss && <><line x1={100} y1={108} x2={135} y2={118} stroke={INK} strokeWidth={8} /><line x1={200} y1={108} x2={165} y2={118} stroke={INK} strokeWidth={8} /></>}
      <ellipse cx={150} cy={178} rx={18} ry={mouth} fill={INK} />
    </svg>
  );
};

const Bubble: React.FC<{text: string; x: number; y: number; at: number; w?: number}> = ({text, x, y, at, w = 520}) => {
  const f = useCurrentFrame();
  return f < at ? null : (
    <div style={{position: 'absolute', left: x, top: y, width: w, background: '#fff', color: INK, borderRadius: 30, border: `6px solid ${INK}`, boxShadow: `0 8px 0 ${INK}`, padding: '16px 24px', fontFamily: 'B8', fontSize: 44, textAlign: 'center', transform: `scale(${sp(f, at, 10)})`, transformOrigin: '10% 100%'}}>{text}</div>
  );
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const split = interpolate(f, [30, 70], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Slam words={['square', 'windows?']} y={190} size={120} at={-30} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(${540 + Math.sin(f / 8) * 10} 840) scale(1.05) rotate(${-4 + split * 6})`}><Plane crack={Math.min(1, f / 25)} split={split} /></g>
        {split > 0.2 && [...Array(8)].map((_, i) => <rect key={i} x={540 + Math.cos(i) * 260 * split} y={840 + Math.sin(i * 2) * 220 * split} width={18} height={10} fill={METAL2} stroke={INK} strokeWidth={3} transform={`rotate(${i * 40 + f * 6} ${540 + Math.cos(i) * 260 * split} ${840 + Math.sin(i * 2) * 220 * split})`} />)}
      </svg>
      <Meter from={0.85} to={1} />
    </AbsoluteFill>
  );
};

const Real: React.FC = () => {
  const f = useCurrentFrame();
  const morph = interpolate(f, [70, 110], [4, 60], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Pill text="this really happened" x={540} y={230} at={0} bg={RED} size={52} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform="translate(540 820)">
          <rect x={-260} y={-330} width={520} height={660} rx={60} fill={METAL} stroke={INK} strokeWidth={12} />
          <rect x={-170} y={-240} width={340} height={480} rx={morph * 2.6} fill={SKY} stroke={INK} strokeWidth={12} />
          <path d="M -120 120 Q -40 60 40 110 Q 100 150 160 100" fill="none" stroke="#fff" strokeWidth={14} opacity={0.6} />
        </g>
      </svg>
      {f > 110 && <Pill text="every window today" x={540} y={1260} at={110} bg={TEAL} size={50} />}
      <Meter from={1} to={0.2} />
    </AbsoluteFill>
  );
};

const Role: React.FC = () => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [70, 200], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 60, top: 190, ...lab(90, YEL), transform: `scale(${sp(f, 0)})`}}>1949</div>
      <div style={{position: 'absolute', left: 60, top: 300, ...lab(52)}}>you: new engineer</div>
      <Person x={250} y={760} s={0.9} at={20} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform="translate(720 620)">
          <rect x={-260} y={-170} width={520} height={340} rx={10} fill="#2E5FA8" stroke={INK} strokeWidth={8} />
          <g transform="scale(0.5)" opacity={0.9}>
            <path d="M -440 -50 L 470 -50 Q 500 0 470 50 L -440 50 Z" fill="none" stroke="#fff" strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
          </g>
          <text y={140} textAnchor="middle" fontFamily="B8" fontSize={36} fill="#fff">COMET</text>
        </g>
      </svg>
      <Person x={860} y={930} s={0.75} boss at={150} talk={f > 170} />
      <Bubble text="higher and faster than anyone!" x={300} y={1180} at={175} w={560} />
      <Meter from={0.2} to={0.3} />
    </AbsoluteFill>
  );
};

const Pump: React.FC = () => {
  const f = useCurrentFrame();
  const cyc = (Math.sin(f / 18 - 1.5) + 1) / 2;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 60, top: 200, ...lab(78, YEL)}}><Count to={35000} at={0} len={50} /> ft</div>
      <div style={{position: 'absolute', left: 60, top: 300, ...lab(44)}}>air too thin to breathe</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(540 860) scale(${1 + 0.06 * cyc}, ${1 + 0.18 * cyc})`}><Plane /></g>
        {[...Array(6)].map((_, i) => {
          const a = (i / 6) * Math.PI * 2;
          const r = 230 + 40 * cyc;
          return <Arrow key={i} d={`M ${540 + Math.cos(a) * 120} ${860 + Math.sin(a) * 60} L ${540 + Math.cos(a) * r * 1.6} ${860 + Math.sin(a) * r * 0.9}`} color={PINK} progress={cyc} w={10} />;
        })}
      </svg>
      {f > 90 && <Pill text="pump up, let down, every flight" x={540} y={1250} at={90} bg={PINK} size={44} />}
      <Huh mood="curious" x={140} y={1050} h={170} at={60} />
      <Meter from={0.3} to={0.45} />
    </AbsoluteFill>
  );
};

const View: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', ...lab(70)}}>big, <Marker at={20}>almost square</Marker></div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(${interpolate(f, [0, 260], [500, 600], clamp)} 820) scale(1.1)`}><Plane /></g>
      </svg>
      {f > 70 && <div style={{position: 'absolute', left: 120, top: 1040, fontSize: 90, transform: `scale(${sp(f, 70)})`}}>😍</div>}
      {f > 78 && <div style={{position: 'absolute', left: 260, top: 1050, fontSize: 80, transform: `scale(${sp(f, 78)})`}}>📸</div>}
      {f > 150 && <Pill text="1952: first jet passengers" x={600} y={1270} at={150} bg={TEAL} size={46} />}
      <Meter from={0.45} to={0.55} />
    </AbsoluteFill>
  );
};

const Elba: React.FC = () => {
  const f = useCurrentFrame();
  const split = interpolate(f, [95, 130], [0, 1], {...clamp, easing: ease});
  const fall = interpolate(f, [130, 240], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 60, top: 190, ...lab(64, YEL)}}>January 1954</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <rect x={0} y={1150} width={1080} height={270} fill={WATER} />
        <path d="M 680 1150 Q 760 1060 840 1150 Z" fill={GREEN} stroke={INK} strokeWidth={6} />
        <g transform={`translate(520 ${700 + fall * 300}) scale(0.95) rotate(${fall * 20})`} opacity={1 - fall * 0.5}><Plane crack={Math.min(1, f / 90)} split={split} /></g>
      </svg>
      <div style={{position: 'absolute', left: 700, top: 1180, ...lab(40)}}>Elba</div>
      {f > 150 && <Pill text="35 people lost" x={300} y={1260} at={150} bg={RED} size={46} />}
      <Meter from={0.55} to={0.85} />
    </AbsoluteFill>
  );
};

const Boss: React.FC = () => {
  const f = useCurrentFrame();
  const days = Math.min(16, Math.floor(interpolate(f, [120, 200], [0, 16], clamp)));
  return (
    <AbsoluteFill>
      <Person x={300} y={330} s={1} boss at={0} talk={f < 90} />
      <Bubble text="probably a fire. fly again!" x={470} y={330} at={10} w={520} />
      <div style={{position: 'absolute', left: 520, top: 640, background: CREAM, borderRadius: 24, border: `6px solid ${INK}`, boxShadow: `0 8px 0 ${INK}`, padding: '10px 30px', textAlign: 'center', transform: `scale(${sp(f, 110)})`}}>
        <div style={{fontFamily: 'B8', fontSize: 34, color: '#777'}}>days back in the air</div>
        <div style={{fontFamily: 'B8', fontSize: 120, color: days >= 16 ? RED : INK}}>{days}</div>
      </div>
      {f > 210 && <Pill text="April 1954: Naples" x={540} y={1150} at={210} bg={RED} size={56} />}
      {f > 215 && <Pill text="second Comet lost" x={540} y={1270} at={215} bg={INK} size={44} />}
      <Meter from={0.85} to={0.95} />
    </AbsoluteFill>
  );
};

const Tank: React.FC = () => {
  const f = useCurrentFrame();
  const sink = interpolate(f, [20, 60], [-400, 0], {...clamp, easing: ease});
  const cyc = (Math.sin(f / 6) + 1) / 2;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', ...lab(64)}}>a whole plane in a tank</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <rect x={70} y={560} width={940} height={640} rx={20} fill="#ffffff10" stroke={INK} strokeWidth={10} />
        <rect x={80} y={650} width={920} height={540} fill={WATER} opacity={0.75} />
        <g transform={`translate(540 ${880 + sink}) scale(${0.95 + 0.03 * cyc}, ${0.95 + 0.08 * cyc})`}><Plane /></g>
        {[...Array(6)].map((_, i) => <circle key={i} cx={200 + i * 140} cy={1150 - ((f * 4 + i * 60) % 450)} r={10} fill="#fff" opacity={0.6} />)}
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center', ...lab(60, YEL)}}>flights: <Count to={1800} at={60} len={160} /></div>
      <Meter from={0.6} to={0.75} />
    </AbsoluteFill>
  );
};

const Crack: React.FC = () => {
  const f = useCurrentFrame();
  const crack = interpolate(f, [90, 120], [0, 1], {...clamp, easing: ease});
  const z = interpolate(f, [0, 80], [1, 2.6], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(540 820) scale(${z}) translate(-150 0)`}>
          <rect x={-200} y={-150} width={400} height={300} fill={METAL} stroke={INK} strokeWidth={6} />
          <rect x={-70} y={-70} width={140} height={140} rx={8} fill={SKY} stroke={INK} strokeWidth={6} />
          <path d={`M 70 -70 L ${70 + 30 * crack} ${-70 - 40 * crack} L ${85 + 20 * crack} ${-70 - 80 * crack} L ${110 + 40 * crack} ${-70 - 90 * crack}`} fill="none" stroke={RED} strokeWidth={6} strokeLinecap="round" />
          {crack > 0.9 && <circle cx={70} cy={-70} r={18 + 6 * Math.sin(f / 3)} fill="none" stroke={YEL} strokeWidth={5} />}
        </g>
      </svg>
      {f > 120 && <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', ...lab(80, YEL), transform: `scale(${sp(f, 120, 8)})`}}>the corner.</div>}
      <Meter from={0.75} to={1} />
    </AbsoluteFill>
  );
};

const Paper: React.FC = () => {
  const f = useCurrentFrame();
  const pull1 = interpolate(f, [30, 80], [0, 1], {...clamp, easing: ease});
  const pull2 = interpolate(f, [110, 160], [0, 1], {...clamp, easing: ease});
  const sheet = (x: number, pull: number, round: boolean) => (
    <g transform={`translate(${x} 820)`}>
      <g transform={`translate(${-pull * 20} 0)`}>
        <path d={`M -170 -300 L 0 -300 L 0 ${round ? -40 : -10} ${round ? '' : 'L -30 0 L 0 10'} L 0 300 L -170 300 Z`} fill={PAPER} stroke={INK} strokeWidth={6} />
      </g>
      <g transform={`translate(${pull * (round ? 6 : 40)} 0) rotate(${round ? 0 : pull * 6})`}>
        <path d={`M 0 -300 L 170 -300 L 170 300 L 0 300 L 0 ${round ? 40 : 10} ${round ? '' : 'L -30 0 L 0 -10'} Z`} fill={PAPER} stroke={INK} strokeWidth={6} />
      </g>
      {round && <circle cx={0} cy={0} r={40} fill={'#1E1A2E'} stroke={INK} strokeWidth={6} />}
      {!round && pull > 0.5 && <path d={`M -30 0 L -60 ${-40 * pull} L -90 ${-80 * pull} L -110 ${-150 * pull}`} fill="none" stroke={RED} strokeWidth={8} />}
    </g>
  );
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', ...lab(64)}}>try it with paper</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {sheet(290, pull1, false)}
        {f > 100 && sheet(790, pull2, true)}
      </svg>
      {f > 70 && <Pill text="sharp notch: rips" x={290} y={1210} at={70} bg={RED} size={42} />}
      {f > 160 && <Pill text="round hole: holds" x={790} y={1210} at={160} bg={GREEN} size={42} />}
      <Meter from={1} to={0.6} />
    </AbsoluteFill>
  );
};

const Answer: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [100, 150], [0, 1], {...clamp, easing: ease});
  const lines = (round: boolean, x: number) => [...Array(7)].map((_, i) => {
    const y = 560 + i * 60;
    const pinch = round ? 0 : Math.max(0, 1 - Math.abs(i - 1) / 1.5);
    return <path key={i} d={`M ${x - 200} ${y} Q ${x} ${y - (round ? (i - 3) * 10 : 0) - pinch * 60} ${x + 200} ${y}`} fill="none" stroke={round ? GREEN : i < 3 ? RED : '#ffffff66'} strokeWidth={round ? 6 : 6 + pinch * 8} />;
  });
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g opacity={1 - t * 0.7}>{lines(false, 540)}<rect x={460} y={680} width={160} height={160} fill="#1E1A2E" stroke={INK} strokeWidth={8} /></g>
        <g opacity={t}>{lines(true, 540)}<rect x={460} y={680} width={160} height={160} rx={80} fill="#1E1A2E" stroke={INK} strokeWidth={8} /></g>
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', ...lab(64)}}>{t < 0.5 ? <span>corner = <span style={{color: RED}}>stress pile-up</span></span> : <span>curve = <span style={{color: GREEN}}>spread out</span></span>}</div>
      {f > 170 && <Pill text="every jet since: rounded" x={540} y={1180} at={170} bg={TEAL} size={50} />}
      <Huh mood="laughing" x={900} y={1000} h={170} at={170} />
      <Meter from={0.6} to={0.15} />
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const strike = interpolate(f, [40, 55], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', ...lab(60)}}>
        <span style={{position: 'relative'}}>thicker metal<span style={{position: 'absolute', left: -10, right: -10, top: '50%', height: 12, background: RED, borderRadius: 6, transformOrigin: 'left', transform: `scaleX(${strike})`}} /></span>
      </div>
      {f > 60 && <div style={{position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center', ...lab(80, YEL), transform: `scale(${sp(f, 60)})`}}>no corners.</div>}
      <div style={{position: 'absolute', left: 0, top: 420, width: 1080, height: 1030, transform: 'scale(0.78)', transformOrigin: '50% 40%', opacity: f > 90 ? 1 : 0}}>
        <Sequence from={90}><CTA /></Sequence>
      </div>
      <Meter from={0.15} to={0.1} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: RED},
  real: {C: Real, hue: SKY},
  role: {C: Role, hue: TEAL},
  pump: {C: Pump, hue: PINK},
  view: {C: View, hue: SKY},
  elba: {C: Elba, hue: RED},
  boss: {C: Boss, hue: ORG},
  tank: {C: Tank, hue: SKY},
  crack: {C: Crack, hue: RED},
  paper: {C: Paper, hue: YEL},
  answer: {C: Answer, hue: GREEN},
  cta: {C: Outro, hue: PINK},
};
