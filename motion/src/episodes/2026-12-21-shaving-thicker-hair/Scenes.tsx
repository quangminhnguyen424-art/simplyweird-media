import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Pill, Huh, Count, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'shaving myth';
export const segs = timing;

const SKIN = '#F2B98F', SKIN2 = '#D8956A', HAIR = '#3A2618', HAIRL = '#8A6A4A', STEEL = '#C9D3E0', GREEN = '#3DBE7A', FAT = '#FFE3A8';
const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const lab = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 5px 0 ${INK}`, whiteSpace: 'nowrap'});

/** One hair seen from the side: root at (0,0), grows up. cut = height where it's chopped (null = full taper). */
const Strand: React.FC<{h: number; w?: number; cut?: number | null; color?: string; tipColor?: string}> = ({h, w = 46, cut = null, color = HAIR, tipColor}) => {
  if (cut == null) {
    return (
      <g>
        <defs>
          <linearGradient id={`g${h}${w}`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor={color} /><stop offset="1" stopColor={tipColor || color} />
          </linearGradient>
        </defs>
        <path d={`M ${-w / 2} 0 L ${-w / 2} ${-h * 0.55} Q ${-w / 2} ${-h * 0.85} 0 ${-h} Q ${w / 2} ${-h * 0.85} ${w / 2} ${-h * 0.55} L ${w / 2} 0 Z`} fill={`url(#g${h}${w})`} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      </g>
    );
  }
  return <rect x={-w / 2} y={-cut} width={w} height={cut} fill={color} stroke={INK} strokeWidth={8} />;
};

