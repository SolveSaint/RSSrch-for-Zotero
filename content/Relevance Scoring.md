---
updated: 2026-12-03
title: Relevance Scoring
description: Rank feed articles by matching research concepts and adjusting scores by article type.
siteurl: https://solvesaint.github.io/RSSrch-for-Zotero/relevance-scoring
tags:
  - relevance
  - scoring
  - rules
  - ranking
  - research-model
  - rssrch
---

A feed paper’s score is the sum of its matching Global concepts, matching feed-specific concepts, and any article-type adjustment. Sort the **Score** column to bring higher-ranking papers to the top. An article can score zero, and a negative score lowers its rank. [[Include and Exclude Rules|Filtering]] determines whether it appears.

## Build a scoring concept

1. Open **Tools → RSSrch → Edit Rules…**, choose **Global Rules** or a subscription, then select **2 Score → Add Concept**.
2. Name the concept, assign points, and enter terms or phrases that express the same idea. A concept earns its weight **once per paper**, even if several synonyms match.
3. Use multiple conditions when a concept needs context. **All** requires every condition. **Any** accepts a match in one of them. Conditions support the same fields, negation and proximity tests as [[Include and Exclude Rules]].
4. Click **Preview** at the bottom of the editor and inspect **Rule Details** on a paper you recognize. Click **Save** once the contributions match the intended ranking.

A concept defined in both Global Rules and a subscription can contribute twice. For example, a matching +4 concept in each scope adds 8 points.

![Title-matching concepts and their assigned weights](<assets/images/RSSrch 1.2.0 - Scoring concepts.png>)

Give stronger matches more points. Use a negative weight to lower an article’s priority.

In a large model, use **Find concept or term…**, **Expand all** and **Collapse all** to navigate the concepts.

## Article-type weights

Open **Edit Rules… → More → Article Type Scores…** to adjust weights, turn article-type scoring on or off, or choose whether to use the title when the article type is missing.

RSSrch checks **Section / Article Type** first. An unrecognized value adds no points. If the field is empty and title fallback is enabled, RSSrch can use the title to classify the paper.

| Default points | Article types |
| ---: | --- |
| 0 | Article / Original Article |
| −1 | Systematic Review, Meta-Analysis |
| −2 | Review, Letter, Perspective, Case Report |
| −4 | Editorial, Commentary, Protocol |
| −8 | Correction, Erratum / Corrigendum, Retraction |

## Read the result

Feeds with scoring rules show the **Score** column by default. If it is hidden, enable **Score** in the column picker at the right end of the headers. Click **Score** to sort and click again to reverse the order.

When you reopen Feeds with this sort selected, RSSrch uses cached scores first and updates the order as missing scores become available. A new title or abstract can also change a score. Enable **Highlight article** on a concept to color matching articles in the feed list. To highlight by total score, set a minimum score on an [[Actions|Action]] and enable its highlight. If the paper matches several colors, see [[Actions#Highlight matching rows|how RSSrch chooses the row color]]. Open **Score Breakdown** in the [[Reader Workflow|Reader]] to check which concepts contributed.

![Feed articles sorted by Score, highest first](<assets/images/RSSrch - Item List - Score Column Example.png>)

For saved papers and collections, enable [[My Library Scoring]]. To compare which subscriptions produce high-scoring papers over time, see [[Feed Performance]].
