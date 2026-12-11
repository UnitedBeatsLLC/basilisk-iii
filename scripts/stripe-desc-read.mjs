// Read Stripe payment-link buyer copy via CDP. Wrapped in IIFE to avoid const redeclare.
(async () => {
  await new Promise(r => setTimeout(r, 1200));
  const body = document.body ? (document.body.innerText || '') : '';
  const html = document.documentElement.outerHTML || '';
  const descHits = [];
  const re = /Christmas|pre-Christmas|Dec(?:ember)?\s*10|built to order|Estimated delivery|3[-–]4 weeks|Wave 1|BASILISK|United Beats|deposit|non-refundable|Environment|Early Bird/gi;
  let m;
  while ((m = re.exec(body)) && descHits.length < 20) {
    descHits.push(body.slice(Math.max(0, m.index - 40), m.index + 80).replace(/\s+/g, ' '));
  }
  return JSON.stringify({
    url: location.href,
    title: document.title,
    ready: document.readyState,
    snippet: body.slice(0, 2000),
    hits: descHits,
  });
})()
