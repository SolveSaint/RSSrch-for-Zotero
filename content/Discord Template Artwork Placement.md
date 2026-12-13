---
title: Discord Template Artwork Placement
updated: 2026-12-12
description: Copy working Discord templates that place images, dividers and text at different points in a Research message.
tags:
  - discord
  - templates
  - rssrch
---

Open **Send to Discord → Open template editor…** and select **Discord Embed (JSON)**. Copy the starting template or any complete demo below into the editor. Choose **Sample item · Research** and click **Preview**. Each demo starts from the same Research template. Try them one at a time, then use the placement that fits your message.

## Where a marker goes

| Where you want the image | Where to put the marker |
| --- | --- |
| Before the linked title or after the footer | Use a quoted string as the first or last entry in the outer `embeds` array. |
| Between blocks from the linked title through the end of the abstract | Put the marker on its own line in `description`. In JSON, type `\n` where a line breaks. |
| Between metadata rows or just before the footer | Use a quoted string as an entry in `fields`, alongside the field objects. |

A marker goes between whole blocks. The title and its URL form one link. The abstract and each metadata value are filled as one substitution. Keep image markers out of `title`, `url`, `fields[].value` and `footer.text` when you want a separate image. In an array, separate adjacent entries with commas and leave the last entry without a trailing comma. Preview after combining placements to check the layout and attachment limits. If you rename a local image, update each `[IMAGE:filename]` that refers to it, including the fallback if applicable. Preview identifies a required file it cannot load. Restore the file or change the marker before sending.

## Starting Research template

This is the Research layout with its linked title, article image, three-shape molecular divider, abstract, publication details and footer. `[IMAGE:@article]` uses the available article image. The top-level `rssrchArtwork.fallback` setting supplies the notebook panel at that same position when an article has no image. Choose **Sample item · Without artwork** to check that case. The sample study fills `[BODY_HEADING]` with **Abstract** and `[PUBLICATION_DATE:60]` with its year. For a game or video feed layout, see the [[Send to Discord#General feed example|General template and its preview]].

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,20rem),1fr));gap:1rem;align-items:start;margin:1rem 0">
<div style="min-width:0">

[![RSSrch Preview showing the Research title, songbird image, molecular divider, Abstract, publication fields, and footer.](assets/images/rssrch-1-2-3-discord-placement-research-template.webp)](assets/images/rssrch-1-2-3-discord-placement-research-template.webp)

</div>
<div style="min-width:0">

```json
{
  "embeds": [
    {
      "title": "[TITLE]",
      "url": "[DOI_URL]",
      "description": "[IMAGE:@article]\n[IMAGE:molecular-divider.webp]\n**[BODY_HEADING]**\n[ABSTRACT:fit]",
      "color": 3447003,
      "fields": [
        { "name": "Journal", "value": "[JOURNAL]", "inline": true },
        { "name": "Published", "value": "[PUBLICATION_DATE:60]", "inline": true },
        { "name": "Score", "value": "[SCORE]", "inline": true },
        { "name": "Authors", "value": "[AUTHOR]", "inline": false }
      ],
      "footer": {
        "text": "RSSrch · Research Discovery"
      }
    }
  ],
  "allowed_mentions": {
    "parse": []
  },
  "rssrchArtwork": {
    "fallback": "[IMAGE:research-notebook-panel.webp]"
  }
}
```

</div>
</div>

## Image placement demos

Each screenshot comes from the RSSrch template editor’s Preview. Open **Copy the complete template** beside a screenshot to see the highlighted change in the JSON. Select a screenshot to see it at full size. Look for the extra botanical divider in each preview. The original molecular divider remains in its starting position so you can identify the added divider by its shape and position. To use your own artwork, copy its exact token from **Artwork**. See [[Send to Discord#Import template artwork|Import template artwork]] for the supported types and sizes.

### Before the title

Place the quoted image as the first entry in `embeds`, followed by a comma.

**Preview order** · Botanical divider → linked title

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,20rem),1fr));gap:1rem;align-items:start;margin:1rem 0">
<div style="min-width:0">

[![RSSrch Preview showing the botanical divider above the linked title.](assets/images/rssrch-1-2-3-discord-placement-before-title.webp)](assets/images/rssrch-1-2-3-discord-placement-before-title.webp)

</div>
<div style="min-width:0">

<details>
<summary>Copy the complete template</summary>

