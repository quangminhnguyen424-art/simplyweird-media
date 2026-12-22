const W=1080,H=1920;let C;
const seg=id=>D.segs.find(s=>s.id===id);
const nz=w=>w.toLowerCase().replace(/[^a-z0-9-]/g,'');
const cue=(id,w,n=0)=>{const a=seg(id).words.filter(x=>nz(x[0])===w);if(!a[n])throw Error(id+' '+w);return a[n][1]};
const env=(k,t)=>{const i=t*30,a=D.env[k],j=Math.floor(i);return mixn(a[j]||0,a[j+1]||0,i-j)};
const blinkAt=(t,o=0)=>{const p=((t+o)%3.1);return p<.16?Math.sin(p/.16*Math.PI):0};
const F=(px,f='Anton')=>px+'px '+f;
function T(s,x,y,px,col='#fff',al='center',font='Anton',st,sw){C.font=F(px,font);C.textAlign=al;C.textBaseline='alphabetic';if(st){C.strokeStyle=st;C.lineWidth=sw||10;C.lineJoin='round';C.strokeText(s,x,y)}C.fillStyle=col;C.fillText(s,x,y)}
const pop=(t,a,d=.32)=>t<a?0:back((t-a)/d);
function at(x,y,s,f,r=0){if(s<=0)return;C.save();C.translate(x,y);C.rotate(r);C.scale(s,s);f();C.restore()}
const cam=(z,cx,cy,f,r=0)=>{C.save();C.translate(W/2,960);C.rotate(r);C.scale(z,z);C.translate(-cx,-cy);f();C.restore()};

/* ---------- places ---------- */
function studio(t,dim=0){
  C.fillStyle=lg(C,0,0,0,1300,'#0a1540','#15307c','#2350b4');C.fillRect(-200,-200,W+400,2400);
  // dotted globe wall
  C.save();for(let r=0;r<17;r++)for(let i=0;i<24;i++){const x=(i*62-((t*14)%62))-60+(r%2)*31,y=60+r*56;const v=Math.sin(i*.9+r*.7+Math.floor(t*.2))+Math.sin(i*.37-r*1.3);if(v>.1){C.fillStyle=`rgba(120,190,255,${.10+.16*Math.abs(Math.sin(t*1.3+i+r))})`;C.beginPath();C.arc(x,y,13,0,TAU);C.fill()}}C.restore();
  for(let i=0;i<5;i++){const x=((i*290+t*46)%1500)-220;C.fillStyle='rgba(120,200,255,.09)';P(C,`M${x} -50 L${x+130} -50 L${x-250} 1500 L${x-380} 1500Z`,'rgba(130,200,255,.085)')}
  for(const x of[20,1000]){rr(C,x,-20,60,1500,8,lg(C,x,0,x+60,0,'#0c1a4c','#3f74e0','#0c1a4c'));rr(C,x+24,-20,12,1500,6,'#bfe3ff')}
  C.fillStyle=rg(C,540,520,60,760,'rgba(120,180,255,.45)','rgba(20,50,140,0)');C.fillRect(-200,-200,W+400,1900);
}
function desk(t,y=1160){
  P(C,`M-60 ${y+40} Q540 ${y-40} 1140 ${y+40} L1140 2000 L-60 2000Z`,lg(C,0,y,0,1900,'#d9e7fb','#7da2d8','#1b2f66','#0b153a'));
  P(C,`M-60 ${y+40} Q540 ${y-40} 1140 ${y+40}`,'','#fff',10);P(C,`M-60 ${y+90} Q540 ${y+10} 1140 ${y+90}`,'','rgba(216,31,44,.95)',18);
  for(let i=0;i<3;i++)P(C,`M${-60} ${1560+i*110} Q540 ${1490+i*110} 1140 ${1560+i*110}`,'','rgba(120,180,255,.25)',5);
}
function skyline(off,base,h,col,seed,win){for(let i=-1;i<13;i++){const w=130,x=i*w-((off%w)+w)%w,id=i+Math.floor(off/w)+seed;const hh=h*(.45+.55*rnd(id));C.fillStyle=col;C.fillRect(x,base-hh,w+1,hh);if(win){C.fillStyle=win;for(let r=0;r<Math.floor(hh/54)-1;r++)for(let q=0;q<3;q++)if(rnd(id*31+r*7+q)>.35)C.fillRect(x+18+q*36,base-hh+24+r*54,20,28)}}}
function tree(x,y,s){at(x,y,s,()=>{rr(C,-16,-150,32,160,8,'#7a4b2c');for(const[a,b,r,k]of[[0,-250,110,'#3f9b57'],[-80,-190,80,'#378a4c'],[84,-196,84,'#46a860'],[-24,-290,60,'#5cbc72']])el(C,a,b,r,r*.9,k)})}
function park(t,off=0,hor=900){
  C.fillStyle=lg(C,0,0,0,hor,'#58b4ee','#a9dcf8','#fdeccb');C.fillRect(-200,-300,W+400,hor+400);
  el(C,840,210,90,90,'rgba(255,248,210,.95)');el(C,840,210,150,150,'rgba(255,248,210,.25)');
  for(let i=0;i<4;i++){const x=((i*380-t*10-off*.05)%1520+1520)%1520-220,y=170+rnd(i)*220;el(C,x,y,110,36,'rgba(255,255,255,.85)');el(C,x+50,y-28,62,42,'rgba(255,255,255,.85)');el(C,x-40,y-18,48,32,'rgba(255,255,255,.85)')}
  skyline(off*.15,hor,520,'#9db9d6',3);skyline(off*.3+40,hor,340,'#7794bb',40,'rgba(255,240,190,.55)');
  C.fillStyle=lg(C,0,hor-60,0,hor+120,'#5db46d','#83c96f');C.fillRect(-200,hor-40,W+400,240);
  for(let i=-1;i<6;i++){const st=310,x=i*st-((off*.6)%st)+80;tree(x,hor+50,.95+.25*rnd(i+Math.floor(off*.6/st)+9))}
  C.fillStyle=lg(C,0,hor+120,0,1920,'#e4d3b4','#c9ae86','#a98b64');C.fillRect(-200,hor+120,W+400,1300);
  C.fillStyle='rgba(255,255,255,.35)';C.fillRect(-200,hor+116,W+400,8);
  for(let r=0;r<7;r++){const y=hor+170+r*r*22+r*40;P(C,`M-200 ${y} L1280 ${y}`,'','rgba(120,85,50,.25)',4);for(let i=-1;i<9;i++){const w=150+r*34,x=i*w-(off*(1)%w)+(r%2)*w/2;P(C,`M${x} ${y} L${x} ${y+40+r*44}`,'','rgba(120,85,50,.18)',4)}}
}
function breadStatue(x,y,s){at(x,y,s,()=>{P(C,'M-130 0 L-110 -200 L110 -200 L130 0Z',lg(C,-130,0,130,0,'#d5d9df','#9aa3b0'));rr(C,-135,-224,270,32,6,'#e7eaef');rr(C,-80,-150,160,74,6,'#c39a3a');T('BREAD',0,-96,46,'#5b3d06');P(C,'M-130 -236 C-150 -330 -110 -372 0 -372 C110 -372 150 -330 130 -236Z',lg(C,-130,-370,130,-230,'#ffe89a','#e7b23c','#a8741a'));for(let i=0;i<3;i++)P(C,`M${-70+i*64} -350 q20 34 6 60`,'','#a8741a',10)})}

