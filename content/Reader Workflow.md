---
updated: 2026-11-30
title: Reader Workflow
description: Review Zotero feed items with RSSrch effective metadata, rule highlights, relevance scores, read controls, research actions, and an integrated abstract-focused Reader.
siteurl: https://solvesaint.github.io/RSSrch-for-Zotero/reader-workflow
tags:
  - reader
  - research-workflow
  - triage
  - unread
  - scoring
  - metadata
  - rssrch
---

Select an article in a feed or RSSrch folder to read its abstract beneath Zotero’s item list. Use **View → RSSrch Reader** to show or hide the panel. Drag the divider to set its height. RSSrch remembers the size and expanded sections.

![Add to Collection in the Reader toolbar](<assets/images/RSSrch - Reader Panel.png>)

## Review the paper

- Choose **Open Article** to open the paper. RSSrch uses the DOI if the article URL is missing.
- **Details** brings together authors, publication data, Feed Subjects, manual tags and **Score Breakdown**. *Published* refers to the paper’s publication date. *Retrieved* records when the feed item was obtained. For a grouped article, the Reader can show the source feeds and number of copies.
- Highlights in the title and abstract identify matching Include terms. To understand the numerical score, expand **Score Breakdown**. The Reader uses saved rules. Use [[Preview and Rule Testing]] for a draft.
- **Copy Article** copies a Markdown record with available metadata and abstract. To copy several papers, select them in the list, right-click and choose **Copy N Articles**.

With no article selected, a feed or folder can show its dashboard and **Calculate Scores**. The Reader home offers **Research Setup…** and **Edit Rules…**. At the bottom, **Instructions** opens this guide and **Support RSSrch** opens the project’s Ko-fi page.

## Change the Reader theme

Click the color swatch at the right end of the **Article** toolbar or on the Reader home screen. Choose **Warm Paper** or **Soft Paper** for a light panel, one of the four dark themes for a dark panel, or **Zotero Default** to restore the default colors. The change applies immediately and persists when Zotero reopens.

![Reader theme picker on the Article toolbar](<assets/images/RSSrch - Reader theme menu.png>)

## Read through an unread queue

Press **U** to toggle [[Feeds Workspace and Filters#Unread Only|Unread Only]]. Use Up/Down to move through the papers, including after scrolling an abstract. Selecting an article yourself for three seconds marks it read, even with Zotero’s Item Info pane collapsed. Moving away sooner cancels the timer. **Mark Read** and **Mark Unread** take effect immediately, including for [[Feeds Workspace and Filters#Hide Duplicates|grouped copies]].

## Save or file an article

**Add to My Library** saves a regular Zotero item. To file it immediately, click the **Add to Collection** folder icon beside **Article**. Choose a recent collection or browse the hierarchy. An existing match can be filed directly. If several library copies match, choose which one to file. **Edit → Undo** removes the collection filing while keeping the saved paper. **Redo** restores the filing.

Under **Hide Library**, the selected paper stays visible after saving until you move away. When the other rows keep their positions, saving updates just the affected row, so translated abstracts displayed on other rows stay in place. **Show in My Library** opens a matched record. Zotero’s translator and publisher access determine which attachments are available. A saved record may have no PDF. **Settings → RSSrch → Article saving → Save Fallback Page Snapshots** controls whether to retain a publisher snapshot when a feed record is used. It starts off. A fallback snapshot is a copy of the web page. Check the saved item’s attachments for the PDF.
