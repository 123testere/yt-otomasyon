#!/usr/bin/env bash
# Video senaryosunu GitHub'da çizdirir, hazır olunca adresini yazar.  bash slayt/bizimbutce/video-gonder.sh <ad>
# Beklemeden döner (bekleme en çok 9 dk); "HAZIR DEĞİL" derse "bekle" ile yeniden çağır:  ... <ad> bekle
set -euo pipefail
ad="$1"; cd "$(dirname "$0")/../.."; dosya="slayt/bizimbutce/videolar/$ad.json"; dal="claude/bizimbutce-video-$ad"
if [ "${2:-}" != bekle ]; then
  node slayt/bizimbutce/video/reel.mjs "$dosya" x.mp4 --sina
  git fetch -q origin main
  export GIT_INDEX_FILE="$(mktemp -u)"; git read-tree FETCH_HEAD
  git update-index --add --cacheinfo "100644,$(git hash-object -w "$dosya"),$dosya"
  agac=$(git write-tree); rm -f "$GIT_INDEX_FILE"; unset GIT_INDEX_FILE
  c=$(git commit-tree "$agac" -p FETCH_HEAD -m "BizimBütçe video: $ad"); git push -q origin "$c:refs/heads/$dal"
fi
for i in $(seq 1 27); do
  sleep 20; d=$(git ls-remote origin "refs/heads/$dal") || continue
  if [ -z "$d" ]; then depo=$(git remote get-url origin | sed -E 's#\.git$##; s#^.*[:/]([^/:]+/[^/]+)$#\1#'); echo "https://github.com/$depo/releases/download/bizimbutce-video/$ad.mp4"; exit 0; fi
done
echo "HAZIR DEĞİL"; exit 2
