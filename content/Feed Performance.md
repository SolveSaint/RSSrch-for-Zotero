---
title: Feed Performance
updated: 2026-12-11
description: Read score dashboards, compare subscriptions and export the evidence behind a feed ranking.
tags:
  - feeds
  - scoring
  - rssrch
---

Open **Score Metrics** on a feed or folder to see its current totals. RSSrch refreshes them automatically as scores change.

In the dashboard table, the signed number beside each feed name is its total score across stored feed items. The far-right number is the sidebar’s item count after the active visibility filters. For example, switching to **Unread Only** can lower the count while the score still includes read papers. With **Hide Duplicates** enabled, a folder can count one article shared by two feeds once even though it appears in both subscriptions’ counts.

RSSrch reads cached scores first and fills in missing scores in the background. A dash in a score cell means its total is pending or unavailable; a numeric zero is a completed total. Click either **RSSrch Processing** or **Score Metrics** to fold the pair. The chevron beside **Feeds** folds the table independently. These choices carry over when you select another feed or folder.

**Total Score** adds the scores recorded under the current rules. **High-Scoring Articles** counts papers that reach the threshold. **Hit Rate** is the percentage of scored papers that reach it. **Max Score** is the highest individual score.

Open **Tools → RSSrch → Feed Performance…** to compare subscriptions over time. A paper’s [[Relevance Scoring|Relevance Score]] describes how it matches your model. Feed Performance summarizes the papers a subscription has produced.

Set **High-score threshold** to the lowest score you consider a useful match. The default is **8**. Changing the threshold updates the ranking and the dashboard’s high-scoring count and hit rate. An Action’s minimum score is set separately in [[Actions]]. Click a column heading to sort.

![Feed Performance with the threshold set to 8. Coastal Birds has three scored articles, two at or above 8, and a 66.7% hit rate.](assets/images/rssrch-1-2-3-feed-performance.png)

With the threshold set to **8**, two of the three Coastal Birds articles qualify. Read across that row to compare **Scored**, **≥8** and **Hit %**.

If no scores have been recorded, opening Feed Performance can start the history with articles already stored. Use **Recalculate Scores** in this window to update scores across subscriptions.

## Interpret a ranking

- **Yield and precision.** Look at both the number of high-scoring papers and their share of the feed. A broad journal can deliver more valuable papers than a narrow feed even if its median score is lower.
- **Strongest papers.** **P90** is the 90th percentile. About nine out of ten scored papers fall at or below it. **Top 10 Mean** averages the ten highest scores, or all scores if there are fewer than ten. Compare these with **Max** to see whether one exceptional paper is driving the result.
- **Time observed.** **Backlog** counts articles already present when tracking began. **New Articles** counts later arrivals. Use **Tracking Stage** alongside **Assessment**. A large backlog can show strong matches immediately, but a **Low yield** assessment requires evidence from articles that arrived during tracking.
- **Changes to rules.** Scores from different model configurations can differ for the same paper. Compare results under the same configuration where possible. Historical observations can outlive the articles retained in Zotero.

## Export for review

Choose **Export for AI…** in Feed Performance, or **Tools → RSSrch → More → Export → Feed Analysis Package…**. RSSrch refreshes the scores and saves a ZIP with the ranking, article history, rules, settings and a guide to interpreting the results.

For command-line rankings, history and recalculation, see [[Backend Commands#Compare feeds and recalculate scores|Feed Performance commands]].
