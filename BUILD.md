# BUILD.md — Build Scripts, Imaging Pipeline & QA

*How a pledge becomes a shipped, verified machine — repeatably, from config-as-code.*

---

## 1. Principle

**No hand-built snowflakes.** Every unit is produced from a versioned repo (`best-computer-build`):
parts manifest → assembly checklist → unattended OS installs → config-as-code provisioning → golden
image → automated QA → human QA → ship. If a unit can't be reproduced from the repo, it doesn't ship.

## 2. The pipeline (see SCHEMATICS.md, diagram C)

1. **Order**: direct order through our own sites (Wave 1 channel — no crowdfunding platform) →
   buyer survey (tier, add-ons, lesson scheduling, license name) → unit record created (serial #,
   tier, wave). **Order-triggered procurement (§5): parts are ordered only after the buyer's funds
   have CLEARED.**
2. **Parts**: BOM per tier (PARTS.md) ordered against the procurement rules (GPU cap, two-supplier
   rule) → parts received → serials logged to the unit record → bench stock photo for the backer
   ("your parts are real" update — also campaign content).
3. **Assembly**: ESD bench, torque/photo checklist per step, cable spec from the build repo, BIOS
   profile loaded from file (XMP/EXPO-equivalent RDIMM profile, PCIe gen locks, fan curves).
4. **Imaging** (§3): Windows side → Linux side → shared project pool → per-unit personalization
   (licenses registered to buyer, hostname, vault).
5. **QA** (§4): automated burn-in + the **AI acceptance test** + human checklist → signed QA sheet.
6. **Ship**: double-boxed, foam-in-place, insured, signature delivery; recovery USB + Field Guide in
   the accessory box. Tracking + unboxing-day support window scheduled.
7. **Lessons**: first lesson booked within 7 days of delivery; curriculum per DESIGN.md §7.

**Capacity math (honest):** assembly+imaging ≈ 1 day/unit bench time, QA ≈ half a day, lessons are
calendar time. One bench + one builder ≈ **4–6 flagship-class units/month**. Campaign caps and waves
are set to that: **Flagship Wave 1 = 3 units maximum** (council consensus, adopted Dec 5, 2026);
if demand exceeds caps, later waves get later dates —
never a promise the bench can't keep.

## 3. Imaging plan

- **Windows side**: unattended install (autounattend.xml from repo) → debloat/config script suite
  (PowerShell, idempotent, logged) → driver pack pinned by hardware tier → app installs via winget +
  vendor installers with silent switches, each verified by a post-install probe (version + launch test)
  → Ableton/REAPER/Ardour + plugin scan completed → superdawmcp installed + remote scripts enabled.
