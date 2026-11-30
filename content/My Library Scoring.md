---
title: My Library Scoring
updated: 2026-11-30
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

With **Global Rules + My Library**, matching concepts from each contribute points. If you put the same concept in both models it can contribute twice. The configured article-type adjustment applies once. Feed-specific rules apply only to their feed. The My Library editor offers scoring only.

## Read a score

In My Library or a personal collection, click the **Score** column header to sort numerically. Use the column picker if the column is hidden. Pinned rows keep their priority. Unscored rows, including notes, follow scored papers in either direction. A score of zero is a calculated result. While RSSrch calculates or sorts scores, look for the activity spinner on the **My Library** tab, or in the toolbar when separate tabs are off.

Right-click a saved paper and choose **Score Breakdown** to see which concepts matched and how article type contributed.

![Score Breakdown showing how two title matches contribute to a saved paper’s score](<assets/images/RSSrch 1.2.0 - My Library score breakdown.png>)

To give a local assistant access to these results, enable **Read My Library scores** as well as scoring and **Read RSSrch Data**. Use [[Backend Commands#query|query]] to list scores or [[Backend Commands#get|get]] to read one saved paper. See [[Assistant Access]] for connection setup.
