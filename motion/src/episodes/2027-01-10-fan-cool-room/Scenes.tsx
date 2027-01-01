import React from 'react';
import {useCurrentFrame} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, RED} from '../../kit';
import {Stage, Head, Stamp, sp, lerp, lin} from '../../stage';
import {Person, stroke} from '../../people';
import {Heat} from '../../homelab';
import {Fan, Wind, Couch, Room, Digi} from '../../fan';
import {makeCue} from '../../sync';
import timing from './timing.json';

// Does a fan cool the room? Sources: research.md. "Warming it up" = the motor's power ends as heat in a closed room; outside air is not part of it.
export const title = 'does a fan cool your room?';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const Yel: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: YEL}}>{children}</span>;
const Hot: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: '#FF8A5E'}}>{children}</span>;
const Cold: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: '#7FD0FF'}}>{children}</span>;
const T: React.FC<{x: number; y: number; s: number; c?: string; o?: boolean; children: React.ReactNode}> = ({x, y, s, c = INK, o, children}) => <text x={x} y={y} textAnchor="middle" fontFamily="B8" fontSize={s} fill={c} {...(o ? {stroke: INK, strokeWidth: 16, paintOrder: 'stroke', strokeLinejoin: 'round' as const} : {})}>{children}</text>;
const G: React.FC<{x: number; y: number; s?: number; children: React.ReactNode}> = ({x, y, s = 1, children}) => <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>;
const FEET: [[number, number], [number, number]] = [[44, 160], [-44, 160]];

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const w = cue('hook', 'warming'); const h = lin(f, w - 6, w + 14, 0, 1);
  return (
    <Stage top="#FFE3BD" bottom="#B8703A"><S><Room /><rect width={1080} height={1920} fill="#FF4A1A" opacity={0.42 * h} /><G x={540} y={1360} s={1.5}><Fan f={f} face={f > w ? 'oops' : 'happy'} hot={h} /></G>{f > w && [0, 1, 2, 3, 4, 5].map((i) => { const q = ((f - w + i * 9) % 48) / 48; return <Heat key={i} x={540 + (i % 2 ? 1 : -1) * (300 + q * 150)} y={1050 - q * 480 + (i % 3) * 90} r={44} face o={Math.min(1, (1 - q) * 3)} />; })}</S>
      <Head y={140} size={f < w - 4 ? 106 : 118} at={f < w - 4 ? -30 : w - 4}>{f < w - 4 ? <>cooling the <Cold>room</Cold>?</> : <>it's <Hot>warming</Hot> it!</>}</Head>{f < w - 4 && f > cue('hook', "isn't") - 3 && <Stamp text="NOPE" x={540} y={1180} at={cue('hook', "isn't") - 3} size={190} />}</Stage>
  );
};

const Test: React.FC = () => {
  const f = useCurrentFrame(); const th = cue('test', 'thermometer'), fr = cue('test', 'front'), wa = cue('test', 'wait'), no = cue('test', "doesn't"); const day = lin(f, wa, no, 0, 1);
  return (
    <Stage top="#CFF2F0" bottom="#2E8A86"><S><Room wall="#CFF2F0" wall2="#B9E6E2" floor="#3E7C78" />{f > wa - 4 && <G x={800} y={800} s={sp(f, wa - 4, 9)}><circle r={120} fill="#fff" {...stroke} strokeWidth={15} /><path d={`M 0 0 V -84`} {...stroke} strokeWidth={14} transform={`rotate(${day * 1080})`} /><path d="M 0 0 V -56" {...stroke} strokeWidth={16} transform={`rotate(${day * 90})`} /><circle r={11} fill={RED} /></G>}
      <G x={270} y={1370} s={1.15}><Fan f={f} on={f > fr - 6} face={f > no ? 'oops' : 'smug'} /></G>{f > fr - 6 && <Wind f={f} x={510} y={920} w={260} n={3} gap={80} />}
      {f > th - 6 && <g><path d="M 830 1210 V 1370 M 740 1370 H 920" {...stroke} strokeWidth={24} /><G x={830} y={1120 + (1 - sp(f, th - 6, 11)) * 500} s={1.2}><Digi v="78°" /></G></g>}</S>
      <Head y={140} size={f < th - 5 ? 150 : f < wa - 4 ? 98 : 128} at={f < th - 5 ? 0 : f < wa - 4 ? th - 5 : f < no - 4 ? wa - 4 : no - 4}>{f < th - 5 ? <>test <Yel>it</Yel></> : f < wa - 4 ? <>add a <Yel>thermometer</Yel></> : f < no - 4 ? <>and <Yel>wait...</Yel></> : <>still <Yel>78°</Yel>!</>}</Head></Stage>
  );
};

