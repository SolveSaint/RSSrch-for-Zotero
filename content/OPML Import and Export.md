---
title: OPML Import and Export
updated: 2026-11-30
description: Transfer subscriptions and their nested folder organization with an OPML file.
tags:
  - feeds
  - opml
  - rssrch
---

Use OPML to move a list of subscriptions and its folder hierarchy to another installation. To export your current organization, choose **Tools → RSSrch → More → Export → Feeds as OPML…**, then choose where to save the file.

## Import a hierarchy

Use Zotero’s **File → New Feed → From OPML…** command and select the OPML file with RSSrch enabled. Zotero creates or recognizes the subscriptions. RSSrch observes that import and maps the OPML outlines into [[Feed Folders]]. Expand **Feeds** and check the destination folders. RSSrch reuses matching folders under the same parent and files subscriptions it can match by URL. Reimporting can move an existing subscription to the folder specified in the OPML.

OPML carries folder names, feed names and subscription addresses. After importing on another computer, use Zotero to refresh the feeds and retrieve available articles. For a research model use the rule export in [[Rule Manager]]. To transfer named search criteria, use the JSON commands in [[Saved Feed Searches]].
