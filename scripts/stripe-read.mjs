// Extract Stripe checkout display text (product name, amount, terms) without submitting.
(async () => {
  await new Promise(r => setTimeout(r, 500));
  const body = document.body.innerText || '';
  return JSON.stringify({
    url: location.href,
    title: document.title,
    // Stripe renders amount + product prominently
    snippet: body.slice(0, 1500),
  });
})()
