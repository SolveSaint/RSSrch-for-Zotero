---
title: Feeds Workspace and Filters
updated: 2026-12-22
description: Use Recently Read and Duplicate Items in Feeds, and filter the feed list by library membership or read state.
aliases:
  - Aggregate Feed Deduplication
tags:
  - feeds
  - filtering
  - duplicates
  - rssrch
---

To keep your subscriptions in their own Zotero 11 tab, enable **Settings → RSSrch → Feed View → Feeds in Separate Tab**. Leave it off to see Feeds and My Library in the same sidebar.

[![The Field studies folder open in its own tab beside My Library, with the selected article in the Reader.](assets/images/rssrch-1-2-4-workspace.webp)](assets/images/rssrch-1-2-4-workspace.webp)

In **Settings → RSSrch → Feed View**, use **Show Provider Icons** to identify subscription sources in the sidebar. **Refresh Provider Icons** reloads them. To change a source’s icon or color, see [[Feed and Folder Appearance]].

## Keep your place while you browse

Right-click a feed folder, **Recently Read** or **Duplicate Items** and choose **Open in New Tab**. Each tab keeps its own search, selection and Reader. For example, you can check a second copy of a paper in Duplicate Items, then return to the article you were reading. Zotero handles tab restoration when you restart.

To compare two lists side by side, choose **Open in New Window** instead. To open the whole Feeds sidebar in a window of its own, choose **View → Open Feeds in Separate Window**. You can keep the combined sidebar in the main window.

To move a tab back, keep **My Library** open in the main window. In the separate Feeds window, select the tab, open **View** and choose **Return Feeds to Main Window** if it appears.

## Use the home panel Settings menu

Click the **Settings** gear on the RSSrch panel beneath the article list. On the Feeds home panel it sits immediately to the left of the theme button. The same gear is available when viewing an article, a subscription or a folder.

![RSSrch home Settings dropdown beside the theme button. Hide Duplicates, Apply Filters, and Automatically Fetch Feed Article Details are checked. Unread Only is off.](assets/images/rssrch-1-2-3-home-settings-menu.png)

A checkmark means the setting is on. Select an entry to toggle it and close the menu. Each setting can be changed independently.

