import sys,io,subprocess,os,json
import numpy as np
from rembg import remove,new_session
from PIL import Image,ImageDraw
from scipy import ndimage as n
# Cut the main object out of a video frame (free, local). pip install rembg onnxruntime scipy
# usage: VIDEOS=/dir cut.py OUTDIR ID:AT[:x,y,w,h[:OUTNAME[:MODE]]] ... | img:FILE:OUTNAME   (MODE cut (default), fill = keep see-through parts such as glass, circle, box = plain inset for cluttered scenes; AT = 0..1 of the video; box in 1080x1920 pixels)
s=None
def clean(im,mode='cut'):
  if mode in('circle','box'):
    im=im.convert('RGBA'); k=Image.new('L',im.size,0); d=ImageDraw.Draw(k); b=(0,0,im.width-1,im.height-1)
    d.ellipse(b,fill=255) if mode=='circle' else d.rounded_rectangle(b,60,fill=255); im.putalpha(k); return im
  global s; s=s or new_session('birefnet-general-lite')
  o=remove(im.convert('RGB'),session=s,post_process_mask=False); a=np.array(o)[...,3]
  m=a>110; l,k=n.label(m); 
  if k: z=n.sum(m,l,range(1,k+1)); m=np.isin(l,[i+1 for i in range(k) if z[i]>.08*z.max()])
  if mode=='fill': m=n.binary_fill_holes(n.binary_closing(np.pad(m,20),iterations=15))[20:-20,20:-20]; a=np.where(m,255,a)
  m=n.binary_dilation(m,iterations=3); aa=np.where(m,np.maximum(a,np.where(a>110,255,a)),0)
  rgb=np.array(im.convert('RGB')); return Image.fromarray(np.dstack([rgb,aa.astype('uint8')]))
def grab(i,at,box='0,470,1080,880',*_):
  f=f"{os.environ.get('VIDEOS','/tmp/v')}/{i}.mp4"; x,y,w,h=box.split(',')
  d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
  return Image.open(io.BytesIO(subprocess.check_output(['ffmpeg','-v','error','-ss',str(d*float(at)),'-i',f,'-frames:v','1','-vf',f'crop={w}:{h}:{x}:{y}','-f','image2pipe','-c:v','png','-'])))
if __name__=='__main__':
  os.makedirs(sys.argv[1],exist_ok=True)
  for a in sys.argv[2:]:
    p=a.split(':'); img=p[0]=='img'; out=p[2] if img else p[3] if len(p)>3 else p[0]
    o=clean(Image.open(p[1]) if img else grab(*p),p[4] if len(p)>4 else 'cut'); o.crop(o.getbbox()).save(f'{sys.argv[1]}/{out}.png'); print(out,o.getbbox())
