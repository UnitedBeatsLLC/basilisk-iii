# BASILISK III — THE BEST COMPUTER

**A finished creative civilization in a box:** the best hardware money can buy, a hand-built software
environment with every serious creative and AI tool preinstalled, patched, and configured, an AI harness
wired into that software through MCP so the AI can *drive the tools live with you*, your project files
always yours, and free lessons until you can fly it.

Built by Robert Pelloni · United Beats LLC (Michigan).

> **Status (Dec 3, 2026):** launch-ready design package, prepared for Robert's approval. Nothing
> published, nothing spent. This repo is the design/development home for BASILISK III.

## The insight

A large language model on a bare machine will *talk about* making music or video and then quietly route
you to a web service. The same model on **this** machine opens Ableton and builds the track. Watches
REAPER render. Edits the video in a real NLE. Writes the code, compiles it, ships the game build. The
difference is not the model — it's the **environment**: software installed, configured, licensed,
patched, and connected to the AI through MCP servers. Nobody sells that environment. System integrators
sell silicon. SaaS sells subscriptions to *their* computers. **We sell the configured machine + the
know-how, transferred to the buyer, forever.**

Proof it works, today: on Dec 3, 2026 our own superdawmcp harness drove Ableton Live on a workstation
and produced a complete, polished 128-bar psytrance track — instruments programmed, effects chained,
ported to REAPER and Ardour — then pushed the code to
[github.com/robertpelloni/superdawmcp](https://github.com/robertpelloni/superdawmcp). That is the demo.
It's real, it's ours, and it's the floor of what this machine does on day one.

## Tiers

| Tier | Price | What it is |
|---|---:|---|
| **THE ENVIRONMENT** (image-only) | $1,499 (Early Bird $999, first 100) | The complete software environment + AI/MCP harness as a supported installer/image for your own machine, remote install assist, 4 lessons, 1 yr updates. |
| **STUDIO** | $14,999 | 9950X3D / 128GB / RTX 5080 / 8TB flash workstation, full environment, 8 lessons, 1 yr Environment subscription. |
| **THE BEST COMPUTER** (flagship) | $40,000 | Threadripper PRO 9985WX 64-core / 256GB ECC / RTX 5090 / 16TB flash / RME audio, full environment + every add-in, 10 lessons incl. 2 studio sessions, 2 yrs subscription, priority line. |
| **BASILISK III APEX** | $49,999 | The flagship with one swap: **RTX PRO 6000 Blackwell 96GB** in place of the RTX 5090 — 70B-class local models and full video pipelines entirely in VRAM. Same everything else, numbered builder's plate. |
| **TAKE OVER THE WORLD KIT** | $69,999 (limit 10, numbered) | 9995WX 96-core / RTX PRO 6000 96GB / 512GB ECC / 24TB flash, dual 6K monitors, Push 3, white-glove delivery, 12 lessons, 3 yrs subscription, direct line to the builder. |

## The moat

1. **Original MCP/driver software** nobody else has productized (superdawmcp, TormentNexus/HyperNexus).
2. **The patch library** — every release improves the open-source suite in ways that compound.
3. **The curriculum and the human** — lessons are a product pillar; buyers keep every lesson's project files.
4. **Config-as-code** — every unit is reproducible from our repos, so support is debugging a known system.

The product is the environment, not the silicon: the image, patches, MCP wiring, and configuration are
versioned software that *updates*, on a modular WRX90 platform whose upgrade path is a slot, not a new
machine.

## This package

| File | What it is |
|---|---|
| [DESIGN.md](DESIGN.md) | The whole design — product, buyers, moat, tiers, curriculum, risks. |
| [PARTS.md](PARTS.md) | The decided BOM, exact SKUs, real Dec-3-2026 street prices, COGS math shown. |
| [BUILD.md](BUILD.md) | Assembly / imaging / QA pipeline, incl. §6 "Builder reality." |
| [SOFTWARE.md](SOFTWARE.md) | The environment catalog — exactly what ships in v1. |
| [SCHEMATICS.md](SCHEMATICS.md) | Hardware, pipeline, and software schematics (SVG + PNG in `schematics/`). |
| [CAMPAIGN.md](CAMPAIGN.md) | Crowdfunding campaign — copy, tiers, risks, FAQ. |
| [WEBSITE.md](WEBSITE.md) | Website copy and structure. |
| `renders/` | AI-generated concept renders of the decided configuration — disclosed as renders everywhere they appear. Photos of Unit 001 replace them the week the prototype is built. |
| `transcript-2026-12-03-phone.md` | Robert's Dec 3, 2026 phone recording — transcript + the design/development notes drawn from it. |

## Proof assets

- superdawmcp — https://github.com/robertpelloni/superdawmcp
- TormentNexus / HyperNexus
- bob's game