/* ---------- broadcast graphics ---------- */
const LT=[ // [start, tag, headline, sub, color]
 ()=>[0,'BREAKING','PIGEONS ARE WALKING WEIRD','City on edge. Statues nervous.'],
 ()=>[seg('w2').t0,'LIVE','GOING TO THE SCENE','Henrietta Cluck, field reporter'],
 ()=>[seg('h1').t0,'LIVE','CHAOS AT BREAD PARK','Henrietta Cluck, field reporter'],
 ()=>[cue('h1','but')+.1,'REPLAY','THAT IS NOT A BOB','Our experts are three owls and a protractor'],
 ()=>[seg('h2').t0,'REPLAY','HEAD STOPS. BODY DOESN\'T.','Nobody is holding his head. We checked.'],
 ()=>[seg('w3').t0,'BREAKING','HEAD FREEZES IN MID-AIR','Walrus baffled'],
 ()=>[seg('h3').t0+.3,'LIVE','GARY, LOCAL PIGEON','Has lived on this bench since Tuesday'],
 ()=>[seg('w4').t0,'BREAKING','WALRUS DEMANDS PROOF','"I have standards," says walrus'],
 ()=>[seg('h4').t0,'ARCHIVE','1978: PIGEON JOINS A GYM','Study: B. J. Frost, J. Experimental Biology'],
 ()=>[seg('w5').t0,'BREAKING','IT\'S A NECK CAMERA','Batteries not included. Neck included.'],
 ()=>[seg('g2').t0,'LIVE','GARY: "YOU\'RE THE WEIRD ONES"','Humans yet to respond'],
 ()=>[seg('w6').t0,'JUST IN','CHICKENS DO IT TOO','Our reporter is a chicken'],
 ()=>[seg('w6').t1,'LIVE','REPORTER SUDDENLY QUIET','Awkward'],
 ()=>[seg('w7').t0,'GOOD NIGHT','WALRUS: "I HAVE NO NECK"','More news when something else wobbles'],
];
let LTT;
const TICK='BREAD PRICES UP 4 CRUMBS   •   LOCAL CAT "JUST LOOKING"   •   STATUE HIT AGAIN, THIRD TIME TODAY   •   DOG FINDS STICK, REFUSES INTERVIEW   •   WEATHER: SOME   •   SEAGULL DENIES FRENCH FRY THEFT   •   ';
function lower(t){
  LTT=LTT||LT.map(f=>f());let i=LTT.length-1;while(i>0&&t<LTT[i][0])i--;const[a,tag,h,s]=LTT[i];
  const p=i?eo((t-a)/.3):1,y=1292;
  C.save();C.shadowColor='rgba(0,0,30,.45)';C.shadowBlur=0;
  C.fillStyle='rgba(6,12,40,.35)';C.fillRect(0,y+10,W,226);
  C.save();C.beginPath();C.rect(0,y-62,W,300);C.clip();
  C.translate((p-1)*1100,0);
  const live=tag==='LIVE';C.font=F(44);const tw=C.measureText(tag).width+(live?92:56);
  P(C,`M0 ${y-58} L${tw+34} ${y-58} L${tw+8} ${y+4} L0 ${y+4}Z`,lg(C,0,y-58,0,y,'#f0303c','#b90f20'));
  if(live&&(t*2%2)<1.4)el(C,46,y-27,13,13,'#fff');T(tag,live?74:36,y-10,44,'#fff','left');
  C.fillStyle=lg(C,0,y,0,y+104,'#ffffff','#dfe7f4');C.fillRect(0,y,W,104);
  let px=82;C.font=F(px);while(C.measureText(h).width>990)C.font=F(--px);T(h,36,y+52+px*.36,px,'#0d1b4d','left');
  C.fillStyle=lg(C,0,y+104,0,y+168,'#1d3b98','#0f2263');C.fillRect(0,y+104,W,62);T(s,36,y+150,42,'#d7e6ff','left',"'Barlow Condensed'");
  C.restore();
  C.fillStyle='#f2c12e';C.fillRect(0,y+166,W,54);C.save();C.beginPath();C.rect(0,y+166,W,54);C.clip();C.font="36px 'Barlow Condensed'";const w=C.measureText(TICK).width;const x=-(t*150%w);T(TICK,x,y+206,36,'#2a1c00','left',"'Barlow Condensed'");T(TICK,x+w,y+206,36,'#2a1c00','left',"'Barlow Condensed'");C.restore();
  C.restore();
}
function bug(t){
  P(C,'M40 72 L300 72 L284 142 L40 142Z','#d81f2c');T('TUSK',58,128,58,'#fff','left');P(C,'M292 72 L474 72 L458 142 L276 142Z','#fff');T('NEWS',300,128,58,'#0d1b4d','left');
  C.save();C.globalAlpha=.9;rr(C,878,78,160,58,10,'rgba(8,16,50,.75)');T('6:0'+Math.floor(2+t/30)+' PM',958,121,40,'#fff','center',"'Barlow Condensed'");C.restore();
}
function captions(t){
  const s=D.segs.find(s=>t>=s.t0-.03&&t<s.t1+.12);if(!s)return;const g=[];s.words.forEach((w,i)=>{const c=g[g.length-1];const len=c?c.reduce((a,x)=>a+x[0].length+1,0):0;if(!c||c.length>=4||len+w[0].length>19||/[.?!]$/.test(s.words[i-1][0]))g.push([w]);else c.push(w)});
  let k=0;g.forEach((c,i)=>{if(t>=c[0][1]-.05)k=i});const c=g[k];const p=.86+.14*back((t-c[0][1]+.06)/.18);
  C.font=F(92);const sp=24,ws=c.map(w=>C.measureText(w[0].toUpperCase()).width);const tot=ws.reduce((a,b)=>a+b,0)+sp*(c.length-1);const z=Math.min(1,980/tot);
  at(540,1160,p*z,()=>{let x=-tot/2;rr(C,x-28,-88,tot+56,116,12,'rgba(5,10,34,.82)');c.forEach((w,i)=>{const on=t>=w[1]-.03;T(w[0].toUpperCase(),x,12,92,on&&(i===c.length-1||t<c[i+1][1]-.03)?'#ffd532':'#fff','left');x+=ws[i]+sp})});
}
function wipe(t,a){const p=(t-a+.14)/.4;if(p<0||p>1)return;const x=mixn(-1500,1500,p);P(C,`M${x} -10 L${x+760} -10 L${x+360} 1930 L${x-400} 1930Z`,'#d81f2c');P(C,`M${x+760} -10 L${x+960} -10 L${x+560} 1930 L${x+360} 1930Z`,'#fff');P(C,`M${x-140} -10 L${x} -10 L${x-400} 1930 L${x-540} 1930Z`,'#0d1b4d');C.save();C.translate(x+190,700);T('TUSK',0,0,230,'#fff');C.restore()}

