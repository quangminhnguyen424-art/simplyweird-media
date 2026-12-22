// node render.cjs page.html sheet out.jpg t1,t2,...   |  node render.cjs page.html video out.mp4 frames
const {chromium}=require('playwright');const {spawn,execFileSync}=require('child_process');const fs=require('fs'),http=require('http'),path=require('path');
const [page,mode,out,arg]=process.argv.slice(2);const root=__dirname;
const mime={'.html':'text/html','.js':'text/javascript','.woff2':'font/woff2','.json':'application/json'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':mime[path.extname(f)]||'application/octet-stream'});r.end(b)})});
(async()=>{await new Promise(r=>srv.listen(0,r));const url=`http://127.0.0.1:${srv.address().port}/${page}`;
 const open=async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()==='error'&&console.log(m.text()));await p.goto(url);await p.evaluate(()=>window.ready);return[b,p]};
 if(mode==='sheet'){const ts=arg.split(',').map(Number);const d=fs.mkdtempSync('/tmp/sh-');let n=0;const t0=Date.now();
  await Promise.all([0,1,2].map(async()=>{const[b,p]=await open();while(n<ts.length){const i=n++;fs.writeFileSync(`${d}/${String(i).padStart(3,'0')}.jpg`,Buffer.from(await p.evaluate(t=>window.frame(t),ts[i]),'base64'))}await b.close()}));
  console.log('ms/frame wall',(Date.now()-t0)/ts.length);const cols=Math.min(+process.argv[6]||6,ts.length);execFileSync('ffmpeg',['-y','-loglevel','error','-i',d+'/%03d.jpg','-vf',`scale=${process.argv[7]||330}:-1,tile=${cols}x${Math.ceil(ts.length/cols)}:padding=6`,'-frames:v','1',out]);}
 else{const N=+arg,K=4;const parts=[];await Promise.all([...Array(K).keys()].map(async k=>{const a=Math.floor(N*k/K),e=Math.floor(N*(k+1)/K),f=`${out}.${k}.mp4`;parts[k]=f;const[b,p]=await open();
   const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-c:v','libx264','-preset','medium','-crf','17','-threads','1','-pix_fmt','yuv420p',f],{stdio:['pipe','inherit','inherit']});
   for(let i=a;i<e;i++){const j=Buffer.from(await p.evaluate(t=>window.frame(t,.95),i/30),'base64');if(!ff.stdin.write(j))await new Promise(r=>ff.stdin.once('drain',r));if((i-a)%200==0)console.log(k,i-a,'/',e-a)}
   ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close()}));
  fs.writeFileSync(out+'.txt',parts.map(f=>`file '${path.resolve(f)}'`).join('\n'));execFileSync('ffmpeg',['-y','-loglevel','error','-f','concat','-safe','0','-i',out+'.txt','-c','copy',out]);parts.forEach(f=>fs.unlinkSync(f));}
 srv.close()})();
