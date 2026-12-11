#!/usr/bin/env python3
"""Check rendered-looking price spacing and WP 44961 copy residue."""
import re
import subprocess
from pathlib import Path

print("==== WP 44961 content checks ====")
r = subprocess.run(
    [
        "ssh",
        "hetzner",
        "cd /srv/www/robertpelloni.com && /usr/local/bin/wp post get 44961 --field=post_content",
    ],
    capture_output=True,
    text=True,
)
body = r.stdout
print("wp length:", len(body))
for needle in [
    "pre-Christmas",
    "Dec 10",
    "Christmas",
    "built to order",
    "Estimated delivery",
    "BEGIN",
    "BEGINNING",
    "$40,000",
    "$57,999",
    "$999",
    "$1,499",
    "$20,000",
    "mono",
    "delivery",
    "weeks",
]:
    print(f"  {needle!r}: {body.count(needle)}")

# show windows around BEGIN and prices
for needle in ["BEGIN", "Built to order", "built to order", "Estimated", "$20,000", "deposit"]:
    idx = body.find(needle)
    if idx >= 0:
        print(f"-- near {needle!r}: {body[max(0,idx-80):idx+160]!r}")

print("\n==== tight price in WP (no spaces) ====")
tight = re.findall(r".{0,20}(?:[A-Za-z0-9,.\)]\$[0-9]|\$[0-9][0-9,]{2,}[A-Za-z]).{0,20}", body)
print("count", len(tight))
for s in tight[:15]:
    print(" |", s)

print("\n==== live static rendered text sample (curl) ====")
r2 = subprocess.run(
    ["curl", "-sS", "https://unitedbeats.org/basilisk_iii/"],
    capture_output=True,
    text=True,
)
html = r2.stdout
print("curl len", len(html))
# strip tags roughly around key lines
for needle in [
    "Apex $57,999",
    "The insight",
    "Parts alone",
    "Early Bird",
    "The $57,999 version",
]:
    idx = html.find(needle)
    print(f"find {needle!r}: {idx}")
