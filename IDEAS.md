# IDEAS.md — architectural pivots & expansions (keep experimental, don't ship unasked)

These are deliberately aggressive / creative. None of this is authorized work — parking lot for the Tier 3 keep-warm slice and future council debates.

## Product / moat
1. **QA-gate as marketing.** The rehearsal recording is not just proof, it's the demo. Publish the boring parts (timers, driver installs, license checks) — competitors won't.
2. **Environment as a versioned artifact.** Golden image gets a semver + lockfile of drivers/weights/catalog. Buyers subscribe to the *image*, not to "support". Spec stub at `GOLDEN-IMAGE.md` (schema only — fill at first LOCKED run).
3. **Builder's-plate easter egg** stays private (joke slogan). Could become a real aftermarket identity system (numbered plates, owner registry) without ever putting the joke on public pages.
4. **Lessons as a moat ladder.** Free curriculum with every tier, then studio sessions, then a paid advanced track. Content compounds; hardware doesn't.

## UI / parity
5. **standard / advanced toggle** on the sales pages and future buyer portal: `standard` = Falcon NW / Origin / Maingear mental model (zero friction); `advanced` = our full power (BOM explorer, catalog v2 browser, AI-wiring column, patch queue). Never delete advanced; never clutter standard.
6. **Competitive element audit sheet** before any page refactor: element → user intent → placement → copy → behavior → parity/advanced mapping.
7. **White-label readiness.** Layout/spacing/contrast/control-visibility checklist so a tenant theme swap can't break affordances. Checklist at `WHITE-LABEL.md` (pink-side gate). PARITY doctrine lives on Muse sandbox (`sandbox://workspace/best-computer/PARITY.md`) — pull into this repo if we ever need it on pink.

## Ops / system
8. **Watch-rig as a first-class surface.** OBS "BobbiWatch" + HD60 Pro is proven. Before continuous use: flag list, retention rule, and a hard "what we never record" list. Treat it like a production service (start/stop controls, log, graceful quit).
9. **Dedicated AI box** (founding form factor) — DESIGN.md §8A. Keep as spec notes; do not prototype until Wave 1 proof exists.
10. **Consolidation endgame** — one box replaces the desk. Architecture hook only (I/O map, thermal, acoustic targets).

## Process
11. **Dual-agent QA is the default.** Every surface gets Edge CDP + Muse internal-browser sweep; discrepancies (CORS, SameSite, localhost leaks) are defects, not noise.
12. **Consensus before pivots.** Major architectural calls get Gemini + ChatGPT + Muse blunt critique first (common-sense pragmatism over rubber-stamping). Log dissent; execute consensus.
13. **Checkout-copy CDP sweep as a standing check.** Payment-link descriptions are buyer-facing money copy and drift silently (the flagship deposit still carries a pre-Christmas line while the sales pages are clean). Add a tiny CDP pass that dumps `innerText` of each `buy.stripe.com` link into the QA log alongside the static-page residue scan. Cheap, catches honesty gaps on the actual money surface.

## Rejected (so we don't re-litigate)
- Indiegogo Dec 10 hardware launch — decoupled Dec 5.
- Studio / TOTWK as Wave 1 checkout items — out of scope.
- Fake factory / inflated AI claims / CGI product video — honesty rule.
- Hardcoded version strings in app logic — VERSION.md only.
