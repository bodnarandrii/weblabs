#!/usr/bin/env bash

set -e

mkdir -p audio video

echo "=== Завантаження аудіо (MP3) ==="

yt-dlp -x --audio-format mp3 --audio-quality 192K -o "audio/boa_twilight.%(ext)s" "ytsearch1:Bôa Twilight official audio"
yt-dlp -x --audio-format mp3 --audio-quality 192K -o "audio/boa_rain.%(ext)s" "ytsearch1:Bôa Rain official audio"
yt-dlp -x --audio-format mp3 --audio-quality 192K -o "audio/self_control.%(ext)s" "ytsearch1:Laura Branigan Self Control official audio"
yt-dlp -x --audio-format mp3 --audio-quality 192K -o "audio/freestyler.%(ext)s" "ytsearch1:Bomfunk MC's Freestyler official audio"
yt-dlp -x --audio-format mp3 --audio-quality 192K -o "audio/master_of_puppets.%(ext)s" "ytsearch1:Metallica Master of Puppets official audio"
yt-dlp -x --audio-format mp3 --audio-quality 192K -o "audio/rammstein_deutschland.%(ext)s" "ytsearch1:Rammstein Deutschland official audio"

echo "=== Завантаження відео (MP4 H.264/AAC для повної сумісності з HTML5) ==="

yt-dlp -f "bestvideo[height<=720][vcodec^=avc1]+bestaudio[acodec^=mp4a]/best[height<=720][ext=mp4]" --merge-output-format mp4 -o "video/never_gonna_give_you_up.%(ext)s" "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
yt-dlp -f "bestvideo[height<=720][vcodec^=avc1]+bestaudio[acodec^=mp4a]/best[height<=720][ext=mp4]" --merge-output-format mp4 -o "video/lain_opening.%(ext)s" "ytsearch1:Serial Experiments Lain opening HD"
yt-dlp -f "bestvideo[height<=720][vcodec^=avc1]+bestaudio[acodec^=mp4a]/best[height<=720][ext=mp4]" --merge-output-format mp4 -o "video/lucky_star_opening.%(ext)s" "ytsearch1:Lucky Star opening HD"
yt-dlp -f "bestvideo[height<=720][vcodec^=avc1]+bestaudio[acodec^=mp4a]/best[height<=720][ext=mp4]" --merge-output-format mp4 -o "video/gta6_trailer.%(ext)s" "https://www.youtube.com/watch?v=QdBZY2fkU-0"

echo "=== Генерація постера poster.jpg з відео ==="
if command -v ffmpeg &> /dev/null; then
    ffmpeg -y -ss 00:00:05 -i "video/never_gonna_give_you_up.mp4" -vframes 1 -q:v 2 "video/poster.jpg"
fi

echo "Готово! Усі файли розкладені по папках audio/ та video/."