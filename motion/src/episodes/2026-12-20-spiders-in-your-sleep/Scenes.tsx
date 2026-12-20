import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Pill, Huh, Count, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'spiders in your sleep';
export const segs = timing;

const SKIN = '#F2B98F', HAIR = '#5A3A2A', BLANKET = '#6C63FF', PILLOW = '#F4F1FF', SPIDER = '#2B2440', ROCK = '#8C8FA3', GREEN = '#3DBE7A';
const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const lab = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 5px 0 ${INK}`, whiteSpace: 'nowrap'});

/** Cute spider, body at (0,0). walk = phase for leg wiggle, scare 0..1 makes eyes huge. */
const Spider: React.FC<{walk?: number; scare?: number; s?: number}> = ({walk = 0, scare = 0, s = 1}) => (
  <g transform={`scale(${s})`}>
    {[-1, 1].map((side) =>
      [0, 1, 2, 3].map((i) => {
        const a = -50 + i * 33 + Math.sin(walk + i * 1.3) * 10;
        const r = (a * Math.PI) / 180;
        const kx = side * (70 + 20 * Math.cos(r)), ky = -40 + i * 26;
        return (
          <path key={`${side}${i}`} d={`M ${side * 30} ${-10 + i * 12} Q ${kx} ${ky - 60} ${side * (130 + i * 6)} ${ky + 40 + Math.sin(walk + i) * 8}`}
            fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" />
        );
      })
    )}
    <ellipse cx={0} cy={40} rx={62} ry={58} fill={SPIDER} stroke={INK} strokeWidth={8} />
    <circle cx={0} cy={-20} r={48} fill={SPIDER} stroke={INK} strokeWidth={8} />
    {[-1, 1].map((k) => (
      <g key={k}>
        <circle cx={k * 18} cy={-28} r={14 + scare * 10} fill="#fff" stroke={INK} strokeWidth={4} />
        <circle cx={k * 18 + 2} cy={-26} r={6 + scare * 2} fill={INK} />
      </g>
    ))}
    {scare > 0.5 ? <ellipse cx={0} cy={4} rx={10} ry={12} fill={INK} /> : <path d="M -12 2 Q 0 12 12 2" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" />}
  </g>
);

/** Side view sleeper on a pillow, head at (0,0). breathe 0..1, mouthOpen 0..1 */
const Sleeper: React.FC<{breathe: number; mouthOpen?: number}> = ({breathe, mouthOpen = 0.5}) => (
  <g>
    <rect x={-200} y={40} width={300} height={120} rx={60} fill={PILLOW} stroke={INK} strokeWidth={10} />
    <path d={`M 20 ${110 - breathe * 18} Q 300 ${60 - breathe * 30} 640 ${100 - breathe * 10} L 660 260 L 20 260 Z`} fill={BLANKET} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <circle cx={0} cy={0} r={110} fill={SKIN} stroke={INK} strokeWidth={10} />
    <path d="M -110 -10 Q -100 -120 10 -112 Q 90 -100 70 -60 Q 0 -90 -60 -50 Q -90 -20 -110 -10 Z" fill={HAIR} stroke={INK} strokeWidth={8} />
    <path d="M 30 -10 Q 50 0 70 -10" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <ellipse cx={70} cy={55} rx={22} ry={6 + mouthOpen * 24} fill="#5B1730" stroke={INK} strokeWidth={6} />
    <ellipse cx={-10} cy={30} rx={18} ry={12} fill="#FF9BA8" opacity={0.7} />
  </g>
);

const Waves: React.FC<{x: number; y: number; color: string; speed?: number}> = ({x, y, color, speed = 1}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 1, 2].map((i) => {
        const k = ((f * speed + i * 20) % 60) / 60;
        return <circle key={i} r={20 + k * 160} fill="none" stroke={color} strokeWidth={10 - k * 7} opacity={1 - k} />;
      })}
    </g>
  );
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const strike = interpolate(f, [40, 56], [0, 1], {...clamp, easing: ease});
  const fall = interpolate(f, [0, 30], [-500, 0], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center'}}>
        <span style={{position: 'relative', display: 'inline-block', ...lab(150, YEL)}}>
          8 spiders
          <span style={{position: 'absolute', left: -20, right: -20, top: '46%', height: 24, borderRadius: 12, background: RED, transformOrigin: 'left', transform: `scaleX(${strike}) rotate(-4deg)`}} />
        </span>
        <div style={{...lab(70), marginTop: 10}}>a year, in your sleep?</div>
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <line x1={640} y1={0} x2={640} y2={560 + fall} stroke="#ffffffaa" strokeWidth={5} />
        <g transform={`translate(640 ${640 + fall}) rotate(${Math.sin(f / 5) * 8})`}><Spider walk={f / 3} s={1.3} scare={f > 40 ? 1 : 0} /></g>
        <g transform="translate(330 1130) scale(1.05)"><Sleeper breathe={0.5 + 0.5 * Math.sin(f / 10)} mouthOpen={0.6} /></g>
      </svg>
      {f > 50 && <div style={{position: 'absolute', left: 120, top: 760, ...lab(120, RED), transform: `scale(${sp(f, 50, 8)}) rotate(-10deg)`}}>NOPE</div>}
    </AbsoluteFill>
  );
};

const Quake: React.FC = () => {
  const f = useCurrentFrame();
  const shake = Math.sin(f * 1.7) * 4;
  const items = [
    {t: 'breathing', at: 170, c: SKY, x: 260, y: 560},
    {t: 'heartbeat', at: 200, c: PINK, x: 540, y: 470},
    {t: 'snoring', at: 230, c: ORG, x: 820, y: 560},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', ...lab(64)}}>to a spider, you are a...</div>
      {f > 40 && <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', ...lab(110, YEL), transform: `scale(${sp(f, 40, 8)})`}}>rumbling mountain</div>}
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(${380 + shake} ${1000}) scale(1.35)`}><Sleeper breathe={0.5 + 0.5 * Math.sin(f / 8)} mouthOpen={0.5 + 0.5 * Math.sin(f / 8)} /></g>
        {f > 170 && <Waves x={430} y={950} color={SKY} />}
        {f > 200 && <Waves x={560} y={1150} color={PINK} speed={1.6} />}
        {f > 230 && <Waves x={470} y={1080} color={ORG} speed={2} />}
        <g transform={`translate(920 ${1240}) rotate(${Math.sin(f) * (f > 170 ? 6 : 1)})`}><Spider walk={f / 4} s={0.55} scare={f > 175 ? 1 : 0} /></g>
        <text x={920} y={1360} textAnchor="middle" fontFamily="B8" fontSize={40} fill="#fff">tiny you</text>
      </svg>
      {items.map((it) => f > it.at && <Pill key={it.t} text={it.t} x={it.x} y={it.y} at={it.at} bg={it.c} color={INK} size={46} />)}
      {f > 280 && <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', ...lab(90, RED), transform: `scale(${sp(f, 280, 8)})`}}>DANGER!</div>}
    </AbsoluteFill>
  );
};

