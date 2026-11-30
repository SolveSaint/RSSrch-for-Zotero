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

Choose **Tools → RSSrch → Research Setup…**. On first use the wizard guides you through setting up Global Rules. When a model already exists, the same command opens **Update Research Rules**. To create rules manually, open [[Rule Manager|Edit Rules]] instead. Global Rules are available even before you subscribe to a feed.

To add a first subscription, open **File → New Feed → From URL…** in Zotero and enter the RSS or Atom address. For a list of subscriptions, see [[OPML Import and Export]].

## Create a model with the wizard

1. Choose **Get Started** and review your feeds and folders. You can return to the wizard later.
2. Choose **Export Package…** to save the ZIP. It contains a research profile of the selected Zotero library along with instructions for the assistant. Review the package before sharing it. The wizard also offers **Skip** on the export step.
3. In the assistant step choose **Copy Prompt**. Attach the ZIP to your chosen assistant and paste the prompt. The assistant should read `START_HERE.md` and `RSSrch_AI_Instructions.md`, account for your research goals, and return a complete JSON ruleset in the format specified by the package.
4. Paste the returned rules into the wizard. Choose **Validate**. Review the result, then choose **Apply & Recalculate** to save the Global model and recalculate feed items.
5. Open **Edit Rules…** to inspect the model. Use [[Preview and Rule Testing|Preview]] on familiar articles to see whether important papers pass your filters and earn the expected scores.

## Refine an existing model

Reopen **Research Setup…** and choose **Back Up & Continue**. Export the package, review the revised rules from the assistant, paste them and choose **Validate**. **Replace & Recalculate** replaces your Global rules with the revised set. Check that the revision includes the concepts and Actions you want to retain. See [[Data and Backups]] for the rolling rule backups.

For a standalone package, choose **Tools → RSSrch → More → Export → Rule Setup Package…**. Live access through [[Assistant Access]] is optional. To review the performance of subscriptions using score history, use the separate [[Feed Performance|Feed Analysis Package]].
