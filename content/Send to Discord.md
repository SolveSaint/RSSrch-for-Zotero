---
title: Send to Discord
updated: 12/12/2026 7:06 PM
description: Send qualifying feed articles to a Discord channel and test the message before enabling the rule.
tags:
  - actions
  - discord
  - rssrch
---

To share new entries with a channel, open **Tools → RSSrch → Edit Rules…** and choose a subscription or **Global Rules**. To share entries about one topic, create or select an Include condition for a term used by your feed, then attach the Discord action to it. Set a minimum score if you want to share only the higher-scoring matches. See [[Actions]] for how filtering and thresholds work together.

For a list of what you can put in a message, open [[Template Field Guide#Article and rule fields|Article and rule fields]]. It explains each placeholder, from `[TITLE]` and `[ABSTRACT]` to `[SOURCE]`, `[TAGS]` and `[SCORE]`.

## Connect a destination

1. In the Discord channel’s integration settings, create an incoming webhook for RSSrch and copy its URL. Use a dedicated webhook if another tool posts to the same channel. RSSrch sets the incoming webhook’s Discord name and avatar to RSSrch when it connects.
2. In the RSSrch Action, enable **Send to Discord**, open **Add webhook**, and paste the complete URL. **Pasting starts registration automatically.** If you type the URL by hand, press **Enter** or leave the field when you finish typing. RSSrch verifies the webhook, saves it in this Zotero profile, and selects it in the **Webhook** dropdown for the current Action. You can choose it in other Actions even if you close **Edit Rules** without saving this rule.
3. Choose a layout from **Message template**. New actions start with **Research** in the rich format. Click **Open template editor…** to edit the message or preview it. You can keep working in Edit Rules with the editor open. Opening the editor for another Action reuses the same window.

The picker displays destinations as `Research - science - 123456`. The final digits identify the webhook. If two saved webhook IDs have the same ending, RSSrch expands that part to the full webhook ID. Unknown names are omitted.

RSSrch looks for names through Discord’s public server widget and, when available, its channel invite. It also reuses matching names saved in this Zotero profile. A private server or a widget that points to a different channel can leave one or both names missing.

To choose the entire dropdown label yourself, select the webhook and click **Rename…**. The single field contains the current label. Replace it with the exact name you want and click **Save**. For example, entering `Paper alerts` makes the dropdown show `Paper alerts`. Clear the field and save to return to automatic naming. The local label applies to every Action using that webhook in this Zotero profile.

## Choose a message template

| Preset | What the Discord Embed (JSON) shows |
| --- | --- |
| Research | Linked title, article image, molecular divider, then the abstract. Journal, Published, Score and Authors follow. A notebook panel fills the article-image slot when the paper has no image. |
| Research · Citation | Linked title, journal, year, DOI and authors in a compact card. |
| Sensory Biology · Field Notes | Title and publication details first, then the field-notes banner, botanical divider and abstract. The article image follows the abstract, with a landscape panel as its fallback. |
| Neuroscience Brief | The Research layout with a neural divider and a neuroscience panel as its fallback. |
| General | Feed name, linked headline, available article image and **Summary**, followed by **Published** and **By** when supplied. Use it for video, game, blog or news feeds. |
| General · Headline | Linked headline, feed name and publication date in a compact card. |

**Published** in Research shows the year for an item with research metadata. For a general feed entry, the same layout shows **Summary** and uses the date supplied by the feed. General and General · Headline use the feed date directly. A feed that supplies only a month or year keeps that precision. See [[Template Field Guide#Publication details|Publication details]] to choose a date field in your own template.

When upgrading from 1.2.2, the original Research and General presets pick up the revised defaults. Edited templates keep their chosen headings and date fields. A divider you moved stays in its chosen position. To adopt the new layout in an existing Action, select the built-in preset, preview it, then save the rule.

The full rich Research and General presets look for artwork in the feed entry, then for a share image on the linked page. When no article image is available, the template can supply a fallback. The compact Citation and Headline presets omit the story image. Under **Article text**, enable **Bold rule terms and tags in the abstract** to show readers why a passage is relevant. For a URL alone choose **None · [URL]**. For a YouTube entry, RSSrch can use the video’s thumbnail when it is available. Find personal layouts under **Message template → Saved templates**. The [[Template Field Guide#Discord template substitutions|template guide]] explains how to edit fields and save a copy under a distinct name.

## General feed example

Select **General → Open template editor…**, choose **Discord Embed (JSON)** and preview **Sample item · General**. In the example below, `[IMAGE:@article]` draws the harbor picture above the summary. `[PUBLISHED:60]` fills **Published** with the full feed date, and `[CREATOR:180]` supplies the byline.

![General template preview showing a Lantern Harbor update with an article image, Summary, Published 2026-04-18 and By Lantern Harbor Team.](assets/images/rssrch-1-2-3-discord-general-template.webp)

<details>
<summary>Copy the General embed template</summary>

```json
{
  "embeds": [
    {
      "author": {
        "name": "[SOURCE:100]"
      },
      "title": "[TITLE:256]",
      "url": "[LINK]",
      "description": "[IMAGE:@article]\n**Summary** — [SUMMARY:fit]",
      "color": 4696728,
      "fields": [
        {
          "name": "Published",
          "value": "[PUBLISHED:60]",
          "inline": true
        },
        {
          "name": "By",
          "value": "[CREATOR:180]",
          "inline": true
        }
      ]
    }
  ],
  "rssrchArtwork": {}
}
```

</details>

For a paper with the Research template, compare the [[Discord Template Artwork Placement#Starting Research template|Research preview and template]]. Changing the sample in the editor changes the entry used for Preview. Choose **Message template** in the Action to change the layout used for delivery.

## Clean the abstract or summary

Under **Send to Discord → Article text**, check **Clean abstract and summary like the reader** to use the abstract body shown in the RSSrch reader. The checkbox starts off and is saved separately for each action. It works with rich embeds and Markdown.

If a feed puts a journal citation above the abstract or a line of identifiers below it, cleanup can remove those lines from `[ABSTRACT]`. Put `[DOI]`, `[PMID]` or `[PMCID]` elsewhere in the template if you want to show them. RSSrch can recover a missing identifier from an unambiguous citation header or footer.

The same checkbox applies to `[SUMMARY]` and `[DESCRIPTION]` in news or blog templates. RSSrch cleans the text before bolding matching terms or applying character limits, so a repeated byline or citation uses none of the summary’s budget. Cleanup affects the outgoing message only.

## Import template artwork

1. In **Send to Discord**, click **Open template editor…**.
2. Expand **Artwork** and click **Import artwork…**. Choose a PNG, JPEG, GIF, or WebP image up to **20 MiB**.
3. Copy the new image’s `[IMAGE:filename]` token from the gallery. The [[Discord Template Artwork Placement|artwork placement guide]] shows how to insert it before the title, inside the body, between metadata rows, or after the footer, with a complete template for each position.
4. Click **Preview** to check the placement. Click **Save** to keep your edits or **Save as…** to name a new copy. Saving an edited built-in template creates a copy.

![The detached Discord template editor with Artwork expanded. Import artwork sits beside Open template images folder, above the image gallery and its copyable IMAGE tokens.](assets/images/rssrch-1-2-3-discord-artwork-import.png)

RSSrch copies imported files to **Template Images** under the profile’s RSSrch custom folder. Use **Open template images folder** to find them. A different image with the same filename gets a numbered name, so existing templates still find the original. Use the exact token shown in the gallery.

RSSrch accepts up to **20 MiB per image** and **10 attached files per message**. Its **25 MiB** limit includes attachments, message text and upload overhead. If the preview reports a size error, use smaller images or fewer attachments before sending.

## Preview the current template

Choose **Message template** in the rule and open the template editor. The menu beside **Preview** selects the article data used to fill that template.

- **Sample item · Research** fills the current template with a fictional study.
- **Sample item · General** fills it with a fictional feed story.
- **Sample item · Without artwork** uses the Research sample without its article image so you can check the template’s fallback.
- **Selected feed article** uses a real item. Before opening **Edit Rules…**, select an article title in Zotero’s middle feed list. Selecting only its subscription or folder leaves the preview without an article.

Choosing a sample or feed article previews it immediately. After editing the draft, click **Preview** to render it again. You can do this before adding a webhook. To see the result in Discord, select the saved destination, preview the item, then click **Send test to Discord**. Anyone who can read that channel can see the test. The **Preview** button at the bottom of the rule editor tests filtering and scoring; see [[Preview and Rule Testing]].

When the Action is ready, click **Save** at the bottom of **Edit Rules** to keep its settings, including which webhook it uses. Qualifying arrivals can then trigger it. If the Action includes a **Read status** condition, marking an existing article read or unread can also trigger a post when the full rule starts matching. Rules targeting the same webhook share one post for that change. Switching away from the matching state and back can send another post.

## If a post is missing

If Preview names an unavailable template image, check the exact filename in **Artwork**. After a rename, update the marker wherever the template uses it. A missing or unreadable image required for that item stops both test and automatic posts. A feed entry with no image can still send without one when the template has no fallback.

For automatic delivery, check that processing was enabled, the article passed the Global and feed filters, and it met the Action’s linked conditions and minimum score on arrival or on a qualifying read-status change. **Preview** can display a selected article even when it would not qualify for automatic delivery.

**Webhook unavailable** means the saved destination could not be used. Select the intended destination in **Webhook**. If it is missing, open **Add webhook** and paste its current URL. If RSSrch reports **Delivery unconfirmed. Check the Discord channel.**, look in that channel before sending a manual test. Discord may already have accepted the post. RSSrch avoids automatically repeating an uncertain delivery.

## Remove a saved webhook

Select the destination, click **Remove webhook**, and review the saved destination name and the count of saved actions that reference it in the confirmation. Removing it from RSSrch stops actions using it from posting there. Select a replacement in each action you want to keep sending. Manage the webhook itself in Discord’s channel settings.
