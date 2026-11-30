---
updated: 2026-11-30
title: Relevance Scoring
description: Rank admitted feed items using weighted research concepts, Global and feed-specific scoring rules, and automatic article-type scoring.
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

1. Open **Tools → RSSrch → Edit Rules…**, choose a scope and select **2 Score → Add Concept**.
2. Name the concept, assign points, and enter terms or phrases that express the same idea. A concept earns its weight **once per paper**, even if several synonyms match.
3. Use multiple conditions when a concept needs context. **All** requires every condition. **Any** accepts a match in one of them. Conditions support the same fields, negation and proximity tests as [[Include and Exclude Rules]].
4. Click **Preview** at the bottom of the editor and inspect **Rule Details** on a paper you recognize. Click **Save** once the contributions match the intended ranking.

In this example, **Estuaries** awards +8 for *estuary* in a title. **Water measurements** awards +4 for *salinity* or *temperature*. A title containing both measurement terms still earns +4 from that concept. If the same +4 concept appears in both Global and feed rules, it can contribute +8.

![Four Global scoring concepts weighted +8, +4, +2 and +1 in Edit Rules](<assets/images/RSSrch 1.2.0 - Scoring concepts.png>)

The editor suggests weights such as +8 for a core concept and +1 for a weaker signal. Negative weights reduce priority. Use **Find concept or term…**, **Expand all** and **Collapse all** to navigate a larger model.

## Article-type weights

Open **Edit Rules… → More → Article Type Scores…** to change the weights, enable or disable the adjustment, or change title fallback. RSSrch checks the structured **Section / Article Type** first. An unrecognized structured value stays neutral. When that field is empty, title fallback can classify a paper from its title.

| Default points | Article types |
| ---: | --- |
| 0 | Article / Original Article |
| −1 | Systematic Review, Meta-Analysis |
| −2 | Review, Letter, Perspective, Case Report |
| −4 | Editorial, Commentary, Protocol |
| −8 | Correction, Erratum / Corrigendum, Retraction |

## Read the result

The Score column defaults to visible in feeds with applicable scoring rules. Open the column picker at the right end of the headers to show **Score**. Click **Score** to sort numerically and click again to reverse the order. When you reopen Feeds with Score sorting selected, cached scores appear first and the order updates as missing scores become available. Open **Score Breakdown** in the [[Reader Workflow|Reader]] to see which concepts matched and how much each contributed. A details update can change a score when it adds evidence such as a title or abstract.

![Four example articles ranked by RSSrch at +12, +4, +3 and +2](<assets/images/RSSrch - Item List - Score Column Example.png>)

*Seasonal changes in estuary salinity* ranks first. Its title matches **Estuaries (+8)** and **Water measurements (+4)** for **+12**. The stream-temperature paper matches only **Water measurements**, for **+4**.

For saved papers and collections, enable [[My Library Scoring]]. To compare which subscriptions produce high-scoring papers over time, see [[Feed Performance]].
