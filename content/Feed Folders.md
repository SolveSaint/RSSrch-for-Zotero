---
updated: 2026-12-22
title: Feed Folders
description: Organize Zotero RSS feeds into nested research folders and work with combined folder views in RSSrch.
tags:
  - feed-folders
  - organization
  - feeds
  - getting-started
  - rssrch
---

Select a folder in **Feeds** to see articles from its subscriptions and subfolders. The Tag Selector uses the same selection. Feed folders are separate from My Library collections.

In the sidebar or the separate **Feeds** tab, click the chevron beside a folder to expand or collapse it. The chevron appears when the folder contains feeds or subfolders. You can also double-click the folder name or select it and press **Enter**. A collapsed folder still includes articles from its nested feeds in its article list and sidebar count.

## Open a folder alongside your current article

Right-click the folder and choose **Open in New Tab** or **Open in New Window**. The original tab keeps your article open. You can [[Saved Feed Searches|search the folder]] in the new tab, then switch back to continue reading.

## Create and organize folders

Here **Ecology** is a subscription inside **Field studies**, which is inside **Research**. Both folders show three articles because they contain the same three feed items. The gold stars come from a [[Actions#Change the appearance of matching articles and folders|Color and icon Action]].

![Expanded sidebar tree showing Research, its Field studies subfolder, and the Ecology subscription indented beneath it. Each row shows a count of three.](assets/images/rssrch-1-2-3-nested-folders.png)

| Task | In the Feeds sidebar |
| --- | --- |
| Create a top-level folder | Right-click **Feeds**, choose **Add folder…** and enter a name. |
| Create a subfolder | Right-click its parent and choose **New Subfolder…**. Folders support up to 16 levels. |
| File subscriptions | Drag one or several subscriptions onto a folder. To create a new folder from a selection, right-click the selected subscriptions and choose **Add to folder…**. |
| Move or unfile | Drag a feed or folder to its new parent. Right-click a filed subscription and choose **Remove from folder** to return it to the Feeds root. |
| Rename or delete | Right-click the folder. **Delete Folder…** moves its feeds and subfolders up one level. The subscriptions and stored articles remain in Zotero. |

Under **Settings → RSSrch → Feed Folders**, choose **Group Unfiled Feeds** to group subscriptions by provider. A provider needs at least two unfiled subscriptions to form a group. Single subscriptions stay at the root, and feeds already filed stay in their folders.

For provider logos, independent name colors and inherited feed themes, see [[Feed and Folder Appearance]].

RSSrch keeps each subscription in its folder when you update. If you recreate a subscription, RSSrch uses its full feed address to recover its folder. If an older version saved only the start of a long address and the original subscription is gone, drag the recreated feed into its folder.

To transfer your folder structure, see [[OPML Import and Export]].

## Work with several sources

Hold **Ctrl** (**⌘** on Mac) and click the folders and subscriptions you want to combine. For example, select a folder of bird journals and a separate ecology feed. The list includes both the folder’s descendants and the extra subscription.

Right-click the selection and choose **Refresh Feeds** to check those sources for new articles. **Mark Feed as Read** marks articles across the selected sources as read. To use the same selection again, [[Saved Feed Searches|save a search]] with those sources selected.

## Processing, refresh and counts

Use **RSSrch Processing** in the dashboard or right-click menu. Choose **On** or **Off** to set processing for a feed or folder. **Inherit** uses the nearest parent’s explicit setting. If no parent has one, processing is on by default.

To pause rules, scoring and Actions for a folder, set it to **Off** and leave its feeds on **Inherit**. Feeds with an explicit setting keep that setting. Zotero continues fetching subscriptions on its usual schedule.

Right-click a folder and choose **Refresh Feeds** to fetch new articles from its subscriptions and subfolders. Open **Score Metrics** for automatically updated totals. The dashboard table shows a row for each feed, with its signed score total and a right-aligned item count that follows feed visibility. Click a feed name in the table to open its [[Feed and Folder Appearance|appearance settings]]. The processing and metrics cards fold together. Fold the feed table separately. RSSrch remembers both choices as you move between sources. See [[Feed Refresh and Access]] and [[Feed Performance]].

Sidebar counts follow visibility, unread mode and duplicate hiding. If two children contain the same eligible paper, the parent may count it once. See [[Feeds Workspace and Filters]].
