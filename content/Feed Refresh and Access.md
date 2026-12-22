---
title: Feed Refresh and Access
updated: 2026-12-22
description: Refresh selected subscriptions or folders and verify publisher access when a feed is blocked.
tags:
  - feeds
  - troubleshooting
  - rssrch
---

Right-click a subscription and choose **Refresh Feed**. To check several sources together, hold **Ctrl** (**⌘** on Mac) and select subscriptions, [[Feed Folders|folders]] or both. Right-click the selection and choose **Refresh Feeds**. Each selected folder includes its subfolders.

If a refresh fails, RSSrch identifies the affected subscription and continues with the others. Zotero keeps that subscription’s stored articles and read states. After a successful refresh, its usual retention settings apply. Zotero manages scheduled refreshes.

If a feed refresh fails, RSSrch skips Zotero’s expiry cleanup for that refresh. Existing entries keep their read state while the publisher is unavailable. After a successful refresh, Zotero’s normal retention settings apply again.

## When a publisher requests human verification

1. Right-click the affected subscription and choose **Verify Feed Access…**.
2. Complete the publisher’s check in the Zotero window. Click **Refresh Feed** above the page.
3. RSSrch checks for valid RSS or Atom and refreshes that subscription. If an article from the same publisher still lacks details, right-click it and choose **Fetch Article Details**.

![Verification toolbar above the publisher page, with the Refresh Feed button highlighted.](assets/images/rssrch-1-2-3-feed-verification.png)

Click **Refresh Feed** before closing the window to finish verification. Other feeds and article lookups can reuse that session on the same HTTPS origin. Zotero discards the session when you exit Zotero or disable RSSrch. The session can also expire.

For an older HTTP subscription, RSSrch tries the HTTPS address and keeps the original subscription URL. The publisher must support HTTPS at that address.

Some publishers reject the embedded browser. For supported Europe PMC search feeds, RSSrch can use the public API after a confirmed challenge. This fallback covers the first 25 search results and preserves the subscription and existing articles.
