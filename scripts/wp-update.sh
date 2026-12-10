#!/bin/bash
set -euo pipefail
WP=/srv/www/robertpelloni.com
wp --path="$WP" post get 44961 --field=post_content --allow-root > /tmp/wp44961-before.html
python3 - <<'PY'
from pathlib import Path
p = Path("/tmp/wp44961-before.html")
text = p.read_text(encoding="utf-8")
REPL = [
    (
        "orders funded by Dec 10 target pre-Christmas US delivery.",
        "Wave 1: 3 build slots, built to order. Estimated delivery 3-4 weeks from deposit; every unit passes the QA gate before shipment.",
    ),
    (
        "Orders funded by Dec 10 target pre-Christmas US delivery — a target, not a guarantee.",
        "Wave 1 is built to order: estimated delivery 3–4 weeks from deposit, and every unit passes the 4-task AI QA gate before shipment. Dates are estimates, not guarantees.",
    ),
    (
        "orders funded by Dec 10 target pre-Christmas US delivery — a target, not a guarantee.",
        "built to order: estimated delivery 3–4 weeks from deposit; every unit passes the QA gate before shipment. Dates are estimates, not guarantees.",
    ),
    (
        "Wave 1 — 3 flagship slots · orders funded by Dec 10 target pre-Christmas US delivery",
        "Wave 1 — 3 flagship slots · built to order · est. delivery 3–4 weeks from deposit · every unit passes the QA gate",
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
total = 0
for old, new in REPL:
    n = text.count(old)
    if n:
        text = text.replace(old, new)
        total += n
        print(f"{n}x {old[:60]}...")
Path("/tmp/wp44961-after.html").write_text(text, encoding="utf-8")
print("total", total)
for needle in ("funded by Dec 10", "pre-Christmas", "50k machine", "pledge becomes"):
    if needle in text:
        print("STILL", needle)
PY
# Backup post content then update
wp --path="$WP" post get 44961 --field=post_content --allow-root > /tmp/wp44961-backup-$(date +%Y%m%d-%H%M%S).html
wp --path="$WP" post update 44961 --post_content="$(cat /tmp/wp44961-after.html)" --allow-root
echo "updated post 44961"
wp --path="$WP" post get 44961 --field=post_content --allow-root | grep -o 'built to order[^<]*' | head
wp --path="$WP" post get 44961 --field=post_content --allow-root | grep -c 'funded by Dec 10' || true
