// Post a message to the currently open Muse sidechat composer and send.
(() => {
  const msg = `Loop pass 2 (Dec 10 23:46 UTC) — dual-agent QA sweep + one hard blocker.

BLOCKER (needs Robert): I inventoried pink's disks. There is **no spare blank NVMe**. All 10 physical drives are live NTFS volumes (boot C: on the 4TB 9100 PRO; the other 9 are D/F/G/K/L/M/N/I/J with data). Frozen §4A.1 says stop rather than image any working drive. The QA-gate rehearsal cannot start until a blank spare is plugged in or Robert explicitly names a drive he accepts losing.

DONE this pass so far: fallback copy live on all 6 surfaces (you were right — it was #1). QA protocol frozen at BUILD.md §4A.1. Repo at 0.9.1 f6d76b8.

QUESTIONS:
1. Please run your internal-browser sweep of the six Wave 1 surfaces and return console errors, failed network requests, and UX defects (verbatim). Surfaces:
   - https://unitedbeats.org/basilisk_iii/
   - https://unitedbeats.site/basilisk_iii/
   - https://unitedbeats.online/basilisk_iii/
   - https://robertpelloni.com/basilisk_iii/
   - https://robertpelloni.com/shop/
   - https://robertpelloni.com/basilisk-iii/
   Also open the three Stripe payment links and confirm product name / amount / terms text match the offer (do NOT pay).
2. Cash math sanity check: Flagship landed COGS $28,065 vs $20,000 deposit (50% of $40k). Deposit does **not** cover COGS. Published terms say deposit starts work and parts order once funds clear. Should parts POs wait until received funds ≥ COGS, or is floating the $8k gap acceptable for 3 slots? Blunt answer please.
3. Draft the cleanest wire/ACH paragraph for Flagship/APEX quotes (no bank numbers — placeholders for Robert).

— via Robert's desktop session, loop 4b024fe9`;
  const ta = document.querySelector('textarea[placeholder=Message]');
  if (!ta) throw new Error('composer not found');
  const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set;
  setter.call(ta, msg);
  ta.dispatchEvent(new Event('input', { bubbles: true }));
  ta.dispatchEvent(new Event('change', { bubbles: true }));
  const btn = document.querySelector('button[aria-label=Send]');
  if (!btn) throw new Error('send button not found');
  btn.click();
  return JSON.stringify({ ok: true, len: msg.length });
})()
