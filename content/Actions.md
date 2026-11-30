---
updated: 11/30/2026 10:10 AM
title: Actions
description: Respond to newly added admitted feed items with score thresholds, rule conditions, Zotero alerts, automatic My Library saves, and manual tags.
siteurl: https://solvesaint.github.io/RSSrch-for-Zotero/actions
tags:
  - actions
  - alerts
  - automation
  - rules
  - research-workflow
  - rssrch
---

Use **Tools → RSSrch → Edit Rules… → 3 Actions** to respond when a newly received feed article passes its Include and Exclude rules. RSSrch uses the article’s final [[Relevance Scoring|score]]. If the article is queued for a details lookup, RSSrch evaluates it after that attempt finishes.

## Set up an Action

1. Choose **Global Rules** for all processed feeds, or choose one subscription. Click **Add Action** and give the rule a recognizable name.
2. Enter a **Minimum score** if the effect should apply only above a threshold. The threshold is inclusive. A minimum of 8 accepts an article scoring exactly 8.
3. Add any further conditions. Choose **All conditions match** to require every condition or **Any condition matches** to accept one. Leaving both the score and conditions blank matches every new admitted article in scope.
4. Select the effects, enable the Action, and click **Save**.

| Effect | Result |
| --- | --- |
| **Show Zotero alert** | Displays the article title, score and matching Action name. Nearby alerts can appear together. |
| **Add to “My Library”** | Queues a library save. A matching library item can be reused. Attachment and PDF availability depend on the source. |
| **Add manual tag** | Adds the specified tag to the original **feed item**. A library copy is filed separately. |

**Example.** To flag high-ranking reviews for a reading list, set the minimum to 8, add a condition on **Section / Article Type** for *Review*, and select **Show Zotero alert** and **Add manual tag** with the value `priority-review`. A new admitted review scoring 8 triggers both effects. A review scoring 7 triggers neither.

## When an Action runs

Global and feed Actions can both match. RSSrch decides which rules match before applying effects, so a tag added by one Action cannot trigger another in the same pass. Multiple save requests for the same article share one save. RSSrch records completed effects individually to avoid repeating an alert, tag or save.

Actions require effective **RSSrch Processing** for the feed. Turning off **Apply Filters** can make a rejected paper visible, but its Action still requires admission. [[Preview and Rule Testing|Preview]] tests filtering and scores without firing effects. Saving an Action or changing its threshold leaves historical articles alone. To file a paper already in the list, use the [[Reader Workflow|Reader]].
