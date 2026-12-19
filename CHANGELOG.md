# CHANGELOG.md

Format: newest first. Version string comes from `VERSION.md`.

## 0.9.3 (cont.) - 2026-12-19 - builder-prompt adoption v3 (One UI by Default)
### Changed
- `prompt-cycle.txt` + `prompts.txt` updated to the **canonical builder prompt v3** (13,446 bytes UTF-8, SHA-256 `33c2adec2c05d3bdb87b05061deee4af519aa06ceed6b3f7d92422ca3f9f2340`). **One UI by Default** — Robert's Dec 18 FINAL ruling 22:41 (supersedes Standard/Advanced doctrine and the Dec 18 morning always-show removal). Verified hash match.
- `VISION.md` / `IDEAS.md`: dropped stale `advanced`-toggle / morning-always-show wording; both now state the 22:41 One UI ruling.
- `scripts/cdp-audit.mjs`: fresh CDP target per URL (reused navigated targets flaked `Runtime.evaluate` after cross-origin navigation).
- `scripts/checkout-copy-sweep.mjs`: closes only audit tabs it opened.

### Verified
- Sync merge clean: committed local script work, merged origin `e93bd59` (BUILDER-PROMPT.md v3 section), no conflicts, pushed. Remote retargeted to `https://github.com/UnitedBeatsLLC/basilisk-iii.git` (GitHub moved the repo).

### Still blocked (not software)
- Blank spare NVMe (QA rehearsal) · Google/PCPartPicker logins · wire/ACH bank fields · watch-rig HDMI · X + LinkedIn posts (browser route).

## 0.9.3 (cont.) - 2026-12-18 - builder-prompt adoption v2 + Stripe residue close
### Changed
- `prompts.txt` synced to the **canonical builder prompt v2** (13,170 bytes, SHA-256 `eadb1ac0258f0b376a914ef4eb6907750c9671f63719e8f0fcd9b472d3c14e04`). Matches fleet `prompt-cycle.txt` and `BUILDER-PROMPT.md` slot body.
- `PAYMENT-OPS.md` / `TODO.md` / `HANDOFF.md` / `MEMORY.md`: flagship DEPOSIT Christmas residue marked **CLOSED**.

### Verified (CDP :9222, 2026-12-18)
- `scripts/checkout-copy-sweep.mjs` ran live against all 3 Stripe payment links: Env EB, Env $1,499, Flagship DEPOSIT — **zero residue hits**. Flagship deposit description no longer carries `pre-Christmas` / `funded by Dec` wording. Live buyer copy recorded in `PAYMENT-OPS.md`.
- Git sync merge: fast-forwarded origin `bf88f56..5a0d7ea` (`BUILDER-PROMPT.md` added). No conflicts.

### Still blocked (not software)
- Blank spare NVMe (QA rehearsal) · Google/PCPartPicker logins · wire/ACH bank fields · watch-rig HDMI · X + LinkedIn posts (browser route).

## 0.9.3 (cont.) - 2026-12-12..18 - Robert decisions + builder-prompt transition
### Added (Robert, via origin)
- **Parts-PO operating rule APPROVED Dec 12** - parts PO issued only when received funds >= that unit's landed COGS (`PAYMENT-OPS.md`).
- **Two-tranche parts-order structure ADOPTED Dec 15** (`PAYMENT-OPS.md`).
- **Launch posts RELEASED Dec 12** - Facebook long post published (profile). X + LinkedIn remain browser-route only.
- **Branding sweep Dec 15** - THE BEST COMPUTER -> BASILISK III across BUILD/CAMPAIGN/DESIGN/PARTS/README/REPLAN/VISION/WEBSITE/merchant feed.
- `prompts.txt` - canonical builder prompt committed to the repo (2026-12-18).
- Keep-warm governance docs committed: `GOLDEN-IMAGE.md`, `QA-LOG-TEMPLATE.md`, `WHITE-LABEL.md`; `IDEAS.md` pointers.

### Changed
- `TODO.md` / `HANDOFF.md` resynced to the Dec 12-15 Robert decisions (they were stale at drafts-only / rule-pending).

