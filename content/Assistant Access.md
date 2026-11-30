---
title: Assistant Access
updated: 2026-11-30
description: Connect a local assistant to Zotero, choose permissions, and check results from the RSSrch client.
tags:
  - assistant
  - rssrch
---

An exported [[First Steps|setup package]] gives an assistant a snapshot to review. For live access to the running Zotero profile, use the companion client on the same Windows computer. You need Node.js, Windows PowerShell and the extracted release ZIP. Keep its `assistant-tools` folder intact.

## Connect the client

1. Enable Zotero’s local API under **Settings → Advanced**.
2. Open **Settings → RSSrch → Assistant access**. Enable **Read RSSrch Data**, then select the additional permissions needed for your task.
3. Click **Copy Connection Instructions** in that section. Give those instructions to an assistant with local command and file access, or use the BAT client yourself.
4. From Command Prompt in the extracted release folder, run the following commands. Answer the authorization prompt in Zotero, then check that the returned capabilities include the requested operation.

```bat
assistant-tools\assistant-client.bat capabilities
assistant-tools\assistant-client.bat authorize
```

![Assistant access in Zotero Settings with Copy Connection Instructions and the Read RSSrch Data checkbox](<assets/images/RSSrch 1.2.0 - Assistant access.png>)

## Choose what the assistant can do

| Setting | What it enables |
| --- | --- |
| **Read RSSrch Data** | List feeds, folders and searches, read stored articles, and inspect feed rankings and history. |
| **Read My Library scores** | Read a saved paper’s score, identifiers, title and DOI. Also enable **Score My Library items**. |
| **Update Article Details** | Queue metadata and automatic tag updates for specific feed articles. |
| **Save to My Library** | Save selected articles, optionally file them in a collection, and request PDF recovery. |
| **Recalculate Scores** | Recalculate stored scores for chosen feeds. |
| **Edit Rules & Scoring** | Preview and apply Global or per-feed rule changes, including Actions. |
| **Manage Subscriptions** | Preview and apply additions, edits or removals. Removing a subscription deletes its stored feed items. |

## Find the right command

| Task | Client commands |
| --- | --- |
| Check the connection | `capabilities`, `authorize` |
| Find sources and destinations | `feeds`, `folders`, `searches`, `collections` |
| Read articles and request details | `query`, `next`, `get`, `enrich` |
| Save one article or a batch | `save`, `save-status`, `save-batch`, `save-batch-status` |
| Recover a missing PDF | `pdf-recover`, `pdf-recover-status` |
| Review and change rules | `rules-get`, `rules-preview`, `rules-apply`, `rules-history` |
| Review and change subscriptions | `feed-get`, `feed-preview`, `feed-apply` |
| Compare feeds and update score history | `feed-value-ranking`, `feed-value-history`, `feed-value-refresh`, `feed-value-status` |

## Check the result

For a feed query, select a feed, folder, saved search or all feeds explicitly and follow every result page. For My Library score pages, repeat the query with the returned item-key cursor. For rule and subscription changes, read the current revision, inspect the preview, and apply its exact preview ID. A newer revision requires a fresh preview.

A save returns a job ID. Follow **save-status** or **save-batch-status** to see which library item was saved or reused, whether it was filed, and whether it has a PDF. A saved bibliographic record can be complete enough to keep even when the PDF is unavailable. **pdf-recover** and **pdf-recover-status** handle an explicit retry for a saved paper. An enrichment request uses **get** to check the resulting fields. The extracted `assistant-tools/README.md` and **Copy Connection Instructions** contain all 27 commands, request examples and result checks.
