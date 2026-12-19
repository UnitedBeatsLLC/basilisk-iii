# HANDOFF.md — resumption state

Updated each time the autonomous loop pass concludes or context is tight.

## Last pass
- **When:** 2026-12-19 (builder-prompt adoption v3 — One UI by Default).
- **Who:** Bobbi (MiMoCode session `ses_ffe5d7352a30bffeCVxD2h32sQ`).
- **Repo:** `0.9.3` at `907e908`+ after sync-merge (origin added BUILDER-PROMPT.md v3 section; local added CDP script isolation).

## What this pass (2026-12-19) shipped
1. **PROMPT ADOPTION v3 transition** recorded in `report.md`: caught up (HANDOFF/MEMORY/TODO/IDEAS/VISION + git), sync-merged (committed `cdp-audit.mjs` per-URL isolation + checkout-sweep tab cleanup; merged origin `e93bd59`; no conflicts; pushed), builder loop resumed on canonical `prompt-cycle.txt`.
2. **`prompt-cycle.txt` + `prompts.txt` = builder prompt v3**, SHA-256 `33c2adec2c05d3bdb87b05061deee4af519aa06ceed6b3f7d92422ca3f9f2340` — **verified**. One UI by Default (Robert Dec 18 FINAL 22:41).
3. **Doc drift closed:** `VISION.md` and `IDEAS.md` no longer carry the old `advanced`-toggle / morning-always-show doctrine.
4. **Remote retargeted** to `https://github.com/UnitedBeatsLLC/basilisk-iii.git` (GitHub moved the repo).

## What pass 4 (cycle 38, Dec 18) shipped
1. **PROMPT ADOPTION v2 transition** recorded: caught up, sync-merged, builder loop on `prompt-cycle.txt` (13,170 bytes, SHA-256 `eadb1ac0…`).
2. **`prompts.txt` synced to v2** (was stale v1).
3. **Flagship DEPOSIT Christmas residue CLOSED.** CDP :9222; `scripts/checkout-copy-sweep.mjs` zero residue on all 3 Stripe links. Live buyer copy in `PAYMENT-OPS.md`.

## What pass 3 (Dec 11) shipped
1. **Invoice template** (Flagship/APEX balance, wire/ACH, terms matching published copy) in `PAYMENT-OPS.md`.
2. **LAUNCH POST DRAFTS** in `CAMPAIGN.md` — X short + LinkedIn/Facebook + builder-note. Drafts only. Gate: QA log exists + Robert says go. Posting rules attached.
3. **`scripts/checkout-copy-sweep.mjs`** — standing CDP sweep of all 3 Stripe payment links. Empty SPA body = failure. (Dec 11: Flagship DEPOSIT residue found. Dec 18: clean.)
4. **`scripts/residue-scan.py`** — honesty-residue scanner for files and URLs.
5. **README.md / DESIGN.md** status lines refreshed off stale Dec 3 "nothing published" text.
6. **Christmas / funded-by-Dec wording stripped from internal current-copy specs** so it cannot be re-pasted: `WEBSITE.md` LIVE STATE quotes, `CAMPAIGN.md` tier table + Wave 1 Terms + FAQ, `BUILD.md` tagline, `ROADMAP.md` honesty row. Historical docs left intact.
7. CDP residue sweep on all 5 live surfaces: zero Christmas / joke-slogan / `$50k` / `pledge becomes` hits. Hero preload on mirrors.

## Still blocked (not software — do not retry as if they were bugs)
| Blocker | Why | Who unblocks |
|---|---|---|
| QA-gate rehearsal | All 10 pink disks live NTFS (C/D/F/G/I/J/K/L/M/N). Never image working drives. | Robert plugs blank spare NVMe or names a drive he accepts losing |
| ~~Stripe deposit description~~ | **CLOSED** — Christmas residue gone, verified via CDP 2026-12-18. Live wording in `PAYMENT-OPS.md`. | Done |
| ~~Parts-PO rule~~ | **CLOSED** — APPROVED by Robert Dec 12, IN FORCE. Two-tranche structure adopted Dec 15. | Done |
| Google Merchant Center | CDP profile logged out of Google. | Robert sign-in |
| PCPartPicker | Saved login rejected twice. | Robert username or browser takeover |
| Wire/ACH bank fields | Only Robert has them. | Robert fills PAYMENT-OPS.md brackets |
| Watch-rig HDMI / flags / retention | Physical + policy. | Robert at the desk |
| X + LinkedIn posts | RELEASED Dec 12. Facebook PUBLISHED. X + LinkedIn pending — browser-route only. | Browser route / Robert posts |
| Proof video | Needs the rehearsal. | After NVMe |

## Non-obvious discoveries (cumulative)
- Deploy roots on Hetzner: `/var/www/unitedbeats{,.site,.online}/basilisk_iii/index.html`, `/srv/www/robertpelloni.com/basilisk_iii/` + `.../shop/`, WP 44961 in `/srv/www/robertpelloni.com` (`wp-cli --path=/srv/www/robertpelloni.com --allow-root`; `--field=content` works).
- Mirrors: `unitedbeats.site` / `unitedbeats.online` (NOT `site.unitedbeats.org`).
- Stripe checkout pages are **client-rendered**. Always read buyer copy via CDP `document.body.innerText`. Never trust curl.
- `cdp.mjs` usage is `<url-substring> eval|eval-file|bring`. It does **not** create tabs. Create audit tabs via `http://127.0.0.1:9222/json/new?<url>` (PUT), match by tab-id prefix. Never touch user tabs.
- `cdp.mjs` eval-file: wrap in IIFE. PowerShell eats `$` in regex/one-liners — use scripts on disk.
- Git trap: `basilisk-iii/.git` is a 37-byte gitfile (`gitdir: ../.git/modules/basilisk-iii`). If deleted, `git status` silently falls through to parent `workspace.git`.
- SSH: `hetzner` (5.161.250.43) with default `id_ed25519`. scp a script rather than inline bash.
- Price "missing spaces" was mono-wrapper CSS/JS, not HTML. Do not add spaces to source.

## Resumption checklist (next tick)
1. Read `TODO.md` + `report.md`. Everything software-side is done. Remaining items are Robert/physical (see blocker table).
2. If Robert has since plugged a blank NVMe → start the frozen §4A.1 rehearsal immediately.
3. Stripe deposit description is CLEAN (Dec 18). Re-run `scripts/checkout-copy-sweep.mjs` only if Robert edits the link again.
4. If Robert says go on launch posts → use the drafts in `CAMPAIGN.md` (do not invent new copy). X + LinkedIn still pending a browser route.
5. Tier 3 keep-warm: one small `IDEAS.md` item. No customer-facing pivots.
6. Builder prompt is **v3** (`prompt-cycle.txt`, SHA `33c2adec…`). One UI by Default. If Robert issues v4, re-run the transition (catch up → sync merge → install + hash-verify → record in `report.md`).

## Orphaned project processes
None. (Kill only by PID; never default Edge or user browser tabs.)
