#!/usr/bin/env python3
"""
Pass-2 sales polish on the 5 static BASILISK III pages:
1) hero image preload (slow first decode on 4/5 mirrors)
2) mono price figures get horizontal breathing room (no more a$40,000computer look)
3) JS mono-wrapper also pads the price span
Idempotent. Backs up each file first.
"""
import re
import shutil
import time
from pathlib import Path

FILES = [
    "/var/www/unitedbeats/basilisk_iii/index.html",
    "/var/www/unitedbeats.site/basilisk_iii/index.html",
    "/var/www/unitedbeats.online/basilisk_iii/index.html",
    "/srv/www/robertpelloni.com/basilisk_iii/index.html",
    "/srv/www/robertpelloni.com/shop/index.html",
]

MARK_PRICE = "b3-price-space-2026-12-10"
MARK_PRELOAD = "b3-hero-preload-2026-12-10"
STAMP = time.strftime("%Y%m%d-%H%M%S")

CSS_SNIPPET = (
    "  /* === b3-price-space-2026-12-10: mono price figures keep prose breathing room === */\n"
    "  .mono{padding-inline:.1em}\n"
    "  p .mono, li .mono, .price-note .mono, .ans .mono, .tearly, .tier .tearly{\n"
    "    word-spacing:.08em;\n"
    "  }\n"
)

OLD_JS_SNIPPET = """        s.className = 'mono';
        s.textContent = p;"""
NEW_JS_SNIPPET = """        s.className = 'mono';
        /* keep a hair of air around the figure so it never collides with prose */
        s.style.padding = '0 .12em';
        s.textContent = p;"""

OLD_JS_SNIPPET2 = """        s.className = 'mono';
        s.textContent = p;
        frag.appendChild(s);"""
NEW_JS_SNIPPET2 = """        s.className = 'mono';
        s.style.padding = '0 .12em';
        s.textContent = p;
        frag.appendChild(s);"""


def fix_html(path: Path) -> list[str]:
    notes = []
    raw = path.read_text(encoding="utf-8")
    orig = raw

    # 1) hero preload
    if MARK_PRELOAD not in raw:
        # insert after the fonts stylesheet link (line with Google fonts css2)
        m = re.search(r'(<link href="https://fonts\.googleapis\.com/css2[^>]*>\n)', raw)
        if m:
            preload = (
                f'  <!-- {MARK_PRELOAD}: hero image preload for faster first paint -->\n'
                f'  <link rel="preload" as="image" href="assets/hero.png" fetchpriority="high" />\n'
            )
            raw = raw[: m.end()] + preload + raw[m.end() :]
            notes.append("hero-preload-added")
        else:
            notes.append("hero-preload-ANCHOR-MISSING")
    else:
        notes.append("hero-preload-already")

    # 2) price-space CSS — insert before the closing </style> of the main style block,
    #    preferably right after the b3-brand-v1 comment block.
    if MARK_PRICE not in raw:
        anchor = "/* === b3-brand-v1-2026-12-08:"
        idx = raw.find(anchor)
        if idx >= 0:
            # find end of that CSS block: next "\n  /*" or the script start
            # simpler: insert right before the closing </style> that follows this comment
            style_end = raw.find("</style>", idx)
            if style_end >= 0:
                raw = raw[:style_end] + CSS_SNIPPET + raw[style_end:]
                notes.append("price-css-added")
            else:
                notes.append("price-css-NO-STYLE-END")
        else:
            # fallback: first </style>
            style_end = raw.find("</style>")
            if style_end >= 0:
                raw = raw[:style_end] + CSS_SNIPPET + raw[style_end:]
                notes.append("price-css-added-fallback")
            else:
                notes.append("price-css-NO-ANCHOR")
    else:
        notes.append("price-css-already")

    # 3) JS wrapper padding (only if not already padded)
    if "s.style.padding = '0 .12em'" not in raw:
        if OLD_JS_SNIPPET in raw:
            raw = raw.replace(OLD_JS_SNIPPET, NEW_JS_SNIPPET, 1)
            notes.append("js-pad-added")
        elif "s.className = 'mono';" in raw and "s.textContent = p;" in raw:
            raw = raw.replace(
                "s.className = 'mono';",
                "s.className = 'mono';\n        s.style.padding = '0 .12em';",
                1,
            )
            notes.append("js-pad-added-loose")
        else:
            notes.append("js-pad-ANCHOR-MISSING")
    else:
        notes.append("js-pad-already")

    if raw != orig:
        backup = path.with_name(path.name + f".bak-pre-pricespace-{STAMP}")
        shutil.copy2(path, backup)
        path.write_text(raw, encoding="utf-8")
        notes.append(f"written backup={backup.name}")
    else:
        notes.append("no-change")
    return notes


for f in FILES:
    p = Path(f)
    if not p.exists():
        print("MISSING", f)
        continue
    print("====", f)
    for n in fix_html(p):
        print("  -", n)

# verify
print("\n==== verify ====")
for f in FILES:
    t = Path(f).read_text(encoding="utf-8")
    print(f, "preload", MARK_PRELOAD in t, "price-css", MARK_PRICE in t,
          "js-pad", "s.style.padding = '0 .12em'" in t, "len", len(t))
