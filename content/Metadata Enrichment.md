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

RSS feeds often provide incomplete article metadata.

One publisher may supply a full abstract, DOI, authors, publication date, and subjects, while another may provide only a title and URL.

RSSrch **Metadata Enrichment** supplements sparse Zotero feed items with additional research-useful metadata when trustworthy information can be resolved.

Possible improvements include:

- DOI recovery
- abstract improvement
- creator recovery
- publication and publisher metadata
- publication date
- section or article type
- volume, issue, and page information
- ISSN and language
- subject and keyword metadata
- other structured article metadata

Metadata Enrichment is enabled by default.

## Enrichment supplements Zotero feeds

Zotero remains responsible for:

- RSS subscriptions
- feed retrieval
- native feed-item storage
- feed refresh
- native item management

RSSrch writes accepted titles, abstracts, creators, identifiers and other supported fields to the Zotero feed item. Open its right-hand **Info** pane to inspect the saved result. RSSrch records original values and the source of each accepted change separately from the expiring lookup cache.

## Enrichment does not create My Library items

Metadata Enrichment operates on Zotero **feed items**.

It does not automatically create normal Zotero library items.

For example:

```text
Feed item
↓
Metadata Enrichment
↓
Still a feed item
```

Adding a paper to **My Library** is a separate Zotero operation.

RSSrch can invoke that operation through [[Actions]] or through the Reader's **Add to My Library** control, but enrichment itself does not perform it.

## Feed metadata normally remains authoritative

RSSrch does not blindly replace feed metadata whenever an external source returns another value.

For ordinary scalar metadata fields, an existing useful native feed value generally takes precedence.

For example:

```text
Native publication title exists
↓
Use native publication title

Native publication title missing
+
enrichment provides one
↓
Use enriched publication title
```

This applies to fields such as publication metadata and date.

There are two important quality-aware exceptions:

- abstracts
- creators

RSSrch evaluates those fields more carefully because some feeds technically provide them but provide poor or malformed values.

## Abstract quality is evaluated

A feed-provided abstract is not treated as useful merely because the field is non-empty.

RSSrch evaluates abstract quality using characteristics such as:

- length
- word count
- title duplication
- obvious boilerplate
- whether the text appears to be only a short summary fragment

Internally, abstracts are classified broadly as:

```text
missing
weak
brief
usable
substantial
```

Examples of weak values can include:

```text
Abstract not available

View full text

Copyright ...

[article title repeated as the abstract]
```

RSSrch can reject an enrichment candidate that is itself too weak or looks like boilerplate.

## Better abstracts can replace weak feed abstracts

If the native feed abstract is already useful, RSSrch normally keeps it.

An enrichment candidate replaces the native abstract only when the candidate is materially better according to the quality comparison.

Conceptually:

```text
Useful feed abstract
+
similar enrichment abstract
↓
Keep feed abstract
```

but:

```text
Very short or weak feed abstract
+
substantially better article abstract
↓
Use enriched abstract
```

and:

```text
Missing feed abstract
+
usable enrichment abstract
↓
Use enriched abstract
```

This prevents enrichment from replacing useful feed text simply because another source happens to return an abstract.

## Creator recovery is also quality-aware

Author metadata can also be malformed in RSS feeds.

RSSrch evaluates creator lists for issues such as:

- missing creators
- placeholder-heavy creator lists
- unusable creator information
- apparent first-name / last-name inversion involving initials

If the native creator list is useful, RSSrch retains it.

If it is missing or clearly lower quality, an enrichment-derived creator list can be used instead.

Conceptually:

```text
Good feed creators
↓
retain feed creators
```

```text
Missing or poor feed creators
+
better enriched creators
↓
use enriched creators
```

RSSrch can also repair a recognizable inverted-initial pattern for effective feed presentation when appropriate.

## What Zotero saves

The native Info pane, Reader, and matching rules can all use accepted values. RSSrch keeps provenance and protects manual edits. On a feed reload it can restore accepted values from local records while RSSrch is enabled. Fields unavailable for the native item type can still appear in RSSrch. Selecting several articles together does not start a bulk write-back.

Accepted publisher subjects become automatic Zotero tags when Zotero’s automatic-tag setting permits them. See [[Feed Subjects and Tags]].

## Automatic attempts

Enable **Settings → RSSrch → Article Details → Automatically Fetch Feed Article Details**. RSSrch checks eligible items from feeds with effective processing enabled. Missing titles and missing creators are independent reasons to fetch details, as are gaps in abstracts, identifiers or subjects when sufficient identity is available.

Each eligible feed item receives one automatic attempt. RSSrch remembers the attempt across restarts, including incomplete results, errors and lookups with no data. On startup, it checks unhandled articles in small batches after Zotero is ready. A feed refresh or expired cache does not grant a second automatic attempt. Use a manual command to retry a particular paper.

![RSSrch Settings showing the automatic article details option beside the separate library scoring and snapshot options](<assets/images/RSSrch 1.2.0 - Article and library settings.png>)

## Enrichment can affect Admission and Score

Metadata Enrichment is not merely cosmetic.

