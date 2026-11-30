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

For a copy of one model, choose its scope in **Edit Rules**, use **Export → Copy Rules JSON**, and save the text to a file. Folder organization has its own [[OPML Import and Export|OPML export]], and [[Saved Feed Searches]] have a JSON export.

Choosing **Back Up & Continue** in the refinement wizard keeps the latest two backups of Global and feed rules. To restore one scope:

1. Open `rssrch-backups/rules-latest.json` inside the RSSrch data directory, or `rules-previous.json` for the preceding backup.
2. Copy the JSON object under `globalRuleSet` for Global Rules, or the matching subscription’s object under `feedRuleSets`.
3. In **Edit Rules**, choose the same scope and select **Import → Paste Rules…**. Paste the object, select **Replace**, and click **Validate**. Check the destination and proposed changes before clicking **Apply**.

## Upgrades and resets

A normal XPI upgrade preserves the existing model, settings and folder organization. **Tools → RSSrch → More → Advanced → Delete All RSSrch Data…** is a permanent reset. It deletes plugin data and preferences, including rolling rule backups. Zotero retains subscriptions and regular library items. Manual tags and previously saved enriched fields or automatic tags remain on the feed items.

## Collect information for a support request

If **Tools → RSSrch → Developer Tools** is available, **Export Support Package…** saves a local ZIP with the installed plugin, settings and diagnostic reports. Review its contents before sharing. For a slow operation, open **Performance → Record Diagnostics**, repeat the operation, then choose **Copy Diagnostics** to copy the measurements.
