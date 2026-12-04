---
updated: 2026-12-04
title: Actions
description: Highlight, tag, save or announce new feed articles that match your rules.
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

In **1 Filtering**, create or select an Include condition for what you want to match. Open **Actions** on that condition and choose **Add Action**. For example, on a condition matching a paper title, select a highlight color and enter a manual tag. To send only the higher-scoring matches to Discord, add a second action there with its own minimum score. Both actions also appear in **3 Actions** with the name of their Include condition.

![An Include condition for “migration” has its Actions section expanded, with an alert and a reading-list tag selected.](<assets/images/RSSrch 1.2.2 - Linked Include action.png>)

An attached action requires that particular condition to match and the paper to pass filtering in both scopes. With **Any condition matches**, each attached action follows its own condition. With **No conditions match**, the only admitted papers miss every condition in that section, so its attached actions cannot run. Use a standalone action to respond to those admitted papers. Editing the condition updates what triggers its actions. Removing the condition removes its attached actions when you save. Saving a rule does not send existing papers to Discord.

## Set up an Action

1. Choose **Global Rules** for all processed feeds, or choose one subscription. Click **Add Action** and give the rule a recognizable name.
2. Enter a **Minimum score** to set the lowest qualifying score. A minimum of 8 accepts an article scoring exactly 8.
3. Add conditions if needed. Choose **All conditions match** to require every condition or **Any condition matches** to require at least one. If you leave the minimum score blank and add no conditions, a standalone Action applies to every new article in scope that passes filtering.
4. Select the effects, enable the Action, and click **Save**.

