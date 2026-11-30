---
updated: 2026-11-30
title: Feed Folders
description: Organize Zotero RSS feeds into nested research folders and work with combined folder views in RSSrch.
tags:
  - feed-folders
  - organization
  - feeds
  - getting-started
  - rssrch
---

Select a folder in Zotero’s **Feeds** tree to see articles from its subscriptions and all nested folders. In the example below, selecting *Ecology* includes both Coastal Ecology and the River Ecology subscription nested under *Freshwater*. The Tag Selector covers the same descendant feeds. Folders organize subscriptions independently of My Library collections.

![Ecology contains Coastal Ecology and a Freshwater subfolder with River Ecology](<assets/images/RSSrch - Folders Example.png>)

## Create and organize folders

| Task | In the Feeds sidebar |
| --- | --- |
| Create a top-level folder | Right-click **Feeds → Add folder…** and enter a name. |
| Create a subfolder | Right-click its parent and choose **New Subfolder…**. Folders support up to 16 levels. |
| File subscriptions | Drag one or several subscriptions onto a folder. To create a new folder from a selection, right-click the selected subscriptions and choose **Add to folder…**. |
| Move or unfile | Drag a feed or folder to its new parent. Right-click a filed subscription and choose **Remove from folder** to return it to the Feeds root. |
| Rename or delete | Right-click the folder. **Delete Folder…** promotes its direct feeds and subfolders one level. The subscriptions and stored articles remain in Zotero. |

**Settings → RSSrch → Feed Folders → Group Unfiled Feeds** groups providers with at least two unfiled subscriptions. A lone subscription stays at the root, and feeds already in folders keep their locations. To transfer an existing hierarchy, see [[OPML Import and Export]].

## Processing, refresh and counts

Use **RSSrch Processing** in the dashboard or right-click menu. **On** and **Off** explicitly set processing for a feed or folder. **Inherit** follows the nearest parent with an explicit setting and defaults to on. A feed can override its folder. To pause RSSrch rules, scoring and Actions for one folder, choose **Off** there and leave its feeds on **Inherit**. Zotero continues fetching subscriptions on its own schedule.

Right-click a folder and choose **Refresh Feeds** to fetch its subscriptions and descendants. **Calculate Scores** in the dashboard calculates score metrics for stored articles in that scope. See [[Feed Refresh and Access]] and [[Feed Performance]].

Sidebar counts follow visibility, unread mode and duplicate hiding. If two children contain the same eligible paper, the parent may count it once. See [[Feeds Workspace and Filters]].
