#!/usr/bin/env python3
"""Apply CAMPAIGN fallback language + Dec-5 copy residue cleanup to all live basilisk pages."""
from pathlib import Path
import sys

PAGES = [
    Path("/var/www/unitedbeats/basilisk_iii/index.html"),
    Path("/var/www/unitedbeats.site/basilisk_iii/index.html"),
    Path("/var/www/unitedbeats.online/basilisk_iii/index.html"),
    Path("/srv/www/robertpelloni.com/basilisk_iii/index.html"),
    Path("/srv/www/robertpelloni.com/shop/index.html"),
]

# Exact string replacements. Long-lead to short-tail order matters for overlaps.
REPLACEMENTS = [
    (
        "orders funded by Dec 10 target pre-Christmas US delivery.",
        "Wave 1: 3 build slots, built to order. Estimated delivery 3-4 weeks from deposit; every unit passes the QA gate before shipment.",
    ),
    (
        "Wave 1 — 3 flagship slots · orders funded by Dec 10 target pre-Christmas US delivery",
        "Wave 1 — 3 flagship slots · built to order · est. delivery 3–4 weeks from deposit · every unit passes the QA gate",
    ),
    (
        "Orders funded by Dec 10 target pre-Christmas US delivery — a target, not a guarantee; a small slip is possible and pre-disclosed here.",
        "Wave 1 is built to order: estimated delivery 3–4 weeks from deposit, and every unit passes the 4-task AI QA gate on its own silicon before shipment. Dates are estimates, not guarantees; a small slip is possible and pre-disclosed here.",
    ),
    (
        "The $50k machine is the halo; the $1,499 Environment is what scales.",
        "The $40,000 flagship is the reference build; the $1,499 Environment is what scales.",
    ),
    (
        "how a pledge becomes a shipped machine",
        "how an order becomes a shipped machine",
    ),
]

def main() -> int:
    total_hits = 0
    for p in PAGES:
        if not p.is_file():
            print(f"MISSING {p}", file=sys.stderr)
            continue
        text = p.read_text(encoding="utf-8")
        before = text
        page_hits = 0
        for old, new in REPLACEMENTS:
            n = text.count(old)
            if n:
                text = text.replace(old, new)
                page_hits += n
                print(f"  {p.name}: {n}x  {old[:50]}...")
        if text != before:
            p.write_text(text, encoding="utf-8")
            print(f"UPDATED {p} ({page_hits} replacements)")
            total_hits += page_hits
        else:
            print(f"unchanged {p}")
    # Residual check
    print("--- residual scan ---")
    for p in PAGES:
        if not p.is_file():
            continue
        t = p.read_text(encoding="utf-8")
        for needle in ("funded by Dec 10", "pre-Christmas", "50k machine", "pledge becomes", "prostitute"):
            if needle in t:
                print(f"  STILL PRESENT in {p}: {needle}")
    print(f"TOTAL replacements: {total_hits}")
    return 0

if __name__ == "__main__":
    sys.exit(main())
