import * as T from 'three';
const D=window.D,k=document.getElementById('k'),C=k.getContext('2d');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
const win=(t,a,b,r=.3)=>ss(a,a+r,t)*(1-ss(b-r,b,t));
const back=x=>{x=cl(x);const c=1.9;return 1+(c+1)*(x-1)**3+c*(x-1)**2};
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const W=864,H=1536;
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.15;
const S=new T.Scene(),cam=new T.PerspectiveCamera(30,1080/1920,.1,60);
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const tex=(c,srgb=1)=>{const x=new T.CanvasTexture(c);if(srgb)x.colorSpace=T.SRGBColorSpace;x.anisotropy=4;return x};
const std=(c,r=.6,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,...o});
const mesh=(g,m,p,sh=1)=>{const x=new T.Mesh(g,m);if(p)p.add(x);x.castShadow=!!sh;x.receiveShadow=true;return x};
await Promise.all([document.fonts.load('40px Fr'),document.fonts.load('40px Anton'),document.fonts.load("40px 'Barlow Condensed'")]);
/* ceiling */
const pop=cv(1024,1024,(c,w,h)=>{const r=rng(7);c.fillStyle='#555';c.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const x=r()*w,y=r()*h,q=2+r()*7,v=90+r()*150|0;for(const dx of[-w,0,w])for(const dy of[-h,0,h]){if(x+dx<-9||x+dx>w+9||y+dy<-9||y+dy>h+9)continue;c.fillStyle=`rgba(${v},${v},${v},.75)`;c.beginPath();c.ellipse(x+dx,y+dy,q,q*(.6+r()*.4),r()*3,0,7);c.fill()}}});
const bump=tex(pop,0);bump.wrapS=bump.wrapT=T.RepeatWrapping;bump.repeat.set(4,4);
const ceil=mesh(new T.PlaneGeometry(18,18),std('#c9c6bd',.95,{bumpMap:bump,bumpScale:2}),S,0);
{const r=rng(21),n=11000,im=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),std('#d2cfc6',.95),n),o=new T.Object3D();for(let i=0;i<n;i++){const q=.014+r()*r()*.036;o.position.set((r()-.5)*7.5,(r()-.5)*10,q*.15);o.scale.set(q*(1+r()*.7),q*(1+r()*.7),q*.75);o.rotation.set(0,0,r()*6);o.updateMatrix();im.setMatrixAt(i,o.matrix)}im.receiveShadow=true;S.add(im)}
/* lights */
const hemi=new T.HemisphereLight('#6f86c8','#3a2c22',.5);S.add(hemi);
const key=new T.SpotLight('#ffb36b',90,30,.235,.75,2);key.position.set(-2.9,-2.6,6.6);key.target.position.set(0,-.1,0);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.radius=5;key.shadow.bias=-.0006;key.shadow.normalBias=.02;key.shadow.camera.near=2;key.shadow.camera.far=16;S.add(key,key.target);
const blind=cv(512,512,(c)=>{c.fillStyle='#000';c.fillRect(0,0,512,512);c.filter='blur(3px)';c.fillStyle='#fff';for(let i=0;i<9;i++)c.fillRect(70,60+i*46,165,27),c.fillRect(270,60+i*46,165,27)});
const moon=new T.SpotLight('#7fa4ff',120,30,.5,.25,2);moon.position.set(5.2,3.2,6.5);moon.target.position.set(.35,.45,0);moon.map=tex(blind);moon.castShadow=true;moon.shadow.mapSize.set(512,512);moon.shadow.bias=-.001;S.add(moon,moon.target);
const hl=new T.PointLight('#ffd2a0',0,9,2);S.add(hl);const ledL=new T.PointLight('#ff2a18',0,7,2);S.add(ledL);
const rim=new T.DirectionalLight('#8fb0ff',.55);rim.position.set(2,4,3);S.add(rim);
/* body builder */
function face(old){const g=new T.Group(),col=old?'#ddcfa8':'#f7f9fb',m=std(col,old?.62:.28),dk=std(old?'#2c241a':'#5b6b78',.9);
 const pr=[[0,.52],[.3,.515],[.6,.48],[.82,.41],[.9,.36],[.925,.31],[.93,.27],[1.0,.255],[1.1,.2],[1.15,.12],[1.16,.02],[1.16,-.12],[1.1,-.16],[0,-.16]].map(p=>new T.Vector2(p[0],p[1])).reverse();
 const lg=new T.LatheGeometry(pr,72);lg.rotateX(Math.PI/2);const b=mesh(lg,m,g);
 if(old){const st=cv(1024,512,(c)=>{const r=rng(3);c.fillStyle='#fff';c.fillRect(0,0,1024,512);for(let i=0;i<70;i++){c.fillStyle=`rgba(150,110,50,${.03+r()*.06})`;c.beginPath();c.ellipse(r()*1024,r()*512,20+r()*90,10+r()*50,0,0,7);c.fill()}for(let i=0;i<160;i++){c.fillStyle=`rgba(80,60,40,${.1+r()*.25})`;c.fillRect(r()*1024,r()*512,1+r()*3,1+r()*3)}});m.map=tex(st)}
 const n=44,iv=new T.InstancedMesh(new T.BoxGeometry(.05,.17,.05),dk,n),o=new T.Object3D();for(let i=0;i<n;i++){const a=i/n*6.283;o.position.set(Math.cos(a)*1.045,Math.sin(a)*1.045,.222);o.rotation.set(0,0,a-1.571);o.rotateX(-.62);o.updateMatrix();iv.setMatrixAt(i,o.matrix)}g.add(iv);
 const seam=mesh(new T.TorusGeometry(.925,.011,8,90),dk,g,0);seam.position.z=.295;
 // eyes
 const eyes=[-1,1].map(s=>{const e=new T.Group();e.position.set(s*.335,.235,.42);g.add(e);const rr=.255;
  mesh(new T.SphereGeometry(rr,36,24),std(old?'#f6edd8':'#ffffff',.22),e,0);
  const gz=new T.Group();e.add(gz);
  const cap=(rad,ang,c,ro)=>{const x=mesh(new T.SphereGeometry(rad,28,14,0,6.283,0,ang),std(c,ro),gz,0);x.rotation.x=Math.PI/2;return x};
  cap(rr+.004,.50,old?'#5b3413':'#123f66',.3);cap(rr+.007,.44,old?'#b5702a':'#2f9be0',.25);cap(rr+.010,.24,'#0b0806',.15);
  const hl=mesh(new T.SphereGeometry(.034,12,8),new T.MeshBasicMaterial({color:'#fff'}),e,0);hl.position.set(-.07,.09,rr*.95);
  const lm=std(old?'#cfbf95':'#eef2f5',old?.65:.3,{side:T.DoubleSide});
  const up=mesh(new T.SphereGeometry(rr+.022,36,16,0,6.283,0,1.571),lm,e,1),lo=mesh(new T.SphereGeometry(rr+.018,36,16,0,6.283,0,1.571),lm,e,0);
  const ls=mesh(new T.TorusGeometry(rr+.022,old?.011:.008,8,48),std(old?'#4a3518':'#5b6b78',.8),up,0);ls.rotation.x=Math.PI/2;
  return{e,gz,up,lo,hl,s}});
 // bags
 if(old)for(const s of[-1,1])for(const j of[0,1]){const a=mesh(new T.TorusGeometry(.27+j*.055,.012,8,30,1.5),std('#a8956a',.8),g,0);a.position.set(s*.335,.235-.015,.47-j*.015);a.rotation.z=-1.571-.75}
 // brows
 const brows=[-1,1].map(s=>{const b=new T.Group();b.position.set(s*.35,.56,.60);g.add(b);if(old){const r=rng(s+9),n=70,im=new T.InstancedMesh(new T.CapsuleGeometry(.017,.13,3,6),std('#f4f1ea',.9),n);for(let i=0;i<n;i++){const u=i/(n-1)*2-1;o.position.set(u*.25,(r()-.5)*.09+.05*(1-u*u),(r()-.5)*.09+.02);o.rotation.set((r()-.5)*.9,(r()-.5)*.8,s*-.9*(.4+u*s*.8)+(r()-.5)*.8);const q=.8+r()*.65;o.scale.set(1,q,1);o.updateMatrix();im.setMatrixAt(i,o.matrix)}im.castShadow=true;b.add(im)}else{const c=mesh(new T.CapsuleGeometry(.022,.2,4,8),std('#6c7f8d'),b);c.rotation.z=1.571}return b});
 // nose = test button
 const lab=cv(256,256,c=>{c.fillStyle=old?'#c9b27c':'#dfe7ec';c.fillRect(0,0,256,256);c.fillStyle=old?'rgba(70,45,15,.75)':'#8fa1ae';c.font="70px 'Barlow Condensed'";c.textAlign='center';c.fillText('TEST',128,152)});
 const nose=new T.Group();nose.position.set(0,-.075,.50);g.add(nose);
 const ring=mesh(new T.TorusGeometry(.165,.018,10,40),std(old?'#9b8655':'#b8c5cd',.7),nose,0);ring.position.z=.015;
 const cy=new T.CylinderGeometry(.14,.155,.12,40);const nb=mesh(cy,[std(old?'#c9b27c':'#dfe7ec',.45),std('#fff',.45,{map:tex(lab)}),std('#fff')],nose);nb.rotation.x=Math.PI/2;nb.rotation.y=Math.PI/2;nb.position.z=.06;
 // mouth
 const mo=new T.Group();mo.position.set(0,-.43,.525);g.add(mo);
 const mm=[old?'#9d8a5e':'#c5d0d8','#2a0d0a','#b3463c','#f3e8c9'].map((c,i)=>{const x=mesh(new T.BufferGeometry(),new T.MeshStandardMaterial({color:c,roughness:.7,side:T.DoubleSide}),mo,0);x.position.z=i*.004;return x});
 // led
 const led=mesh(new T.SphereGeometry(.045,16,12),new T.MeshStandardMaterial({color:old?'#5a0f0a':'#0b5a2a',emissive:old?'#ff2a14':'#22ff77',emissiveIntensity:old?.2:2}),g,0);led.position.set(.60,-.33,.475);
 return{g,b,eyes,brows,nose,mo,mm,led,old}}
