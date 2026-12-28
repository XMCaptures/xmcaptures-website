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
1. /admin → Website Content → pick the section (Hero, About, Packages, Work Gallery, Book…)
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

## Add / move / resize text boxes (layout blocks)
You can add your own boxes anywhere — no code needed:
1. /admin → Website Content → scroll to **✏️ Custom Text Boxes / Layout Blocks**
2. Tap **Add** to create a new box (or turn ON the example box to try it)
3. **Where does it go?** — pick Home/Work/Prices/Book top, middle, or bottom, or Every page top for an announcement
4. **Box type** — Text, Image + text, Image only, Button, Spacer, or Divider line
5. Write Heading + Text, upload an Image if you want, add a Button + link if you want
6. **Resize:** Box size (Small/Medium/Large/Full width) + Text size (Small/Normal/Large/Huge). Pick Align (left/center/right) and Background (white/dark/gold/none)
7. **Move:** drag blocks up/down in the list — top of list shows first in that spot. Change "Where" to move a box to another page/spot
8. Publish, wait ~1 minute, refresh the site

Honest limit: this is form-based blocks in set spots (top/middle/bottom), not a free drag-anywhere canvas like Pixieset. That keeps the Mockup 4 layout clean and mobile-safe while you add/move/resize boxes yourself.

## SEO, sharing, analytics
- Google/share title, description, and share photo are editable in /admin → Site / Contact / Links.
- `robots.txt`, `sitemap.xml`, favicon, and local-business info (address/hours) are included. Canonical/share URLs use xmcaptures-site.pages.dev — update them when xmcaptures.com is linked.
- Analytics: paste a Google Analytics GA4 ID (G-…) or Plausible domain in /admin to turn it on. Blank = nothing loads, no tracking.

## Backup / undo (GitHub history)
Every Publish in /admin is saved as a version in GitHub (XMCaptures/xmcaptures-website → Commits). To undo a bad edit: open the repo Commits list, find the version before the mistake, and ask Genie to revert to it — or restore the old text/photo in /admin and Publish again. Nothing is lost.

## Direct payment later (Stripe / Square) — ready, off by default
Yes, you can turn this on later (next week or anytime) without rebuilding the site. No card details ever touch this website — the button opens Stripe/Square checkout in a new tab.

When you're ready:
1. Create a free **Stripe** account (stripe.com) or **Square** account (squareup.com) and connect your bank. This is your account — only you should create it.
2. Make two payment links:
   - **Stripe:** Dashboard → Payment Links → Create → name "XMCaptures Photography Deposit", price **$100** → create a second one "XMCaptures PhotoBooth Deposit", **$200**. Copy each link.
   - **Square:** Dashboard → Payment Links / Online Checkout → Create link → same names and amounts ($100 / $200). Copy each link.
3. Go to https://xmcaptures-site.pages.dev/admin → Website Content → **💳 Direct Payment**.
4. Paste the photography link and photobooth link, set button text/note if you want, turn **"Turn direct payment ON?"** to ON, Publish.
5. Wait ~1 minute, refresh Prices + Book — "Pay Deposit" buttons appear. Turn it OFF anytime to hide them (Pixieset booking stays either way).

Test first: make a temporary $1 payment link, paste it in, pay yourself $1, confirm it lands, then refund it in Stripe/Square and swap in the real $100/$200 links.

Fees: Stripe/Square typically charge about **2.9% + 30¢** per card payment (e.g. about $3.20 on $100). No monthly fee for payment links. Confirm current fees in your account — they can change.

## Contracts, terms & invoices
Templates in `docs/`: photography agreement, photobooth agreement, website terms, invoice template/guide. Public Terms page is editable in /admin → Terms & Policies (footer link). Decide TO CONFIRM policies and get Minnesota attorney review before sending agreements. No invoice/e-sign account is created by these templates.