| Effect | Result |
| --- | --- |
| **Show Zotero alert** | Shows a popup in Zotero. See [[#Customize a Zotero alert]] to choose its title, body and display time. |
| **Add to “My Library”** | Queues a library save. A matching library item can be reused. Attachment and PDF availability depend on the source. |
| **Highlight article** | Colors a matching article in the list. Choose a color or reuse one under **Colors in use**. A minimum score of 8 highlights qualifying rows scoring 8 or more. |
| **Play sound** | Plays the selected sound for a qualifying arrival. Closely spaced arrivals can share a single cue. |
| **Send to Discord** | Posts the selected template to a saved webhook. See [[Send to Discord]]. |
| **Add manual tag** | Select the checkbox and enter the tag to add to the original **feed item**. You can also select **Add to “My Library”** to save a library copy. |

**Example.** To flag high-ranking reviews for a reading list, set the minimum to 8, add a condition on **Section / Article Type** for *Review*, and select **Show Zotero alert** and **Add manual tag** with the value `priority-review`. A new review that passes filtering and scores 8 triggers both effects. A review scoring 7 triggers neither.

## Customize a Zotero alert

For a ready-made alert, open **Show Zotero alert → Customize alert → Message template**. **Research** shows the paper title, first author and journal/year. **Headline** shows the story title and feed name. **Score** shows the article title, signed score, matching Action name and feed.

Choose **Article Details** when you want more context before opening the item. Its **Title** field uses `[TITLE:FIT]` to keep the article title on one line. Clicking the title selects the article in its feed. Underneath it, the alert shows the signed score and matching Action, the feed and year, a 96-character excerpt, and the DOI when available. The preset stays visible for 12 seconds. New alerts start with **Default**.

![Article Details alert with the one-line title field and its Feeds destination outlined.](<assets/images/RSSrch 1.2.2 - Article Details alert.png>)

In a grouped alert, each title selects its own article. All four presets use **Open → Feeds**. To open the article online, choose **DOI / URL**, **URL** or **DOI**. **None** gives you a plain title. **Save template** keeps your choice.

Long titles wrap by default. To keep an article title on one line, enter `[TITLE:FIT]` in **Title**. The alert shows an ellipsis when the text exceeds the available width. Hover over it to read the rendered title. The same setting applies to each article title in a grouped alert.

Select **Show Zotero alert**, then expand **Customize alert**. Enter plain text and article fields in **Title** and **Body**. Select **Insert field…** to add a field at the cursor. A blank title or body uses the standard wording for that part of the notification.

For example, use `[TITLE]` as the title so you can recognize the article at a glance. In the body, put `[FEED] · Score [SCORE]` on the first line and `[ABSTRACT:fit]` on the next. The excerpt uses the space left after the feed name and score. Choose **Preview** to see a sample popup in Zotero. For the available fields, examples and character limits, see the [[Template Field Guide#Fields in Zotero alerts|Template Field Guide for alerts]].

Under **Display time**, choose **Default** (7 seconds for one article or 9 for a batch), **Seconds** (enter a whole number from 1 to 86,400), or **Until dismissed**. Close a persistent alert with its × button. The duration belongs to this action.

To reuse the title, body and display time, enter a name and choose **Save template**. In another action, open **Show Zotero alert → Customize alert** and select that name under **Message template**. Choose **Save** at the bottom of the rule editor to apply the loaded settings to the rule.

Saving under an existing name replaces that alert template. **Delete…** asks for confirmation before removing a named template from the picker. Each rule keeps its own copy of the settings it used. Alert and Discord templates can share a name because each action has its own list.

When several articles match the same alert in quick succession, RSSrch groups up to eight article entries in one popup and shows a count of the rest. Alerts with different durations appear separately.

## When an Action runs

Global and feed Actions can both match. RSSrch decides which rules match before applying effects, so a tag added by one Action cannot trigger another in the same pass. Multiple save requests for the same article share one save. RSSrch records completed effects individually to avoid repeating an alert, tag or save.

Actions run when **RSSrch Processing** is on for the feed, either directly or through its folder. Turning off **Apply Filters** shows rejected articles in the list. Those articles still do not trigger Actions.

[[Preview and Rule Testing|Preview]] tests filters and scores without running Actions. Adding an Action or changing its threshold affects new arrivals. To file an article already in the feed, use the [[Reader Workflow|Reader]].

## Highlight matching rows

For a topic, enable **Highlight article** on its Include condition. For a scoring concept, enable it on that concept in **2 Score**. For a total such as +8 or higher, use an enabled Action with a **Minimum score** of 8. Start with the muted teal or choose a swatch under **Colors in use** to reuse a feed, folder or rule color.

Saving a highlight updates matching rows already in the feed list. It requires processing to be on and the article to pass filtering. If several colors match, a feed-specific rule takes priority over a Global rule. Within each scope, RSSrch checks Actions, then Score concepts, then Include conditions and displays the first matching color. Changing the color does not send an alert or a Discord post for an old item.

## Choose and manage a sound

Enable **Play sound**, select a sound, and drag **Sound volume** or type a whole percentage from 0 to 100. Click **Preview** to hear the level, then save the rule. Each action has its own volume, even when two actions use the same file. The default is 100%. At 0%, other effects on the same action can still run. **Import sound…** copies your file into `rssrch/custom/Sounds`. It then appears in the picker for other actions. The file picker accepts WAV, MP3, Ogg (including Opus), FLAC, M4A and AAC. You can also place a supported audio file directly in **Sounds** and reopen the picker. The bundled choices include **Soft chime**, **Keys arrival.mp3**, and **Piano arrival.mp3**.

![Play sound with Soft chime selected and the per-action volume set to 70%.](<assets/images/RSSrch 1.2.2 - Sound volume.png>)

To remove a sound from the library, select it and click **Delete…**, then confirm the filename. A rule pointing to a missing sound stays silent until you replace the file or select another sound. An update restores missing bundled sounds. You can also use **Settings → RSSrch → Feed View → Restore default sounds**.

## Discord message templates

Follow [[Send to Discord]] to connect a destination, choose a preset, and test the current layout with a sample or a real feed article.

If a feed repeats the citation or authors inside its abstract, turn on [[Send to Discord#Clean the abstract or summary|Clean abstract and summary like the reader]] for that Discord action.

### Shortcut reference

See [[Template Field Guide#Article and rule fields|Article and rule fields]] for all 35 placeholders with examples. The guide also shows how to keep the full title and shorten a long abstract.