### Known residue
- Branding residue **closed this cycle**: `schematics/hardware.svg` title + `hardware.png` re-render now say BASILISK III; pending LinkedIn draft line dropped the pre-sweep "The Best Computer" tagline (Facebook-published Dec 12 post still carries it — noted in CAMPAIGN.md).


## 0.9.3 — 2026-12-11 — wave1-ops-complete
### Added
- `PAYMENT-OPS.md` invoice template (Flagship/APEX balance, wire/ACH, terms matching published copy).
- `CAMPAIGN.md` **LAUNCH POST DRAFTS** (X short, LinkedIn/Facebook long, builder-note) — drafts only, gated on QA log + Robert's go. Posting rules attached (no Christmas language, no joke slogan, prices match live pages).
- `scripts/checkout-copy-sweep.mjs` — standing CDP sweep of all 3 `buy.stripe.com` links; flags Christmas/joke-slogan residue on money surfaces. Empty SPA body is a failure, not a pass.
- `scripts/residue-scan.py` — static/URL honesty-residue scanner (`pre-Christmas`, `funded by Dec`, `$50k machine`, `pledge becomes`, joke slogan, wrong mirror hostname).

### Changed
- `README.md` / `DESIGN.md` status lines refreshed off the stale Dec 3 "nothing published" text → Wave 1 live, QA proof still missing.
- Christmas / funded-by-Dec wording **stripped from internal current-copy specs** so it cannot be re-pasted: `WEBSITE.md` LIVE STATE quotes (3 places), `CAMPAIGN.md` tier table + Wave 1 Terms + FAQ, `BUILD.md` tagline (`pledge becomes` → `order becomes`), `ROADMAP.md` honesty row marked DONE. Historical docs (`REPLAN-2026-12-05.md`, CHANGELOG entries, transcript) left intact.

### Verified
- CDP residue sweep on all 5 live surfaces (unitedbeats.org/.site/.online, robertpelloni.com `/basilisk_iii/` + `/shop/`): **zero** Christmas, joke-slogan, `$50k machine`, or `pledge becomes` hits. Hero preload present on mirrors.
- Checkout-copy sweep confirms: Env EB + Env $1,499 clean; **Flagship DEPOSIT still has** `funded by Dec 10 target pre-Christmas` — Robert-only Dashboard edit (text in PAYMENT-OPS.md). CDP Edge has no Stripe/Google session.

### Still blocked (not software)
- Blank spare NVMe (QA rehearsal) · Stripe Dashboard login (deposit description) · Google/PCPartPicker logins · wire/ACH bank fields · watch-rig HDMI · launch-post go.

## 0.9.2 — 2026-12-11 — wave1-sales-polish
### Changed
- **Price-figure spacing fix** on all 5 static sales pages. Root cause was not missing HTML spaces (source already had them) — the `b3-brand-v1` mono-wrapper + IBM Plex Mono made `$40,000` collide with neighboring glyphs at 12–44px. Fix: CSS `b3-price-space-2026-12-10` (`.mono{padding-inline:.1em}` + word-spacing on prose price contexts) + JS mono-wrapper `padding: 0 .12em`. Backups: `index.html.bak-pre-pricespace-20261211-093846`.
- **Hero preload** added on all 5 pages (`b3-hero-preload-2026-12-10`): `<link rel="preload" as="image" href="assets/hero.png" fetchpriority="high">`.
- `PAYMENT-OPS.md` added: deposit-vs-COGS math, wire/ACH template, parts-PO operating rule (received ≥ COGS), Stripe description audit + Robert-only flagship deposit description swap.

### Verified
- Live CDP check (unitedbeats.org + unitedbeats.site `/basilisk_iii/`): hero preload present with `fetchpriority=high`; `.mono` spans computing `padding-inline` 1.44–2.04px; nav `APEX $57,999`; `.tearly` `Early Bird $999`.
- WP post 44961 re-checked via `wp post get`: delivery wording present, `NON-REFUNDABLE ONCE PARTS ORDERING BEGINS` complete, mono prices via `b3-mono`, zero Christmas language. Muse's earlier WP complaints were stale — do not "fix" it again.
- Stripe buyer copy via CDP (SPA — curl is useless): Env EB + Env $1,499 **clean**; Flagship DEPOSIT **still has** `funded by Dec 10 target pre-Christmas US delivery`. No United Beats Stripe API key exists on pink / Hetzner / repo (Hetzner keys are HyperNexus and do not own these links) → description edit is **Robert-only** (exact old/new text in `PAYMENT-OPS.md`).

