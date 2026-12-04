---
title: Send to Discord
updated: 12/03/2026 11:41 PM
description: Send qualifying feed articles to a Discord channel and test the message before enabling the rule.
tags:
  - actions
  - discord
  - rssrch
---

To share new entries with a channel, open **Tools → RSSrch → Edit Rules…** and choose a subscription or **Global Rules**. To share entries about one topic, create or select an Include condition for a term used by your feed, then attach the Discord action to it. Set a minimum score if you want to share only the higher-scoring matches. See [[Actions]] for how filtering and thresholds work together.

For a list of what you can put in a message, open [[Template Field Guide#Article and rule fields|Article and rule fields]]. It explains each placeholder, from `[TITLE]` and `[ABSTRACT]` to `[SOURCE]`, `[TAGS]` and `[SCORE]`.

## Connect a destination

1. In the Discord channel’s integration settings, create an incoming webhook for RSSrch and copy its URL. Saving it in RSSrch sets the webhook’s Discord name and avatar to RSSrch. If another tool already uses a webhook in that channel, creating a separate one lets it keep its own identity.
2. In the RSSrch Action, enable **Send to Discord**, open **Add webhook**, paste the URL and click the **Save** button beside it. The URL identifies the destination. The dropdown lists webhooks saved in this Zotero profile. RSSrch uses the webhook’s original name when available and adds its ID if needed to distinguish destinations. The same webhook can be selected again in other actions.
3. Expand **Message template** and choose a layout. New actions start with **Research** in the rich format.

| Preset | Choose it when readers need |
| --- | --- |
| Research | A linked paper title and as much of the abstract as fits, with journal, year, score and authors. |
| Research · Citation | A short bibliographic entry with authors and publication details. |
| General | A linked story or blog post with its summary, source and byline when available. |
| General · Headline | A quick link with the source and publication date. |

The full rich Research and General presets look for artwork in the feed entry, then for a share image on the linked page. When the card fits, the image appears below the linked title. A longer abstract can move the image to the end so the text fits in one card. Without suitable artwork, the text still posts. The compact rich Citation and Headline presets omit the story image. Enable **Bold rule terms and tags in the abstract** if readers should see why a passage is relevant. For a URL alone choose **None · [URL]**. To edit fields or save a named layout, see [[Template Field Guide]].

## Clean the abstract or summary

Under **Send to Discord**, just above **Message template**, check **Clean abstract and summary like the reader** to use the abstract body shown in the RSSrch reader. The checkbox starts off and is saved separately for each action. It works with rich embeds and Markdown.

If a feed puts a journal citation above the abstract or a line of identifiers below it, cleanup can remove those lines from `[ABSTRACT]`. Put `[DOI]`, `[PMID]` or `[PMCID]` elsewhere in the template if you want to show them. RSSrch can recover a missing identifier from an unambiguous citation header or footer.

The same checkbox applies to `[SUMMARY]` and `[DESCRIPTION]` in news or blog templates. RSSrch cleans the text before bolding matching terms or applying character limits, so a repeated byline or citation uses none of the summary’s budget. Cleanup affects the outgoing message only.

## Preview the current template

The top dropdown selects the template. The dropdown beside **Preview** selects the data used to fill it. Either sample works with any template.

- **Sample item · Research** fills the current template with a fictional study.
- **Sample item · General** fills it with a fictional feed story.
- **Selected feed article** uses a real item. Before opening **Edit Rules…**, select an article title in Zotero’s middle feed list. Selecting only its subscription or folder leaves the preview without an article.

Click **Preview** beside the data dropdown to render the current draft locally. You can do this before adding a webhook. To see the result in Discord, select the saved destination, preview the item, then click **Send test to Discord**. Anyone who can read that channel can see the test. The **Preview** button at the bottom of the rule editor tests filtering and scoring; see [[Preview and Rule Testing]].

![A sample research item fills the Research · Citation template. The outlined selector chooses the preview data.](<assets/images/RSSrch 1.2.2 - Discord template preview.png>)

Save the rule when ready. Saving an action does not post previously stored articles. Future qualifying arrivals can trigger it. RSSrch records successful delivery for the item and webhook so matching rules targeting the same webhook share a post.

## If a post is missing

Check that the article arrived after the rule was saved, processing was enabled, and the article passed the Global and feed filters, any linked Include condition, and the Action’s minimum score. **Preview** can display a selected article even when it would not qualify for automatic delivery.

**Webhook unavailable** means the saved destination could not be used. Select or save the intended webhook again. If RSSrch reports **Delivery unconfirmed. Check the Discord channel.**, look in that channel before sending a manual test. Discord may already have accepted the post. RSSrch avoids automatically repeating an uncertain delivery.

## Remove a saved webhook

Select the destination, click **Remove webhook**, and review the saved destination name and the count of saved actions that reference it in the confirmation. Removing it from RSSrch stops actions using it from posting there. Select a replacement in each action you want to keep sending. Manage the webhook itself in Discord’s channel settings.
