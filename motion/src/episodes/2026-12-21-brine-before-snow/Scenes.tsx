import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, RED, CREAM, clamp, ease, layout, Pill, SceneMap} from '../../kit';
import timing from './timing.json';

// Things Explained recipe sample: "you" are the rookie (toy engineer A), Gus is the mentor with the frying-pan gag.
// Stills are Higgsfield nano_banana_2_1 images in public/brine/<id>.png, animated here (Ken Burns + overlays).
export const title = 'why trucks spray salt water on dry roads';
export const segs = timing;

const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});

/** Full-frame still with a slow push or pull and pan, plus a dark top and bottom so the title and captions read. */
const Still: React.FC<{name: string; zoom?: [number, number]; pan?: [number, number]; shake?: boolean}> = ({name, zoom = [1.04, 1.14], pan = [0, 0], shake}) => {
  const f = useCurrentFrame();
  const t = Math.min(1, f / 240);
  const z = zoom[0] + (zoom[1] - zoom[0]) * t;
  const dx = pan[0] * t, dy = pan[1] * t;
  const sx = shake ? Math.sin(f * 2.1) * 6 : 0, sy = shake ? Math.cos(f * 1.7) * 4 : 0;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Img src={staticFile(`brine/${name}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `translate(${dx + sx}px, ${dy + sy}px) scale(${z})`}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,20,43,0.55) 0%, rgba(20,20,43,0) 22%, rgba(20,20,43,0) 62%, rgba(20,20,43,0.8) 100%)'}} />
    </AbsoluteFill>
  );
};

const Big: React.FC<{text: string; at: number; y: number; color?: string; size?: number}> = ({text, at, y, color = YEL, size = 170}) => {
  const f = useCurrentFrame();
  const p = sp(f, at, 9);
  return f < at ? null : (
    <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, transform: `scale(${p})`, textShadow: `0 10px 0 ${INK}, 6px 6px 0 ${INK}, -6px 6px 0 ${INK}`}}>{text}</div>
  );
};

const S = (name: string, extra?: React.ReactNode, o: {zoom?: [number, number]; pan?: [number, number]; shake?: boolean} = {}): React.FC => () => (
  <AbsoluteFill>
    <Still name={name} {...o} />
    {extra}
  </AbsoluteFill>
);

export const scenes: SceneMap = {
  hook: {hue: YEL, C: S('hook', <Pill text="DAY 1" x={540} y={450} at={6} bg={PINK} />, {zoom: [1.16, 1.04]})},
  gus: {hue: YEL, C: S('gus', <Pill text="RULE: snow never touches bare road" x={540} y={450} at={150} bg={RED} size={40} />, {pan: [-30, 0]})},
  job: {hue: YEL, C: S('job', <Pill text="SNOW AT 4:00 AM" x={540} y={450} at={20} bg={INK} />, {zoom: [1.05, 1.18]})},
  honk: {hue: RED, C: S('honk', <Big text="HONK!" at={2} y={420} color="#fff" />, {shake: true})},
  instinct: {hue: TEAL, C: S('instinct', <Pill text="rock salt later?" x={540} y={450} at={30} bg={TEAL} />, {pan: [20, 0]})},
  bounce: {hue: TEAL, C: S('bounce', <Pill text="dry salt bounces off" x={540} y={450} at={45} bg={ORANGE()} />, {zoom: [1.02, 1.2]})},
  dissolve: {hue: TEAL, C: S('dissolve', <><Big text="23%" at={150} y={420} /><Pill text="salt in brine" x={540} y={660} at={160} bg={TEAL} /></>)},
  stripes: {hue: YEL, C: S('stripes', <Pill text="white lines = dried brine" x={540} y={450} at={70} bg={INK} />, {zoom: [1.0, 1.15], pan: [0, -40]})},
  pan: {hue: YEL, C: S('pan', undefined, {zoom: [1.05, 1.22], pan: [40, 0]})},
  snow: {hue: '#3B5BDB', C: S('snow', <Pill text="4:00 AM" x={540} y={450} at={6} bg="#3B5BDB" />, {zoom: [1.2, 1.05]})},
  bond: {hue: RED, C: S('bond', <Pill text="ICE BONDED TO ROAD" x={540} y={450} at={90} bg={RED} />, {shake: false, zoom: [1.04, 1.2]})},
  slush: {hue: TEAL, C: S('slush', <Pill text="SLUSH, not ice" x={540} y={450} at={70} bg={TEAL} />)},
  plow: {hue: TEAL, C: S('plow', undefined, {pan: [-40, 0]})},
  other: {hue: RED, C: S('other', <Cost />, {zoom: [1.04, 1.12]})},
  payoff: {hue: YEL, C: S('payoff', <Pill text="grease the pan first" x={540} y={450} at={130} bg={PINK} />)},
  end: {hue: PINK, C: () => <EndSplit />},
};

function ORANGE() { return '#FF8A3D'; }

/** NCDOT numbers: brine about $6 per lane mile, rock salt about $14.38 for the same stretch. */
function Cost() {
  const f = useCurrentFrame();
  const row = (label: string, val: string, at: number, bg: string, y: number) => (
    <div style={{position: 'absolute', left: 90, right: 90, top: y + 40, background: CREAM, border: `6px solid ${INK}`, borderRadius: 34, boxShadow: `0 10px 0 ${INK}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 36px', transform: `scale(${f < at ? 0 : sp(f, at, 10)})`}}>
      <span style={{fontFamily: 'B8', fontSize: 54, color: INK}}>{label}</span>
      <span style={{fontFamily: 'B8', fontSize: 80, color: bg}}>{val}</span>
    </div>
  );
  return (
    <>
      {row('Brine', '~$6', 150, TEAL, 360)}
      {row('Rock salt', '~$14', 250, RED, 560)}
      {f > 150 && <div style={{position: 'absolute', top: 760, width: '100%', textAlign: 'center', fontFamily: 'B6', fontSize: 34, color: '#fff', textShadow: `0 3px 0 ${INK}`}}>per lane mile, NCDOT</div>}
    </>
  );
}

/** Two-part contrast ending: top = salt after (bonded ice), bottom = brine before (clean pass). */
function EndSplit() {
  const f = useCurrentFrame();
  const half = (name: string, top: number, label: string, bg: string, at: number, ly: number) => (
    <div style={{position: 'absolute', left: 0, right: 0, top, height: 960, overflow: 'hidden', borderBottom: `8px solid ${INK}`}}>
      <Img src={staticFile(`brine/${name}.jpg`)} style={{width: '100%', height: 1920, objectFit: 'cover', marginTop: -480, transform: `scale(${1.05 + 0.05 * Math.min(1, f / 200)})`}} />
      <div style={{position: 'absolute', left: 540, top: ly, transform: `translate(-50%,0) scale(${f < at ? 0 : sp(f, at, 10)})`, background: bg, color: '#fff', fontFamily: 'B8', fontSize: 60, padding: '10px 36px', borderRadius: 999, boxShadow: `0 8px 0 ${INK}`, whiteSpace: 'nowrap'}}>{label}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      {half('bond', 0, 'SALT AFTER = fight', RED, 10, 640)}
      {half('plow', 960, 'BRINE BEFORE = no grip', TEAL, 70, 150)}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,20,43,0.6) 0%, rgba(20,20,43,0) 20%, rgba(20,20,43,0) 66%, rgba(20,20,43,0.8) 100%)'}} />
      <Ending />
    </AbsoluteFill>
  );
}

