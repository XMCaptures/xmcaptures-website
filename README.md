# XMCaptures Website

Self-editable site: Home · Work · Prices · Book. Photography + PhotoBooth only.
Live preview: https://xmcaptures.pages.dev (no custom domain linked yet)

## Edit it yourself
1. Go to https://xmcaptures.pages.dev/admin
2. Log in with GitHub (XMCaptures account)
3. Edit text, prices, links, upload images, Publish
4. Cloudflare Pages auto-deploys from this repo (once Git connection is enabled)

All editable content is in `content.json`. Images go in `images/`.
Placeholder SVG images must be replaced with real photos in /admin.

## Remaining setup (one-time, owner)
### A. Decap OAuth (so /admin login works)
1. GitHub → Settings → Developer settings → OAuth Apps → New OAuth App
   - Homepage URL: https://xmcaptures.pages.dev
   - Authorization callback URL: https://xmcaptures.pages.dev/api/callback
2. Cloudflare Pages → xmcaptures → Settings → Environment variables (Production):
   - GITHUB_OAUTH_CLIENT_ID = (from OAuth App)
   - GITHUB_OAUTH_CLIENT_SECRET = (secret, from OAuth App)
3. Redeploy. Never put the secret in this repo.

### B. Cloudflare auto-deploy from GitHub
Cloudflare dashboard → Workers & Pages → xmcaptures → Settings → Builds / Git integration
→ Connect GitHub repo XMCaptures/xmcaptures-website, branch main,
build command: (none), output directory: /  (root)
If the existing direct-upload project cannot be converted, create a new Pages
project from Git with the same settings, then use its *.pages.dev address.
Do not link xmcaptures.com until owner approves.

## Booking / payment
Book buttons link to Pixieset booking (deposit/payment there):
- Photography: https://xmcaptures.pixieset.com/booking/Photography
- PhotoBooth: https://xmcaptures.pixieset.com/booking/photobooth-booking
