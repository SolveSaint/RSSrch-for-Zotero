---
title: Assistant Access
updated: 11/30/2026 11:29 AM
description: Connect a local assistant to Zotero, choose permissions, and check results from the RSSrch client.
tags:
  - assistant
  - rssrch
---

An exported [[First Steps|setup package]] gives an assistant a snapshot to review. For live access to the running Zotero profile, use the companion client on the same Windows computer. You need Node.js, Windows PowerShell and the extracted release ZIP. Keep its `assistant-tools` folder intact.

## Connect the client

1. In **Settings → Advanced**, enable **Allow other applications on this computer to communicate with Zotero**.
2. Open **Settings → RSSrch → Assistant access**. Enable **Read RSSrch Data**, then select the additional permissions needed for your task.
3. To use an assistant, click **Copy Connection Instructions**, paste the text into a local assistant session, and specify the task and scope. To run the client yourself, open Command Prompt in the extracted RSSrch folder.
4. Run `capabilities` to check the enabled permissions. If the client needs authorization, turn off Zotero debug logging, run `authorize`, and answer the prompt in Zotero.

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
| **Update Article Details** | Queue metadata and automatic tag updates for selected feed articles. Also enable **Automatically Fetch Feed Article Details**. |
| **Save to My Library** | List destination collections, save articles individually or in batches of up to 200, and retry a missing PDF. |
| **Recalculate Scores** | Recalculate stored scores for chosen feeds. |
| **Edit Rules & Scoring** | Preview and apply Global or per-feed rule changes, including Actions. |
| **Manage Subscriptions** | Preview and apply additions, edits or removals. Removing a subscription deletes its stored feed items. |

See [[Backend Commands]] for all 27 commands, example requests, and the results to check.
