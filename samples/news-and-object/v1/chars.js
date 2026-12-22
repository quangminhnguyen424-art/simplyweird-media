// Original characters drawn in canvas 2D: Walter Tuskman (walrus), Henrietta Cluck (hen), Gary (pigeon)
const TAU=Math.PI*2;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const mixn=(a,b,k)=>a+(b-a)*k;
const eio=x=>{x=cl(x);return x*x*(3-2*x)};
const eo=x=>1-Math.pow(1-cl(x),3);
const back=x=>{x=cl(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const rnd=i=>{const s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)};
function el(c,x,y,rx,ry,f,rot=0){c.beginPath();c.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot,0,TAU);if(f){c.fillStyle=f;c.fill()}}
function rr(c,x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}}
function lg(c,x0,y0,x1,y1,...st){const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach((s,i)=>Array.isArray(s)?g.addColorStop(s[0],s[1]):g.addColorStop(i/(st.length-1),s));return g}
function rg(c,x,y,r0,r1,...st){const g=c.createRadialGradient(x,y,r0,x,y,r1);st.forEach((s,i)=>g.addColorStop(i/(st.length-1),s));return g}
function P(c,d,f,st,w){const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(st){c.strokeStyle=st;c.lineWidth=w||4;c.lineCap='round';c.lineJoin='round';c.stroke(p)}return p}

