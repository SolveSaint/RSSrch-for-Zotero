---
title: Feeds Workspace and Filters
updated: 2026-11-30
description: Choose a feed view, filter by library membership or read state, and interpret sidebar counts.
tags:
  - feeds
  - filtering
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

RSSrch checks identifiers such as DOI, PMID and arXiv ID, article URLs, recorded saves and exact normalized titles. Group-library items, notes, attachments and trashed papers do not establish membership. When an article matches, the Reader offers **Show in My Library**. With **Hide Library** selected, a paper you just saved stays visible until you move away.

**Settings → RSSrch → Feed View → Apply Filters** controls whether Include and Exclude rules hide rejected articles. Turn it off to include rejected articles alongside the qualifying ones. The other visibility filters still apply. **Hide Duplicates** controls which copies appear. Press **U** in the feed list or Reader for **Unread Only**. Reviewed articles stay visible for the rest of that visit. Refresh, reopen the source, or change the search or filter to start a fresh unread list.

![Feed View settings showing Hide Duplicates, Apply Filters and the separate Group Unfiled Feeds command](<assets/images/RSSrch 1.2.0 - Feed view settings.png>)

## Why the count can differ from the rows on screen

A sidebar count follows the source’s normal visibility settings, including rules, duplicate hiding, library membership and unread mode. An article you just read stops contributing to the unread count immediately, even while it remains on screen. Temporary tag selections and searches narrow the list without changing the sidebar count. An ellipsis means the count is being prepared or is unavailable.

A parent folder counts eligible articles across all descendants. If two child feeds carry the same paper, each child can count it while the parent counts it once. See [[Aggregate Feed Deduplication]], [[Feed Folders]] and [[Saved Feed Searches]].
