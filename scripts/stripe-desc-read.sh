#!/bin/bash
set -euo pipefail
python3 - <<'PY'
import re, urllib.request

urls = [
  "https://buy.stripe.com/bJedR9fIWfXE0D06n14800a",
  "https://buy.stripe.com/9B628r2WafXE71oh1F4800b",
  "https://buy.stripe.com/4gMbJ18gufXE5Xk12H48009",
]
for u in urls:
    print("====", u)
    req = urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        html = r.read().decode("utf-8", "replace")
    print("len", len(html))
    # title
    m = re.search(r"<title>([^<]+)</title>", html)
    print("title:", m.group(1) if m else None)
    # any Christmas / date claims
    for pat in [r"Christmas", r"pre-Christmas", r"Dec(?:ember)?\s*10", r"built to order",
                r"Estimated delivery", r"4 weeks", r"3–4", r"3-4", r"United Beats", r"BASILISK",
                r"Environment", r"deposit", r"40,000", r"20,000", r"999", r"1,499"]:
        ms = list(re.finditer(pat, html, re.I))
        if ms:
            print(f"  {pat}: {len(ms)} hits")
            for m in ms[:2]:
                s = html[max(0, m.start()-50):m.end()+80]
                s = re.sub(r"\s+", " ", s)
                print("   …", s[:180])
    # Stripe payment page often embeds JSON with description
    for pat in [
        r'"description"\s*:\s*"([^"]{5,400})"',
        r'"payment_description"\s*:\s*"([^"]{5,400})"',
        r'"product_description"\s*:\s*"([^"]{5,400})"',
        r'data-description="([^"]{5,400})"',
    ]:
        for m in re.finditer(pat, html):
            val = m.group(1)
            if any(k in val.lower() for k in ["basilisk", "environment", "deposit", "order", "christmas", "delivery", "united", "beat", "wave", "computer", "flagship"]):
                print("DESC:", val[:300])
PY