### Known gaps
- Stripe deposit Christmas residue on the money page (Robert-only Dashboard edit).
- No blank spare NVMe — §4A.1 rehearsal still hard-blocked.
- Flagship landed COGS $28,065 > deposit $20,000 (−$8,065). Parts-PO rule in `PAYMENT-OPS.md` awaiting Robert confirm.

## 0.9.1 — 2026-12-10 — wave1-honest-copy
### Changed
- **CAMPAIGN fallback language applied to all 6 live surfaces** (unitedbeats.org/.site/.online `/basilisk_iii/`, robertpelloni.com `/basilisk_iii/` + `/shop/`, WP post 44961). Christmas / "funded by Dec 10 / pre-Christmas" language removed. New copy: "Wave 1: 3 build slots, built to order. Estimated delivery 3-4 weeks from deposit; every unit passes the QA gate before shipment."
- Residue cleaned: `$50k machine is the halo` → `$40,000 flagship is the reference build`; `how a pledge becomes a shipped machine` → `how an order becomes a shipped machine`.
- BUILD.md §4A.1 **QA acceptance protocol frozen** (artifact-validity checks + four tasks + reboot gate + deliverables) before any hardware work.

### Verified
- Joke slogan absent on all public surfaces.
- Residual scan clean (`funded by Dec 10`, `pre-Christmas`, `50k machine`, `pledge becomes` = 0 hits live).
- Backups: `index.html.bak-pre-fallback-20261210-233910` on each static path; WP content backup on box.

## 0.9.0 — 2026-12-10 — wave1-live-preproof
### Fixed
- basilisk-iii submodule object store was corrupt since ~Dec 8 (missing parent `f5c66dc`, trees, blobs incl. transcript + CAMPAIGN/PARTS). Re-grafted objects from a clean clone; `main` fast-forwarded to `origin/main` `528c524`; renders restored. Submodule gitlink repaired after an accidental deletion during the same pass.
- Leftover `good` remote (temp clone path from the repair) removed from the submodule config.

### Added
- Governance doc set bootstrapped for autonomous-loop operation: `VERSION.md`, `VISION.md`, `ROADMAP.md`, `TODO.md`, `DEPLOY.md`, `HANDOFF.md`, `IDEAS.md`, `CHANGELOG.md`, `MEMORY.md`.

### Known gaps (not fixed — need Robert or hardware)
- QA-gate rehearsal **not run**. Confirmed via Muse sidechat Dec 10: no log exists anywhere. Gating condition unmet.
- Live pages still carry pre-Christmas target language while the proof asset is missing (CAMPAIGN.md fallback not yet applied).
- Google Merchant Center upload, PCPartPicker save, payment wire/ACH playbook, launch posts, watch-rig HDMI verify.

## 0.8.0 — 2026-12-08 — brand-v1 (not tagged in git; noted from ops)
### Changed
- Brand Standard v1 deployed live on all five sales pages + WP page (Inter/Manrope/IBM Plex Mono, NO LOCK-IN // FIRE-US GUARANTEE under 8 CTAs). Backups on Hetzner box.

## 0.7.0 — 2026-12-05 — `528c524` web bundle + replan adoption
### Changed
- Council replan adopted (REPLAN-2026-12-05.md): APEX repriced $49,999 → $57,999 and moved to inquiry-only; Studio / TOTWK out of Wave 1; Indiegogo decoupled; order-triggered procurement; honest Christmas language (target, not guarantee).
- Deposit terms FINAL (Robert): 50% to start, balance before shipment, non-refundable once parts ordering begins.
- WEBSITE.md LIVE STATE: retheme, WP page 44961, Stripe checkout links, Google Shopping feed + setup guide.

## 0.6.0 — catalog v2 (`1b43e86`)
- SOFTWARE.md expanded to catalog v2: 250 curated programs + 103-plugin library, honest license classes, AI-wiring column.

## 0.5.0 — founding package (`f5c66dc`, `c201cbe`)
- Design package: founding transcript, DESIGN.md, PARTS.md, SCHEMATICS.md, CAMPAIGN.md, BUILD.md, renders.
