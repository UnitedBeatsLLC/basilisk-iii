# DEPLOY.md — where things live and how they ship

## Surfaces (Wave 1 live — as of Dec 10, 2026)
| Surface | URL | Notes |
|---|---|---|
| UnitedBeats .org | `unitedbeats.org/basilisk_iii/` | Direct sales |
| UnitedBeats .site | `unitedbeats.org/.site` paths per WEBSITE.md LIVE STATE | Mirror |
| UnitedBeats .online | `unitedbeats.org/.online` paths per WEBSITE.md LIVE STATE | Mirror |
| RobertPelloni main | `robertpelloni.com/basilisk_iii/` | Direct sales |
| RobertPelloni shop | `robertpelloni.com/shop/` | Shop index |
| WP long-form | `https://robertpelloni.com/basilisk-iii/` | WordPress post 44961 |

## Source of truth
- **Page source on Hetzner box:** `~/workspace/ts-spaces/basilisk-iii/index.html` (NOT on pink).
- **Backups on box:** `basilisk-webbundle-backup-2026-12-05.tar.gz`, `basilisk-brandv1-backup-2026-12-08`.
- **Copy package in this repo:** `WEBSITE.md` (drop-in copy + LIVE STATE record).
- **Brand Standard v1** deployed Dec 8 (Inter body, Manrope display, IBM Plex Mono on prices/specs/stamps, "NO LOCK-IN // FIRE-US GUARANTEE" under 8 CTAs).

## Stripe Payment Links (United Beats LLC) — live
| SKU | Amount | Link |
|---|---|---|
| Environment Early Bird | $999 | `https://buy.stripe.com/9B628r2WafXE71oh1F4800b` |
| Environment | $1,499 | `https://buy.stripe.com/4gMbJ18gufXE5Xk12H48009` |
| Flagship DEPOSIT (50%) | $20,000 | `https://buy.stripe.com/bJedR9fIWfXE0D06n14800a` |

APEX $57,999 is **inquiry-only** — not a checkout item. Studio / TOTWK out of Wave 1.

## Google Shopping
- `google-merchant-feed.xml` built in this repo.
- Robert-only steps in `GOOGLE-SHOPPING-SETUP.md` (Merchant Center account, URL claim/verify, feed upload).

## Deploy rules (autonomous loop)
1. **Server-first:** if it's already deployed, deploy changes to Hetzner and keep synced. Do not run redundant local servers.
2. **No outward-facing publish without Robert's go** — site edits, posts, QA proof publication. Loop may *prepare* and *audit*; Robert ships.
3. **Never** wipe pink's working drives. QA-gate imaging uses a **spare blank NVMe only**.
4. **Never** close Robert's default-profile Edge. CDP Edge is separate (`--user-data-dir=%USERPROFILE%\edge-cdp-profile`, port 9222).
5. Heavy builds/crawls run at below-normal process priority.
6. Archive, don't delete, obsolete scripts/dirs.
7. Version strings come from `VERSION.md` only.

## CDP / Muse verification
- Helper: `C:\Users\hyper\workspace\browser-tools\cdp.mjs`
- `& $env:MIMO_NODE "C:\Users\hyper\workspace\browser-tools\cdp.mjs" <url-or-tabid-prefix> bring|eval|eval-file <js|path>`
- **Always `bring` before timed evaluates** (background tabs throttle timers).
- Muse sidechat for this project: thread `607deed8-0f92-47e0-ac53-2c33377969d0` ("basilisk iii").
