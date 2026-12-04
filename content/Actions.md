---
updated: 11/30/2026 10:10 AM
title: Actions
description: Set up alerts, library saves and tags for new feed articles that meet your rules.
siteurl: https://solvesaint.github.io/RSSrch-for-Zotero/actions
tags:
  - actions
  - alerts
  - automation
  - rules
  - research-workflow
  - rssrch
---

Use **Tools → RSSrch → Edit Rules… → 3 Actions** to respond when a newly received feed article passes its Include and Exclude rules. RSSrch uses the article’s final [[Relevance Scoring|score]]. If the article is queued for a details lookup, RSSrch evaluates it after that attempt finishes.

## Attach actions to an Include condition

In **1 Filtering**, open **Actions** on the Include condition and choose **Add Action**. For example, on a condition matching a paper title, select a highlight color and enter a manual tag. To send only the higher-scoring matches to Discord, add a second action there with its own minimum score. Both actions also appear in **3 Actions** with the name of their Include condition.

An attached action requires that particular condition to match and the paper to pass filtering in both scopes. With **Any condition matches**, each attached action follows its own condition. With **No conditions match**, the only admitted papers miss every condition in that section, so its attached actions cannot run. Use a standalone action to respond to those admitted papers. Editing the condition updates what triggers its actions. Removing the condition removes its attached actions when you save. Saving a rule does not send existing papers to Discord.

## Set up an Action

1. Choose **Global Rules** for all processed feeds, or choose one subscription. Click **Add Action** and give the rule a recognizable name.
2. Enter a **Minimum score** to set the lowest qualifying score. A minimum of 8 accepts an article scoring exactly 8.
3. Add conditions if needed. Choose **All conditions match** to require every condition or **Any condition matches** to require at least one. If you leave the minimum score blank and add no conditions, a standalone Action applies to every new article in scope that passes filtering.
4. Select the effects, enable the Action, and click **Save**.

