# Freelance Radar 31

Telegram bot + Cloudflare Worker for collecting public freelance job feeds.

## Current MVP
- Telegram webhook with /start, /help, /feed and admin-only /add.
- Scheduled RSS/Atom polling every 15 minutes.
- Keyword filtering for websites, Telegram bots and automation.
- Duplicate suppression and 30-day KV storage.
- Notifications to the configured admin chat.

## Cloudflare setup
1. Create a KV namespace named `freelance-radar-31`.
2. Replace `REPLACE_WITH_KV_NAMESPACE_ID` in `wrangler.toml` with its ID.
3. Add Worker secrets:
   - `BOT_TOKEN` — token from @BotFather.
   - `ADMIN_CHAT_ID` — your numeric Telegram chat ID (optional until first /start).
4. Set `RSS_FEEDS` to comma-separated public RSS/Atom URLs.
5. Deploy the Worker.
6. Open `https://YOUR-WORKER.workers.dev/setup` once to register the Telegram webhook.
7. Open the bot and send `/start`.

## Commands
- `/start` — start the bot and show chat ID.
- `/feed` — show latest collected orders.
- `/add Title | https://link | description` — manually add an order (admin only).

## Notes
Only public feeds and sources that permit automated access should be used. Do not put bot tokens in source files or commit them to Git.


## Market Hunter
- Manual catalogue for digital assets (websites, Telegram bots, SaaS, apps, source code and domains).
- Per-user asset storage in Cloudflare KV (`marketassets:<telegram-user-id>`).
- Deal calculator for acquisition cost, improvements, target resale price, ROI and payback.
- Asset statuses, source links, editing and deletion.
- Automatic marketplace collection is intentionally not enabled by default. Connect only documented APIs, feeds or sources that explicitly permit automated collection. Telderi terms restrict copying/systematizing marketplace content without permission.

## Unified CRM: duplicates, links, merge with rollback
Code: `src/crm.js`. Tests: `npm test` (Node 20+, no dependencies).
- Records are matched only by stable identifiers: email, Telegram username, phone. **Never by name.** A same-name pair without a shared identifier is shown as "weak" (information only).
- `GET /api/dashboard` additionally returns `salesClients` (read-only joined view with the reason for each link), `duplicates`, `ambiguousLinks` and `mergeLog`. Legacy KV keys (`contactbook:`, `client:`, `leads:`) are not migrated or rewritten by reading.
- Merge API (all actions require Telegram auth and are scoped to the user): `client_merge_preview` (writes nothing), `client_merge_apply` (needs the preview token and `confirm:true`; cards without a shared identifier also need `override:true`), `client_merge_rollback`, `client_merge_log`.
- A merge never deletes: secondary cards get `mergedInto` and are hidden, their deals are re-pointed to the primary card, every differing contact value is kept (`extraContacts` / notes), and a full snapshot is stored in `mergelog:<user>:<opId>` (included in backup/restore). Rollback restores the snapshot; it refuses to overwrite later edits unless forced and does not touch deal links you changed by hand.
