// node shot.js still MODULE scene dur t1,t2,.. | node shot.js render MODULE scene dur out.mp4
const {chromium}=require('playwright');const {spawn}=require('child_process');const http=require('http'),fs=require('fs'),path=require('path');
(async()=>{const [,,mode,mod,sc,d,arg]=process.argv;const srv=http.createServer((q,s)=>{const f=path.join(__dirname,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,b)=>{if(e){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':f.endsWith('.html')?'text/html':'text/javascript'});s.end(b)})}).listen(0);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();p.on('console',m=>m.type()=='error'&&console.log(m.text()));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(`http://localhost:${srv.address().port}/index.html?m=${mod}&s=${sc}&d=${d}`);await p.waitForFunction('window.ready',null,{timeout:60000});
const t0=Date.now();
if(mode=='still'){for(const t of arg.split(',')){fs.writeFileSync(`out/${mod}-${sc}-${t}.jpg`,Buffer.from(await p.evaluate(t=>seek(+t),t),'base64'))}console.log(sc,'s/frame',(Date.now()-t0)/1000/arg.split(',').length)}
else{const n=Math.round(+d*30);const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-crf','14','-preset','fast','-pix_fmt','yuv420p',arg]);for(let i=0;i<n;i++){const j=Buffer.from(await p.evaluate(t=>seek(t),i/30),'base64');if(!ff.stdin.write(j))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log('done',sc,n,(Date.now()-t0)/1000)}
await b.close();srv.close()})();