```json /"[IMAGE:botanical-divider.webp]",/
{
  "embeds": [
    "[IMAGE:botanical-divider.webp]",
    {
      "title": "[TITLE]",
      "url": "[DOI_URL]",
      "description": "[IMAGE:@article]\n[IMAGE:molecular-divider.webp]\n**[BODY_HEADING]**\n[ABSTRACT:fit]",
      "color": 3447003,
      "fields": [
        { "name": "Journal", "value": "[JOURNAL]", "inline": true },
        { "name": "Published", "value": "[PUBLICATION_DATE:60]", "inline": true },
        { "name": "Score", "value": "[SCORE]", "inline": true },
        { "name": "Authors", "value": "[AUTHOR]", "inline": false }
      ],
      "footer": {
        "text": "RSSrch · Research Discovery"
      }
    }
  ],
  "allowed_mentions": {
    "parse": []
  },
  "rssrchArtwork": {
    "fallback": "[IMAGE:research-notebook-panel.webp]"
  }
}
```

</details>

</div>
</div>

### Between the title and the article image

Insert the image on the first line of `description`, before `[IMAGE:@article]`.

**Preview order** · Linked title → botanical divider → article image

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,20rem),1fr));gap:1rem;align-items:start;margin:1rem 0">
<div style="min-width:0">

[![RSSrch Preview showing the botanical divider below the linked title and above the songbird image.](assets/images/rssrch-1-2-3-discord-placement-after-title.webp)](assets/images/rssrch-1-2-3-discord-placement-after-title.webp)

</div>
<div style="min-width:0">

<details>
<summary>Copy the complete template</summary>

```json /[IMAGE:botanical-divider.webp]\n/
{
  "embeds": [
    {
      "title": "[TITLE]",
      "url": "[DOI_URL]",
      "description": "[IMAGE:botanical-divider.webp]\n[IMAGE:@article]\n[IMAGE:molecular-divider.webp]\n**[BODY_HEADING]**\n[ABSTRACT:fit]",
      "color": 3447003,
      "fields": [
        { "name": "Journal", "value": "[JOURNAL]", "inline": true },
        { "name": "Published", "value": "[PUBLICATION_DATE:60]", "inline": true },
        { "name": "Score", "value": "[SCORE]", "inline": true },
        { "name": "Authors", "value": "[AUTHOR]", "inline": false }
      ],
      "footer": {
        "text": "RSSrch · Research Discovery"
      }
    }
  ],
  "allowed_mentions": {
    "parse": []
  },
  "rssrchArtwork": {
    "fallback": "[IMAGE:research-notebook-panel.webp]"
  }
}
```

</details>

</div>
</div>

### Between the article image and the default divider

Insert the image on its own `description` line after `[IMAGE:@article]` and before the molecular divider.

**Preview order** · Article image → botanical divider → molecular divider

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,20rem),1fr));gap:1rem;align-items:start;margin:1rem 0">
<div style="min-width:0">

[![RSSrch Preview showing the botanical divider below the songbird image and above the molecular divider.](assets/images/rssrch-1-2-3-discord-placement-after-article-image.webp)](assets/images/rssrch-1-2-3-discord-placement-after-article-image.webp)

</div>
<div style="min-width:0">

<details>
<summary>Copy the complete template</summary>

```json /\n[IMAGE:botanical-divider.webp]/
{
  "embeds": [
    {
      "title": "[TITLE]",
      "url": "[DOI_URL]",
      "description": "[IMAGE:@article]\n[IMAGE:botanical-divider.webp]\n[IMAGE:molecular-divider.webp]\n**[BODY_HEADING]**\n[ABSTRACT:fit]",
      "color": 3447003,
      "fields": [
        { "name": "Journal", "value": "[JOURNAL]", "inline": true },
        { "name": "Published", "value": "[PUBLICATION_DATE:60]", "inline": true },
        { "name": "Score", "value": "[SCORE]", "inline": true },
        { "name": "Authors", "value": "[AUTHOR]", "inline": false }
      ],
      "footer": {
        "text": "RSSrch · Research Discovery"
      }
    }
  ],
  "allowed_mentions": {
    "parse": []
  },
  "rssrchArtwork": {
    "fallback": "[IMAGE:research-notebook-panel.webp]"
  }
}
```

</details>

</div>
</div>

### Between the default divider and the body heading

Insert the image on its own `description` line after the molecular divider and before `**[BODY_HEADING]**`.