/* ---------- acting helpers ---------- */
const wal=(t,o={})=>{const m=env('w',t);walter(C,{x:540,y:640,s:1,t,mouth:m,blink:Math.max(blinkAt(t),o.lid||0),tilt:Math.sin(t*2.1)*.015+m*.02*Math.sin(t*9),...o,y:(o.y??640)-m*7})};
const hen=(t,o={})=>{const m=env('h',t);henFront(C,{x:540,y:560,s:1,t,mouth:m,blink:blinkAt(t,1),brow:m*.6,tilt:Math.sin(t*3.2)*.04,hy:-m*10,hx:Math.sin(t*4)*5,...o})};
function box(x,y,w,h,f,lab){C.save();rr(C,x-8,y-8,w+16,h+16,14,'#fff');C.beginPath();C.roundRect(x,y,w,h,8);C.clip();f();C.restore();if(lab){C.font=F(38);const tw=C.measureText(lab).width+40;P(C,`M${x} ${y+h-58} L${x+tw+16} ${y+h-58} L${x+tw} ${y+h} L${x} ${y+h}Z`,'#d81f2c');T(lab,x+18,y+h-15,38,'#fff','left')}}
function arrow(x0,y0,x1,y1,p,col='#ffd532',w=16){if(p<=0)return;const x=mixn(x0,x1,p),y=mixn(y0,y1,p),a=Math.atan2(y1-y0,x1-x0);P(C,`M${x0} ${y0} L${x} ${y}`,'',col,w);C.save();C.translate(x,y);C.rotate(a);P(C,'M-34 -30 L10 0 L-34 30',''  ,col,w);C.restore()}
function tag(s,x,y,sz,p,bg='#ffd532',col='#0d1b4d',r=0){at(x,y,p,()=>{C.font=F(sz);const w=C.measureText(s).width;rr(C,-w/2-26,-sz*.62,w+52,sz*1.24,12,bg);T(s,0,sz*.36,sz,col)},r)}
function human(x,y,s,t,ph,coat,skin,hair){at(x,y,s,()=>{const c=t*1.7+ph;const sw=Math.sin(c*Math.PI)*70,b=-Math.abs(Math.cos(c*Math.PI))*26,w=Math.sin(c*Math.PI)*.10;
  P(C,`M-16 -430 Q${-10+sw*.4} -220 ${sw} -10`,'','#2c3a5e',58);P(C,`M16 -430 Q${10-sw*.4} -220 ${-sw} -10`,'','#384a76',58);P(C,`M${sw-20} -4 L${sw+50} -4`,'','#1a1d28',34);P(C,`M${-sw-20} -4 L${-sw+50} -4`,'','#1a1d28',34);
  C.translate(0,b);C.rotate(w);P(C,'M-92 -400 C-104 -560 -90 -700 0 -708 C90 -700 104 -560 92 -400Z',coat);P(C,`M-80 -660 Q${-130+sw} -560 ${-60+sw} -440`,'',coat,44);
  C.translate(0,-712);C.rotate(w*2.2);rr(C,-24,-40,48,60,10,skin);el(C,0,-100,74,84,skin);P(C,'M-80 -100 C-90 -210 90 -214 80 -100 C60 -150 -50 -150 -80 -100Z',hair);el(C,22,-96,8,10,'#222');el(C,56,-96,7,10,'#222');P(C,'M18 -58 Q40 -44 58 -60','','#8a3b2c',7);el(C,74,-84,16,13,skin);})}
