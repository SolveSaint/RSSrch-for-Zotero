---
title: Saved Feed Searches
updated: 2026-12-11
description: Build, save, reopen and share Advanced Search criteria for subscriptions and RSSrch folders.
tags:
  - feeds
  - search
  - rssrch
---

1. Select the feed, folder or other source you want to search. Click the **filter icon at the right of Quick Search** to open Advanced Search.
2. Enter the Zotero conditions and choose whether all or any must match. Use a nested group for conditions that belong together.
3. Leave **Top-Level Items** selected to search top-level records, or choose **Any Items** to include all item levels in the source. The saved search remembers this choice.
4. Click **Search** or press **Enter**. Clear or close the panel to return to the source view.

To find recent entries on a topic, select a subscription or folder you want to search, enter a title term of your choice and add **Date → is in the last → 3 months**. Saving that search keeps the relative date condition and the selected scope. The next time you open it, Zotero evaluates the conditions against the articles then available.

## Save and reopen

![Feed Advanced Search with Title set to contains migration and Save / Load highlighted beside Search and Clear.](assets/images/rssrch-1-2-3-saved-search.png)

1. In feed Advanced Search choose **Save / Load → Save Search…** and enter a name. Confirm replacement if you reuse an existing name.
2. Choose **Save / Load → Load Search** to run the saved definition. It restores the scope and criteria, clears temporary Quick Search and tag selections, and uses your current visibility and duplicate settings.
3. Under **Save / Load → Advanced → Manage Searches**, open, rename or delete a definition, or replace its criteria and scope with the current ones.

A feed search can cover all subscriptions, selected sources, or a folder and its current descendants. RSSrch reports any missing sources when you reopen it. Feed searches are local to this Zotero installation. Saved searches in My Library use Zotero’s native sync.

## Share a definition

**Save / Load → Export…** writes the last saved or loaded search to JSON. Under **Advanced**, choose **Copy JSON** for one definition, **Paste JSON…** to preview a clipboard import, or **Export All…** for all searches in the workspace. Use **Manage Searches** to export a specific saved search.

The export contains the name, scope and criteria. Anyone who imports it searches their own articles.

Choose **Import…** and review the names, scopes and any missing sources. RSSrch adds copies and numbers any conflicting names. It can match subscriptions by exact URL and folders by their stable IDs.

To repair a missing scope, open Advanced Search on the intended source and set the criteria. Choose **Save / Load → Advanced → Manage Searches → Replace with Current…**.

For a hand-authored search, extract a copy of the plugin `.xpi` as a ZIP. Read `RSSrch - SAVED_SEARCH_INTERCHANGE.md` and use `saved-searches/schema-v1.json` and the example JSON in the same folder. The guide describes nested conditions, portable subscription URLs and native My Library searches.