**Preview order** · Molecular divider → botanical divider → Abstract heading

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,20rem),1fr));gap:1rem;align-items:start;margin:1rem 0">
<div style="min-width:0">

[![RSSrch Preview showing the botanical divider below the molecular divider and above the Abstract heading.](assets/images/rssrch-1-2-3-discord-placement-after-default-divider.webp)](assets/images/rssrch-1-2-3-discord-placement-after-default-divider.webp)

</div>
<div style="min-width:0">

<details>
<summary>Copy the complete template</summary>

```json /\n[IMAGE:botanical-divider.webp]/
{
  "embeds": [
    {
      "title": "[TITLE]",
      "url": "[DOI_URL]",
      "description": "[IMAGE:@article]\n[IMAGE:molecular-divider.webp]\n[IMAGE:botanical-divider.webp]\n**[BODY_HEADING]**\n[ABSTRACT:fit]",
      "color": 3447003,
      "fields": [
        { "name": "Journal", "value": "[JOURNAL]", "inline": true },
        { "name": "Published", "value": "[PUBLICATION_DATE:60]", "inline": true },
        { "name": "Score", "value": "[SCORE]", "inline": true },
        { "name": "Authors", "value": "[AUTHOR]", "inline": false }
      ],
      "footer": {
        "text": "RSSrch · Research Discovery"
      }
    }
  ],
  "allowed_mentions": {
    "parse": []
  },
  "rssrchArtwork": {
    "fallback": "[IMAGE:research-notebook-panel.webp]"
  }
}
```

</details>

</div>
</div>

### Between the body heading and the abstract text

Insert the image on its own `description` line between `**[BODY_HEADING]**` and `[ABSTRACT:fit]`. If a real article triggers the 256-character title limit in this layout, use `"title": "[TITLE:256]"` for that template.

**Preview order** · Abstract heading → botanical divider → abstract text

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,20rem),1fr));gap:1rem;align-items:start;margin:1rem 0">
<div style="min-width:0">

[![RSSrch Preview showing the botanical divider below the Abstract heading and above the abstract text.](assets/images/rssrch-1-2-3-discord-placement-after-body-heading.webp)](assets/images/rssrch-1-2-3-discord-placement-after-body-heading.webp)

</div>
<div style="min-width:0">

<details>
<summary>Copy the complete template</summary>

```json /\n[IMAGE:botanical-divider.webp]/
{
  "embeds": [
    {
      "title": "[TITLE]",
      "url": "[DOI_URL]",
      "description": "[IMAGE:@article]\n[IMAGE:molecular-divider.webp]\n**[BODY_HEADING]**\n[IMAGE:botanical-divider.webp]\n[ABSTRACT:fit]",
      "color": 3447003,
      "fields": [
        { "name": "Journal", "value": "[JOURNAL]", "inline": true },
        { "name": "Published", "value": "[PUBLICATION_DATE:60]", "inline": true },
        { "name": "Score", "value": "[SCORE]", "inline": true },
        { "name": "Authors", "value": "[AUTHOR]", "inline": false }
      ],
      "footer": {
        "text": "RSSrch · Research Discovery"
      }
    }
  ],
  "allowed_mentions": {
    "parse": []
  },
  "rssrchArtwork": {
    "fallback": "[IMAGE:research-notebook-panel.webp]"
  }
}
```

</details>

</div>
</div>

### Between the abstract and Journal

Add `\n[IMAGE:botanical-divider.webp]` at the end of the `description` string. You can also put the quoted image first in `fields`, followed by a comma.

**Preview order** · Abstract text → botanical divider → Journal

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,20rem),1fr));gap:1rem;align-items:start;margin:1rem 0">
<div style="min-width:0">

[![RSSrch Preview showing the botanical divider below the abstract and above Journal.](assets/images/rssrch-1-2-3-discord-placement-after-abstract.webp)](assets/images/rssrch-1-2-3-discord-placement-after-abstract.webp)

</div>
<div style="min-width:0">

<details>
<summary>Copy the complete template</summary>

