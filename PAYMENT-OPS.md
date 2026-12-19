# PAYMENT-OPS.md — purchase-to-fulfillment chain (direct sales)

*Created 2026-12-10 loop pass 2. Bank details are Robert-only; this file holds the math, the rules, and the paste-ready wire/ACH paragraph with placeholders.*

*STATUS — Dec 12, 2026: the parts-ordering rule in this file (a parts purchase order is issued only when received funds ≥ that unit's landed COGS) is **APPROVED by Robert — formally OK'd Dec 12, 2026 — and IN FORCE**.*

## Cash math — deposit vs COGS (the number that matters)

### Flagship ($40,000)
| Line | Amount |
|---|---|
| Landed COGS per unit (PARTS.md) | **$28,065** |
| Published deposit (50%) | **$20,000** |
| **Gap: deposit − COGS** | **−$8,065** (deposit does **not** cover parts) |
| Balance due before shipment | $20,000 |
| Stripe card fee on $20,000 deposit (2.9% + $0.30) | ≈ $580 |
| Stripe card fee on $20,000 balance if card | ≈ $580 |
| Wire/ACH on balance (recommended) | ~$0–25 |
| Contribution if both halves card | ≈ $40,000 − $28,065 − $1,160 ≈ **$10,775** before assembly/lessons labor |
| Contribution if deposit card + balance wire | ≈ $40,000 − $28,065 − $580 ≈ **$11,355** |

### APEX ($57,999, inquiry/wire only)
| Line | Amount |
|---|---|
| Landed COGS (PARTS.md) | **$37,616** |
| Implied 50% if we ever take a deposit | $28,999.50 — still below COGS by $8,616.50 |
| Recommendation | **No card path.** Wire/ACH quote only; collect **100% before parts PO**, or 70% start / 30% before shipment with a written PO hold. |

### Environment (image-only)
COGS is delivery/labour, not parts. $999 / $1,499 is nearly pure contribution. Card path is correct.

## The structural risk (P0 — do not paper over)

Published terms (FINAL, Robert approved Dec 5): *"50% deposit to start, balance due before shipment; deposit non-refundable once parts ordering begins."*
Procurement rule (Dec 5): *"order-triggered ONLY — no parts are ordered until the buyer's funds have CLEARED."*

Together these literally allow a parts PO on a cleared $20,000 deposit that is **$8,065 short of landed COGS**. For 3 slots that is a ~$24k working-capital float if all three come in at once, plus assembly/lessons labor.

**Operating rule — APPROVED by Robert Dec 12, 2026, and in force (worth codifying into Terms):**
1. A cleared **deposit** starts: slot reservation, imaging work, parts *sourcing quotes* locked, build sheet opened.
2. A parts **purchase order** is issued only when **received funds ≥ that unit's landed COGS** (flagship $28,065 / APEX $37,616). That is: deposit + a partial balance draw, or full payment.
3. Non-refundable clock starts at the parts PO, matching the existing wording — it already says "once parts ordering begins".
4. Never count unsettled (sent-but-not-cleared) payments as capital.

This keeps the published "deposit to start" promise true (work starts) while not buying parts with money we don't have.

## Parts-order tranches — ADOPTED by Robert Dec 15, 2026

*The mechanics under the approved operating rule above (Dec 12): the rule gates every parts PO on received funds; the tranches are how a Flagship build is sequenced inside that gate. Adopted by Robert Dec 15, 2026.*

- The **deposit ($20,000)** starts work: slot reservation, imaging, sourcing quotes locked, build sheet opened (per the operating rule).
- Parts are ordered in **two tranches**:
  - **Tranche 1 — on deposit clearing:** the long-lead, price-stable core (board / case / PSU / cooling / storage), ≈ **$5–6k**.
  - **Tranche 2 — the big three:** CPU $7,671 + GPU $6,499 + RAM $4,867 = **$19,037**. Ordered **only** when cumulative received funds ≥ landed COGS (**$28,065**) — i.e. after a **"parts-clearing payment"** of ≈ **$8,500–$10,000** brings the buyer to ≈ **75%** of the system price. Balance before shipment, as published.
- **One build at a time** until Unit 001 ships.
- Before **every** PO, run the check: deposit − parts − tax − shipping − contingency. If it doesn't clear, the PO waits.

## Wire / ACH paragraph (paste-ready — fill the bracketed fields)

> **Flagship & APEX — wire or ACH preferred.** Card is available for the Flagship deposit; balance by wire/ACH avoids processing fees and is required for APEX quotes.
> - Account holder: **United Beats LLC**
> - Bank: `[Robert fills]`
> - Routing (ACH): `[Robert fills]`
> - Account (last 4 only on invoices): `[Robert fills]`
> - SWIFT/BIC (international): `[Robert fills or N/A]`
> - Reference: `BASILISK-FLAGSHIP-001` (or your quote number)
> Email the confirmation to `[inbox]` the same day. A slot is held when funds **clear**, not when they are sent. We will confirm clearance and your build-window date in writing.

## Stripe Payment Links (live — do not re-create)
| SKU | Amount | Link | Use |
|---|---|---|---|
| Environment Early Bird | $999 | https://buy.stripe.com/9B628r2WafXE71oh1F4800b | Card OK |
| Environment | $1,499 | https://buy.stripe.com/4gMbJ18gufXE5Xk12H48009 | Card OK |
| Flagship DEPOSIT (50%) | $20,000 | https://buy.stripe.com/bJedR9fIWfXE0D06n14800a | Card OK; balance via wire/ACH |

APEX: **no checkout item.** Inquiry → quote → wire/ACH.

### Description audit (CDP, 2026-12-11; re-verified 2026-12-18)
Checkout pages are a client-rendered SPA — always read buyer copy via Edge CDP (`document.body.innerText`), never curl. Status:
- Env Early Bird — **CLEAN** (`Digital delivery. Early Bird price.`)
- Env $1,499 — **CLEAN** (`Digital delivery.`)
- Flagship DEPOSIT — **CLEAN as of 2026-12-18 CDP sweep.** Christmas / `pre-Christmas` / `funded by Dec` residue is gone. All three links pass `scripts/checkout-copy-sweep.mjs` with zero residue hits.

### Flagship DEPOSIT description — CLOSED (was Robert-only)
The BASILISK payment links live on Robert's personal **United Beats** Stripe account. The only `sk_live_`/`rk_live_` keys found on pink / Hetzner / this repo belong to the **HyperNexus** account (`51TxqfgPIS…`) and do **not** own these links. No United Beats API key exists in the workspace, `~/.stripe`, or the repo. **Do not put any key value into this file, MEMORY, or chat.**

**Live description (verified via CDP `document.body.innerText`, 2026-12-18):**
> DEPOSIT ONLY toward a BASILISK III Flagship computer (total price $40,000). This payment is the 50% deposit ($20,000) to start your build. Balance of $20,000 is due before shipment. Deposit is non-refundable once parts ordering begins. Parts are ordered only when funds clear; delivery is targeted 3–4 weeks from deposit (target, not a guarantee). Every unit must pass the BASILISK III AI acceptance QA gate before it ships.

This is a clean variant of the old paste-ready draft (same honesty terms: no Christmas, target-not-guarantee, QA gate). If Robert wants the exact Wave-1-slots wording from the Dec 11 draft instead, the Dashboard edit is still his; the residue gate is already satisfied.

## Checklist
- [ ] Robert fills bank fields above (or nukes this section and uses an invoice PDF)
- [x] Robert confirms the operating rule on parts POs (received ≥ COGS) — **APPROVED Dec 12, 2026**
- [x] **Flagship DEPOSIT Stripe description cleaned** — Christmas residue GONE. Verified via CDP 2026-12-18 (`scripts/checkout-copy-sweep.mjs`, all 3 links zero residue). Live wording in the audit section above.
- [ ] E2E Stripe journey tested with a $0/low-amount test product or a live deposit he accepts (we do **not** fire real $20k charges unattended)
- [ ] Bookkeeping: deposit = deferred revenue until ship; do not treat as income early

## Invoice template — Flagship / APEX balance (paste-ready)

Use when the deposit has cleared and the balance is due (Flagship), or when an APEX quote converts to a wire/ACH order.

```
UNITED BEATS LLC
Invoice #[sequential]
Date: [YYYY-MM-DD]
Due: on receipt (required before shipment)

Bill to:
  [Buyer name]
  [Buyer email]

Description
  BASILISK III Flagship — balance due before shipment
  Build slot: Wave 1 / #[1-3]          (or APEX quote #[n])
  Reference: BASILISK-FLAGSHIP-001     (or your quote number)

  Total system price              $40,000.00   (or APEX $57,999.00)
  Less deposit received           -$20,000.00  (skip for APEX wire-in-full)
  Balance due                     $20,000.00

Payment method
  Wire or ACH preferred (details below). Card is not offered for the balance.
  Account holder: United Beats LLC
  Bank:            [Robert fills]
  Routing (ACH):   [Robert fills]
  Account:         [last 4 only on invoices]
  SWIFT/BIC:       [Robert fills or N/A]
  Reference:       BASILISK-FLAGSHIP-001

Terms (must match the published terms)
  - Deposit is non-refundable once parts ordering begins.
  - Parts are ordered only when funds clear.
  - Wave 1: 3 build slots, built to order. Estimated delivery 3-4 weeks from deposit.
  - Every unit passes the QA gate before shipment.
  - Email the wire confirmation the same day. A slot is held when funds CLEAR,
    not when they are sent. We confirm clearance and your build-window date in writing.
```

## Don'ts
- Don't count unsettled payments as capital.
- Don't put full account numbers in chat, commits, or public pages.
- Don't order parts on uncleared funds.
- Don't add a card checkout for APEX in Wave 1.