function walter(c,o){
  const {x,y,s=1,mouth=0,brow=0,blink=0,lx=0,ly=0,tilt=0,t=0,flipper=0}=o;
  c.save();c.translate(x,y);c.scale(s,s);
  // suit
  P(c,'M-560 900 C-560 520 -470 300 -270 215 L270 215 C470 300 560 520 560 900 Z',lg(c,-500,200,500,900,'#2b3f78','#1b2850','#111a38'));
  P(c,'M-560 900 C-560 520 -470 300 -270 215 L-240 225 C-430 320 -505 540 -505 900Z','rgba(120,170,255,.25)');
  P(c,'M-120 205 L0 560 L120 205 Z','#f6f4ee');
  P(c,'M-34 262 L34 262 L22 318 L58 640 L0 720 L-58 640 L-22 318 Z',lg(c,0,260,0,700,'#e8323c','#a3121f'));
  for(let i=0;i<5;i++)P(c,`M-${26+i*5} ${372+i*62} L${30+i*4} ${338+i*62} L${31+i*4} ${352+i*62} L-${25+i*5} ${388+i*62}Z`,'rgba(255,255,255,.55)');
  P(c,'M-262 212 L-120 205 L-10 610 L-70 760 L-250 420 L-330 400 L-205 330Z',lg(c,-300,200,0,700,'#34509a','#1d2c5a'));
  P(c,'M262 212 L120 205 L10 610 L70 760 L250 420 L330 400 L205 330Z',lg(c,300,200,0,700,'#2a4180','#16224a'));
  rr(c,205,470,120,14,6,'#0f1836');P(c,'M222 472 L240 425 L262 455 L285 420 L306 472Z','#e8323c');
  // head
  c.save();c.rotate(tilt);
  const skin=lg(c,-260,-260,240,260,'#c98d78','#a56a58','#774338');
  P(c,'M0 -262 C150 -262 218 -160 236 -30 C252 80 318 150 300 236 C270 300 150 300 0 300 C-150 300 -270 300 -300 236 C-318 150 -252 80 -236 -30 C-218 -160 -150 -262 0 -262Z',skin);
  c.save();c.clip(new Path2D('M0 -262 C150 -262 218 -160 236 -30 C252 80 318 150 300 236 C270 300 150 300 0 300 C-150 300 -270 300 -300 236 C-318 150 -252 80 -236 -30 C-218 -160 -150 -262 0 -262Z'));
  el(c,-190,-120,110,220,'rgba(255,205,180,.28)',.35);el(c,260,90,110,260,'rgba(60,20,30,.25)',-.2);
  P(c,'M-290 190 C-240 240 -190 250 -150 246','', 'rgba(80,35,30,.55)',7);P(c,'M290 190 C240 240 190 250 150 246','', 'rgba(80,35,30,.55)',7);
  P(c,'M-268 130 C-230 180 -200 190 -172 190','', 'rgba(80,35,30,.45)',6);P(c,'M268 130 C230 180 200 190 172 190','', 'rgba(80,35,30,.45)',6);
  c.restore();
  P(c,'M150 -250 C236 -200 246 -120 232 -40 L190 -120Z','#8e98ab');
  P(c,'M-214 -118 C-262 -250 -150 -352 18 -344 C190 -340 268 -230 218 -112 C206 -160 186 -188 150 -204 C60 -178 -40 -186 -108 -226 C-150 -206 -190 -170 -214 -118Z',lg(c,-200,-340,200,-120,'#f4f6fa','#c9d0dc','#8e98ab'));
  [['M-108 -226 C-60 -300 60 -330 160 -290',9],['M-60 -205 C0 -262 110 -285 196 -230',8],['M-178 -190 C-170 -260 -110 -312 -30 -326',8]].forEach(a=>P(c,a[0],'', 'rgba(120,130,152,.55)',a[1]));
  P(c,'M-150 -262 C-90 -318 10 -330 70 -322','', 'rgba(255,255,255,.9)',10);
  // eyes
  for(const k of[-1,1]){
    el(c,k*98,-72,48,44,'rgba(80,35,30,.35)');
    el(c,k*98,-74,41,38,'#fffdf6');
    el(c,k*98+lx*15,-72+ly*12,21,22,'#2a1a18');el(c,k*98+lx*15-7,-80+ly*12,7,7,'#fff');
    c.save();c.beginPath();c.ellipse(k*98,-74,44,41,0,0,TAU);c.clip();
    c.fillStyle='#96594a';const lid=mixn(-104,-28,cl(blink));c.fillRect(k*98-50,-125,100,lid+125);
    c.fillStyle='rgba(60,20,20,.4)';c.fillRect(k*98-50,lid-3,100,6);c.restore();
    c.save();c.translate(k*100,-132-brow*26);c.rotate(k*(0.20-brow*.34));P(c,'M-62 12 C-40 -26 40 -28 64 8 C36 -2 -30 0 -62 12Z','#e9edf4');c.restore();
  }
  // mouth
  const m=cl(mouth);
  el(c,0,150+m*34,78+m*16,44+m*52,'#b87a68');
  el(c,0,128+m*24,58+m*10,14+m*48,'#3b0d14');if(m>.12)el(c,0,146+m*52,38*Math.min(1,m*2.2),4+m*24,'#d9545f');
  // tusks
  for(const k of[-1,1]){c.save();c.scale(k,1);P(c,'M40 92 L92 92 C98 160 88 232 58 292 C50 232 44 160 40 92Z',lg(c,40,90,95,290,'#fffbe9','#efe1b8','#cbb681'));P(c,'M54 110 C56 170 58 220 60 262','', 'rgba(255,255,255,.8)',6);c.restore()}
  // muzzle
  for(const k of[-1,1]){
    el(c,k*70,66,100,72,'rgba(70,25,25,.28)',k*.16);
    el(c,k*68,58,98,70,rg(c,k*58-10,30,10,115,'#f0c9b6','#dba893','#bb8370'),k*.16);
    for(let i=0;i<9;i++){const a=k*(30+(i%3)*32),b=40+Math.floor(i/3)*20;el(c,a,b,4.4,4.4,'#7d4a3d');}
    for(let i=0;i<6;i++){const yy=36+i*13,w=Math.sin(t*7+i)*4*(0.3+m);P(c,`M${k*92} ${yy} Q${k*150} ${yy-6+i*5+w} ${k*(196-i*5)} ${yy+2+i*13+w}`,'','#fff3dc',5);}
  }
  P(c,'M-52 -6 C-50 -36 50 -36 52 -6 C48 26 16 34 0 36 C-16 34 -48 26 -52 -6Z','#3d2226');el(c,-14,-14,18,8,'rgba(255,255,255,.45)');
  c.restore();
  // collar over chin folds
  P(c,'M-150 262 L-58 300 L-96 372 L-196 268Z','#fff');P(c,'M150 262 L58 300 L96 372 L196 268Z','#e9e7e0');
  c.restore();
}