function pov(t,blur,off){const f=dx=>{C.save();C.translate(dx,0);C.save();C.translate(540,700);C.scale(1.35,1.35);C.translate(-540,-700);park(t,off,820);breadStatue(720,1080,1.0);human(300,1150,.75,t*0,0.25,'#e0574b','#d79a72','#3b2417');C.restore();C.restore()};
  if(blur>.02){const n=9;for(let i=0;i<n;i++){C.globalAlpha=1/(i+1);f((i-(n-1)/2)*blur*46)}C.globalAlpha=1}else f(0);
  // pigeon-cam mask
  C.save();C.beginPath();C.rect(-10,-10,1100,1940);C.ellipse(540,640,600,610,0,0,TAU,true);C.fillStyle='rgba(8,8,20,.86)';C.fill();C.restore();T('PIGEON CAM',540,232,64,'#fff')}

/* ---------- shots ---------- */
const S=[];const shot=(t,f)=>S.push([t,f]);const wipes=[];
function build(){
 const p=cue('w1','pigeons')-.05,why=cue('w1','why')-.06;
 shot(0,t=>{cam(1+.06*eo(t/1.1),540,940,()=>{studio(t);T('BEAKING',540,360,220,'#fff','center','Anton','#0a1540',22);
   wal(t+0,{y:800,s:.98,brow:.4});desk(t)});P(C,'M330 388 L780 388 L750 500 L300 500Z','#d81f2c');T('NEWS',540,488,116,'#fff')});
 shot(p,t=>{const k=t-p,cy=k*2.6;C.save();cam(1.0+.05*k,540,960,()=>{park(t,cy*STEP*1.15,820);breadStatue(1500-cy*STEP*.75,960,1);pigeon(C,{x:210,y:1000,s:.62,cyc:cy+.35,blink:blinkAt(t)});pigeon(C,{x:930,y:985,s:.55,cyc:cy+.7,blink:blinkAt(t,.5)});pigeon(C,{x:500,y:1090,s:1.5,cyc:cy,blink:blinkAt(t,1)})});C.restore();
   tag('BOB BOB BOB',540,300,96,pop(t,p+.7)*(1+.05*Math.sin(t*16)),'#ffd532','#0d1b4d',-.04)});
 shot(why,t=>{const k=t-why;cam(1.75+.25*eo(k/.4),540,845,()=>{studio(t);wal(t,{y:700,brow:-.7,lx:0})});T('WHY?',540,335,190,'#ffd532','center','Anton','#0a1540',24)});
 const w2=seg('w2').t0;wipes.push(w2);
 shot(w2,t=>{const k=t-w2,q=eo(k/.45);studio(t);desk(t,1400);box(60,180,960,440,()=>{C.save();C.translate(0,110);C.translate(540,330);C.scale(.8,.8);C.translate(-540,-600);studio(t);wal(t,{y:620,lx:.3,ly:.4});C.restore()},'STUDIO');
   C.save();C.translate((1-q)*1100,0);box(60,650,960,430,()=>{C.save();C.translate(0,560);C.save();C.translate(0,-120);park(t,0,560);C.restore();const g=t>cue('w2','henrietta',1)+.35;hen(t,{x:560,y:300,s:.72,blink:g?blinkAt(t,.3):0,lx:g?0:.9,brow:g?.8:0,mouth:0});C.restore()},'BREAD PARK  ·  LIVE');C.restore()});
 const h1=seg('h1').t0,st=cue('h1','step')-.05,but=cue('h1','but')-.02,sl=cue('h1','slowed'),no=cue('h1','that');wipes.push(h1);
 shot(h1,t=>{cam(1.04+.02*Math.sin(t*2),540+Math.sin(t*5)*5,960+Math.sin(t*6.3)*5,()=>{park(t,0,900);breadStatue(170,1080,.9);for(let i=0;i<3;i++)pigeon(C,{x:-200+((t-h1)*260+i*470)%1500,y:1090+i*22,s:.42,cyc:(t-h1)*260/(STEP*.42)+i*.4});hen(t,{x:590,y:560,s:1.0,brow:.9})})});
 shot(st,t=>{const ws=[0,1].flatMap(n=>[['STEP',cue('h1','step',n)],['BOB',cue('h1','bob',n)]]);let i=0;ws.forEach((w,j)=>{if(t>=w[1]-.05)i=j});const bob=i%2;const k=t-st;
   // cyc: body steps on STEP, head thrusts on BOB
   let cy=0;ws.forEach((w,j)=>{const e=(ws[j+1]?ws[j+1][1]:but);const q=cl((t-w[1])/Math.max(.2,(e-w[1])));if(t>=w[1]-.05)cy=Math.floor(j/2)+(j%2?.6+.4*eo(q*1.6):.6*q)});
   const big=bob?[1.7,690,560]:[1.5,560,900];cam(big[0],big[1],big[2]+130,()=>{park(t,cy*STEP*1.6,860);pigeon(C,{x:520,y:1130,s:1.6,cyc:cy})});
   tag(ws[i][0]+'!',bob?300:540,300,170,pop(t,ws[i][1]-.05,.2),bob?'#d81f2c':'#ffd532',bob?'#fff':'#0d1b4d',bob?-.08:.06)});
 const vhs=(t,a)=>{for(let i=0;i<9;i++){const y=(rnd(i+Math.floor(t*14))*1300);C.fillStyle=`rgba(255,255,255,${.05+.1*rnd(i*3)})`;C.fillRect(0,y,W,3+rnd(i)*9)}C.fillStyle='rgba(20,40,120,.10)';C.fillRect(0,0,W,1290);for(let y=0;y<1290;y+=6){C.fillStyle='rgba(0,0,0,.07)';C.fillRect(0,y,W,2)}};
 wipes.push(but);
 shot(but,t=>{const k=t-but;const rew=t<sl+.15;const cy=rew?3-k*5:.1+(t-sl-.15)*.52;cam(1.15,560,860,()=>{park(t,cy*STEP*1.5,860);pigeon(C,{x:470,y:1120,s:1.5,cyc:cy})});vhs(t);
   T(rew?'◀◀ REWIND':'▶ SLOW-MO',70,250,72,'#fff','left','Anton','#0a1540',12);T('00:0'+(rew?3:1)+':'+String(Math.floor((t*30)%30)).padStart(2,'0'),70,318,46,'#ffd532','left',"'Barlow Condensed'",'#0a1540',8);
   if(t>no){const z=mixn(2.4,1,eo((t-no)/.16));C.save();C.translate(520,900);C.rotate(-.08);C.scale(z,z);C.globalAlpha=cl((t-no)/.06);rr(C,-370,-120,740,220,24,'rgba(255,255,255,.94)');C.lineWidth=14;C.strokeStyle='#d81f2c';C.stroke();T('NOT A BOB',0,58,172,'#d81f2c');C.restore()}});
 const h2=seg('h2').t0,sh=cue('h2','shoots'),fr=cue('h2','freezes'),wh=cue('h2','body'),me=cue('h2','meet');
 shot(h2,t=>{ // forensic
   let cy;if(t<sh)cy=.42+.18*cl((t-h2)/(sh-h2));else if(t<fr)cy=.6+.4*eo((t-sh)/.42);else if(t<me+.3)cy=1+.58*eio((t-fr-.45)/(me+.3-fr-.45));else cy=1.58+.02*cl(t-me);
   const s=2.0,x0=150,gx=x0+cy*STEP*s;
   C.fillStyle=lg(C,0,0,0,1300,'#0b1c4e','#123a86');C.fillRect(0,0,W,H);for(let i=0;i<14;i++){P(C,`M${i*84} 0 L${i*84} 1300`,'','rgba(150,200,255,.16)',i%2?2:4)}for(let i=0;i<17;i++)P(C,`M0 ${i*84} L1080 ${i*84}`,'','rgba(150,200,255,.12)',2);
   C.fillStyle='#d9c7a2';C.fillRect(0,1050,W,900);C.fillStyle='#fff';C.fillRect(0,1046,W,6);for(let i=0;i<12;i++){P(C,`M${i*96+30} 1050 l0 ${i%2?22:40}`,'','#8c7650',5)}
   const hx=c=>x0+c*STEP*s+(112+headRel(c)+14)*s;const lock=hx(1.0),old=hx(.5);
   // ghost of old head place
   if(t>sh){C.save();C.globalAlpha=.75;C.setLineDash([16,14]);P(C,`M${old} 190 L${old} 1040`,'','#9fc6ff',5);C.restore()}
   pigeon(C,{x:gx,y:1056,s,cyc:cy});
   if(t>sh&&t<fr+.1){for(let i=0;i<4;i++)P(C,`M${old-90-i*18} ${200+i*46} l${90+i*14} 0`,'','rgba(255,213,50,.9)',10);arrow(old,150+40,lock+10,190,eo((t-sh)/.35));tag('1. SHOOT',300,640-280,96,pop(t,sh))}
   if(t>=fr){const p=eo((t-fr)/.25);P(C,`M${lock} ${1040-860*p} L${lock} 1040`,'','#ff3b48',9);const pz=1+.1*Math.max(0,1-(t-fr)*3);C.save();C.translate(lock,236);C.scale(pz,pz);C.strokeStyle='#ff3b48';C.lineWidth=9;C.beginPath();C.arc(0,0,96*(2-p),0,TAU);C.stroke();C.restore();
     if(t<wh)tag('2. FREEZE',290,380,96,pop(t,fr),'#ff3b48','#fff')}
   if(t>=wh){tag('3. BODY CATCHES UP',320,330,62,pop(t,wh));arrow(120,985,360,985,eo((t-wh)/.5),'#ffd532',18)}
   T('HEAD: '+(t>sh&&t<fr?'MOVING':'STILL'),60,232,56,t>sh&&t<fr?'#ffd532':'#ff6b75','left',"Anton");});
 const w3=seg('w3').t0;wipes.push(w3);
 shot(w3,t=>{cam(1.4+.12*(t-w3),540,920,()=>{studio(t);wal(t,{y:700,brow:1,ly:-.1})})});
 const h3=seg('h3').t0;wipes.push(h3);
 const gary=(t,o)=>pigeon(C,{cap:1,mouth:env('g',t),blink:Math.max(blinkAt(t,.7),.22),cyc:.15,lock:1,...o});
 shot(h3,t=>{const sir=t>cue('h3','sir')-.1;cam(1.0+.03*(t-h3),540,960,()=>{park(t,120,880);breadStatue(860,1040,1.05);rr(C,560,1040,560,40,10,'#8a5a34');rr(C,560,1090,560,30,10,'#744a2a');rr(C,620,1120,36,200,6,'#3b414f');
   hen(t,{x:300,y:560,s:.86,lx:sir?1:.1,ly:sir?.3:0,mic:1,mx:sir?mixn(-60,130,eo((t-cue('h3','sir'))/.3)):-60,mr:sir?.35:-.1});gary(t,{x:800,y:1040,s:1.05,flip:-1,look:sir?.6:0,blink:.35})})});
 const g1=seg('g1').t0,mv=cue('g1','if')-.05,ey=cue('g1','you')-.08,nk=cue('g1','i',0)-.05,pk=cue('g1','so')-.02,cu=cue('g1','then')-.02;
 shot(g1,t=>{cam(1.08,540,900,()=>{park(t,200,840);breadStatue(120,1040,1.2);rr(C,200,1110,1000,50,10,'#8a5a34');gary(t,{x:620,y:1112,s:1.85,flip:-1,look:.5,blink:.4});
   C.save();C.translate(110,640);C.rotate(1.1);rr(C,-20,20,40,300,16,'#22252e');el(C,0,-10,52,58,rg(C,-12,-26,4,70,'#8d94a5','#3b4150','#1b1e28'));rr(C,-56,60,112,78,10,'#d81f2c');C.restore()})});
 shot(mv,t=>{const k=t-mv;pov(t,cl((t-cue('g1','moving')+.35)/.2)*(1+.25*Math.sin(t*20)),k*620);if(t>cue('g1','blur')-.05)T('BLUR',540,660,300,'rgba(255,255,255,.92)','center','Anton','#0a1540',24)});
 shot(ey,t=>{const k=t-ey;cam(2.15,540,640,()=>{park(t,0,900);hen(t,{x:540,y:590,s:1,lx:Math.sin(k*9),blink:0,brow:.5,mic:0,tilt:0})});tag('YOUR FIX: EYES',540,235,96,pop(t,ey+.2))});
 shot(nk,t=>{const k=t-nk;cam(1.25,610,720,()=>{park(t,200,840);rr(C,-200,1110,1500,50,10,'#8a5a34');gary(t,{x:520,y:1112,s:1.9,flip:1,cyc:.6+.0+.4*(.5+.5*Math.sin(k*7)),glow:.5+.5*Math.sin(k*12),look:.2})});tag('GARY\'S FIX: NECK',540,300,92,pop(t,nk+.15),'#d81f2c','#fff')});
 shot(pk,t=>{const b=.5*(1-cl((t-pk)/.18));pov(t,b,1400);const p=pop(t,cue('g1','park')-.02,.25),r=250/Math.max(.3,p);C.strokeStyle='#5dff8f';C.lineWidth=12;for(const a of[-1,1])for(const b2 of[-1,1]){C.beginPath();C.moveTo(540+a*r,640+b2*(r-90));C.lineTo(540+a*r,640+b2*r);C.lineTo(540+a*(r-90),640+b2*r);C.stroke()}if(p>.5)tag('PARKED. CRISP.',540,980,74,p,'#5dff8f','#06301a')});
 shot(cu,t=>{const k=t-cu;const cy=1.6+k*1.9;cam(1.1,560,900,()=>{park(t,cy*STEP*1.4,860);pigeon(C,{x:460,y:1120,s:1.45,cyc:cy,cap:1,mouth:env('g',t),blink:.3})})});
 const w4=seg('w4').t0;wipes.push(w4);
 shot(w4,t=>{cam(1.3,600,1000,()=>{studio(t);wal(t,{x:540,y:760,brow:-.8,lid:.34,lx:.8,tilt:.08});desk(t,1230)},-.02)});
 const h4=seg('h4').t0,kw=cue('h4','they')-.05,rm=cue('h4','but')-.02,bb=cue('h4','and')-.05,ss=cue('h4','stopped')-.05;wipes.push(h4);
 shot(h4,t=>{const k=t-h4,cy=k*2.3,j=Math.sin(Math.floor(t*12)*7.7)*2.5;const zoom=t>bb?1.55:1+.05*k/4;
   C.fillStyle='#120c06';C.fillRect(0,0,W,H);
   C.save();C.beginPath();C.roundRect(30,170,1020,1110,40);C.clip();cam(zoom,t>bb?640:540,t>bb?760:960,()=>{C.translate(j,j*.6);
     C.fillStyle=lg(C,0,0,0,1300,'#e9d6ae','#c8ab78');C.fillRect(-100,0,1300,1400);for(let i=0;i<12;i++){C.fillStyle='rgba(110,75,35,.13)';C.fillRect(i*110-20,0,8,1000)}
     
     el(C,930,320,80,80,'#5a3a18');el(C,930,320,67,67,'#f6ead0');P(C,'M930 320 L930 270 M930 320 L968 334','','#5a3a18',9);
     C.fillStyle='#a58250';C.fillRect(-100,1090,1300,400);
     // scientists
     for(const[x,h,f]of[[165,0,1],[985,30,-1]])at(x,1180-h,.98,()=>{C.scale(f,1);P(C,'M-120 0 C-130 -330 -110 -470 0 -480 C110 -470 130 -330 120 0Z','#efe3c8');P(C,'M0 -470 L0 0','','#b79a69',6);el(C,0,-560,78,88,'#c99b68');P(C,'M-82 -560 C-96 -680 96 -684 82 -560 C60 -620 -60 -620 -82 -560Z','#4b3015');C.lineWidth=8;C.strokeStyle='#2f1d0b';C.beginPath();C.arc(4,-560,24,0,TAU);C.moveTo(76,-560);C.arc(52,-560,24,0,TAU);C.stroke();P(C,'M-26 -500 Q20 -476 54 -504','#4b3015');rr(C,30,-370,150,190,8,'#6e4c26');rr(C,42,-350,126,158,4,'#fbf2dc');for(let i=0;i<4;i++)P(C,`M56 ${-324+i*32} l${90-i*12} 0`,'','#a58250',6)});
     // treadmill
     rr(C,250,1066,620,76,36,'#3b2712');rr(C,262,1050,596,34,17,'#1d1208');for(let i=0;i<8;i++){const x=270+(((i*76-cy*STEP*1.25)%608)+608)%608;C.fillStyle='#8c6a3c';if(x<846)C.fillRect(x,1053,10,28)}
     P(C,'M812 1066 L872 700 L940 700','','#3b2712',22);rr(C,850,640,130,84,10,'#3b2712');T('ON',914,700,52,'#ffb53b');
     pigeon(C,{x:510,y:1050,s:1.25,cyc:cy,lock:0,blink:blinkAt(t)});
     if(t>bb){const hy=1050-392*1.25;C.globalAlpha=.9;P(C,`M200 ${hy-88} L1100 ${hy-88}`,'','#d81f2c',6);P(C,`M200 ${hy+80} L1100 ${hy+80}`,'','#d81f2c',6);C.globalAlpha=1}
   });
   // film look
   C.save();C.globalCompositeOperation='color';C.fillStyle='#b88a4a';C.globalAlpha=.62;C.fillRect(0,0,W,1300);C.restore();
   for(let i=0;i<7;i++){const q=i+Math.floor(t*14)*9;P(C,`M${rnd(q)*1080} ${rnd(q+1)*1200} l${rnd(q+2)*8-4} ${20+rnd(q+3)*60}`,'','rgba(255,245,220,.5)',3)}C.fillStyle=`rgba(255,235,190,${.05+.06*rnd(Math.floor(t*14))})`;C.fillRect(0,0,W,1300);
   C.fillStyle=rg(C,540,720,420,820,'rgba(0,0,0,0)','rgba(30,15,0,.6)');C.fillRect(0,0,W,1300);C.restore();
   if(t<kw)at(540,330,pop(t,h4+.12),()=>T('1978',-60,70,230,'#fff3d6','center','Anton','#3b2712',22));
   if(t>=kw&&t<rm)tag('STILL WALKING',540,300,92,pop(t,kw+.1),'#fff3d6','#3b2712');
   if(t>=rm&&t<bb)tag('ROOM: NOT MOVING',540,300,92,pop(t,rm+.1),'#fff3d6','#3b2712');
   if(t>=bb){tag('BOBS: 0',540,310,150,t<ss?.7*pop(t,bb+.1):.7+.4*pop(t,ss,.22),'#d81f2c','#fff',t>ss?-.05:0)}});
 const w5=seg('w5').t0,mk=cue('w5','made')-.08;wipes.push(w5);
 shot(w5,t=>{const k=t-w5;C.fillStyle=lg(C,0,0,0,1300,'#ffb62e','#ff6a2b');C.fillRect(0,0,W,H);C.save();C.translate(540,700);C.rotate(k*.25);for(let i=0;i<18;i++){C.rotate(TAU/18);P(C,'M0 0 L-90 -1500 L90 -1500Z','rgba(255,255,255,.17)')}C.restore();
   const sw=Math.sin(k*4.6);const bx=500+sw*46,by=1110+Math.cos(k*9.2)*14;el(C,540,1130,330,44,'rgba(90,30,0,.35)');
   // body sways, head stays put: gimbal joke
   const cy=.3+0;C.save();pigeon(C,{x:bx,y:by,s:1.45,cyc:0,lock:0,hxo:-(bx-500)/1.45,hyo:-(by-1110)/1.45});C.restore();
   // camera strapped to a level head (redraw head locked)
   const hx=500+112*1.45,hy=1110-392*1.45;
   P(C,`M${hx-120} ${hy-150} L${hx+150} ${hy-150}`,'','#14142b',0.1);
   C.save();C.translate(bx-500+hx,by-1110+hy);C.translate(500-bx,1110-by);C.restore();
   at(hx,hy-72,1,()=>{rr(C,-86,-86,160,104,16,'#22252e');rr(C,-60,-112,70,30,8,'#22252e');C.save();rr(C,72,-62,52,58,8,'#3b4150');C.restore();el(C,124,-33,14,30,'#8fd0ff');el(C,-52,-58,10,10,(k*3%1)<.5?'#ff3b48':'#5a1016');T('REC',-6,-46,32,'#fff');});
   tag('NECK-CAM 3000',540,240,112,pop(t,w5+.25)*(1+.02*Math.sin(t*10)),'#d81f2c','#fff',-.04);
   at(890,820,pop(t,cue('w5','stabilizer')),()=>{C.save();for(let i=0;i<12;i++){C.rotate(TAU/12);P(C,'M-46 -90 L0 -158 L46 -90Z','#ffd532')}el(C,0,0,120,120,'#ffd532');C.restore();T('100%',0,-6,72,'#0d1b4d');T('NECK',0,62,72,'#d81f2c')},.12)});
 shot(mk,t=>{cam(1.55+.1*(t-mk),540,905,()=>{studio(t);wal(t,{y:700,brow:-.3,lid:.42})})});
 const g2=seg('g2').t0,wd=cue('g2',"its")-.05;wipes.push(g2);
 shot(g2,t=>{C.save();park(t,300,980);human(300,1290,1.0,t,0,'#3fa7a0','#d79a72','#2b1a12');human(800,1330,1.12,t,.6,'#e0574b','#8d5a3c','#17110f');C.restore();for(const[x,y,p]of[[300,1290-812-60,0],[800,1330-930,.6]]){}
   tag('WOBBLE',330,250,88,pop(t,cue('g2','wobble')-.05),'#ffd532','#0d1b4d',-.08);tag('WOBBLE',770,330,88,pop(t,cue('g2','whole')-.05),'#ffd532','#0d1b4d',.08)});
 shot(wd,t=>{cam(1.7,560,560,()=>{park(t,200,840);gary(t,{x:480,y:1112,s:1.85,look:.2,blink:.55})})});
 const w6=seg('w6').t0,ck=cue('w6','chickens')-.06,e6=seg('w6').t1;wipes.push(w6);
 shot(w6,t=>{const k=t-w6,q=eo(k/.35);cam(1.12,540,985,()=>{studio(t);wal(t,{y:720,brow:.5,ly:.6});desk(t,1220);at(mixn(1300,640,q),1080+Math.sin(t*20)*3,1,()=>{rr(C,-150,-190,300,250,6,'#fffef8');T('JUST IN',0,-120,56,'#d81f2c');for(let i=0;i<4;i++)P(C,`M-120 ${-86+i*34} l${230-i*36} 0`,'','#9aa3b0',9);P(C,'M60 40 C130 -30 210 0 380 60 L380 180 C250 140 130 130 60 40Z',lg(C,60,0,360,120,'#a56a58','#774338'))},-.08)})});
 const freeze=e6+.05,hb=seg('h5').t0;
 const cyc6=t=>{const a=ck,v=2.3;const stop=1+Math.floor((freeze-a)*v)+.02;const c=(t-a)*v+.1;return c<stop?c:stop+.5*eio((t-(a+(stop-.1)/v))/1.15)};
 shot(ck,t=>{const c=cyc6(t);const cr=eio((t-freeze-.1)/1.0);cam(1.0+.45*cr,540+120*cr,860-140*cr,()=>{park(t,cyc6(Math.min(t,freeze))*0+200,860);breadStatue(220,1030,1);const x=250+c*STEP*1.0;henSide(C,{x:x-20,y:1110,s:1.25,cyc:c,t,mouth:env('h',t),look:t>freeze+.45?-1.1:0.3,blink:t>freeze+.75&&t<freeze+.9?1:0})});
   if(t<freeze+.2)tag('ALSO BOBBING',540,300,110,pop(t,ck+.25),'#d81f2c','#fff',-.04);else if(t<hb)T('. . .',540,330,150,'#fff','center','Anton','#0a1540',16)});
 const w7=seg('w7').t0,hv=cue('w7','no')-.1,gn=cue('w7','good')-.05;wipes.push(w7);
 shot(w7,t=>{const z=1+.03*(t-w7);cam(z,540,960,()=>{studio(t);wal(t,{y:730,s:.86,brow:t>gn?.4:-.2,lid:t>gn+.55?.6*eo((t-gn-.55)/.3):.2,ly:t>gn?.2:0});desk(t,1180);
    if(t>hv&&t<gn+.1){const p=eo((t-hv)/.3);arrow(930,560,775,905,p,'#ffd532',16);arrow(150,560,305,905,p,'#ffd532',16)}});if(t>hv&&t<gn+.1)tag('NECK: NOT FOUND',540,330,106,pop(t,hv),'#ffd532','#0d1b4d')
    const o=eo((t-seg('w7').t1-.1)/.5);if(o>0){C.fillStyle=`rgba(4,8,28,${.72*o})`;C.fillRect(0,0,W,1292);at(540,640,.7+.3*o,()=>{C.globalAlpha=o;P(C,'M-330 -90 L10 -90 L-20 70 L-330 70Z','#d81f2c');T('TUSK',-168,42,140,'#fff');P(C,'M20 -90 L340 -90 L310 70 L-10 70Z','#fff');T('NEWS',164,42,140,'#0d1b4d');T('SIMPLY WEIRD',0,160,60,'#ffd532')})}});
}
function draw(t){
  if(!S.length)build();let i=S.length-1;while(i>0&&t<S[i][0]-1e-6)i--;
  C.setTransform(1,0,0,1,0,0);C.globalAlpha=1;C.fillStyle='#0a1540';C.fillRect(0,0,W,H);C.save();S[i][1](t);C.restore();
  if(!(t>seg('w7').t1+.1))bug(t);lower(t);captions(t);wipes.forEach(a=>wipe(t,a));
}
