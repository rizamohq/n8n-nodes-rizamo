<p align="center"><img src="nodes/Rizamo/rizamo.svg" width="64" height="64" alt="Rizamo"></p>

# n8n-nodes-rizamo

[![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/rizamohq/n8n-nodes-rizamo)

The [Rizamo](https://rizamo.com) nodes for [n8n](https://n8n.io): publish and schedule social posts on Instagram, Facebook, TikTok, Threads, LinkedIn, YouTube, Google Business Profile, Pinterest, X, Bluesky, Telegram, Discord, Mastodon and Slack, answer comments, messages and reviews, run comment automations, and read analytics, from your workflows.

- **Rizamo:** posts, media, accounts, profiles, analytics, the inbox, comments, comment automations and short links.
- **Rizamo Trigger:** starts a workflow when a post goes out or fails, a comment, message or review arrives, or an account disconnects.

## Installation

The node is verified by n8n. On n8n Cloud or self-hosted n8n, open the nodes panel, search **Rizamo**, pick it under **More from the community** and choose **Install**. An owner or admin installs it.

On older self-hosted n8n, open **Settings**, then **Community Nodes**, choose **Install** and enter:

```text
@rizamohq/n8n-nodes-rizamo
```

Or follow n8n's [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/).

## Credentials

1. In Rizamo, open **Developers** and create an API key. It starts with `rz_live_` and is shown once.
2. In n8n, add a **Rizamo API** credential and paste the key.

A key does at most what the person who made it can do: only their profiles. Limit it to some profiles or [scopes](https://docs.rizamo.com/authentication#scopes) when you create it.

## Operations

| Resource | Operations |
|---|---|
| Post | Create (save as draft, schedule, add to the queue or publish now), get, get many, publish now, delete |
| Media | Upload a binary file, import from a URL, get |
| Account | Get, get many, get TikTok creator info |
| Profile | Get, get many |
| Analytic | Overview of a period against the one before, post performance |
| Inbox Thread | Get many, get, reply, mark done |
| Comment | Hide, unhide, delete |
| Comment Automation | Create, get, get many, update, delete, test a comment, get runs |
| Link | Create a short link, get its clicks, get many |

The trigger offers every Rizamo event, such as `post.published`, `post.failed`, `post.target.failed`, `comment.received`, `message.received`, `comment_automation.sent` and `account.disconnected`, and can be limited to some profiles.

## Usage

**Files from earlier nodes.** Create Post takes binary fields (for example `data`, or `data, data2` for a carousel) and uploads them first. JPEG, PNG, WebP, MP4 and MOV, up to 4 GB.

**TikTok.** TikTok has no defaults: under TikTok Options add each choice the post needs (comments, Duet, Stitch, your brand, branded content, AI-generated, privacy for photos) and Consent, which says the account's owner agreed to these choices and TikTok's Music Usage Confirmation. Get TikTok Creator Info shows what the account allows. Or choose Send to TikTok Inbox, and the owner finishes the post in the TikTok app. Rizamo's error names any choice that is missing.

**YouTube.** Made for Kids is required to schedule or publish.

**Google Business Profile.** Choose Event or Offer as the format for those; both need a title, a start and an end, and an offer also needs a coupon code, a redeem link or terms. A button (Book, Order Online, Buy, Learn More, Sign Up, Call Now) goes on updates and events.

**Pinterest, Discord and Slack.** Every Pin needs its board, and every Discord or Slack message its channel, with no default. Choose them under each network's options, from lists of the accounts chosen in Accounts. A private Slack channel is not listed: type `/invite @Rizamo` in it, then give its link or ID with an expression.

**Comment automations.** On Instagram and Facebook, a comment with one of the keywords gets a private message with a link ("comment GUIDE and get the link"). Choose every post, one post, or the next post the account publishes. Additional Fields add public replies, a follow gate, a tap before the link, a link reminder and the link's UTM tags. Create them paused, try a comment with Test, then set Status to Active. Get Runs shows what each comment got, and Link's Get Many with Made For gives the automation's short links and their clicks.

**Retries.** Every write sends an idempotency key, so when n8n tries a node again in the same execution, Rizamo answers with the first result instead of posting twice.

**The trigger** needs an address Rizamo can reach: https on the public internet. n8n Cloud and most hosted n8n have one; on your own computer, use a tunnel. Activating a workflow creates a webhook endpoint in Rizamo (shown under Developers, named after the workflow), and deactivating it deletes it. Each delivery's signature is checked.

## Templates

Seven workflows to import, each with a sticky note on setup: blog RSS to the queue, clients' posts from Google Sheets with what went live written back, Shopify products as they go live, each client's weekly report to Slack, comments sorted by AI with replies approved in Slack, a Hotmart or Kiwify launch with a comment-to-DM, and each day's Hotmart or Kiwify sales per network next to the clicks. See [templates](templates/).

## Compatibility

Built with n8n's node CLI 0.56 and tried on n8n 2.47 as an installed community package.

## Resources

- [Rizamo API docs](https://docs.rizamo.com), and as text for agents: [llms.txt](https://docs.rizamo.com/llms.txt)
- [Webhooks](https://docs.rizamo.com/webhooks)
- [n8n community nodes](https://docs.n8n.io/integrations/#community-nodes)
- Support: hi@rizamo.com

## License

[MIT](LICENSE). The Rizamo name and logo are not covered by it.