function mouth(f,w,h,m){const N=22,up=x=>m*.13*(x*x-.35),P=(s,off,hh)=>{const sh=new T.Shape();for(let i=0;i<=N;i++){const x=i/N*2-1;sh[i?'lineTo':'moveTo'](x*w*s,up(x)+off*Math.sqrt(Math.max(0,1-x*x))+(off?.012:0))}for(let i=N;i>=0;i--){const x=i/N*2-1;sh.lineTo(x*w*s,up(x)-hh*Math.sqrt(Math.max(0,1-x*x)))}return new T.ShapeGeometry(sh)};
 const set=(i,g)=>{f.mm[i].geometry.dispose();f.mm[i].geometry=g};
 set(0,P(1.12,.03,h+.035));set(1,P(1,.004,h+.012));
 f.mm[2].visible=h>.06;if(h>.06){const sh=new T.Shape();for(let i=0;i<=N;i++){const x=(i/N*2-1)*.62,b=up(x)-(h+.004)*Math.sqrt(1-x*x);sh[i?'lineTo':'moveTo'](x*w,b)}for(let i=N;i>=0;i--){const q=i/N*2-1,x=q*.62,b=up(x)-(h+.004)*Math.sqrt(1-x*x);sh.lineTo(x*w,b+h*.42*Math.sqrt(1-q*q))}set(2,new T.ShapeGeometry(sh))}
 f.mm[3].visible=h>.045;if(h>.045){const g=[],th=Math.min(h*.36,.05);const sh=[];for(const[a,b]of f.old?[[-.5,-.24],[-.2,.08],[.3,.56]]:[[-.6,.6]]){const s=new T.Shape();s.moveTo(a*w,up(a));s.lineTo(b*w,up(b));s.lineTo(b*w,up(b)-th);s.lineTo(a*w,up(a)-th);sh.push(s)}set(3,new T.ShapeGeometry(sh))}}
