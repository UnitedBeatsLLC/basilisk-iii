# DESIGN.md — THE BEST COMPUTER: The Whole Design

*Prepared Dec 3, 2026 · live-state refresh Dec 11, 2026. Wave 1 sales pages + Stripe are live (see WEBSITE.md LIVE STATE + VERSION.md). QA-gate rehearsal proof still missing — 1.0.0 stays reserved for golden-image LOCKED.*

---

## 1. The product in one sentence

**THE BEST COMPUTER is not a parts list — it's a finished creative civilization in a box:** the best
hardware money can buy, a hand-built software environment with every serious creative and AI tool
preinstalled, patched, and configured, an AI harness wired into that software through MCP so the AI can
*drive the tools live with you*, your project files always yours, and free lessons until you can fly it.

## 2. Why this exists (the insight)

A large language model on a bare machine will *talk about* making music or video and then quietly route
you to a web service. The same model on **this** machine opens Ableton and builds the track. Watches
REAPER render. Edits the video in a real NLE. Writes the code, compiles it, ships the game build. The
difference is not the model — it's the **environment**: software installed, configured, licensed,
patched, and connected to the AI through MCP servers. Nobody sells that environment. System integrators
sell silicon. SaaS sells subscriptions to *their* computers. **We sell the configured machine + the
know-how, transferred to the buyer, forever.**

Proof it works, today: on Dec 3, 2026 our own superdawmcp harness drove Ableton Live on a workstation
and produced a complete, polished 128-bar psytrance track — instruments programmed, effects chained,
ported to REAPER and Ardour — then pushed the code to github.com/robertpelloni/superdawmcp. That is the
demo. It's real, it's ours, and it's the floor of what this machine does on day one.

## 3. Who buys it, and why

- **The wealthy creator / founder** who wants a creative superpower *now*, not after 200 hours of
  setup YouTube. They are buying back time and buying certainty: it arrives *done*.
- **The professional studio / small production company** that wants local AI (privacy, no per-seat SaaS
  bleed, no cloud latency) with a human who answers the phone.
- **The serious hobbyist with money** — the person who buys the flagship camera, the flagship synth —
  who wants the flagship *computer*, with lessons, as an experience.
- **The gift/patron buyer** — for a kid, a partner, a protégé: "take over the world, here's the kit."

What they're paying for, in their words: **expertise and experience.** The hardware is table stakes.

## 4. The moat — and the obsolescence objection, answered head-on

In October 2026 Robert killed a plain "AI PC" idea for three reasons. This design answers all three:

| Objection (Oct 2026) | This design's answer |
|---|---|
| "Hardware obsoletes in a month" | **The product is the environment, not the silicon.** The image, patches, MCP wiring, and configuration are versioned software that *updates*. Hardware is a modular WRX90/AM5 platform with open slots (RAM to 512GB/1TB-class, 7 PCIe slots, second GPU headroom): the upgrade path is a slot, not a new machine. Environment subscription keeps the software current for years. |
| "Buyers can just buy hardware at Best Buy" | They can buy *parts*. They cannot buy 200+ hours of configuration, custom patches to open-source tools, a working MCP harness, licenses sorted, and a teacher. Best Buy sells a pile; we deliver a *practice*. |
| "Feels weird charging for simple setup" | This isn't simple setup. It's original software (superdawmcp, TormentNexus), original patches, an original curriculum, and ongoing support — priced like the professional service it is. |

**Durable moat:** (1) original MCP/driver software nobody else has productized; (2) the patch library —
every release improves the open-source suite in ways that compound; (3) the curriculum and the human;
(4) config-as-code: every unit is reproducible from our repo, so support is debugging a known system,
not archaeology on a stranger's PC.

### The replication model — "selling the master sword"

The founding metaphor, in Robert's words: *"We are selling the master sword… we can copy and paste it
and sell it for like $50,000 each to rich people."* There is **one master design** — one hardware
configuration, one golden image, one harness, one curriculum — perfected once, then **replicated per
buyer**. That is what config-as-code (moat point 4) actually buys commercially: the second unit is
not a new invention, it's a copy of a proven one, and every improvement to the master flows to every
copy through the update channel. The craft is in the master; the business is in the replication.

*Source: founding recording — transcript-2026-12-03-phone.md, 00:01:14.*