```json /\n[IMAGE:botanical-divider.webp]/
{
  "embeds": [
    {
      "title": "[TITLE]",
      "url": "[DOI_URL]",
      "description": "[IMAGE:@article]\n[IMAGE:molecular-divider.webp]\n**[BODY_HEADING]**\n[ABSTRACT:fit]\n[IMAGE:botanical-divider.webp]",
      "color": 3447003,
      "fields": [
        { "name": "Journal", "value": "[JOURNAL]", "inline": true },
        { "name": "Published", "value": "[PUBLICATION_DATE:60]", "inline": true },
        { "name": "Score", "value": "[SCORE]", "inline": true },
        { "name": "Authors", "value": "[AUTHOR]", "inline": false }
      ],
      "footer": {
        "text": "RSSrch · Research Discovery"
      }
    }
  ],
  "allowed_mentions": {
    "parse": []
  },
  "rssrchArtwork": {
    "fallback": "[IMAGE:research-notebook-panel.webp]"
  }
}
```

</details>

</div>
</div>

### Between Journal and Published

Add a quoted image entry in `fields` between the Journal and Published objects. Keep a comma on each side.

**Preview order** · Journal → botanical divider → Published

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,20rem),1fr));gap:1rem;align-items:start;margin:1rem 0">
<div style="min-width:0">

[![RSSrch Preview showing the botanical divider between Journal and Published.](assets/images/rssrch-1-2-3-discord-placement-after-journal.webp)](assets/images/rssrch-1-2-3-discord-placement-after-journal.webp)

</div>
<div style="min-width:0">

<details>
<summary>Copy the complete template</summary>

```json /"[IMAGE:botanical-divider.webp]",/
{
  "embeds": [
    {
      "title": "[TITLE]",
      "url": "[DOI_URL]",
      "description": "[IMAGE:@article]\n[IMAGE:molecular-divider.webp]\n**[BODY_HEADING]**\n[ABSTRACT:fit]",
      "color": 3447003,
      "fields": [
        { "name": "Journal", "value": "[JOURNAL]", "inline": true },
        "[IMAGE:botanical-divider.webp]",
        { "name": "Published", "value": "[PUBLICATION_DATE:60]", "inline": true },
        { "name": "Score", "value": "[SCORE]", "inline": true },
        { "name": "Authors", "value": "[AUTHOR]", "inline": false }
      ],
      "footer": {
        "text": "RSSrch · Research Discovery"
      }
    }
  ],
  "allowed_mentions": {
    "parse": []
  },
  "rssrchArtwork": {
    "fallback": "[IMAGE:research-notebook-panel.webp]"
  }
}
```

</details>

</div>
</div>

### Between Published and Score

Add a quoted image entry in `fields` between the Published and Score objects.

**Preview order** · Published → botanical divider → Score

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,20rem),1fr));gap:1rem;align-items:start;margin:1rem 0">
<div style="min-width:0">

[![RSSrch Preview showing the botanical divider between Published and Score.](assets/images/rssrch-1-2-3-discord-placement-after-published.webp)](assets/images/rssrch-1-2-3-discord-placement-after-published.webp)

</div>
<div style="min-width:0">

<details>
<summary>Copy the complete template</summary>

```json /"[IMAGE:botanical-divider.webp]",/
{
  "embeds": [
    {
      "title": "[TITLE]",
      "url": "[DOI_URL]",
      "description": "[IMAGE:@article]\n[IMAGE:molecular-divider.webp]\n**[BODY_HEADING]**\n[ABSTRACT:fit]",
      "color": 3447003,
      "fields": [
        { "name": "Journal", "value": "[JOURNAL]", "inline": true },
        { "name": "Published", "value": "[PUBLICATION_DATE:60]", "inline": true },
        "[IMAGE:botanical-divider.webp]",
        { "name": "Score", "value": "[SCORE]", "inline": true },
        { "name": "Authors", "value": "[AUTHOR]", "inline": false }
      ],
      "footer": {
        "text": "RSSrch · Research Discovery"
      }
    }
  ],
  "allowed_mentions": {
    "parse": []
  },
  "rssrchArtwork": {
    "fallback": "[IMAGE:research-notebook-panel.webp]"
  }
}
```

</details>

</div>
</div>

### Between Score and Authors

Add a quoted image entry in `fields` between the Score and Authors objects.

**Preview order** · Score → botanical divider → Authors

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,20rem),1fr));gap:1rem;align-items:start;margin:1rem 0">
<div style="min-width:0">

[![RSSrch Preview showing the botanical divider between Score and Authors.](assets/images/rssrch-1-2-3-discord-placement-after-score.webp)](assets/images/rssrch-1-2-3-discord-placement-after-score.webp)

