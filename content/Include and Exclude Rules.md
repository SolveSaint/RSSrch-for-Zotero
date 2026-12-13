---
updated: 2026-12-12
title: Include and Exclude Rules
description: Choose which articles appear in your feeds by matching words, phrases and other conditions.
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

To try a simple title filter, choose **Title**, leave the operator on **contains**, and enter `migration`. Run [[Preview and Rule Testing#Test a change before saving|Preview]] to see which articles pass.

![Include condition with Title and contains selected and the single term migration entered.](assets/images/rssrch-1-2-3-include-condition.png)

**Example.** To show papers about motor neurons, add an Include condition on **Abstract** for *motor neuron*. To keep papers available even when their abstracts lack that phrase, leave Include empty and award points for *motor neuron* in a [[Relevance Scoring|scoring concept]]. A positive score cannot rescue a paper rejected by filtering.

To color articles that match an Include condition, enable **Highlight article** and choose a color. Open **Actions** on an Include condition to attach a highlight, tag, or other response to that specific match. The same action is editable in the [[Actions|Actions tab]]. You can attach several actions to one Include condition. An Exclude match vetoes delivery even if that Include condition matched. See [[Actions#Attach actions to an Include condition]].

## Combine conditions

Click **Add Condition** and choose a field. Available fields include Title, Abstract, Author, URL, Publication / Source, Publisher, Section / Article Type, DOI and the three [[Feed Subjects and Tags|tag fields]].

| Section setting | When the section matches |
| --- | --- |
| **Any condition matches** | At least one active condition matches. |
| **All conditions match** | Every active condition matches. |
| **No conditions match** | None of the active conditions match. |

An article must pass every active Include section that applies to it, both Global and feed-specific. An Exclude match at either scope hides the article.

## Match words, phrases or missing values

Choose **contains** to match part of a word or **contains whole word** to match a complete word. Other operators test the start or end of a field, an exact value, a regular expression, or an empty field.

Enter one term or phrase per line. **Any term** accepts any of the entries. **All terms** requires them all in the selected field. Spaces stay inside phrases. Commas, semicolons and line breaks separate entries, so enclose a phrase containing a separator in double quotes.

Literal matching treats straight and curly apostrophes alike. It also treats a hyphen and an en dash alike, so a scoring term such as `redox-sensitive` matches `redox–sensitive`. Choose **Case sensitive** when capitalization matters. Whole-word matching preserves exact case for all-capital acronyms of two to five ASCII letters, so `ALS` and `als` can differ.

## Require nearby evidence or negate a test

Choose **co-occurs within**. Use **Add Group** for each idea that must appear and **Add Alternative** for another way to express that idea. At least one alternative from every group must appear within the range you choose.

Choose **Same sentence** or set a **Word window**. Count the words in the phrases as well as the words between them. For example, “soil moisture was measured” fits *soil moisture* and *measured* in a four-word window.

**Negate Condition** reverses the result of the entire condition. A negated **Any term** test passes when none of its terms appears. An empty abstract can therefore pass a negated text test. To require an abstract as well, add **is not empty** and choose **All conditions match**.

Use [[Preview and Rule Testing|Preview]] to inspect the tested text before saving. **Settings → RSSrch → Feed View → Apply Filters** controls whether rejected papers are hidden in feed lists and counts. Turn it off to inspect those articles. [[Actions]] still run only on articles that pass the filters.
