---
title: Feed Performance
updated: 2026-11-30
description: Read score dashboards, compare subscriptions and export the evidence behind a feed ranking.
tags:
  - feeds
  - scoring
  - rssrch
---

Select a feed or folder and choose **Calculate Scores** in its dashboard. After changing the model, use **Recalculate Scores** to update that feed or folder.

**Total Score** adds the scores recorded under the current rules. **High-Scoring Articles** counts papers that reach the threshold. **Hit Rate** is the percentage of scored papers that reach it. **Max Score** is the highest individual score.

Open **Tools → RSSrch → Feed Performance…** to compare subscriptions over time. A paper’s [[Relevance Scoring|Relevance Score]] describes how it matches your model. Feed Performance summarizes the papers a subscription has produced.

Set **High-score threshold** to the lowest score you consider a useful match. The default is **8**. Changing the threshold updates the ranking. Click a column heading to sort.

If no scores have been recorded, opening Feed Performance can start the history with articles already stored. Use **Recalculate Scores** in this window to update scores across subscriptions.

## Interpret a ranking

- **Yield and precision.** Look at both the number of high-scoring papers and their share of the feed. A broad journal can deliver more valuable papers than a narrow feed even if its median score is lower.
- **Strongest papers.** **P90** is the 90th percentile. About nine out of ten scored papers fall at or below it. **Top 10 Mean** averages the ten highest scores, or all scores if there are fewer than ten. Compare these with **Max** to see whether one exceptional paper is driving the result.
- **Time observed.** **Backlog** counts articles already present when tracking began. **New Articles** counts later arrivals. Use **Tracking Stage** alongside **Assessment**. A large backlog can show strong matches immediately, but a **Low yield** assessment requires evidence from articles that arrived during tracking.
- **Changes to rules.** Scores from different model configurations can differ for the same paper. Compare results under the same configuration where possible. Historical observations can outlive the articles retained in Zotero.

## Export for review

Choose **Export for AI…** in Feed Performance, or **Tools → RSSrch → More → Export → Feed Analysis Package…**. RSSrch refreshes the scores and saves a ZIP with the ranking, article history, rules, settings and a guide to interpreting the results.

For command-line rankings, history and recalculation, see [[Backend Commands#Compare feeds and recalculate scores|Feed Performance commands]].
