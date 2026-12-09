# SCHEMATICS.md — System Schematics

Three diagrams, each as **SVG** (vector, editable) + **PNG** (rendered, verified visually Dec 3, 2026)
in `schematics/`, with Mermaid source below for anyone who wants to fork them.

| Diagram | SVG | PNG |
|---|---|---|
| A — Hardware | [schematics/hardware.svg](schematics/hardware.svg) | [schematics/hardware.png](schematics/hardware.png) |
| B — Software stack | [schematics/software.svg](schematics/software.svg) | [schematics/software.png](schematics/software.png) |
| C — Build pipeline | [schematics/pipeline.svg](schematics/pipeline.svg) | [schematics/pipeline.png](schematics/pipeline.png) |

---

## A — Hardware schematic (flagship)

Internal layout and signal paths: Threadripper PRO 9985WX at the center; 8-channel ECC RDIMM;
420mm AIO on the CPU; RTX 5090 on PCIe 5.0 x16 slot 1; three NVMe drives at x4 each (2× Gen5
9100 PRO, 1× Gen4 SN850X); four x16 slots left open (capture/DSP/second GPU); dual 10GbE onboard.
Audio chain is fully analog-clean: sources → RME Babyface Pro FS → ASIO → DAW → monitors/phones —
the MCP control layer steers the DAW but never touches the audio path. Airflow: front intake →
top 420mm exhaust, sound-damped Define 7 XL. Power: AX1600i 1600W Titanium (CPU 350W + GPU ~575W
class + headroom, silent at idle).

```mermaid
flowchart TB
    RAM[256GB DDR5 ECC RDIMM<br/>8x32GB 5600 - 8-channel] --> CPU
    COOL[420mm AIO + Noctua fans] --> CPU
    CPU[Threadripper PRO 9985WX<br/>64c/128t - Zen 5 - 350W]
    CPU --> GPU[RTX 5090 GAMING OC 32GB<br/>PCIe 5.0 x16 slot 1]
    CPU --> NVME[16TB Flash<br/>2x 9100 PRO 4TB Gen5 + SN850X 8TB]
    CPU --> OPEN[4x x16 slots open<br/>capture / DSP / 2nd GPU]
    MIC[Mic / instruments] --> RME[RME Babyface Pro FS]
    RME -->|ASIO| DAW[Ableton / REAPER / Ardour]
    DAW --> MON[Monitors / headphones]
    MCP[superdawmcp control layer] -.drives.-> DAW
```

## B — Software schematic (layered stack)

Six layers, bottom-up: hardware → dual OS (tamed Windows 11 Pro + BestOS Linux) → the patched
open-source/pro suite → the MCP control layer → the AI harness (TormentNexus-based) → the buyer
(lessons, Field Guide, owned project files). Design rule: any layer can be replaced without
disturbing the ones above it — that's the anti-obsolescence property, drawn.

```mermaid
flowchart TB
    L6[LAYER 6 - THE BUYER<br/>lessons - Field Guide - your files]
    L5[LAYER 5 - AI HARNESS<br/>TormentNexus-based - API and/or local models]
    L4[LAYER 4 - MCP CONTROL LAYER<br/>superdawmcp - video - ComfyUI - files/Git - browser - shell]
    L3[LAYER 3 - THE SUITE, PATCHED<br/>Ableton - REAPER - Ardour - Resolve - Blender - Godot - VS Code]
    L2[LAYER 2 - DUAL OS<br/>Windows 11 Pro tamed + BestOS Linux - shared project pool]
    L1[LAYER 1 - HARDWARE<br/>9985WX - 256GB ECC - RTX 5090 - 16TB - RME]
    L6 --- L5 --- L4 --- L3 --- L2 --- L1
```

## C — Build / pipeline schematic

Pledge → parts (procurement caps enforced) → assembly (photo checklist, BIOS from file) →
imaging (unattended installs + Ansible) → per-buyer configuration (licenses registered to the
buyer) → **QA gate** (burn-in, thermals, audio loopback, software probes, and the AI acceptance
test: the harness must build+render a DAW track, cut a captioned video, generate an image, and
compile a game scene — fail means back to the bench, never into a box) → ship (insured, signature,
recovery USB) → lessons (first session ≤ 7 days after delivery) → Environment subscription loop.

```mermaid
flowchart LR
    P[Pledge + survey] --> PA[Parts - cap rules]
    PA --> A[Assembly] --> I[Imaging] --> C[Config - licenses to buyer]
    C --> Q{QA GATE<br/>incl. AI acceptance test}
    Q -->|fail| A
    Q -->|pass| S[Ship] --> L[Lessons] --> E[Environment subscription]
    E -.monthly drops.-> E
```
