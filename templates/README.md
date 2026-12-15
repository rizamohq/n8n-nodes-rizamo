# Templates

Workflows for [n8n.io/workflows](https://n8n.io/workflows) that use the Rizamo node. Import one in n8n with **Import from File**, then follow its sticky note.

## Share new blog articles on social media from RSS with Rizamo

`blog-rss-to-social-queue.json`

![The workflow in n8n](images/blog-rss.png)

Each new article in your blog's RSS feed becomes a post in your Rizamo queue, with the image the article shares. Articles with an image go to every account you choose, Instagram included; the others go to text accounts such as Facebook and Threads.

## Schedule clients' social posts from Google Sheets and track what went live with Rizamo

`agency-google-sheets-to-scheduled-posts.json`

![The workflow in n8n](images/agency-sheets.png)

For agencies: each row of a Google Sheet with Status Ready becomes a scheduled post on the client's Rizamo profile, found by its name, on the networks the row names, with its images or video. When every network is done, the row shows Published with each network's link, or what failed and why, and a failure goes to Slack.

## Post Shopify products to Instagram and Facebook with AI captions and tracked links via Rizamo

`shopify-new-product-to-social.json`

![The workflow in n8n](images/shopify.png)

When a Shopify product goes live, whether it was created active or published later from a draft, Rizamo adds a post with up to four photos to your profile's queue, once per product. OpenAI writes the caption, and the price and a Rizamo short link with UTM tags follow it, so Shopify shows the sales the post brings.

## Send each client's weekly social media report to Slack with an AI summary using Rizamo

`weekly-social-report-to-slack.json`

![The workflow in n8n](images/weekly-report.png)

Every Monday at 8:00, one Slack message per Rizamo profile: two sentences from OpenAI on what changed most, then views, reach, engagements, posts and followers against the week before, each network's numbers and the week's top three posts.

## Triage social media comments with AI, hide spam and approve replies in Slack with Rizamo

`ai-comment-replies-approved-in-slack.json`

![The workflow in n8n](images/ai-comment-replies.png)

Each new comment on Instagram, Facebook, TikTok, YouTube or Threads is read with its thread and sorted by OpenAI. Replies are drafted and posted only after someone chooses Reply in Slack, spam is hidden, complaints go to Slack, and what is handled is marked done in Rizamo's inbox.

## Launch a Hotmart or Kiwify product on Instagram, Facebook and Threads with an EU QUERO comment-to-DM via Rizamo

`hotmart-kiwify-launch-with-comment-to-dm.json`

![The workflow in n8n](images/hotmart-kiwify-launch.png)

A form takes the product, its checkout link, a caption and an image. One post on Instagram and Facebook asks people to comment EU QUERO, and Rizamo answers each comment with a private message holding the link behind a button, plus a public reply. Threads gets a post with a short link that counts clicks, and TikTok a draft. Each network's link carries its own `src`, which Hotmart and Kiwify keep on each sale.

## Send daily Hotmart or Kiwify sales per network with Rizamo link clicks to Telegram

`hotmart-kiwify-daily-sales-per-network.json`

![The workflow in n8n](images/hotmart-kiwify-daily-sales.png)

Every morning, yesterday's sales of one product from Hotmart or Kiwify, grouped by the `src` on each sale, next to yesterday's clicks on the Rizamo links to the same checkout, comment-to-DM links included. One Telegram message with each network's clicks, sales and revenue, then the total.
