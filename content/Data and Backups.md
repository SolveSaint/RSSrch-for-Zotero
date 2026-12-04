---
title: Data and Backups
updated: 2026-12-03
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

Rule exports refer to sounds by filename. When moving rules to another Zotero profile, copy the required audio files into `rssrch/custom/Sounds` there. For an appearance backup, keep `feed-appearance.json` with the matching profile’s folder and feed data, plus `custom/Images` and `custom/Icons` for the artwork library. Discord webhook credentials are local to the profile. Connect a destination there before enabling a shared Discord action.

## Upgrades and resets

Updating RSSrch preserves your model, settings and feed folders. An update or reinstall restores missing bundled images, icons, sounds, and Discord templates. If you delete a default, it stays out of its picker during ordinary restarts. Restoring defaults adds missing files and preserves existing files with the same names.

To return the settings page to its defaults, choose **Settings → RSSrch → Reset Options** and confirm. This also resets Assistant access permissions. Your rules, feeds and library items are kept. To restore only missing bundled media, use **Restore default images**, **Restore default icons** or **Restore default sounds** under **Feed View**.

**Tools → RSSrch → More → Advanced → Delete All RSSrch Data…** opens a confirmation listing rule sets and the data folder. **Cancel** leaves the data in place. **Yes** permanently deletes RSSrch data and preferences, including rule backups, the custom media library, saved Discord destinations and named templates. Zotero keeps subscriptions and library items. Feed items retain manual tags, previously saved metadata and automatic tags.

## Collect information for a support request

For the project or issue tracker, open **Settings → RSSrch → About** and choose **GitHub Project** or **Report a Bug or Request a Feature**.

If **Tools → RSSrch → Developer Tools** is available, choose **Export Support Package…** to save a ZIP with the installed plugin, settings and diagnostic reports. Review the ZIP before sharing it.

To diagnose a slow operation, choose **Performance → Record Diagnostics**, repeat the operation, then choose **Copy Diagnostics**.
