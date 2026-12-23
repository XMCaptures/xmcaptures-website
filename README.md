# XMCaptures Website

Self-editable site: Home · Work · Prices · Book. Photography + PhotoBooth only.
Live site: https://xmcaptures-site.pages.dev (no custom domain linked yet)
Editor: https://xmcaptures-site.pages.dev/admin

## Edit it yourself
1. Go to https://xmcaptures-site.pages.dev/admin
2. Log in with GitHub (XMCaptures account)
3. Edit text, prices, links, upload images, then Publish
4. Cloudflare Pages auto-deploys from this repo in about a minute

All editable content is in `content.json`. Images go in `images/`.

## Reframe / crop a photo (set the focus)
Every photo in /admin has three focus controls under it:
- **Focus left-right** — 0 = left, 50 = center, 100 = right
- **Focus up-down** — 0 = top, 50 = center, 100 = bottom
- **Zoom / crop tighter** — 100 = normal, 200 = close-up

How to use:
1. /admin → Website Content → pick the section (Hero, Offer, About, Packages, Work Gallery, Book…)
2. Upload/choose the photo, then set the focus numbers
3. Publish, wait ~1 minute, refresh the site to check

Tips:
- Faces being cut off at the top? Set **Focus up-down to 20–35**.
- Person on the left side of the photo? Set **Focus left-right to 20–35** (right side: 65–80).
- Want a tighter crop? Raise **Zoom** to 120–160 and adjust focus.
- Defaults (50 / 50 / 100) = centered, normal framing — nothing changes until you adjust.

Note: this reframes how the photo is displayed (CSS crop). Your original photo file is not altered, and tapping a Work photo still shows the full photo.

## Booking / payment
Book buttons link to Pixieset booking (deposit/payment there):
- Photography: https://xmcaptures.pixieset.com/booking/Photography
- PhotoBooth: https://xmcaptures.pixieset.com/booking/photobooth-booking

Do not link xmcaptures.com until owner approves. Never put secrets in this repo.