const Rock: React.FC = () => {
  const f = useCurrentFrame();
  const morph = interpolate(f, [80, 120], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', ...lab(64)}}>spiders <Marker at={20} color={TEAL}>feel</Marker> the world</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {/* web with vibrating threads */}
        <g transform="translate(300 620)">
          {[...Array(8)].map((_, i) => {
            const a = (i / 8) * Math.PI * 2;
            return <line key={i} x1={0} y1={0} x2={Math.cos(a) * 240} y2={Math.sin(a) * 240 + Math.sin(f / 2 + i) * 6} stroke="#ffffffcc" strokeWidth={4} />;
          })}
          {[70, 130, 190].map((r, j) => (
            <polygon key={r} points={[...Array(8)].map((_, i) => { const a = (i / 8) * Math.PI * 2; return `${Math.cos(a) * r},${Math.sin(a) * r + Math.sin(f / 2 + i + j) * 5}`; }).join(' ')} fill="none" stroke="#ffffffaa" strokeWidth={3} />
          ))}
          <g transform="scale(0.6)"><Spider walk={f / 6} /></g>
        </g>
        {/* human turns into a rock */}
        <g transform={`translate(700 1000) scale(${0.9 - morph * 0.2})`} opacity={1 - morph}><Sleeper breathe={0.5 + 0.5 * Math.sin(f / 8)} /></g>
        <g transform={`translate(760 1000) scale(${sp(f, 90, 9)})`}>
          <path d="M -230 120 Q -250 -60 -120 -150 Q 20 -220 150 -140 Q 260 -60 230 120 Z" fill={ROCK} stroke={INK} strokeWidth={12} strokeLinejoin="round" />
          <path d="M -120 -60 Q -60 -90 0 -70" fill="none" stroke="#ffffff66" strokeWidth={10} strokeLinecap="round" />
          <path d="M -60 20 Q -30 35 0 20" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          <circle cx={-80} cy={-10} r={8} fill={INK} /><circle cx={30} cy={-10} r={8} fill={INK} />
        </g>
      </svg>
      {f > 90 && <Pill text="you = big rock" x={760} y={1240} at={90} bg={CREAM} color={INK} size={50} />}
      {f > 200 && <div style={{position: 'absolute', left: 0, right: 0, top: 1320, textAlign: 'center', ...lab(52, YEL), transform: `scale(${sp(f, 200)})`}}>nothing to eat here 🍽️❌</div>}
      {f < 85 && <Pill text="vibrations" x={300} y={940} at={10} bg={TEAL} color={INK} size={50} />}
    </AbsoluteFill>
  );
};

