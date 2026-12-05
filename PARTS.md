# PARTS.md — THE BEST COMPUTER: Parts, Picked. (Flagship BOM)

**Prices checked: Thursday, December 3, 2026 (America/Detroit), live web listings.**
⚠️ **Prices are volatile** (active GDDR7/RAM price spike). Every price is re-verified the morning parts
are ordered; the campaign carries a GPU procurement cap + substitution clause (CAMPAIGN.md, Risks).

This is a **decided** list: one part per slot, exact model, exact SKU where the manufacturer publishes
one. Alternates live only in the appendix.

---

## FLAGSHIP — final picks

| # | Slot | THE pick (exact model) | SKU / Mfr part # | Price (USD) | Source, checked Dec 3, 2026 |
|---|------|------------------------|------------------|------------:|------------------------------|
| 1 | CPU | **AMD Ryzen Threadripper PRO 9985WX** — 64c/128t, Zen 5, 3.2–5.4 GHz, 256MB L3, 350W, sTR5 | AMD boxed (WOF), OPN verified against distributor listing at order | **$7,671** | Newegg (AMD SEP $7,999) |
| 2 | Motherboard | **ASUS Pro WS WRX90E-SAGE SE** — WRX90, 8-ch DDR5 RDIMM, 7× PCIe 5.0 x16, dual 10GbE | ASUS 90MB1FW0-M0AAY0 class | **$1,150** | Street est. from Newegg combo delta — re-verify at order |
| 3 | RAM | **Corsair WS DDR5 ECC RDIMM 256GB (8×32GB) 5600MT/s CL40** — WRX90-validated | **CMA256GX5M8B5600Z40** | **$4,867** | corsair.com |
| 4 | GPU | **GIGABYTE GeForce RTX 5090 GAMING OC 32G** — 32GB GDDR7, triple-fan, factory OC | **GV-N5090GAMING OC-32GD** | **$6,499 cap** (budgeted at cap) | Street range Dec 3, 2026: median $5,243 · cheapest major retail $6,499 · Amazon $7,899–$7,999. MSRP $1,999 is out-of-stock fiction right now — we budget the real cap. |
| 5 | Storage A | **Samsung 9100 PRO 4TB Gen5 NVMe** — OS + applications (14,800 MB/s) | **MZ-VAP4T0B/AM** | **$1,360** | samsung.com / B&H |
| 6 | Storage B | **Samsung 9100 PRO 4TB Gen5 NVMe** — active projects + local AI models | **MZ-VAP4T0B/AM** | **$1,360** | samsung.com / B&H |
| 7 | Storage C | **WD Black SN850X 8TB NVMe w/ heatsink** — media / samples / archive | **WDS800T2XHE** | **$1,650** | Amazon (Dec 3, 2026 tracker) |
| 8 | PSU | **Corsair AX1600i** — 1600W, 80+ Titanium, ATX 3.1, digital | CP-9020087-NA class | **$450** | Class price — re-verify at order |
| 9 | Case | **Fractal Design Define 7 XL, Black Tempered Glass** — full tower, sound-damped, fits WRX90 E-ATX | FD-C-DEF7X class (TG variant) | **$230** | Class price — re-verify at order |
| 10 | Cooling | **SilverStone IceMyst 420 (IM420-ARGB class, sTR5 mount)** + Noctua case-fan swap | — | **$330** | Class price — re-verify at order |
| 11 | Audio interface | **RME Babyface Pro FS** — 24-ch USB reference interface | Mfr: BABYFACE PRO FS | **$999** | B&H / Adorama / Sweetwater |
| 12 | OS license | **Microsoft Windows 11 Pro** (retail, transferable) | — | **$200** | Retail |
| 13 | DAW license | **Ableton Live 12 Suite** | — | **$749** | Ableton list |
| 14 | Consumables | Thermal paste, NVMe heatsinks, sleeved cables, ties, shipping-grade packaging | — | **$150** | Allowance |

### The single build total

| | USD |
|---|---:|
| **Parts + licenses** | **$27,665** |
| Freight in/out + insurance allowance | $400 |
| **Landed COGS per flagship unit** | **$28,065** |
| **Flagship price** | **$40,000** |
| Less Indiegogo 5% + card processing ≈3% | −$3,200 |
| **Contribution per unit** (before assembly/imaging labor & lessons, which the price explicitly buys) | **≈ $8,735** |

