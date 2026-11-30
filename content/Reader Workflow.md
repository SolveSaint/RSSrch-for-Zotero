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

![RSSrch Reader with Article, Details and Abstract sections and the Add to Collection folder icon highlighted](<assets/images/RSSrch - Reader Panel.png>)

## Review the paper

- **Article** shows the title and commands. **Open Article** opens the article URL or uses its DOI when the URL is missing.
- **Details** brings together authors, publication data, Feed Subjects, manual tags and **Score Breakdown**. *Published* refers to the paper’s publication date. *Retrieved* records when the feed item was obtained. For a grouped article, the Reader can show the source feeds and number of copies.
- **Abstract** shows the best available abstract. Highlights in the title and abstract identify matching Include terms. To understand the numerical score, expand **Score Breakdown**. The Reader uses saved rules. Use [[Preview and Rule Testing]] for a draft.
- **Copy Article** copies a Markdown record with available metadata and abstract. To copy several papers, select them in the list, right-click and choose **Copy N Articles**.

With no article selected, a feed or folder can show its dashboard and **Calculate Scores**. The Reader home offers **Research Setup…** and **Edit Rules…**. At the bottom, **Instructions** opens this guide and **Support RSSrch** opens the project’s Ko-fi page.

## Change the Reader theme

Click the circular color swatch at the far right of the **Article** toolbar, or use the swatch on the Reader home screen. A checkmark marks the active theme. Choose a theme to apply it immediately. RSSrch remembers the choice when Zotero reopens.

- **Zotero Default** restores the panel’s default colors.
- For a **dark panel**, choose Warm Graphite, Soft Charcoal, Midnight Slate, or Forest Dusk.
- For a **light panel**, choose Warm Paper or Soft Paper.

![The Reader theme menu open beneath the color swatch, with Zotero Default checked and six other themes available](<assets/images/RSSrch - Reader theme menu.png>)

## Read through an unread queue

Press **U** to toggle [[Feeds Workspace and Filters#Unread Only|Unread Only]]. Use Up/Down to move through the papers, including after scrolling an abstract. Selecting an article yourself for three seconds marks it read, even with Zotero’s Item Info pane collapsed. Moving away sooner cancels the timer. **Mark Read** and **Mark Unread** take effect immediately, including for [[Feeds Workspace and Filters#Hide Duplicates|grouped copies]].

## Save or file an article

**Add to My Library** saves a regular Zotero item. To file it immediately, click the **Add to Collection** folder icon beside **Article**. Choose a recent collection or browse the hierarchy. An existing match can be filed directly. If several library copies match, choose which one to file. **Edit → Undo** removes the collection filing while keeping the saved paper. **Redo** restores the filing.

Under **Hide Library**, the selected paper stays visible after saving until you move away. When the other rows keep their positions, saving updates just the affected row, so translated abstracts displayed on other rows stay in place. **Show in My Library** opens a matched record. Zotero’s translator and publisher access determine which attachments are available. A saved record may have no PDF. **Settings → RSSrch → Article saving → Save Fallback Page Snapshots** controls whether to retain a publisher snapshot when a feed record is used. It starts off. A fallback snapshot is a copy of the web page. Check the saved item’s attachments for the PDF.
