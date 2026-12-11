#!/usr/bin/env python3
"""Static residue scan — flags banned honesty language on live HTML dumps or local pages.

Usage:
  python3 residue-scan.py <file-or-dir> [...]
  python3 residue-scan.py --urls https://unitedbeats.org/basilisk_iii/ ...

Exit 1 if any hit. Prints one line per hit with file:line.
"""
import re
import sys
import pathlib
import urllib.request

BAD = [
    (r"pre-Christmas", "Christmas delivery promise"),
    (r"funded by Dec", "funded-by-Dec residue"),
    (r"Christmas", "Christmas language (audit — may be OK in historical docs)"),
    (r"\$50k machine", "stale $50k halo wording"),
    (r"pledge becomes", "stale pledge wording"),
    (r"prostitute", "JOKE SLOGAN — must never be public"),
    (r"toy of the century", "JOKE SLOGAN — must never be public"),
    (r"Neuroticfish", "JOKE SLOGAN — must never be public"),
    (r"site\.unitedbeats\.org", "wrong mirror hostname"),
]

def scan_text(label: str, text: str) -> list:
    hits = []
    for i, line in enumerate(text.splitlines(), 1):
        for pat, why in BAD:
            if re.search(pat, line, re.I):
                hits.append((label, i, why, line.strip()[:160]))
    return hits

def main() -> int:
    args = sys.argv[1:]
    if not args:
        print(__doc__)
        return 2
    hits = []
    if args[0] == "--urls":
        for url in args[1:]:
            try:
                with urllib.request.urlopen(url, timeout=30) as r:
                    text = r.read().decode("utf-8", "replace")
                hits.extend(scan_text(url, text))
            except Exception as e:
                hits.append((url, 0, f"FETCH FAIL: {e}", ""))
    else:
        for arg in args:
            p = pathlib.Path(arg)
            files = [p] if p.is_file() else list(p.rglob("*.html")) + list(p.rglob("*.md"))
            for f in files:
                try:
                    hits.extend(scan_text(str(f), f.read_text(encoding="utf-8", errors="replace")))
                except Exception as e:
                    hits.append((str(f), 0, f"READ FAIL: {e}", ""))
    for label, line, why, snippet in hits:
        print(f"{label}:{line}: {why}: {snippet}")
    print(f"\n{len(hits)} hit(s)")
    return 1 if hits else 0

if __name__ == "__main__":
    raise SystemExit(main())