**Why $40,000 and not $30,000:** at $29,999 the honest Dec-2026 street math went *negative* after
platform fees (a $30k price would lose money on every unit at today's GPU/RAM prices). $40,000 is the
lowest round "$x0,000" price at which THE BEST spec survives contact with the real market — and if GPU
street prices normalize toward MSRP during the campaign, the windfall is shared: backers get free
upgrades (second 5090 credit / PRO 6000 step-up credit), stated in the campaign. Spec certainty for the
backer, no price-risk dumping.

### Why these three picks (the consequential ones)

- **CPU — Threadripper PRO 9985WX (64-core), not the 96-core 9995WX:** the 9995WX costs $4,400 more for
  cores that sit idle in DAW/video/AI-inference work; the 64-core is the fastest chip that is *fully
  usable* by creative software, and the savings fund the RAM and storage that actually bottleneck
  production. The 96-core lives in the World Kit, where price is no object by definition.
- **GPU — RTX 5090 GAMING OC, not RTX PRO 6000:** the PRO 6000's 96GB is the dream AI card, but at
  $16,000 (NVIDIA Marketplace, Dec 3, 2026 — up 87% from launch) it alone would eat half the machine's
  price. The 5090's 32GB runs every local model class we ship (up to ~32B quantized, image/video models)
  at full speed. PRO 6000 = World Kit.
- **Case — Define 7 XL TG:** it's the rare case that fits a WRX90 E-ATX board + 420mm radiator, is
  sound-damped (a studio machine must be *quiet* — this box sits next to microphones), and has the glass
  side the whole product is photographed through. Bling cases failed at least one of the three.

---

## BASILISK III APEX — $57,999 (repriced Dec 5, 2026 — inquiry / wire-quote only in Wave 1)

**One swap from the flagship. Everything else is the flagship.** Same ASUS WRX90E-SAGE SE board, same
Define 7 XL case, same cooling, same storage stack, same RME interface, same licenses — so the
assembly procedure is **identical to the flagship, step for step**. There is exactly one build process
to learn, document, photograph, and QA; APEX is the flagship with a different card in the GPU slot.

| Slot | APEX pick | Change vs flagship |
|---|---|---|
| GPU | **NVIDIA RTX PRO 6000 Blackwell — 96GB GDDR7 ECC, workstation card** | **SWAP** — replaces the RTX 5090 |
| CPU | AMD Ryzen Threadripper PRO 9985WX (64c) | unchanged |
| Motherboard | ASUS Pro WS WRX90E-SAGE SE | unchanged |
| RAM | Corsair WS DDR5 ECC RDIMM 256GB (CMA256GX5M8B5600Z40) | unchanged |
| Storage | 2× Samsung 9100 PRO 4TB + WD SN850X 8TB | unchanged |
| PSU / Case / Cooling | AX1600i / Define 7 XL TG / IceMyst 420 + Noctua swap | unchanged |
| Audio / OS / DAW | RME Babyface Pro FS / Windows 11 Pro / Ableton Live 12 Suite | unchanged |
| Consumables | Flagship $150 allowance **+ $50 builder-process kit consumables** (see below) | +$50 |

### The math, shown

| | USD |
|---|---:|
| Flagship landed COGS | $28,065 |
| Remove RTX 5090 (budgeted at cap) | −$6,499 |
| Add RTX PRO 6000 Blackwell 96GB (NVIDIA Marketplace, Dec 3, 2026) | +$16,000 |
| **APEX landed COGS (raw swap)** | **$37,566** |
| Builder-process kit consumables, per unit (BUILD.md §6: pre-sleeved cable kit w/ combs $45 + printed torque-sequence & photo-checklist cards $5) | +$50 |
| **APEX landed COGS (final)** | **$37,616** |
| **APEX price** | **$57,999** |
| Less platform/processing allowance ≈8% (conservative — retained from the Indiegogo-era math; direct wire sales may keep more) | −$4,000 |
| **Contribution per unit** (before assembly/imaging labor & lessons, which the price explicitly buys) | **≈ $16,383** |

*(The ESD mat + wrist-strap bench kit in BUILD.md §6 is a one-time bench purchase, ~$59 — shop
equipment, not a per-unit cost, so it is not in COGS.)*

**Reprice note (Dec 5, 2026 — council consensus, adopted by Robert):** at the original $49,999,
APEX contribution (≈ $8,383) was *less* than the flagship's (≈ $8,735) despite ≈ $9,551 more capital
tied up per unit — a margin inversion. APEX is repriced to **$57,999** (top of the $54,999–$57,999
range the council proposed), giving contribution **≈ $16,383** on landed COGS $37,616 — finally
proportional to the capital and risk. APEX is **not a Wave 1 checkout item**: inquiry / wire-quote
only (see CAMPAIGN.md Wave 1 scope and REPLAN-2026-12-05.md).

**Why this tier exists:** the PRO 6000's 96GB is the card that runs the big local models (70B-class
quantized, full video-diffusion pipelines) without spilling to system RAM — it's the single upgrade a
buyer actually feels, and at $16,000 street it's the honest reason this machine costs $57,999 instead of
$40,000. In the flagship it didn't fit the price; here it *is* the price. Same sourcing rules apply: the
PRO 6000 is bought at the NVIDIA Marketplace / qualified-distributor price already sourced above —
never scalped with backer money; if it's unobtainable in a build window, the backer chooses wait,
5090 + the difference as upgrade credit, or refund before production.