function Ending() {
  const f = useCurrentFrame();
  const segsT = timing as {dur: number}[];
  const at = Math.round((segsT[segsT.length - 1].dur - 1.6) * FPS);
  return <Pill text="Would you have waited?" x={540} y={450} at={Math.max(0, at)} bg={PINK} size={52} />;
}

/* ---------- pinned overlay: WHY title on top + ice-risk meter (HUD) ---------- */

const RISK: Record<string, number> = {hook: 0.1, gus: 0.1, job: 0.2, honk: 0.2, instinct: 0.3, bounce: 0.35, dissolve: 0.25, stripes: 0.15, pan: 0.15, snow: 0.55, bond: 0.95, slush: 0.2, plow: 0.08, other: 0.9, payoff: 0.05, end: 0.05};

export const Overlay: React.FC = () => {
  const f = useCurrentFrame();
  const {starts, lens} = layout(timing);
  let i = starts.findIndex((s, k) => f >= s && f < s + lens[k]);
  if (i < 0) i = f < starts[0] ? 0 : starts.length - 1;
  const id = timing[i].id, prev = i > 0 ? timing[i - 1].id : id;
  const v = interpolate(f - starts[i], [0, 25], [RISK[prev], RISK[id]], {...clamp, easing: ease});
  const col = v > 0.7 ? RED : v > 0.4 ? '#FF8A3D' : TEAL;
  return (
    <>
      <div style={{position: 'absolute', top: 70, left: 40, right: 40, textAlign: 'center', fontFamily: 'B8', fontSize: 66, lineHeight: 1.05, color: '#fff', textShadow: `0 6px 0 ${INK}, 4px 4px 0 ${INK}, -4px 4px 0 ${INK}`}}>
        WHY DO TRUCKS SPRAY <span style={{color: YEL}}>SALT WATER</span> ON DRY ROADS?
      </div>
      <div style={{position: 'absolute', top: 245, right: 50, width: 300, background: CREAM, border: `5px solid ${INK}`, borderRadius: 22, padding: '10px 16px', boxShadow: `0 6px 0 ${INK}`}}>
        <div style={{fontFamily: 'B8', fontSize: 30, color: INK, display: 'flex', justifyContent: 'space-between'}}><span>ICE RISK</span><span style={{color: col}}>{Math.round(v * 100)}%</span></div>
        <div style={{marginTop: 6, height: 22, background: '#ddd', borderRadius: 11, border: `3px solid ${INK}`, overflow: 'hidden'}}>
          <div style={{width: `${v * 100}%`, height: '100%', background: col}} />
        </div>
      </div>
    </>
  );
};
