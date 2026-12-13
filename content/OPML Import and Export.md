---
title: OPML Import and Export
updated: 2026-12-11
description: Transfer subscriptions and their nested folder organization with an OPML file.
tags:
  - feeds
  - opml
  - rssrch
---

Use OPML to move a list of subscriptions and its folder hierarchy to another installation. To export your current organization, choose **Tools → RSSrch → More → Export → Feeds as OPML…**, then choose where to save the file.

## Import a hierarchy

With RSSrch enabled, choose **File → New Feed → From OPML…** in Zotero and select the file. Zotero adds new subscriptions and recognizes existing ones. RSSrch uses the OPML structure to organize them into [[Feed Folders]].

Expand **Feeds** to check the result. RSSrch reuses matching folders under the same parent and places subscriptions by URL. Importing again can move an existing subscription to the folder named in the file.

![Feeds tree showing Fieldwork expanded to Coasts, with Coastal Birds and Estuaries nested underneath.](assets/images/rssrch-1-2-3-opml-hierarchy.png)

In this example, the OPML places both subscriptions under **Fieldwork → Coasts**.

OPML includes folder names, feed names and subscription addresses. After importing on another computer, refresh the feeds in Zotero to retrieve available articles.

Folder and feed appearance choices are stored locally in `rssrch/feed-appearance.json`. OPML carries the subscription hierarchy; keep a separate [[Data and Backups|backup of your RSSrch data]] for appearance settings and custom media.

To transfer a research model, use the rule export in [[Rule Manager]]. To transfer saved search criteria, use the JSON export in [[Saved Feed Searches]].