Fields recovered by enrichment can participate in RSSrch rules.

For example, enrichment might provide:

```text
Abstract:
ferroptosis is associated with...

Feed Subject:
Oxidative Stress

Publication:
Journal of Neurochemistry
```

Those values can then affect:

- [[Include and Exclude Rules]]
- [[Relevance Scoring]]
- Reader highlights
- Score breakdowns
- subsequent [[Actions]]

After queued enrichment finishes, RSSrch invalidates the item's prior evaluation data so rules and scoring can use the updated metadata.

## Enrichment and Actions

For newly added feed items, Actions wait when enrichment has been queued.

For example:

```text
New item arrives
↓
Abstract is missing
↓
Enrichment queued
↓
Better abstract resolved
↓
Admission evaluated
↓
Final Score calculated
↓
Action conditions evaluated
```

This prevents an Action from firing prematurely based only on the sparse initial RSS payload when RSSrch already knows that additional metadata resolution is pending.

If enrichment finds no additional information, normal RSSrch processing still continues using the metadata that is available.

## Update details manually

| What needs attention | What to do |
| --- | --- |
| One article | Right-click it and choose **Fetch Article Details**. This forces a retry, including when automatic fetching is off. A single explicit request can use Zotero’s web translator after lighter lookups. |
| Several selected articles | Right-click and choose **Update N Articles**. RSSrch queues the selection and avoids launching a browser translator for each paper. |
| One subscription | Choose **Tools → RSSrch → More → Advanced → Update Feed Details…** and select the feed to check for incomplete or stale details. |
| Automatic subjects across feeds | Enable enrichment, then choose **Tools → RSSrch → More → Advanced → Repair Subject Tags…**. Confirm the operation. RSSrch reports preparation and processing progress and preserves manual tags. |

If a publisher blocked the first attempt, see [[Feed Refresh and Access]]. After successful verification, retry **Fetch Article Details** on the article. RSSrch can reuse a verified session for the same HTTPS origin.

## How RSSrch resolves metadata

RSSrch uses several metadata strategies.

The exact sequence can vary according to the article source and the metadata already available.

Resolution can include:

```text
DOI metadata search
+
structured webpage metadata
+
publisher-specific resolvers
+
publisher or literature APIs
+
PubMed / Europe PMC metadata
+
manual-only Zotero web translation fallback
```

RSSrch combines useful results while tracking where individual fields originated.

## Structured page metadata

Many scholarly article pages expose structured metadata through sources such as:

- citation meta tags
- Dublin Core metadata
- PRISM metadata
- JSON-LD
- publisher keyword metadata

RSSrch contains a general structured-page resolver that can extract available research metadata without opening a full browser translator.

Possible values include:

```text
Title
Abstract
DOI
Publication
Publisher
Date
Volume
Issue
Pages
ISSN
Language
Creators
Subjects / Keywords
```

This is one of the primary lightweight enrichment paths.

## Publisher-specific resolvers

RSSrch also contains targeted resolver adapters for sources where a specialized path provides better or more efficient metadata.

RSSrch uses specialized resolvers for sources including:

- Europe PMC / PubMed
- bioRxiv
- medRxiv
- MDPI
- Cell Press

These adapters can use publisher APIs, XML, PubMed records, or other structured sources instead of relying entirely on large article webpages.

For example:

```text
bioRxiv / medRxiv
→ publisher API

MDPI
→ article XML

Europe PMC
→ PubMed metadata path
```

The resolver architecture is prioritized so a strong specialized source can satisfy the metadata need without unnecessary additional requests.

## DOI lookup

When a DOI is available, RSSrch can use Zotero's DOI metadata translation machinery to retrieve structured metadata.

The lookup is performed without saving an item to My Library and without downloading attachments.

Conceptually:

```text
DOI
↓
Zotero metadata search
↓
translated metadata
↓
identity and quality checks before accepted fields are saved
```

The DOI path is one enrichment source among several.

On specialized publisher domains, RSSrch can defer the DOI request when a direct resolver is expected to provide the same or better metadata more efficiently.

If the specialized resolver leaves important gaps, DOI lookup can still be attempted afterward.

## Identity protection

External metadata is not accepted merely because a resolver returned an article.

RSSrch performs identity checks before incorporating translated metadata.

The checks can use information such as:

- DOI agreement
- normalized article title
- substantial title overlap

For example:

```text
Feed DOI:
10.xxxx/example1

Returned DOI:
10.xxxx/example2
↓
Reject metadata
```

RSSrch also checks title similarity when appropriate.

This reduces the risk that a search, redirect, or publisher page produces metadata belonging to a different paper.

## Metadata from multiple resolvers can be combined

One resolver does not necessarily need to provide every field.

RSSrch can combine compatible metadata from multiple sources.

For example:

```text
Publisher resolver
→ Abstract
→ Subjects

DOI search
→ Publication
→ Volume
→ Issue

Structured page
→ Publisher
→ Language
```

These contributions can be merged into one enrichment record.

RSSrch records the contributing resolver or field source so provenance is not lost.

## Better enrichment candidates can replace weaker enrichment candidates

