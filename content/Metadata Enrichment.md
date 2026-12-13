---
updated: 2026-12-12
title: Metadata Enrichment
description: Fill in missing abstracts, authors, identifiers and subjects, and check where the details came from.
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

To switch automatic fetching on or off while browsing feeds, open the [[Feeds Workspace and Filters#Use the home panel Settings menu|home panel Settings menu]] and select **Automatically Fetch Feed Article Details**. Its checkmark reflects the same setting shown in Zotero Settings.

| Scope | Command | When to use it |
| --- | --- | --- |
| Incoming and previously unhandled articles | **Settings → RSSrch → Article Details → Automatically Fetch Feed Article Details** | Let RSSrch check eligible articles in feeds with processing enabled. This is on by default. |
| One article | Right-click the article and choose **Fetch Article Details** | Retry a paper immediately, even if automatic fetching is off. For one article, RSSrch can try Zotero’s web translator after other lookups. |
| Several articles | Select them, right-click and choose **Update N Articles** | Update only the selection. The number in the command is the selection size. |
| One subscription | **Tools → RSSrch → More → Advanced → Update Feed Details…** | Choose a feed to check for incomplete or stale details. |
| Automatic subjects across feeds | **Tools → RSSrch → More → Advanced → Repair Subject Tags…** | Repair automatic tags while preserving manual tags. See [[Feed Subjects and Tags]]. |

![Automatically Fetch Feed Article Details is checked under Article Details](<assets/images/RSSrch 1.2.0 - Article and library settings.png>)

RSSrch makes **one automatic attempt per eligible article** and remembers that attempt across restarts. At startup it checks previously unhandled articles in small batches. A missing title or missing creator information can each qualify an article for lookup.

If the lookup fails or leaves important fields empty, right-click the article and choose **Fetch Article Details** to retry. Reading the article or refreshing the feed leaves the automatic attempt on record.

## What changes on the feed item

RSSrch checks article identity before accepting metadata from publisher pages, structured services or DOI lookups. Useful existing values usually stay in place. A complete abstract can replace boilerplate such as “View full text,” and verified creators can replace incomplete or malformed names. Accepted subjects become automatic tags when Zotero allows them.

RSSrch stores original values and field sources separately from the lookup cache. It preserves manual edits and can restore accepted values when the feed reloads.

To keep the enriched article in your personal library, choose **Add to My Library**.

Updated fields can change filters, scores, highlights and Feed Performance even for an offscreen article. For a newly arrived article waiting on enrichment, RSSrch evaluates pending [[Actions]] after the lookup finishes. A Discord template then uses the available title, author and abstract, including accepted updates. Fetching details for an older article does not turn it into a new arrival or post it. To see how that article would look, use [[Send to Discord#Preview the current template|Selected feed article]] in the template preview.

## When a lookup returns no data

*No data* means the lookup completed without finding better metadata. An *error* means the lookup failed. To retry one paper, right-click it and choose **Fetch Article Details**.

If the publisher asks for human verification, use [[Feed Refresh and Access|Verify Feed Access…]] on the subscription, then retry **Fetch Article Details**. The verified session applies to the same HTTPS origin.
