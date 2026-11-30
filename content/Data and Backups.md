---
title: Data and Backups
updated: 2026-11-30
description: Locate RSSrch data, understand what upgrades preserve, and distinguish a rule export from a full reset.
tags:
  - maintenance
  - rssrch
---

Open **Tools → RSSrch → More → Advanced → Open Data Folder** to find the `rssrch` directory inside your Zotero data directory. It holds local rules, feed folders, saved feed searches, score history and enrichment records. Zotero preferences also hold settings and workspace state.

## Before changing a research model

In **Edit Rules**, use **Export → Copy Rules JSON** for the current feed or Global scope and save the text. The refinement wizard keeps two rolling backups, `rssrch-backups/rules-latest.json` and `rssrch-backups/rules-previous.json`, inside RSSrch’s data directory. The rolling files contain Global and feed rules. To restore Global rules, copy the JSON object under `globalRuleSet`, choose **Global Rules** in **Edit Rules**, and select **Import → Paste Rules…**. For a single subscription, use its rule object under `feedRuleSets` and choose the matching subscription. Select **Replace**, then **Validate**. Check the scope and proposed changes before clicking **Apply**. Folder organization has its own [[OPML Import and Export|OPML export]], and [[Saved Feed Searches]] have a JSON export.

## Upgrades and resets

A normal XPI upgrade preserves the existing model, settings and folder organization. **Tools → RSSrch → More → Advanced → Delete All RSSrch Data…** is a permanent reset. It deletes plugin data and preferences, including rolling rule backups. Zotero retains subscriptions and regular library items. Manual tags and previously saved enriched fields or automatic tags remain on the feed items.
