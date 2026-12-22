# sheet.sh module dur scene:times ...
m=$1; shift
for a in "$@"; do IFS=: read s d t <<<"$a"; node shot.js still $m $s $d $t & while [ $(jobs -r|wc -l) -ge 3 ]; do sleep .3; done; done; wait
python3 - "$m" "$@" <<'P'
import sys
from PIL import Image
m=sys.argv[1]; f=[]
for a in sys.argv[2:]:
    s,d,t=a.split(':'); f+=[Image.open(f'out/{m}-{s}-{x}.jpg').resize((324,576)) for x in t.split(',')]
n=6; c=Image.new('RGB',(324*n,576*((len(f)+n-1)//n)))
for i,x in enumerate(f): c.paste(x,(i%n*324,i//n*576))
c.save('out/sheet.jpg',quality=88)
P
