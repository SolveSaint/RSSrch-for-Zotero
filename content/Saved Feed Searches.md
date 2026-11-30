---
title: Saved Feed Searches
updated: 2026-11-30
description: Build, save, reopen and share Advanced Search criteria for subscriptions and RSSrch folders.
tags:
  - feeds
  - search
  - rssrch
---

Select the source you want to search, then click the **filter icon at the right of Quick Search**. In the Advanced Search panel, enter Zotero conditions, choose whether all or any must match, and press **Search** or **Enter**. Use a nested group when some conditions belong together. The result level also matters. A new search starts at **Top-Level Items**. **Any Items** lets Zotero consider all item levels within the selected source. The saved search keeps that choice. Clear or close the panel to return to the source view.

For example, select a journal folder, require a title term and add **Date → is in the last → 3 months**. Saving that search keeps the relative date condition and the folder scope. The next time you open it, Zotero evaluates the conditions against the articles then available.

## Save and reopen

1. In feed Advanced Search choose **Save / Load → Save Search…** and enter a name. Confirm replacement if you reuse an existing name.
2. Choose **Save / Load → Load Search** to run the saved definition. It restores the scope and criteria, clears temporary Quick Search and tag selections, and uses your current visibility and duplicate settings.
3. Under **Save / Load → Advanced → Manage Searches**, open, rename or delete a definition, or replace its criteria and scope with the current ones.

A scope can cover all feeds, a subscription, a folder with its current descendants, or a selection of sources. RSSrch reports missing sources when you reopen a search. Feed searches are local to this Zotero installation. My Library uses Zotero’s native saved searches and sync behavior.

## Share a definition

**Save / Load → Export…** writes the last saved or loaded feed search to JSON. Under **Advanced**, **Copy JSON** copies one definition, **Paste JSON…** previews a clipboard import, and **Export All…** saves the workspace’s searches together. For a specific definition, use its commands in **Manage Searches**. The file contains the name, scope and criteria. Someone opening it runs the search against their own articles.

Use **Import…** to review the proposed names, scopes and any missing sources before saving. Imports add copies and number conflicting names. Subscription scopes can resolve by exact URL. Folder scopes use a stable folder ID. To repair a missing scope, open Advanced Search on the intended source, set the intended criteria, then choose **Advanced → Manage Searches → Replace with Current…** under **Save / Load**.

For a hand-authored search, extract a copy of the plugin `.xpi` as a ZIP. Read `RSSrch - SAVED_SEARCH_INTERCHANGE.md` and use `saved-searches/schema-v1.json` and the example JSON in the same folder. The guide describes nested conditions, portable subscription URLs and native My Library searches.
