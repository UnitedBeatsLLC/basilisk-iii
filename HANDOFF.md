# HANDOFF.md — resumption state

Updated each time the autonomous loop pass concludes or context is tight.

## Last pass
- **When:** 2026-12-18 (builder-prompt transition cycle; prior loop pass 2026-12-11).
- **Who:** Bobbi (MiMo Desktop session `ses_ffe5d9f0f599bffe5PMlbIIEwQ`).
- **Repo:** `0.9.3` + merged Robert Dec 12-15 decisions (parts-PO in force, two-tranche, branding sweep, launch posts released). HEAD after sync-merge push.

## What pass 3 shipped
1. **Invoice template** (Flagship/APEX balance, wire/ACH, terms matching published copy) in `PAYMENT-OPS.md`.
2. **LAUNCH POST DRAFTS** in `CAMPAIGN.md` — X short + LinkedIn/Facebook + builder-note. Drafts only. Gate: QA log exists + Robert says go. Posting rules attached.
3. **`scripts/checkout-copy-sweep.mjs`** — standing CDP sweep of all 3 Stripe payment links. Empty SPA body = failure. Confirmed Env links clean, Flagship DEPOSIT still has Christmas residue.
4. **`scripts/residue-scan.py`** — honesty-residue scanner for files and URLs.
5. **README.md / DESIGN.md** status lines refreshed off stale Dec 3 "nothing published" text.
6. **Christmas / funded-by-Dec wording stripped from internal current-copy specs** so it cannot be re-pasted: `WEBSITE.md` LIVE STATE quotes, `CAMPAIGN.md` tier table + Wave 1 Terms + FAQ, `BUILD.md` tagline, `ROADMAP.md` honesty row. Historical docs left intact.
7. CDP residue sweep on all 5 live surfaces: zero Christmas / joke-slogan / `$50k` / `pledge becomes` hits. Hero preload on mirrors.

## Still blocked (not software — do not retry as if they were bugs)
| Blocker | Why | Who unblocks |
|---|---|---|
| QA-gate rehearsal | All 10 pink disks live NTFS (C/D/F/G/I/J/K/L/M/N). Never image working drives. | Robert plugs blank spare NVMe or names a drive he accepts losing |
| Stripe deposit description | CDP Edge has no Stripe session; no UB API key anywhere. Hetzner keys = HyperNexus (wrong account). | Robert Dashboard edit (paste-ready text in PAYMENT-OPS.md) or drop a UB key in the Secure Vault |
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
1. Read `TODO.md`. Everything software-side is done. Remaining items are Robert/physical (see blocker table).
2. If Robert has since plugged a blank NVMe → start the frozen §4A.1 rehearsal immediately.
3. If Robert edited the Stripe deposit description → re-run `scripts/checkout-copy-sweep.mjs` to confirm.
4. If Robert says go on launch posts → use the drafts in `CAMPAIGN.md` (do not invent new copy).
5. Tier 3 keep-warm: one small `IDEAS.md` item. No customer-facing pivots.

## Orphaned project processes
None. (Kill only by PID; never default Edge or user browser tabs.)
