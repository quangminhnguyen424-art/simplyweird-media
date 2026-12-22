# fin.sh dir outname
ffmpeg -y -loglevel error -i $1/silent.mp4 -i $1/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart $1/$2
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration,nb_frames -of csv=p=0 $1/$2; ls -lh $1/$2
ffmpeg -nostats -hide_banner -i $1/$2 -af ebur128=peak=true:framelog=quiet -vf blackdetect=d=0.1,freezedetect=n=0.0003:d=1.5 -f null - 2>&1 | grep -E "I:|Peak:|black_start|freeze_" | tail -30
ffmpeg -nostats -hide_banner -i $1/$2 -vn -af silencedetect=n=-45dB:d=0.6 -f null - 2>&1 | grep silence_
