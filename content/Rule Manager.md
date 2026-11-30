---
updated: 2026-11-30
title: Rule Manager
description: Create, edit, test, import, and export RSSrch admission, scoring, and action rules for global and individual feed scopes.
tags:
  - rule-manager
  - rules
  - filtering
  - scoring
  - actions
  - rssrch
---

Open **Tools → RSSrch → Edit Rules…**. First choose **Rule scope**. Global Rules apply across processed subscriptions. A subscription adds its own filtering, scoring and Actions to the Global rules. **My Library** opens a scoring-only editor for saved papers and collections. See [[My Library Scoring]].

![Edit Rules showing the scope selector, four feed workspaces and Save button](<assets/images/RSSrch 1.2.0 - Edit Rules.png>)

## Edit a feed rule

| Workspace | What to configure |
| --- | --- |
| **1 Filtering** | Decide which articles qualify. Include sets the requirements. Exclude can veto an otherwise qualifying article. See [[Include and Exclude Rules]]. |
| **2 Score** | Add or find a concept, set its points and define the evidence that earns them. See [[Relevance Scoring]]. |
| **3 Actions** | Choose an alert, a library save or a manual tag for new qualifying articles. See [[Actions]]. |
| **Preview** | Test the draft on stored feed articles and inspect unexpected matches. See [[Preview and Rule Testing]]. |

For example, to prioritize papers on a topic while keeping other papers visible, choose **2 Score → Add Concept**. Put synonyms in one condition and give the concept a weight. Click **Preview**, inspect a familiar paper, then click **Save** to keep the change. Use Filtering when a paper must meet a condition to appear at all.

## Import or export a model

- **Import → Paste Rules…** accepts `rssrch-rule-import/v5` and older v1–v4 documents. Choose **Merge** to keep existing rules and add compatible entries. Choose **Replace** when the imported sections should become authoritative. A v5 replacement covers Include, Exclude, Score and Actions for the selected scope.
- Click **Validate** and inspect the summary. **Apply** saves the import to that scope immediately. To revise an existing negated or proximity condition, use a complete replacement for the intended scope. Merge can retain both predicates.
- **Export → Copy Rules JSON** copies the current editor contents, including draft edits. Keep a copy before replacing a model. For a guided setup or refinement package, use **Import → Research Setup…** or **Export → Rule Setup Package…**. See [[First Steps]].

Under **More**, **Article Type Scores…** changes the shared article-type weights. **Copy Rule Report…** produces a report for one feed using saved rules. To investigate papers that the saved filters reject, use **Export → Export Rejected Articles…**.
