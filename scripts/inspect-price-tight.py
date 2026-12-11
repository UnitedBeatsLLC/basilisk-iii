#!/usr/bin/env python3
"""Find rendered-looking tight price typography and CSS around prices."""
import re
from pathlib import Path

FILES = [
    "/var/www/unitedbeats/basilisk_iii/index.html",
    "/var/www/unitedbeats.site/basilisk_iii/index.html",
    "/var/www/unitedbeats.online/basilisk_iii/index.html",
    "/srv/www/robertpelloni.com/basilisk_iii/index.html",
    "/srv/www/robertpelloni.com/shop/index.html",
]

# letter immediately before $price, or $price immediately followed by letter
TIGHT = re.compile(
    r"(?:[A-Za-z0-9,.\)\]\u2014\u2013]\$[0-9]|\$[0-9][0-9,]{2,}[A-Za-z])"
)

for f in FILES:
    p = Path(f)
    if not p.exists():
        print("MISSING", f)
        continue
    t = p.read_text(encoding="utf-8", errors="replace")
    print("====", f, "len", len(t))

    bad = []
    for m in TIGHT.finditer(t):
        start = max(0, m.start() - 30)
        end = min(len(t), m.end() + 30)
        s = t[start:end].replace("\n", " ")
        if "http" in s or "href" in s or "buy.stripe" in s:
            continue
        bad.append(s)
    print("tight-price candidates:", len(bad))
    for s in bad[:15]:
        print(" |", s)

    # CSS rules that could collapse spacing around prices
    print("-- CSS: price/mono/letter-spacing/word-spacing --")
    for i, line in enumerate(t.splitlines(), 1):
        if re.search(
            r"(price|mono|letter-spacing|word-spacing|font-feature|font-variant|white-space|text-rendering)",
            line,
            re.I,
        ):
            if len(line) > 220:
                line = line[:220] + "..."
            print(f"{i}: {line}")

    # Show exact markup around key moments
    for needle in [
        "Apex $57,999",
        "APEX $57,999",
        "The insight",
        "Parts alone",
        "Early Bird",
        "$28,065",
        "big\">$40,000",
    ]:
        idx = t.find(needle)
        if idx < 0:
            # try loose
            continue
        s = t[max(0, idx - 80) : idx + 120].replace("\n", " ")
        print(f"-- near {needle!r}: {s}")
