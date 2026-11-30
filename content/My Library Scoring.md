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
2. Under **Rules used to score My Library**, choose **Global Rules**, **My Library**, or **Global Rules + My Library**. Choose Global Rules to reuse your feed-wide concepts. Choose My Library to build a separate model for saved papers.
3. Use **Add Concept** to define library-specific matches and weights. Click **Save**.

![The My Library rule scope with the three scoring sources expanded](<assets/images/RSSrch 1.2.0 - My Library score sources.png>)

With both sources selected, matching concepts from each contribute points. If you put the same concept in both models it can contribute twice. The configured article-type adjustment applies once. Feed-specific rules apply only to their feed. The My Library editor offers scoring only.

## Read a score

In My Library or a personal collection, click the **Score** column header to sort numerically. Use the column picker if the column is hidden. Pinned rows keep their priority. Unscored rows, including notes, follow scored papers in either direction. A score of zero is a calculated result. While RSSrch calculates or sorts scores, look for the activity spinner on the **My Library** tab, or in the toolbar when separate tabs are off.

Right-click a saved paper and choose **Score Breakdown** to see which concepts matched and how article type contributed. In the example, the saved paper earns **+12** from two title matches, *estuary* (+8) and *salinity* (+4).

![Maximized My Library with saved items behind Score Breakdown, showing two matching concepts worth +8 and +4 and a total of +12](<assets/images/RSSrch 1.2.0 - My Library score breakdown.png>)

To give a local assistant access to these results, enable **Read My Library scores** as well as scoring and **Read RSSrch Data**. Use [[Backend Commands#query|query]] to list scores or [[Backend Commands#get|get]] to read one saved paper. See [[Assistant Access]] for connection setup.