const Razor: React.FC = () => (
  <g>
    <rect x={-20} y={-20} width={40} height={300} rx={18} fill={TEAL} stroke={INK} strokeWidth={8} />
    <rect x={-110} y={-70} width={220} height={60} rx={14} fill={STEEL} stroke={INK} strokeWidth={8} />
    <line x1={-100} y1={-20} x2={100} y2={-20} stroke="#fff" strokeWidth={6} />
  </g>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const rx = interpolate(f, [10, 40], [-200, 1300], {...clamp, easing: ease});
  const cut = f > 25;
  const strike = interpolate(f, [55, 70], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center'}}>
        <span style={{position: 'relative', display: 'inline-block', ...lab(170, YEL)}}>
          THICKER?
          <span style={{position: 'absolute', left: -20, right: -20, top: '46%', height: 26, borderRadius: 13, background: RED, transformOrigin: 'left', transform: `scaleX(${strike}) rotate(-4deg)`}} />
        </span>
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <rect x={0} y={1150} width={1080} height={270} fill={SKIN} stroke={INK} strokeWidth={10} />
        {[...Array(7)].map((_, i) => (
          <g key={i} transform={`translate(${160 + i * 125} 1150)`}><Strand h={cut ? 70 : 520 - (i % 3) * 60} w={42} cut={cut ? 70 : null} /></g>
        ))}
        {cut && [...Array(7)].map((_, i) => {
          const t = f - 25;
          return <g key={i} transform={`translate(${160 + i * 125 + t * 6} ${1080 - 300 + t * t * 0.6}) rotate(${t * 6})`} opacity={Math.max(0, 1 - t / 40)}><Strand h={400} w={42} /></g>;
        })}
        <g transform={`translate(${rx} 1090) rotate(-90)`}><Razor /></g>
      </svg>
      {f > 60 && <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', ...lab(110, '#fff'), transform: `scale(${sp(f, 60, 8)})`}}>nope.</div>}
    </AbsoluteFill>
  );
};

const Pencil: React.FC = () => {
  const f = useCurrentFrame();
  const chop = 85;
  const fall = Math.max(0, f - chop);
  const touch = interpolate(f, [190, 215], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', ...lab(70)}}>a hair is shaped like a ✏️</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {/* pencil for comparison */}
        <g transform={`translate(260 ${1250}) scale(${sp(f, 0)})`}>
          <rect x={-40} y={-620} width={80} height={520} fill={YEL} stroke={INK} strokeWidth={8} />
          <path d="M -40 -620 L 0 -760 L 40 -620 Z" fill={FAT} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <path d="M -14 -715 L 0 -760 L 14 -715 Z" fill={INK} />
          <rect x={-40} y={-110} width={80} height={60} fill={PINK} stroke={INK} strokeWidth={8} />
        </g>
        {/* the hair */}
        <rect x={500} y={1250} width={500} height={170} fill={SKIN} stroke={INK} strokeWidth={10} />
        <g transform="translate(750 1250)"><Strand h={f < chop ? 720 : 300} w={90} cut={f < chop ? null : 300} /></g>
        {f >= chop && (
          <g transform={`translate(${750 + fall * 5} ${950 - 420 + fall * fall * 0.35}) rotate(${fall * 4})`} opacity={Math.max(0, 1 - fall / 50)}>
            <path d="M -45 420 L -45 240 Q -45 70 0 0 Q 45 70 45 240 L 45 420 Z" fill={HAIR} stroke={INK} strokeWidth={8} />
          </g>
        )}
        <g transform={`translate(${interpolate(f, [55, 105], [1300, -300], {...clamp, easing: ease})} 950) rotate(-90)`}><Razor /></g>
        {/* finger touching the blunt end */}
        {f > 185 && (
          <g transform={`translate(750 ${560 + (1 - touch) * -400})`}>
            <rect x={-60} y={-400} width={120} height={400} rx={60} fill={SKIN} stroke={INK} strokeWidth={9} />
            <ellipse cx={0} cy={-40} rx={36} ry={26} fill="#fff6" />
          </g>
        )}
      </svg>
      {f > 100 && <Pill text="flat blunt end" x={750} y={830} at={100} bg={ORG} size={48} />}
      {f > 215 && <div style={{position: 'absolute', left: 560, top: 380, ...lab(90, RED), transform: `scale(${sp(f, 215, 7)}) rotate(-8deg)`}}>rough!</div>}
      {f < 85 && <Pill text="thin tip" x={750} y={420} at={20} bg={SKY} color={INK} size={44} />}
    </AbsoluteFill>
  );
};

const Dark: React.FC = () => {
  const f = useCurrentFrame();
  const rot = f * 1.5;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', ...lab(70)}}>why it looks <span style={{color: YEL}}>darker</span></div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(840 420) rotate(${rot}) scale(${sp(f, 0)})`}>
          {[...Array(10)].map((_, i) => <rect key={i} x={-10} y={-150} width={20} height={50} rx={10} fill={YEL} transform={`rotate(${i * 36})`} />)}
          <circle r={85} fill={YEL} stroke={INK} strokeWidth={8} />
        </g>
        <rect x={0} y={1180} width={1080} height={240} fill={SKIN} stroke={INK} strokeWidth={10} />
        <g transform="translate(300 1180)"><Strand h={720} w={80} color={HAIR} tipColor="#D9B98A" /></g>
        <g transform="translate(760 1180)"><Strand h={150} w={80} cut={150} /></g>
        {/* sun rays on the old hair */}
        {[0, 1, 2].map((i) => {
          const k = ((f + i * 15) % 45) / 45;
          return <line key={i} x1={760 - k * 400} y1={480 + k * 100} x2={780 - k * 400 - 40} y2={500 + k * 100 + 20} stroke={YEL} strokeWidth={10} strokeLinecap="round" opacity={1 - k} />;
        })}
      </svg>
      <Pill text="old hair: sun-bleached tip" x={300} y={1330} at={10} bg={CREAM} color={INK} size={38} />
      {f > 40 && <Pill text="new stubble: not yet" x={760} y={1080} at={40} bg={INK} color="#fff" size={40} />}
    </AbsoluteFill>
  );
};

