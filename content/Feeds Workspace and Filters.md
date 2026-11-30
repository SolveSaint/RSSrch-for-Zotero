---
title: Feeds Workspace and Filters
updated: 2026-11-30
description: Choose a feed view, filter by library membership or read state, group duplicate articles, and interpret sidebar counts.
aliases:
  - Aggregate Feed Deduplication
tags:
  - feeds
  - filtering
  - duplicates
  - rssrch
---

Open **Settings → RSSrch → Appearance → Feeds in Separate Tab** to place Feeds beside My Library. With separate tabs enabled, Zotero starts in My Library and restores the Feeds workspace when you first select it. Each workspace remembers its source, search, tags, sort, selection and scroll position. Turn the setting off to use the combined sidebar.

![Maximized Zotero Feeds tab with nested subscriptions, four articles ranked from +12 to +2, and the selected abstract open below the list](<assets/images/RSSrch 1.2.0 - Feeds workspace.png>)

In **Settings → RSSrch → Appearance**, use **Show Provider Icons** to identify subscription sources in the sidebar. **Refresh Provider Icons** reloads them.

## Choose which articles to show

Select **Feeds** for all subscriptions, a subscription for one source, or an RSSrch folder for its feeds and descendants. Use the **Items already in My Library** dropdown above the article list.

| Choice | Articles shown |
| --- | --- |
| **Hide Library** (default) | Articles without a match in your personal library |
| **Show Library** | All articles that pass the other active filters |
| **Only Library** | Articles that match a saved library item |

RSSrch checks identifiers such as DOI, PMID and arXiv ID, article URLs, recorded saves and exact normalized titles. Group-library items, notes, attachments and trashed papers do not establish membership. To see matches at a glance, choose **Show Library** and enable **Library** in the article list’s column picker. A matching row displays **In My Library**. In the Reader, **Show in My Library** opens the saved paper. With **Hide Library** selected, a paper you just saved stays visible until you move away.

**Settings → RSSrch → Feed View → Apply Filters** is on by default and controls whether Include and Exclude rules hide rejected articles. Turn it off to include rejected articles alongside the qualifying ones. The other visibility filters still apply.

![Feed View settings showing Hide Duplicates, Apply Filters and the separate Group Unfiled Feeds command](<assets/images/RSSrch 1.2.0 - Feed view settings.png>)

## Hide Duplicates

**Settings → RSSrch → Feed View → Hide Duplicates** shows one row per group in a subscription, folder, or the Feeds root. It starts on. Turn it off to see every copy that passes the current filters. Use **Show Library** alongside it to include papers already saved in My Library.

RSSrch groups articles by shared identifiers such as a DOI, feed identifier, or canonical article URL. A shared DOI can group entries from the same feed even when their titles differ. Titles can also match after RSSrch normalizes case, spacing, typographic hyphens, and trailing sentence punctuation.

Among eligible copies in the selected source, RSSrch favors the selected copy, then an unread copy. If the displayed copy is removed, another eligible copy can take its place. Open the [[Reader Workflow|Reader]] to see the represented sources when available.

Hiding duplicates preserves the underlying records and their read states. A group counts as unread while any represented copy is unread. **Mark Read** and **Mark Unread** apply to all represented copies together.

## Unread Only

Press **U** in the feed list or Reader to toggle **Unread Only**. During a visit, articles you mark read stay in the list so you can move back to them. They stop contributing to the unread count immediately. Refreshing, reopening the source, or changing the search or filter starts a fresh list.

## Why the count can differ from the rows on screen

With **Unread Only** off, the number beside a feed or folder counts all articles that pass its rules, duplicate and library filters. With **Unread Only** on, it counts only qualifying unread articles. Newly stored articles can appear in the count while RSSrch is still fetching their details. Temporary tag selections and searches narrow the list without changing the sidebar count. An ellipsis means the count is being prepared or is unavailable.

A parent folder counts eligible articles across all descendants. If two child feeds carry the same paper, each child can count it while the parent counts it once. See [[Feed Folders]] and [[Saved Feed Searches]].
