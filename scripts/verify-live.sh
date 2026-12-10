#!/bin/bash
set -euo pipefail
wp --path=/srv/www/robertpelloni.com cache flush --allow-root 2>/dev/null || true
wp --path=/var/www/unitedbeats cache flush --allow-root 2>/dev/null || true
echo '--- live residual scan ---'
for u in \
  https://unitedbeats.org/basilisk_iii/ \
  https://unitedbeats.site/basilisk_iii/ \
  https://unitedbeats.online/basilisk_iii/ \
  https://robertpelloni.com/basilisk_iii/ \
  https://robertpelloni.com/shop/ \
  https://robertpelloni.com/basilisk-iii/
do
  body=$(curl -fsSL --max-time 25 "$u" || echo '')
  echo "== $u =="
  echo "$body" | grep -c 'funded by Dec 10' || true
  echo "$body" | grep -c 'pre-Christmas' || true
  echo "$body" | grep -c '50k machine' || true
  echo "$body" | grep -c 'pledge becomes' || true
  echo "$body" | grep -c 'built to order' || true
  echo "$body" | grep -c 'prostitute' || true
done
