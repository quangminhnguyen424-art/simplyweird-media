import sys, subprocess, numpy as np
from PIL import Image, ImageFilter, ImageChops
D='/tmp/v2/st'
def load(n): return Image.open(f'{D}/{n}.png').convert('RGB')
def part_mask(A,B,thr=38):
    d=np.asarray(ImageChops.difference(A,B).convert('L'))
    m=Image.fromarray(((d>thr)*255).astype('uint8'))
    m=m.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(11)).filter(ImageFilter.GaussianBlur(2))
    return m
def ease_bounce(t):
    if t<0.7: return (t/0.7)**2
    u=(t-0.7)/0.3; return 1-0.08*np.sin(np.pi*u)*(1-u)
def render(a,b,mode,dur,t_land,out,hold_only=False):
    A,B=load(a),load(b); W,H=A.size; fps=30; n=int(round(dur*fps))
    M=part_mask(A,B); bbox=M.getbbox() or (0,0,W,H)
    glow=M.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(6))
    yellow=Image.new('RGB',(W,H),(255,215,0))
    fall=0.55 # seconds of animation before landing
    p=subprocess.Popen(f"ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgb24 -s {W}x{H} -r {fps} -i - -vf scale=1080:1934,crop=1080:1920,format=yuv420p -c:v libx264 -preset veryfast -crf 18 {out}",shell=True,stdin=subprocess.PIPE)
    for i in range(n):
        t=i/fps
        if hold_only: fr=B.copy()
        elif t<t_land-fall: fr=A.copy()
        elif t<t_land:
            u=(t-(t_land-fall))/fall; fr=A.copy()
            if mode=='drop':
                off=int(-(bbox[3]+20)*(1-ease_bounce(u)))
                fr.paste(B.transform((W,H),Image.AFFINE,(1,0,0,0,1,-off)),(0,0),M.transform((W,H),Image.AFFINE,(1,0,0,0,1,-off)))
            elif mode=='rise':
                off=int(120*(1-u)**2)
                fr.paste(B.transform((W,H),Image.AFFINE,(1,0,0,0,1,-off)),(0,0),M.point(lambda v:int(v*min(1,u*2))).transform((W,H),Image.AFFINE,(1,0,0,0,1,-off)))
            else: # pop: scale about bbox center
                s=0.3+0.7*ease_bounce(u)+0.1*np.sin(np.pi*u)
                cx=(bbox[0]+bbox[2])/2; cy=(bbox[1]+bbox[3])/2
                aff=(1/s,0,cx-cx/s,0,1/s,cy-cy/s)
                fr.paste(B.transform((W,H),Image.AFFINE,aff),(0,0),M.transform((W,H),Image.AFFINE,aff))
        else:
            fr=B.copy(); k=t-t_land
            if k<0.6:
                g=glow.point(lambda v:int(v*0.55*(1-k/0.6)))
                fr=Image.composite(yellow,fr,g)
        # camera: slow push-in + landing shake
        z=1+0.06*t/dur
        sx=sy=0
        if not hold_only and 0<=t-t_land<0.25: sx=int(6*np.sin(t*90)); sy=int(5*np.cos(t*70))
        cw,ch=W/z,H/z; x0=(W-cw)/2+sx; y0=(H-ch)*0.55+sy
        fr=fr.crop((int(x0),int(y0),int(x0+cw),int(y0+ch))).resize((W,H),Image.BILINEAR)
        p.stdin.write(fr.tobytes())
    p.stdin.close(); p.wait()
if __name__=='__main__':
    a,b,mode,dur,tl,out=sys.argv[1:7]
    render(a,b,mode,float(dur),float(tl),out,hold_only=(mode=='hold'))
