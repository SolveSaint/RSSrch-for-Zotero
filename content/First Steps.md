---
updated: 2026-12-11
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

1. Open **Tools → RSSrch → Edit Rules…**, choose a subscription, and select **2 Score → Add Concept**.
2. Pick an article in that feed and copy a distinctive word from its title. Name the concept, choose **Strong (+4)** and paste the word into **Title → contains**.
3. Click **Preview** and open **Rule Details** on the matching paper. Check that the concept contributes +4, then click **Save**. See [[Relevance Scoring]] to use concepts across feeds.

To spot those matches in the feed list, reopen the concept, turn on **Highlight article**, choose a color and save. To announce future arrivals above a score you choose, add an [[Actions|Action]] with that minimum score. For a response to one particular Include condition, open **Actions** on that condition in **1 Filtering**.

## Create a model with the wizard

![Research Setup wizard on the Welcome step, with Get Started highlighted and the remaining steps visible.](assets/images/rssrch-1-2-3-research-setup.png)

1. Choose **Get Started** and review your feeds and folders. You can return to the wizard later.
2. Choose **Export Package…** to save the ZIP. Open `research-profile.md` before sharing the package. Depending on the library, it can include notes, tags and PDF annotations as well as bibliographic records. The wizard also offers **Skip** on the export step.
3. In the assistant step choose **Copy Prompt**. Attach the ZIP to your chosen assistant and paste the prompt. The assistant should read `START_HERE.md` and `RSSrch_AI_Instructions.md`, account for your research goals, and return a complete JSON ruleset in the format specified by the package.
4. Paste the returned rules into the wizard. Choose **Validate**. Review the result, then choose **Apply & Recalculate** to save the Global model and recalculate feed items.
5. Open **Edit Rules…** to inspect the model. Use [[Preview and Rule Testing|Preview]] on familiar articles to see whether important papers pass your filters and earn the expected scores.

## Refine an existing model

1. Open **Research Setup…** and choose **Back Up & Continue**. See [[Data and Backups]] for the rule backups.
2. Export the package. Use **Copy Prompt** and send the prompt and ZIP to the assistant.
3. Paste the revised rules and choose **Validate**. Check that the revision includes the concepts and Actions you want to keep. Choose **Replace & Recalculate** to replace your Global rules.

For a standalone package, choose **Tools → RSSrch → More → Export → Rule Setup Package…**. Live access through [[Assistant Access]] is optional. To review the performance of subscriptions using score history, use the separate [[Feed Performance|Feed Analysis Package]].