| Setting | When to use it |
| --- | --- |
| **Unread Only** | Show unread articles. Press **U** in the feed list or Reader to change the same setting. |
| **Hide Duplicates** | Show one eligible copy of each repeated article. Open [[#Review Duplicate Items in Feeds|Duplicate Items]] to review matched copies. |
| **Apply Filters** | Hide articles rejected by Include and Exclude rules. Turn it off to inspect rejected articles. Showing them does not trigger Actions. |
| **Automatically Fetch Feed Article Details** | Let RSSrch look up missing details for eligible articles in feeds with processing enabled. See [[Metadata Enrichment]]. |

## Choose which articles to show

Select **Feeds** for all subscriptions, a subscription for one source, or an RSSrch folder for its feeds and descendants. To filter by library membership, open the dropdown beside the search box. RSSrch omits the attachment column from feed item lists.

| Choice | Articles shown |
| --- | --- |
| **Hide Library** (default) | Articles without a match in your personal library |
| **Show Library** | All articles that pass the other active filters |
| **Only Library** | Articles that match a saved library item |

RSSrch looks for matches in your personal library using identifiers such as DOI, PMID and arXiv ID, article URLs, recorded saves and normalized titles that match exactly. It skips group-library items, notes, attachments and items in the trash.

For example, a feed entry linking to PubMed can match a saved paper through its Zotero **PMID** field, even if the two titles differ. **Only Library** includes that feed entry and **Hide Library** hides it.

To mark matches in the list, choose **Show Library** and enable **Library** in the column picker. Matched rows display **In My Library**. Choose **Show in My Library** in the Reader to open the saved paper. With **Hide Library** selected, a newly saved paper stays visible until you leave it.

**Settings → RSSrch → Feed View → Apply Filters** is on by default and controls whether Include and Exclude rules hide rejected articles. Turn it off to include rejected articles alongside the qualifying ones. The other visibility filters still apply.

![Hide Duplicates and Apply Filters in Feed View settings](<assets/images/RSSrch 1.2.0 - Feed view settings.png>)

## Hide Duplicates

**Hide Duplicates** is on by default under **Settings → RSSrch → Feed View**. It shows one row per group in a subscription, folder, or the Feeds root. Turn it off to see every copy that passes the current filters, or open [[#Review Duplicate Items in Feeds|Duplicate Items]] to review matched copies together. Use **Show Library** alongside it to include papers already saved in My Library.

RSSrch can recognize copies by a shared feed identifier or article URL. For research feeds, it also checks identifiers such as the DOI, PubMed ID, PubMed Central ID, and arXiv ID. A shared DOI can identify a paper even if its title differs between feeds. RSSrch can also read the DOI from PLOS and Wiley article links when the feed leaves the DOI field blank. Conflicting identifiers of the same kind, such as two different DOIs or two different PubMed IDs, keep same-title papers separate. A missing identifier leaves room for other evidence to match.

For YouTube feeds, RSSrch checks the video ID. Two uploads called **Weekly update** from the same channel stay separate when their video IDs differ. A Shorts link and a watch link to the same video can match even after the creator changes its title.

When identifiers are missing, RSSrch can also match titles after accounting for case, spacing, typographic hyphens, and trailing sentence punctuation. It checks the first author when both entries supply one. For a general feed that reuses titles, open the source links in **Duplicate Items** to check an uncertain match.

RSSrch keeps the selected copy visible when it qualifies. Otherwise it favors an unread copy. If the displayed copy is removed, another qualifying copy can take its place. Open the [[Reader Workflow|Reader]] to see which feeds supplied the copies when that information is available.

Hiding duplicates preserves the underlying records and their read states. A group counts as unread while any represented copy is unread. **Mark Read** and **Mark Unread** apply to all represented copies together.

## Unread Only

Press **U** in the feed list or Reader to toggle **Unread Only**. Zotero remembers this setting for the profile. During a visit, articles you mark read stay in the list so you can move back to them. They stop contributing to the unread count immediately. When you return from another tab, the list shows unread articles that match your current Library filter. Refreshing, reopening the source or changing the search or filter also starts a fresh list.

## Recently Read in Feeds

Expand **Feeds** and select **Recently Read**, the row with the clock icon just below the Feeds root. It shows articles marked read across your subscriptions, newest read first. It uses the same two-week window as My Library’s Recently Read, measured back from the most recent feed read, with no fixed item limit.

[![Recently Read in the Feeds sidebar, with articles sorted by Last Read, newest first.](assets/images/rssrch-1-2-4-recently-read.webp)](assets/images/rssrch-1-2-4-recently-read.webp)

Feed reading history is separate from My Library. Marking a feed article unread removes it. Mark it read again and it returns at the top when sorted by **Last Read**, newest first. Enable **Feed Sources** in the column picker to see which subscription supplied each entry. **Unread Only** can stay on while you use Recently Read.

## Review Duplicate Items in Feeds

Expand **Feeds** and select **Duplicate Items** directly below **Recently Read**. The row has Zotero’s duplicate icon and no sidebar count.

[![Duplicate Items in Feeds groups three pairs of articles from the sample subscriptions.](assets/images/rssrch-1-2-4-duplicate-items.webp)](assets/images/rssrch-1-2-4-duplicate-items.webp)

The review includes copies across your feed subscriptions, including read copies and copies hidden from the regular feed list. **Hide Duplicates** and **Unread Only** can stay on while you use this view. Quick Search and the tag selector can narrow the review to particular copies.

Different revisions of an arXiv paper stay separate. For example, two feeds linking to the same paper’s **v2** can appear together, while **v1** and the published journal article each stay separate.

Enable **Feed Sources** in the column picker to see which subscription supplied each copy. The copies can have different scores when their metadata or feed-specific scoring rules differ. Open **Score Breakdown** on each copy to compare the points.

Selecting a row also selects its matching copies in the current results. When you sort by **Score**, copies can appear far apart. Conference abstracts can share a supplement heading. Reused supplement and editorial headings need a shared article identifier or article link to match. Use the DOI and source page to review entries with incomplete metadata. The feed review keeps the individual records intact and is separate from **Duplicate Items** in My Library.

## Why the count can differ from the rows on screen

With **Unread Only** off, the sidebar counts all articles that pass the rules, duplicate and library filters. With **Unread Only** on, it counts qualifying unread articles. Temporary searches and tag selections narrow the list without changing the count.

New articles can count before RSSrch finishes fetching their details. An ellipsis means the count is still being calculated or is unavailable.

A parent folder counts eligible articles across all descendants. If two child feeds carry the same paper, each child can count it while the parent counts it once. See [[Feed Folders]] and [[Saved Feed Searches]].
