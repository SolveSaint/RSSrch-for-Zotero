---
updated: 2026-11-30
title: Include and Exclude Rules
description: Control which feed items are admitted by the RSSrch research model using Include admission gates and Exclude hard vetoes.
siteurl: https://solvesaint.github.io/RSSrch-for-Zotero/include-and-exclude-rules
tags:
  - include
  - exclude
  - admission
  - filtering
  - rules
  - rssrch
---

Open **Tools → RSSrch → Edit Rules…**, choose a Global or feed scope, and select **1 Filtering**. Use **Include** for evidence an article must contain and **Exclude** for evidence that disqualifies it. Leave Include empty to admit articles by default. An empty Exclude section rejects nothing.

**Example.** To show papers about motor neurons, add an Include condition on **Abstract** for *motor neuron*. To keep papers available even when their abstracts lack that phrase, leave Include empty and award points for *motor neuron* in a [[Relevance Scoring|scoring concept]]. A positive score cannot rescue a paper rejected by filtering.

## Combine conditions

Click **Add Condition** and choose a field. Available fields include Title, Abstract, Author, URL, Publication / Source, Publisher, Section / Article Type, DOI and the three [[Feed Subjects and Tags|tag fields]].

| Section setting | When the section matches |
| --- | --- |
| **Any condition matches** | At least one active condition matches. |
| **All conditions match** | Every active condition matches. |
| **No conditions match** | None of the active conditions match. |

A matching Include section passes the paper. A matching Exclude section rejects it. Each active Global and feed Include gate must pass, and an Exclude match at either scope vetoes the paper. For example, a feed-specific Include cannot undo a Global exclusion.

## Match words, phrases or missing values

Choose **contains** for a substring or **contains whole word** to avoid partial matches. Other operators test the beginning or end of a field, equality, a regular expression, or whether the field is empty. Enter one term or phrase per line. **Any term** accepts alternatives within that condition. **All terms** requires every term in the selected field.

Spaces stay inside a phrase. Commas, semicolons and line breaks separate entries. Enclose a phrase containing a separator in double quotes. Literal operators treat straight and curly apostrophes alike. Use **Case sensitive** when capitalization matters. In whole-word matching, short all-capital acronyms of two to five ASCII letters retain exact case, so `ALS` and `als` can differ.

## Require nearby evidence or negate a test

Choose **co-occurs within**. Use **Add Group** for each idea that must appear and **Add Alternative** for another way to express the same idea. Select **Same sentence** or **Word window**. For a word window, enter the maximum number of words that may span the matches. For example, *soil moisture* and *measured* fit in the four-word window “soil moisture was measured.” The window includes the words inside each phrase. One alternative from every group must fit together.

**Negate Condition** reverses the result of the entire condition. A negated **Any term** test passes when none of its terms appears. An empty abstract can therefore pass a negated text test. To require an abstract as well, add **is not empty** and choose **All conditions match**.

Use [[Preview and Rule Testing|Preview]] to inspect the tested text before saving. **Settings → RSSrch → Feed View → Apply Filters** controls whether rejected papers are hidden in feed lists and counts. Turn it off to inspect those articles. [[Actions]] still require admission.
