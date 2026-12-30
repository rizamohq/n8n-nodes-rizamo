# Changelog

## 0.5.0

- Pinterest: its options on Create Post (the board, from a list of the chosen account's boards, a board section, the Pin's title and link, a video's cover, and the AI labels) and the Pin format.
- Slack: its options on Create Post (the channel, from a list of the chosen workspace's public channels, or a private one's link or ID, link previews, and the name and picture on the message).
- Mastodon and Slack in account names, and the node's description lists every live network.

## 0.4.1

- Rizamo Trigger: the profiles it listens to are now under Options, as n8n's review asks. A trigger added before keeps its profiles; to choose others, add the trigger again.

## 0.4.0

- Discord: its options on Create Post (the channel, from a list of the chosen server's channels, a forum post's title and tags, a thread under the message, send without notifying, and announcements to following servers), and Discord in account names.

## 0.3.0

- Comment Automation: create, get, get many, update, delete, test a comment against it and get its runs. An automation answers comments with a keyword on Instagram and Facebook with a private message and a link, optionally after a follow or a tap.
- Link: get many, also the short links an automation or a post made.
- Account names for Bluesky and Telegram, and the node's description lists every live network.

## 0.2.0

- Google Business Profile: its options on Create Post (a button, an event's or an offer's title, start and end, an offer's coupon code, redeem link and terms) and the Event and Offer formats.
- Rizamo Trigger: Review Received and Review Updated.

## 0.1.1

- Create Post takes account IDs as a list or separated by commas, so an expression can map them from a sheet. The trigger takes profile IDs the same way.
- Five workflow templates in `templates/`.

## 0.1.0

- Rizamo node: posts (create as a draft, scheduled, queued or published now, get, get many, publish now, delete), media (upload, import from a URL, get), accounts, profiles, analytics, inbox threads, comments and short links.
- Rizamo Trigger: every Rizamo event, limited to some profiles if you choose, with each delivery's signature checked.
- Rizamo API credential (an API key).