</div>
<div style="min-width:0">

<details>
<summary>Copy the complete template</summary>

```json /"[IMAGE:botanical-divider.webp]",/
{
  "embeds": [
    {
      "title": "[TITLE]",
      "url": "[DOI_URL]",
      "description": "[IMAGE:@article]\n[IMAGE:molecular-divider.webp]\n**[BODY_HEADING]**\n[ABSTRACT:fit]",
      "color": 3447003,
      "fields": [
        { "name": "Journal", "value": "[JOURNAL]", "inline": true },
        { "name": "Published", "value": "[PUBLICATION_DATE:60]", "inline": true },
        { "name": "Score", "value": "[SCORE]", "inline": true },
        "[IMAGE:botanical-divider.webp]",
        { "name": "Authors", "value": "[AUTHOR]", "inline": false }
      ],
      "footer": {
        "text": "RSSrch · Research Discovery"
      }
    }
  ],
  "allowed_mentions": {
    "parse": []
  },
  "rssrchArtwork": {
    "fallback": "[IMAGE:research-notebook-panel.webp]"
  }
}
```

</details>

</div>
</div>

### Between Authors and the footer

Add the quoted image as the last entry in `fields`. Put a comma after the Authors object.

**Preview order** · Authors → botanical divider → footer

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,20rem),1fr));gap:1rem;align-items:start;margin:1rem 0">
<div style="min-width:0">

[![RSSrch Preview showing the botanical divider below Authors and above the RSSrch footer.](assets/images/rssrch-1-2-3-discord-placement-before-footer.webp)](assets/images/rssrch-1-2-3-discord-placement-before-footer.webp)

</div>
<div style="min-width:0">

<details>
<summary>Copy the complete template</summary>

```json {12} /"[IMAGE:botanical-divider.webp]"/
{
  "embeds": [
    {
      "title": "[TITLE]",
      "url": "[DOI_URL]",
      "description": "[IMAGE:@article]\n[IMAGE:molecular-divider.webp]\n**[BODY_HEADING]**\n[ABSTRACT:fit]",
      "color": 3447003,
      "fields": [
        { "name": "Journal", "value": "[JOURNAL]", "inline": true },
        { "name": "Published", "value": "[PUBLICATION_DATE:60]", "inline": true },
        { "name": "Score", "value": "[SCORE]", "inline": true },
        { "name": "Authors", "value": "[AUTHOR]", "inline": false },
        "[IMAGE:botanical-divider.webp]"
      ],
      "footer": {
        "text": "RSSrch · Research Discovery"
      }
    }
  ],
  "allowed_mentions": {
    "parse": []
  },
  "rssrchArtwork": {
    "fallback": "[IMAGE:research-notebook-panel.webp]"
  }
}
```

</details>

</div>
</div>

### After the footer

Add the quoted image as the last entry in `embeds`, after the closing brace of the whole article embed. Put a comma after the embed’s closing brace.

**Preview order** · Footer → botanical divider

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,20rem),1fr));gap:1rem;align-items:start;margin:1rem 0">
<div style="min-width:0">

[![RSSrch Preview showing the botanical divider below the RSSrch footer.](assets/images/rssrch-1-2-3-discord-placement-after-footer.webp)](assets/images/rssrch-1-2-3-discord-placement-after-footer.webp)

</div>
<div style="min-width:0">

<details>
<summary>Copy the complete template</summary>

```json {17} /"[IMAGE:botanical-divider.webp]"/
{
  "embeds": [
    {
      "title": "[TITLE]",
      "url": "[DOI_URL]",
      "description": "[IMAGE:@article]\n[IMAGE:molecular-divider.webp]\n**[BODY_HEADING]**\n[ABSTRACT:fit]",
      "color": 3447003,
      "fields": [
        { "name": "Journal", "value": "[JOURNAL]", "inline": true },
        { "name": "Published", "value": "[PUBLICATION_DATE:60]", "inline": true },
        { "name": "Score", "value": "[SCORE]", "inline": true },
        { "name": "Authors", "value": "[AUTHOR]", "inline": false }
      ],
      "footer": {
        "text": "RSSrch · Research Discovery"
      }
    },
    "[IMAGE:botanical-divider.webp]"
  ],
  "allowed_mentions": {
    "parse": []
  },
  "rssrchArtwork": {
    "fallback": "[IMAGE:research-notebook-panel.webp]"
  }
}
```