### One product, carried forward by updates, not variants

Stated plainly on the founding tape: *"We're one product… and then just like switch them to the new
update."* BASILISK III is a **single product line carried forward by updates** — buyers are moved
forward to the new update, not stranded on a variant or upsold a successor model to stay current.
Tiers differ in hardware and service level at purchase time; the *product* — the environment, the
harness, the patch stream — is one, and it evolves as one.

*Source: founding recording — transcript-2026-12-03-phone.md, 00:40:26.*

## 5. Tiers

| Tier | Price | What it is |
|---|---:|---|
| **THE ENVIRONMENT** (image-only) | **$1,499** (Early Bird $999, first 100) | The complete software environment + AI/MCP harness as a supported installer/image for your own machine (min spec applies), remote install assist, 4 lessons, 1 yr updates. |
| **STUDIO** | **$14,999** | 9950X3D / 128GB / RTX 5080 / 8TB flash workstation (PARTS.md), full environment, 8 lessons, 1 yr Environment subscription included. |
| **THE BEST COMPUTER** (flagship) | **$40,000** | Threadripper PRO 9985WX 64-core / 256GB ECC / RTX 5090 / 16TB flash / RME audio (PARTS.md), full environment + every add-in, 10 lessons incl. 2 in-person-or-live-studio sessions, 2 yrs Environment subscription, priority support line. |
| **BASILISK III APEX** | **$57,999** | The flagship, unchanged in every slot except one: the RTX 5090 is swapped for the **RTX PRO 6000 Blackwell 96GB** — the card that runs 70B-class local models and full video pipelines entirely in VRAM. Same board, case, storage, RME audio, environment, 10 lessons incl. 2 studio sessions, 2 yrs subscription, priority line, numbered builder's plate. COGS $37,616 (PARTS.md, math shown). **Repriced Dec 5, 2026** from $49,999 (council consensus — the old price was margin-inverted, see PARTS.md); **Wave 1: inquiry / wire-quote only, not a checkout item.** |
| **TAKE OVER THE WORLD KIT** | **$69,999** (limit 10, numbered) | 9995WX 96-core / RTX PRO 6000 96GB / 512GB ECC / 24TB flash, dual 6K monitors, Push 3, white-glove delivery & setup, 12 lessons, 3 yrs subscription, direct line to the builder. |

**Why APEX exists (added Dec 3, 2026, Robert's direction):** Robert asked for a ~$50,000 machine he
can *realistically assemble himself* — he's a self-taught builder (he built pink, his Threadripper
workstation) who openly skips the wrist strap and doesn't do pretty cable work, and whose skills
translate anyway. (The tier he asked for as ~$50K was repriced to $57,999 on Dec 5, 2026 — the
$49,999 launch price paid *less* contribution than the flagship on ~$9,551 more capital; see
PARTS.md.) APEX is engineered for exactly that builder: it is **not a new design**. It is the
flagship with one GPU swap, so there is one assembly procedure, one imaging pipeline, and one QA gate
across both tiers — and the known gaps in a self-taught build process (ESD discipline, cable dressing,
socket torque, connector seating) are closed by process, not by hoping for better habits: see
BUILD.md §6 "Builder reality." The tier also answers the natural buyer question — "what does the step up
get me?" — with the single most feel-able upgrade in the catalog: 96GB of VRAM.

Add-ons (any tier): second GPU (street + capped fee) · PRO 6000 step-up credit · extra lesson blocks
($250/hr, first block discounted) · on-site setup day ($1,500 + travel) · additional Environment seats
for a studio team.

**Flagship price justification:** parts COGS $28,065 at real Dec-3-2026 street prices (PARTS.md) +
platform fees ≈ $3,200 + assembly/imaging/QA labor + 10 lessons + 2 years of updates. $40,000 is the
lowest round price where "THE BEST" survives the actual market. If component prices fall, backers
receive upgrade credits — published policy, not a promise whispered at checkout.

**Margin philosophy (founding):** *"The skill is half of it. The hardware is just expensive."* And on
pricing: *"Name your value first."* The BOM is the visible cost; the product being paid for is the
skill — the configuration, the harness, the patches, the lessons. Pricing therefore starts from the
value of the expertise, not from parts-plus-a-markup.

*Source: founding recording — transcript-2026-12-03-phone.md, 01:01:44.*

