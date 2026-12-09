# SOFTWARE.md — The Software Environment (the actual product)

*The hardware is the stage. This is the show. Everything below is v1 scope — a catalog with a boundary,
versioned and growing through the Environment subscription.*

---

## 1. OS strategy: dual-boot, argued

**Decision: tuned Windows 11 Pro (primary) + custom Linux ("BestOS" layer) — dual-boot, one machine.**

- **Windows side** exists because the professional creative world does: Ableton Live, the full Adobe
  suite, most VST plugins, most game engines' editor builds, RME's best drivers. Pretending otherwise
  would cripple the product for the exact buyers it targets. Our Windows is *tamed*: debloated via
  audited scripts, telemetry minimized, update rings controlled, a curated driver set, restore points +
  full image backup from day one.
- **Linux side ("BestOS")** is our custom layer on a stable base (Debian/Ubuntu LTS-class): the AI
  runtime lives here — local models, MCP servers as systemd services, TormentNexus orchestration,
  containers for every tool that behaves better containerized. This is where the machine is a *server-grade
  AI lab*: 256GB RAM + 5090/PRO 6000 running local inference with nobody's cloud involved.
- **One shared data volume** (exFAT/NTFS project pool) so a track started in Windows is visible to the
  Linux-side AI pipeline. Boot choice at startup; default Windows for creators, and the harness can
  wake the Linux side as a headless service host via WoL/VM passthrough roadmap (v2: GPU-passthrough VM
  so both run at once — designed, not promised for v1).

## 2. The preinstalled suite (v1 catalog)

### Music & audio
Ableton Live 12 Suite (licensed, flagship/Studio) · REAPER · Ardour · LMMS · Zrythm · Surge XT + Vital
+ Dexed (synths) · SuperCollider · Audacity (patched build, §4) · OBS Studio · full plugin starter
library (open-source VST3/CLAP set, pre-scanned so first launch is instant) · **superdawmcp wired to
all three DAWs**.

### Video & streaming
DaVinci Resolve (free edition; Studio key = add-on) · Kdenlive (patched) · Blender (see 3D) ·
OBS Studio (patched, scene collections prebuilt) · FFmpeg full build + our render presets · HandBrake ·
subtitle/caption pipeline (Whisper local) · screen-capture + instant-clip tooling.