const Cave: React.FC = () => {
  const f = useCurrentFrame();
  const breath = Math.sin(f / 9);
  const blow = interpolate(f, [80, 180], [0, 1], clamp);
  const sx = 840 + (breath > 0 ? breath * 120 * blow : 0);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', ...lab(64)}}>your open mouth =</div>
      {f > 30 && <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', ...lab(100, YEL), transform: `scale(${sp(f, 30, 8)})`}}>hot damp cave</div>}
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {/* giant mouth */}
        <g transform="translate(400 860)">
          <ellipse rx={300} ry={160 + breath * 40} fill="#5B1730" stroke={INK} strokeWidth={14} />
          <path d={`M -300 0 Q 0 ${-200 - breath * 40} 300 0`} fill="none" stroke="#E06A7A" strokeWidth={40} />
          <path d={`M -300 0 Q 0 ${200 + breath * 40} 300 0`} fill="none" stroke="#E06A7A" strokeWidth={40} />
          <ellipse cx={0} cy={60} rx={150} ry={50} fill="#FF7A92" />
          {[...Array(4)].map((_, i) => <ellipse key={i} cx={-60 + i * 40 + ((f * 3 + i * 30) % 120)} cy={-30 + Math.sin(f / 5 + i) * 30} rx={30} ry={14} fill="#ffffff55" />)}
        </g>
        {/* wind lines */}
        {f > 80 && [...Array(6)].map((_, i) => {
          const k = ((f * (breath > 0 ? 6 : -6) + i * 60) % 360 + 360) % 360;
          return <path key={i} d={`M ${620 + k * 0.8} ${760 + i * 40} q 40 -20 80 0`} fill="none" stroke="#ffffffcc" strokeWidth={8} strokeLinecap="round" />;
        })}
        <g transform={`translate(${sx} 760) rotate(${Math.sin(f) * 15})`}><Spider walk={f / 2} s={0.6} scare={f > 80 ? 1 : 0} /></g>
      </svg>
      {f > 80 && <Pill text="🌪️ hurricane in & out" x={540} y={1150} at={80} bg={SKY} color={INK} size={48} />}
      {f > 170 && <div style={{position: 'absolute', left: 0, right: 0, top: 1280, textAlign: 'center', ...lab(64, RED), transform: `scale(${sp(f, 170, 8)})`}}>no spider wants in</div>}
    </AbsoluteFill>
  );
};

const Wake: React.FC = () => {
  const f = useCurrentFrame();
  const walkX = interpolate(f, [0, 110], [980, 640], clamp);
  const woke = f > 110;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', ...lab(64)}}>tickle tickle on your face...</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(420 ${woke ? 820 - sp(f, 110, 7) * 80 : 820}) scale(2.1) rotate(${woke ? -10 : 0})`}>
          <Sleeper breathe={0.5} mouthOpen={woke ? 1 : 0.4} />
        </g>
        <g transform={`translate(${woke ? walkX + sp(f, 112, 9) * 400 : walkX} ${woke ? 640 - sp(f, 112, 9) * 500 : 640}) rotate(${woke ? f * 12 : 0})`}><Spider walk={f / 2} s={0.5} scare={woke ? 1 : 0} /></g>
      </svg>
      {woke && <div style={{position: 'absolute', left: 120, top: 360, ...lab(130, YEL), transform: `scale(${sp(f, 110, 7)}) rotate(-8deg)`}}>AAAH!</div>}
      {f > 130 && <Pill text="you wake up first" x={540} y={1300} at={130} bg={GREEN} size={50} />}
    </AbsoluteFill>
  );
};

