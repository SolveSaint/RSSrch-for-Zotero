---
updated: 2026-11-30
title: Feed Subjects and Tags
description: Understand how RSSrch uses Zotero automatic tags, manual tags, feed subjects, enrichment-derived subjects, and folder-scoped tag browsing.
siteurl: https://solvesaint.github.io/RSSrch-for-Zotero/feed-subjects-and-tags
tags:
  - feed-subjects
  - tags
  - automatic-tags
  - metadata
  - feed-folders
  - rssrch
---

RSSrch uses Zotero tags in filtering, scoring and Actions. Choose the field according to who supplied the tag.

| Rule field | Matches | Example |
| --- | --- | --- |
| **Feed Subjects** | Automatic Zotero tags on the feed item, including feed categories and accepted publisher keywords | A publisher assigns *Neuroscience*. |
| **Manual Tags** | Non-automatic tags added by a person or an RSSrch Action | An Action adds `priority-review`. |
| **Tags** | Both automatic and manual tags | Match a term regardless of how it was added. |

## Browse or match a subject

Select a subscription and use Zotero’s Tag Selector to narrow the list. Select an [[Feed Folders|RSSrch folder]] to browse tags from the folder and its descendants. Select **Feeds** to browse across subscriptions. A tag selection changes the article list while the sidebar count continues to describe the source.

In **Edit Rules…**, choose **Feed Subjects** to match publisher classifications or **Manual Tags** to match an intentional workflow tag. For example, an Include condition on **Feed Subjects** alone can miss a paper from an untagged feed. To accept evidence from either the subjects or the abstract, put those in separate conditions and choose **Any condition matches**.

## How subjects are kept current

In Zotero’s **Settings → General**, enable **Automatically tag items with keywords and subject headings** to allow automatic subjects. With that setting enabled, RSSrch reads categories supplied by the feed and can add article-level subjects recovered through [[Metadata Enrichment]]. On refresh, feed-supplied subjects can change. RSSrch preserves manual tags and protects accepted enrichment subjects. If a matching manual tag already exists, it stays manual.

RSSrch removes placeholder subjects and decorative formatting. Unambiguous case variants and common pairs such as *neuron* and *neurons* can share one automatic tag. An idle cleanup applies these rules to existing automatic feed tags and remembers its progress across restarts.

For missing subjects across feeds, enable **Settings → RSSrch → Article Details → Automatically Fetch Feed Article Details** and choose **Tools → RSSrch → More → Advanced → Repair Subject Tags…**. Review and confirm the operation. It checks existing automatic tags, uses cached subjects where possible, and gives eligible untagged articles a bounded publisher or DOI lookup. For just one paper, right-click it and choose **Fetch Article Details**.
