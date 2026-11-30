---
updated: 2026-11-30
title: First Steps
description: Create or refine a research model with the setup wizard, or enter rules yourself in Zotero.
siteurl: https://solvesaint.github.io/RSSrch-for-Zotero/first-steps
tags:
  - getting-started
  - setup
  - wizard
  - research-model
  - ai
  - rssrch
---

Choose **Tools → RSSrch → Research Setup…**. If Global Rules and all feed rules are empty, the wizard starts a Global model. If either already contains rules, it opens **Update Research Rules**. Global Rules are available even before you subscribe to a feed.

To add a first subscription, open **File → New Feed → From URL…** in Zotero and enter the RSS or Atom address. For a list of subscriptions, see [[OPML Import and Export]].

## Try one rule without the wizard

Open **Tools → RSSrch → Edit Rules…**, choose a subscription, then **2 Score → Add Concept**. Choose a word from an article title already in that subscription. For example, for a title containing *temperature*, name the concept *Water temperature*, choose **Strong (+4)** and set **Title → contains** to `temperature`. Click **Preview** at the bottom and open **Rule Details** on a matching article. The concept should contribute +4. Click **Save** to use it in the feed. See [[Relevance Scoring]] for scoring across multiple feeds.

## Create a model with the wizard

1. Choose **Get Started** and review your feeds and folders. You can return to the wizard later.
2. Choose **Export Package…** to save the ZIP. Open `research-profile.md` before sharing the package. Depending on the library, it can include notes, tags and PDF annotations as well as bibliographic records. The wizard also offers **Skip** on the export step.
3. In the assistant step choose **Copy Prompt**. Attach the ZIP to your chosen assistant and paste the prompt. The assistant should read `START_HERE.md` and `RSSrch_AI_Instructions.md`, account for your research goals, and return a complete JSON ruleset in the format specified by the package.
4. Paste the returned rules into the wizard. Choose **Validate**. Review the result, then choose **Apply & Recalculate** to save the Global model and recalculate feed items.
5. Open **Edit Rules…** to inspect the model. Use [[Preview and Rule Testing|Preview]] on familiar articles to see whether important papers pass your filters and earn the expected scores.

## Refine an existing model

Reopen **Research Setup…** and choose **Back Up & Continue**. Export the package, use **Copy Prompt** and give the assistant the exported ZIP. Review its revised rules, paste them and choose **Validate**. **Replace & Recalculate** replaces your Global rules with the revised set. Check that the revision includes the concepts and Actions you want to retain. See [[Data and Backups]] for the rolling rule backups.

For a standalone package, choose **Tools → RSSrch → More → Export → Rule Setup Package…**. Live access through [[Assistant Access]] is optional. To review the performance of subscriptions using score history, use the separate [[Feed Performance|Feed Analysis Package]].
