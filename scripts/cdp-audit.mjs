#!/usr/bin/env node
// Dual-listener CDP page audit against a list of routes.
// Usage: node cdp-audit.mjs <url1> [url2 ...]
// Creates its own tab (never touches user tabs), attaches Runtime/Log/Network,
// navigates each URL, collects console errors + failed requests + a DOM sample.

const base = "http://127.0.0.1:9222";
const urls = process.argv.slice(2);
if (!urls.length) {
  console.error("usage: node cdp-audit.mjs <url> [url...]");
  process.exit(2);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function listPages() {
  return (await (await fetch(base + "/json/list")).json()).filter((p) => p.type === "page");
}

async function createTarget(url) {
  const r = await fetch(base + "/json/new?" + encodeURIComponent(url), { method: "PUT" });
  if (!r.ok) throw new Error("createTarget failed: " + r.status + " " + (await r.text()));
  return await r.json();
}

function connect(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    const pending = new Map();
    const handlers = [];
    let id = 0;
    const send = (method, params = {}) =>
      new Promise((res, rej) => {
        const i = ++id;
        pending.set(i, { res, rej });
        ws.send(JSON.stringify({ id: i, method, params }));
        setTimeout(() => {
          if (pending.has(i)) {
            pending.delete(i);
            rej(new Error("timeout: " + method));
          }
        }, 25000);
      });
    ws.onmessage = (e) => {
      const m = JSON.parse(e.data);
      if (m.id && pending.has(m.id)) {
        const { res, rej } = pending.get(m.id);
        pending.delete(m.id);
        if (m.error) rej(new Error(JSON.stringify(m.error)));
        else res(m.result);
        return;
      }
      if (m.method) handlers.forEach((h) => h(m));
    };
    ws.onopen = () => resolve({ ws, send, on: (h) => handlers.push(h), close: () => ws.close() });
    ws.onerror = (e) => reject(new Error("ws error " + e.message));
  });
}


function wireListeners(on, consoleErrors, pageErrors, failedNet, netAll) {
  on((m) => {
    if (m.method === "Runtime.consoleAPICalled" && (m.params.type === "error" || m.params.type === "warning")) {
      const args = (m.params.args || []).map((a) => a.value ?? a.description ?? "").join(" ");
      consoleErrors.push({ type: m.params.type, text: args.slice(0, 300), ts: m.params.timestamp });
    }
    if (m.method === "Runtime.exceptionThrown") {
      const d = m.params.exceptionDetails || {};
      pageErrors.push({ text: (d.exception?.description || d.text || "").slice(0, 400), ts: m.params.timestamp });
    }
    if (m.method === "Log.entryAdded") {
      const e = m.params.entry || {};
      if (e.level === "error" || e.level === "warning") {
        consoleErrors.push({ type: "log:" + e.level, text: (e.text || "").slice(0, 300), url: e.url, ts: e.timestamp });
      }
    }
    if (m.method === "Network.responseReceived") {
      const r = m.params.response || {};
      netAll.push({ status: r.status, url: r.url, mime: r.mimeType, fromDisk: r.fromDiskCache });
      if (r.status >= 400) failedNet.push({ status: r.status, url: r.url });
    }
    if (m.method === "Network.loadingFailed") {
      failedNet.push({ status: "LOAD_FAIL", url: (m.params.blockedReason || "") + " " + (m.params.errorText || ""), id: m.params.requestId });
    }
  });
}


// Fresh target + fresh WS per URL. Reusing one navigated target flakes:
// Runtime.evaluate times out after cross-origin navigations on this box.
async function closeTarget(id) {
  try { await fetch(base + "/json/close/" + id); } catch { /* already gone */ }
}

async function auditOne(url) {
  const consoleErrors = [];
  const pageErrors = [];
  const failedNet = [];
  const netAll = [];
  const t0 = Date.now();
  const target = await createTarget("about:blank");
  let send, on, close;
  try {
    ({ send, on, close } = await connect(target.webSocketDebuggerUrl));
  } catch (err) {
    await closeTarget(target.id);
    return { url, ok: false, error: "ws connect failed: " + String(err) };
  }
  wireListeners(on, consoleErrors, pageErrors, failedNet, netAll);
  try {
    await send("Runtime.enable");
    await send("Log.enable");
    await send("Network.enable");
    await send("Page.enable");
        await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await send("Page.navigate", { url });
    // wait for load-ish
    let ready = "";
    for (let i = 0; i < 24; i++) {
      await sleep(250);
      try {
        const r = await send("Runtime.evaluate", { expression: "document.readyState", returnByValue: true });
        ready = r.result?.value || "";
        if (ready === "complete") break;
      } catch { /* context may be swapping during load */ }
    }
    await sleep(800);
    const sample = await send("Runtime.evaluate", {
      expression: `(() => ({
        url: location.href,
        title: document.title,
        ready: document.readyState,
        overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth + 2,
        h1: (document.querySelector('h1')?.innerText || '').slice(0,80),
        deadAnchors: [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href').slice(1)).filter(id => id && !document.getElementById(id)),
        ctas: [...document.querySelectorAll('a,button')].map(a => ({
          text: (a.innerText || a.getAttribute('aria-label') || '').trim().slice(0,70),
          href: a.getAttribute('href') || ''
        })).filter(x => /buy|reserve|stripe|deposit|order|inquiry|shop|download/i.test(x.text + x.href)).slice(0, 20),
        brokenImgs: [...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src).slice(0, 10),
        imgCount: document.images.length,
      }))()`,
      returnByValue: true,
      awaitPromise: true,
    });
    const snap = sample.result?.value || {};
    return {
      url,
      ok: failedNet.length === 0 && consoleErrors.length === 0 && pageErrors.length === 0,
      elapsedMs: Date.now() - t0,
      finalUrl: snap.url,
      title: snap.title,
      overflowX: snap.overflowX,
      h1: snap.h1,
      deadAnchors: snap.deadAnchors,
      ctas: snap.ctas,
      brokenImgs: snap.brokenImgs,
      imgCount: snap.imgCount,
      consoleErrors: consoleErrors.slice(),
      pageErrors: pageErrors.slice(),
      failedNet: failedNet.slice(),
      netCount: netAll.length,
      status4xx5xx: netAll.filter((n) => n.status >= 400),
    };
  } catch (err) {
    return { url, ok: false, elapsedMs: Date.now() - t0, error: String(err) };
  } finally {
    try { close(); } catch { /* ignore */ }
    await closeTarget(target.id);
  }
}

const report = [];
for (const url of urls) {
  const row = await auditOne(url);
  report.push(row);
  console.error("audited " + url + " ok=" + row.ok + " failedNet=" + (row.failedNet?.length ?? "?") + " consoleErr=" + (row.consoleErrors?.length ?? "?") + (row.error ? " ERR=" + row.error : ""));
}
const ok = report.every((r) => r.ok);
console.log(JSON.stringify({ ok, report }, null, 2));
process.exit(ok ? 0 : 1);