const You: React.FC = () => {
  const f = useCurrentFrame(); const be = cue('you', 'Because'), ro = cue('you', 'room'), yo = cue('you', 'you', 0); const y = f > yo - 6; const p = f > be - 5;
  return (
    <Stage top={y ? '#2F86E8' : '#FFE3BD'} bottom={y ? '#0D2A66' : '#B8703A'} light="#DFF1FF" rays={y}><S>{!y && <Room />}{y && <rect x={-20} y={1180} width={1120} height={800} fill="#14306E" {...stroke} strokeWidth={13} />}
      <G x={250} y={1370} s={1.1}><Fan f={f} /></G><Wind f={f} x={460} y={850} w={340} n={4} gap={95} /><Person f={f} x={800} y={1130} s={1.62} flip mood="happy" shirt={PINK} hands={p && !y ? [[60, -60], [-70, -40]] : [[110, -190 + Math.sin(f / 5) * 10], [-110, -190]]} feet={FEET} bend={[1, -1]} blow={1} long />
      {p && !y && f > ro - 12 && <g transform={`translate(540 640) scale(${sp(f, ro - 12, 9)}) rotate(-6)`}><rect x={-230} y={-90} width={460} height={180} rx={40} fill="#fff" {...stroke} strokeWidth={14} /><T x={0} y={36} s={110}>room</T><path d="M -230 80 L 230 -80" stroke={INK} strokeWidth={46} strokeLinecap="round" /><path d="M -230 80 L 230 -80" stroke={RED} strokeWidth={26} strokeLinecap="round" /></g>}
      {y && <path d="M 620 560 Q 700 520 790 600" fill="none" stroke={YEL} strokeWidth={0} />}</S>
      <Head y={140} size={y ? 170 : 128} at={y ? yo - 6 : p ? be - 5 : 0}>{y ? <>it's <Cold>YOU</Cold></> : p ? <>not the <Yel>room</Yel></> : <>so why <Yel>ahhh?</Yel></>}</Head></Stage>
  );
};

const Blanket: React.FC = () => {
  const f = useCurrentFrame(); const wm = cue('blanket', 'warming'), bl = cue('blanket', 'blanket'), fa = cue('blanket', 'fan'), bw = cue('blanket', 'blows'); const k = sp(f, wm - 5, 12), off = lin(f, bw - 2, bw + 26, 0, 1); const cx = 640;
  return (
    <Stage top="#6A35C9" bottom="#22104F" light="#E9D2FF"><S><rect x={-20} y={1230} width={1120} height={800} fill="#3A1C78" {...stroke} strokeWidth={13} />
      {[2, 1, 0].map((i) => <path key={i} transform={`translate(${cx + off * (520 + i * 160)} ${1010 - off * i * 60}) scale(${k * (1 + i * 0.13 + Math.sin(f / 7 + i) * 0.02)}) rotate(${off * 24})`} d="M 0 -420 Q 150 -420 170 -230 Q 260 -60 200 160 Q 190 330 120 380 H -120 Q -190 330 -200 160 Q -260 -60 -170 -230 Q -150 -420 0 -420 Z" fill="#FF9A4A" opacity={(0.26 + (i === 0 ? 0.2 : 0)) * (1 - off * 0.6)} stroke="#FFD9A8" strokeWidth={7} strokeDasharray="26 22" />)}
      <Person f={f} x={cx} y={1080} s={1.62} flip mood={f > bw ? 'happy' : 'calm'} shirt={PINK} hands={f > bw ? [[110, -190], [-110, -190]] : [[70, 30], [-70, 30]]} feet={FEET} bend={f > bw ? [1, -1] : [1, 1]} long blow={f > bw ? 1 : 0} />
      {f > bl - 5 && f < bw && <g transform={`translate(${cx + 270} 520) scale(${sp(f, bl - 5, 9)})`}><T x={0} y={0} s={70} c="#FFD9A8" o>warm air</T></g>}
      {f > fa - 8 && <g transform={`translate(${lerp(f, fa - 8, fa + 6, -260, 200)} 1390)`}><g transform="scale(0.98)"><Fan f={f} face="smug" /></g></g>}{f > bw - 3 && <Wind f={f} x={380} y={850} w={620} n={5} gap={95} />}</S>
      <Head y={140} size={f < bl - 5 ? 118 : 124} at={f < bl - 5 ? 0 : f < bw - 4 ? bl - 5 : bw - 4}>{f < bl - 5 ? <>you <Hot>heat</Hot> the air</> : f < bw - 4 ? <>an air <Hot>blanket</Hot></> : <><Yel>whoosh!</Yel></>}</Head></Stage>
  );
};

const Sweat: React.FC = () => {
  const f = useCurrentFrame(); const dr = cue('sweat', 'dries'), wh = cue('sweat', 'when'), ta = cue('sweat', 'takes'); 
  return (
    <Stage top="#2F86E8" bottom="#0D2A66" light="#DFF1FF" rays><S><path d="M -20 1960 V 1130 Q 260 1050 540 1100 T 1100 1070 V 1960 Z" fill="#F2B48F" {...stroke} strokeWidth={16} /><path d="M -20 1220 Q 260 1140 540 1190 T 1100 1160" fill="none" stroke="#D98E68" strokeWidth={12} strokeDasharray="60 44" strokeLinecap="round" />
      {[0, 1, 2, 3, 4].map((i) => { const x = 140 + i * 200, y = 1060 + (i % 2) * 14; const g = lin(f, dr + i * 5, dr + 34 + i * 5, 0, 1), k = sp(f, 2 + i * 2, 9) * (1 - g * 0.8); return <g key={i}><g transform={`translate(${x} ${y}) scale(${k * 1.15})`}><path d="M 0 -110 Q 74 -20 56 24 Q 36 62 0 62 Q -36 62 -56 24 Q -74 -20 0 -110 Z" fill="#7FD0FF" {...stroke} strokeWidth={12} /><circle cx={-18} cy={-2} r={7} fill={INK} /><circle cx={18} cy={-2} r={7} fill={INK} /><path d="M -14 20 Q 0 32 14 20" fill="none" {...stroke} strokeWidth={7} /></g>
        {f > dr && [0, 1].map((j) => { const q = ((f - dr + i * 7 + j * 20) % 40) / 40; return <g key={j} opacity={Math.sin(q * Math.PI)}><path d={`M ${x + q * 160} ${y - 130 - q * 380} q 26 -26 0 -52 q -26 -26 0 -52`} fill="none" stroke="#E9F8FF" strokeWidth={15} strokeLinecap="round" />{f > ta - 6 && j === 0 && <Heat x={x + 50 + q * 160} y={y - 170 - q * 400} r={46} face />}</g>; })}</g>; })}
      {f < ta && <Wind f={f} x={60} y={640} w={860} n={3} gap={90} />}</S>
      <Head y={140} size={f < wh - 4 ? 112 : 124} at={f < wh - 4 ? 0 : ta - 6}>{f < wh - 4 ? <>sweat dries <Yel>faster</Yel></> : f > ta - 6 ? <>bye bye <Hot>heat</Hot></> : <>sweat dries...</>}</Head></Stage>
  );
};

const CouchS: React.FC = () => {
  const f = useCurrentFrame(); const co = cue('couch', 'couch'), sa = cue('couch', 'same'), fa = cue('couch', 'fan'), no = cue('couch', 'nothing');
  return (
    <Stage top="#FFE3BD" bottom="#B8703A"><S><Room /><G x={f > fa - 6 ? lerp(f, fa - 6, fa + 8, 540, 720) : 540} y={1350} s={f > fa - 6 ? 1.02 : 1.4 * (0.85 + 0.15 * sp(f, co - 5, 8))}><Couch face f={f} /></G>
      {f > sa - 6 && f < fa - 6 && <g><G x={300} y={640} s={0.95 * sp(f, sa - 6, 9)}><Digi v="78°" /></G><G x={780} y={640} s={0.95 * sp(f, sa, 9)}><Digi v="78°" /></G><T x={540} y={680} s={130} c="#fff" o>=</T><T x={300} y={820} s={66} c="#fff" o>couch</T><T x={780} y={820} s={66} c="#fff" o>room</T></g>}
      {f > fa - 6 && <g><G x={200} y={1390} s={0.95}><Fan f={f} face={f > no ? 'oops' : 'happy'} /></G><Wind f={f} x={400} y={920} w={240} n={3} gap={85} /></g>}</S>
      <Head y={140} size={f < sa - 6 ? 100 : f < fa - 6 ? 100 : 130} at={f < sa - 6 ? 0 : f < fa - 6 ? sa - 6 : no - 5 < f ? no - 5 : fa - 6}>{f < sa - 6 ? <>couches <Yel>don't sweat</Yel></> : f < fa - 6 ? <>same <Yel>temperature</Yel></> : f < no - 5 ? <>so the <Yel>fan</Yel>...</> : <>does <Yel>nothing</Yel></>}</Head>{f > no - 3 && <Stamp text="meh." x={720} y={760} at={no - 3} size={170} color="#7A4BE0" />}</Stage>
  );
};

const Motor: React.FC = () => {
  const f = useCurrentFrame(); const mo = cue('motor', 'motor'), po = cue('motor', 'power', 1), he = cue('motor', 'heat'), mu = cue('motor', 'much'), c2 = cue('motor', 'cold'); const hot = lin(f, mo, he, 0.2, 1);
  return (
    <Stage top="#C2456B" bottom="#3E0E24" light="#FFD6E4"><S><rect x={-20} y={1240} width={1120} height={800} fill="#5A1838" {...stroke} strokeWidth={13} />
      <g transform="translate(110 1100)"><rect x={-70} y={-110} width={140} height={200} rx={24} fill="#fff" {...stroke} strokeWidth={13} /><path d="M -22 -50 V -10 M 22 -50 V -10" {...stroke} strokeWidth={12} /><circle cy={36} r={13} fill={INK} /></g><path d="M 110 1140 Q 200 1370 420 1330 Q 520 1310 540 1240" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M 110 1140 Q 200 1370 420 1330 Q 520 1310 540 1240" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" />
      {f > mo - 4 && [0, 1, 2].map((i) => { const q = ((f * 1.4 + i * 14) % 42) / 42; const x = (1 - q) ** 3 * 110 + 3 * (1 - q) ** 2 * q * 170 + 3 * (1 - q) * q * q * 440 + q ** 3 * 540, y = (1 - q) ** 3 * 1140 + 3 * (1 - q) ** 2 * q * 1390 + 3 * (1 - q) * q * q * 1390 + q ** 3 * 1240; return <path key={i} transform={`translate(${x} ${y})`} d="M 10 -44 L -26 8 H -2 L -12 46 L 28 -10 H 4 Z" fill={YEL} {...stroke} strokeWidth={8} />; })}
      <G x={560} y={1250} s={1.45}><Fan f={f} face={null} hot={hot} c="#8FA3BF" /><g transform="translate(0 -400)"><rect x={-96} y={-66} width={192} height={132} rx={30} fill={`rgb(255,${Math.round(170 - hot * 90)},${Math.round(110 - hot * 60)})`} {...stroke} strokeWidth={13} /><T x={0} y={20} s={56}>motor</T></g></G>
      {f > po - 6 && [0, 1, 2, 3, 4, 5].map((i) => { const q = ((f - po + i * 9 + 200) % 50) / 50, a = -2.7 + i * 0.46; return <Heat key={i} x={560 + Math.cos(a) * (340 + q * 170)} y={670 + Math.sin(a) * (300 + q * 90)} r={46} face o={Math.min(1, (1 - q) * 3)} />; })}</S>
      <Head y={140} size={f < he - 5 ? 124 : 128} at={f < po - 5 ? 0 : f < mu - 8 ? he - 5 : f < c2 - 6 ? mu - 8 : c2 - 6}>{f < he - 5 ? <>power <Yel>in</Yel></> : f < mu - 8 ? <>heat <Hot>out</Hot></> : f < c2 - 6 ? <>not <Yel>much</Yel>...</> : <>but not <Cold>cold</Cold></>}</Head></Stage>
  );
};

const Leave: React.FC = () => {
  const f = useCurrentFrame(); const of = cue('leave', 'off'), pa = cue('leave', 'paying'), em = cue('leave', 'empty'); const p = f > pa - 5;
  return (
    <Stage top="#8FA3D8" bottom="#3A4470"><S><Room wall="#AFC0EA" wall2="#A0B2E0" floor="#4A5588" night />
      <g transform="translate(250 520)"><rect x={-80} y={-120} width={160} height={240} rx={26} fill="#fff" {...stroke} strokeWidth={14} /><rect x={-28} y={f > of && !p ? -4 : -66} width={56} height={72} rx={12} fill={f > of && !p ? '#C9CEDA' : TEAL} {...stroke} strokeWidth={10} /><T x={0} y={186} s={64} c="#fff" o>{f > of && !p ? 'OFF' : 'ON'}</T></g>
      <G x={p ? 540 : 700} y={1370} s={1.2}><Fan f={f} on={f < of || p} face={p ? 'smug' : f > of ? null : 'happy'} hot={p ? 0.7 : 0} /></G>
      {!p && <Person f={f} x={lin(f, 0, of, 480, 330)} y={1100} s={1.55} flip mood="happy" shirt={ORG} hands={[[lin(f, of - 12, of, 60, 50), lin(f, of - 12, of, -40, -290)], [-70, -20]]} feet={[[44 + Math.sin(f / 4) * 20, 160], [-44 - Math.sin(f / 4) * 20, 160]]} bend={[1, 1]} />}
      {p && [0, 1, 2, 3, 4, 5].map((i) => { const q = ((f - pa + i * 8) % 44) / 44; return <g key={i} transform={`translate(${150 + i * 160 + Math.sin(f / 6 + i) * 20} ${460 + q * 840}) rotate(${Math.sin(f / 5 + i) * 25})`} opacity={i % 2 ? 1 : 0.95}><rect x={-66} y={-34} width={132} height={68} rx={10} fill="#5FCB7C" {...stroke} strokeWidth={9} /><circle r={20} fill="#D9FFE3" stroke={INK} strokeWidth={5} /><T x={0} y={13} s={36}>$</T></g>; })}</S>
      <Head y={140} size={p ? 122 : 150} at={p ? (f > em - 5 ? em - 5 : pa - 5) : of - 5 < f ? of - 5 : 0}>{p ? (f > em - 5 ? <>for <Yel>nobody</Yel></> : <>paying for <Hot>heat</Hot></>) : f > of - 5 ? <Yel>click!</Yel> : <>leaving?</>}</Head></Stage>
  );
};

const HotDay: React.FC = () => {
  const f = useCurrentFrame(); const wa = cue('hot', 'warning'), n = cue('hot', '90'), dc = cue('hot', "don't"), cd = cue('hot', 'CDC'), ho = cue('hot', 'hotter');
  if (f < n - 14) return <Stage top="#FFB52E" bottom="#8A3A06" light="#FFF3B0" rays><S><g transform={`translate(540 880) scale(${1.3 * sp(f, wa - 6, 8)})`}><path d="M 0 -300 Q 30 -300 48 -268 L 320 190 Q 340 250 270 254 H -270 Q -340 250 -320 190 L -48 -268 Q -30 -300 0 -300 Z" fill={YEL} {...stroke} strokeWidth={20} /><path d="M 0 -120 V 60" {...stroke} strokeWidth={56} /><circle cy={160} r={34} fill={INK} /></g></S><Head y={150} size={150} at={0}>warning!</Head></Stage>;
  const deg = Math.round(lin(f, n - 12, n + 16, 78, 95));
  return (
    <Stage top="#FFB08A" bottom="#8A2A0E"><S><Room wall="#FFB98F" wall2="#FFA777" floor="#8E3F1A" sun /><G x={300} y={560} s={1.25}><Digi v={deg + '°'} c={deg > 90 ? '#D9261C' : INK} /></G>
      <G x={250} y={1390} s={1.02}><Fan f={f} face={f > dc ? 'oops' : 'happy'} hot={0.5} /></G><Wind f={f} x={450} y={880} w={300} n={4} gap={90} c="#FF9A5E" /><Person f={f} x={800} y={1130} s={1.6} flip mood={f > dc - 4 ? 'strain' : 'calm'} shirt={PINK} long hands={[[60, 40], [-60, 40]]} feet={FEET} bend={[1, 1]} />{f > cd - 5 && [0, 1, 2].map((i) => { const q = ((f - cd + i * 12) % 36) / 36; return <Heat key={i} x={470 + q * 260} y={940 + i * 100} r={44} face o={1 - q * 0.4} />; })}</S>
      <Head y={140} size={f < dc - 5 ? 150 : 120} at={f < dc - 5 ? n - 14 : f < cd - 5 ? dc - 5 : f < ho - 5 ? cd - 5 : ho - 5}>{f < dc - 5 ? <>over <Hot>90°</Hot>?</> : f < cd - 5 ? <>don't <Yel>count on it</Yel></> : f < ho - 5 ? <>the <Yel>CDC</Yel> says</> : <>even <Hot>hotter</Hot></>}</Head></Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const wi = cue('end', 'wind'), co = cue('end', 'cools'), pe = cue('end', 'person'), no = cue('end', 'not');
  if (f < co - 6) { const w = f > wi - 12; return <Stage top={w ? '#17A6A0' : '#6E7FA8'} bottom={w ? '#07403F' : '#1C2440'} light="#D6FFF9" rays={w}><S><rect x={-20} y={1240} width={1120} height={800} fill={w ? '#0B5553' : '#26305A'} {...stroke} strokeWidth={13} /><G x={w ? lerp(f, wi - 12, wi, 540, 300) : 540} y={1370} s={1.35}><Fan f={f} face={w ? 'happy' : 'oops'} /></G>{w && <Wind f={f} x={560} y={700} w={480} n={6} gap={95} />}{!w && <g transform={`translate(890 500) scale(${sp(f, 6, 9)})`}>{[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a})`} d="M 0 -110 V 110 M -30 -80 L 0 -52 L 30 -80 M -30 80 L 0 52 L 30 80" fill="none" stroke="#BFEAFF" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />)}<path d="M -110 -110 L 110 110" stroke={INK} strokeWidth={42} strokeLinecap="round" /><path d="M -110 -110 L 110 110" stroke={RED} strokeWidth={24} strokeLinecap="round" /></g>}</S><Head y={150} size={w ? 128 : 106} at={w ? wi - 12 : 0}>{w ? <>it makes <Yel>wind</Yel></> : <>doesn't make <Cold>cold</Cold></>}</Head></Stage>; }
  return (
    <Stage top="#6A35C9" bottom="#22104F" light="#E9D2FF" rays><S><rect x={-20} y={1240} width={1120} height={800} fill="#3A1C78" {...stroke} strokeWidth={13} />
      <Person f={f} x={280} y={1080} s={1.7} mood="happy" shirt={PINK} long blow={1} hands={[[110, -190], [-110, -190]]} feet={FEET} bend={[1, -1]} />{f > pe - 5 && <g transform={`translate(500 430) scale(${sp(f, pe - 5, 8)})`}><circle r={92} fill="#2ECC71" {...stroke} strokeWidth={15} /><path d="M -42 4 L -10 36 L 46 -34" fill="none" stroke="#fff" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" /></g>}
      <g transform="translate(790 1090)"><path d="M -200 260 V -90 L 0 -260 L 200 -90 V 260 Z" fill="#FFE3BD" {...stroke} strokeWidth={15} /><path d="M -240 -70 L 0 -280 L 240 -70" fill="none" stroke={INK} strokeWidth={56} strokeLinecap="round" strokeLinejoin="round" /><path d="M -240 -70 L 0 -280 L 240 -70" fill="none" stroke={ORG} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" /><g transform="translate(0 230) scale(0.5)"><Couch face f={f} /></g></g>{f > no - 5 && <g transform={`translate(790 590) scale(${sp(f, no - 5, 8)})`}><circle r={92} fill={RED} {...stroke} strokeWidth={15} /><path d="M -36 -36 L 36 36 M 36 -36 L -36 36" stroke="#fff" strokeWidth={26} strokeLinecap="round" /></g>}</S>
      <Head y={150} size={112} at={f < no - 5 ? co - 6 : no - 5}>{f < no - 5 ? <>cools the <Yel>person</Yel></> : <>not the <Yel>place</Yel></>}</Head></Stage>
  );
};

export const scenes = {
  hook: {C: Hook, hue: '#B8703A'}, test: {C: Test, hue: '#2E8A86'}, you: {C: You, hue: '#0D2A66'}, blanket: {C: Blanket, hue: '#22104F'}, sweat: {C: Sweat, hue: '#0D2A66'}, couch: {C: CouchS, hue: '#B8703A'},
  motor: {C: Motor, hue: '#3E0E24'}, leave: {C: Leave, hue: '#3A4470'}, hot: {C: HotDay, hue: '#8A2A0E'}, end: {C: End, hue: '#22104F'},
};