**Assembly note:** because the platform is unchanged, APEX inherits the flagship's entire build
procedure, BIOS profile, imaging pipeline, and QA gate (BUILD.md). The only build differences are
physical: the PRO 6000 is a dual-slot blower-style card (easier cable routing than the triple-fan
5090, and it exhausts out the rear — better for the Define 7 XL's quiet-airflow layout), and its
12V-2x6 power connector gets the same seat-and-verify step as every GPU we ship (BUILD.md §6).

---

## Other tiers — decided picks (summaries)

### STUDIO — $14,999
Ryzen 9 9950X3D (~$700) · X870E flagship board (~$450) · 128GB DDR5-6000 (~$800) · RTX 5080 16GB
(~$1,500) · 9100 PRO 4TB ($1,360) + SN850X 4TB (~$600) · 1200W Titanium + Define 7 + 360 AIO (~$900) ·
RME Babyface Pro FS ($999) · Win 11 Pro + Ableton Live 12 Suite ($949) → **COGS ≈ $8,258**, same
software environment, same harness, 8 lessons.

### WORLD KIT — $69,999 (limit 10)
Threadripper PRO **9995WX** 96c ($12,080, Newegg) · **RTX PRO 6000 Blackwell 96GB** ($16,000, NVIDIA
Marketplace) · 512GB ECC RDIMM (2× CMA256GX5M8B5600Z40, $9,734) · WRX90E-SAGE SE ($1,150) · 2× 9100 PRO
4TB + 2× SN850X 8TB ($6,020) · platform/cooling/RME/Win11/Ableton Suite/Ableton Push 3/dual 6K-class
monitors (~$4,500) → **COGS ≈ $49,484**, white-glove delivery + setup, 12 lessons, 1 yr priority line.

### THE ENVIRONMENT (image-only) — $1,499 · Early Bird $999
No parts. The full software environment + AI/MCP harness as a supported image/installer for the buyer's
own machine (min spec in CAMPAIGN.md FAQ), remote install assist, 4 lessons. The margin and volume tier —
and the one no hardware cycle can obsolete.

---

## Appendix — alternates (only if a primary pick is unobtainable in a build window)
- GPU: ASUS ROG Astral RTX 5090 OC / MSI RTX 5090 SUPRIM X — same chip, same $6,499 cap.
- RAM: Kingston Server Premier 256GB RDIMM kit — only if Corsair WS kit is backordered.
- Storage A/B: WD Black SN7100 / Crucial T705 Gen5 4TB — only at equal-or-better sustained-write spec.
- Case: Lian Li O11 Dynamic EVO XL — if the buyer opts out of sound damping for maximum glass.
Any substitution is disclosed to affected backers before their unit enters production, with a
no-questions refund option. No silent swaps, ever.

## Sourcing rules
Two suppliers qualified per constrained part (CPU/GPU/RAM/NVMe) · GPU hard cap $6,499 — above cap we
wait, offer PRO 6000 step-up credit, or refund; we never pay scalpers with backer money · all parts new
retail-boxed, warranties registered to the buyer, paperwork in the box.

## Sources (all checked Dec 3, 2026)
RTX 5090 street: thundercompute.com Dec 1, 2026 · gpueconomy.com Nov 30, 2026 · SpecPicks/Amazon Dec 3,
2026 · nvidia.com MSRP. Threadripper PRO: AMD SEP via TechPowerUp · Newegg street (9985WX $7,671,
9995WX $12,080). RTX PRO 6000: NVIDIA Marketplace $16,000 · B&H $19,999 · geodd.io Nov 2026. Corsair WS
256GB kit: corsair.com $4,866.99. Samsung 9100 PRO 4TB: samsung.com/B&H $1,359.99. SN850X 8TB: $1,649.99.
RME Babyface Pro FS: $999 (B&H/Adorama/Sweetwater).
