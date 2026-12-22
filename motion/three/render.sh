# r.sh module outdir scene:dur ...   (2 at a time)
m=$1; o=$2; shift 2
for a in "$@"; do IFS=: read s d <<<"$a"; node shot.js render $m $s $d $o/$s.mp4 & while [ $(jobs -r|wc -l) -ge 3 ]; do sleep .5; done; done; wait; echo ALLDONE
