---
title: Feed Refresh and Access
updated: 2026-11-30
description: Refresh selected subscriptions or folders and verify publisher access when a feed is blocked.
tags:
  - feeds
  - troubleshooting
  - rssrch
---

Right-click one subscription and choose **Refresh Feed**, or select several subscriptions and choose **Refresh Feeds**. On a folder, **Refresh Feeds** includes its nested folders. If one subscription fails, RSSrch identifies it and continues with the others. Zotero controls ordinary scheduling and retention. If a refresh fails, Zotero keeps the stored articles and their read states through that failed attempt. After a successful refresh, the subscription’s retention settings apply again.

## When a publisher requests human verification

1. Right-click the affected subscription and choose **Verify Feed Access…**.
2. Complete the publisher’s check in the Zotero window. Click **Refresh Feed** above the page.
3. RSSrch checks for valid RSS or Atom and refreshes that subscription. If an article from the same publisher still lacks details, right-click it and choose **Fetch Article Details**.

Closing the window before clicking **Refresh Feed** cancels verification. Other feeds and article metadata requests can reuse a verified session on the same HTTPS origin. For an older HTTP subscription, RSSrch tries its HTTPS equivalent and retains the stored address. The publisher must support HTTPS there.

A session can expire, and Zotero discards it on exit or when RSSrch is disabled. Some publishers still reject the embedded browser. For supported Europe PMC search feeds, a confirmed challenge can trigger a public API fallback covering the first 25 search results. It preserves the subscription and existing articles.
