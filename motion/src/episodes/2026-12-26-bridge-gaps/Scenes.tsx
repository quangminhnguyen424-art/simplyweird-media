import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FPS, PINK, YEL, TEAL, ORG, RED, INK, SceneMap, Seg} from '../../kit';
import {Shot, Still, Cut, Big, Tag, Stamp, makeOverlay, secsOf, when} from '../../toy';
import timing from './timing.json';

// "You" are the rookie on the bridge crew, Gus is the mentor whose stuck pickle jar solves the problem.
// b-*: code-rendered 3D (motion/three/bridge.js). g-*: animated character clips.
export const title = 'why do bridges have gaps';
export const segs = timing as Seg[];
const D = secsOf(segs);
const seg = (id: string) => segs.find((s) => s.id === id)!;
const at = (id: string, phrase: string) => Math.round(when(seg(id), phrase) * FPS);
const All: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill>{children}</AbsoluteFill>;

export const scenes: SceneMap = {
  hook: {hue: YEL, C: () => <All><Shot name="g-1" src={3.9} secs={D.hook} zoom={[1, 1.06]} /><Big text="ON PURPOSE" at={at('hook', 'on purpose') + 8} y={1330} size={130} rot={-3} /></All>},
  teeth: {hue: TEAL, C: () => <All><Shot name="b-gap" src={5.4} secs={D.teeth} fit /><Big text="BUMP" at={3} until={48} y={1290} x={350} size={120} rot={-8} color="#fff" /><Big text="BUMP" at={13} until={48} y={1330} x={740} size={120} rot={6} color="#fff" />
    <Tag text="STEEL TEETH" x={540} y={490} at={at('teeth', 'steel')} bg={INK} size={58} /></All>},
  gus: {hue: YEL, C: () => <All><Shot name="g-3" src={5.87} secs={D.gus} /><Tag text="GUS" x={210} y={500} at={at('gus', 'gus.')} bg={ORG} size={64} /><Tag text="GUS 0 : PICKLES 1" x={540} y={1370} at={at('gus', "he's losing")} bg={TEAL} size={56} /></All>},
  job: {hue: YEL, C: () => <All><Shot name="g-4" src={5.87} secs={D.job} zoom={[1, 1.05]} origin="50% 65%" /><Tag text="RULE: NO BUMPS" x={540} y={1370} at={at('job', 'no bumps')} bg={RED} size={62} /></All>},
  fill: {hue: YEL, C: () => <All><Still name="g-5" secs={D.fill} zoom={[1.02, 1.16]} origin="45% 55%" /><Tag text="GAP: GONE" x={540} y={1370} at={at('fill', 'smooth')} bg={TEAL} size={62} /></All>},
  grow: {hue: ORG, C: () => <All><Shot name="b-grow" src={9} secs={D.grow} fit zoom={[1, 1.02]} /><Tag text={'HOT STEEL\nGROWS'} x={260} y={560} at={at('grow', 'grow')} until={at('grow', 'half a mile')} bg={RED} size={52} />
    <Big text="+1 FOOT" at={at('grow', 'over a foot')} y={1260} size={170} rot={-3} /><Tag text="growth shown bigger than real" x={540} y={1390} at={at('grow', 'half a mile')} size={36} /></All>},
  crush: {hue: RED, C: () => <All><Shot name="b-crush" src={6.4} secs={D.crush} fit /><Tag text="NOWHERE TO GO" x={540} y={490} at={at('crush', 'nowhere')} until={at('crush', 'the road')} bg={INK} size={58} />
    <Big text="CRRRACK" at={at('crush', 'the road')} y={490} color="#fff" size={150} rot={-5} shake /><Stamp text="STRIKE ONE" at={at('crush', 'strike')} y={1240} /></All>},
  strong: {hue: RED, C: () => <All><Shot name="b-strong" src={8} secs={D.strong} fit /><Tag text="STRONGER STEEL" x={540} y={490} at={at('strong', 'thicker')} until={at('strong', 'but stronger')} bg="#3a63c8" size={58} />
    <Big text="STILL GROWS" at={at('strong', 'still grows')} y={490} size={130} rot={-3} /><Stamp text="STRIKE TWO" at={at('strong', 'strike')} y={1270} /></All>},
  time: {hue: ORG, C: () => <All><Shot name="g-9" src={5.87} secs={D.time} zoom={[1.16, 1.22]} origin="45% 75%" /></All>},
  tap: {hue: YEL, C: () => <All><Shot name="g-10" src={5.87} secs={D.tap} fit /><Big text="POP!" at={at('tap', 'pop')} y={1290} size={210} rot={-7} /></All>},
  look: {hue: TEAL, C: () => { const c = when(seg('look'), 'you look at the lid'); return <All><Still name="g-10b" secs={c} zoom={[1.35, 1.5]} origin="58% 62%" />
    <Tag text="GLASS: barely grew" x={540} y={490} at={at('look', 'glass')} until={Math.round(c * FPS)} bg={INK} size={52} /><Tag text="METAL LID: grew more" x={540} y={610} at={at('look', 'metal')} until={Math.round(c * FPS)} bg={RED} size={52} />
    <Cut at={c}><Shot name="g-11" src={5.87} secs={D.look - c} /></Cut></All>; }},
  comb: {hue: TEAL, C: () => <All><Shot name="b-comb" src={6.6} secs={D.comb} fit /><Tag text="TWO STEEL COMBS" x={540} y={490} at={at('comb', 'two steel')} bg={TEAL} size={58} /></All>},
  season: {hue: TEAL, C: () => <All><Shot name="b-season" src={7.6} secs={D.season} fit /><Tag text="SUMMER: CLOSED" x={540} y={490} at={4} until={at('season', 'winter')} bg={ORG} size={58} /><Tag text="WINTER: OPEN" x={540} y={490} at={at('season', 'winter') + 1} bg="#3B5BDB" size={58} /></All>},
  bearing: {hue: TEAL, C: () => <All><Shot name="b-bearing" src={4.4} secs={D.bearing} fit /><Tag text="NOT BOLTED: IT SLIDES" x={540} y={1370} at={at('bearing', "isn't")} bg={INK} size={54} /></All>},
  real: {hue: YEL, C: () => <All><Shot name="g-15" src={5.87} secs={D.real} /><Tag text="4,200 FEET" x={540} y={490} at={at('real', 'four')} until={at('real', 'warm')} bg={INK} size={64} /><Tag text="+50°F" x={540} y={490} at={at('real', 'warm')} bg={RED} size={64} /><Big text="+1 FOOT" at={at('real', 'more than')} y={650} size={180} rot={-3} /></All>},
  contrast: {hue: YEL, C: () => { const c = when(seg('contrast'), 'you give'); return <All><Shot name="b-crush" src={6.4} from={2.4} secs={c} /><Tag text="HELD STILL: cracks" x={540} y={490} at={4} until={Math.round(c * FPS)} bg={RED} size={56} />
    <Cut at={c}><Shot name="b-contrast" src={4.4} secs={D.contrast - c} zoom={[1.1, 1.16]} /></Cut><Tag text="ROOM TO MOVE: fine" x={540} y={490} at={Math.round(c * FPS) + 3} bg={TEAL} size={56} /></All>; }},
  end: {hue: PINK, C: () => <All><Shot name="g-17" src={5.87} secs={D.end} zoom={[1.02, 1.05]} /></All>},
};

export const Overlay = makeOverlay(segs, 'WHY DO BRIDGES', 'HAVE GAPS?', 'STRESS', {
  hook: {meter: 0.12}, teeth: {meter: 0.12}, gus: {meter: 0.12}, job: {meter: 0.15, clock: 'FRI 12:00', strikes: 0}, fill: {meter: 0.12, clock: 'WED 9:00', strikes: 0},
  grow: {meter: 0.55, clock: 'WED 2:00', strikes: 0}, crush: {meter: 0.92, clock: 'WED 3:00', strikes: 1}, strong: {meter: 1, clock: 'THU 2:00', strikes: 2}, time: {meter: 0.7, clock: 'FRI 11:40', strikes: 2},
  tap: {meter: 0.5, clock: 'FRI 11:41', strikes: 2}, look: {meter: 0.4, clock: 'FRI 11:42', strikes: 2}, comb: {meter: 0.25, clock: 'FRI 11:58', strikes: 2}, season: {meter: 0.08, clock: 'FRI 12:00', strikes: 2}, bearing: {meter: 0.08, clock: 'FRI 12:00', strikes: 2},
  real: {meter: 0.08}, contrast: {meter: 0.08}, end: {meter: 0.08},
});
