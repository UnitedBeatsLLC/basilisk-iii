# WEBSITE.md — Landing Page Copy (drop-in)

*Wave 1 direct-sales pages (live on our own sites since Dec 3, 2026; terms updated Dec 5, 2026 —
council replan: Indiegogo decoupled, Environment-only later if at all). Primary job: sell Wave 1
(3 flagship slots + Environment) and publish the QA-gate proof.
All renders labelled as concept renders wherever used.*

---

## LIVE STATE — Dec 5, 2026 web bundle (retheme + WP page + checkout + Google Shopping)

*The Dec 4 bundle Robert re-authorized from the basilisk iii chat, executed Dec 5, 2026:*

- **RETHEME (WS1):** all five deployed pages (unitedbeats.org/.site/.online `/basilisk_iii/`,
  robertpelloni.com `/basilisk_iii/` + `/shop/`) rethemed in place — "luxury × hyper":
  obsidian-black ground, ivory text, gold Cinzel display type with an animated gold sheen,
  acid-green accents, a gold→green→violet animated hairline under the hero, glow hovers;
  restrained spacing, no clutter, mobile overflow-guarded. Marker in the CSS:
  `b3-retheme-2026-12-05`. The software section now carries catalog v2 in summary:
  **250 programs · 28 categories · 103 plugins · 18 model sets · 28 MCP servers** —
  "Curated ultimate: best tool for every job, all QA-tested," linking SOFTWARE.md in the repo.
  The artifact source was SYNCED to the
  rethemed deployed build, replacing the stale $49,999 source — a future redeploy can no
  longer revert price, terms, metadata, or theme. **Actual deployed roots on the Hetzner box
  (verified Dec 10, 2026 — the old `~/workspace/ts-spaces/basilisk-iii/index.html` path is gone):**
  `/var/www/unitedbeats/basilisk_iii/index.html`, `/var/www/unitedbeats.site/basilisk_iii/index.html`,
  `/var/www/unitedbeats.online/basilisk_iii/index.html`, `/srv/www/robertpelloni.com/basilisk_iii/index.html`,
  `/srv/www/robertpelloni.com/shop/index.html`; WP post 44961 lives in the
  `/srv/www/robertpelloni.com` WordPress (`wp-cli` at `/usr/local/bin/wp`). Backup before edits:
  `index.html.bak-*` siblings of each file (and historical tarballs under `/root/`).
