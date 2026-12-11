# TODO.md — immediate work (updated by autonomous loop passes)

Last pass: 2026-12-11 (Bobbi, loop 4b024fe9 pass 2). Status source of truth is this file + REPLAN-2026-12-05.md + CAMPAIGN.md checklist.

## P0 — gating / honesty
- [ ] **QA-gate rehearsal on pink** (BUILD.md §4A / §4A.1 frozen protocol) — golden image from catalog v2 → restore to **spare blank NVMe only** (NEVER pink's working drives) → clean boot → 4 unattended tasks (DAW track, captioned video, image gen, game scene) → reboot + repeat critical checks → record + publish timestamped QA log → LOCK golden image. **CONFIRMED NEVER RUN** (Muse sidechat, Dec 10). Multi-hour. Protocol is FROZEN — next action is execution on a confirmed blank spare NVMe. **All 10 pink disks are live NTFS — hard-blocked until Robert plugs a blank spare or names a drive he accepts losing. Do not start.**
- [ ] **Stripe flagship DEPOSIT description still promises pre-Christmas delivery** (money page honesty gap). Exact old/new text + Dashboard path in `PAYMENT-OPS.md`. **Robert-only** — no United Beats Stripe API key exists on pink / Hetzner / repo.
- [ ] **Parts-PO rule confirm** (Robert): issue a parts PO only when received funds ≥ that unit's landed COGS (flagship $28,065 / APEX $37,616). Deposit $20k is $8,065 short. Drafted in `PAYMENT-OPS.md`.
- [x] **CAMPAIGN fallback language** — DONE Dec 10 (loop pass 1). Christmas/`pre-Christmas` language removed from all 6 surfaces (5 static + WP 44961). Replaced with: "Wave 1: 3 build slots, built to order. Estimated delivery 3-4 weeks from deposit; every unit passes the QA gate before shipment." Residue cleaned: `$50k … halo` line → `$40,000 flagship is the reference build`; `pledge becomes` → `order becomes`. Verified live, caches flushed. Backups: `index.html.bak-pre-fallback-20261210-233910` on each static path + `/tmp/wp44961-backup-*.html`.
- [ ] Publish rehearsal recording + timestamped QA log to sales pages (blocked on the rehearsal).

## P1 — sales readiness (Robert-only or Robert-gated)
- [x] **Price-figure spacing fix** — DONE Dec 11 (pass 2). Source HTML already had spaces; the mono-wrapper CSS/JS made `$40,000` look cramped. Padding fix live on all 5 pages + verified via CDP (unitedbeats.org + unitedbeats.site). Backups `index.html.bak-pre-pricespace-20261211-093846`.
- [x] **Hero preload** — DONE Dec 11 (pass 2). `assets/hero.png` with `fetchpriority=high` on all 5 pages, verified live.
- [x] **WP 44961 re-verified Dec 11** — delivery wording complete, `BEGINS` not truncated, mono prices, zero Christmas language. Do not re-edit.
- [ ] Payment readiness: wire/ACH details for flagship/APEX quotes (template in `PAYMENT-OPS.md`); card path for Environment. Don't count unsettled payments as capital.
- [ ] Google Merchant Center (Robert's Google sign-in): account under United Beats LLC, claim unitedbeats.org, verification tag, feed upload — see GOOGLE-SHOPPING-SETUP.md.
- [ ] PCPartPicker: 9-part list built ($16,994.47 shown); saved login rejected twice. Needs working username or browser takeover, then add 5 custom parts ($10,719) and save as "BASILISK III — Flagship".
- [ ] Video: 3–5 min real screen-capture of rehearsal / superdawmcp track + Robert 30s intro. No CGI.
- [ ] Launch post drafts (social_publishing) — **nothing posts until Robert says go**.

## P2 — copy / polish residue
- [x] Confirm joke slogan stays OFF public pages — VERIFIED Dec 10 (no `prostitute` / Neuroticfish / "toy of the century" on any live surface).
- [x] Live-page wording residue cleaned Dec 10: "The $50k machine is the halo" → "The $40,000 flagship is the reference build"; "how a pledge becomes a shipped machine" → "how an order becomes a shipped machine".
- [ ] README status line is stale ("Dec 3… nothing published, nothing spent"). Refresh to Dec 5/10 reality + note APEX inquiry-only. Commit only if asked.
- [ ] DESIGN.md header still says "Nothing published, nothing spent" (Dec 3 draft status). Same treatment as README.

## P3 — watch rig / ops (grew out of sidechat)
- [ ] OBS "BobbiWatch" proven on pink, HD60 Pro verified live Dec 10. Owed from Robert: plug laptop HDMI into the card for real 1080p60 verify; flag list; retention rule before any continuous watching.
- [ ] Pink webcam still wedged (duplicate Unknown device instance) — desk-side replug / Device Manager cleanup.
- [ ] Bobbi Page first post — offered Dec 7, still unanswered.

## Done recently
- [x] Price-space CSS/JS + hero preload live on all 5 pages, CDP-verified (pass 2, Dec 11).
- [x] PAYMENT-OPS.md (deposit vs COGS, wire/ACH template, Stripe desc audit + Robert-only swap text).
- [x] Git object store repair (corrupt since ~Dec 8) — regrafted, main at 528c524 clean.
- [x] Council replan adopted Dec 5 (APEX $57,999 inquiry-only, Wave 1 scope, deposit terms final, Indiegogo decoupled).
- [x] Brand Standard v1 deployed Dec 8 on all 5 pages + WP page.
- [x] Wave 1 pages + Stripe Payment Links live (Env EB $999, Env $1,499, Flagship deposit $20,000).
- [x] google-merchant-feed.xml built (upload still Robert-only).
- [x] Governance docs bootstrapped (VERSION/VISION/ROADMAP/TODO/DEPLOY/HANDOFF/IDEAS/CHANGELOG/MEMORY) — loop pass 1.
