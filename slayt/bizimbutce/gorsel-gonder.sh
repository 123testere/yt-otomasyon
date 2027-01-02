#!/usr/bin/env bash
# Slaytları claude/bizimbutce-gorsel dalına tek commit olarak koyar (çalışma klasörüne ve main'e dokunmaz), adreslerini yazar.
#   bash slayt/bizimbutce/gorsel-gonder.sh <cikti klasör adı>
set -euo pipefail
ad="$1"; cd "$(dirname "$0")/../.."; kok="slayt/bizimbutce/cikti/$ad"
ls "$kok"/*.jpg > /dev/null
export GIT_INDEX_FILE="$(mktemp -u)"
for f in "$kok"/*.jpg; do git update-index --add --cacheinfo "100644,$(git hash-object -w "$f"),$ad/$(basename "$f")"; done
agac=$(git write-tree); rm -f "$GIT_INDEX_FILE"; unset GIT_INDEX_FILE
# geçmişe eklenir (zorla push yok); adres commit kimliğiyle verilir, önbellek eskisini göstermez
git fetch -q origin claude/bizimbutce-gorsel 2>/dev/null && ust="-p FETCH_HEAD" || ust=""
c=$(git commit-tree "$agac" $ust -m "BizimBütçe görsel: $ad")
git push -q origin "$c:refs/heads/claude/bizimbutce-gorsel"
depo=$(git remote get-url origin | sed -E 's#\.git$##; s#^.*[:/]([^/:]+/[^/]+)$#\1#')
for f in "$kok"/*.jpg; do echo "https://raw.githubusercontent.com/$depo/$c/$ad/$(basename "$f")"; done