When several enrichment sources provide the same field, RSSrch does not simply allow the last resolver to overwrite everything.

Metadata merging considers source quality and field-specific rules.

For example, date selection considers:

- resolver priority
- available date precision

Abstract selection compares text quality.

Creator selection compares creator-list quality.

This allows specialized or authoritative sources to improve earlier generic results without indiscriminately replacing useful information.

## Subject terms are filtered before use

Publisher metadata can contain values that are technically classified as keywords or subjects but are not useful research tags.

RSSrch filters subject candidates before storing or applying them.

Examples of rejected material can include:

- placeholder values
- boilerplate
- excessively sentence-like values
- known source-specific noise

Accepted subjects are deduplicated case-insensitively before they are retained.

See [[Feed Subjects and Tags]] for more details.

## Caching and retries

RSSrch caches resolved metadata and lookup outcomes to reduce repeated requests. The persistent record of an automatic attempt is separate. A manual **Fetch Article Details** can retry a paper even if a prior attempt returned no data or a cache entry is still fresh.

## Session request caching

During an active enrichment run, RSSrch also reuses identical requests where possible.

For example, repeated attempts to resolve the same:

- URL
- DOI
- DOI-to-PMID mapping

can reuse session state rather than immediately repeating the same network request.

RSSrch also remembers certain failed URLs and domains during the active session to reduce repeated requests to sources that are currently unavailable or blocking access.

## Network requests are paced

Enrichment uses bounded request lanes rather than launching all external lookups simultaneously.

Separate request classes can be paced independently for areas such as:

- DOI lookup
- structured metadata
- publisher APIs
- NCBI / PubMed APIs
- browser translation

The enrichment queue itself is also concurrency-limited.

This is intended to keep background metadata work from overwhelming Zotero or external services.

## Progress reporting

When queued or manual enrichment is running, RSSrch reports progress.

The status can distinguish outcomes such as:

```text
enriched
cached
no-data
errors
skipped
```

For a long operation, the progress display also reports how many items have completed and how many remain queued or active.

This is particularly useful for:

- feed-level enrichment
- selected multi-item enrichment
- subject-tag backfill

## No-data does not necessarily mean failure

A resolver can complete successfully without finding information that improves the item.

RSSrch distinguishes:

```text
success
```

from:

```text
no-data
```

and from:

```text
error
```

A **no-data** result means the enrichment paths completed without producing a useful improvement.

It does not necessarily indicate a network or resolver failure.

Likewise, an error may be cached temporarily so RSSrch does not immediately repeat an unsuccessful request.

## Enrichment requires usable external identity

Most network enrichment depends on an article URL or DOI.

An item with:

```text
No URL
No DOI
```

normally cannot enter automatic metadata enrichment because RSSrch lacks a sufficiently useful external lookup identity.

This does not prevent the feed item itself from being used in Zotero or evaluated with whatever native metadata it already contains.

## Enrichment does not guarantee complete metadata

Metadata Enrichment is opportunistic.

RSSrch cannot guarantee that every publisher exposes:

- an abstract
- complete creators
- subject terms
- a DOI
- publication metadata

Some sources:

- block automated requests
- provide incomplete structured metadata
- expose no useful external resolver
- omit article-level subjects
- return metadata that fails RSSrch's identity or quality checks

In those cases, RSSrch retains the available feed metadata rather than inventing missing values.

## Where enriched metadata appears

Enriched values can affect several parts of RSSrch.

### Reader

The RSSrch Reader uses effective metadata and can show:

- improved abstract
- effective creators
- publication information
- date
- DOI
- Feed Subjects
- enrichment provenance

A successful enrichment record is identified in the Metadata area as:

```text
Enriched via [resolver]
```

### Zotero feed item list

Accepted fields supported by the Zotero item type appear on the native feed item. The list and Info pane can therefore show the improved data. Original-value records preserve what came from the feed.

### Rules and scoring

Applicable enriched metadata is available to RSSrch's condition evaluation.

That means enrichment can improve the evidence available to:

- Admission
- Relevance Scoring
- Action conditions

### Feed Subjects

Accepted subject metadata can be applied as automatic Zotero tags and becomes available through the **Feed Subjects** field.

For one article, compare Zotero’s **Info** pane with the Reader’s metadata and subjects. For a later manual retry, use **Fetch Article Details** and inspect the fields again.

## Metadata Enrichment as part of the research pipeline

RSSrch uses enrichment to improve the information available to the rest of the research workflow.

Conceptually:

```text
Zotero RSS feed
↓
Native feed metadata
↓
RSSrch Metadata Enrichment
↓
Effective research metadata
↓
Admission
↓
Relevance Scoring
↓
Actions
↓
Reader workflow
```

Enrichment is therefore not intended to replace Zotero's RSS system.

Its purpose is to make the metadata already flowing through Zotero more useful for research discovery, filtering, ranking, and review.

## Next

RSSrch brings the effective metadata, Admission result, Relevance Score, subjects, tags, and research controls together in its integrated reading and triage interface.

➡️ Continue to [[Reader Workflow]]
