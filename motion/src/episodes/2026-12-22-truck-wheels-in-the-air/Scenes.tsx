import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, RED, CREAM, clamp, ease, layout, Pill, SceneMap} from '../../kit';
import timing from './timing.json';

// Things Explained format (RUNBOOK 2T): you = toy engineer A, Gus = mentor with the snowshoes gag.
// Stills are Higgsfield nano_banana_2_1 images in public/axle/<id>.jpg, animated here (Ken Burns + overlays).
export const title = 'why some truck wheels ride in the air';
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
      <Img src={staticFile(`axle/${name}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `translate(${dx + sx}px, ${dy + sy}px) scale(${z})`}} />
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
  hook: {hue: YEL, C: S('hook', <Pill text="DAY 1" x={540} y={450} at={6} bg={PINK} />, {zoom: [1.18, 1.04]})},
  gus: {hue: YEL, C: S('gus', <Pill text="RULE: no tire carries too much" x={540} y={450} at={200} bg={RED} size={40} />, {pan: [-30, 0]})},
  empty: {hue: YEL, C: S('empty', <Pill text="LIFT AXLE: UP" x={540} y={450} at={100} bg={INK} />, {zoom: [1.05, 1.2]})},
  whyup: {hue: TEAL, C: S('whyup', <Pill text="less tire wear" x={540} y={450} at={90} bg={TEAL} />, {pan: [30, 0]})},
  turn: {hue: RED, C: S('turn', <Pill text="tires dragged sideways" x={540} y={450} at={70} bg={RED} />, {zoom: [1.02, 1.16]})},
  load: {hue: RED, C: S('load', <Big text="20 TONS" at={70} y={420} color="#fff" />, {shake: true})},
  instinct: {hue: TEAL, C: S('instinct', <Pill text="more power?" x={540} y={450} at={60} bg={TEAL} />)},
  law: {hue: YEL, C: S('law', <Limits />)},
  fourth: {hue: RED, C: S('fourth', <Fourth />, {zoom: [1.04, 1.22]})},
  lower: {hue: TEAL, C: S('lower', <Pill text="LIFT AXLE: DOWN" x={540} y={450} at={30} bg={TEAL} />, {pan: [-30, 0]})},
  scale: {hue: TEAL, C: S('scale', <Pill text="every axle under the limit" x={540} y={450} at={70} bg={TEAL} />)},
  cheat: {hue: RED, C: S('cheat', <Pill text="the road pays" x={540} y={450} at={110} bg={RED} />, {zoom: [1.02, 1.14]})},
  payoff: {hue: YEL, C: S('payoff', <Pill text="spread the load" x={540} y={450} at={200} bg={PINK} />)},
  end: {hue: PINK, C: S('end', <Ending />, {zoom: [1.12, 1.02]})},
};

/** 23 CFR 658.17: 20,000 lb per single axle, 80,000 lb gross. */
function Limits() {
  const f = useCurrentFrame();
  const row = (label: string, val: string, at: number, y: number) => (
    <div style={{position: 'absolute', left: 90, right: 90, top: y, background: CREAM, border: `6px solid ${INK}`, borderRadius: 34, boxShadow: `0 10px 0 ${INK}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 36px', transform: `scale(${f < at ? 0 : sp(f, at, 10)})`}}>
      <span style={{fontFamily: 'B8', fontSize: 52, color: INK}}>{label}</span>
      <span style={{fontFamily: 'B8', fontSize: 72, color: RED}}>{val}</span>
    </div>
  );
  return (<>{row('One axle', '20,000 lb', 120, 400)}{row('Whole truck', '80,000 lb', 200, 560)}
    {f > 120 && <div style={{position: 'absolute', top: 745, width: '100%', textAlign: 'center', fontFamily: 'B6', fontSize: 34, color: '#fff', textShadow: `0 3px 0 ${INK}`}}>US federal limits</div>}</>);
}

/** Fourth power law: 2x weight on one axle = 2^4 = 16x damage. */
function Fourth() {
  const f = useCurrentFrame();
  return (<><Big text="2× weight" at={150} y={400} color="#fff" size={110} /><Big text="16× damage" at={185} y={540} color={YEL} size={130} /></>);
}

function Ending() {
  const segsT = timing as {dur: number}[];
  const at = Math.round((segsT[segsT.length - 1].dur - 2.2) * FPS);
  return <><Pill text="EMPTY: fewer wheels" x={540} y={450} at={10} bg={TEAL} /><Pill text="FULL: more wheels" x={540} y={560} at={70} bg={RED} /><Pill text="Spotted one?" x={540} y={680} at={Math.max(0, at)} bg={PINK} size={52} /></>;
}

const RISK: Record<string, number> = {hook: 0.05, gus: 0.05, empty: 0.05, whyup: 0.05, turn: 0.3, load: 0.6, instinct: 0.75, law: 0.8, fourth: 0.97, lower: 0.25, scale: 0.2, cheat: 0.85, payoff: 0.1, end: 0.1};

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
        WHY DO SOME TRUCK WHEELS <span style={{color: YEL}}>RIDE IN THE AIR?</span>
      </div>
      <div style={{position: 'absolute', top: 245, right: 50, width: 330, background: CREAM, border: `5px solid ${INK}`, borderRadius: 22, padding: '10px 16px', boxShadow: `0 6px 0 ${INK}`}}>
        <div style={{fontFamily: 'B8', fontSize: 30, color: INK, display: 'flex', justifyContent: 'space-between'}}><span>ROAD DAMAGE</span><span style={{color: col}}>{Math.round(v * 100)}%</span></div>
        <div style={{marginTop: 6, height: 22, background: '#ddd', borderRadius: 11, border: `3px solid ${INK}`, overflow: 'hidden'}}>
          <div style={{width: `${v * 100}%`, height: '100%', background: col}} />
        </div>
      </div>
    </>
  );
};
