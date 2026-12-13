---
updated: 2026-12-12
title: Preview and Rule Testing
description: Test filters and scores on stored articles and find out why a paper was excluded.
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

Use **Preview** in **Tools → RSSrch → Edit Rules…** to test draft feed rules on articles already in Zotero. It shows which articles pass, their scores, and the effects of matching Actions. You can check article highlights, icons, title colors, folder styling and which Actions would run on arrival. The preview leaves the articles and folders untouched.

## Test a change before saving

1. Choose **Global Rules** to test draft Global changes across feeds with their saved feed-specific rules. Choose one **subscription** to test that feed’s draft alongside the saved Global rules.
2. Edit a condition or concept, then click **Preview** at the **bottom** of the editor to run the scan. The **Preview** tab at the top displays its results. The totals include stored articles hidden by the feed view. Use **Cancel Preview** to stop a scan in progress.
3. Check both included and filtered articles. RSSrch shows up to 150 of the highest-scoring articles in each group. Inspect a high-scoring filtered paper if you suspect an exclusion is too broad.
4. Open **Rule Details** on a paper. Compare the actual field text with the terms that matched or were missing. Check the Global and feed Include/Exclude decisions, matched concepts and article-type points. If the scan and detailed evaluation disagree, the card flags the mismatch and shows the detailed result.
5. Edit and run **Preview** again. Earlier results become stale as soon as the draft changes. Choose **Save** when the tested change is ready.

**Example.** A high-scoring paper appears under *filtered*. **Rule Details** shows that it passed Global Include but matched a feed-specific Exclude condition in the abstract. Narrow that exclusion and preview again. Raising the score would still leave the paper filtered out.

With the [[Include and Exclude Rules|title filter]] set to `migration`, two of these three sample papers pass. Open **Rule Details** beside *Forest canopy surveys* to see why it was filtered.

![Preview shows two migration titles included and Forest canopy surveys filtered. Each result has a Rule Details button.](assets/images/rssrch-1-2-3-preview-results.png)

## Preview a Discord post

In a **Send to Discord** Action, click **Open template editor…**. Choose **Sample item · Research**, **Sample item · General** or **Sample item · Without artwork** to preview the layout with sample data. The last choice shows where the fallback lands when the article has no image. To use an actual article, select its row in the middle Feeds list before opening the editor. **Send test to Discord** posts that preview to the selected webhook. See [[Send to Discord#Preview the current template]].

If an entry in your feed includes a citation or identifier footer, select it before opening the editor and choose **Selected feed article** to compare abstract cleanup. Toggle **Clean abstract and summary like the reader**, then click **Preview** again. You can compare both versions locally before sending a test.

## Inspect saved rules

| Question | Command | Output |
| --- | --- | --- |
| How did the saved filters treat every article in one feed? | **Edit Rules… → More → Copy Rule Report…**, then choose the feed | Clipboard report of included and filtered articles, with condition results and tested values. |
| Which articles did the saved rules reject in this feed, folder or across Feeds? | Select that source in Zotero. Choose **Tools → RSSrch → More → Advanced → Copy Rejected Articles** or **Export Rejected Articles…** | Markdown with rejected articles, their metadata, and the rules that rejected them. |

For Discord delivery problems, start with [[Send to Discord#If a post is missing]]. A successful template preview verifies how one message looks. Use the rule preview above to check whether its article passes filtering and reaches the action threshold.

The rejected-article export is also available under **Edit Rules… → Export**. Its scope comes from the Zotero source view. Both reports use saved rules. Use the editor’s **Preview** for unsaved changes.
