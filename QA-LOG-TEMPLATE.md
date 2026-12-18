# QA-GATE REHEARSAL LOG — template

> Fill this during a §4A.1 run. Do not improvise the protocol. If any required field cannot be
> filled, that is a FAIL (documented failure > unpublished pass).
> When complete, this file (plus the screen recording) becomes the proof asset. Publish only on
> Robert's explicit go.

## Header (fill BEFORE imaging)

| Field | Value |
|---|---|
| Run date (local, America/Detroit) | |
| Operator | |
| Protocol version | BUILD.md §4A.1 FROZEN 2026-12-10 |
| Spare NVMe model | |
| Spare NVMe serial | |
| Spare confirmed blank? (Y/N + how verified) | |
| Golden image file | |
| Golden image hash (checksum) | |
| Hash matches build manifest? (Y/N) | |
| Catalog v2 marker (250/28/103/18/28) | |
| Versions pinned / auto-updates OFF? (Y/N) | |
| Screen recording filename | |

Hard rule: restore **only** to the spare above. Never image pink's working drives (C/D/F/G/I/J/K/L/M/N).

## Artifact-validity checks (must pass BEFORE the four tasks)

| # | Check | Result | Notes |
|---|---|---|---|
| A1 | Image hash recorded + matches manifest | | |
| A2 | Catalog v2 marker present | | |
| A3 | Versions pinned; auto-updates OFF | | |
| A4 | Harness/MCP smoke-check: one trivial tool call succeeds | | |

## Four unattended tasks

| # | Task | Pass/Fail | Duration | Artifact path | Notes |
|---|---|---|---|---|---|
| 1 | DAW track via superdawmcp (32-bar, instruments + FX, render WAV, loudness/silence checks) | | | WAV: | |
| 2 | Captioned video (30s cut from sample footage, video MCP + FFmpeg) | | | video: | |
| 3 | Image (ComfyUI generation completes) | | | image: | |
| 4 | Game scene (Godot hello-world compiles and runs) | | | scene: | |

## Reboot gate

| Check | Result | Notes |
|---|---|---|
| Rebooted clean | | |
| Harness smoke-check after reboot | | |
| Task 1 re-run after reboot | | |
| Task 3 re-run after reboot | | |

> A pass that does not survive reboot is a FAIL.

## Environment snapshot

| Component | Version |
|---|---|
| OS (Windows side) | |
| OS (Linux side) | |
| NVIDIA driver | |
| Harness / superdawmcp | |
| HyperNexus / MCP servers | |
| Audio driver stack | |

## Verdict

- [ ] `GOLDEN IMAGE LOCKED` — image hash: _______________ date: ___________
- [ ] FAILURE REPORT — what broke:

```
(failure details)
```

## Publish checklist (Robert's go required)

- [ ] Recording uploaded to sales pages
- [ ] Timestamped QA log published alongside
- [ ] Internal docs updated (VERSION.md → 1.0.0 only after LOCKED + published)