### Founding math vs. street-price math (reconciled, Dec 3, 2026)

Robert's founding estimate on the tape: *~6 machines a year at ~$30K profit each ≈ $180K* — "all you
need is like three of those a year… or like one every two months. Six a year… that's $180,000 for
just setting those up at 30 grand profit."

PARTS.md's verified Dec 3, 2026 street-price math does not support $30K profit per machine:
contribution is **≈ $8,735 per flagship** and **≈ $16,383 per APEX** (APEX repriced to $57,999 on
Dec 5, 2026; at the original $49,999 it was ≈ $8,383), *before* assembly/imaging labor
and lessons. The founding estimate assumed a margin the real Dec-2026 component market (GPU/RAM
spike) does not leave in the hardware.

Reconciled honestly: at the real per-unit contribution, **$180K/year needs ~21 flagship units, not
6** (or ~11 APEX units at the repriced contribution) — or the gap closes another way: Environment-tier volume (near-zero COGS, $1,499 a copy), Studio
volume, lesson/add-on revenue, or higher prices. The founding vision (a small number of high-skill
builds carrying the business) still works as a *direction*; the tape's per-unit profit figure is a
founding estimate, superseded for planning by PARTS.md. No PARTS.md numbers are changed by this note.

*Sources: founding estimate — transcript-2026-12-03-phone.md, 01:01:01; reconciliation — PARTS.md,
Dec 3, 2026.*

## 6. What's in the box (flagship)

The tower (PARTS.md BOM) · RME Babyface Pro FS · power + DisplayPort/USB-C cables · warranty paperwork
registered to the buyer · a printed **Owner's Field Guide** (the environment map: what's installed,
what the AI can drive, your first ten commands) · license keys vault (printed + encrypted USB) ·
recovery USB with your unit's exact golden image · a numbered builder's plate with build date and the
signature of the person who built and QA'd it · lesson scheduling card.

## 7. Lessons curriculum (included, free with every tier — outline)

1. **Day One** — your machine, your environment map; the AI harness as a crew member, not a chatbot.
2. **Talk to the DAW** — make a full track with superdawmcp: instruments, arrangement, mix, render.
3. **Video without fear** — edit, color, caption, and publish a finished video end-to-end with AI assist.
4. **Local AI lab** — run local models, image/video generation pipelines, your data stays home.
5. **Code with a copilot that has hands** — build and ship a small real app/game scene.
6. **3D & game dev** — Blender → engine → playable build.
7. **Automation & MCP** — wire a new tool into your harness yourself; read a schematic, add a server.
8. **Backups, updates, upgrades** — own your machine's future: imaging, the patch channel, slot upgrades.
9–12. (Flagship/World Kit) **Studio sessions** — your actual project, built together, live.

Delivered live by video (or in person at World Kit), recorded for the buyer, with the project files from
every lesson kept by the buyer. **"You keep the project files" is a product pillar, not a footnote.**

## 8. Support & upgrade model

- **Environment subscription** (included 1–3 yrs by tier, then $49/mo or $490/yr): monthly image/patch
  drops, MCP catalog updates, model updates, security patches, config drift repair.
- **Support:** email 1-business-day; flagship/World Kit priority line; remote-diagnosis with consent.
- **Hardware:** manufacturer warranties + our build warranty (1 yr parts/labor on assembly defects);
  published upgrade menu with fixed labor ($250 flat per upgrade job + parts at cost+10%).
- **Trade-up:** within 24 months, flagship buyers can credit 50% of their tower's then-current parts
  value toward the next flagship build. (Terms finalized in campaign FAQ.)

## 8A. Founding form factors: the dedicated AI box, and the consolidation endgame

Two form-factor ideas from the founding recording frame where the product goes. Neither is a current
tier and neither carries a price; they are recorded here as the founding vision / roadmap so the
design's direction is on paper.

**The dedicated AI box.** Before the all-in-one machine, Robert described a *separate, single-purpose
AI unit*: a compartmentalized box you **throw jobs at** — it runs that one job autonomously, sits
apart from your primary computer so heavy AI work *"doesn't affect the work"* you're doing, and is
*"really easy to remove it and put it back… as a whole unit"* — removable/returnable as a complete
unit. As a product form it's the separable version of the same thesis: the harness and the local
models live in their own appliance, and the buyer's main machine stays theirs. (Software side:
SOFTWARE.md §3A.)

