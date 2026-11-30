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
3. Click **Copy Connection Instructions** in that section. Give those instructions to an assistant with local command and file access, or use the BAT client yourself.
4. From Command Prompt in the extracted release folder, run `capabilities` to check the installed version and enabled permissions. Run `authorize` if a current grant is needed, with Zotero debug logging off. Answer the prompt in Zotero.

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

## Run a backend command

Open [[Backend Commands]] for all 27 commands, with Command Prompt examples, JSON request files, and the results to check. For a first read-only task, list subscriptions with [[Backend Commands#feeds|feeds]], find stored papers with [[Backend Commands#query|query]], and open one result with [[Backend Commands#get|get]].

To hand the same workflow to an assistant, click **Copy Connection Instructions** in Zotero and paste the text into a local assistant session. Then specify the task and scope, such as listing unread articles from one subscription.