- **WORDPRESS (WS2):** real WP Page **"BASILISK III — The Best Computer"**
  (post 44961, slug `basilisk-iii`, published, hero render as featured image) at
  **https://robertpelloni.com/basilisk-iii/** — tiers at current prices, catalog v2 counts,
  deposit-terms line, CTAs to /shop/ and /basilisk_iii/. Site menu ("Menu", the site's only
  WP menu, 20 items) gained **BASILISK III → /basilisk-iii/** as its last item. Pinned post
  **"Top" (41839)**: "BASILISK III" appended to the first-paragraph centered link row after
  "My Dad's Business Rules" (same style, target _blank, rel noopener) → /basilisk-iii/;
  verified live on /top/; pre-edit backup at `/root/top-41839-backup-2026-12-05.html`.
- **CHECKOUT (WS3):** Stripe Payment Links (live, United Beats LLC account):
  Environment Early Bird $999 — https://buy.stripe.com/9B628r2WafXE71oh1F4800b ·
  Environment $1,499 — https://buy.stripe.com/4gMbJ18gufXE5Xk12H48009 ·
  Flagship DEPOSIT $20,000 (50% of $40,000; product labelled "DEPOSIT (50%)" with the
  balance-before-shipment + non-refundable-once-parts-ordered terms in its description) —
  https://buy.stripe.com/bJedR9fIWfXE0D06n14800a.
  All collect name/address + phone; email is collected by Stripe Checkout itself.
  Wired into all five pages: Environment card (both order buttons), Flagship card
  ("Reserve yours — $20,000 deposit"), configurator CTA (dynamic per tier), and the FAQ
  gained the final terms line: *"Orders: 50% deposit to start, balance due before shipment;
  deposit non-refundable once parts ordering begins."* APEX stays inquiry-only (button
  routes to the WP page); no links for Studio/World Kit. JSON-LD availability updated:
  Environment `InStock`, Flagship `LimitedAvailability` (offer = the machine at $40,000;
  the checkout collects its deposit), APEX/Studio/World Kit unchanged `PreOrder`.
- **GOOGLE SHOPPING (WS4):** Merchant Center feed built — `google-merchant-feed.xml`
  (Flagship $40,000 preorder · APEX $57,999 preorder/inquiry-noted · Environment
  $1,499 with $999 sale_price, in_stock; brand United Beats, MPN per tier,
  identifier_exists=no; render images; US shipping included on hardware). Sitemaps:
  WP page auto-included in robertpelloni.com wp-sitemap; supplementary
  `basilisk-sitemap.xml` (static /basilisk_iii/ + /shop/ + /basilisk-iii/) live on
  robertpelloni.com and unitedbeats.org; robertpelloni.com robots.txt references both
  sitemaps. NO Google verification found on either domain — Merchant Center account
  creation + URL claim/verify + feed upload remain Robert-only steps, written up step by
  step in **GOOGLE-SHOPPING-SETUP.md** (with the honest caveat: listing is achievable;
  Google picks the queries; a high→low price sort puts $40K–$58K at the top by arithmetic).

---

## HERO

**THE BEST COMPUTER**

Not the best *parts*. The best **computer** — the one that arrives with every creative tool
installed, patched, and configured, an AI that operates the software with you, and a teacher
included until you can fly it.

[ **Watch it make a track →** ] (video: superdawmcp building a song in Ableton, untouched footage)
[ **Get the launch email** ] — email capture: *"Launch night list — specs, prices, and the demo
track's project file, free."*

*Flagship $40,000 — Wave 1: 3 slots only · The Environment for your own machine $999 early bird ·
Orders funded by Dec 10 target pre-Christmas US delivery (a target, not a guarantee)*

[hero.png — caption: *Concept render of the flagship configuration. Real photos of Unit 001 land
the week it's built — we label renders as renders.*]

## SECTION — THE DEMO IS REAL

On December 3, 2026, our harness opened Ableton Live by itself, loaded instruments, programmed
synth patches, arranged and polished a complete 128-bar psytrance track, and ported it to REAPER
and Ardour. The code is open. The project files are downloadable. This is what "the AI can use the
software" actually means — and it's the *minimum* your machine does on day one.

[desk-setup.png — caption: *Concept render. The screen shows the idea: your DAW, your AI, one desk.*]

## SECTION — WHY A NORMAL PC CAN'T DO THIS

An AI on a bare machine will describe a track and send you to a website. The difference isn't the
model — it's the **environment**: software installed and licensed, patches applied, and an MCP
control layer wiring the AI into the DAW, the video editor, the image generator, the compiler.
Nobody sells that environment. System integrators sell silicon. We sell the finished thing.

## SECTION — WHAT'S INSIDE

**Hardware** — 64 cores. 256GB ECC. RTX 5090. 16TB of Gen5-class flash. RME audio. Quiet enough
for a microphone. [Full parts list + the prices we paid attention to → PARTS]
**Software** — Ableton Live 12 Suite, REAPER, Ardour, Resolve, Blender, Godot, ComfyUI, local AI
models on your GPU, a full dev toolchain. Installed. Configured. Sample projects loaded.
**The harness** — ask for a track, a cut, a render, a build. Watch it happen in real software.
**Lessons** — a real curriculum, taught live by a human, built on your projects.
**Your files** — every project in open, native formats, in your folders. Fire us tomorrow and
everything still opens. That's the point.

[internals.png — caption: *Concept render: Threadripper PRO, 8× ECC RDIMM, RTX 5090, Gen5 NVMe.*]

## SECTION — PICK YOUR WEAPON

| | |
|---|---|
| **THE ENVIRONMENT — $999 early bird** ($1,499 standard) | The whole software environment + AI harness for the machine you already own. 4 lessons. **On sale now.** |
| **THE BEST COMPUTER — $40,000** | The flagship. Everything, maxed. 10 lessons, 2 years of updates. **Wave 1: 3 slots, direct only.** |
| **BASILISK III APEX — $57,999** | The flagship with the RTX PRO 6000 Blackwell 96GB. **Wave 1: inquiry / wire-quote only** — not a checkout item. |
| **STUDIO — $14,999** | Future waves / inquiry only — not a Wave 1 offer. |
| **TAKE OVER THE WORLD KIT — $69,999** | Future waves / inquiry only — not a Wave 1 offer. 10 numbered units. |

[ **Order / inquire →** ] · [ **Join the launch list** ]

*Wave 1 terms, plainly: orders funded by Dec 10 target pre-Christmas US delivery (target, not a
guarantee); parts are ordered only after your funds clear; no unit ships until it passes our
4-task AI QA gate on its own silicon.*

## SECTION — OBSOLESCENCE, ANSWERED

"Won't this be outdated in a year?" The silicon ages; **the environment compounds** — monthly
patch drops, new MCP tools, new models, all delivered to your machine. And the platform is modular:
RAM doubles in a slot, a second GPU drops in a slot. You bought a practice, not a snapshot.

## FAQ (short form — full FAQ on the campaign page)

**Can I just buy the parts myself?** Yes — and then buy The Environment tier and get everything
that makes them a product. **Will it arrive by Christmas?** Orders funded by Dec 10 *target*
pre-Christmas US delivery — a target, not a guarantee; we ship only what passes the QA gate. **Do my projects require a subscription?** Never. **Is the AI local?**
It can be, entirely. **Are those photos real?** They're labelled concept renders until Unit 001 is
built; then real photos replace them. We'd rather label a render than fake a photo.

## FOOTER

Built by Robert Pelloni · United Beats LLC, Michigan · Software: github.com/robertpelloni/superdawmcp
· [Email capture repeat] · © 2026
