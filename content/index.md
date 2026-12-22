---
created: 2026-08-24
updated: 2026-12-22
title: RSSrch for Zotero
description: How to use RSSrch to organize Zotero feeds, filter and score articles, and review papers for My Library.
siteurl: https://solvesaint.github.io/RSSrch-for-Zotero/
tags:
  - rssrch
  - zotero
  - research
  - plugin
aliases:
  - RSSrch
---

RSSrch helps you decide which articles in your Zotero feeds deserve a closer look. Organize subscriptions into folders, filter out papers outside your scope, and rank the rest with research concepts you define. Zotero manages the subscriptions and stores the articles.

## Get started

1. [[Installation|Install RSSrch]] in Zotero 11. If Feeds is empty, choose **File → New Feed → From URL…** to add an RSS or Atom subscription. Then open **Tools → RSSrch**.
2. Choose **Research Setup…** to build a model with the wizard, or **Edit Rules…** to enter your own filters and scoring concepts. See [[First Steps]].
3. Open **Feeds**, a subscription, or a folder. Sort the articles by **Score**, and select a paper to read its abstract and inspect its matches. See [[Reader Workflow]].

[![Field studies open beside My Library in Zotero 11. The highest-scoring paper is selected and its abstract appears below the list.](assets/images/rssrch-1-2-4-workspace.webp)](assets/images/rssrch-1-2-4-workspace.webp)

## Find and review articles

| What you want to do | Guide |
| --- | --- |
| Open Feeds in its own tab, filter the list, or understand a sidebar count | [[Feeds Workspace and Filters]] |
| Organize subscriptions into nested folders | [[Feed Folders]] · [[OPML Import and Export]] |
| Change a provider logo, color a feed name, or share a folder theme | [[Feed and Folder Appearance]] |
| See which feeds supplied copies of the same article | [[Feeds Workspace and Filters#Review Duplicate Items in Feeds\|Duplicate Items]] |
| Reopen a feed article you recently read | [[Feeds Workspace and Filters#Recently Read in Feeds\|Recently Read]] |
| Find articles with a set of conditions and reopen that search later | [[Saved Feed Searches]] |
| Read abstracts, mark articles read, or file a paper in a collection | [[Reader Workflow]] |
| Recover missing article details and use publisher subjects | [[Metadata Enrichment]] · [[Feed Subjects and Tags]] |
| Refresh specific subscriptions or handle a publisher verification prompt | [[Feed Refresh and Access]] |

## Configure research rules

Open **Tools → RSSrch → Edit Rules…** and choose the **Rule scope**. Use **Preview** to test changes on stored articles before saving.

![Scope selector and Preview button in Edit Rules](<assets/images/RSSrch 1.2.0 - Edit Rules.png>)

- [[Rule Manager]] covers editing, saving, importing and exporting rules.
- [[Include and Exclude Rules]] explains conditions, negation and nearby terms.
- [[Relevance Scoring]] shows how matching concepts and article type contribute points.
- [[Actions]] covers highlights, sounds, library saves, manual tags and Discord posts. To choose what a Zotero popup says and how long it stays on screen, see [[Actions#Customize a Zotero alert|Customize a Zotero alert]].
- [[Send to Discord]] walks through choosing a channel and previewing a post.
- The [[Template Field Guide]] lists the placeholders for Zotero alerts and Discord messages, with examples of what each one displays.
- [[Preview and Rule Testing]] shows how to inspect matches and audit rejected articles.

## Work with saved papers and feed history

- [[My Library Scoring]] — rank saved papers and inspect a paper’s Score Breakdown.
- [[Feed Performance]] — read the dashboard’s score totals and visible item counts, compare subscriptions over time, and export a feed analysis.
- [[Data and Backups]] — locate local data and keep a copy of your research rules.

## Use the backend

- [[Assistant Access]] — connect the local client to Zotero and choose its permissions.
- [[Backend Commands]] — run all 27 commands with examples for finding articles, saving papers, changing rules and subscriptions, and checking scores.