function henFront(c,o){
  const {x,y,s=1,mouth=0,brow=0,blink=0,lx=0,ly=0,tilt=0,t=0,mic=1,hx=0,hy=0}=o;
  c.save();c.translate(x,y);c.scale(s,s);
  // coat
  P(c,'M-330 900 C-340 560 -300 330 -170 262 L170 262 C300 330 340 560 330 900Z',lg(c,-300,260,300,900,'#f2b83b','#d8922a','#a9651d'));
  P(c,'M-330 900 C-340 560 -300 330 -170 262 L-140 268 C-255 350 -290 560 -285 900Z','rgba(255,245,190,.5)');
  // neck feathers
  c.save();c.translate(hx*.5,hy*.5);
  P(c,'M-104 20 C-112 140 -190 230 -178 300 L-120 280 L-104 336 L-52 296 L0 372 L52 296 L104 336 L120 280 L178 300 C190 230 112 140 104 20Z',lg(c,-150,0,150,330,'#ffffff','#f3f0ea','#cfc7c4'));
  for(let i=0;i<7;i++){const a=-105+i*35;P(c,`M${a-16} ${196+Math.abs(i-3)*-12} q16 30 32 0`,'','rgba(150,138,140,.5)',5)}
  c.restore();
  P(c,'M-176 262 L-96 268 L-6 560 L-60 700 L-236 440 L-262 372 L-180 360Z',lg(c,-230,260,0,650,'#ffd363','#cf8a26'));
  P(c,'M176 262 L96 268 L6 560 L60 700 L236 440 L262 372 L180 360Z',lg(c,230,260,0,650,'#f6c14b','#b87420'));
  for(let i=0;i<3;i++)el(c,58,690+i*90,15,15,'#6e3f14');
  // head
  c.save();c.translate(hx,hy);c.rotate(tilt);
  const red=lg(c,0,-280,0,-90,'#ff5a55','#cf1f2c');
  P(c,`M-70 -108 C-128 -170 -92 -226 -46 -182 C-52 -268 34 -286 38 -196 C78 -250 134 -190 74 -104Z`,red);
  P(c,'M-60 -150 C-84 -178 -74 -196 -58 -180 M-14 -190 C-16 -232 10 -240 12 -204','', 'rgba(255,210,200,.8)',8);
  P(c,'M0 -140 C98 -140 142 -70 138 10 C134 92 80 132 0 132 C-80 132 -134 92 -138 10 C-142 -70 -98 -140 0 -140Z',rg(c,-40,-60,20,230,'#ffffff','#f7f3ee','#d3cac8'));
  // cheeks
  el(c,-92,42,26,17,'rgba(255,120,120,.4)');el(c,92,42,26,17,'rgba(255,120,120,.4)');
  for(const k of[-1,1]){
    el(c,k*58,-28,39,45,'#5ac3c0');el(c,k*58,-24,35,40,'#fff');
    el(c,k*58+lx*14,-22+ly*12,20,23,'#3a1d12');el(c,k*58+lx*14-6,-31+ly*12,7,8,'#fff');
    c.save();c.beginPath();c.ellipse(k*58,-26,38,44,0,0,TAU);c.clip();c.fillStyle='#48b0ae';const lid=mixn(-72,22,cl(blink));c.fillRect(k*58-45,-90,90,lid+90);c.restore();
    const lidY=mixn(-64,18,cl(blink));
    for(let i=0;i<3;i++)P(c,`M${k*(70+i*11)} ${lidY+i*9} l${k*(14+i*3)} ${-20+i*6}`,'','#33201c',6);
    c.save();c.translate(k*58,-94-brow*18);c.rotate(k*(.12-brow*.25));P(c,'M-30 6 Q0 -14 32 4','','#b9a9a4',10);c.restore();
  }
  const m=cl(mouth);
  P(c,`M-9 72 C-34 86 -38 ${132+m*30} -16 ${136+m*30} C2 ${134+m*30} 0 96 0 80 C0 96 -2 ${134+m*30} 16 ${136+m*30} C38 ${132+m*30} 34 86 9 72Z`,lg(c,0,70,0,150,'#f0443f','#b31625'));
  P(c,`M-42 34 Q0 ${66+m*84} 42 34 Q0 44 -42 34Z`,'#5a1016');P(c,`M-38 40 Q0 ${74+m*88} 38 40 Q0 ${56+m*70} -38 40Z`,'#e08a1c');
  P(c,'M-50 32 C-34 -8 34 -8 50 32 Q18 40 0 62 Q-18 40 -50 32Z',lg(c,0,-8,0,60,'#ffc94b','#ef9420'));el(c,-14,10,11,5,'rgba(255,255,255,.7)',-.4);
  // earpiece
  el(c,136,-6,15,19,'#2b2f3a');P(c,'M140 10 q22 20 4 38 q-20 16 0 34 q18 16 2 36','','#2b2f3a',5);
  c.restore();
  if(mic){c.save();c.translate(o.mx??-60,o.my??250);c.rotate(o.mr??-.1);
    rr(c,-20,20,40,210,16,'#22252e');el(c,0,-10,42,48,rg(c,-12,-26,4,60,'#8d94a5','#3b4150','#1b1e28'));
    for(let i=0;i<4;i++)P(c,`M-34 ${-30+i*14} L34 ${-30+i*14}`,'','rgba(0,0,0,.3)',3);
    rr(c,-52,42,104,74,10,'#d81f2c');c.fillStyle='#fff';c.font='40px Anton';c.textAlign='center';c.fillText('TUSK',0,95);
    P(c,'M-70 170 C-96 130 -40 116 -22 140 C4 118 34 132 34 160 C62 158 70 196 44 212 C20 330 -120 420 -190 440 L-250 330 C-190 300 -120 240 -70 170Z',lg(c,-100,130,0,400,'#ffffff','#d8d0ce'));
    P(c,'M-58 176 Q-36 158 -20 178 M-10 172 Q12 158 28 180','','rgba(150,138,140,.6)',6);
    c.restore();}
  c.restore();
}

