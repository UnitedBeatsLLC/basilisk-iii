# GOLDEN-IMAGE.md — versioning & lockfile schema (IDEAS #2)

Status: **spec only** (Tier 3 keep-warm). Nothing here is implemented or shipped until the
QA-gate rehearsal produces a LOCKED golden image (BUILD.md §4A.1). Internal doc. Not customer-facing.

## Why

The product is the *environment*, not the silicon. The environment only updates if it is a
**versioned artifact** with a reproducible manifest. Without this, "1 yr updates" and "buyers are
switched to the new update" (DESIGN.md founding vision) are hand-waves.

## Version string

Mirrors `VERSION.md` discipline — one canonical string, never hardcoded elsewhere.

```
IMAGE_VERSION=<semver>          e.g. 1.0.0
IMAGE_DATE=<yyyy-MM-dd>
IMAGE_HASH=<sha256 of the packed image>
```

- `1.0.0` = first golden image that passed §4A.1 and is **LOCKED**.
- Patch (`1.0.x`) = same catalog + drivers, config/bugfix only. Re-run the gate on the affected
  task(s) plus reboot check; full 4-task rehearsal optional but recommended.
- Minor (`1.x.0`) = catalog or MCP-server set changes. Full 4-task rehearsal required.
- Major (`x.0.0`) = OS/driver/harness generation change. Full rehearsal + fresh proof asset.

The image version is **independent** of the sales-page version (`VERSION.md` 0.9.x / 1.0.0).
Sales 1.0.0 may ship before or with image 1.0.0; keep them linked in the QA log, not conflated.

## Lockfile — `image.lock.json`

One file, committed in the repo at the LOCKED line. Every field is required at LOCK time.

```json
{
  "schema": 1,
  "image_version": "1.0.0",
  "image_date": "2026-12-XX",
  "image_hash": "sha256:...",
  "catalog": {
    "marker": "catalog-v2",
    "source_commit": "1b43e86",
    "programs": 250,
    "categories": 28,
    "plugins": 103,
    "model_sets": 18,
    "mcp_servers": 28
  },
  "os": {
    "windows": { "build": "...", "edition": "..." },
    "linux":   { "distro": "...", "kernel": "..." }
  },
  "drivers": {
    "nvidia": "...",
    "audio": "...",
    "chipset": "..."
  },
  "harness": {
    "superdawmcp": "...",
    "hypernexus": "...",
    "mcp_wiring_hash": "sha256:..."
  },
  "models": [
    { "id": "...", "source": "...", "sha256": "...", "size_bytes": 0 }
  ],
  "updates": {
    "auto_updates": "OFF",
    "pin_policy": "exactly-this-lockfile"
  },
  "qa": {
    "protocol": "BUILD.md §4A.1 FROZEN 2026-12-10",
    "log_file": "QA-LOG-<date>.md",
    "locked_line": "GOLDEN IMAGE LOCKED"
  }
}
```

## Rules

1. **A golden image without a matching `image.lock.json` is not LOCKED.** The LOCKED line in the
   QA log must quote `image_hash` and `image_version` that match the lockfile.
2. Auto-updates stay **OFF** on every shipped unit. The lockfile is the pin.
3. Any change to a lockfile field is a new `IMAGE_VERSION` and re-opens the gate
   (BUILD.md §4A.1: "Any later change re-runs the gate").
4. Buyers receive updates as **image deltas** identified by lockfile diff, not as free-floating
   package updates. The subscription is to the artifact.
5. Secrets, keys, and per-unit identity (hostname, buyer name, license activations) are **never**
   in the lockfile and never in the golden image — they are applied post-restore as a per-unit
   overlay step.

## Per-unit overlay (not in the image)

Applied after restore, before hand-off:

- Hostname / registered owner
- Buyer license activations (Ableton etc. — manufacturer warranties registered to buyer)
- WiFi/network profile if provided
- Builder's plate / unit serial (DESIGN.md §10 — easter egg stays private)

## Relationship to existing docs

| Doc | Role |
|---|---|
| `VERSION.md` | sales/repo version string |
| `BUILD.md` §4A.1 | how the image is proven |
| `QA-LOG-TEMPLATE.md` | the run record; quotes `image_hash` |
| `SOFTWARE.md` catalog v2 | what the catalog marker pins |
| This file | the artifact contract for updates |

## Open items (blocked on the rehearsal)

- [ ] Generate `image.lock.json` at first LOCKED run (fill real driver/OS/harness versions)
- [ ] Decide hash tool + hash the packed image file
- [ ] Decide delta format for updates (after first real update need)
- [ ] Wire lockfile diff into the lessons/support runbook

*Do not ship, publish, or advertise this schema until Robert approves it as product surface.*
