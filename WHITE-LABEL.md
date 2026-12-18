# WHITE-LABEL.md — theme-swap readiness checklist (IDEAS #7)

Status: **checklist only** (Tier 3 keep-warm). Internal doc. Not customer-facing, not shipped.
Purpose: a tenant/theme swap must not break affordances, honesty copy, or the premium read.
PARITY doctrine lives on the Muse sandbox (`sandbox://workspace/best-computer/PARITY.md`) — pull
it into this repo only if we actually need it on pink. This checklist is the pink-side gate.

## 1. Tokens a theme MAY replace

| Token | Current (Brand Standard v1) | Swap rule |
|---|---|---|
| Background | obsidian-black | Any dark or light ground as long as §2 contrast holds |
| Primary text | ivory | Any text color as long as §2 contrast holds |
| Accent (brand) | gold | Free |
| Accent (energetic) | acid-green | Free |
| Display typeface | Manrope | Free (Cinzel is **retired** — do not bring it back) |
| Body typeface | Inter | Free |
| Mono / prices / specs / stamps | IBM Plex Mono | Free, but **must remain a mono** — price figures rely on it |
| Hero hairline | gold→green→violet animated | Free |
| Glow / hover treatment | glow hovers | Free, as long as hover/active remains visible |

## 2. Affordances a theme MUST NOT break

| # | Control | Visibility requirement | Why |
|---|---|---|---|
| A1 | Primary CTAs (Reserve / Deposit / Buy / Shop) | ≥ 4.5:1 against ground; hover + focus states visible; not display:none in any breakpoint | Money path |
| A2 | "NO LOCK-IN // FIRE-US GUARANTEE" under each of 8 CTAs | Present and legible at every CTA — do not drop in a retheme | Trust line, part of the offer |
| A3 | Price figures ($999 / $1,499 / $20,000 / $40,000 / $57,999) | Mono font preserved; no letter-spacing collapse; no missing gaps | Dec 11 bug class: "missing spaces" was **mono-wrapper CSS/JS padding**, never add spaces to HTML |
| A4 | Stripe payment links | Still reachable from every tier CTA; same 3 URLs | Money path |
| A5 | Nav / "Menu" | Discoverable at all breakpoints; mobile overflow-guarded | |
| A6 | Anchor links (8 in-page) | Still land on the right sections after any layout shift | |
| A7 | Deposit-terms line | Visible next to flagship/APEX money CTAs | Legal/honesty surface |
| A8 | Forms / configurator CTA | Keyboard-focusable; visible focus ring | |

## 3. Hard content rules (survive ANY theme swap)

These are not brand preferences. A retheme that breaks one is a defect, not a style choice.

1. **Legal line stays "United Beats LLC"** — permanently (hard rule).
2. **Honesty rule:** software env as-is; delivery language is target not guarantee; no fake
   factory; no inflated AI claims. Current live line:
   *"built to order · est. 3–4 weeks from deposit · every unit passes the QA gate"*.
3. **Joke slogan stays OFF public pages** (builder's-plate easter egg only — DESIGN.md §10).
   Internal positioning line ("toy of the century") also stays internal.
4. **Christmas / "funded by Dec 10" / pre-Christmas language** is NOT to be re-pasted from
   historical docs. Internal current-copy specs were scrubbed Dec 11 for this reason.
5. **`$50k machine is the halo`** and **`pledge becomes a shipped machine`** residue stays out.
6. **Prices match the approved record** (do not invent or "fix"):
   Env Early Bird **$999** · Env **$1,499** · Flagship **$40,000** (deposit $20,000 = 50%) ·
   APEX **$57,999** inquiry-only (not a checkout item) · Studio / TOTWK out of Wave 1.
7. **APEX is inquiry-only** — no checkout CTA for APEX.

## 4. Layout / spacing invariants

| # | Invariant | Notes |
|---|---|---|
| L1 | Mobile overflow-guarded | No horizontal scroll at 360px |
| L2 | Hero preload stays on | Image LCP; do not remove the preload when retheming |
| L3 | Mono wrapper padding | Price/spec chips keep horizontal padding; this is the real source of "missing spaces" |
| L4 | Restrained spacing | No clutter; section rhythm may change, density may not collapse |
| L5 | Footer legal + warranty block | Present on every page |

## 5. Per-surface sweep (before and after any swap)

Run on **all 6** surfaces — 5 static pages + WP post 44961:

- `https://unitedbeats.org/basilisk_iii/`
- `https://unitedbeats.site/basilisk_iii/`
- `https://unitedbeats.online/basilisk_iii/`
- `https://robertpelloni.com/basilisk_iii/`
- `https://robertpelloni.com/shop/`
- WP `https://robertpelloni.com/basilisk-iii/` (post 44961)

Checks:

1. **HTTP 200** on every surface.
2. **Residue scan** (Christmas / joke / `$50k` / `pledge becomes`) — `scripts/residue-scan.py`.
3. **CDP buyer-visible copy** — `document.body.innerText` (never curl; Stripe pages are SPAs).
4. **Checkout-copy sweep** — `scripts/checkout-copy-sweep.mjs` on the 3 Stripe links.
5. **Contrast spot-check** on A1–A8 (CTA text, NO LOCK-IN, price chips, deposit terms).
6. **360px viewport** — no horizontal scroll; menu still opens; CTAs still tappable.
7. **Anchor test** — each of the 8 in-page anchors lands correctly.
8. **Hero still preloaded** (Network: hero image is early, not lazy).

Discrepancies (CORS, SameSite, localhost leaks, broken focus rings) are **defects, not noise**
(IDEAS #11 — dual-agent QA is the default).

## 6. What "white-label ready" means

A tenant theme swap is ready when:

- [ ] All tokens in §1 are CSS custom properties (or equivalent single-point override)
- [ ] No hard-coded brand colors/type in markup outside the token layer
- [ ] §2 affordances pass the §5 sweep under an **alternate** theme (do one dry-run swap on a
      throwaway page before offering this to anyone)
- [ ] §3 content rules are enforced by copy-spec tests (residue-scan + price assertions),
      not by reviewer memory
- [ ] PARITY.md is either vendored into this repo or explicitly deferred

## 7. Open items (not blocking anything today)

- [ ] Confirm all six live surfaces actually use the token layer (audit via CDP stylesheet dump)
- [ ] Dry-run alternate theme on a scratch copy (never on live) and record §5 results
- [ ] Price-assertion script (tiny) so a retheme cannot silently change a figure
- [ ] Decide whether to vendor PARITY.md into this repo

*Do not publish, advertise, or offer white-label as a product surface until Robert approves it.*
