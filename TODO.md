# TODO.md — immediate work (updated by autonomous loop passes)

Last pass: 2026-12-11 (Bobbi, loop 4b024fe9 pass 3, `0.9.3`). Status source of truth is this file + REPLAN-2026-12-05.md + CAMPAIGN.md checklist.

## P0 — gating / honesty (all remaining items are Robert/physical — software side is done)
- [ ] **QA-gate rehearsal on pink** (BUILD.md §4A / §4A.1 frozen protocol) — golden image from catalog v2 → restore to **spare blank NVMe only** (NEVER pink's working drives) → clean boot → 4 unattended tasks (DAW track, captioned video, image gen, game scene) → reboot + repeat critical checks → record + publish timestamped QA log → LOCK golden image. **All 10 pink disks are live NTFS (C/D/F/G/I/J/K/L/M/N) — hard-blocked.** Protocol FROZEN. Do not start until Robert plugs a blank spare or names a drive he accepts losing.
- [ ] **Stripe flagship DEPOSIT description still promises pre-Christmas delivery.** Exact old/new text + Dashboard path in `PAYMENT-OPS.md`. **Robert-only** — CDP Edge has no Stripe session; no United Beats API key on pink / Hetzner / repo / `~/.stripe`. (Hetzner keys are HyperNexus and do not own these links.)
- [x] **Parts-PO rule** — APPROVED by Robert Dec 12, 2026, IN FORCE (received ≥ COGS). Two-tranche parts-order structure ADOPTED Dec 15 (`PAYMENT-OPS.md`).
- [x] **CAMPAIGN fallback language** — DONE Dec 10 (pass 1). Live on all 6 surfaces. Internal current-copy specs also cleaned Dec 11 (WEBSITE/CAMPAIGN/BUILD/ROADMAP) so Christmas wording cannot be re-pasted.
- [ ] Publish rehearsal recording + timestamped QA log to sales pages (blocked on the rehearsal).

## P1 — sales readiness
- [x] **Price-figure spacing fix** — DONE Dec 11 (pass 2). CDP-verified on org + site.
- [x] **Hero preload** — DONE Dec 11 (pass 2).
- [x] **WP 44961 re-verified Dec 11** — already clean. Do not re-edit.
- [x] **Invoice template** — DONE Dec 11 (pass 3), in `PAYMENT-OPS.md`.
- [x] **Launch posts** — RELEASED by Robert Dec 12. Facebook long post PUBLISHED (profile). **X + LinkedIn still pending** (browser-route only).
- [x] **Checkout-copy CDP sweep + residue scanner** — DONE Dec 11 (pass 3): `scripts/checkout-copy-sweep.mjs`, `scripts/residue-scan.py`.
- [ ] Payment readiness: wire/ACH bank fields (Robert). Template ready in `PAYMENT-OPS.md`.
- [ ] Google Merchant Center (Robert's Google sign-in) — CDP profile is logged out of Google.
- [ ] PCPartPicker: needs working username or browser takeover.
- [ ] Video: 3–5 min real screen-capture of rehearsal / superdawmcp track + Robert 30s intro. No CGI. Blocked on rehearsal.
- [ ] **X + LinkedIn launch posts** (Robert released Dec 12; Facebook published). Browser-route only - post the CAMPAIGN.md drafts when a browser route is available.

## P2 — copy / polish residue
- [x] Confirm joke slogan stays OFF public pages — VERIFIED Dec 10 + Dec 11 CDP (all 5 surfaces).
- [x] Live-page wording residue cleaned Dec 10; internal current-copy specs cleaned Dec 11.
- [x] README status line refreshed Dec 11 (was "Dec 3… nothing published").
- [x] DESIGN.md header refreshed Dec 11.

## P3 — watch rig / ops
- [ ] OBS "BobbiWatch" proven on pink, HD60 Pro verified live Dec 10. Owed from Robert: plug laptop HDMI into the card for real 1080p60 verify; flag list; retention rule before any continuous watching.
- [ ] Pink webcam still wedged (duplicate Unknown device instance) — desk-side replug / Device Manager cleanup.
- [ ] Bobbi Page first post — offered Dec 7, still unanswered.

## Done recently
- [x] **Pass 3 ops-complete (`0.9.3`)**: invoice template, launch post drafts, checkout-copy sweep, residue scanner, README/DESIGN refresh, Christmas wording stripped from internal current-copy specs. CDP-verified all 5 live surfaces clean.
- [x] Price-space CSS/JS + hero preload live on all 5 pages, CDP-verified (pass 2, `0.9.2`).
- [x] PAYMENT-OPS.md (deposit vs COGS, wire/ACH template, Stripe desc audit + Robert-only swap text).
- [x] Git object store repair (corrupt since ~Dec 8) — regrafted, main at 528c524 clean.
- [x] Council replan adopted Dec 5 (APEX $57,999 inquiry-only, Wave 1 scope, deposit terms final, Indiegogo decoupled).
- [x] Brand Standard v1 deployed Dec 8 on all 5 pages + WP page.
- [x] Wave 1 pages + Stripe Payment Links live (Env EB $999, Env $1,499, Flagship deposit $20,000).
- [x] google-merchant-feed.xml built (upload still Robert-only).
- [x] Governance docs bootstrapped (VERSION/VISION/ROADMAP/TODO/DEPLOY/HANDOFF/IDEAS/CHANGELOG/MEMORY) — loop pass 1.
