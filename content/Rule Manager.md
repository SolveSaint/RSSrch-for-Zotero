---
updated: 2026-12-12
title: Rule Manager
description: Create, test, import and export filters, scoring concepts and Actions for all feeds or a single subscription.
tags:
  - rule-manager
  - rules
  - filtering
  - scoring
  - actions
  - rssrch
---

Open **Tools → RSSrch → Edit Rules…** and choose a **Rule scope**. **Global Rules** apply to all feeds with processing enabled. Choose a subscription to add filters, scores and Actions for that feed. Choose **My Library** to score saved papers and collections. See [[My Library Scoring]].

![Rule scope and Preview controls in Edit Rules](<assets/images/RSSrch 1.2.0 - Edit Rules.png>)

## Edit a feed rule

| Workspace | What to configure |
| --- | --- |
| **1 Filtering** | Decide which articles qualify. Include sets the requirements. Exclude can veto an otherwise qualifying article. See [[Include and Exclude Rules]]. |
| **2 Score** | Add or find a concept, set its points and define the evidence that earns them. See [[Relevance Scoring]]. |
| **3 Actions** | Style matching articles and folders. Run sounds, Discord posts, alerts, library saves or tags on arrival or when a read-status change makes an Action match. Actions attached to Include conditions are also editable here. See [[Actions]]. |
| **Preview** | Test the draft on stored feed articles and inspect unexpected matches. See [[Preview and Rule Testing]]. |

Click **Save** before switching **Rule scope** or closing the editor. Changing scope loads that scope’s saved rules and clears the previous draft.

## Import or export a model

Choose **Global Rules** or a subscription to see the **Import**, **Export** and **More** menus.

- Choose **Import → Paste Rules…** and paste the rules JSON. **Merge** keeps existing rules and adds compatible entries. **Replace** can clear rules omitted from the import. Check Include, Exclude, Score and Actions for the selected scope before applying a replacement.
- To change a negated condition or a proximity test, use **Replace** with the complete rules for that scope. **Merge** can keep both the old and new conditions.
- Click **Validate** and review the summary. **Apply** saves the imported rules immediately.
- **Export → Copy Rules JSON** copies the current editor contents, including draft edits. Keep a copy before replacing a model. For a guided setup or refinement package, use **Import → Research Setup…** or **Export → Rule Setup Package…**. See [[First Steps]].

When sharing a model, export the Include condition together with its attached Actions. One Include condition can supply several actions through the same `includeConditionID`. The link uses a condition ID, so keep the identifier with its original condition when editing JSON. After import, check attached actions in **1 Filtering** or **3 Actions**. Sound actions carry the filename. Discord actions carry their template and format. On another profile, copy the sound into `rssrch/custom/Sounds` and select a local webhook in the imported action. [[Data and Backups]] explains which files to copy.

Under **More**, **Article Type Scores…** changes the shared article-type weights. **Copy Rule Report…** produces a report for one feed using saved rules. To investigate papers that the saved filters reject, use **Export → Export Rejected Articles…**.