const G=face(true);const spin=new T.Group();S.add(spin);spin.add(G.g);G.g.position.z=.16;
/* back sticker */
const stick=cv(1024,760,c=>{c.fillStyle='#f3ecd6';c.fillRect(0,0,1024,760);c.strokeStyle='#4a3a22';c.lineWidth=10;c.strokeRect(22,22,980,716);c.fillStyle='#b3261a';c.fillRect(22,22,980,150);c.fillStyle='#fff6e0';c.textAlign='center';c.font='104px Anton';c.fillText('SMOKE ALARM',512,138);c.fillStyle='#241a10';c.font="78px 'Barlow Condensed'";c.fillText('MADE',512,268);c.font='190px Anton';c.fillText('DEC 2017',512,470);c.font="78px 'Barlow Condensed'";c.font="66px 'Barlow Condensed'";c.fillText('REPLACE 10 YEARS AFTER THIS DATE',512,600);c.font="46px 'Barlow Condensed'";c.fillStyle='#7a6848';c.fillText('NOT A CEILING FAN  •  DO NOT HIT WITH BROOM',512,686)});
const sk=mesh(new T.PlaneGeometry(1.62,1.2),std('#fff',.7,{map:tex(stick)}),G.g,0);sk.rotation.y=Math.PI;sk.position.z=-.17;
/* scuffs + bandage */
const scuff=tex(cv(256,256,c=>{const r=rng(5);c.translate(128,128);for(let i=0;i<60;i++){c.rotate(r()*7);c.fillStyle=`rgba(70,40,18,${.03+r()*.05})`;c.beginPath();c.ellipse(20*r(),0,30+r()*50,10+r()*26,0,0,7);c.fill()}}));
const scs=[[.52,-.02,.47,.36],[-.62,-.22,.445,.34]].map(([x,y,z,s])=>{const m=mesh(new T.PlaneGeometry(s,s),new T.MeshBasicMaterial({map:scuff,transparent:true,depthWrite:false}),G.g,0);m.position.set(x,y,z+.035);m.rotation.set(-y*.3,x*.35,0);return m});
const bnd=new T.Group();G.g.add(bnd);bnd.position.set(-.60,-.24,.475);bnd.rotation.set(.08,-.28,.6);for(const a of[0,1.571]){const m=mesh(new T.CapsuleGeometry(.05,.22,4,10),std('#e9b48b',.8),bnd,0);m.scale.z=.2;m.rotation.z=a;m.position.z=a?.012:0}
/* broom */
const broom=new T.Group();S.add(broom);{const wd=std('#b97a3c',.55),c=mesh(new T.CylinderGeometry(.105,.105,7,20),wd,broom);c.position.y=-3.5;const e=mesh(new T.SphereGeometry(.135,20,14),std('#c8342b',.5),broom);e.scale.y=.8;const r=mesh(new T.CylinderGeometry(.125,.125,.22,20),std('#c8342b',.5),broom);r.position.y=-.14}
/* hand */
function hand(){const g=new T.Group(),sk=std('#d99a6c',.65),sl=std('#4c67b8',.9);const cap=(r,l,x,y,z,rx,rz)=>{const m=mesh(new T.CapsuleGeometry(r,l,6,14),sk,g);m.position.set(x,y,z);m.rotation.set(rx,0,rz);return m};
 const p=mesh(new T.SphereGeometry(.34,24,18),sk,g);p.scale.set(1,1.15,.55);p.position.set(0,-.62,-.05);
 for(let i=0;i<4;i++)cap(.085,.42,-.235+i*.157,-.14+(i==1||i==2?.05:-.02),-.1,.12,(1.5-i)*.05);
 cap(.095,.34,.18,-.30,.30,-.55,.5);
 const w=mesh(new T.CylinderGeometry(.21,.25,.7,20),sk,g);w.position.set(.03,-1.2,-.05);
 const s=mesh(new T.CylinderGeometry(.40,.50,4,24),sl,g);s.position.set(.08,-3.35,-.05);const cu=mesh(new T.TorusGeometry(.37,.075,10,28),std('#e9e3d2',.9),g);cu.rotation.x=1.571;cu.position.set(.05,-1.36,-.05);S.add(g);return g}