**The consolidation endgame — and an AI that knows what it can do.** The endgame reverses the split:
*"Eventually I would want to consolidate them all into one machine because why not"* — one computer
with everything installed (the tape names Unity, Unreal, Ableton, Adobe) that *"can generate any
type of file or data or creation I want… it has everything installed."* The defining behavior is
**proactive capability-awareness**: the AI on the machine *knows its own capability inventory* and
offers work it can actually do, immediately and locally — Robert's example: *"Do you want me to turn
this into a cinematic retail quality video for you, sir?… because it knows that it has that ability
to do it immediately for free on the machine it's on."* His verdict on that machine: *"So that's the
best computer."* This is the stated endgame the current tiers are steps toward: a machine whose AI
doesn't wait to be asked about tools it has — it offers them.

*Sources: founding recording — transcript-2026-12-03-phone.md, 00:19:07 (AI box), 00:20:09–00:22:04
(consolidation + proactive capability-awareness).*

## 9. Renders (AI-generated concept renders — disclosed as renders everywhere they appear)

Our sales pages declare product stage accurately; these are **concept renders of the decided
configuration**, and the pages say so in plain text next to each one. Photos of Unit 001 replace
them the week the prototype is built (BUILD.md timeline).

- [renders/hero.png](renders/hero.png) — hero: glass-side flagship, Threadripper PRO + RTX 5090 visible
- [renders/front.png](renders/front.png) — front angle: Define-class tower, LED accent
- [renders/internals.png](renders/internals.png) — internal close-up: CPU block, 8× RDIMM, NVMe
- [renders/desk-setup.png](renders/desk-setup.png) — full desk setup: DAW + AI assistant panel on screen

## 10. Honest risks (design-level; campaign wording in CAMPAIGN.md)

1. **Component price volatility** — GPU/RAM are in a spike; mitigated by procurement cap, substitution
   clause with refund option, and pricing done at real street prices (not MSRP fantasy).
2. **Build capacity** — a small team can build and QA ~4–6 flagship-class units/month without cutting
   corners; campaign caps and ship waves are set from that number, not from hope.
3. **Software scope** — "every program" is a catalog with a boundary (SOFTWARE.md lists exactly what's
   in v1); overpromising here is the fastest way to die. The catalog grows via the subscription.
4. **Licensing hygiene** — commercial software (Ableton, Windows) is bought per-unit at retail and
   registered to the buyer; open-source is GPL/AGPL-compliant with source for our patches published.
5. **Support load** — lessons + support are real labor; tier caps and the subscription price it honestly.
6. **The joke slogan** — "when all is sealed and signed, you prostitute your mind" (Neuroticfish) is
   Robert's eye-catcher joke. **Do not lead with it publicly:** it will read as an insult to the exact
   wealthy buyers this targets, risks Indiegogo content review, and torpedoes the premium positioning.
   Recommendation: it lives on the *inside* — the builder's plate / boot splash easter egg for owners —
   where it's a wink between us and the buyer, not the headline strangers judge. Campaign headline stays
   premium. (Robert's call; flagged, not buried.)
7. **The honesty rule (brand principle, verbatim from the founder):** *"I won't claim that it is
   perfect… we can always make it better. Always. But what I'm saying is, out of the box, a lot of
   stuff works. And it works really well. And it's all pre-configured for you."* This is a marketing
   principle, not just a caveat: we never claim perfection, we claim a machine that works — really
   well — out of the box, and improves from there. The internal positioning line from the same
   conversation — *"the most powerful toy out of the box for someone who has too much money,"* the
   *"toy of the century"* — is how we talk about it among ourselves; like the joke slogan in item 6,
   it stays internal. Public copy keeps the premium, honest framing (see CAMPAIGN.md).

   *Source: founding recording — transcript-2026-12-03-phone.md, 00:41:04–00:42:47.*

## 11. Names & assets

Product: **THE BEST COMPUTER** · Builder: Robert Pelloni / United Beats LLC (Michigan, filed Nov 10,
2026) · Proof assets: superdawmcp (github.com/robertpelloni/superdawmcp), TormentNexus/HyperNexus,
bob's game · Schematics: SCHEMATICS.md · Software design: SOFTWARE.md · Build pipeline: BUILD.md.
