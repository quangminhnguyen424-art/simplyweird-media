# sheet.sh SLUG cols -> /tmp/s_N.jpg (12 per page)
cd /home/user/simplyweird-media/out/motion3d/$1/stills; rm -f /tmp/s_*.jpg
ls *.jpg | split -l 12 - /tmp/pg_; n=0; for p in /tmp/pg_*; do n=$((n+1)); ffmpeg -v error -y $(sed 's/^/-i /' $p) -filter_complex "$(awk '{printf "[%d]scale=330:-1[v%d];",NR-1,NR-1}' $p)$(awk '{printf "[v%d]",NR-1}' $p)xstack=inputs=$(wc -l <$p):layout=$(awk '{i=NR-1;printf "%s%d_%d",(i?"|":""),(i%6)*330,int(i/6)*587}' $p):fill=black" -frames:v 1 /tmp/s_$n.jpg; done; rm /tmp/pg_*; ls /tmp/s_*
