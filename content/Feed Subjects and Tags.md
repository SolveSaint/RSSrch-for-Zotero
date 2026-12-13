---
updated: 2026-12-11
title: Feed Subjects and Tags
description: Browse feed subjects and use publisher keywords or manual tags in your rules.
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

In **Edit Rules…**, choose **Feed Subjects** for publisher classifications or **Manual Tags** for tags added by a person or an Action. To include papers from feeds without subject tags, add a separate **Abstract** condition and choose **Any condition matches** so either the subject or the abstract can qualify the paper.

![Include condition with Feed Subjects selected, the contains operator, and migration entered as the term.](assets/images/rssrch-1-2-3-feed-subject-match.png)

This condition includes an article when one of its automatic subject tags contains `migration`.

## Show tags in a Discord post

In a [[Template Field Guide|Discord template]], use `[SUBJECTS]` or `[CATEGORIES]` for publisher subjects. Use `[TAGS]` to include manual tags as well. To emphasize matching words already in the abstract, enable **Bold rule terms and tags in the abstract** on the Discord action. A tag list and bolded abstract text can be used independently.

## How subjects are kept current

In Zotero’s **Settings → General**, enable **Automatically tag items with keywords and subject headings** to let RSSrch use categories from the feed and add subjects recovered through [[Metadata Enrichment]]. On refresh, feed-supplied subjects can change. RSSrch preserves manual tags and protects accepted enrichment subjects. If a matching manual tag already exists, it stays manual.

RSSrch removes placeholder subjects and decorative formatting. Unambiguous case variants and common pairs such as *neuron* and *neurons* can share one automatic tag. An idle cleanup applies these rules to existing automatic feed tags and remembers its progress across restarts.

To repair missing subjects across feeds, enable **Settings → RSSrch → Article Details → Automatically Fetch Feed Article Details**. Choose **Tools → RSSrch → More → Advanced → Repair Subject Tags…**, review the operation and confirm. RSSrch checks automatic tags and reuses cached subjects where possible. For eligible articles that still have no tags, it can make a limited lookup by publisher or DOI.

For one paper, right-click it and choose **Fetch Article Details**.
