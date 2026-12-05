# GOOGLE-SHOPPING-SETUP.md — BASILISK III on Google Shopping

*Built Dec 5, 2026. Everything that does NOT need Robert's personal Google sign-in is
already done (below). The remaining steps are Robert-only because Google requires the
account holder to create/claim the Merchant Center account himself.*

---

## Already done (Dec 5, 2026)

- **Product feed built:** `google-merchant-feed.xml` (this folder, also in the GitHub
  repo) — Google Merchant Center RSS 2.0 / g: spec format with 3 items:
  - Flagship — $40,000, availability `preorder` (built to order; $20,000 deposit checkout)
  - APEX — $57,999, availability `preorder`, description states Wave 1 inquiry-only
  - The Environment — $1,499 with `sale_price` $999 (Early Bird), `in_stock`
  - Studio and World Kit are EXCLUDED (not orderable in Wave 1).
  - Custom-built goods have no GTIN: feed uses brand "United Beats", MPN per tier, and
    `identifier_exists=no`, which is Google's sanctioned route for custom products.
  - Images are the pages' render images (flagged here and on the pages as concept renders).
  - Shipping: US lower-48 included (0.00) on hardware, per the pages' published terms.
- **Checkout is real:** Stripe Payment Links are live for Environment ($999 / $1,499)
  and the Flagship deposit ($20,000) — the landing pages carry working buy buttons, which
  is what Merchant Center reviews when it crawls the product URLs.
- **Structured data:** the product pages' JSON-LD offers now match reality
  (Environment `InStock`, Flagship `LimitedAvailability`, APEX stays `PreOrder`/inquiry).
- **Sitemaps:** the new WordPress page (robertpelloni.com/basilisk-iii/) is automatically
  in the WP sitemap; a supplementary `basilisk-sitemap.xml` covering the static
  /basilisk_iii/ and /shop/ pages was added on robertpelloni.com and unitedbeats.org, and
  robertpelloni.com's robots.txt now references both sitemaps.
- **Verification status found:** NO Google site-verification meta/file was found on
  robertpelloni.com or unitedbeats.org homepages — assume neither domain is yet claimed
  in Merchant Center (Search Console status unknown; claim covers both, see below).

## Robert-only steps (in order)

1. **Create the Merchant Center account** — merchantcenter.google.com, signed in with a
   Google account you control. Business: **United Beats LLC**. Country: United States.
2. **Add the products' website URL** — use **https://unitedbeats.org** as the primary
   store URL (the canonical product pages live at unitedbeats.org/basilisk_iii/).
3. **Verify & claim the URL** — Google offers several routes; the HTML-tag route is
   easiest for us: Google gives you a `google-site-verification` meta tag — send it to
   Muse and it goes into the site head within the hour. (DNS TXT route also works.)
   Claiming unitedbeats.org in Merchant Center also lets the same Google account verify
   it in Search Console.
4. **Upload the feed** — Merchant Center → Products → Feeds → add feed, country US,
   language English, destination: Free listings (and Shopping ads later if wanted).
   Choose "Scheduled fetch" and point it at a hosted copy, or upload the file
   `google-merchant-feed.xml` from this folder directly. Fix any item errors Google
   flags (it validates within a few hours); send Muse the error list and the feed gets
   patched.
5. **Business info** — Merchant Center → Business information: United Beats LLC legal
   name, US business address, customer-service contact (email/phone shoppers can reach),
   and the return/refund policy. NOTE: our published terms say deposits are
   non-refundable once parts ordering begins — Merchant Center asks for a returns policy;
   write it to match the site terms exactly, no softer, no harder.
6. **Shipping & tax settings** — Shipping: US, lower-48 included on hardware (matches the
   feed's 0.00), digital delivery for Environment. Tax: set US nexus to Michigan (and any
   other state where United Beats has nexus — ask the accountant; the feed deliberately
   carries no tax data).
7. **(Optional, same sitting)** Verify robertpelloni.com in Search Console and submit
   both sitemaps (wp-sitemap.xml + basilisk-sitemap.xml) — helps the pages rank
   organically, separate from Shopping.

## The honest caveat (read before expecting miracles)

- Free listings are achievable and the feed is built to spec, but **Google decides which
  queries show a product and whether it appears at all** — approval of the items and the
  account is Google's call, and first reviews can take days.
- When a shopper searches a query where BASILISK III is listed **and sorts by price
  high → low**, a $40,000–$57,999 custom workstation will sit at or near the top simply
  because almost nothing legitimate costs more. That part is arithmetic, not a promise
  about impression share — nobody can guarantee how often Google shows it.
- APEX is in the feed for price presence, but it is **inquiry-only**: if Merchant Center
  complains that its landing page has no checkout, the fix is to drop APEX from the feed
  (Flagship still anchors the top of any high→low sort). Your call when you see the review.
