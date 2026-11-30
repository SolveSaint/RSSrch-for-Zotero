---
title: Feed Performance
updated: 2026-11-30
description: Read score dashboards, compare subscriptions and export the evidence behind a feed ranking.
tags:
  - feeds
  - scoring
  - rssrch
---

Select a feed or folder and use **Calculate Scores** in its dashboard. Use **Recalculate Scores** after changing your model or when you want a fresh calculation. The calculation covers the selected scope. Opening the dashboard alone does not run a library-wide recalculation.

Open **Tools → RSSrch → Feed Performance…** to compare subscriptions over time. A paper’s [[Relevance Scoring|Relevance Score]] describes how it matches your model. Feed Performance summarizes the papers a subscription has produced.

Set **High-score threshold** to the score that counts as a useful hit, then click a column heading to sort. For example, compare the number at or above the threshold with **Hit %** to see both volume and consistency. When no feed has any recorded scores yet, opening Feed Performance can initialize the history from stored items.

## Interpret a ranking

- **Yield and precision.** Look at both the number of high-scoring papers and their share of the feed. A broad journal can deliver more valuable papers than a narrow feed even if its median score is lower.
- **Strongest papers.** Check the upper end of the distribution, recent high-value hits and the underlying item history. One exceptional paper can explain a high maximum.
- **Time observed.** The initial corpus comprises items already present when tracking began. Prospective observations are later arrivals. A feed with two days of tracking offers little evidence about its long-run yield.
- **Changes to rules.** Scores from different model configurations can differ for the same paper. Compare results under the same configuration where possible. Historical observations can outlive the articles retained in Zotero.

## Export for review

Choose **Export for AI…** in Feed Performance, or **Tools → RSSrch → More → Export → Feed Analysis Package…**. The ZIP includes the ranking, item-level history, rules, settings and interpretation guide. Use it to review which subscriptions deliver papers useful to your research. Feed Performance leaves subscription decisions to you. For command-line rankings, history and recalculation, see [[Backend Commands#Compare feeds and recalculate scores|Feed Performance commands]].
