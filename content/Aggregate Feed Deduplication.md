---
title: Aggregate Feed Deduplication
updated: 2026-11-30
description: Understand which feed copy appears, how to inspect its sources, and how duplicate hiding affects counts.
tags:
  - feeds
  - duplicates
  - rssrch
---

Under **Settings → RSSrch → Feed View**, **Hide Duplicates** is on by default. It applies to individual subscriptions, the Feeds root and RSSrch folders. To inspect every eligible copy, turn it off and select the same source again if needed.

RSSrch recognizes shared identifiers such as a DOI, feed identifier or canonical article URL. Exact normalized titles can also group copies. Case, extra spaces, typographic hyphens and trailing sentence punctuation can differ. Two entries in the same feed can share a DOI even when the titles differ.

## Which copy stays visible?

RSSrch groups eligible copies within the selected source and favors the selected eligible copy, then an unread copy. A copy rejected by the view’s filters cannot stand in for a qualifying paper. If the displayed copy is removed, a surviving eligible copy can appear in its place.

Inspect the article in the [[Reader Workflow|Reader]] to see the represented sources where available. A group is effectively unread while a represented copy remains unread. Using **Mark Read** or **Mark Unread** on the group changes the represented copies together. Simply enabling duplicate hiding leaves all underlying Zotero records and read states intact.

## Two similar-looking filters

Use **Show Library** if you want to keep articles you have already saved in view. Use **Hide Duplicates** if you want to see one row for multiple feed copies. Both settings can apply at once. For an unexpected sidebar total, see [[Feeds Workspace and Filters]].
