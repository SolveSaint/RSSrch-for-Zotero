---
title: Backend Commands
description: Use the RSSrch command-line client to find articles, save papers, manage subscriptions and rules, and inspect feed scores.
tags:
  - assistant
  - rssrch
---

Run backend commands from Windows Command Prompt or through an assistant with local command and file access. [[Assistant Access#Connect the client|Connect the client]] covers setup. For an assistant, **Settings → RSSrch → Assistant access → Copy Connection Instructions** copies the connection steps and command examples.

Keep Zotero open and run commands from the folder that contains `assistant-tools`. For a command with `--request`, expand its examples and save one JSON body as the named UTF-8 file. Replace sample IDs, item keys, feed URLs, revisions and cursors with the exact values from your results.

Read the result in Command Prompt or add `--out result.json` to write it to a new file. Use a different filename for the request and the result.

The default local port is `23119`. Add `--port N` if Zotero uses a different port.

## Connect to Zotero

### capabilities

Check which backend features and permissions the running profile offers. This command works with assistant permissions off. Look for `nativeAuthSupported`, `enabled`, and the permission for the task. `queryFeatures` lists supported features. If `debugLogging` is true, turn off Zotero debug logging before authorization or data requests.

```bat
assistant-tools\assistant-client.bat capabilities
```

### authorize

Request a native authorization prompt in Zotero. **Allow** grants one authenticated request. **Always Allow** remembers the decision. Run this command again if the client reports a missing grant or a changed session. The client stores the credential locally using Windows protection.

```bat
assistant-tools\assistant-client.bat authorize
```

## Find feeds, folders and collections

These lists supply the identifiers used in later requests. When a response contains `page.cursor`, repeat the same command with `--cursor COPY_CURSOR` to read the next page.

### feeds

List the profile’s RSS and Atom subscriptions. Copy the exact `feed` reference for the subscription you want, including its numeric `libraryID` and subscribed `url`.

```bat
assistant-tools\assistant-client.bat feeds --limit 20
```

### folders

List the RSSrch folder hierarchy. Copy the folder ID to use that folder as an article query scope. For the sidebar workflow, see [[Feed Folders]].

```bat
assistant-tools\assistant-client.bat folders --limit 20
```

### searches

List [[Saved Feed Searches|saved feed searches]]. To run one, copy its `id`, `revision`, and `scopeFingerprint` into a `query` request. These identify the saved criteria and scope.

```bat
assistant-tools\assistant-client.bat searches --limit 20
```

### collections

List personal Zotero collections available as filing destinations. Enable **Save to My Library** and copy the destination’s `libraryID` and `key`. Use the pair in a single or batch save.

```bat
assistant-tools\assistant-client.bat collections --limit 20
```

## Read articles and scores

For a first read-only workflow, run `feeds`, run `query` with a subscription from the list, then pass one returned `feed` and `itemKey` to `get`.

### query

Search articles already stored in Zotero across all subscriptions, specific feeds, a folder, or a saved search. Feed results list the newest stored entries first. Each result includes the item key and feed reference. If the response includes `page.cursor`, pass it to `next` for the following page.

- For unread articles, add `"readState": "unread"`.
- To read stored scores, use `"scoreMode": "cached"`. A calculated zero is a valid score. Check whether a score is missing or stale before using it to rank articles.
- To filter by the date Zotero received an article, use `"dateAdded": {"from": "2026-01-01T00:00:00Z"}` with your chosen date. For publication dates, use a Zotero search condition or a saved search.

To list **saved papers**, enable **Score My Library items** and **Read My Library scores**, then use the `myLibrary` scope. Add `collectionKey` for direct members of one collection. Results are ordered by item key. Repeat `query` with the same scope and the returned `nextAfterItemKey` as `afterItemKey` until it is null. See [[My Library Scoring]].

```bat
assistant-tools\assistant-client.bat query --request query.json
```

> [!example]- query.json · choose one request
>
> **All stored feed articles**
>
> ```json
> {"scope": {"kind": "all"}, "limit": 20, "scoreMode": "cached"}
> ```
>
> **Selected subscriptions**
>
> ```json
> {
>   "scope": {"kind": "feeds", "feeds": [{"libraryID": 2, "url": "https://example.org/feed"}]},
>   "limit": 20,
>   "scoreMode": "cached"
> }
> ```
>
> **Selected folders**
>
> ```json
> {
>   "scope": {"kind": "folders", "folderIDs": ["COPY_FOLDER_ID"]},
>   "limit": 20,
>   "scoreMode": "cached"
> }
> ```
>
> **Saved feed search**
>
> ```json
> {
>   "search": {
>     "id": "COPY_SEARCH_ID",
>     "revision": 1,
>     "scopeFingerprint": "COPY_SCOPE_FINGERPRINT"
>   },
>   "limit": 20,
>   "waitSeconds": 210
> }
> ```
>
> **My Library**
>
> ```json
> {"scope": {"kind": "myLibrary"}, "limit": 1}
> ```
>
> **One My Library collection**
>
> ```json
> {"scope": {"kind": "myLibrary", "collectionKey": "COPY_COLLECTION_KEY"}, "limit": 1}
> ```
>
> **Next My Library page**
>
> ```json
> {"scope": {"kind": "myLibrary"}, "limit": 1, "afterItemKey": "COPY_LAST_KEY"}
> ```

### next

Continue a feed article query or saved-search result using the preceding page’s `page.cursor`. Read each page until `page.complete` is true and `page.cursor` is null. If the client reports `CURSOR_STALE`, start the original query again and use the new pages.

```bat
assistant-tools\assistant-client.bat next --cursor COPY_CURSOR
```

### get

For a feed article, supply its exact `feed` and `itemKey`. Set `content` to true to include the stored abstract or feed excerpt. `tags.items` lists each current tag and whether it is automatic or manual.

For a saved paper’s score, use its personal-library item key, the `myLibrary` scope and the library scoring permissions described above.

```bat
assistant-tools\assistant-client.bat get --request article.json
```

> [!example]- article.json · choose one request
>
> **Stored feed article**
>
> ```json
> {
>   "feed": {"libraryID": 2, "url": "https://example.org/feed"},
>   "itemKey": "ABCDEFGH",
>   "content": true
> }
> ```
>
> **Saved paper’s score**
>
> ```json
> {"scope": {"kind": "myLibrary"}, "itemKey": "COPY_ITEM_KEY"}
> ```

### enrich

Queue [[Metadata Enrichment|article detail updates]] for 1–20 distinct feed items. Enable **Update Article Details** and **Automatically Fetch Feed Article Details**. Check each receipt for `queued`, `already-queued`, or `not-queued`. Use `get` until `item.enrichmentQueue` is `idle`, then inspect `item.enrichment.status`, `item.enrichment.fetchedAt`, and the returned tags. A source can return `no-data`.

```bat
assistant-tools\assistant-client.bat enrich --request selected-items.json
```

> [!example]- selected-items.json
>
> ```json
> {
>   "items": [
>     {
>       "feed": {"libraryID": 2, "url": "https://example.org/feed"},
>       "itemKey": "ABCDEFGH"
>     }
>   ]
> }
> ```

## Save articles and recover PDFs

Enable **Save to My Library** to start a save or PDF retry. Each operation returns a `jobID`. Use its matching status command while the job is `queued` or `running`. The status commands require **Read RSSrch Data**.

### save

Save one feed article as a regular Zotero item. Add a `collection` from `collections` to file it immediately. Pass the returned `jobID` to `save-status`. Repeating the same request in the session returns the original job.

```bat
assistant-tools\assistant-client.bat save --request save-item.json
```

> [!example]- save-item.json · choose one request
>
> **Save to My Library**
>
> ```json
> {"feed": {"libraryID": 2, "url": "https://example.org/feed"}, "itemKey": "ABCDEFGH"}
> ```
>
> **File in a collection**
>
> ```json
> {
>   "feed": {"libraryID": 2, "url": "https://example.org/feed"},
>   "itemKey": "ABCDEFGH",
>   "collection": {"libraryID": 1, "key": "COLLECT1"}
> }
> ```

### save-status

Check the outcome of a single save. Inspect `result.libraryItem` for the saved or reused record, `result.libraryItem.pdfAttachmentCount` for verified PDF files, and `result.pdf` and `result.warnings` for download details. The paper can save successfully even if the PDF download fails. If the receipt was lost, check My Library before repeating the save.

```bat
assistant-tools\assistant-client.bat save-status --job COPY_JOB_ID
```

### save-batch

Save 1–200 distinct feed articles in the supplied order. Each `items` entry needs its own `feed` and `itemKey`. An optional top-level `collection` files the whole batch in one destination. Use `save-batch-status` to follow the job.

```bat
assistant-tools\assistant-client.bat save-batch --request save-batch.json
```

> [!example]- save-batch.json
>
> ```json
> {
>   "items": [
>     {
>       "feed": {"libraryID": 2, "url": "https://example.org/feed"},
>       "itemKey": "ABCDEFGH"
>     },
>     {
>       "feed": {"libraryID": 2, "url": "https://example.org/feed"},
>       "itemKey": "HGFEDCBA"
>     }
>   ]
> }
> ```

### save-batch-status

Read the outcome for every entry in `items`. A `partial` batch contains successes and failures. If an entry is `timed-out`, the batch continues with the next article. Check My Library for the timed-out paper and its attachments before requesting another save.

```bat
assistant-tools\assistant-client.bat save-batch-status --job COPY_JOB_ID
```

### pdf-recover

Retry a missing PDF for a paper already in My Library. Supply the original feed article reference and the saved item’s `libraryID` and `itemKey`. Verify the saved item’s current DOI and exact title in Zotero.

Use a fresh `requestID` for each new attempt. To generate one in Command Prompt, run `powershell -NoProfile -Command "[guid]::NewGuid().ToString()"`. Check the result with `pdf-recover-status`.

If `queryFeatures.verifiedSourcePDFRecovery` is enabled, you can supply an independently checked publisher PDF through `verifiedSource`. See `assistant-tools/README.md` for the required identity, checksum, size and page-count fields.

```bat
assistant-tools\assistant-client.bat pdf-recover --request recovery.json
```

> [!example]- recovery.json
>
> ```json
> {
>   "requestID": "COPY-FRESH-REQUEST-ID",
>   "feed": {"libraryID": 2, "url": "https://example.org/feed"},
>   "itemKey": "ABCDEFGH",
>   "parent": {
>     "libraryID": 1,
>     "itemKey": "IJKLMNOP",
>     "expectedDOI": "10.1234/example-article",
>     "expectedTitle": "COPY_EXACT_CURRENT_PARENT_TITLE"
>   }
> }
> ```

### pdf-recover-status

Check `result.libraryItem.pdfAttachmentCount`, `result.attachmentKeys`, and `result.pdf` for the recovered attachment. If the job times out, keep checking until `nativeSettled` is true, then inspect the saved item in Zotero before requesting another attempt.

```bat
assistant-tools\assistant-client.bat pdf-recover-status --job COPY_JOB_ID
```

## Inspect and change rules

Choose Global Rules, one exact subscription, or the shared article-type weights. Reading a rule set or its history uses **Read RSSrch Data**. Previewing and applying edits also require **Edit Rules & Scoring**.

### rules-get

Read the stored filtering rules, scoring concepts, and Actions for the chosen scope. To inspect shared article-type weights, use `{"scope":{"kind":"articleTypes"}}`. Keep the complete rule document and copy its `revision` into `baseRevision` when preparing a change.

```bat
assistant-tools\assistant-client.bat rules-get --request scope.json
```

> [!example]- scope.json · choose one request
>
> **Global rules**
>
> ```json
> {"scope": {"kind": "global"}}
> ```
>
> **One subscription**
>
> ```json
> {
>   "scope": {"kind": "feed", "feed": {"libraryID": 2, "url": "https://example.org/feed"}}
> }
> ```

### rules-preview

Use the scope and revision from `rules-get` to preview a configuration change. Each section you supply replaces the stored section. For example, include every concept you want to keep in `changes.score`. Omitted sections keep their current settings. For shared article-type weights, use the `articleTypes` scope and supply the `weights`, `enabled`, or `titleFallback` values you want to change.

For actions attached to Include conditions, keep the original `includeConditionID` on the source condition and every action that uses it. Each linked condition needs its own ID and a usable match. Review preview warnings if you change a linked predicate. A changed predicate can clear its local Discord destination, even if its ID is the same. Reconnect it in **Edit Rules…** before expecting future posts. Previewing or applying a rule change does not post stored articles.

Review the before-and-after values and keep the returned `previewID` for `rules-apply`. To test the effect on articles, use [[Preview and Rule Testing|Preview in Edit Rules]].

```bat
assistant-tools\assistant-client.bat rules-preview --request rule-change.json
```

> [!example]- rule-change.json
>
> ```json
> {
>   "scope": {"kind": "global"},
>   "baseRevision": "COPY_REVISION_FROM_RULES_GET",
>   "changes": {
>     "schema": "rssrch-rule-import/v5",
>     "score": {
>       "concepts": [
>         {
>           "label": "Example concept",
>           "points": 5,
>           "conditionMode": "all",
>           "conditions": [{"field": "title", "operator": "containsWholeWord", "terms": ["example"]}]
>         }
>       ]
>     }
>   },
>   "reason": "COPY_THE_REASON_FOR_THIS_CHANGE",
>   "sources": []
> }
> ```

### rules-apply

Save the reviewed change by submitting its exact `previewID`. If the preview expired or the rules changed, read the current rules and preview again. Verify the result with `rules-get` and `rules-history`. To update stored feed score history afterward, run `feed-value-refresh` for the intended feeds.

```bat
assistant-tools\assistant-client.bat rules-apply --request rule-apply.json
```

> [!example]- rule-apply.json
>
> ```json
> {"previewID": "COPY_PREVIEW_ID_FROM_RULES_PREVIEW"}
> ```

### rules-history

Read the retained record of changes for one scope. Add a returned `changeID` to the request to inspect that change in full.

```bat
assistant-tools\assistant-client.bat rules-history --request scope.json
```

> [!example]- scope.json
>
> ```json
> {"scope": {"kind": "global"}}
> ```

## Manage subscriptions

Start with a feed reference from `feeds`. **Manage Subscriptions** enables previews and changes. `feed-get` needs only read access.

### feed-get

Read one subscription’s settings. Keep its returned `revision` for edits or removal. Use `get` when the target is an individual article.

```bat
assistant-tools\assistant-client.bat feed-get --request feed.json
```

> [!example]- feed.json
>
> ```json
> {"feed": {"libraryID": 2, "url": "https://example.org/feed"}}
> ```

### feed-preview

For a new subscription, supply a name and feed URL. To edit or remove a subscription, supply its exact feed reference and `baseRevision`. For edits, send the settings you want to change, such as the name, refresh interval in minutes, or retention periods for read and unread items. The feed URL is fixed after creation.

Review the proposed change and keep its `previewID`. Before removing a subscription, check `storedItemCount` to see how many feed articles would be deleted.

```bat
assistant-tools\assistant-client.bat feed-preview --request feed-change.json
```

> [!example]- feed-change.json · choose one request
>
> **Add a subscription**
>
> ```json
> {
>   "operation": "add",
>   "changes": {"name": "Example subscription", "url": "https://example.org/feed"}
> }
> ```
>
> **Edit a subscription**
>
> ```json
> {
>   "operation": "edit",
>   "feed": {"libraryID": 2, "url": "https://example.org/feed"},
>   "baseRevision": "COPY_REVISION_FROM_FEED_GET",
>   "changes": {"name": "New subscription name", "refreshInterval": 120}
> }
> ```
>
> **Remove a subscription**
>
> ```json
> {
>   "operation": "remove",
>   "feed": {"libraryID": 2, "url": "https://example.org/feed"},
>   "baseRevision": "COPY_REVISION_FROM_FEED_GET"
> }
> ```

### feed-apply

Apply the reviewed subscription preview. Removing a feed permanently deletes its stored feed articles and requires `deleteStoredFeedItems` set to true. Previously saved My Library items remain available. Verify the result with `feeds` or `feed-get`. Zotero fetches newly added subscriptions on its normal schedule.

```bat
assistant-tools\assistant-client.bat feed-apply --request feed-apply.json
```

> [!example]- feed-apply.json · choose one request
>
> **Apply an addition or edit**
>
> ```json
> {"previewID": "COPY_PREVIEW_ID_FROM_FEED_PREVIEW"}
> ```
>
> **Confirm the reviewed removal**
>
> ```json
> {"previewID": "COPY_PREVIEW_ID_FROM_FEED_PREVIEW", "deleteStoredFeedItems": true}
> ```

## Compare feeds and recalculate scores

These commands use [[Feed Performance|Feed Performance]] observations. Reading rankings and history requires read access. Starting a recalculation also requires **Recalculate Scores**.

### feed-value-ranking

Compare subscriptions using stored scores and a chosen relevance threshold. Inspect coverage and stale or missing observations alongside the ranking. To continue, run the same command with `--cursor COPY_CURSOR` using the returned `nextCursor`. Omit `--request` on continuation pages.

```bat
assistant-tools\assistant-client.bat feed-value-ranking --request ranking.json
```

> [!example]- ranking.json
>
> ```json
> {"scope": {"kind": "all"}, "threshold": 8, "limit": 20}
> ```

### feed-value-history

Read recorded score observations for one exact subscription. Use the same command with `--cursor COPY_CURSOR` alone when `nextCursor` is present. Run a fresh history request after a recalculation to see updated observations.

```bat
assistant-tools\assistant-client.bat feed-value-history --request feed.json
```

> [!example]- feed.json
>
> ```json
> {"feed": {"libraryID": 2, "url": "https://example.org/feed"}}
> ```

### feed-value-refresh

Recalculate scores for stored articles in the specified feeds and update their score history. New article retrieval follows Zotero’s feed refresh schedule. RSSrch Actions do not run during this recalculation. Pass the returned `jobID` to `feed-value-status`.

```bat
assistant-tools\assistant-client.bat feed-value-refresh --request refresh-scope.json
```

> [!example]- refresh-scope.json
>
> ```json
> {
>   "scope": {"kind": "feeds", "feeds": [{"libraryID": 2, "url": "https://example.org/feed"}]}
> }
> ```

### feed-value-status

Read progress, completion counts, and errors for a score recalculation. If the job ends as `completed-with-errors`, `cancelled`, or `failed`, inspect the returned details. Once finished, read a fresh ranking or history page.

```bat
assistant-tools\assistant-client.bat feed-value-status --job COPY_JOB_ID
```
