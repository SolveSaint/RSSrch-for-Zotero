---
title: Feeds Workspace and Filters
updated: 2026-12-03
description: Choose a feed view, filter by library membership or read state, group duplicate articles, and interpret sidebar counts.
aliases:
  - Aggregate Feed Deduplication
tags:
  - feeds
  - filtering
  - duplicates
  - rssrch
---

Open **Settings → RSSrch → Feed View → Feeds in Separate Tab** to place Feeds beside My Library. With separate tabs enabled, Zotero starts in My Library and restores the Feeds workspace when you first select it. Each workspace remembers its source, search, tags, sort, selection and scroll position. Turn the setting off to use the combined sidebar.

![Feeds open in a separate tab beside My Library](<assets/images/RSSrch 1.2.0 - Feeds workspace.png>)

In **Settings → RSSrch → Feed View**, use **Show Provider Icons** to identify subscription sources in the sidebar. **Refresh Provider Icons** reloads them.

For a separate window, choose **View → Open Feeds in Separate Window**. The same command is available by right-clicking the Feeds root or its tab. **Return Feeds to Main Window** brings it back. With separate tabs enabled, you can also drag the Feeds tab outside the main window to detach it and drop it on the main tab bar to return. Closing the window restores the layout chosen in Settings. To change an individual source’s icon or color, see [[Feed and Folder Appearance]].

## Choose which articles to show

Select **Feeds** for all subscriptions, a subscription for one source, or an RSSrch folder for its feeds and descendants. To filter by library membership, open the dropdown beside the search box.

| Choice | Articles shown |
| --- | --- |
| **Hide Library** (default) | Articles without a match in your personal library |
| **Show Library** | All articles that pass the other active filters |
| **Only Library** | Articles that match a saved library item |

RSSrch looks for matches in your personal library using identifiers such as DOI, PMID and arXiv ID, article URLs, recorded saves and normalized titles that match exactly. It skips group-library items, notes, attachments and items in the trash.

To mark matches in the list, choose **Show Library** and enable **Library** in the column picker. Matched rows display **In My Library**. Choose **Show in My Library** in the Reader to open the saved paper. With **Hide Library** selected, a newly saved paper stays visible until you leave it.

**Settings → RSSrch → Feed View → Apply Filters** is on by default and controls whether Include and Exclude rules hide rejected articles. Turn it off to include rejected articles alongside the qualifying ones. The other visibility filters still apply.

![Hide Duplicates and Apply Filters in Feed View settings](<assets/images/RSSrch 1.2.0 - Feed view settings.png>)

## Hide Duplicates

**Hide Duplicates** is on by default under **Settings → RSSrch → Feed View**. It shows one row per group in a subscription, folder, or the Feeds root. Turn it off to see every copy that passes the current filters. Use **Show Library** alongside it to include papers already saved in My Library.

RSSrch groups articles by shared identifiers such as a DOI, feed identifier, or canonical article URL. A shared DOI can group entries from the same feed even when their titles differ. Titles can also match after RSSrch normalizes case, spacing, typographic hyphens, and trailing sentence punctuation.

RSSrch keeps the selected copy visible when it qualifies. Otherwise it favors an unread copy. If the displayed copy is removed, another qualifying copy can take its place. Open the [[Reader Workflow|Reader]] to see which feeds supplied the copies when that information is available.

Hiding duplicates preserves the underlying records and their read states. A group counts as unread while any represented copy is unread. **Mark Read** and **Mark Unread** apply to all represented copies together.

## Unread Only

Press **U** in the feed list or Reader to toggle **Unread Only**. Zotero remembers this setting for the profile. During a visit, articles you mark read stay in the list so you can move back to them. They stop contributing to the unread count immediately. Refreshing, reopening the source, or changing the search or filter starts a fresh list.

## Why the count can differ from the rows on screen

With **Unread Only** off, the sidebar counts all articles that pass the rules, duplicate and library filters. With **Unread Only** on, it counts qualifying unread articles. Temporary searches and tag selections narrow the list without changing the count.

New articles can count before RSSrch finishes fetching their details. An ellipsis means the count is still being calculated or is unavailable.

A parent folder counts eligible articles across all descendants. If two child feeds carry the same paper, each child can count it while the parent counts it once. See [[Feed Folders]] and [[Saved Feed Searches]].
