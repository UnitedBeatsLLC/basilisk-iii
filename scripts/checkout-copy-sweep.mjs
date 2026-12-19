#!/usr/bin/env node
// Checkout-copy CDP sweep — dumps buyer-visible text of every BASILISK payment link.
// Usage: node checkout-copy-sweep.mjs
// Reads via the already-running CDP Edge (127.0.0.1:9222). Opens throwaway audit tabs.
// Flags any Christmas / pre-Christmas / funded-by-Dec residue on money surfaces.

const base = "http://127.0.0.1:9222";
const LINKS = [
  { sku: "env-early-bird", url: "https://buy.stripe.com/9B628r2WafXE71oh1F4800b" },
  { sku: "env-1499", url: "https://buy.stripe.com/4gMbJ18gufXE5Xk12H48009" },
  { sku: "flagship-deposit", url: "https://buy.stripe.com/bJedR9fIWfXE0D06n14800a" },
];
const BAD = [
  /pre-Christmas/i,
  /funded by Dec/i,
  /Christmas/i,
  /prostitute/i,
  /toy of the century/i,
  /Neuroticfish/i,
];

async function openTab(url) {
  const r = await fetch(base + "/json/new?" + encodeURIComponent(url), { method: "PUT" });
  return await r.json();
}

async function evalTab(id, expression) {
  const list = await (await fetch(base + "/json/list")).json();
  const t = list.find((p) => p.id && p.id.startsWith(id));
  if (!t) throw new Error("tab not found " + id);
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((res, rej) => {
    ws.onopen = res;
    ws.onerror = () => rej(new Error("ws fail"));
  });
  const out = await new Promise((res) => {
    const i = 1;
    ws.onmessage = (e) => {
      const m = JSON.parse(e.data);
      if (m.id === i) res(m.result);
    };
    ws.send(JSON.stringify({ id: i, method: "Runtime.evaluate", params: { expression, returnByValue: true, awaitPromise: true } }));
  });
  ws.close();
  return out?.result?.value ?? out;
}

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

const report = [];
const openedTabs = [];
for (const link of LINKS) {
  try {
    const tab = await openTab(link.url);
    if (tab?.id) openedTabs.push(tab.id);
    await sleep(5000); // SPA render
    let text = String(await evalTab(tab.id, "document.body.innerText.slice(0,2500)") || "");
    if (!text.trim()) {
      await sleep(4000);
      text = String(await evalTab(tab.id, "document.body.innerText.slice(0,2500)") || "");
    }
    if (!text.trim()) {
      report.push({ sku: link.sku, url: link.url, ok: false, error: "empty body.innerText after 9s — SPA did not render" });
      continue;
    }
    const hits = BAD.filter((re) => re.test(text)).map((re) => String(re));
    report.push({ sku: link.sku, url: link.url, ok: hits.length === 0, residue: hits, text: text.slice(0, 600) });
  } catch (err) {
    report.push({ sku: link.sku, url: link.url, ok: false, error: String(err) });
  }
}
// Close only the audit tabs we opened — never user tabs.
for (const id of openedTabs) {
  try { await fetch(base + "/json/close/" + id); } catch { /* already gone */ }
}
console.log(JSON.stringify({ when: new Date().toISOString(), report }, null, 2));
process.exit(report.every((r) => r.ok) ? 0 : 1);
