# SOFTWARE.md — The Software Environment (the actual product)

*The hardware is the stage. This is the show. Everything below is v1 scope for the OS/patch/update design — with a v2 software catalog (§2–§3) that has a boundary,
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

## 2. The preinstalled suite (catalog v2 — curated ultimate)

**The philosophy (Robert's decision, Dec 5, 2026): _Curated ultimate — best tool for every job, all
QA-tested. Coverage, not bloat._** For every job a creator might sit down to do, this catalog installs
the best-in-class tool, *plus* the alternatives professionals are loyal to in that category (there is
no single DAW, editor, or engine — so there are several, each the one its users swear by), *plus* the
best free/open-source runner-up where one genuinely exists. Duplicates with no loyalty or coverage
reason, abandonware, and count-padding are excluded on purpose.

**The QA rule:** a program only earns a row in the installed catalog if it can be smoke-tested on the
golden image and wired to the harness at some honest level (see the AI-wiring column). Tools that
can't be verified that way live in the **On-Demand Library (§2.31)** — the harness installs and
configures them on request — and they are **not** counted in the installed total.

**The principle, in one line:** *if a wealthy creator would expect it on the machine, it's on the
machine — installed, configured, sample project loaded, first-run wizards done.* The machine arrives
mid-sentence, not blank.

### The four license classes (buyer language, no fine print)

| Class | What it means for the buyer |
|---|---|
| **FREE/OSS** | Free or open-source. Fully installed and configured; nothing to buy, ever. |
| **INCLUDED LICENSE** | A commercial license whose price is already inside the tier price (see PARTS.md). Ours to sort, yours to keep. |
| **PREINSTALLED — buyer license** | The program is installed and first-run ready; *you* activate it with *your own* license or account. Your license, your account, no lock-in — exactly how you'd own it anyway, minus the weekend of installing it. |
| **TRIAL/DEMO** | The vendor's full evaluation, installed and configured; you register only if you keep it. |

### The AI-wiring column (honest levels, nothing inflated)

- **NATIVE/OUR MCP** — our own MCP server drives it live (superdawmcp class).
- **MCP-AVAILABLE** — a real MCP server for it exists and is installed/configured (§3).
- **AUTOMATION** — the harness drives it through its scripting/API/OSC/MIDI/CLI surface.
- **FILE-LEVEL** — the harness works its native project files (creates, edits, converts, renders around it).
- **NONE-YET** — installed for the human; harness wiring is roadmap. *By the QA rule, NONE-YET tools
  appear only in the On-Demand Library (§2.31), never in the installed count.*

**Catalog v2 count: 250 installed programs across 28 categories, 132 of them wired at
MCP or automation level — plus a plugin & instrument library of 103 (§2.29, counted separately), a
swappable local model stack of 18 weight sets (§2.30, counted separately), and 12 on-demand
titles (§2.31, not counted). MCP servers: 28 (§3).**

### 2.1 DAWs & music production

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Ableton Live 12 Suite | Win | INCLUDED LICENSE | License included in tier price (PARTS.md); superdawmcp-wired | NATIVE/OUR MCP |
| REAPER | Win/Linux | TRIAL/DEMO | Full evaluation installed; superdawmcp-wired — buyer registers ($60-class license) | NATIVE/OUR MCP |
| Ardour | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | NATIVE/OUR MCP |
| Bitwig Studio | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| FL Studio | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Steinberg Cubase Pro | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Avid Pro Tools | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| PreSonus Studio One Pro | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Reason | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Harrison Mixbus | Win/Linux | TRIAL/DEMO | Full evaluation installed & configured — buyer registers to keep | FILE-LEVEL |
| Tracktion Waveform Free | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| LMMS | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| Zrythm | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |

### 2.2 DJ & live performance

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Mixxx | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Serato DJ Pro | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Native Instruments Traktor Pro | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Pioneer rekordbox | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| VirtualDJ | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Resolume Avenue | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Derivative TouchDesigner | Win | PREINSTALLED — buyer license | Free non-commercial build installed & configured; buyer licenses commercial use | AUTOMATION |
| Ableton Live (live rig role) | Win | INCLUDED LICENSE | Same included Suite license as §2.1, configured as the live-performance rig — counted once, in §2.1 | NATIVE/OUR MCP |

### 2.3 Audio editing, restoration & utilities

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Audacity (patched build, §4) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| ocenaudio | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| Sonic Visualiser | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| Spek | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| Friture | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| SoX | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| iZotope RX (Standard/Advanced per buyer) | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Adobe Audition | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Steinberg SpectraLayers | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Steinberg WaveLab Pro | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| MAGIX Sound Forge Pro | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Celemony Melodyne | Win | PREINSTALLED — buyer license | Installed & configured; ARA integration wired into the DAWs | AUTOMATION |
| Sonarworks SoundID Reference | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |

### 2.4 Video editing & color

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| DaVinci Resolve (free edition) | Win/Linux | FREE/OSS | Installed & configured; Studio activation key is a documented add-on (buyer/tier option) | AUTOMATION |
| Kdenlive (patched, §4) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| Shotcut | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| OpenShot | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| Adobe Premiere Pro | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Avid Media Composer | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| MAGIX Vegas Pro | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Lightworks | Win/Linux | FREE/OSS | Free tier installed & configured; buyer upgrades for full export set | FILE-LEVEL |
| CapCut Desktop | Win | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |

### 2.5 Motion graphics, VFX & compositing

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Adobe After Effects | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Adobe Character Animator | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Adobe Animate | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Toon Boom Harmony | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Blackmagic Fusion Studio | Win/Linux | PREINSTALLED — buyer license | Installed; activates with the Resolve Studio add-on key | AUTOMATION |
| Foundry Nuke | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Natron | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Cavalry | Win | FREE/OSS | Free build installed & configured; buyer licenses Pro | FILE-LEVEL |
| Boris FX Mocha Pro | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |

### 2.6 Streaming & recording

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| OBS Studio (patched, §4) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | MCP-AVAILABLE |
| Streamlabs Desktop | Win | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| vMix | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Telestream Wirecast | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| XSplit Broadcaster | Win | TRIAL/DEMO | Full evaluation installed & configured — buyer registers to keep | FILE-LEVEL |
| FFmpeg (full build + our render presets) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| HandBrake | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Shutter Encoder | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |

### 2.7 Image generation & AI media

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| ComfyUI | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | MCP-AVAILABLE |
| Stable Diffusion WebUI Forge | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| InvokeAI | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Fooocus | Win | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| Upscayl | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| chaiNNer | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| Topaz Video AI | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| faster-whisper (Whisper, local) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Piper TTS | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| F5-TTS | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Demucs (stem separation) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| ACE-Step (local music generation) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Meta Audiocraft / MusicGen (local) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Stable Audio Tools (local) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |

### 2.8 Photography & photo editing

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Adobe Lightroom Classic | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Adobe Photoshop | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Capture One | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| DxO PhotoLab | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| ON1 Photo RAW | Win | TRIAL/DEMO | Full evaluation installed & configured — buyer registers to keep | FILE-LEVEL |
| darktable | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| RawTherapee | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| digiKam | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| XnView MP | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |

### 2.9 Illustration, painting & vector

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Krita | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| GIMP (patched, §4) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Inkscape | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Affinity by Canva (Photo / Designer / Publisher, unified) | Win | FREE/OSS | Free build installed & configured; buyer signs in for Canva-linked features | FILE-LEVEL |
| Adobe Illustrator | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Clip Studio Paint | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| CorelDRAW Graphics Suite | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Figma (desktop app) | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| MyPaint | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| MediBang Paint | Win | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |

### 2.10 3D modeling & animation

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Blender (patched LTS, §4) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | MCP-AVAILABLE |
| SideFX Houdini | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Maxon Cinema 4D | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Autodesk Maya | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Autodesk 3ds Max | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Maxon ZBrush | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Adobe Substance 3D Painter | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Adobe Substance 3D Designer | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Marvelous Designer | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Cascadeur | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Meshroom (photogrammetry) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |

### 2.11 CAD & 3D printing

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| FreeCAD | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Rhino 3D | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Autodesk Fusion | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| SolidWorks | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| OpenSCAD | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| KiCad (electronics CAD) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| OrcaSlicer | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Bambu Studio | Win | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| PrusaSlicer | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| UltiMaker Cura | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |

### 2.12 Game engines & game-dev tools

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Godot Engine | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | MCP-AVAILABLE |
| Unreal Engine 5 | Win/Linux | PREINSTALLED — buyer license | Installed via Epic launcher; Epic's license (free until revenue threshold) is the buyer's | AUTOMATION |
| Unity | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| GameMaker | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Enterbrain RPG Maker MZ | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Defold | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| Ren'Py | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Twine | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| Tiled (map editor) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| LDtk (level editor) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |

### 2.13 Game audio & media middleware

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Audiokinetic Wwise | Win | PREINSTALLED — buyer license | Installed; Audiokinetic's license (free indie tier) is the buyer's | FILE-LEVEL |
| FMOD Studio | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| SpeedTree | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| PopcornFX Studio | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |

### 2.14 Coding — IDEs & editors

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Visual Studio Code | Win/Linux | FREE/OSS | Installed with the house extension pack; MCP client/host for the harness | MCP-AVAILABLE |
| Microsoft Visual Studio 2022 Community | Win | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| JetBrains IntelliJ IDEA | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| JetBrains PyCharm | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Cursor | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer signs in with their own account | AUTOMATION |
| Windsurf | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer signs in with their own account | AUTOMATION |
| Zed | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| Neovim (house config) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| GNU Emacs | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Sublime Text | Win/Linux | TRIAL/DEMO | Full evaluation installed & configured — buyer registers to keep | FILE-LEVEL |
| Android Studio | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |

### 2.15 Languages, SDKs & toolchains

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Python 3 + uv | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Node.js LTS + pnpm | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Go | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Rust (rustup + cargo) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Eclipse Temurin JDK (Java) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| .NET SDK | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| LLVM / Clang | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Ruby | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| PHP | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |

### 2.16 DevOps, containers & virtualization

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Docker Desktop | Win | PREINSTALLED — buyer license | Installed; Docker's license terms for the buyer's org size are the buyer's | AUTOMATION |
| Podman | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| WSL 2 (Windows Subsystem for Linux) | Win | INCLUDED LICENSE | Windows feature, enabled & configured — part of the included Windows 11 Pro | AUTOMATION |
| Oracle VirtualBox | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| VMware Workstation Pro | Win/Linux | FREE/OSS | Free for all users since 2024 — installed & configured | AUTOMATION |
| QEMU | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| kubectl + kind (local Kubernetes) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| HashiCorp Terraform | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Ansible | Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Git | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| GitHub CLI (gh) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |

### 2.17 Local AI runtimes & model management

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Ollama | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | MCP-AVAILABLE |
| llama.cpp (GPU-tuned builds) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| LM Studio | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| vLLM | Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Text Generation WebUI (oobabooga) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Open WebUI | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| GPT4All | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| AnythingLLM | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Hugging Face CLI + hub cache | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |

### 2.18 Office & productivity

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Microsoft 365 (Word / Excel / PowerPoint / Outlook) | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| LibreOffice | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| ONLYOFFICE Desktop | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| Notion (desktop app) | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer signs in with their own account | FILE-LEVEL |
| Adobe Acrobat Pro | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| PDFgear | Win | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |

### 2.19 Writing & publishing

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Scrivener | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Atticus | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Adobe InDesign | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| QuarkXPress | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Pandoc | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| TeX Live (LaTeX) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Typst | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Grammarly (desktop app) | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer signs in with their own account | FILE-LEVEL |

### 2.20 Knowledge, notes & research

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Obsidian (pre-structured vault) | Win/Linux | FREE/OSS | Free for personal use; buyer's commercial license if their use requires it | AUTOMATION |
| Logseq | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| Joplin | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Zotero | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Anki | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Calibre | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |

### 2.21 Communication

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Mozilla Thunderbird | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| Discord (desktop app) | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer signs in with their own account | FILE-LEVEL |
| Slack (desktop app) | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer signs in with their own account | FILE-LEVEL |
| Zoom Workplace | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer signs in with their own account | FILE-LEVEL |
| Microsoft Teams | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer signs in with their own account | FILE-LEVEL |
| Telegram Desktop | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| Signal Desktop | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| Element (Matrix client) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |

### 2.22 Finance & business operations

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Intuit QuickBooks Desktop | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| GnuCash | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| TurboTax (current tax year) | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| ERPNext (self-hosted, local) | Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Odoo Community (self-hosted, local) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Invoice Ninja (self-hosted, local) | Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |

### 2.23 Browsers & web tools

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Google Chrome | Win/Linux | PREINSTALLED — buyer license | Installed; buyer signs in with their own Google account | MCP-AVAILABLE |
| Mozilla Firefox | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | MCP-AVAILABLE |
| Brave | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| Microsoft Edge | Win | INCLUDED LICENSE | Ships with the included Windows 11 Pro; tamed per §1 | FILE-LEVEL |
| Postman | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer signs in; Newman CLI wired for automation | AUTOMATION |
| Insomnia | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| FileZilla | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| WinSCP | Win | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |

### 2.24 Media playback & organization

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| VLC media player | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| mpv | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Jellyfin (local media server) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Plex Media Server | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Kodi | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| foobar2000 | Win | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| MusicBee | Win | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| MediaMonkey | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| beets (music library manager) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |

### 2.25 System utilities, backup, security & privacy

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Bitwarden | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| KeePassXC | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| VeraCrypt | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| restic (backup, configured day one) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Syncthing | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Rclone | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Macrium Reflect | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| 7-Zip | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| voidtools Everything | Win | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| Microsoft PowerToys | Win | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| WizTree | Win | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| Malwarebytes | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |

### 2.26 Accessibility

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| NVDA (screen reader) | Win | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| JAWS | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Microsoft Narrator | Win | INCLUDED LICENSE | Built into the included Windows 11 Pro; configured, not a separate install | FILE-LEVEL |
| Nuance Dragon Professional (dictation) | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |
| Dolphin SuperNova (magnifier / speech) | Win | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | FILE-LEVEL |

### 2.27 Emulators & rhythm games

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| StepMania | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| ITGmania | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| Etterna | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| osu! | Win | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| Clone Hero | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| RetroArch | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Dolphin (GameCube / Wii emulator) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| PCSX2 (PlayStation 2 emulator) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| RPCS3 (PlayStation 3 emulator) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| PPSSPP (PSP emulator) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |

### 2.28 Education & reference (preloaded, offline-capable)

| Program | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Kiwix (offline Wikipedia & reference library) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Kolibri (offline Khan Academy & courses) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Stellarium | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| GoldenDict-ng (dictionaries) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |
| GeoGebra | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | FILE-LEVEL |

### 2.29 Plugin & instrument library (counted separately from the installed total)

Plugins live inside the DAWs and editors above; they are a library, not separate programs, so they
are counted separately — and the library is deep on purpose: the *sound* of the machine is half the
product. AI wiring for plugins means the harness can load, tweak and automate them inside the DAW
(via superdawmcp / DAW automation) — stated once here instead of repeated per row.

**Synths & instruments**

| Plugin | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Surge XT | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Vital | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Dexed | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Odin 2 | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| u-he TyrellN6 | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| u-he Zebralette | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| u-he Podolski | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| u-he Triple Cheese | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| u-he Beatzille | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Helm | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Cardinal (VCV-style modular, standalone + plugin) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Xfer Serum 2 | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Spectrasonics Omnisphere | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Spectrasonics Keyscape | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Spectrasonics Trilian | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Arturia V Collection | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Arturia Pigments | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Native Instruments Massive X | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Native Instruments Reaktor | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Native Instruments Battery 4 | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Korg Collection | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Roland Cloud instruments (buyer membership) | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Cherry Audio Voltage Modular | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| TAL-U-NO-LX | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| TAL-BassLine-101 | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Full Bucket FB-3100 / Tricent mk III (free Korg emulations) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Martin Lüders PG-8X (free JX-8P emulation) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |

**Samplers, libraries & drums**

| Plugin | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Native Instruments Kontakt (full) | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Native Instruments Kontakt Player | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Native Instruments Komplete library set (buyer tier) | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Steinberg HALion Sonic | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Decent Sampler | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Spitfire LABS | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Spitfire BBC Symphony Orchestra Discover | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Orchestral Tools SINE Player | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| UVI Workstation | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| TX16Wx Software Sampler | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Toontrack Superior Drummer 3 | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Toontrack EZdrummer 3 | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| XLN Addictive Drums 2 | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Steven Slate Drums 5 | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| ML Drums (free tier) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Sitala (drum sampler) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Grace (sampler) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Plogue sforzando (SFZ player) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Shortcircuit 2 (legacy sampler, archived build) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |

**Effects — mixing & mastering**

| Plugin | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| FabFilter Pro-Q 4 | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| FabFilter Pro-C 2 | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| FabFilter Pro-L 2 | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| FabFilter Saturn 2 | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| iZotope Ozone | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| iZotope Neutron | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| TDR Nova | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| TDR Kotelnikov | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| TDR VOS SlickEQ | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Klanghelm MJUC jr. | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Klanghelm IVGI | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| MeldaProduction MFreeFXBundle | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Blue Cat's Freeware Pack | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Tokyo Dawn Labs TDR Limiter No6 GE (trial tier) | Win/Linux | TRIAL/DEMO | Full evaluation installed & configured — buyer registers to keep | AUTOMATION |
| Voxengo SPAN | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Voxengo MSED | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Voxengo Stereo Touch | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Youlean Loudness Meter 2 (free tier) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Sonible smart:limit (trial tier) | Win/Linux | TRIAL/DEMO | Full evaluation installed & configured — buyer registers to keep | AUTOMATION |
| Waves CLA MixHub (buyer license) | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |

**Effects — creative, reverb, delay & modulation**

| Plugin | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Valhalla Supermassive | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Valhalla Freq Echo | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Glitchmachines Fracture XT | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Freakshow Industries Dumpster Fire | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Valhalla Space Modulator | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Valhalla Delay | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Valhalla VintageVerb | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Soundtoys EchoBoy | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Soundtoys Decapitator | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Soundtoys Little Plate | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| TAL-Chorus-LX | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| TAL-Reverb-4 | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Dragonfly Reverb | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| OrilRiver | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| CHOW Tape Model | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| CHOW Kick | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Airwindows (full collection, incl. Console & ToTape) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Cableguys ShaperBox (trial tier) | Win/Linux | TRIAL/DEMO | Full evaluation installed & configured — buyer registers to keep | AUTOMATION |
| Output Portal | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Output Thermal | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Baby Audio Comeback Kid | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Goodhertz Wow Control (buyer license) | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Aberrant DSP SketchCassette II | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |

**Vocal, guitar & utility plugins**

| Plugin | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| Antares Auto-Tune Pro | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Auburn Sounds Graillon (free tier) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Soundtoys Little AlterBoy (trial tier) | Win/Linux | TRIAL/DEMO | Full evaluation installed & configured — buyer registers to keep | AUTOMATION |
| iZotope Nectar | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Waves Tune Real-Time | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Neural DSP Archetype (buyer flavor) | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| IK Multimedia AmpliTube 5 (free tier included) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Native Instruments Guitar Rig 7 (buyer license) | Win/Linux | PREINSTALLED — buyer license | Installed, first-run ready — buyer activates with their own license/account | AUTOMATION |
| Tonex (free tier) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| ML Sound Labs Amped Roots (free) | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| LePou / Ignite Amps freeware set | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Voxengo Boogex | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Nembrini Audio freeware set | Win/Linux | FREE/OSS | Installed & configured; sample project loaded | AUTOMATION |
| Klanghelm SDRR (trial tier) | Win/Linux | TRIAL/DEMO | Full evaluation installed & configured — buyer registers to keep | AUTOMATION |

### 2.30 Local model stack (counted separately — the swappable weights)

The weights the runtimes in §2.17 load and swap. Pre-downloaded (no first-night 400GB download),
pinned to tested builds, refreshed through the update channel (§6). Each model's own license terms
travel with it and are the buyer's, exactly as if they'd downloaded it themselves.

| Model / weight set | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| FLUX.1 [dev] — image generation weights | Win/Linux | FREE/OSS | Open weights, pre-downloaded into ComfyUI; license terms are the model's own | AUTOMATION |
| Stable Diffusion XL 1.0 + Turbo — image weights | Win/Linux | FREE/OSS | Open weights, pre-downloaded; license terms are the model's own | AUTOMATION |
| Stable Diffusion 3.5 Large — image weights | Win/Linux | FREE/OSS | Pre-downloaded; Stability community license terms apply | AUTOMATION |
| Qwen-Image — image weights | Win/Linux | FREE/OSS | Open weights, pre-downloaded | AUTOMATION |
| Wan 2.x — video generation weights | Win/Linux | FREE/OSS | Open weights, pre-downloaded into ComfyUI video workflows | AUTOMATION |
| HunyuanVideo — video weights | Win/Linux | FREE/OSS | Open weights, pre-downloaded | AUTOMATION |
| LTX-Video — fast video weights | Win/Linux | FREE/OSS | Open weights, pre-downloaded | AUTOMATION |
| ControlNet set (SDXL / FLUX) — guided generation | Win/Linux | FREE/OSS | Open weights, pre-downloaded & workflow-tested | AUTOMATION |
| IP-Adapter set — reference-image conditioning | Win/Linux | FREE/OSS | Open weights, pre-downloaded | AUTOMATION |
| SAM 2 — segmentation weights | Win/Linux | FREE/OSS | Open weights, pre-downloaded | AUTOMATION |
| Depth Anything V2 — depth estimation | Win/Linux | FREE/OSS | Open weights, pre-downloaded | AUTOMATION |
| RealESRGAN + SUPIR — upscaling weights | Win/Linux | FREE/OSS | Open weights, pre-downloaded into chaiNNer/Upscayl chains | AUTOMATION |
| CodeFormer + GFPGAN — face restoration weights | Win/Linux | FREE/OSS | Open weights, pre-downloaded | AUTOMATION |
| Whisper large-v3 — transcription weights | Win/Linux | FREE/OSS | Open weights, pre-downloaded for faster-whisper | AUTOMATION |
| Kokoro — TTS voices/weights | Win/Linux | FREE/OSS | Open weights, pre-downloaded | AUTOMATION |
| HTDemucs — stem-separation weights | Win/Linux | FREE/OSS | Open weights, pre-downloaded for Demucs | AUTOMATION |
| Stable Audio Open — sound/music weights | Win/Linux | FREE/OSS | Open weights, pre-downloaded; Stability terms apply | AUTOMATION |
| DeepSeek / GLM / Qwen / Llama-class LLM weights (curated set) | Win/Linux | FREE/OSS | The swappable LLM stack of §2.17 — pinned, tested builds via Ollama/llama.cpp; each model's license is its own | AUTOMATION |

**Swappable local-model stack (founding spec, named explicitly):** the local models are not a fixed
install — they are a *stack the buyer swaps*. Giant open models of the **DeepSeek / GLM class** are
loaded onto the machine and **swapped in and out** as the work demands (and as the catalog updates),
running on the Linux side under the custom harness. Robert's framing: you buy the hardware, figure
out the software stack — *"some thing of Linux with some custom… harness. It's all custom at that
point, it's like hot rods."* Model-swapping is a first-class feature of the environment: pinned,
tested model builds in the update channel (§6), one-command swap, no re-configuration of the tools
that call them — the MCP layer points at whichever model is loaded.

*Source: founding recording — transcript-2026-12-03-phone.md, 00:18:31.*

### 2.31 On-Demand Library (NOT counted in the installed total)

Real, wanted, and deliberately *not* preinstalled: bundles and niche tools that can't be honestly
smoke-tested and wired on the golden image for every buyer, or that only make sense with the buyer's
own hardware/accounts. Ask, and the harness installs and configures them — that service is part of
the product; their absence from the count is the honesty rule working as intended.

| Title | Platform | License class | Included how | AI wiring |
|---|---|---|---|---|
| FabFilter Total Bundle (beyond the Pro-Q/C/L/Saturn set) | Win | PREINSTALLED — buyer license | Harness installs & configures on request — buyer license | NONE-YET |
| Waves Mercury bundle | Win | PREINSTALLED — buyer license | Harness installs & configures on request — buyer license | NONE-YET |
| Universal Audio UAD Ultimate | Win | PREINSTALLED — buyer license | Harness installs & configures on request — buyer license + UAD hardware | NONE-YET |
| Boris FX Continuum | Win | PREINSTALLED — buyer license | Harness installs & configures on request — buyer license | NONE-YET |
| Maxon Red Giant Complete | Win | PREINSTALLED — buyer license | Harness installs & configures on request — buyer license | NONE-YET |
| Topaz Gigapixel | Win | PREINSTALLED — buyer license | Harness installs & configures on request — buyer license | NONE-YET |
| NUGEN Audio mastering suite | Win | PREINSTALLED — buyer license | Harness installs & configures on request — buyer license | NONE-YET |
| Adobe Substance 3D Modeler | Win | PREINSTALLED — buyer license | Harness installs & configures on request — buyer license | NONE-YET |
| Splice desktop (sample subscription) | Win | PREINSTALLED — buyer license | Harness installs & configures on request — buyer account | NONE-YET |
| Output Arcade | Win | PREINSTALLED — buyer license | Harness installs & configures on request — buyer account | NONE-YET |
| DaVinci Resolve Studio activation | Win/Linux | PREINSTALLED — buyer license | Documented add-on: the installed Resolve (§2.4) unlocks with the Studio key | FILE-LEVEL |
| Pro Tools Ultimate tier upgrade | Win | PREINSTALLED — buyer license | Harness installs & configures on request — buyer license | NONE-YET |

## 3. The AI harness + MCP catalog (the heart)

The harness (TormentNexus-based agent layer + the buyer's choice of frontier API keys and/or local
models) ships with these MCP servers **installed, configured, and smoke-tested**. Status is stated
honestly per row: **OURS** (we built it), **UPSTREAM** (a real third-party/official server, installed
and configured by us), **PLANNED** (the API surface is real and the wiring is on the roadmap — not
counted as working until it passes the same smoke test as the rest).

| MCP server | Status | What the AI can suddenly *do* |
|---|---|---|
| **superdawmcp** (ours) | OURS | Drive Ableton / REAPER / Ardour: create tracks, load instruments, program patches, arrange, automate, render. Project files saved in the buyer's folders. |
| Filesystem + Git | UPSTREAM | Read/write/organize projects, version everything, never lose a take. |
| Browser / web | UPSTREAM | Research, fetch docs, operate web tools with the buyer watching. |
| Video pipeline (ours, FFmpeg-backed) | OURS | Cut, caption, color-preset, transcode, publish-ready exports. |
| Image generation (ComfyUI-backed) | OURS | Local image/video generation workflows, buyer's GPU, buyer's files. |
| Shell / build tools | UPSTREAM | Compile, test, package — code that actually runs. |
| Calendar / mail (buyer's accounts, opt-in) | UPSTREAM | The assistant layer, permissioned per-account. |
| Home/system control | OURS | Machine telemetry, render queue management, backup status. |
| Blender MCP | UPSTREAM | Drive Blender scenes, objects, materials and renders from the harness. |
| Godot MCP | UPSTREAM | Inspect and edit Godot scenes/scripts; run the project from the harness. |
| ComfyUI MCP | UPSTREAM | Queue, parameterize and collect ComfyUI workflows beyond our own wrapper. |
| OBS control (obs-websocket MCP) | UPSTREAM | Scenes, sources, recording/streaming start-stop from the harness. |
| Unreal Engine MCP (Epic, experimental) | UPSTREAM | Editor automation inside Unreal Engine 5. |
| Unity MCP | UPSTREAM | Editor/scene automation inside Unity. |
| Figma MCP (official) | UPSTREAM | Read design files and pull design context into builds. |
| GitHub MCP (official) | UPSTREAM | Repos, issues and PRs as harness tools. |
| Docker MCP | UPSTREAM | Container lifecycle for the dev/AI stacks in §2.16–2.17. |
| SQLite / database MCP | UPSTREAM | Query and maintain the local databases the environment keeps. |
| Web search / fetch MCP | UPSTREAM | Search + page fetch as discrete, logged tools. |
| Memory / knowledge-graph MCP | UPSTREAM | Persistent local memory the harness can read/write across sessions. |
| Home Assistant MCP | UPSTREAM | Household devices join the same permissioned assistant layer. |
| MIDI / OSC bridge (ours) | OURS | Generic MIDI/OSC control surface for instruments, live rigs and any app that speaks OSC. |
| Office / docs bridge (ours, LibreOffice-backed) | OURS | Document conversion, mail-merge, spreadsheet transforms via headless LibreOffice. |
| Media library (Jellyfin / Plex) | PLANNED | Browse, queue and transcode the buyer's own media library. |
| 3D-print / slicer control (OctoPrint / Moonraker APIs) | PLANNED | Send prints, watch jobs, report completion — slicer profiles stay in §2.11. |
| FreeCAD MCP | UPSTREAM | Parametric CAD edits and exports from the harness. |
| Photo library / DAM bridge | PLANNED | digiKam/XnView library search and export for photo workflows. |
| DAW deep control — REAPER/Ardour OSC surfaces | OURS | The OSC half of superdawmcp: mixer, transport and plugin-parameter control beyond clip/session work. |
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
