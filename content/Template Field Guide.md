---
title: Template Field Guide
updated: 12/04/2026 2:25 AM
description: Choose article and rule fields for Zotero alerts and Discord messages, with examples and character limits for each output.
tags:
  - alerts
  - discord
  - templates
  - rssrch
---

Zotero alerts and Discord messages share the same placeholders. For example, `[TITLE]` becomes the article title and `[RULE]` becomes the name of the matching Action. See the [[#Article and rule fields|field list]] for examples.

## Fields in Zotero alerts

Enter the text to display in **Title** and choose its destination in **Open**. **Feeds** selects the article in its original Zotero feed. **DOI / URL** prefers the DOI and falls back to the article page. **URL** and **DOI** select a specific web destination. **None** displays plain text. For an optional one-line excerpt, add `[ABSTRACT:80]` to the body.

Choose a saved layout under **Message template**, or enter your own title and body. **Save template** stores both fields and the display time for reuse in other Zotero alert actions.

In **Show Zotero alert → Customize alert**, the same article and rule fields work in the plain-text title and body. For example, `[RULE] · [SCORE]` names the match, and `[TITLE]` displays the article title. Use `[ABSTRACT:100]` for a short excerpt or `[ABSTRACT:fit]` to use the space left in that part of the alert. RSSrch shortens each rendered title to 120 characters and each body to 600. **Preview** uses sample data to display the popup locally. See [[Actions#Customize a Zotero alert|Customize a Zotero alert]] for display times and dismissal.

`[TITLE]` wraps by default. To keep the heading on one line, use `[TITLE:FIT]` in **Title**. An ellipsis marks text beyond the available width. Hover to read the rendered title. In a title such as `[SCORE] [TITLE:FIT]`, the score appears first. Using `:FIT` in the body affects the body’s character budget only.

To offer both destinations, choose **Feeds** for the title and put `[ARTICLE_URL]` on its own line in the body. A full web address or DOI in the body opens online when clicked. A shortened address ending in an ellipsis stays plain text.

## Discord template substitutions

In **Send to Discord → Message template**, start with the preset closest to your layout. Choose **Discord Embed (JSON)** for a card or the Markdown text format for a regular message. Open **Advanced**, place the cursor in the editor, and use **Insert field…**. Preview the draft before using **Save template** to keep a named copy. To remove a template, select it, open **Advanced**, choose **Delete…** beside **Save template**, and confirm. An update or reinstall restores the four bundled presets. Deleted personal templates can be saved again from any rule that still uses that layout. A saved rule keeps its own template. To apply later revisions, load the revised template into that rule and save it again.

## Article and rule fields

Use the uppercase placeholders below in an alert title, alert body or Discord template. The tables use a fictional study and a blog post to illustrate the output. In your template, the feed and folder names, tags, and rule results come from the selected or matching item and your rules. When the source has no value, the substitution is empty.

### Article text and people

| Substitution | What it inserts | Example output |
| --- | --- | --- |
| `[TITLE]` | The title of the paper or the headline of the feed entry. | How songbirds choose a stopover |
| `[ABSTRACT]` | The abstract or summary RSSrch selected from the feed item and any available enrichment. With **Clean abstract and summary like the reader** enabled, this supplies the reader’s abstract body. Use `[ABSTRACT:fit]` to give it the space left after the title and other fields. | Tagged birds spent longer at sites with more insects. |
| `[ABSTRACT_SHORT]` | The same abstract shortened to at most 400 characters, including the ellipsis when one is needed. | Tagged birds spent longer at sites with more insects. |
| `[SUMMARY]` | The feed entry’s summary. This is another name for `[ABSTRACT]`, useful in news and blog templates. | The update adds a photo mode and three harbor scenes. |
| `[DESCRIPTION]` | Another name for `[ABSTRACT]`. Use it when your feed calls its summary a description. | The update adds a photo mode and three harbor scenes. |
| `[AUTHOR]` | The item’s author list, with names separated by semicolons. | Mira Chen; Alex Rivera |
| `[FIRST_AUTHOR]` | Only the first name entry from `[AUTHOR]`, useful for a short citation. | Mira Chen |
| `[CREATOR]` | The same byline as `[AUTHOR]`, including multiple creators when supplied. | Lantern Harbor Studio |

The action’s [[Send to Discord#Clean the abstract or summary|abstract cleanup checkbox]] applies to `[ABSTRACT]`, `[ABSTRACT_SHORT]`, `[SUMMARY]` and `[DESCRIPTION]`. With cleanup enabled, a cap such as `[SUMMARY:500]` counts the cleaned summary, and `[ABSTRACT_SHORT]` takes up to 400 characters from the cleaned body.

### Publication details

| Substitution | What it inserts | Example output |
| --- | --- | --- |
| `[JOURNAL]` | The publication or journal title recorded on the item. | Example Ecology Journal |
| `[PUBLISHER]` | The organization recorded as the item’s publisher. | Harbor University Press |
| `[DATE]` | The publication date as stored on the item. Its precision depends on the feed. | 2026-04-18 |
| `[PUBLISHED]` | Another name for `[DATE]`, useful for a news or blog post’s publication date. | 2026-04-18 |
| `[YEAR]` | The first four-digit year in `[DATE]`. | 2026 |
| `[VOLUME]` | The journal volume containing the paper. | 18 |
| `[ISSUE]` | The issue number or designation within the volume. | 2 |
| `[PAGES]` | The page range or other pagination stored on the item. | 45–57 |
| `[ISSN]` | The serial identifier recorded for the journal or periodical. | 1234-5679 |
| `[LANGUAGE]` | The item’s recorded language, in the form supplied by the source. | en |

### Links and identifiers

| Substitution | What it inserts | Example output |
| --- | --- | --- |
| `[ARTICLE_URL]` | A clickable destination that prefers the DOI link and falls back to the article URL. Use it for a linked research title. | `https://doi.org/10.0000/eej.2026.00417` |
| `[URL]` | The item’s web address. If there is no usable item URL, RSSrch uses the DOI link when available. | `https://example.org/stories/songbird-stopovers` |
| `[LINK]` | Another name for `[URL]`. Use it to link a headline to the original post. | `https://example.org/blog/photo-mode` |
| `[DOI]` | The digital object identifier on its own, taken from the item’s DOI or recognized in its URL. With cleanup enabled, RSSrch can also recover it from an unambiguous citation header or footer. | `10.0000/eej.2026.00417` |
| `[DOI_URL]` | The DOI as a resolver URL. In message text it is empty if there is no DOI. In an embed’s `url` property, the exact value `[DOI_URL]` also allows the article URL as a fallback. | `https://doi.org/10.0000/eej.2026.00417` |
| `[PMID]` | The numeric identifier for the PubMed record, when RSSrch can identify one. | `39876543` |
| `[PMCID]` | The identifier for the PubMed Central full-text record, including its `PMC` prefix. | `PMC1234567` |

### Feeds, folders and tags

| Substitution | What it inserts | Example output |
| --- | --- | --- |
| `[FEED]` | The name of the subscription that supplied this item. | Ecology journal alerts |
| `[SOURCE]` | Another name for `[FEED]`. Use it to identify which subscription supplied a blog post or news story. | Lantern Harbor Dev Blog |
| `[FOLDER]` | The RSSrch folder path for the subscription, with levels separated by ` / `. | Science / Ecology |
| `[SECTION]` | The section or article type recorded for this item. | Review |
| `[SUBJECTS]` | The item’s automatic feed subjects, such as publisher keywords. | migration; songbirds |
| `[CATEGORIES]` | Another name for `[SUBJECTS]`, useful when a general feed supplies categories. | games; updates |
| `[TAGS]` | All item tags, including automatic subjects and tags added manually. | migration; songbirds; reading-list |

### RSSrch rule results

| Substitution | What it inserts | Example output |
| --- | --- | --- |
| `[SCORE]` | The article’s relevance score. Positive and negative totals include their sign; a zero score displays as `0`. | +8 |
| `[RULE]` | The name you gave the matching Action. Give the Action a name if you want readers to see why it posted. | Journal club picks |
| `[CONCEPTS]` | The distinct names of labeled scoring concepts that matched in Global or feed rules, separated by semicolons. | Songbird migration; Stopover habitat |

## Give the abstract the remaining space

| Write | What RSSrch inserts |
| --- | --- |
| `[TITLE]` | The title without a user-specified cap. The destination’s own limits still apply. |
| `[AUTHOR:100]` | Up to 100 characters of author names. A shortened value ends with an ellipsis. |
| `[ABSTRACT:fit]` | As much of the abstract as fits after the other text is accounted for. |
| `[SUMMARY:500:fit]` | At most 500 characters of summary, shortened further when the message needs the space. |

For a research alert, keep the title and citation details and mark the abstract **Shorten to fit**. A Markdown message allows 2,000 characters, including its links and formatting. Discord’s rich embeds allow 6,000 text characters across the embeds in a message, with smaller limits inside each embed, including 256 for its title, 4,096 for its description and 1,024 for a field value. Moving a long abstract into a single embed field reduces the space available to it. [Discord embed limits](https://docs.discord.com/developers/resources/message#embed-object-embed-limits)

For a short blog alert in the Markdown editor, try this layout:

```text
**[[TITLE]](<[LINK]>)**
[SOURCE] · [PUBLISHED]

[SUMMARY:fit]
```

For a rich card, edit the JSON of a built-in preset. For example, put `[ARTICLE_URL]` in the title’s `url` property and `[ABSTRACT:fit]` in `description`. Use **Preview** with a real item to check the layout when a field is missing. [[Send to Discord#Preview the current template|Choose preview data]].

Put an optional value on its own line when its label should disappear with it. For example, a line containing `DOI: [DOI]` is omitted if the item has no DOI. With several substitutions on the same line, the line stays if at least one has a value. Each occurrence counts toward the final length, including any Markdown escapes needed for article text.

## Build and check a rich template

Under **Advanced**, edit a preset or start a **Custom** template in the JSON format. This example makes the title clickable, gives the remaining description space to the abstract, and puts the author list underneath.

```json
{
  "embeds": [{
    "title": "[TITLE:256]",
    "url": "[ARTICLE_URL]",
    "description": "[ABSTRACT:fit]",
    "fields": [{"name": "Authors", "value": "[AUTHOR:500]"}]
  }]
}
```

RSSrch accepts an `embeds` array of 1–10 cards, optional message `content`, and an optional `allowed_mentions` with an empty `parse` list. Inside each card you can use `title`, `url`, `description`, `color`, `author`, `fields`, `footer`, `thumbnail` and `image`. For example, `"color": 3447003` sets the accent and `"thumbnail": {"url": "https://example.org/cover.png"}` supplies an image URL. The **Discord formatting guide** opens the reference for the selected format. The webhook address belongs only in **Add webhook**.

**Save template** keeps a reusable named copy, including the format and field limits. **Save** at the bottom of the rule editor applies the rule. RSSrch checks expanded output and, when needed, checks matching items already in scope. If the editor reports a length error, identify the field or message limit in the error, shorten that field or use `:fit`, and preview again. Each future item still has to fit when rendered. The built-in Research rich presets can move a title longer than 256 characters into the description to keep it intact when space permits. For custom JSON, size your own title to fit its slot, for example `[TITLE:256]`.
