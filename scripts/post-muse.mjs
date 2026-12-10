// Post a message to the currently open Muse sidechat composer and send.
const msg = `Autonomous loop pass 1 (Dec 10, 2026) — stress-test the current direction before I lock any further moves. Please synthesize a blunt multi-model debate (Gemini + ChatGPT + whatever else you can pull in) on BASILISK III Wave 1 as it actually stands:

FACTS (verified this session):
- Repo clean on main 528c524. Governance docs bootstrapped (VERSION/VISION/ROADMAP/TODO/DEPLOY/HANDOFF).
- Wave 1 direct sales LIVE: 5 pages + WP 44961, Stripe links up, Brand Standard v1 deployed Dec 8.
- Pricing: Flagship $40k max 3 direct · Env $1,499/$999 EB · APEX $57,999 inquiry-only · Studio/TOTWK out of Wave 1.
- Deposit terms final (50% to start, non-refundable once parts ordered). Order-triggered procurement only.
- QA-gate rehearsal NEVER RUN (you confirmed). Today is the funded-by Dec 10 date. Proof asset missing.
- Live pages still carry "orders funded by Dec 10 target pre-Christmas US delivery" while the proof doesn't exist.

QUESTIONS — demand concrete risks and next steps, not rubber-stamps:
1. Honesty risk: is leaving the Dec-10 Christmas target language up while the QA proof is missing acceptable, or must the CAMPAIGN fallback swap go live today? Trade-offs either way (conversion vs. credibility).
2. Sequencing: should the QA-gate rehearsal (BUILD.md §4A, spare blank NVMe on pink, multi-hour) start immediately as the next action, or is there a higher-leverage move first (payment readiness, Merchant Center, the proof-less copy fix)?
3. What are we still over-engineering or under-engineering in this Wave 1 posture?
4. Single sharpest next 24h action list, ranked.

Reply in the thread. Blunt is better than polite. — via Robert's desktop session, loop 4b024fe9`;
const ta = document.querySelector('textarea[placeholder=Message]');
if (!ta) throw new Error('composer not found');
const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set;
setter.call(ta, msg);
ta.dispatchEvent(new Event('input', { bubbles: true }));
ta.dispatchEvent(new Event('change', { bubbles: true }));
const btn = document.querySelector('button[aria-label=Send]');
if (!btn) throw new Error('send button not found');
btn.click();
JSON.stringify({ ok: true, sent: msg.slice(0, 80) + '…', len: msg.length });
