---
title: Template Field Guide
updated: 2026-12-12
description: Choose article and rule fields for Zotero alerts and Discord messages, with examples and character limits for each output.
tags:
  - alerts
  - discord
  - templates
  - rssrch
---

Zotero alerts and Discord messages share the same placeholders. For example, `[TITLE]` becomes the article title and `[RULE]` becomes the name of the matching Action. See the [[#Article and rule fields|field list]] for examples.

## Fields in Zotero alerts

In **Show Zotero alert → Customize alert**, the **Title** is the popup heading and the **Body** is the text below it. Ordinary fields display their full text. For example, use `[TITLE]` for a heading that wraps and `[ABSTRACT]` for the full abstract.

| To display | Enter | Result |
| --- | --- | --- |
| A title on one line | `[TITLE:FIT]` in **Title** | The heading fits the popup’s width. An ellipsis marks the overflow. Hover to read the full heading. |
| A short excerpt | `[ABSTRACT:100]` in **Body** | Up to 100 characters of the abstract. Other fields keep their text. |
| An excerpt after the feed and score | `[FEED] · [SCORE]` on the first body line and `[ABSTRACT:fit]` on the next | If the first line and its line break use 80 characters, up to 520 remain for the abstract. |

![Customize alert with a fitted title. The Body has the feed and score on the first line and a fitted abstract on the second.](assets/images/rssrch-1-2-3-alert-template-fields.png)

The 600-character body budget applies when you ask a field to fit. RSSrch keeps the ordinary text first and uses the remaining space for fields marked `:fit`. If the ordinary text already takes 600 characters or more, it stays in full and the fitted field can be empty. The title has its own 120-character budget for fitted fields such as `[RULE:fit]`. The special `[TITLE:FIT]` heading shown above uses the actual popup width.

Under **Open**, choose **Feeds** to select the article in its original Zotero feed. **DOI / URL** prefers the DOI and falls back to the article page. **URL** and **DOI** select a specific web destination. The full web address for a title link, including the DOI resolver prefix when used, can be up to 2,048 characters. A longer address leaves the title visible as plain text. **Feeds** opens the item inside Zotero and works independently of its web address. **None** displays a plain title.

Choose a saved layout under **Message template** or enter your own title and body. **Preview** displays the popup locally using sample data. **Save template** stores the layout and display time for other Zotero alert actions. See [[Actions#Customize a Zotero alert|Customize a Zotero alert]] for display times and dismissal.

To offer both destinations, choose **Feeds** for the title and put `[ARTICLE_URL]` on its own line in the body. A full web address or DOI in the body opens online when clicked. A shortened address ending in an ellipsis stays plain text.

## Discord template substitutions

Under **Send to Discord**, choose a **Message template** and click **Open template editor…**. Choose **Discord Embed (JSON)** for a card or **Markdown** for a text format. Place the cursor in the template and use **Insert field…** to add a substitution.

Use **Artwork → Import artwork…** to add a local image, then place its `[IMAGE:filename]` token in the template. `[IMAGE:@article]` uses the article’s image and can use the template’s fallback when one is configured. See [[Send to Discord#Import template artwork|Import template artwork]] for file types and size limits. See the [[Send to Discord#General feed example|General embed and preview]] for a feed update. Try the [[Discord Template Artwork Placement|artwork placement demos]] for complete templates that put images, separators, and text in specific places.

**Save** updates a personal template or creates a copy of an edited built-in template. With **Save as…**, enter a name for the new copy. The Action selects it immediately. In another Discord Action, find it under **Message template → Saved templates**.

Choose a name distinct from the built-in choices. For example, `Research digest` is available if you have not used it, while `RESEARCH` is reserved. RSSrch recognizes the English and current translated preset names regardless of capitalization or extra spaces. If an older personal template already uses a reserved name, open it and use **Save as…** to keep your edits under a new name.

Use **Delete…** to remove a template from the selector. Each saved rule keeps its own message. To apply a later revision to a rule, load the revised template and save the rule again.

If the editor says **The saved template has changed**, another edit has updated the reusable template since this rule loaded it. Choose **Save as…** to keep the rule’s draft under a new name. To load the newer version, switch **Message template** to another entry and then back to the one you want. You can now edit it and click **Save**.

If a template shows **Unavailable**, the rule still has its own message. Use **Save as…** to add that message to your template library under a new name.

## Built-in Markdown examples

In the template editor, choose **Markdown** to use either layout below. Research places the molecular divider just above the abstract. General puts the source and dated byline above the summary. Each line in the editor becomes a line in the message.

<details>
<summary>Copy the Research Markdown template</summary>

```markdown
**[[TITLE]](<[ARTICLE_URL]>)**
[IMAGE:@article]
[AUTHOR]
[JOURNAL] [PUBLICATION_DATE:60]

[IMAGE:molecular-divider.webp]
[ABSTRACT:fit]

Score [SCORE]
```

</details>

<details>
<summary>Copy the General Markdown template</summary>

```markdown
**[[TITLE:256]](<[LINK]>)**
[SOURCE:120]
[CREATOR:120] [PUBLISHED:48]

**Summary** — [SUMMARY:fit]
```

</details>

## Article and rule fields

Use the uppercase placeholders below in an alert title, alert body or Discord template. The tables use a fictional study and a blog post to illustrate the output. In your template, the feed and folder names, tags, and rule results come from the selected or matching item and your rules. When the source has no value, the substitution is empty.

### Article text and people

| Substitution | What it inserts | Example output |
| --- | --- | --- |
| `[TITLE]` | The title of the paper or the headline of the feed entry. | How songbirds choose a stopover |
| `[ABSTRACT]` | The abstract or summary RSSrch selected from the feed item and any available enrichment. With **Clean abstract and summary like the reader** enabled, this supplies the reader’s abstract body. Use `[ABSTRACT:fit]` to give it the space left after the title and other fields. | Tagged birds spent longer at sites with more insects. |
| `[BODY_HEADING]` | The Research embed uses this above the body. It displays **Abstract** for a paper with research metadata or **Summary** for a general entry. An empty body leaves the heading empty. | Summary |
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
| `[PUBLICATION_DATE]` | The Research layout uses the year when the entry supplies a DOI, PMID, PMCID, ISSN, or a journal with a volume or issue. Otherwise it uses the date as supplied. Use `[PUBLISHED]` to show the supplied date for every entry. | 2026 for the sample study, 2026-04-18 for the sample game update |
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

If the feed leaves either identifier blank, **Fetch Article Details** can fill it when the provider supplies it. Preview the same article again to see the value in your template. A paper can have a PMID even when it has no PMCID.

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

In the template editor, edit a preset or start with **Custom** in **Discord Embed (JSON)** format. This example makes the title clickable, gives the remaining description space to the abstract, and puts the author list underneath.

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

**Save** or **Save as…** in the template editor stores the reusable template. **Save** at the bottom of the rule editor applies it to the rule. RSSrch checks expanded output and, when needed, checks matching items already in scope. If the editor reports a length error, identify the field or message limit in the error, shorten that field or use `:fit`, and preview again. Each future item still has to fit when rendered. The built-in Research rich presets can move a title longer than 256 characters into the description to keep it intact when space permits. For custom JSON, size your own title to fit its slot, for example `[TITLE:256]`.
