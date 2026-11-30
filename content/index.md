---
created: 2026-08-24
updated: 2026-11-30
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

**Public release · 1.2.0** adds optional scoring for saved papers in My Library and its collections. Feed and folder counts follow the same visibility rules as their article lists, including in nested folders. The feed toolbar offers **Hide Library**, **Show Library**, and **Only Library**. [Download RSSrch 1.2.0](https://github.com/SolveSaint/RSSrch-for-Zotero/releases/tag/v1.2.0)

## Get started

1. [[Installation|Install RSSrch]] in Zotero and open **Tools → RSSrch**.
2. Choose **Research Setup…** to build a model with the wizard, or **Edit Rules…** to enter your own filters and scoring concepts. See [[First Steps]].
3. Open a subscription or folder, sort its articles by **Score**, and select a paper to read its abstract and inspect its matches. See [[Reader Workflow]].

## Find and review articles

| What you want to do | Guide |
| --- | --- |
| Keep a separate Feeds tab, change what appears, or explain a sidebar count | [[Feeds Workspace and Filters]] |
| Organize subscriptions into nested folders | [[Feed Folders]] · [[OPML Import and Export]] |
| See why several copies appear as one article | [[Aggregate Feed Deduplication]] |
| Find articles with a set of conditions and reopen that search later | [[Saved Feed Searches]] |
| Read abstracts, mark articles read, or file a paper in a collection | [[Reader Workflow]] |
| Recover missing article details and use publisher subjects | [[Metadata Enrichment]] · [[Feed Subjects and Tags]] |
| Refresh specific subscriptions or handle a publisher verification prompt | [[Feed Refresh and Access]] |

## Configure research rules

Open **Tools → RSSrch → Edit Rules…** and pick a scope. For a feed, **1 Filtering** decides which articles pass, **2 Score** ranks them, and **3 Actions** responds to new arrivals. **Preview** lets you test draft changes against stored feed articles before saving.

![Edit Rules showing the scope selector, Filtering, Score, Actions and Preview](<assets/images/RSSrch 1.2.0 - Edit Rules.png>)

- [[Rule Manager]] covers editing, saving, importing and exporting rules.
- [[Include and Exclude Rules]] explains conditions, negation and nearby terms.
- [[Relevance Scoring]] shows how matching concepts and article type contribute points.
- [[Actions]] covers alerts, automatic saves and manual tags.
- [[Preview and Rule Testing]] shows how to inspect matches and audit rejected articles.

## Work with saved papers and feed history

- [[My Library Scoring]] — rank saved papers and inspect a paper’s Score Breakdown.
- [[Feed Performance]] — compare subscriptions, examine score history and export a feed analysis.
- [[Assistant Access]] — connect a local assistant to the running profile and choose what it can read or change.
- [[Data and Backups]] — locate local data and keep a copy of your research rules.

**Development note for 1.2.1.** The development build restores cached feed articles in their saved Score order and fills missing scores in the background. The installation guide and interface screenshots above use the public 1.2.0 release.