const Face: React.FC<{shaved: number; i: number}> = ({shaved, i}) => (
  <g>
    <circle r={80} fill={SKIN} stroke={INK} strokeWidth={8} />
    <path d="M -80 -10 Q -80 -95 0 -92 Q 80 -95 80 -10 Q 50 -60 0 -55 Q -50 -60 -80 -10 Z" fill={HAIR} stroke={INK} strokeWidth={6} />
    <circle cx={-26} cy={-6} r={8} fill={INK} /><circle cx={26} cy={-6} r={8} fill={INK} />
    {/* beard: left half shaved */}
    <path d="M -70 20 Q -60 90 0 96 Q 60 90 70 20 Q 40 60 0 58 Q -40 60 -70 20 Z" fill={HAIR} opacity={0.85} />
    <path d="M -70 20 Q -60 90 0 96 L 0 58 Q -40 60 -70 20 Z" fill={SKIN2} opacity={shaved} />
    <path d="M -18 40 Q 0 52 18 40" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
  </g>
);

const Test: React.FC = () => {
  const f = useCurrentFrame();
  const shaved = interpolate(f, [70, 110], [0, 1], clamp);
  const bars = interpolate(f, [190, 240], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Pill text="1928" x={540} y={210} at={0} bg={PINK} size={70} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${170 + i * 247} 520) scale(${sp(f, 10 + i * 6)})`}><Face shaved={shaved} i={i} /></g>
        ))}
        {[{t: 'same razors', y: 0, at: 80}, {t: 'same soap', y: 1, at: 110}, {t: 'same water', y: 2, at: 140}].map((x) =>
          f > x.at ? <g key={x.t} transform={`translate(540 ${700 + x.y * 70}) scale(${sp(f, x.at)})`}><text textAnchor="middle" fontFamily="B8" fontSize={50} fill={CREAM} stroke={INK} strokeWidth={3} paintOrder="stroke">✓ {x.t}</text></g> : null
        )}
        {/* growth bars */}
        {f > 185 && (
          <g transform="translate(0 0)">
            <text x={540} y={960} textAnchor="middle" fontFamily="B8" fontSize={44} fill="#fff">beard growth rate</text>
            <rect x={200} y={1000} width={600 * bars} height={70} rx={20} fill={SKY} stroke={INK} strokeWidth={7} />
            <text x={180} y={1050} textAnchor="end" fontFamily="B8" fontSize={36} fill="#fff">before</text>
            <rect x={200} y={1100} width={600 * bars} height={70} rx={20} fill={ORG} stroke={INK} strokeWidth={7} />
            <text x={180} y={1150} textAnchor="end" fontFamily="B8" fontSize={36} fill="#fff">shaved</text>
          </g>
        )}
      </svg>
      {f > 240 && <div style={{position: 'absolute', left: 0, right: 0, top: 1220, textAlign: 'center', ...lab(80, YEL), transform: `scale(${sp(f, 240, 8)})`}}>no faster. at all.</div>}
    </AbsoluteFill>
  );
};

const Leg: React.FC<{hairy: boolean; f: number}> = ({hairy, f}) => (
  <g>
    <path d="M -70 -520 L 70 -520 L 60 -60 Q 60 0 120 10 L 150 40 L -60 40 L -60 -60 Z" fill={SKIN} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    {hairy && [...Array(18)].map((_, i) => {
      const y = -480 + (i % 9) * 48, x = i < 9 ? -60 : 55;
      return <line key={i} x1={x} y1={y} x2={x + (i < 9 ? -22 : 22)} y2={y - 14 + Math.sin(f / 6 + i) * 3} stroke={HAIR} strokeWidth={5} strokeLinecap="round" />;
    })}
  </g>
);

const Legs: React.FC = () => {
  const f = useCurrentFrame();
  const m = interpolate(f, [170, 260], [0, 1], {...clamp, easing: ease});
  const weeks = Math.floor(interpolate(f, [60, 150], [0, 16], clamp));
  return (
    <AbsoluteFill>
      <Pill text="1970" x={540} y={210} at={0} bg={PINK} size={70} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center', ...lab(56)}}>5 men · shave <Marker at={40}>one leg only</Marker></div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform="translate(330 1000)"><Leg hairy={false} f={f} /></g>
        <g transform="translate(700 1000) scale(-1 1)"><Leg hairy f={f} /></g>
        <g transform={`translate(${280 + Math.sin(f / 3) * 40} ${700 + Math.cos(f / 5) * 80}) rotate(-30) scale(0.6)`} opacity={f < 160 ? 1 : 0}><Razor /></g>
      </svg>
      <div style={{position: 'absolute', left: 230, top: 1050, ...lab(44, TEAL)}}>shaved</div>
      <div style={{position: 'absolute', left: 620, top: 1050, ...lab(44, ORG)}}>never</div>
      <div style={{position: 'absolute', right: 60, top: 420, ...lab(56, YEL)}}>week {weeks}</div>
      {f > 165 && (
        <div style={{position: 'absolute', left: 120, right: 120, top: 1130, transform: `scale(${sp(f, 165)})`}}>
          {['thickness', 'roughness', 'speed'].map((t, i) => (
            <div key={t} style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 10, opacity: f > 170 + i * 25 ? 1 : 0.2}}>
              <div style={{...lab(56), width: 340}}>{t}</div>
              <div style={{...lab(60, GREEN)}}>= same</div>
            </div>
          ))}
        </div>
      )}
      {m > 0.99 && <Huh mood="shocked" x={940} y={760} h={170} at={262} />}
    </AbsoluteFill>
  );
};

const Root: React.FC = () => {
  const f = useCurrentFrame();
  const rz = interpolate(f, [70, 130], [-300, 1300], clamp);
  const zoom = interpolate(f, [0, 60], [0.8, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', ...lab(66)}}>where hair is actually made</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(540 760) scale(${zoom}) translate(-540 -760)`}>
          <rect x={0} y={560} width={1080} height={120} fill={SKIN} stroke={INK} strokeWidth={10} />
          <rect x={0} y={680} width={1080} height={420} fill="#F6A3A3" stroke={INK} strokeWidth={10} />
          <rect x={0} y={1100} width={1080} height={300} fill={FAT} stroke={INK} strokeWidth={10} />
          {/* follicle */}
          <path d="M 500 560 L 500 1020 Q 540 1080 580 1020 L 580 560" fill="#ffffff55" stroke={INK} strokeWidth={8} />
          <rect x={520} y={420} width={40} height={600} fill={HAIR} stroke={INK} strokeWidth={6} />
          <ellipse cx={540} cy={1040} rx={70} ry={55} fill={PINK} stroke={INK} strokeWidth={9} />
          {[...Array(4)].map((_, i) => <circle key={i} cx={540 + Math.cos(f / 8 + i * 1.6) * 40} cy={1040 + Math.sin(f / 8 + i * 1.6) * 25} r={9} fill="#fff" />)}
          <line x1={0} y1={560} x2={1080} y2={560} stroke={YEL} strokeWidth={8} strokeDasharray="30 20" />
        </g>
        <g transform={`translate(${rz} 520) rotate(-90)`}><Razor /></g>
      </svg>
      <Pill text="razor works up here" x={250} y={480} at={20} bg={TEAL} color={INK} size={40} />
      {f > 30 && <Pill text="root: the hair factory" x={760} y={1200} at={30} bg={PINK} size={44} />}
      {f > 130 && <div style={{position: 'absolute', left: 0, right: 0, top: 1300, textAlign: 'center', ...lab(64, YEL), transform: `scale(${sp(f, 130, 8)})`}}>never touched ✓</div>}
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', ...lab(70)}}>same hair.</div>
      {f > 40 && <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', ...lab(100, YEL), transform: `scale(${sp(f, 40, 8)})`}}>blunter tip.</div>}
      <div style={{position: 'absolute', left: 0, top: 460, width: 1080, height: 1030, transform: 'scale(0.8)', transformOrigin: '50% 30%'}}>{f > 70 && <CTA />}</div>
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: RED},
  pencil: {C: Pencil, hue: ORG},
  dark: {C: Dark, hue: YEL},
  test: {C: Test, hue: SKY},
  legs: {C: Legs, hue: TEAL},
  root: {C: Root, hue: PINK},
  cta: {C: Outro, hue: GREEN},
};
