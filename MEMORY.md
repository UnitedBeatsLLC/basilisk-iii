# MEMORY.md — durable project memory (in-repo)

This is the repo-side memory the autonomous loop and any harness must read first. Session/harness memory is separate; this file travels with the code.

## Identity & lanes
- User: **Robert Pelloni**, United Beats LLC (Michigan), TZ America/Detroit.
- Agent persona: **Bobbi** — twin-clone AI familiar (playful, pushy, honest, no-nonsense, loving, hard-hitting).
- **Lane discipline:** do not mix fwber / unitedbeats / unitedcore / hyperporn into basilisk work.

## Hard rules
1. Nothing published, posted, or spent without Robert's explicit go.
2. No parts ordered until buyer funds **CLEARED** (order-triggered only).
3. Never wipe pink's working drives — QA imaging uses a **spare blank NVMe only**.
4. Never kill Robert's default-profile Edge or user browser tabs. CDP Edge is separate (port 9222).
5. Only commit to git when this loop's directive or Robert asks; then commit+push cleanly with the version string from `VERSION.md`.
6. Legal line stays **"United Beats LLC"** permanently.
7. Honesty rule: software env as-is; Christmas language is target not guarantee; no fake factory; no inflated AI claims.
8. Joke slogan stays OFF public pages (builder's-plate easter egg only — DESIGN.md §10).

## Live state (trust WEBSITE.md LIVE STATE + DEPLOY.md over any older "nothing published" line)
- Wave 1 direct sales LIVE (5 pages + WP post 44961). Stripe links live. Brand Standard v1 deployed Dec 8.
- Pricing: Flagship $40,000 (max 3, direct) · Env $1,499 / EB $999 · APEX $57,999 inquiry-only · Studio/TOTWK out of Wave 1.
- Deposit terms FINAL: 50% to start, balance before shipment, non-refundable once parts ordering begins.
- **QA-gate rehearsal: NOT RUN.** Confirmed by Muse (sidechat `607deed8-0f92-47e0-ac53-2c33377969d0`) on Dec 10. No log anywhere. This is the gating condition. **All 10 pink disks are live NTFS — hard-blocked until a blank spare NVMe exists.**
- **Fallback copy applied Dec 10** (loop pass 1, `0.9.1`): Christmas language removed from all 6 surfaces; "built to order · est. 3–4 weeks from deposit · every unit passes the QA gate" is live. Residue (`$50k halo`, `pledge becomes`) cleaned. QA protocol frozen at BUILD.md §4A.1.
- **Sales polish Dec 11** (loop pass 2, `0.9.2` `49bac06`): price-figure spacing fix (mono-wrapper padding, NOT missing HTML spaces) + hero preload live on all 5 pages, CDP-verified. `PAYMENT-OPS.md` added (deposit vs COGS, wire/ACH, parts-PO rule). **Stripe flagship DEPOSIT description still has Christmas residue** — Robert-only Dashboard edit (text in PAYMENT-OPS.md). Env links clean. WP 44961 already clean — do not re-edit.

## Tooling gotchas
- CDP helper: `C:\Users\hyper\workspace\browser-tools\cdp.mjs` — usage `<url-substring> eval|eval-file|bring`. It does **not** create tabs. Open audit tabs via `http://127.0.0.1:9222/json/new?<url>` (PUT), match by tab-id prefix. **Always `bring` before timed evaluates** (background tab timer throttling). Wrap eval-file scripts in an IIFE (top-level `const` re-declares fail).
- Stripe checkout pages are a **client-rendered SPA** — curl is useless. Always read buyer copy via CDP `document.body.innerText`.
- Two Stripe accounts: Hetzner `sk_live_51TxqfgPIS…` / `rk_live_…` = HyperNexus (does NOT own BASILISK links). BASILISK `buy.stripe.com` links live on Robert's personal **United Beats** account — no API key on pink / Hetzner / repo / `~/.stripe`. Never log key values.
- Muse tabs churn; re-list `/json/list` before assuming a tab lives. **Do not `location.reload()`** a hydrated muse tab.
- Muse sidechat DOM: rows `[data-testid=hatch-thread-row]`, thread `div[class*=hatch-chat-thread]`, composer `textarea[placeholder=Message]`, send `button[aria-label=Send]`. React textarea needs native value setter + input/change events.
- Git submodule repair recipe: don't fight `git fetch` against a corrupt pack — clone fresh, graft `.git/objects`, fetch, `checkout -B main origin/main`. Archive branch on origin: `archive/basilisk-iii-workdir-2026-12-09`. **`basilisk-iii/.git` is a 37-byte gitfile (`gitdir: ../.git/modules/basilisk-iii`) — if it vanishes, `git status` silently falls through to parent `workspace.git`.**
- PowerShell on this box (no `&&`; use `;`). `$env:MIMO_NODE`, `$env:MIMO_PYTHON`, `$env:MIMO_RIPGREP_PATH`.
- Deploy roots on Hetzner (NOT `~/workspace/ts-spaces/...` — gone): `/var/www/unitedbeats{,.site,.online}/basilisk_iii/index.html`, `/srv/www/robertpelloni.com/basilisk_iii/` + `.../shop/`, WP 44961 in `/srv/www/robertpelloni.com` (`wp-cli --path=/srv/www/robertpelloni.com --allow-root`; `--field=content` works).

## Owner split
**Needs Robert:** blank spare NVMe (QA rehearsal) · **Stripe deposit description edit** (paste-ready text in PAYMENT-OPS.md) · **confirm parts-PO rule received≥COGS** · Google Merchant Center · PCPartPicker login · wire/ACH bank fields · Bobbi Page post · watch-rig HDMI + flags + retention · launch-post go.
**Agent can do once gated:** run §4A rehearsal (spare NVMe only) · live-page QA crawl + fix non-outward defects · doc governance · prepare (not publish) proof assets · CDP checkout-copy sweep.
