# XMCaptures Shop — setup for Sor

Shop is live on the site (Home · Work · Prices · Shop · Book). Checkout stays
disabled with a friendly message until the two setups below are done. Nothing
charges anyone before that.

## 1. Stripe (payments)
1. Create/verify a Stripe account at stripe.com with XMCaptures business,
   tax and bank details (only Sor can do this identity step).
2. Stripe Dashboard → Developers → API keys → copy the **Secret key**
   (`sk_live_...`). Never paste it in chat or in the website editor.
3. Cloudflare Dashboard → Workers & Pages → `xmcaptures-site` → Settings →
   Variables and Secrets → add secret `STRIPE_SECRET_KEY` = that key.
   Add it to Production (and Preview if you want test mode there with a
   `sk_test_...` key).
4. Stripe Dashboard → Developers → Webhooks → Add endpoint:
   `https://xmcaptures-site.pages.dev/api/stripe-webhook`
   Event: `checkout.session.completed`. Copy the signing secret (`whsec_...`)
   and add it in Cloudflare as secret `STRIPE_WEBHOOK_SECRET`.
5. Redeploy (push any change, or Cloudflare → Deployments → Retry) so the
   secrets take effect. Then do a $1 test order and refund it in Stripe.
6. When the domain switches to xmcaptures.com, update the webhook URL to
   `https://xmcaptures.com/api/stripe-webhook`.

Fees: Stripe 2.9% + 30¢ per sale, no monthly fee. Tax: turn on Stripe Tax in
the dashboard if you want automatic Minnesota sales tax (small extra fee).

## 2. Photo upload storage (Cloudflare R2)
Customer print photos must be stored privately — never in GitHub.
1. Cloudflare Dashboard → R2 → create bucket `xmcaptures-shop-uploads`
   (free tier: 10 GB storage/month; R2 may ask for a payment method to enable).
2. Workers & Pages → `xmcaptures-site` → Settings → Bindings → Add →
   R2 bucket: variable name `SHOP_UPLOADS`, bucket `xmcaptures-shop-uploads`.
3. Redeploy. Uploads land in the bucket under `uploads/YYYY-MM-DD/<id>.jpg`
   with crop settings in object metadata; the order email/Stripe metadata
   carries the upload ID.
4. Download print files from the R2 bucket in the Cloudflare dashboard.
   Set an R2 lifecycle rule to delete `uploads/` after 30 days for privacy.

Until R2 is bound, print checkout shows a setup message; frames/merch can
still check out once Stripe keys are set.

## Editing the shop
Site `/edit` → 🛒 Shop tab: print sizes/prices, frame add-on prices, and
frames/merch products (photo, price, choices, stock note, turnaround,
hide). Publish to go live. Server re-checks prices from content at checkout,
so edited prices are what Stripe charges.

## Removing the shop later
Delete the Shop nav button + `#view-shop` section + shop script in
`index.html`, the Shop tab in `edit/index.html`, `shop` in `content.json`,
and `functions/api/shop-*.js` + `stripe-webhook.js`. Booking/email are
untouched by the shop.
