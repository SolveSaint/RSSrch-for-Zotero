---
title: Assistant Access
updated: 12/04/2026 4:24 AM
description: Connect a local assistant to Zotero, choose permissions, and check results from the RSSrch client.
tags:
  - assistant
  - rssrch
---
An exported [[First Steps|setup package]] gives an assistant a snapshot to review. For live access, run the companion client on the same Windows computer as Zotero. It requires Node.js and Windows PowerShell.

## Connect the client

1. Download the public `.xpi` from the [RSSrch download page](https://github.com/SolveSaint/RSSrch-for-Zotero/releases/latest). Make a copy, change the copy’s extension to `.zip`, and open the ZIP. Extract the `assistant-tools` folder.
2. In the destination folder, check for `assistant-tools\assistant-client.bat` and `assistant-tools\assistant-client.js`. If you already have both files in an RSSrch source folder, you can use that folder instead.
3. In Zotero, open **Settings → Advanced** and enable **Allow other applications on this computer to communicate with Zotero**.
4. Open **Settings → RSSrch → Assistant access**. Enable **Read RSSrch Data** and any additional permissions your task requires.
To use an assistant, click **Copy Connection Instructions**, paste the text into a local assistant session, and describe the task.
To run the client yourself, open Command Prompt in the folder that contains `assistant-tools`. Run `capabilities` to check permissions. If `debugLogging` is true, turn off Zotero debug logging before requesting authorization or data. When the client needs authorization, run `authorize` and answer the prompt in Zotero.

```bat
assistant-tools\assistant-client.bat capabilities
assistant-tools\assistant-client.bat authorize
```

![Copy Connection Instructions and Read RSSrch Data in Assistant access settings](<assets/images/RSSrch 1.2.0 - Assistant access.png>)

## Choose what the assistant can do

| Setting | What it enables |
| --- | --- |
| **Read RSSrch Data** | Required for data requests. List feeds, folders and searches, read stored articles, and inspect feed rankings and history. |
| **Read My Library scores** | Read a saved paper’s score, identifiers, title and DOI. Also enable **Score My Library items**. |
| **Update Article Details** | Queue metadata and automatic tag updates for selected feed articles. Also enable **Automatically Fetch Feed Article Details**. |
| **Save to My Library** | List destination collections, save articles individually or in batches of up to 200, and retry a missing PDF. |
| **Recalculate Scores** | Recalculate stored scores for chosen feeds. |
| **Edit Rules & Scoring** | Preview and apply Global or per-feed rule changes, including Actions. Removing a saved rule set requires confirmation in Zotero. |
| **Manage Subscriptions** | Preview and apply additions, edits or removals. Zotero asks you to confirm before deleting a subscription and its stored feed items. Cancel keeps both. |

**Reset Options** on the RSSrch settings page also turns off Assistant access and its permissions. To reconnect after a reset, enable **Read RSSrch Data** and the permissions you want, then check `capabilities` again. See [[Data and Backups#Upgrades and resets]].

See [[Backend Commands]] for all 27 commands, example requests, and the results to check.
