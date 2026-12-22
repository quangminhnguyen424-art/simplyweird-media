import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FPS, PINK, YEL, TEAL, ORG, RED, INK, SceneMap, Seg} from '../../kit';
import {Shot, Still, Cut, Big, Tag, Stamp, makeOverlay, secsOf, when} from '../../toy';
import timing from './timing.json';

// "You" are the rookie in the train yard, Gus is the mentor whose rolling paper cup solves the problem.
// t-*: code-rendered 3D (motion/three/train.js). c-*: animated character clips.
export const title = 'how do trains turn';
export const segs = timing as Seg[];
const D = secsOf(segs);
const at = (id: string, phrase: string) => Math.round(when(segs.find((s) => s.id === id)!, phrase) * FPS);
const F = (id: string) => Math.round(D[id] * FPS);
const All: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill>{children}</AbsoluteFill>;

export const scenes: SceneMap = {
  hook: {hue: YEL, C: () => <All><Shot name="c-1" src={5.87} secs={D.hook} zoom={[1, 1.06]} /></All>},
  axle: {hue: TEAL, C: () => <All><Shot name="t-axle" src={6.8} secs={D.axle} fit /><Big text="LOCKED" at={at('axle', 'locked')} y={1290} color={YEL} size={140} rot={-4} /></All>},
  gus: {hue: YEL, C: () => <All><Shot name="c-2" src={5.87} secs={D.gus} /><Tag text="GUS" x={250} y={470} at={at('gus', 'gus.')} bg={ORG} size={64} /></All>},
  job: {hue: YEL, C: () => <All><Shot name="c-3" src={5.87} secs={D.job} zoom={[1, 1.05]} /><Tag text="RULE: NO SQUEALING" x={540} y={1330} at={at('job', 'no squealing')} bg={RED} size={60} /></All>},
  flat: {hue: YEL, C: () => <All><Still name="c-4" secs={D.flat} /><Tag text="PERFECTLY FLAT" x={540} y={1330} at={at('flat', 'perfectly')} bg={TEAL} size={60} /></All>},
  rails: {hue: TEAL, C: () => <All><Shot name="t-rails" src={8.2} secs={D.rails} fit zoom={[1, 1]} />
    <Tag text="LONGER" x={250} y={470} at={at('rails', 'longer')} bg={TEAL} size={52} />
    <Big text="+7 FEET" at={at('rails', 'seven')} y={1290} size={170} rot={-3} /></All>},
  squeal: {hue: RED, C: () => { const c = when(segs[6], 'so steel') + 1.0; return <All><Shot name="t-slip" src={4.6} secs={c} fit />
    <Tag text="CAN'T SPEED UP" x={540} y={1330} at={6} until={Math.round(c * FPS)} bg={RED} size={56} />
    <Cut at={c}><Shot name="c-5" src={5.87} from={1.2} secs={D.squeal - c} shake /></Cut>
    <Big text="SCREEEECH" at={Math.round(when(segs[6], 'so steel') * FPS)} y={480} color="#fff" size={150} rot={-5} shake />
    <Stamp text="STRIKE ONE" at={at('squeal', 'strike')} y={1240} /></All>; }},
  flange: {hue: RED, C: () => <All><Shot name="t-flange" src={6.8} secs={D.flange} fit /><Tag text="BIGGER LIP" x={760} y={480} at={at('flange', 'bigger')} until={at('flange', 'now the')} bg={INK} size={56} />
    <Big text="GRRRRIND" at={at('flange', 'grinds')} y={480} color="#fff" size={140} rot={4} shake /><Stamp text="STRIKE TWO" at={at('flange', 'strike')} y={1240} /></All>},
  time: {hue: ORG, C: () => <All><Shot name="c-6" src={5.87} secs={D.time} zoom={[1.3, 1.34]} origin="50% 100%" /></All>},
  cup: {hue: YEL, C: () => <All><Shot name="t-cup" src={4.8} secs={D.cup} fit zoom={[1, 1.05]} /></All>},
  look: {hue: TEAL, C: () => { const c = when(segs[10], 'you look at the cup'); return <All><Shot name="t-cup" src={4.8} from={1.9} secs={c} zoom={[1.08, 1.12]} origin="50% 70%" />
    <Tag text="WIDE END: LONGER TRIP" x={540} y={490} at={at('look', 'wide')} until={Math.round(c * FPS)} bg={TEAL} size={50} />
    <Tag text="NARROW END: SHORTER" x={540} y={600} at={at('look', 'narrow')} until={Math.round(c * FPS)} bg={ORG} size={50} />
    <Cut at={c}><Shot name="c-7" src={5.87} from={1.4} secs={D.look - c} /></Cut></All>; }},
  cone: {hue: TEAL, C: () => <All><Shot name="t-cone" src={6.8} secs={D.cone} fit /><Big text="1 IN 20" at={at('cone', 'one in')} y={500} size={170} rot={-3} /><Tag text="slope shown bigger than real" x={540} y={1370} at={at('cone', 'slightly')} size={36} /></All>},
  steer: {hue: TEAL, C: () => <All><Shot name="t-steer" src={8.2} secs={D.steer} fit zoom={[1, 1.02]} />
    <Tag text={'OUTSIDE\nFAT PART'} x={260} y={520} at={at('steer', 'outside')} bg={TEAL} size={50} /><Tag text={'INSIDE\nTHIN PART'} x={820} y={520} at={at('steer', 'inside')} bg={ORG} size={50} /></All>},
  roll: {hue: TEAL, C: () => <All><Shot name="t-roll" src={6} secs={D.roll} fit zoom={[1, 1.03]} /><Tag text="SAME SPIN" x={540} y={470} at={2} until={at('roll', 'so the train') - 4} bg={INK} size={56} />
    <Big text="STEERS ITSELF" at={at('roll', 'steers')} y={490} size={130} rot={-3} /></All>},
  real: {hue: YEL, C: () => <All><Shot name="c-8" src={5.87} secs={D.real} /><Tag text="BART, San Francisco" x={540} y={480} at={at('real', 'san')} until={at('real', 'noise')} bg={INK} size={54} />
    <Big text="-73%" at={at('real', 'seventy')} y={520} size={250} rot={-4} /><Tag text="noise complaints" x={540} y={700} at={at('real', 'seventy') + 6} bg={TEAL} size={56} /></All>},
  contrast: {hue: YEL, C: () => { const c = when(segs[15], 'a train'); return <All><Shot name="t-car" src={2.3} secs={c} fit /><Tag text="CAR: turns its wheels" x={540} y={480} at={4} until={Math.round(c * FPS)} bg={RED} size={56} />
    <Cut at={c}><Shot name="t-size" src={2.6} secs={D.contrast - c} fit /></Cut><Tag text="TRAIN: changes where they roll" x={540} y={480} at={Math.round(c * FPS) + 3} bg={TEAL} size={56} /></All>; }},
  end: {hue: PINK, C: () => <All><Shot name="c-9" src={5.87} secs={D.end} zoom={[1.13, 1.13]} origin="0% 60%" /></All>},
};

export const Overlay = makeOverlay(segs, 'HOW DO TRAINS TURN', 'WITH NO STEERING WHEEL?', 'NOISE', {
  hook: {meter: 0.2}, axle: {meter: 0.2}, gus: {meter: 0.15}, job: {meter: 0.15, clock: '5:00 PM', strikes: 0}, flat: {meter: 0.15, clock: '2:10 PM', strikes: 0},
  rails: {meter: 0.3, clock: '2:40 PM', strikes: 0}, squeal: {meter: 0.9, clock: '2:41 PM', strikes: 1}, flange: {meter: 1, clock: '3:55 PM', strikes: 2}, time: {meter: 0.4, clock: '4:40 PM', strikes: 2},
  cup: {meter: 0.12, clock: '4:41 PM', strikes: 2}, look: {meter: 0.1, clock: '4:42 PM', strikes: 2}, cone: {meter: 0.2, clock: '4:50 PM', strikes: 2}, steer: {meter: 0.2, clock: '5:00 PM', strikes: 2}, roll: {meter: 0.08, clock: '5:01 PM', strikes: 2},
  real: {meter: 0.08}, contrast: {meter: 0.08}, end: {meter: 0.08},
});