const H1=hand(),H2=hand();
/* 9V */
const nine=new T.Group();H1.add(nine);{const lb=cv(256,400,c=>{c.fillStyle='#15171c';c.fillRect(0,0,256,400);c.fillStyle='#f0a51e';c.fillRect(0,0,256,130);c.fillStyle='#fff';c.font='150px Anton';c.textAlign='center';c.fillText('9V',128,320);c.fillStyle='#15171c';c.font="64px 'Barlow Condensed'";c.fillText('FRESH',128,90)});
 const mt=std('#fff',.35,{map:tex(lb)}),sd=std('#1a1c22',.4),b=mesh(new T.BoxGeometry(.5,.8,.28),[sd,sd,std('#999',.3),sd,mt,sd],nine);for(const x of[-.12,.12]){const s=mesh(new T.CylinderGeometry(.07,.07,.07,16),std('#d6d9de',.25,{metalness:.7}),nine);s.position.set(x,.43,0)}nine.position.set(0,.12,.12)}
/* newcomer */
const N=face(false);N.g.scale.setScalar(.5);H2.add(N.g);N.g.position.set(0,.18,.2);
/* debris, smoke, breath */
const bits=[];{const r=rng(11);for(let i=0;i<34;i++){const m=mesh(new T.IcosahedronGeometry(.02+r()*.035,0),std('#d8d4c8',.9),S,0);bits.push({m,k:i%2,a:r()*6.28,v:.6+r()*1.8,z:1+r()*2.4,s:r()*9})}}
const puffT=tex(cv(128,128,c=>{const g=c.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,128,128)}));
const spr=(n,c)=>[...Array(n)].map(()=>{const s=new T.Sprite(new T.SpriteMaterial({map:puffT,color:c,transparent:true,depthWrite:false,opacity:0}));S.add(s);return s});
const smoke=spr(26,'#b9b4ad'),breath=spr(15,'#cfe0ff');
/* projection plane */
const pc=cv(1100,520,()=>{}),px=pc.getContext('2d'),pt=tex(pc),pm=mesh(new T.PlaneGeometry(2.75,1.3),new T.MeshBasicMaterial({map:pt,transparent:true,depthWrite:false,toneMapped:false}),S,0);pm.position.set(0,1.90,.09);
/* time curves */
const day=t=>{let d=win(t,24.1,28.9,.75)+win(t,40.5,45.75,1.0);for(const a of[45.95,46.68,47.42])d+=win(t,a,a+.62,.2)*.95;return cl(d)};
const LINE=.40;
const power=t=>{let p=.56;p-=ss(29,35.0,t)*.27;p+=ss(40.6,43.2,t)*.28;p-=ss(45.0,45.6,t)*.27;for(const a of[45.9,46.62,47.36])p+=win(t,a,a+.70,.3)*.26;p+=.012*Math.sin(t*2.1);return p-.0*t};
const hits=[17.46,18.80];
// t, browTilt(+angry), browY, lid(0 closed..1), gx, gy, mood
const K=[[0,0,-.03,0,0,0,-.2],[.9,0,-.03,0,0,0,-.2],[1.1,-.1,.04,.55,0,0,.1],[2.1,-.15,.08,.8,0,0,.4],[3.4,0,.02,.7,0,.35,-.2],[4.55,-.2,.03,.62,0,0,-.5],[5.4,-.25,.06,.8,0,-.05,-.3],[7.1,.35,-.02,.72,0,0,-.7],[9.0,.4,-.04,.5,.25,0,-.5],[10.9,.1,.02,.7,-.2,.1,-.4],[11.5,-.2,.05,.72,.3,.3,-.2],[13.8,-.05,.05,.35,0,-.1,.1],[15.0,-.2,.05,.7,-.3,.2,-.2],[16.0,-.25,.09,.9,0,0,-.4],[17.2,-.1,.1,1,.35,-.6,-.6],[18.1,.35,-.02,.55,.3,-.4,-.8],[18.6,-.1,.1,1,-.35,-.6,-.7],[19.3,.45,-.05,.42,0,0,-.9],[20.8,-.1,.02,.7,0,0,-.2],[22.3,-.45,.06,.62,0,0,-.8],[24.1,-.2,.07,.85,0,.5,.2],[25.7,-.35,.05,.6,0,0,-.2],[27.8,-.3,.08,.9,0,.55,-.4],[29.4,-.4,.04,.6,0,.1,-.7],[33.1,-.35,.07,.85,0,.6,-.6],[35.3,-.4,.03,.5,0,0,-.7],[36.7,-.3,.12,1,0,0,-.3],[37.7,.15,0,.6,0,0,-.4],[38.9,.6,-.05,.95,0,0,-.9],[40.3,-.25,.07,.8,.1,.5,.4],[42.9,-.2,.05,.5,0,0,.3],[43.9,.2,0,.55,0,0,-.6],[45.8,.45,-.03,.7,0,0,-.8],[48.1,-.2,.07,.9,.5,-.35,.6],[49.7,-.4,.08,.95,0,0,.4],[51.1,-.1,.03,.8,-.3,0,0],[54.0,-.35,.06,.75,-.3,.3,-.3],[55.9,-.3,.05,.7,0,0,-.2],[57.0,-.25,.07,.8,.55,-.45,.5],[58.7,.4,-.03,.45,.62,-.4,-.5],[60.4,-.1,0,.45,0,0,.2],[61.0,0,-.03,0,0,0,0],[61.33,-.3,.14,1,0,0,-.4],[62.2,-.5,.09,.8,.35,.2,-.4],[62.75,-.5,.07,.75,0,0,.2],[63.5,-.3,.0,.35,0,0,0],[63.9,0,-.03,0,0,0,-.2],[70,0,-.03,0,0,0,-.2]];
const expr=t=>{let i=0;while(i<K.length-2&&K[i+1][0]<=t)i++;const a=K[Math.max(0,i-1)],b=K[i],u=ss(b[0],b[0]+.22,t);return b.slice(1).map((v,j)=>mix(a[j+1],v,u))};
const blinkT=[4.1,6.9,10.2,12.8,15.7,21.8,23.6,26.9,30.1,32.2,34.0,39.9,42.2,44.6,48.0,50.7,56.8,58.4,59.6];
// camera z
const Z=[[0,9.1],[1.2,8.8],[3.4,10.4],[7,9.8],[11.4,10.6],[16,10.2],[17.2,10.8],[20.6,9.3],[24,10.9],[36,10.4],[37.2,8.4],[39.8,8.0],[40.6,10.8],[45.8,10.3],[47.8,9.4],[48.4,10.9],[51.2,9.6],[54,9.2],[55.8,10.8],[60.3,10.6],[61.2,9.6],[61.5,8.0],[64.1,8.5]];
const zz=t=>{let i=0;while(i<Z.length-2&&Z[i+1][0]<t)i++;return mix(Z[i][1],Z[i+1][1],ss(Z[i][0],Z[i+1][0],t))};
const lerpC=(a,b,t)=>new T.Color(a).lerp(new T.Color(b),t);
function proj(t){const c=px;c.clearRect(0,0,1100,520);let on=0;c.save();
 const ck=win(t,3.35,11.2,.35),yr=win(t,11.45,16.2,.35),bt=win(t,22.2,24.1,.3),gr=win(t,24.0,48.1,.4)*(1-win(t,36.95,40.5,.35));
 c.textAlign='center';c.textBaseline='alphabetic';
 if(ck>0){on=1;c.globalAlpha=ck*(.93+.07*Math.sin(t*31));c.fillStyle='#ff3b25';c.shadowColor='#ff2a14';c.shadowBlur=38;c.font='250px Anton';c.fillText(Math.floor(t*2)%2?'3:00':'3 00',430,350);c.font='110px Anton';c.fillText('A.M.',850,350)}
 if(yr>0){on=1;c.globalAlpha=yr;c.fillStyle='#ffd58a';c.shadowColor='#ff9d2e';c.shadowBlur=30;const n=Math.min(9,1+Math.floor((t-11.5)/.13));c.font='270px Anton';c.fillText(n,320,370);c.font='120px Anton';c.fillText(n>1?'YEARS':'YEAR',690,270);c.font="74px 'Barlow Condensed'";c.fillText('ON THIS CEILING',720,365)}
 if(bt>0){on=1;c.globalAlpha=bt;c.shadowBlur=26;c.shadowColor='#ff3b25';c.strokeStyle='#ffe9c8';c.lineWidth=14;c.strokeRect(290,130,470,240);c.fillStyle='#ffe9c8';c.fillRect(772,200,34,100);if(Math.floor(t*4)%2){c.fillStyle='#ff3b25';c.fillRect(312,152,70,196)}}
 if(gr>0){on=1;c.globalAlpha=gr;c.fillStyle='rgba(24,14,22,.80)';c.beginPath();c.roundRect(14,8,1072,504,44);c.fill();const x0=60,x1=1040,y0=470,y1=110,Y=p=>mix(y0,y1,(p-.1)/.6);const tn=Math.min(t,48),span=9,X=s=>mix(x0,850,1+(s-tn)/span);
  const d=day(t);
  // sky chip
  c.save();c.translate(955,150);c.shadowBlur=30;if(d>.5){c.fillStyle='#ffc23d';c.shadowColor='#ffb21a';c.beginPath();c.arc(0,0,46,0,7);c.fill();c.strokeStyle='#ffc23d';c.lineWidth=10;c.lineCap='round';for(let i=0;i<8;i++){const a=i*.785+t*.5;c.beginPath();c.moveTo(Math.cos(a)*64,Math.sin(a)*64);c.lineTo(Math.cos(a)*82,Math.sin(a)*82);c.stroke()}}else{c.fillStyle='#bcd2ff';c.shadowColor='#7fa4ff';c.beginPath();c.arc(0,0,60,-1.571,1.571,true);c.bezierCurveTo(-34,38,-34,-38,0,-60);c.fill()}c.restore();
  c.setLineDash([26,18]);c.strokeStyle='#ff3b25';c.lineWidth=9;c.shadowBlur=18;c.shadowColor='#ff2a14';c.beginPath();c.moveTo(x0,Y(LINE));c.lineTo(x1,Y(LINE));c.stroke();c.setLineDash([]);
  c.font="58px 'Barlow Condensed'";c.textAlign='right';c.fillStyle='#ff5a42';c.font="46px 'Barlow Condensed'";c.fillText('CHIRP LINE',x1,Y(LINE)+52);c.textAlign='left';c.font="58px 'Barlow Condensed'";
  c.fillStyle='#ffe9c8';c.shadowColor='#ffb765';c.fillText('BATTERY POWER',x0,84);
  c.strokeStyle='#ffe9c8';c.lineWidth=14;c.lineJoin='round';c.lineCap='round';c.beginPath();const a=Math.max(24,tn-span);for(let i=0;i<=90;i++){const s=mix(a,tn,i/90);c[i?'lineTo':'moveTo'](X(s),Y(power(s)))}c.stroke();
  const low=power(tn)<LINE;c.fillStyle=low?'#ff3b25':'#ffffff';c.shadowColor=c.fillStyle;c.shadowBlur=36;c.beginPath();c.arc(850,Y(power(tn)),low?26+5*Math.sin(t*14):22,0,7);c.fill()}
 c.restore();pm.visible=!!on;pt.needsUpdate=true}