## Availability, blocked dates & buffer time (paid deposits only)
**Only a paid deposit locks a date.** Requests/inquiries without payment do not block — first paid deposit gets the date.
1. Deposit paid → /admin → Website Content → **📅 Availability / Blocked Dates & Buffer Time** → **Blocked time slots** → Add date/start/end, **Payment status = Paid**, Publish. The Book page then refuses that time plus buffers. (Add requests as **Pending** to track them — pending never blocks; flip to Paid when the deposit lands.)
2. **Buffer before/after** default to **60/60 minutes** (1 hour each side). Change them in the same section anytime. Example: paid 2:00–6:00 PM + 60/60 blocks new requests touching 1:00–7:00 PM.
3. Days off: **Blocked full days** (Owner block). Also editable: advance notice needed (days, default 7 — blocks that many days from today; 0=same day, 14=two weeks), earliest/latest times, unavailable message.
4. True auto-sync (Pixieset Studio Manager + Google Calendar recommended; Cal.com/Calendly/Google Appointment Schedules compared, all gated on paid deposit): see `docs/calendar-sync-guide.md`. Paste a Cal.com/Calendly link in /admin → Availability to show a live-calendar button on the Book page.

## Backdrops & photobooth templates (customers pick by picture)
In Book step 3, PhotoBooth customers tap a backdrop photo (included free), then a template design:
- **Print Booth** → chooses a **2x6** strip template only.
- **Digital Booth** → chooses **2x6 strip or 4x6 postcard**, then a theme template.
- Photography bookings do not show backdrop/template pickers.
- The chosen backdrop + template name/size are included in the booking summary and email.

Upload your real designs in /admin → Website Content:
1. **✦ Backdrops** — name, short note, backdrop photo (Silver/Gold/Pink Sequins, White 3D Floral Roses). These photos also show on Prices.
2. **🎞 Print Booth Templates — 2x6 strips** — replace each sample image/name with your real 2x6 template.
3. **📱 Digital Booth Templates — 2x6 strips** and **📱 Digital Booth Templates — 4x6 postcards** — replace samples with your real theme templates.
4. Add/remove designs with Add/Delete, drag to reorder (first design is pre-selected), set focus/zoom if needed, Publish. Site updates in about a minute.

Samples are labeled "SAMPLE" / "(sample)" until you upload yours.

## Visual editor (free, click-to-edit)
Open https://xmcaptures-site.pages.dev/edit — login with GitHub (XMCaptures), tap any
highlighted text or photo on the real site, change it in the pop-up panel, then
**Publish changes**. Add text boxes with the ＋ button; move/resize/delete them by
tapping the box. Photo upload + focus/zoom sliders included. Publishing commits to
GitHub and auto-deploys in about a minute. The form editor at /admin still works
for prices, packages, galleries, backdrops/templates, availability, and policies.
Note: this is click-to-edit blocks, not free pixel-drag like Wix — that keeps the
Mockup 4 layout clean and mobile-safe. TinaCMS was not used: its visual editing
needs a React/framework rebuild that would risk changing the exact look.

## One-page editor: draft preview + Publish (main way to edit)
Open https://xmcaptures-site.pages.dev/edit — login with GitHub (XMCaptures).
- Preview shows your **draft**; customers still see the live site.
- Tap text/photos in the preview, or use tabs: Page, Photos, Prices, Booth
  (backdrops/templates), Availability, Settings (contact/payment/policies/SEO).
- Draft autosaves on that device. Badge shows "Draft — not live yet" or "Live".
- **Publish to live** commits the draft; live in about a minute.
- **Discard draft** returns to the live version.
- /admin remains as backup form editor.

## Every text & photo is editable (audit 2026-12-24)
In /edit, tap **any** heading, paragraph, button, label, price, or photo in the
draft preview to change it — including header/footer/sticky bar, steps, work
teaser, visit cards, FAQ, reviews, Terms, and booking labels. Tap a gallery
photo, package, backdrop, or template to open its tab (Photos/Prices/Booth),
where name, price, who/detail, included list (one per line), tag, was-price,
caption, alt text, focus and zoom are editable; add/delete/reorder works for
galleries, packages, reviews, FAQs, backdrops and templates. Form hint text
(placeholders) is tap-to-edit too. Only structural items stay fixed: tab order,
icons, step numbers, and the lightbox caption counter.

