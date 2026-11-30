---
title: Data and Backups
updated: 2026-11-30
description: Find local plugin data, back up rules and restore a saved research model.
tags:
  - maintenance
  - rssrch
---

Open **Tools → RSSrch → More → Advanced → Open Data Folder** to find the `rssrch` directory inside your Zotero data directory. It holds local rules, feed folders, saved feed searches, score history and enrichment records. Zotero preferences also hold settings and workspace state.

## Before changing a research model

For a copy of one model, choose its scope in **Edit Rules**, use **Export → Copy Rules JSON**, and save the text to a file. Folder organization has its own [[OPML Import and Export|OPML export]], and [[Saved Feed Searches]] have a JSON export.

The refinement wizard keeps the two most recent backups of Global and feed rules when you choose **Back Up & Continue**. To restore rules for one scope, follow these steps.

1. Open `rssrch-backups/rules-latest.json` inside the RSSrch data directory, or `rules-previous.json` for the preceding backup.
2. Copy the JSON object under `globalRuleSet` for Global Rules, or the matching subscription’s object under `feedRuleSets`.
3. In **Edit Rules**, choose the same scope and select **Import → Paste Rules…**. Paste the object, select **Replace**, and click **Validate**. Check the destination and proposed changes before clicking **Apply**.

## Upgrades and resets

Updating RSSrch preserves your model, settings and feed folders.

**Tools → RSSrch → More → Advanced → Delete All RSSrch Data…** permanently deletes plugin data and preferences, including rule backups. Zotero keeps subscriptions and library items. Feed items retain manual tags, previously saved metadata and automatic tags.

## Collect information for a support request

If **Tools → RSSrch → Developer Tools** is available, choose **Export Support Package…** to save a ZIP with the installed plugin, settings and diagnostic reports. Review the ZIP before sharing it.

To diagnose a slow operation, choose **Performance → Record Diagnostics**, repeat the operation, then choose **Copy Diagnostics**.
