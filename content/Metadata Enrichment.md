---
updated: 2026-11-30
title: Metadata Enrichment
description: Understand how RSSrch supplements sparse Zotero feed metadata with abstracts, creators, publication details, subjects, DOI information, and provenance-aware metadata from external sources.
siteurl: https://solvesaint.github.io/RSSrch-for-Zotero/metadata-enrichment
tags:
  - metadata
  - enrichment
  - abstracts
  - feed-subjects
  - doi
  - research-workflow
  - rssrch
---

When a feed supplies only a title and link, RSSrch can look up the article’s abstract, authors, DOI, publication details and subjects. Open the feed item’s **Info** pane to see accepted fields saved to Zotero. The [[Reader Workflow|Reader]] can also show the metadata source and values unsupported by the Zotero item type.

## Choose how to fetch details

| Scope | Command | When to use it |
| --- | --- | --- |
| Incoming and previously unhandled articles | **Settings → RSSrch → Article Details → Automatically Fetch Feed Article Details** | Let RSSrch check eligible articles in feeds with processing enabled. This is on by default. |
| One article | Right-click the article and choose **Fetch Article Details** | Retry a paper immediately, even if automatic fetching is off. A single explicit lookup can use Zotero’s web translator after lighter lookups. |
| Several articles | Select them, right-click and choose **Update N Articles** | Update only the selection. The number in the command is the selection size. |
| One subscription | **Tools → RSSrch → More → Advanced → Update Feed Details…** | Choose a feed to check for incomplete or stale details. |
| Automatic subjects across feeds | **Tools → RSSrch → More → Advanced → Repair Subject Tags…** | Repair automatic tags while preserving manual tags. See [[Feed Subjects and Tags]]. |

![Automatically Fetch Feed Article Details is checked under Article Details](<assets/images/RSSrch 1.2.0 - Article and library settings.png>)

Each eligible feed item gets **one automatic attempt**, remembered across restarts. On startup, RSSrch checks unhandled items in small background batches. Missing titles or creators can qualify independently. If a lookup fails, returns no data or leaves important fields empty, use a manual command for another attempt.

## What changes on the feed item

RSSrch checks article identity before accepting metadata from publisher pages, structured services or DOI lookups. Useful existing values usually stay in place. A complete abstract can replace boilerplate such as “View full text,” and verified creators can replace incomplete or malformed names. Accepted subjects become automatic tags when Zotero allows them.

RSSrch records original values and field sources separately from the lookup cache, preserves manual edits, and can restore accepted values when the feed reloads. Enrichment updates the feed record. Use **Add to My Library** when the paper should also be saved to the personal library.

Updated fields can change filters, scores, highlights and Feed Performance even for an offscreen article. For a newly arrived article waiting on enrichment, RSSrch evaluates pending [[Actions]] after the lookup finishes.

## When a lookup returns no data

*No data* means the sources returned no usable improvement. An *error* means the lookup ran into a problem. To request another attempt for one paper, select it and use **Fetch Article Details**. If the publisher requires a human check, use [[Feed Refresh and Access|Verify Feed Access…]] on the subscription, then retry **Fetch Article Details**. A verified session applies to the same HTTPS origin.
