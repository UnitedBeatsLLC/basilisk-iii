# HANDOFF.md — resumption state

Updated each time the autonomous loop pass concludes or context is tight.

## Last pass
- **When:** 2026-12-10 (loop job `4b024fe9`, first tick — `/loop 29m` rounded to `*/30 * * * *`).
- **Who:** Bobbi (MiMo Desktop session `ses_ffe5d9f0f599bffe5PMlbIIEwQ`).
- **Repo:** committing `0.9.1` (wave1-honest-copy). Submodule gitlink repaired earlier this session.

## What this pass actually shipped
1. Governance docs bootstrapped (VERSION/VISION/ROADMAP/TODO/DEPLOY/HANDOFF/IDEAS/CHANGELOG/MEMORY).
2. Multi-model consensus pulled from Muse sidechat `607deed8` (Gemini + ChatGPT + Muse synthesis).
3. **CAMPAIGN fallback language live on all 6 surfaces** — Christmas wording out, "built to order · est. 3–4 weeks from deposit · every unit passes the QA gate" in. Residue cleaned (`$50k halo`, `pledge becomes`). Verified from both the Hetzner box and pink. Backups at `index.html.bak-pre-fallback-20261210-233910` on each static path + WP content backup.
4. **BUILD.md §4A.1 QA acceptance protocol FROZEN** — artifact-validity checks, four tasks, reboot gate, deliverables. Ready to execute as written.
5. Live-page QA scan: joke slogan absent; anchors intact; Stripe links 200; prices consistent ($40k / $57,999 / $999 / $1,499); `United Beats LLC` + `NO LOCK-IN` present. GitHub repo link is public (git ls-remote works; raw HTTPS from PowerShell UA gets dropped — not a buyer-facing break).
6. Ops helpers copied to `scripts/` (hetzner backup/apply/verify, WP update, CDP muse post).

## Non-obvious discoveries
- Deployed page roots are **not** `~/workspace/ts-spaces/...` (that path is gone on the box). Real roots:
  - `/var/www/unitedbeats/basilisk_iii/index.html` (unitedbeats.org)
  - `/var/www/unitedbeats.site/basilisk_iii/index.html` (unitedbeats.site)
  - `/var/www/unitedbeats.online/basilisk_iii/index.html` (unitedbeats.online)
  - `/srv/www/robertpelloni.com/basilisk_iii/index.html` + `.../shop/index.html`
  - WP post 44961 lives in `/srv/www/robertpelloni.com` (`wp-cli` at `/usr/local/bin/wp`)
- WEBSITE.md's Hetzner path needs a correction in a later pass.
- SSH: `hetzner` host (5.161.250.43) works with the default id_ed25519. Beware PowerShell `$` interpolation when sending bash scripts — use a script file + scp.
- Mirror domains are `unitedbeats.site` / `unitedbeats.online` (not `site.unitedbeats.org`).

## Resumption checklist (next tick)
1. Read `TODO.md`. P0 = **run the frozen §4A.1 rehearsal** on a confirmed blank spare NVMe (the only BASILISK work that matters until the log exists). Then Stripe E2E + deposit-vs-COGS math + wire/ACH terms.
2. Poll Muse sidechat once for anything new; do not re-ask the consensus questions already answered.
3. If Robert is present and a spare NVMe is confirmed, start the rehearsal. If the spare is not confirmed blank, stop and ask — do not improvise targets.
4. Tier 2 slice: fix WEBSITE.md Hetzner path; consider README/DESIGN status-line refresh (commit only if asked).
5. Tier 3 keep-warm: one small item from IDEAS.md (do not implement customer-facing pivots).

## Blockers requiring Robert
- Confirm spare blank NVMe present + acceptable to image (the rehearsal target).
- Google Merchant Center, PCPartPicker login, wire/ACH details, watch-rig HDMI + flags, Bobbi Page post, launch-post go (after proof).
- Optional: go/no-go on a proof-video outreach list (consensus ranked 5 qualified prospects Dec 11–12).

## Orphaned project processes
None. (Kill only by PID; never default Edge or user browser tabs.)