## Image locations in /edit (2026-12-28)
Every photo field in /edit is labeled with exactly where it shows, e.g.
"Home › top hero photo", "Work › Photography gallery photo #3 — Big family",
"Prices + Book package photo › PhotoBooth › Print Booth · 3 hours",
"Book › template picker › Print Booth 2x6 › Classic Gold".
Tapping a photo in the draft preview opens that exact field/card and highlights
it. Shared photos say both places (choice cards = Work filter buttons, package
photos = Prices row + Book pick, backdrops = Prices grid + Book picker).
The $100-off 2027 Print Booth offer section was removed; regular prices are
Print 2/3/4 hrs $350/$500/$650, Digital $200/$350/$500.

## Add / delete boxes and hide sections (2026-12-28)
In /edit Page tab: **＋ Add a box** (Text, Photo + text, Photo only, Button,
Empty space, Line), pick where it goes, tap **＋ Add box**. Or tap
**＋ Add box here** in the draft preview at any spot. Every added box in the
preview has **Edit / Hide-Show / Duplicate / ↑ ↓ / Resize / 🗑 Delete box**
buttons on it. Every list (reviews, galleries, packages, backdrops, templates,
FAQ, blocked dates) has a labeled **＋ Add…** button at top and bottom, and
each card has Move up/down, Duplicate, and **🗑 Delete this** (asks first).
Core sections (hero, steps, reviews, about, visit, FAQ…) have
**🙈 Hide section** in the preview and Show/Hide toggles in the Page tab —
hidden, never deleted. Deletes/hides are draft-only until **Publish to live**;
**↩ Undo** or **Discard draft** brings things back.


## Add more Work example photos (2026-12-28)
In /edit, open the **Work** preview and tap **Photography** or **PhotoBooth**
to switch category — each shows its full example grid plus a dashed
**＋ Add [category] photos** card at the end. Tapping that card opens the
**Photos** tab at **Photography examples** / **PhotoBooth examples**.
Tap **📷 Add many photos** to upload several at once (or ＋ Add one photo),
check captions/focus, then **Publish to live**. There is no photo limit;
clients see every photo in the grid and can tap one to view it bigger.

## Work categories (2026-12-28)
Work now opens by category. Photography: Family Portrait, Graduation,
Business Portraits, Couples & Weddings, Maternity, Kids & Baby, Self
Portraits, Events. PhotoBooth: Wedding, Birthday, Graduation, Corporate,
Parties & Events, Backdrops & Strips. Tap a category card to open only that
category; swipe left/right, use arrows or thumbnails, counter shows
"2 of 5", and Book this look starts booking for that service.
In /edit Photos tab, each category can be added, renamed, reordered,
duplicated or deleted, with its own cover photo and photo list
(add many at once, caption, focus/zoom, reorder, delete). In draft preview,
the dashed card adds categories/photos and the category viewer has an
"Add photos to this category" button. Existing gallery photos were migrated
into categories; uploads keep the sharp 2400px pipeline.

### Edit / add / delete Work categories in /edit
Refresh /edit, open the **Work** draft preview, and tap **Photography** or
**PhotoBooth**. A gold **＋ Add Photography category** / **＋ Add PhotoBooth
category** button sits at the top of the grid (and a dashed add card at the
end) — tapping it creates the category in your draft and opens it in the
**Photos** tab with the name ready to type. Every category card in draft
preview has **✏️ Edit category**, **📷 Add photos**, **👁 View** (tests the
customer swipe viewer), and **🗑 Delete category** right on the card.
Tapping the card itself opens that category's editor. The Photos tab also
starts with a **Work category manager** with both Add buttons. Deletes ask
first, are draft-only until **Publish to live**, and **↩ Undo** brings a
deleted category back.