</details>

</div>
</div>

## Place another kind of item

### Add a plain separator after the abstract

Use `[DIVIDER]` on its own line in `description`. The demo adds `\n[DIVIDER]` after `[ABSTRACT:fit]` to put a plain separator between the abstract and Journal. The original header artwork still shows above the abstract.

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,20rem),1fr));gap:1rem;align-items:start;margin:1rem 0">
<div style="min-width:0">

[![RSSrch Preview showing a horizontal line between the abstract and Journal.](assets/images/rssrch-1-2-3-discord-placement-plain-separator.webp)](assets/images/rssrch-1-2-3-discord-placement-plain-separator.webp)

</div>
<div style="min-width:0">

<details>
<summary>Copy the complete template</summary>

```json /\n[DIVIDER]/
{
  "embeds": [
    {
      "title": "[TITLE]",
      "url": "[DOI_URL]",
      "description": "[IMAGE:@article]\n[IMAGE:molecular-divider.webp]\n**[BODY_HEADING]**\n[ABSTRACT:fit]\n[DIVIDER]",
      "color": 3447003,
      "fields": [
        { "name": "Journal", "value": "[JOURNAL]", "inline": true },
        { "name": "Published", "value": "[PUBLICATION_DATE:60]", "inline": true },
        { "name": "Score", "value": "[SCORE]", "inline": true },
        { "name": "Authors", "value": "[AUTHOR]", "inline": false }
      ],
      "footer": {
        "text": "RSSrch · Research Discovery"
      }
    }
  ],
  "allowed_mentions": {
    "parse": []
  },
  "rssrchArtwork": {
    "fallback": "[IMAGE:research-notebook-panel.webp]"
  }
}
```

</details>

</div>
</div>

### Add a text row between Journal and Published

Add a field object with a `name` and `value` to `fields`. This demo places a **Reading note** row after Journal and fills it with the article’s feed name. Set `inline` to `false` to request its own row in a standard embed. For a caption within the body, add text on its own escaped line in `description`, for example `\n**Reading note** · [FEED]`.

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,20rem),1fr));gap:1rem;align-items:start;margin:1rem 0">
<div style="min-width:0">

[![RSSrch Preview showing the Reading note field between Journal and Published.](assets/images/rssrch-1-2-3-discord-placement-text-row.webp)](assets/images/rssrch-1-2-3-discord-placement-text-row.webp)

</div>
<div style="min-width:0">

<details>
<summary>Copy the complete template</summary>

```json {10}
{
  "embeds": [
    {
      "title": "[TITLE]",
      "url": "[DOI_URL]",
      "description": "[IMAGE:@article]\n[IMAGE:molecular-divider.webp]\n**[BODY_HEADING]**\n[ABSTRACT:fit]",
      "color": 3447003,
      "fields": [
        { "name": "Journal", "value": "[JOURNAL]", "inline": true },
        { "name": "Reading note", "value": "From [FEED]", "inline": false },
        { "name": "Published", "value": "[PUBLICATION_DATE:60]", "inline": true },
        { "name": "Score", "value": "[SCORE]", "inline": true },
        { "name": "Authors", "value": "[AUTHOR]", "inline": false }
      ],
      "footer": {
        "text": "RSSrch · Research Discovery"
      }
    }
  ],
  "allowed_mentions": {
    "parse": []
  },
  "rssrchArtwork": {
    "fallback": "[IMAGE:research-notebook-panel.webp]"
  }
}
```

</details>

</div>
</div>

### Add an image in a Markdown message

Choose **Markdown** in the template editor. Put the marker on its own line as shown below. Press Enter for each line break. **Sample item · General** supplies a feed-update summary for this demo.

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,20rem),1fr));gap:1rem;align-items:start;margin:1rem 0">
<div style="min-width:0">

[![RSSrch Preview of the General sample with the botanical divider between the title and the summary.](assets/images/rssrch-1-2-3-discord-placement-markdown.webp)](assets/images/rssrch-1-2-3-discord-placement-markdown.webp)

</div>
<div style="min-width:0">

```markdown /[IMAGE:botanical-divider.webp]/
**[TITLE]**
[IMAGE:botanical-divider.webp]
[SUMMARY:fit]
[URL]
```

</div>
</div>

See the [[Template Field Guide#Article and rule fields|Template Field Guide]] for the available text substitutions.