| Effect | Result |
| --- | --- |
| **Show Zotero alert** | Displays the article title, score and matching Action name. Alerts triggered close together can appear in one notification. |
| **Add to “My Library”** | Queues a library save. A matching library item can be reused. Attachment and PDF availability depend on the source. |
| **Send to Discord** | Posts a templated paper summary to a connected Discord channel. See [[#Discord message templates]]. |
| **Add manual tag** | Adds the specified tag to the original **feed item**. A library copy is filed separately. |

**Example.** To flag high-ranking reviews for a reading list, set the minimum to 8, add a condition on **Section / Article Type** for *Review*, and select **Show Zotero alert** and **Add manual tag** with the value `priority-review`. A new review that passes filtering and scores 8 triggers both effects. A review scoring 7 triggers neither.

## When an Action runs

Global and feed Actions can both match. RSSrch decides which rules match before applying effects, so a tag added by one Action cannot trigger another in the same pass. Multiple save requests for the same article share one save. RSSrch records completed effects individually to avoid repeating an alert, tag or save.

Actions run when **RSSrch Processing** is on for the feed, either directly or through its folder. Turning off **Apply Filters** shows rejected articles in the list. Those articles still do not trigger Actions.

[[Preview and Rule Testing|Preview]] tests filters and scores without running Actions. Adding an Action or changing its threshold affects new arrivals. To file an article already in the feed, use the [[Reader Workflow|Reader]].

## Discord message templates

Use **Send to Discord** to share new entries from RSS or Atom subscriptions with a Discord text channel. A research community might share papers scoring at least 12. A gaming community might attach the action to an Include condition matching “patch notes” in a developer blog. Only qualifying arrivals trigger the action.

1. In Discord, open the text channel’s **Edit Channel → Integrations → Webhooks**, create a webhook, and copy its URL. Creating one requires the channel’s **Manage Webhooks** permission.
2. In the RSSrch Action, enable **Send to Discord**. Open **Add webhook**, enter a recognizable channel name and the URL, and click **Save**. Other rules in this Zotero profile can select the same channel.
3. Open **Message template** in the rule. **Research** is the default for new rules. **General** shows the entry title, source, summary and link, and works for blogs, news and game updates. **None** sends the entry link alone. Selecting a named template loads its text. Edit it directly, or enter a name and choose **Save template** to reuse it in other rules. Saving under an existing name updates the library copy. Each rule keeps the version you selected when you saved that rule.
4. Place the cursor where you want a field. Optionally enter **Max characters**, then choose **Insert field**. For example, `[ABSTRACT:500]` allows up to 500 characters, including the final ellipsis if the abstract needs shortening. Each occurrence can have its own limit. Leave the limit blank to use the complete field.
5. Use **Preview** to expand the template with a selected feed article or the first visible article. **Save template** and the rule’s **Save** check the complete expanded messages for matching papers already in scope. Validation runs locally. Posting begins with future matching arrivals.

The two built-in templates appear as cards in Discord. Choose **Preview** to inspect the layout with a feed item. Editing the template switches to **Custom**, where your text and Discord Markdown control the layout. Named templates also use that text layout.

Choose **Discord formatting guide** in the editor to open the official syntax reference. For examples of headings, emphasis, and links, see [Discord's Markdown guide](https://support.discord.com/hc/en-us/articles/210298617).

**Research** uses a periwinkle citation card. The journal and year introduce the paper title, which opens the DOI when available and the article URL otherwise. The abstract sits directly below the title and can use the full 4,096-character Discord description. Longer abstracts end in an ellipsis. The headline has its own 256-character allowance. Authors and score appear in labeled fields below the abstract. A row of buttons opens the DOI or article and any available PubMed or PMC records. If the journal is missing, the subscription name identifies the source.

```text
**[TITLE:256]**
[ABSTRACT:4096]
[AUTHOR:180]
[JOURNAL] · [YEAR] · [SCORE]
[DOI_URL]
```

**General** uses a teal Discord Components V2 card. The feed name and publication date sit above a linked headline. A divider introduces the summary, followed by the byline and a source button. Missing fields are omitted. Both templates can display the cached provider logo when its public HTTPS address shares the article's origin.

Both built-in layouts can also show a story image. RSSrch first checks the item's original feed description. If it has no suitable image, Preview and delivery briefly check the linked article for its advertised sharing image (Open Graph or Twitter Card). The image appears beneath the article details. An unavailable image leaves the text and links usable. The **None** template sends the bare article URL for Discord's own link preview.

```text
**[TITLE:180]**
[SOURCE:100]
[SUMMARY:500]
[LINK]
```

### Shortcut reference

| Shortcut | Value from the matching RSS item |
| --- | --- |
| `[TITLE]` | Normalized article title. |
| `[SUMMARY]`, `[DESCRIPTION]` | Entry text Zotero imported from RSS or Atom, formatted as plain text using the same value as `[ABSTRACT]`. Zotero can use the full content when both content and a summary are present. |
| `[SOURCE]`, `[LINK]` | Subscription name and entry link, equivalent to `[FEED]` and `[URL]`. |
| `[CREATOR]`, `[PUBLISHED]`, `[CATEGORIES]` | Imported author list, publication date and automatic subject tags, equivalent to `[AUTHOR]`, `[DATE]` and `[SUBJECTS]`. Categories appear when available on the Zotero item. |
| `[AUTHOR]`, `[FIRST_AUTHOR]` | Full author list in source order, separated by semicolons, or just the first author. Organization authors are supported. |
| `[ABSTRACT]`, `[ABSTRACT_SHORT]` | Full abstract from RSSrch’s feed/details selection, or a 400-character excerpt. Use `[ABSTRACT:500]` for another length. |
| `[JOURNAL]`, `[PUBLISHER]`, `[SECTION]` | Publication title, publisher, and the source’s section or article category. |
| `[DATE]`, `[YEAR]` | Publication date as supplied, or its four-digit year. |
| `[VOLUME]`, `[ISSUE]`, `[PAGES]` | Citation fields when supplied by the source. |
| `[DOI]`, `[DOI_URL]`, `[URL]` | DOI, DOI resolver link, and article link. The article link falls back to the DOI link. |
| `[PMID]`, `[PMCID]` | PubMed and PubMed Central identifiers. RSSrch also recognizes labeled identifiers in Extra and supported article URLs. |
| `[ISSN]`, `[LANGUAGE]` | Journal serial identifier and publication language. |
| `[FEED]`, `[FOLDER]` | Subscription name and its RSSrch folder path. |
| `[SUBJECTS]`, `[TAGS]` | Automatic feed subject tags, or all item tags including manual tags, separated by semicolons. |
| `[SCORE]`, `[RULE]`, `[CONCEPTS]` | Signed relevance score, Action name, and the names of matching labeled scoring concepts. |

Use uppercase shortcut names. Your template can include ordinary text, line breaks, and Discord Markdown. Missing fields expand to empty text. A line whose recognized shortcuts are all empty is omitted, including a label such as `DOI: [DOI]`. Put optional fields on their own lines if you want their labels to disappear with them.

Discord allows **2,000 characters per text message**. RSSrch counts repeated fields, whitespace, and the Markdown escaping it adds to article data. The editor reports the expanded length, maximum, and an example paper if a submission exceeds the limit. Each future arrival is checked again. An oversized message is skipped and reported. Use a field limit to keep the paper link and the rest of the message intact. RSSrch disables Discord mentions in these posts. [Discord webhook documentation](https://docs.discord.com/developers/resources/webhook#execute-webhook)

A successful delivery is recorded for that feed item and webhook. Multiple matching rules targeting the same webhook share one post for that item. The first qualifying queued message supplies the template. Exports carry the template. Connect a channel locally after loading a shared rule.

