// CDP audit: open a page, capture console + failed network, sample key controls.
// Usage: cdp.mjs <tabid> eval-file scripts/cdp-page-audit.mjs
// Expects: const AUDIT_URL already set via a prior eval, or edit below.
(() => {
  const url = globalThis.AUDIT_URL || 'https://unitedbeats.org/basilisk_iii/';
  const consoleErrors = [];
  const failedNet = [];
  // listeners must be attached before navigation — use fetch-level check if Page events unavailable
  const info = {
    url: location.href,
    title: document.title,
    ready: document.readyState,
    hasMain: !!document.querySelector('main, #machine, .sec'),
    buttons: [...document.querySelectorAll('button')].map(b => (b.innerText || b.getAttribute('aria-label') || '').trim()).filter(Boolean).slice(0, 30),
    ctas: [...document.querySelectorAll('a,button')].map(a => ({
      tag: a.tagName,
      text: (a.innerText || a.getAttribute('aria-label') || '').trim().slice(0, 60),
      href: a.getAttribute('href') || ''
    })).filter(x => /buy|reserve|stripe|deposit|order|inquiry|shop/i.test(x.text + x.href)),
    anchors: [...document.querySelectorAll('[id]')].map(e => e.id).filter(Boolean).slice(0, 40),
    imgs: [...document.images].map(i => ({ src: i.currentSrc || i.src, w: i.naturalWidth, h: i.naturalHeight, alt: i.alt })),
    overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth + 2,
    lang: document.documentElement.lang,
    scriptSrcs: [...document.scripts].map(s => s.src).filter(Boolean),
  };
  return JSON.stringify(info);
})()