/* captions */
const HOT=new Set('oh awake three a.m woke purpose asleep nine sniffing broom twice truth dying warm cold night power drop chirp revenge chemistry morning quiet forget every single time fresh battery date ten fire replace little mad sorry'.split(' '));
const L=[];{let cur=[];for(const w of D.words){cur.push(w);const end=/[.!?,]$/.test(w[0])&&!/^A\.M\.$/.test(w[0]);const n=cur.map(x=>x[0]).join(' ').length;if(end||n>17||/A\.M\.$/.test(w[0])){L.push(cur);cur=[]}}if(cur.length)L.push(cur)}
function caps(t){let i=-1;for(let j=0;j<L.length;j++)if(L[j][0][1]-.06<=t)i=j;if(i<0)return;const l=L[i],nx=L[i+1]?L[i+1][0][1]-.06:1e9;if(t>Math.min(nx,l[l.length-1][2]+.7))return;
 C.save();C.font='92px Fr';C.textAlign='left';C.textBaseline='alphabetic';C.lineJoin='round';const sp=24,ws=l.map(w=>C.measureText(w[0]).width),tot=ws.reduce((a,b)=>a+b)+sp*(l.length-1),sc=Math.min(1,960/tot);C.translate(540,1420);C.scale(sc,sc);let x=-tot/2;
 l.forEach((w,j)=>{const u=cl((t-w[1]+.06)/.16);{const key=HOT.has(w[0].toLowerCase().replace(/[^a-z.']/g,'').replace(/\.$/,''));C.save();C.translate(x+ws[j]/2,0);const s=.94+.06*back(u);C.scale(s,s);C.globalAlpha=mix(.34,1,cl(u*2));C.shadowColor='rgba(0,0,0,.6)';C.shadowBlur=18;C.shadowOffsetY=6;C.strokeStyle='#1b120c';C.lineWidth=18;C.strokeText(w[0],-ws[j]/2,0);C.shadowColor='transparent';C.fillStyle=key&&u>0?'#ffb42e':'#fff3dc';C.fillText(w[0],-ws[j]/2,0);C.restore()}x+=ws[j]+sp});C.restore()}
function draw(t){
 const e=expr(t),d=day(t),fr=cl(Math.round(t*30),0,D.env.length-1),env=D.env[fr]||0;
 let ch=0,ca=9;for(const c of[...D.chirps]){const a=t-c;if(a>=0&&a<ca)ca=a;if(a>=0)ch=Math.max(ch,Math.exp(-a*7))}
 let mini=0;for(const c of[46.45,47.18,47.92]){const a=t-c;if(a>=0)mini=Math.max(mini,Math.exp(-a*12))}
 let jx=0,jy=0,hit=0;for(const h of hits){const a=t-h;if(a>=0&&a<1.5){const q=Math.exp(-a*5)*Math.sin(a*34);jx+=q*.10;jy+=q*.12;hit=Math.max(hit,Math.exp(-a*9))}}
 const cold=win(t,28.8,36.4,.8)*(1-d),shiver=cold*Math.sin(t*75)*.010,rage=win(t,39.0,39.9,.12),tr=rage*Math.sin(t*95)*.03+ch*Math.sin(t*140)*.03;
 // flip
 const fl=ss(51.3,52.1,t)-ss(53.95,54.6,t);const lift=Math.sin(fl*Math.PI)*.9+fl*.35;
 spin.position.set(shiver+tr+jx*.4,Math.sin(t*1.1)*.012+ch*.03,lift);spin.rotation.set(-jy*.8+Math.sin(t*.9)*.02-e[4]*.05,fl*Math.PI+jx+e[3]*.12+Math.sin(t*.7)*.025,Math.sin(t*.55)*.02+jx*.4+shiver*.8+(1-ss(61,61.4,t))*0+win(t,2.1,3.3)*.05-win(t,43.9,45.6)*.07);
 // eyes
 let bl=1;for(const b of blinkT){const a=Math.abs(t-b);if(a<.1)bl=Math.min(bl,a/.1)}if(hit>.3)bl=.05;
 const lid=cl(e[2]*bl+ch*.0);
 const eyeSet=(F,lid,gx,gy)=>F.eyes.forEach(E=>{E.up.rotation.x=mix(.3,-1.0,lid);E.up.rotation.z=0;E.lo.rotation.x=Math.PI+mix(.24,.85,lid);E.gz.rotation.set(-gy*.55,gx*.6,0);E.hl.visible=lid>.45});
 eyeSet(G,lid,e[3]+Math.sin(t*.8)*.04,e[4]);
 G.brows.forEach((b,i)=>{const s=i?1:-1;b.rotation.z=s*e[0]*.75;b.position.y=.55+e[1]*1.1+env*.03+(1-lid)*-.03+hit*-.05});
 const sn=win(t,13.8,15.0,.15)*Math.abs(Math.sin((t-13.8)*11));G.nose.position.z=.50+sn*.05-hit*.02;G.nose.scale.setScalar(1+sn*.16);
 const op=Math.pow(cl(env),.8);mouth(G,.235-.05*op+rage*.05+Math.max(0,e[5])*.05,op*(.2+.05*rage),e[5]);
 const slow=(t%3.1<.09&&t>4)?.8:0,led=Math.max(ch*9,slow,rage*4,mini*3,.12);G.led.material.emissiveIntensity=led;ledL.position.set(spin.position.x+.62,-.34,spin.position.z+1.25);ledL.intensity=ch*26+rage*7+mini*6+slow*.6;
 scs[0].visible=t>hits[0];scs[1].visible=t>hits[1]&&t<20.7;bnd.visible=t>=20.7||t<0;bnd.scale.setScalar(back((t-20.7)/.3)||.001);
 // broom
 const bz=(h)=>{const a=t-h;return a<0?1-ss(-.42,0,a)**2:ss(.05,.5,a)};let br=1,side=1;if(t>16.7&&t<18.2)br=bz(hits[0]);else if(t>=18.2&&t<19.6){br=bz(hits[1]);side=-1}
 broom.visible=br<.999;const tip=side>0?new T.Vector3(.55,-.08,.72):new T.Vector3(-.62,-.26,.70),dir=new T.Vector3(side*.42,-1,.62).normalize();broom.position.copy(tip).addScaledVector(dir,br*4.2);broom.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),dir);
 bits.forEach(b=>{const a=t-hits[b.k];b.m.visible=a>0&&a<1.3;if(b.m.visible){b.m.position.set((b.k?-.4:.4)+Math.cos(b.a)*(1+b.v*a),Math.sin(b.a)*(1+b.v*a)-a*a*.6,.15+b.z*a*1.3);b.m.rotation.set(a*b.s,a*4,0)}});
 // hands
 const h1=win(t,48.0,51.0,.5);H1.visible=h1>0;hl.position.set(-.6,-1.6,4.4);hl.intensity=Math.max(h1,win(t,55.7,60.5,.55))*13;H1.position.set(.98,-.86-(1-back(h1))*3.4,1.35);H1.rotation.set(-.1,-.15,-.14+Math.sin(t*3)*.03);
 const h2=win(t,55.7,60.5,.55);H2.visible=h2>0;H2.position.set(.90,-1.02-(1-back(h2))*3.6+Math.abs(Math.sin(t*4))*.03,1.45);H2.rotation.set(-.08,-.12,-.08+Math.sin(t*2.3)*.04);
 if(H2.visible){const bb=(t%1.7<.12)?.1:1;eyeSet(N,bb,t>58.7?-.55:Math.sin(t*2)*.3,t>58.7?.5:.1);N.brows.forEach((b,i)=>{b.position.y=.6;b.rotation.z=(i?-1:1)*.15});mouth(N,.26,t>58.75?.02:.12,1.1)}
 // smoke & breath
 smoke.forEach((s,i)=>{const a=(t-53.6-i*.09);const v=a>0&&a<2.4;s.visible=v;if(v){const u=a/2.4;s.position.set(-1.5+u*2.6+Math.sin(i*1.7+a*2)*.16,-1.5+u*2.0+Math.cos(i*2.3+a)*.15,1.5);s.scale.setScalar(.45+u*.9);s.material.opacity=.30*Math.sin(u*Math.PI)}});
 breath.forEach((s,i)=>{const st=29.6+i*.42,a=t-st,v=a>0&&a<1.2;s.visible=v;if(v){const u=a/1.2;s.position.set(.05+u*.55,-.5+u*.12,1.0+u*.5);s.scale.setScalar(.2+u*.75);s.material.opacity=.32*(1-u)*cl(u*5)*(1-d)}});
 // light
 const vol=1-win(t,60.6,61.4,.35)*.35;
 key.color=lerpC('#ffab63','#ffd9a0',d);key.intensity=mix(255,170,d)*mix(1,.6,cold)*vol;hemi.intensity=mix(.5,.95,d)*mix(1,1.15,cold);hemi.color=lerpC('#5f7ad0','#ffeecb',d);hemi.groundColor=lerpC('#2a2430','#b98a55',d);
 moon.color=lerpC('#7aa0ff','#ffd27a',d);moon.intensity=mix(210,300,d);moon.target.position.x=.35+d*.25;rim.color=lerpC('#8fb0ff','#fff1cf',d);
 // camera
 const z=zz(t),sh=(ch*.05+hit*.09);cam.position.set(Math.sin(t*.21)*.75+Math.sin(t*61)*sh,-.55+Math.sin(t*.17+1)*.35+Math.cos(t*53)*sh,z);const tight=cl((10.6-z)/2.4);cam.lookAt(0,mix(.0,-.16,tight),.2);cam.rotation.z+=Math.sin(t*.13)*.02;
 proj(t);R.render(S,cam);C.imageSmoothingQuality='high';C.drawImage(R.domElement,0,0,1080,1920);
 // grade
 const vg=C.createRadialGradient(540,900,520,540,960,1240);vg.addColorStop(0,'rgba(5,5,18,0)');vg.addColorStop(1,`rgba(5,5,18,${mix(.78,.42,d)})`);C.fillStyle=vg;C.fillRect(0,0,1080,1920);
 const bg=C.createLinearGradient(0,1250,0,1560);bg.addColorStop(0,'rgba(8,6,14,0)');bg.addColorStop(1,'rgba(8,6,14,.42)');C.fillStyle=bg;C.fillRect(0,1250,1080,670);
 if(cold>0){C.fillStyle=`rgba(70,120,255,${cold*.10})`;C.fillRect(0,0,1080,1920)}
 // chirp art
 const loop=t<.3?0:1;if(ca<.75||t<.3){const a=t<.3?.12:ca,o=t<.3?1:1-ss(.45,.75,a);C.save();C.globalAlpha=o;C.strokeStyle='#ff5a3c';C.lineCap='round';C.lineWidth=16;for(let i=0;i<3;i++){const r=70+i*62+a*70;C.beginPath();C.arc(790,1040,r,-.75,.35);C.stroke()}C.translate(815,1200);C.rotate(-.12);const s=.7+.3*back(a/.14);C.scale(s,s);C.font='128px Anton';C.textAlign='center';C.lineJoin='round';C.lineWidth=26;C.strokeStyle='#2a0906';C.strokeText('CHIRP!',0,0);C.fillStyle='#ffdf5a';C.fillText('CHIRP!',0,0);C.restore()}
 // title
 const ti=1-ss(3.0,3.3,t)+ss(63.75,64.02,t)*0;if(ti>0){C.save();C.globalAlpha=ti;C.textAlign='center';C.lineJoin='round';C.shadowColor='rgba(0,0,0,.6)';C.shadowBlur=24;const y=t*-3;for(const[s,yy,f,z2]of[['Why I chirp',275,'#fff3dc',128],['at 3 A.M.',415,'#ffb42e',150]]){C.font=z2+'px Fr';C.strokeStyle='#1b120c';C.lineWidth=22;C.strokeText(s,540,yy+y);C.fillStyle=f;C.fillText(s,540,yy+y)}C.restore()}
 caps(t)}
draw(0);window.frame=(t,q=.93)=>{draw(t);return k.toDataURL('image/jpeg',q).slice(23)};window.__ok();