- **Linux side ("BestOS")**: preseeded Debian-class install → Ansible playbooks (roles: base, ai-runtime,
  mcp-services, desktop-suite, patches) → local models pulled from the local mirror (no 200GB surprise
  downloads at the buyer's house) → services enabled under systemd.
- **Golden image**: after provisioning, the unit is sysprepped/generalized per side and a **per-unit
  recovery image** is captured to the recovery USB (and, with buyer consent, an encrypted copy held for
  support for 90 days).
- **Config-as-code**: every script/playbook in Git with tagged releases per ship wave
  (`ship-wave-2027-03` etc.); the unit record stores the exact tag it was built from.

## 4. QA checklist (all must pass; sheet signed per unit)

**Hardware:** 4-hr CPU+RAM stress (no errors) · GPU stress + a real local-model inference run ·
NVMe speed verification (Gen5 drives ≥ 12,000 MB/s seq read) · thermal soak: case closed, full load,
no throttling, fan noise ≤ target at 1m · RME interface loopback test (latency + noise floor) ·
all ports/slots probed · 3 cold boots + sleep/wake cycle.

**Software:** every catalog app launches clean (automated probe list) · plugin scan complete ·
backup job runs and restores a test file · update channel applies a test bundle and rolls it back.

**THE AI ACCEPTANCE TEST — the signature gate.** On the finished unit, the harness must, *unattended*:
1. **Make music**: via superdawmcp, build a 32-bar track in the DAW (instruments loaded, notes,
   effects), render it to WAV, and the WAV passes loudness/silence checks. *(This exact class of task
   was proven end-to-end on Dec 3, 2026.)*
2. **Make video**: cut a 30-sec captioned video from sample footage via the video MCP + FFmpeg chain.
3. **Make an image**: generate an image in ComfyUI.
4. **Make a build**: compile+run a hello-world game scene in Godot.
A unit whose AI can't do all four is not "THE BEST COMPUTER" — it's a parts pile, and it goes back to
the bench, not into a box. QA logs (incl. the rendered track) are saved to the unit record; the track
ships on the machine as the buyer's first project file.

## 4A. QA-GATE REHEARSAL — Dec 5–7, 2026, on pink (STEP ONE — the gating condition)

*Adopted Dec 5, 2026 (council consensus: ChatGPT CONDITIONAL GO + Gemini YES-WITH-CONDITIONS +
Muse). The rehearsal is the proof the whole Wave 1 offer stands on. Nothing is ordered for a
buyer until this has been done once, cleanly, on a blank drive — and Unit 001 must pass the same
gate on its own silicon before it ships (Units 002/003 don't commit before 001 passes).*

| When | Step |
|---|---|
| **Dec 5–6** | Build the golden image from the catalog v2 software list (SOFTWARE.md, commit `1b43e86`): Windows side + Linux side + harness/MCP wiring, per §3. Versions pinned; auto-updates OFF in the image. |
| **Dec 6** | Restore the golden image onto a **spare blank NVMe** — never wipe pink's working drives. |
| **Dec 6–7** | Boot clean from the restored image. Run all **four unattended QA tasks** (§4): (1) build a DAW track, (2) cut a captioned video, (3) generate an image, (4) compile a game scene. |
| **Dec 7** | Reboot and repeat the critical checks. Record the full run + a **timestamped QA log** — this recording/log is the public proof asset for the sales pages. |
| **After** | **Golden image LOCKED**: versions pinned, auto-updates off. Any later change re-runs the gate before it ships in an image. |

**Campaign consequence (CAMPAIGN.md):** if the rehearsal finds breakage, Wave 1 hardware dates
move — the offer does not ship on an unproven image. A small slip is pre-disclosed and acceptable;
a broken promise is not.

### 4A.1 QA acceptance protocol — FROZEN 2026-12-10 (execute exactly; no improvisation on the gate)

*Frozen per multi-model consensus (Gemini + ChatGPT + Muse) before anyone touches pink's hardware.
Edit this block only by re-opening the gate deliberately and re-freezing.*

**Target device rules (hard):**
1. Restore only to a **spare blank NVMe**. Never wipe or re-image pink's working drives. If the spare is not present and confirmed blank, **stop** — do not proceed on any other disk.
2. Record the spare's model + serial into the QA log header before imaging.

**Artifact-validity checks (must pass BEFORE the four tasks):**
1. Image hash recorded (golden image file checksum) and matches the build manifest.
2. Catalog v2 marker present (`SOFTWARE.md` @ `1b43e86` counts: 250 programs / 28 categories / 103 plugins / 18 model sets / 28 MCP servers).
3. Versions pinned in the image; auto-updates **OFF**.
4. Harness/MCP wiring smoke-check: one trivial tool call returns success on the restored boot.

**Four unattended tasks (§4 AI acceptance test) — each must pass on its own:**
1. **DAW track** via superdawmcp — 32-bar track, instruments loaded, effects, render WAV, WAV passes loudness/silence checks. Save the WAV to the unit record (ships as the buyer's first project file).
2. **Captioned video** — 30s cut from sample footage via video MCP + FFmpeg chain.
3. **Image** — ComfyUI generation completes.
4. **Game scene** — Godot hello-world scene compiles and runs.

**Reboot gate:** after all four pass, reboot and re-run the critical checks (harness smoke + at least task 1 and task 3). A pass that does not survive reboot is a fail.

**Deliverables (the proof asset):**
- Full-run screen recording (real footage, no CGI).
- Timestamped QA log: image hash, spare serial, per-task pass/fail + duration + artifacts, reboot re-check, environment (driver/OS/harness versions).
- Explicit `GOLDEN IMAGE LOCKED` line with the image hash + date, or an explicit failure report with what broke.

**Pass rule:** every check green, or the unit is not "THE BEST COMPUTER" and goes back to the bench. A documented failure is worth more than an unpublished pass.

## 5. Sourcing & logistics

Suppliers: two qualified per constrained part (PARTS.md) · **PROCUREMENT RULE (Dec 5, 2026):
order-triggered ONLY — no parts are ordered until the buyer's funds have CLEARED (not merely been
sent). No speculative inventory, ever.** · US assembly (Michigan) · shipping
US-first (lower 48 included in perk price for hardware tiers; AK/HI/international at cost, stated in
the campaign) · freight insurance + signature required on all hardware tiers.

## 6. Builder reality — can a self-taught builder actually assemble this?

*Added Dec 3, 2026, at Robert's direction. Robert is the builder: self-taught, built his own
Threadripper workstation (pink), openly admits he skips the wrist strap and his cable management
isn't pretty. This section is the honest assessment of what that means for a $28K–$38K parts pile —
and the process fixes that close the gaps, because "be more careful" is not a process.*

**The verdict first:** yes, this class of build is within a self-taught hacker's reach — WRX90
workstation assembly is the same skill set as a gaming-PC build, with bigger parts and higher stakes.
The skills translate. What does *not* translate safely is improvising around the five genuinely
risky steps below. Every one of them is closed by a checklist item or a cheap tool, not by talent.

### What's genuinely risky (and what closes it)

1. **The sTR5 socket — the pins are on the $1,150 motherboard, not the CPU.** On sTR5, bent socket
   pins are the classic four-figure mistake, and Threadripper PRO CPUs are heavy, keyed, and must
   land perfectly flat. **Fix:** the CPU goes in with the board flat on the bench (never vertical),
   using AMD's included torque driver and the printed **torque-sequence card** (the star-pattern
   order + the driver's click-stop — you do not "feel" this torque, the tool decides), and a photo
   of the empty socket under light *before* the CPU drops, filed to the unit record. Socket cover
   stays on until the moment of the drop.
2. **RDIMM seating force.** Eight ECC RDIMMs take real, two-thumbs force; a half-seated stick
   presents as a dead board and burns hours. **Fix:** seat each stick until *both* latches click,
   then the photo checklist includes a top-down shot of all eight latches; first POST is done with
   the memory-training wait timed, not panicked through (DDR5 training on 256GB takes minutes —
   the checklist says so, in writing, so nobody power-cycles mid-training).
3. **The GPU 12V-2x6 power connector.** An almost-seated 12V-2x6 is the connector that melts.
   This applies to the 5090 (flagship) and the PRO 6000 (APEX/World Kit) alike. **Fix:** the cable
   is routed and dressed *before* the card goes in, the connector is pressed until the latch clicks
   and then tug-tested, a close-up photo of the seated connector is filed per unit, and the QA
   burn-in (§4) includes a GPU power-draw soak that would expose a bad seat thermally before ship.
4. **GPU sag.** A triple-fan 5090 is a 2kg lever on a PCIe slot. **Fix:** the support bracket is a
   BOM item, not an accessory — installed and photographed; the PRO 6000's blower card is lighter
   per inch but gets the same check.
5. **DOA triage.** With $7.7K CPUs and $16K GPUs, "it doesn't POST" must become a diagnosis, not a
   panic. **Fix:** the build repo's triage card — bench POST *outside the case* (board on its box,
   CPU + one RDIMM + GPU + PSU) before anything is cabled into the tower; onboard debug-code table
   printed in the build folder; two-supplier sourcing (PARTS.md) means a DOA part is an RMA with a
   parallel order, not a stalled wave.
6. **Shipping a heavy glass tower.** A finished flagship is 25kg+ behind tempered glass. **Fix:**
   GPU removed or foam-braced for transit (decided per unit, photographed), expanding-foam pack
   inside the case, double-box (§2 step 6), and the glass panel ships with its film on. A machine
   that survives our QA and dies in a FedEx hub is still our failure.

### The admitted gaps, closed by kit — costed

Robert's own list: no wrist strap, imperfect cable work ("cablegami"). Both are process problems
with cheap, permanent fixes, now standard for **every** tier (and costed into APEX's consumables in
PARTS.md):

| Gap | Fix | Cost |
|---|---|---:|
| No ESD discipline | **ESD mat + wrist-strap kit** on the bench — grounded mat, strap worn because the mat makes it the path of least resistance, not a lecture | ~$59 one-time bench purchase (shop equipment, not per-unit COGS) |
| Cable dressing by vibes | **Pre-sleeved cable kit with combs**, cut and combed to the Define 7 XL's routing map in the build repo — the cables arrive pre-dressed; the builder routes, doesn't sculpt | $45/unit (in APEX consumables, +$50 line with the cards below) |
| Socket torque by feel | **Printed torque-sequence card** for sTR5, laminated, lives on the bench | ~$5/unit printing allowance |
| Skipped steps nobody catches | **Photo checklist at each stage** — socket, latches, 12V-2x6, bracket, final interior — each photo filed to the unit record before the next stage unlocks; the §4 AI acceptance QA gate remains the final, functional proof that the assembled machine actually *works*, not just boots | $0 (process) |

**What this section is really saying:** the difference between a self-taught build and a professional
one was never knowledge — it's that professionals externalize discipline into mats, cards, combs, and
checklists so a tired human at hour six can't skip a step. That's the whole fix, it costs about
$50 a unit, and it's now part of the product: the same checklist ships in the Owner's Field Guide so
APEX and flagship buyers doing their own upgrades inherit it.

## 7. Timeline hooks

Prototype (Unit 001, flagship spec) built first, from the first cleared Wave 1 order — its photos
replace the concept renders on the sales pages as an update the week it's built. **No Wave 1
hardware order is committed until Unit 001's own silicon passes the §4 gate; Units 002/003 do not
commit before 001 passes.** Full date table: CAMPAIGN.md §Timeline.
