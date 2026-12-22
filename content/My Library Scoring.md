---
title: My Library Scoring
updated: 2026-12-22
description: Rank saved papers and collection members using Global Rules, My Library concepts or both.
tags:
  - my-library
  - scoring
  - rssrch
---

Enable **Settings → RSSrch → My Library → Score My Library items** to rank papers you have already saved. The same score follows a paper into its collections.

## Choose which rules count

1. Open **Tools → RSSrch → Edit Rules…** and choose **My Library** under **Rule scope**.
2. Under **Rules used to score My Library**, choose **Global Rules** to reuse your global concepts, **My Library** for library-specific concepts, or **Global Rules + My Library** to use both.
3. If the chosen option uses library-specific concepts, use **Add Concept** to define them. Click **Save**.

![Scoring source menu for My Library](<assets/images/RSSrch 1.2.0 - My Library score sources.png>)

With **Global Rules + My Library**, a concept defined in both models can contribute points twice. The article-type adjustment applies once. Feed-specific rules apply to their subscription.

## Read a score

In My Library or a personal collection, click **Score** to sort by score. If the column is hidden, enable it in the column picker.

Pinned rows keep their priority. Unscored items, including notes, follow scored papers in either sort order. A paper with a calculated score of zero sorts with the scored papers.

Right-click a saved paper and choose **Score Breakdown** to see which concepts matched and how article type contributed. The same command works when one article is selected under **Feeds**. There the popup shows the subscription, matching Global and feed concepts, article-type adjustments and the feed article’s total. My Library uses the scoring sources selected above.

For example, the feed article below earns **+8** for *migration* and **+4** for *coastal* in the title. Both matches come from Global Rules. If you use only My Library concepts for saved papers, those same rules won’t contribute to the saved paper’s score.

![Score Breakdown for Spring migration along coastal wetlands. Two Global Rules add up to +12.](assets/images/rssrch-1-2-4-score-breakdown.webp)

To give a local assistant access to these results, enable **Read My Library scores** as well as scoring and **Read RSSrch Data**. Use [[Backend Commands#query|query]] to list scores or [[Backend Commands#get|get]] to read one saved paper. See [[Assistant Access]] for connection setup.
