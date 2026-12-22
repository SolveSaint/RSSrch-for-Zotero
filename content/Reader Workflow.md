---
updated: 2026-12-22
title: Reader Workflow
description: Read abstracts, check rule matches, mark articles read and save papers to Zotero collections.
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

[![The folder icon on the Article toolbar adds the selected paper to a collection. The abstract is open below the title.](assets/images/rssrch-1-2-4-reader-article.webp)](assets/images/rssrch-1-2-4-reader-article.webp)

## Review the paper

- Choose **Open Article** to open the paper. RSSrch uses the DOI if the article URL is missing.
- **Details** brings together authors, publication data, Feed Subjects, manual tags and **Score Breakdown**. *Published* shows the paper’s publication date, including ranges and approximate dates supplied by the feed. *Retrieved* records when the feed item was obtained. For a grouped article, the Reader can show the source feeds and number of copies.
- Highlights in the title and abstract identify matching Include terms. To understand the numerical score, expand **Score Breakdown**. The Reader uses saved rules. Use [[Preview and Rule Testing]] for a draft.
- **Copy Article** copies a Markdown record with available metadata and abstract. To copy several papers, select them in the list, right-click and choose **Copy N Articles**.

To inspect one article from the item list, right-click its row and choose **Score Breakdown**. With no article selected, a feed or folder can show its dashboard. Even an individual feed has a one-row table with its signed total score and item count. The Reader home offers **Research Setup…** and **Edit Rules…**. At the bottom, **Instructions** opens this guide and **Support RSSrch** opens the project’s Ko-fi page.

## Change the Reader theme

Click the [[Feeds Workspace and Filters#Use the home panel Settings menu|Settings gear]] on the RSSrch home, article, feed or folder panel to change feed visibility or automatic article fetching.

Click the color swatch at the right end of the **Article** toolbar or on the Reader home screen. Choose a theme. **Warm Paper** and **Soft Paper** are the light themes. **Zotero Default** restores the default colors. The change applies immediately and persists when Zotero reopens. The feed table’s alternating rows and the outlines around **RSSrch Processing** and **Score Metrics** also follow the Reader theme.

![The Reader theme menu with Zotero Default selected and the six other themes listed below it.](assets/images/rssrch-1-2-4-reader-themes.webp)

## Read through an unread queue

Press **U** to toggle [[Feeds Workspace and Filters#Unread Only|Unread Only]]. Use the Up and Down arrow keys to move between papers, even after scrolling through an abstract.

When you select an article and leave it selected for three seconds, RSSrch marks it read. This also works with the Item Info pane collapsed. Selecting another article or switching tabs before the three seconds are up cancels the timer. When you return to an **Unread Only** tab, RSSrch shows the articles that are still unread. **Mark Read** and **Mark Unread** take effect immediately and apply to [[Feeds Workspace and Filters#Hide Duplicates|grouped copies]] together.

## Save or file an article

Choose **Add to My Library** to save the paper. To file it in a collection, click the **Add to Collection** folder icon beside **Article**. Choose a recent collection or browse for one.

If the paper is already in My Library, you can file the existing item. If several items match, choose the copy to file. **Edit → Undo** removes it from the collection and keeps the library item. **Redo** puts it back in the collection.

With **Hide Library** enabled, the paper you just saved stays visible while it is selected. Choose **Show in My Library** to open the saved item and check its attachments for a PDF. PDF availability depends on the publisher and what Zotero can retrieve.

To keep a web snapshot when the publisher import fails or is unavailable, enable **Settings → RSSrch → Article saving → Attach an Offline Copy of the Publisher Page**. This option is off by default. It applies when Zotero saves from the feed record and skips CAPTCHA and security pages. PDF retrieval is separate.
