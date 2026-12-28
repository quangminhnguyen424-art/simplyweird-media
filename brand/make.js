// Simply Weird covers and page art. Usage: node make.js covers|page VIDEO_DIR [covers.json]
// covers: for each entry reads VIDEO_DIR/ID.mp4, takes the frame at fraction `at`, writes covers/ID.jpg (1080x1920).
// Profile grids show only the middle 3:4 (rows 240-1680): keep the tag, title and subject inside it.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{execFileSync:x}=require('child_process');
const [mode,vd,list='covers.json']=process.argv.slice(2),D=__dirname,O=path.join(D,'covers');
const b64=(f,m)=>`data:${m};base64,${fs.readFileSync(f).toString('base64')}`;
const S={build:['BUILD IT','#FFC72C','#14213D'],how:['HOW IT WORKS','#12B5A5','#fff'],myth:['MYTH CHECK','#F0508A','#fff'],whatif:['WHAT IF?','#6C4DE0','#fff'],numbers:['BIG NUMBERS','#6C4DE0','#fff'],now:['NOW WHAT?','#F2552C','#fff'],day:['FIRST DAY','#F28C28','#14213D'],money:['MONEY','#2E9E5B','#fff'],story:['TRUE STORY','#A3262A','#fff']};
const font=b64(D+'/../engine/assets/fonts/Baloo2-800.ttf','font/ttf'),cast=n=>b64(`${D}/cast/${n}.png`,'image/png');
const css=`@font-face{font-family:B;src:url(${font})}*{box-sizing:border-box;margin:0}body{font-family:B;overflow:hidden;position:relative}img{display:block}`;
function frame(id,at){const f=`${vd}/${id}.mp4`,d=+x('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',f]);
 return 'data:image/jpeg;base64,'+x('ffmpeg',['-v','error','-ss',String(d*at),'-i',f,'-frames:v','1','-vf','crop=1080:880:0:470','-f','image2pipe','-c:v','mjpeg','-q:v','2','-'],{maxBuffer:3e7}).toString('base64');}
const cover=c=>{const [tag,bg,fg]=S[c.s],m=Math.max(...c.t.map(l=>l.length)),fs_=Math.min(c.t.length>1?205:260,Math.floor(1720/m));
 return `<style>${css}body{width:1080px;height:1920px;background:${bg};color:${fg}}.i{position:absolute;top:800px;left:0;width:1080px;height:1120px;border-top:16px solid #14213D;overflow:hidden}.i img{height:1104px;position:absolute;left:50%;transform:translateX(${c.x||-50}%)}
 .g{position:absolute;top:276px;left:60px;background:#14213D;color:#fff;font-size:44px;line-height:1;padding:16px 28px 10px;border-radius:18px}.t{position:absolute;left:60px;right:40px;top:370px;height:420px;display:flex;flex-direction:column;justify-content:center}.k{font-size:70px;line-height:1}.l{font-size:${fs_}px;line-height:.86;letter-spacing:-2px;white-space:nowrap}.h{position:absolute;right:50px;top:236px;height:200px}</style>
 <div class=i><img src="${frame(c.id,c.at)}"></div><div class=g>${tag}</div><img class=h src="${cast('huh')}"><div class=t><div class=k>${c.k}</div>${c.t.map(l=>`<div class=l>${l}</div>`).join('')}</div>`};
const banner=(w,h,z,cards,q=z)=>`<style>${css}body{width:${w}px;height:${h}px;background:#FFC72C;color:#14213D}.c{position:absolute;border:${9*q}px solid #fff;border-radius:${24*q}px;overflow:hidden;box-shadow:0 ${8*q}px 0 #14213D;width:${400*q}px;height:${326*q}px}.c img{width:100%;height:100%;object-fit:cover}
 .m{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:${1150*z}px;height:${330*z}px;display:flex;align-items:center;justify-content:center;gap:${28*z}px;background:#FFC72C;border-radius:${60*z}px}.m img{height:${310*z}px}.n{font-size:${142*z}px;line-height:.82;letter-spacing:-${3*z}px}.s{font-size:${38*z}px;line-height:1;margin-top:${22*z}px;white-space:nowrap}</style>
 ${cards.map(([id,at,l,t,r])=>`<div class=c style="left:${l*w}px;top:${t*h}px;transform:translate(-50%,-50%) rotate(${r}deg)"><img src="${frame(id,at)}"></div>`).join('')}
 <div class=m><img src="${cast('huh')}"><div><div class=n>Simply<br>Weird</div><div class=s>Everyday things, weirdly explained</div></div><img src="${cast('engineer')}"></div>`;
const ring=[['crane',.68,.07,.13,-7],['toilet',.06,.27,.08,4],['ski',.74,.5,.06,-3],['garage',.82,.73,.08,5],['garbage',.97,.93,.13,-5],['pan',.12,.05,.5,5],['scooter',.22,.95,.5,-6],['star',.05,.07,.88,-5],['train',.03,.27,.93,5],['garbage',.05,.5,.95,-4],['earth',.04,.73,.93,4],['crane',.1,.93,.88,6]];
const avatar=`<style>${css}body{width:1080px;height:1080px;background:#FFC72C}img{position:absolute;height:1010px;left:50%;top:120px;transform:translateX(-50%)}</style><img src="${cast('huh')}">`;
(async()=>{const b=await chromium.launch(),p=await b.newPage();const shot=async(html,w,h,out)=>{await p.setViewportSize({width:w,height:h});await p.setContent(html);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:out,...(out.endsWith('jpg')?{type:'jpeg',quality:90}:{})});console.log(out)};
if(mode=='covers')for(const c of JSON.parse(fs.readFileSync(path.join(D,list))))await shot(cover(c),1080,1920,`${O}/${c.id}.jpg`);
else{await shot(banner(1640,924,1,ring),1640,924,D+'/facebook-cover.png');await shot(banner(2560,1440,1.04,ring,1.55),2560,1440,D+'/youtube-banner.png');await shot(avatar,1080,1080,D+'/avatar.png')}
await b.close()})();
