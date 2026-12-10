#!/bin/bash
set -euo pipefail
TS=$(date +%Y%m%d-%H%M%S)
echo "TS=$TS"
for p in \
  /var/www/unitedbeats/basilisk_iii \
  /var/www/unitedbeats.site/basilisk_iii \
  /var/www/unitedbeats.online/basilisk_iii \
  /srv/www/robertpelloni.com/basilisk_iii \
  /srv/www/robertpelloni.com/shop
do
  if [ -f "$p/index.html" ]; then
    cp -a "$p/index.html" "$p/index.html.bak-pre-fallback-$TS"
    echo "BACKED $p"
  else
    echo "MISSING $p/index.html"
  fi
done

SRC=/var/www/unitedbeats/basilisk_iii/index.html
echo '--- funded-by occurrences ---'
grep -n 'funded by Dec 10' "$SRC" | head -10
echo '--- halo ---'
grep -n '50k machine is the halo' "$SRC" | head -5
echo '--- pledge ---'
grep -n 'pledge becomes' "$SRC" | head -5
echo '--- pre-Christmas ---'
grep -n 'pre-Christmas' "$SRC" | head -10
