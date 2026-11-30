---
updated: 2026-11-30
title: Preview and Rule Testing
description: Test RSSrch Admission and Relevance Scoring rules against feed items, inspect detailed diagnostics, and audit rejected papers before committing rule changes.
siteurl: https://solvesaint.github.io/RSSrch-for-Zotero/preview-and-rule-testing
tags:
  - preview
  - diagnostics
  - rule-testing
  - admission
  - scoring
  - rules
  - rssrch
---

Use **Preview** in **Tools → RSSrch → Edit Rules…** to test draft feed rules on articles already in Zotero. It evaluates filtering and scores without saving the rules, changing an article, or running an Action.

## Test a change before saving

1. Choose **Global Rules** to test draft Global changes across feeds with their saved feed-specific rules. Choose one **subscription** to test that feed’s draft alongside the saved Global rules.
2. Edit a condition or concept, then click **Preview** at the **bottom** of the editor to run the scan. The **Preview** tab at the top displays its results. The totals include stored articles hidden by the feed view. Use **Cancel Preview** to stop a scan in progress.
3. Inspect examples from both groups. RSSrch displays up to the 150 highest-scoring included articles and 150 highest-scoring filtered articles. A high-scoring filtered paper is a good place to check for an overly broad exclusion.
4. Open **Rule Details** on a paper. Compare the actual field text with the terms that matched or were missing. Check the Global and feed Include/Exclude decisions, matched concepts and article-type points. If the scan and detailed evaluation disagree, the card flags the mismatch and shows the detailed result.
5. Edit and run **Preview** again. Earlier results become stale as soon as the draft changes. Choose **Save** when the tested change is ready.

**Example.** A familiar paper has a high score but appears under *filtered*. Its details show that the Global Include gate passed and a feed-specific Exclude matched the abstract. Preview a narrower exclusion on that feed. Increasing the concept’s score would leave the veto in place.

## Inspect saved rules

| Question | Command | Output |
| --- | --- | --- |
| How did the saved filters treat every article in one feed? | **Edit Rules… → More → Copy Rule Report…**, then choose the feed | Clipboard report of included and filtered articles, with condition results and tested values. |
| Which articles did the saved rules reject in this feed, folder or across Feeds? | Select that source in Zotero. Choose **Tools → RSSrch → More → Advanced → Copy Rejected Articles** or **Export Rejected Articles…** | Markdown with rejected articles, their metadata, and the reasons they failed admission. |

The rejected-article export is also available under **Edit Rules… → Export**. Its scope comes from the Zotero source view. Both reports use saved rules. Use the editor’s **Preview** for unsaved changes.