### 3D, game dev & graphics
Blender (patched LTS) · Godot Engine · Unreal Engine (installer + account assist; license is Epic's) ·
Krita · GIMP (patched) · Inkscape · FreeCAD · OrcaSlicer for the buyer's printer.

### Coding & AI
VS Code + one batteries-included Neovim config · Git + GitHub CLI · Docker/Podman · Python/Node/Go/Rust
toolchains pinned · **local model runtime (Ollama + llama.cpp builds tuned for the GPU)** with a
curated model set pre-downloaded (a top open coding model, a top general model, an image model stack —
ComfyUI configured with working workflows) · Jupyter lab · TormentNexus/HyperNexus harness.

**Swappable local-model stack (founding spec, named explicitly):** the local models are not a fixed
install — they are a *stack the buyer swaps*. Giant open models of the **DeepSeek / GLM class** are
loaded onto the machine and **swapped in and out** as the work demands (and as the catalog updates),
running on the Linux side under the custom harness. Robert's framing: you buy the hardware, figure
out the software stack — *"some thing of Linux with some custom… harness. It's all custom at that
point, it's like hot rods."* Model-swapping is a first-class feature of the environment: pinned,
tested model builds in the update channel (§6), one-command swap, no re-configuration of the tools
that call them — the MCP layer points at whichever model is loaded.

*Source: founding recording — transcript-2026-12-03-phone.md, 00:18:31.*

### Office, knowledge & life
LibreOffice · Obsidian vault pre-structured · Thunderbird · password manager (Bitwarden) · backup
suite (restic) configured to the buyer's NAS/cloud or the archive drive · PDF toolchain.

*Every app: installed, licensed where commercial, first-run wizards completed, sane defaults set,
sample project loaded. The machine arrives mid-sentence, not blank.*

## 3. The AI harness + MCP catalog (the heart)

The harness (TormentNexus-based agent layer + the buyer's choice of frontier API keys and/or local
models) ships with these MCP servers **installed, configured, and smoke-tested**:

| MCP server | What the AI can suddenly *do* |
|---|---|
| **superdawmcp** (ours) | Drive Ableton / REAPER / Ardour: create tracks, load instruments, program patches, arrange, automate, render. Project files saved in the buyer's folders. |
| Filesystem + Git | Read/write/organize projects, version everything, never lose a take. |
| Browser / web | Research, fetch docs, operate web tools with the buyer watching. |
| Video pipeline (ours, FFmpeg-backed) | Cut, caption, color-preset, transcode, publish-ready exports. |
| Image generation (ComfyUI-backed) | Local image/video generation workflows, buyer's GPU, buyer's files. |
| Shell / build tools | Compile, test, package — code that actually runs. |
| Calendar / mail (buyer's accounts, opt-in) | The assistant layer, permissioned per-account. |
| Home/system control | Machine telemetry, render queue management, backup status. |

Rules baked into the harness config: **project files always land in buyer-owned folders** (never a
walled garden), destructive actions ask first, every AI session is logged to a local transcript the
buyer owns.

**Capability-awareness (the endgame behavior, designed into the harness):** the harness maintains a
live inventory of what this machine can actually do — every installed tool, every MCP server, every
loaded/swappable local model (§2) — and is allowed to *offer* work from that inventory proactively,
not just answer requests. Robert's founding example: *"Do you want me to turn this into a cinematic
retail quality video for you, sir?… because it knows that it has that ability to do it immediately
for free on the machine it's on."* An offer is only made when the capability is really installed and
smoke-tested — the honesty rule (DESIGN.md §10) applies to the AI's offers too. This is the behavior
the consolidated "best computer" endgame is built around (DESIGN.md §8A).

*Source: founding recording — transcript-2026-12-03-phone.md, 00:20:09–00:22:04.*

## 3A. The dedicated AI box (founding form factor — software side)

The founding recording describes a separable form factor for this same software: a **single-purpose,
compartmentalized AI unit** that sits apart from the buyer's primary machine. Jobs are *thrown at
it*; it runs them autonomously; heavy inference/render work never disturbs the primary machine; and
the unit is removable/returnable **as a whole** — unplug it, the primary machine is untouched; plug
it back, the lab is back. Software-wise it is this environment's Linux side (§1) standing alone: the
local-model stack (§2), the MCP servers (§3) exposed over the local network to the primary machine,
and the same golden-image/update mechanism (§6), so a returned unit is re-imaged to a known state.
Recorded here as founding vision / roadmap — it is **not a current tier and has no price** (product
framing: DESIGN.md §8A).

*Source: founding recording — transcript-2026-12-03-phone.md, 00:19:07.*

## 4. The custom-patches program — what "vastly improved" concretely means

We maintain a public patch tree. v1 patch themes (each patch: source published, GPL/AGPL-compliant):

- **Ardour/REAPER**: first-run templates + MCP-control gaps closed (the exact driver work already done
  in superdawmcp: real WriteMIDIClip semantics, session verification scripts).
- **Audacity/Kdenlive/OBS**: startup-to-productive defaults, our preset packs compiled in, telemetry
  off by default, export presets for the platforms buyers actually publish to.
- **Blender**: startup file with studio lighting/rig presets, render-farm-lite queue script for the
  local GPU.
- **Everywhere**: unified dark theme + font stack, unified shortcut cheat-sheet, unified project-folder
  convention (`~/Projects/<medium>/<name>/`) so the AI, the lessons, and the buyer all speak one layout.
- Patch cadence: monthly drop via the Environment subscription; every patch ships with a changelog and
  a one-command rollback.

## 5. "Keep your project files" — the promise, mechanized

Every creative tool is configured so its native project files (.als, .rpp, .blend, .kdenlive, .godot…)
save into the buyer's project pool, auto-versioned by the Git/backup layer. If the buyer cancels
everything, fires us, and never speaks to us again, **every project opens in the stock version of its
app**. No lock-in is a feature we advertise, because the moat is that they'll *want* to stay.

## 6. Update mechanism

Golden-image versioning: `bestos-image vX.Y` — config-as-code repo (BUILD.md) → monthly signed update
bundles (OS patches staged, app updates pinned & tested against the MCP smoke suite before release —
an update that breaks the AI's ability to drive the DAW never ships) → one-click apply with snapshot
rollback. Frontier-model API pointers and the local-model catalog refresh in the same channel.

## 7. Privacy posture (a selling point, stated plainly)

Local models for anything sensitive; cloud models only via the buyer's own keys, per-app opt-in;
telemetry minimized on both OS sides; the harness log lives on the machine. For the buyer demographic,
"your AI doesn't report home" is worth money — so we engineer it and say it.
