#!/bin/bash
set -euo pipefail
SRC=/var/www/unitedbeats/basilisk_iii/index.html
echo '==== price contexts ===='
grep -oE '.{0,35}[$][0-9][0-9,]{2,}.{0,35}' "$SRC" | head -20
echo '==== class names near price ===='
grep -oE 'class="[^"]*"' "$SRC" | sort | uniq -c | sort -rn | head -25
echo '==== CSS price/mono rules ===='
grep -nE 'price|mono|font-family|letter-spacing|word-spacing' "$SRC" | head -30
echo '==== stripe env on box ===='
ls /root/.stripe 2>/dev/null || echo 'no /root/.stripe'
printenv | grep -i stripe | sed 's/=.*/=***/' || echo 'no stripe env'
which stripe 2>/dev/null || echo 'no stripe cli'
