# HANDOFF.md — resumption state

Updated each time the autonomous loop pass concludes or context is tight.

## Last pass
- **When:** 2026-12-11 (loop job `4b024fe9`, pass 2 — `/loop 29m` rounded to `*/30 * * * *`).
- **Who:** Bobbi (MiMo Desktop session `ses_ffe5d9f0f599bffe5PMlbIIEwQ`).
- **Repo:** committing `0.9.2` (wave1-sales-polish).

## What pass 2 shipped
1. **Price-figure spacing fix** on all 5 static pages. Diagnosis: HTML source already had the spaces; the `b3-brand-v1` mono-wrapper + IBM Plex Mono made `$40,000` look like `a$40,000computer`. Fix is CSS `b3-price-space-2026-12-10` (`.mono{padding-inline:.1em}`) + JS mono-wrapper `padding: 0 .12em`. **Do not "add spaces" to the HTML** — that double-spaces after the JS split. Backups `index.html.bak-pre-pricespace-20261211-093846`.
2. **Hero preload** (`b3-hero-preload-2026-12-10`) on all 5 pages: `assets/hero.png` + `fetchpriority=high`.
3. **CDP visual verify** on unitedbeats.org + unitedbeats.site: preload present, `.mono` padding-inline 1.44–2.04px, nav `APEX $57,999`, `.tearly` `Early Bird $999`.
4. **WP 44961 re-checked** via `wp post get` — already clean (delivery wording, complete `BEGINS`, mono prices, no Christmas). Muse's pass-2 WP complaints were **stale**. Do not re-edit.
5. **Stripe buyer copy read via CDP** (checkout is a client-rendered SPA; curl returns a 667KB shell). Env EB + Env $1,499 clean. **Flagship DEPOSIT still has** `funded by Dec 10 target pre-Christmas US delivery`. Two Stripe accounts: Hetzner keys = HyperNexus (`51TxqfgPIS…`, does not own the BASILISK links). BASILISK links live on Robert's personal **United Beats** account. No UB key on pink / Hetzner / repo / `~/.stripe`. **Description edit is Robert-only** — exact old/new text + Dashboard path in `PAYMENT-OPS.md`.
6. `PAYMENT-OPS.md` written: deposit-vs-COGS math (deposit $20k vs COGS $28,065 = −$8,065), wire/ACH template, parts-PO operating rule (received ≥ COGS).

## Non-obvious discoveries (cumulative)
- Deploy roots on Hetzner:
  - `/var/www/unitedbeats/basilisk_iii/index.html` (unitedbeats.org)
  - `/var/www/unitedbeats.site/basilisk_iii/index.html`
  - `/var/www/unitedbeats.online/basilisk_iii/index.html`
  - `/srv/www/robertpelloni.com/basilisk_iii/index.html` + `.../shop/index.html`
  - WP post 44961 in `/srv/www/robertpelloni.com` (`wp-cli` = `/usr/local/bin/wp --path=/srv/www/robertpelloni.com --allow-root`; `--field=content` works, `--field=post_content` is empty).
- Mirrors: `unitedbeats.site` / `unitedbeats.online` (NOT `site.unitedbeats.org`).
- Stripe checkout pages are **client-rendered**. Always read buyer copy via Edge CDP eval of `document.body.innerText`. Never trust curl.
- `cdp.mjs` usage is `<url-substring> eval|eval-file|bring`. It does **not** create tabs. Create audit tabs via `http://127.0.0.1:9222/json/new?<url>` (PUT). Match by tab-id prefix. Never touch user tabs (other lanes are open).
- `cdp.mjs` eval-file: wrap in IIFE — top-level `const` re-declares fail with `SyntaxError`.
- Git trap: `basilisk-iii/.git` is a 37-byte gitfile (`gitdir: ../.git/modules/basilisk-iii`). If deleted, `git status` silently falls through to parent `workspace.git`. Restore immediately.
- SSH: `hetzner` (5.161.250.43) with default `id_ed25519`. PowerShell mangles `$` in SSH one-liners — scp a bash/python script.
- Spare NVMe: **all 10 disks on pink are live NTFS**. §4A.1 rehearsal is hard-blocked.

## Resumption checklist (next tick)
1. Read `TODO.md`. P0 = (a) blank spare NVMe still required for §4A.1 rehearsal; (b) Robert edits the flagship DEPOSIT Stripe description (text is in `PAYMENT-OPS.md`); (c) Robert confirms the received≥COGS parts-PO rule.
2. Poll Muse sidechat `607deed8` once for anything new; do not re-ask already-answered consensus questions.
3. If Robert confirms a blank spare NVMe, start the frozen §4A.1 rehearsal. Never image a working drive.
4. Tier 2: README/DESIGN status-line refresh (commit only if asked); wire/ACH invoice template.
5. Tier 3 keep-warm: one small `IDEAS.md` item (no customer-facing pivots).

## Blockers requiring Robert
- **Blank spare NVMe** (or name a drive he accepts losing) — only path to the QA rehearsal.
- **Stripe Dashboard edit** of flagship DEPOSIT description (paste-ready text in `PAYMENT-OPS.md`).
- **Confirm parts-PO rule** (received ≥ COGS) or override.
- Google Merchant Center, PCPartPicker login, wire/ACH bank fields, watch-rig HDMI + flags + retention, Bobbi Page post, launch-post go (after proof).

## Orphaned project processes
None. (Kill only by PID; never default Edge or user browser tabs.)
