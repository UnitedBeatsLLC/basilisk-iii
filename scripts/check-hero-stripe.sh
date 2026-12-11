#!/bin/bash
set -euo pipefail
SRC=/var/www/unitedbeats/basilisk_iii/index.html
echo '==== preload / hero ===='
grep -nE 'preload|hero\.(png|jpg|webp)|<link' "$SRC" | head -25
echo '==== stripe page descriptions from local curl ===='
for u in \
  https://buy.stripe.com/bJedR9fIWfXE0D06n14800a \
  https://buy.stripe.com/9B628r2WafXE71oh1F4800b \
  https://buy.stripe.com/4gMbJ18gufXE5Xk12H48009
do
  echo "---- $u ----"
  curl -sSL "$u" | python3 -c "
import sys,re
html=sys.stdin.read()
print('len', len(html))
for pat in ['Christmas','pre-Christmas','Dec 10','built to order','Estimated','delivery','deposit','description','og:description']:
    if pat.lower() in html.lower():
        print(' HIT', pat)
# extract meta description and json-ld-ish strings
for m in re.finditer(r'<meta[^>]+content=\"([^\"]{10,300})\"', html):
    c=m.group(1)
    if any(k in c.lower() for k in ['christmas','delivery','deposit','basilisk','environment','order','built']):
        print('META', c[:220])
for m in re.finditer(r'\"(?:description|product_desc|payment_description)\"\s*:\s*\"([^\"]{10,300})\"', html):
    print('JSON', m.group(1)[:220])
# visible text snippets with $
text=re.sub(r'<script[^>]*>.*?</script>',' ',html,flags=re.S)
text=re.sub(r'<[^>]+>',' ',text)
text=re.sub(r'\s+',' ',text)
for m in re.finditer(r'.{0,40}(Christmas|Dec 10|pre-Christmas|built to order|Estimated delivery).{0,80}', text, re.I):
    print('TEXT', m.group(0)[:160])
"
done