const FROM = 'LISA BIRGIT HOLST';
const TO = 'THIS IS A BIG TROLL';
const Troll: React.FC = () => {
  const f = useCurrentFrame();
  // map each letter of FROM to a slot in TO with the same letter
  const used = new Set<number>();
  const fromLetters = FROM.split('').map((ch, i) => ({ch, i})).filter((x) => x.ch !== ' ');
  const toPos = (s: string, idx: number, size: number, y: number) => {
    const w = size * 0.5; const x0 = 540 - (s.length * w) / 2 + w / 2; return {x: x0 + idx * w, y};
  };
  const pairs = fromLetters.map((l) => {
    let j = -1;
    for (let k = 0; k < TO.length; k++) if (TO[k] === l.ch && !used.has(k)) { j = k; used.add(k); break; }
    return {ch: l.ch, a: toPos(FROM, l.i, 84, 820), b: toPos(TO, j, 84, 1080), j};
  });
  const go = interpolate(f, [255, 300], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', ...lab(70, YEL)}}>wait... it gets weirder</div>
      {f > 40 && (
        <div style={{position: 'absolute', left: 190, top: 300, width: 700, height: 340, background: CREAM, border: `8px solid ${INK}`, borderRadius: 24, boxShadow: `0 12px 0 ${INK}`, transform: `scale(${sp(f, 40)}) rotate(-3deg)`, padding: 30}}>
          <div style={{fontFamily: 'B8', fontSize: 44, color: INK}}>"the 1993 article"</div>
          {[0, 1, 2, 3].map((i) => <div key={i} style={{height: 20, background: '#c9c2b0', borderRadius: 10, marginTop: 22, width: `${90 - i * 12}%`}} />)}
          {f > 120 && <div style={{position: 'absolute', left: 120, top: 110, ...lab(110, RED), transform: `scale(${sp(f, 120, 7)}) rotate(-14deg)`, border: `10px solid ${RED}`, padding: '0 20px', borderRadius: 16, textShadow: 'none'}}>NOT FOUND</div>}
        </div>
      )}
      {f > 190 && pairs.map((p, i) => {
        const x = p.a.x + (p.b.x - p.a.x) * go, y = p.a.y + (p.b.y - p.a.y) * go - Math.sin(go * Math.PI) * 160;
        const c = go > 0.99 ? YEL : '#fff';
        return <div key={i} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${sp(f, 190 + i * 2, 10)})`, ...lab(84, c)}}>{p.ch}</div>;
      })}
      {f > 190 && f < 255 && <div style={{position: 'absolute', left: 0, right: 0, top: 700, textAlign: 'center', ...lab(44, '#ffffffaa')}}>the "author"</div>}
      {f > 300 && <Pill text="same 15 letters" x={540} y={1250} at={300} bg={PINK} size={46} />}
      <Huh mood="shocked" x={930} y={1240} h={190} at={305} />
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', ...lab(70)}}>spiders swallowed per year:</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', ...lab(220, YEL)}}>
        {f < 100 ? <Count from={8} to={0} at={10} len={90} /> : '0'}
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(840 ${640 + Math.sin(f / 6) * 20})`}><Spider walk={f / 4} s={0.6} /></g>
      </svg>
      <div style={{position: 'absolute', left: 0, top: 460, width: 1080, height: 1030, transform: 'scale(0.8)', transformOrigin: '50% 30%'}}>{f > 110 && <CTA />}</div>
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: RED},
  quake: {C: Quake, hue: ORG},
  rock: {C: Rock, hue: TEAL},
  cave: {C: Cave, hue: PINK},
  wake: {C: Wake, hue: GREEN},
  troll: {C: Troll, hue: YEL},
  cta: {C: Outro, hue: SKY},
};