// one step = one bob. c counts steps. Head is LOCKED in the world for 60% of the step, then thrusts.
const STEP=96;
const headRel=(cyc,hold=.6)=>{const f=cyc-Math.floor(cyc);return STEP*(eio((f-hold)/(1-hold))-f)+STEP*.3};
function foot(cyc,off){const q=cyc+off,p=((q%2)+2)%2,k=Math.floor(q/2);let w,l=0;if(p<1)w=2*k*STEP;else{const e=eio(p-1);w=2*(k+e)*STEP;l=Math.sin(Math.PI*(p-1))}
  return[w-q*STEP+STEP*.5,l]}
function legs(c,cyc,hipX,hipY,col,dark,len=1){
  [[1,dark],[0,col]].forEach(([o,k])=>{const[fx,l]=foot(cyc,o);const x=hipX+fx,y=-l*34;const hx=hipX+(o?10:-10);
    const mx=(hx+x)/2-16-l*14,my=(hipY+y)/2+4;
    P(c,`M${hx} ${hipY} Q${mx} ${my} ${x} ${y-6}`,'',k,15);
    P(c,`M${x-20} ${y-3} L${x+36} ${y-3} M${x} ${y-6} L${x+26} ${y-13}`,'',k,10);});
}
function pigeon(c,o){
  const {x,y,s=1,cyc=0,lock=1,mouth=0,blink=0,cap=0,look=0,flip=1,shade=0,glow=0,hyo=0,hxo=0}=o;
  const hr=(lock?headRel(cyc):0)+hxo, bobY=-Math.abs(Math.sin(cyc*Math.PI))*7;
  c.save();c.translate(x,y);c.scale(s*flip,s);
  el(c,0,4,170,16,'rgba(0,0,0,.25)');
  legs(c,cyc,0,-120,'#ef6b5e','#b8443f');
  c.translate(0,bobY);
  // tail
  P(c,'M-120 -190 C-200 -176 -262 -150 -300 -126 L-292 -98 C-230 -106 -160 -112 -96 -118Z',lg(c,-300,-150,-100,-150,'#30394d','#6f7f9b'));
  P(c,'M-300 -126 L-292 -98 L-262 -102 L-270 -140Z','#1c2231');
  // body
  P(c,'M-160 -190 C-110 -262 20 -284 96 -250 C160 -222 170 -150 120 -106 C60 -62 -60 -66 -130 -112 C-168 -138 -176 -166 -160 -190Z',lg(c,-40,-280,0,-70,'#a9b8d0','#8294b2','#5b6a88'));
  // neck
  const hx=112+hr,hy=-392+hyo;
  const neck=`M34 -262 C50 -320 ${hx-60} -350 ${hx-52} ${hy+12} L${hx+44} ${hy+22} C${hx+46} -330 176 -270 150 -170 C120 -140 60 -170 34 -262Z`;
  P(c,neck,lg(c,60,hy,150,-160,'#5b6b8c',[.32,'#2f8f7d'],[.52,'#3aa58a'],[.72,'#7a4fa0'],[1,'#7f90ae']));
  c.save();c.clip(new Path2D(neck));for(let r=0;r<7;r++)for(let i=0;i<8;i++){P(c,`M${20+i*26+(r%2)*13} ${-340+r*30} q13 18 26 0`,'','rgba(255,255,255,.16)',4)}
  el(c,150,-250,34,120,'rgba(190,255,235,.25)',-.15);if(glow)c.fillStyle=`rgba(255,220,60,${glow*.55})`,c.fill(new Path2D(neck));c.restore();
  // wing
  P(c,'M70 -218 C10 -262 -110 -246 -166 -186 C-196 -156 -236 -130 -262 -112 C-190 -96 -40 -92 40 -126 C96 -152 104 -190 70 -218Z',lg(c,-60,-250,-40,-90,'#c5d1e4','#97a8c4','#6f80a0'));
  P(c,'M-34 -238 C-60 -190 -60 -140 -40 -104 L-70 -100 C-96 -140 -92 -194 -66 -236Z','#39435a');P(c,'M-112 -218 C-134 -180 -132 -136 -118 -102 L-146 -102 C-166 -136 -164 -170 -142 -198Z','#39435a');
  P(c,'M56 -200 C10 -232 -30 -238 -60 -236','','rgba(255,255,255,.4)',7);
  // head
  c.save();c.translate(hx,hy);
  const m=cl(mouth);
  P(c,`M48 14 Q88 ${20+m*30} 104 ${28+m*46} Q74 ${36+m*34} 42 30Z`,'#3a3037');if(m>.1)P(c,`M50 16 L92 ${22+m*22} L50 28Z`,'#d9545f');
  el(c,0,0,64,58,rg(c,-16,-26,6,86,'#93a6c6','#6d7f9f','#4d5c7a'));
  P(c,'M44 -10 C78 -8 102 6 112 26 C88 22 66 24 46 20Z',lg(c,40,-10,110,26,'#5b4a50','#2c2429'));el(c,56,-8,19,12,'#f4efe9',.25);
  el(c,14,-10,27,27,'#e9dcd0');el(c,14,-10,21,21,'#ff8a1f');el(c,16+look*7,-10,12,12,'#1b1014');el(c,11+look*7,-16,5,5,'#fff');
  if(blink>0){c.save();c.beginPath();c.arc(14,-10,28,0,TAU);c.clip();c.fillStyle='#5f7091';c.fillRect(-16,-40,60,60*cl(blink));c.restore()}
  if(cap){P(c,'M-70 -22 C-78 -84 -10 -104 40 -84 C66 -74 74 -52 70 -38 C30 -44 -30 -38 -70 -22Z',lg(c,0,-100,0,-20,'#8a5a3a','#5a3520'));P(c,'M22 -46 C60 -56 104 -44 112 -28 C80 -32 50 -34 22 -30Z','#47280f');
    for(let i=0;i<4;i++)P(c,`M${-54+i*30} -30 L${-44+i*28} -86`,'','rgba(255,220,170,.22)',4);el(c,0,-94,8,5,'#47280f')}
  c.restore();
  if(cap){P(c,`M52 -262 Q104 -206 160 -232`,'','#f3c43c',12);P(c,`M52 -262 Q104 -206 160 -232`,'','rgba(255,255,255,.6)',4);el(c,108,-216,17,17,'#f3c43c');c.fillStyle='#8a5b00';c.font='22px Anton';c.textAlign='center';c.save();c.translate(108,-208);c.scale(flip,1);c.fillText('G',0,0);c.restore()}
  if(shade){}
  c.restore();
}
function henSide(c,o){
  const {x,y,s=1,cyc=0,mouth=0,blink=0,look=0,t=0}=o;const hr=headRel(cyc)*1.15;
  c.save();c.translate(x,y);c.scale(s,s);el(c,0,4,200,18,'rgba(0,0,0,.25)');
  legs(c,cyc,0,-130,'#f0a02c','#b8741a');c.translate(0,-Math.abs(Math.sin(cyc*Math.PI))*7);
  for(let i=0;i<4;i++)P(c,`M-120 -210 C-200 ${-260-i*22} -240 ${-330+i*26} -${262-i*8} ${-370+i*56} C-${290-i*4} ${-280+i*40} -220 -170 -110 -160Z`,i%2?'#e2dbd8':'#fff');
  P(c,'M-170 -240 C-100 -290 60 -300 130 -270 C190 -220 180 -130 120 -100 C40 -70 -90 -70 -150 -120 C-190 -160 -196 -210 -170 -240Z',lg(c,0,-290,0,-80,'#f6c14b','#d8922a','#a9651d'));
  P(c,'M-90 -230 C-30 -250 40 -220 50 -170 C20 -120 -90 -120 -140 -160 C-130 -200 -110 -220 -90 -230Z',lg(c,0,-240,0,-120,'#ffd976','#d08c28'));
  rr(c,-160,-140,300,20,8,'#7d4a18');
  const hx=128+hr,hy=-430;
  P(c,`M40 -276 C60 -330 ${hx-64} -370 ${hx-60} ${hy+8} L${hx+50} ${hy+20} C${hx+48} -350 196 -290 168 -210 L130 -236 L104 -200 L74 -240Z`,lg(c,60,-430,170,-200,'#fff','#eee8e4','#cfc7c4'));
  c.save();c.translate(hx,hy);const m=cl(mouth);
  P(c,'M-40 -50 C-92 -90 -60 -136 -22 -104 C-24 -166 40 -166 38 -108 C74 -138 96 -84 50 -46Z',lg(c,0,-160,0,-40,'#ff5a55','#cf1f2c'));
  el(c,0,0,70,66,rg(c,-16,-26,6,96,'#fff','#f7f3ee','#d3cac8'));
  P(c,`M30 40 C22 70 ${26} ${104+m*20} 46 ${100+m*20} C66 ${92+m*20} 60 56 54 36Z`,'#d92c33');
  P(c,`M52 16 Q88 ${24+m*34} 104 ${28+m*44} Q76 ${40+m*32} 46 32Z`,'#d6801a');P(c,'M52 -14 C88 -10 112 8 120 28 C92 24 70 26 50 22Z',lg(c,0,-14,0,28,'#ffc94b','#ef9420'));
  el(c,16,-12,29,31,'#5ac3c0');el(c,17,-10,24,27,'#fff');el(c,19+look*9,-8,13,16,'#3a1d12');el(c,14+look*9,-15,5,5,'#fff');
  if(blink>0){c.save();c.beginPath();c.ellipse(16,-12,29,31,0,0,TAU);c.clip();c.fillStyle='#48b0ae';c.fillRect(-20,-46,80,66*cl(blink));c.restore()}
  for(let i=0;i<3;i++)P(c,`M${6-i*7} ${-40+i*6} l-10 -16`,'','#33201c',5);
  el(c,-42,6,11,14,'#2b2f3a');P(c,'M-44 18 q-20 16 -4 34 q16 16 0 36','','#2b2f3a',5);
  c.restore();c.restore();
}
