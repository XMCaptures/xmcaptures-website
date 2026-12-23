# Calendar sync & availability blocking — XMCaptures

**Sor's rule (important): only a PAID deposit locks a date.**
A booking request/inquiry with no payment does **not** block the date — it stays
open for anyone else. First paid deposit gets the date. Every setup below must
follow this: auto-block only on a paid-deposit/confirmed event, never on an
inquiry or unpaid request.

## What works on the website right now (manual, no new account)

Site: https://xmcaptures-site.pages.dev · Editor: https://xmcaptures-site.pages.dev/admin

1. Customer picks service → package → **date + start time + how long** on the
   Book page. The site checks availability instantly.
2. When a deposit is **paid**, go to /admin → Website Content →
   **📅 Availability / Blocked Dates & Buffer Time** →
   **Blocked time slots** → Add: date, start, end, service,
   **Payment status = Paid**, Publish.
   - You may also add a request early with **Payment status = Pending** to keep
     track of it — pending does **not** block anyone. Flip it to Paid the
     moment the deposit lands.
   - Full day off / vacation / fully-booked day: **Blocked full days**
     (Owner block or Paid). Pending full days do not block.
3. **Buffer time:** `Buffer BEFORE` and `Buffer AFTER` are set to **60 / 60
   minutes** (1 hour each side for travel/setup/teardown). Change them anytime
   in the same section — 0, 30, 90, 120… Example: paid booking 2:00–6:00 PM
   with 60/60 buffers blocks new requests that touch **1:00–7:00 PM**.
   A request ending exactly at 1:00 PM or starting exactly at 7:00 PM is OK.
4. Also editable there: advance notice needed (days, default 7 — blocks that many days from today; 0=same day, 14=two weeks), earliest start / latest end time,
   and the "already locked in" message customers see.
5. Customers are told on the Book page: *"Sending a request does not reserve
   it — your date is locked in only when your deposit is paid. First paid
   deposit gets the date."* Blocked customers see only "unavailable" — your
   private notes and client names are never shown.

**Limit:** this list is manual. The static website cannot securely read your
private Google Calendar by itself (that would need a service/API key exposed
to visitors). Until a sync service below is connected, add/mark Paid as soon
as each deposit is received — that is the moment the date locks.

## True auto-sync options, ranked

### 1. Pixieset Studio Manager (recommended — you already pay for Pixieset)
Best fit: booking, deposit payment, contract, and calendar in one place, and a
session only blocks time once it is **confirmed/paid** — which matches the
paid-only rule. Inquiries/requests do not lock time.

Setup (Sor signs in; Genie can walk through it, no new subscription):
1. Studio Manager → **Bookings → Session Types**: create **Full Session Types**
   with real durations per package (e.g. Studio 20 min, Special 1 hr,
   PhotoBooth Digital/Print 2/3/4 hrs) with the deposit due at booking.
   Note: the current session types are deposit *requests* (1 hr / 30 min) —
   those do not represent real event length, so convert/replace them.
2. Put all session types on one **Shared Availability** schedule so a paid
   photography booking also blocks PhotoBooth at that time (you can only be
   in one place), and vice versa.
3. Each session type → **Booking Rules → buffer time**: set **60 minutes
   before and 60 minutes after** (change anytime there). Pixieset applies the
   buffer only after a session is confirmed/paid, and blocks the session +
   buffer across all session types.
4. **Bookings → Calendar → Calendar Sync → Connect Google Calendar**, then
   Calendar Sync → Edit: choose the calendar that receives confirmed
   sessions, and turn on **Check calendars for conflicts** so busy events on
   your Google Calendar remove those slots. (Apple/Outlook/Yahoo are
   read-only feeds — they do not block time; Google is the two-way one.)
   For days off without Google Calendar, use **Block Off Time** on the
   Calendar page.
5. Keep the website links as-is (Pixieset booking links in /admin → Site /
   Contact / Links), or paste the new session-type links there.
6. Test: book + pay a test deposit → slot + 1 hr buffers disappear for other
   customers and the event appears on Google Calendar. Send an unpaid
   request → the time must still show open. Cancel/refund the test.

Pixieset help: https://help.pixieset.com/hc/en-us/articles/12549814027277-Syncing-confirmed-sessions-to-your-calendar
and https://help.pixieset.com/hc/en-us/articles/27683087745549-Advanced-Options-for-your-Full-Session-Types

### 2. Cal.com (free for one person)
Good if you want a live calendar separate from Pixieset.
1. Create a free Cal.com account (Sor's account, Sor signs up) and connect
   **Google Calendar** (Settings → Calendars): pick the calendar that receives
   bookings and the calendars checked for conflicts. Busy events hide slots;
   a completed booking writes an event that blocks that time.
2. Create event types per package/duration. Each → **Limits & buffers**:
   buffer **before 60 / after 60**, minimum notice as desired.
3. **Paid-only rule:** enable payment (Stripe/PayPal) or "requires
   confirmation" so an unpaid request does not create a blocking event.
   Verify with a test: unpaid request = time stays open; paid = blocked
   with buffers. If a booking type blocks on request before payment, do not
   use that type for deposits.
4. Paste the link in /admin → Availability → **Cal.com booking link**. A
   "Book on our live calendar (Cal.com)" button appears on the Book page.
   Optionally also replace the Pixieset booking links in /admin → Site.

### 3. Calendly
Similar to Cal.com; free plan is limited (1 event type, 1 calendar), so
multiple package durations usually need a paid plan.
1. Connect Google Calendar (Availability → Calendar settings) for conflict
   checking; bookings are added to your calendar automatically.
2. Event type → More options → **Limits and buffers** → set buffer before/
   after (60/60). Optionally show buffers on the connected calendar.
3. **Paid-only rule:** use payment collection / approval so unpaid requests
   do not block; test unpaid vs paid exactly as above. Buffers only apply to
   Calendly bookings, and changing buffers later does not move buffers on
   existing bookings.
4. Paste the link in /admin → Availability → **Calendly booking link**.

### 4. Google Calendar Appointment Schedules
Simplest if you live in Google Calendar, weakest for packages/deposits.
1. Google Calendar (computer) → Create → **Appointment schedule**: duration,
   weekly availability, scheduling window/advance notice / minimum lead time (default 7 days), **buffer time**
   between appointments, maximum bookings per day.
2. Turn on **Check calendars for availability** (checking secondary calendars
   may need an eligible Google Workspace/Google One plan). Busy events and
   booked appointments remove those times; each appointment time can be
   booked only once.
3. **Paid-only rule:** there is no deposit step by default — a customer
   booking a slot blocks it immediately, paid or not. That conflicts with
   Sor's rule unless payments are collected another way first, so this is
   ranked last. Do not use it as the public booking link without deciding
   how deposits gate the block.

## Tentative holds (optional, only if Sor wants them)
Default: **no holds** — unpaid = open, first paid wins. If Sor ever wants a
courtesy hold (e.g. "hold 24 hours while you pay"), it must have an expiry:
note the expiry in the private note, keep Payment status = Pending (still
open on the website), and tell the customer in writing the exact expiry time
and that the date is not locked until the deposit is paid. Never mark Paid
before money is received.

## Daily habit until sync is connected
Deposit received → mark/add the slot **Paid** in /admin (1 minute) → date +
buffers are locked for everyone. Refund/cancel → delete the slot or flip it
back to Pending → time opens again.
