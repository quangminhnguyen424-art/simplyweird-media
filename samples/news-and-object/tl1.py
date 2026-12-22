import json,subprocess,numpy as np
SR=48000;FPS=30
def load(p,ch=1):
    r=subprocess.run(["ffmpeg","-loglevel","error","-i",p,"-ac",str(ch),"-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout
    a=np.frombuffer(r,dtype=np.float32).copy();return a if ch==1 else a.reshape(-1,ch)
# id, speaker, cut in/out in the take, gap after, words with start times
L=[("w1","w",.13,4.62,.12,"Beaking .165 news! .565 Pigeons 1.285 across 1.765 the 2.165 city 2.325 are 2.645 walking 3.0 like 3.32 this. 3.52 Why? 4.156"),
("w2","w",4.93,7.6,.12,"Henrietta 4.965 Cluck 5.485 is 5.765 live 6.045 at 6.205 the 6.325 scene. 6.45 Henrietta? 7.07"),
("h1","h",.1,7.76,.12,"Walter, .161 it's .72 chaos! 1.12 Step, 1.96 bob, 2.55 step, 2.93 bob. 3.59 But 4.41 we 4.56 slowed 4.72 down 5.04 the 5.2 footage, 5.36 and 5.761 that 6.0 is 6.48 not 6.96 a 7.28 bob. 7.4"),
("h2","h",7.98,12.76,.15,"The 8.041 head 8.161 shoots 8.48 forward, 8.95 then 9.62 freezes 9.72 in 10.16 midair, 10.32 while 10.9 the 11.04 body 11.32 walks 11.6 up 11.92 to 12.08 meet 12.24 it! 12.4"),
("w3","w",7.97,8.88,.15,"It 8.1 freezes? 8.3"),
("h3","h",13.03,14.52,.15,"Let's 13.12 ask 13.281 a 13.52 local. 13.6 Sir? 14.2"),
("g1","g",.1,8.72,.15,"Look, .16 lady. .48 If 1.04 my 1.2 head's 1.36 moving, 1.76 the 2.08 whole 2.24 street's 2.48 a 2.84 blur. 2.96 You 3.6 fix 3.84 that 4.0 with 4.16 your 4.32 eyes. 4.48 I 5.04 fix 5.2 it 5.36 with 5.48 my 5.6 neck. 5.84 So 6.34 I 6.5 park 6.64 it, 6.88 take 7.12 a 7.36 good 7.44 look, 7.65 then 8.05 catch 8.2 up. 8.4"),
("w4","w",9.14,10.02,.15,"Can 9.205 he 9.365 prove 9.55 it? 9.8"),
("h4","h",14.79,22.45,.18,"In 14.85 nineteen 14.961 seventy-eight, 15.321 scientists 16.081 put 16.521 pigeons 16.681 on 17.081 a 17.2 treadmill. 17.321 They 18.05 kept 18.281 walking, 18.481 but 18.961 the 19.121 room 19.441 stood 19.681 still. 20.0 And 20.6 the 20.721 bobbing? 20.881 It 21.55 stopped! 21.8"),
("w5","w",10.38,13.42,.15,"So 10.45 it's 10.62 a 10.9 camera 11.0 stabilizer. 11.445 Made 12.52 of 12.8 neck. 12.95"),
("g2","g",8.95,11.55,.18,"You 9.0 people 9.3 wobble 9.64 the 10.0 whole 10.2 time. 10.4 It's 11.03 weird. 11.25"),
("w6","w",13.66,15.86,1.15,"This 13.72 just 14.0 in! 14.2 Chickens 14.72 do 15.2 it 15.36 too. 15.5"),
("h5","h",22.86,24.02,.2,"Back 22.9 to 23.15 you, 23.3 Walter. 23.5"),
("w7","w",17.55,20.62,1.0,"I'm 17.6 Walter 17.8 Tuskman. 18.12 I 19.02 have 19.18 no 19.42 neck. 19.6 Good 20.24 night. 20.38")]
A={k:load(f"a/{k}.mp3") for k in "whg"}
t=.12;segs=[];tr={k:np.zeros(int(70*SR),np.float32) for k in "whg"}
def rms(x): return np.sqrt(np.mean(x**2))
ref={k:np.sqrt(np.mean(A[k][np.abs(A[k])>.02]**2)) for k in A}
for id,k,a,b,g,ws in L:
    c=A[k][int(a*SR):int(b*SR)].copy()*(.16/ref[k]);r=int(.012*SR);c[:r]*=np.linspace(0,1,r);c[-r:]*=np.linspace(1,0,r)
    i=int(t*SR);tr[k][i:i+len(c)]+=c
    p=ws.split();W=[[p[j],t+float(p[j+1])-a] for j in range(0,len(p),2)]
    W=[[w,round(s,3),round(W[j+1][1] if j+1<len(W) else t+b-a,3)] for j,(w,s) in enumerate(W)]
    segs.append(dict(id=id,who=k,t0=round(t,3),t1=round(t+b-a,3),words=W));t+=b-a+g
dur=round(t,2);N=int(np.ceil(dur*FPS));env={}
for k in tr:
    tr[k]=tr[k][:int(N/FPS*SR)];h=SR//FPS
    e=np.array([rms(tr[k][max(0,i*h-h//2):i*h+h]) for i in range(N)]);e=np.clip((e/.2),0,1)**.8;env[k]=[round(float(x),3) for x in e]
json.dump(dict(dur=dur,frames=N,segs=segs,env=env),open("v1/data.json","w"))
open("v1/data.js","w").write("window.D="+json.dumps(dict(dur=dur,frames=N,segs=segs,env=env)))
np.savez("v1/voice.npz",**tr)
print(dur,N,[(s["id"],s["t0"],s["t1"]) for s in segs])
