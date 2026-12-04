---
title: Feed and Folder Appearance
updated: 2026-12-04
description: Choose feed and folder icons, set independent name colors, and share a folder’s appearance with its child feeds.
tags:
  - feeds
  - feed-folders
  - rssrch
---

Right-click a subscription or folder in **Feeds** and choose **Color and icon…**, or click the color swatch beside its name in the dashboard. To edit a subscription while viewing its folder, click its name in the folder’s feed table.

| Icon option | Appearance |
| --- | --- |
| Folder outline | A folder drawn in the selected icon color. This is the usual folder default. |
| Automatic (individual feeds) | Uses the provider artwork when available with **Show Provider Icons** enabled. Otherwise Zotero shows its feed or feed-error icon. |
| Provider icon or none (individual feeds) | Displays the feed’s available provider artwork and leaves the icon space empty when it is missing. |
| Use provider icon (folders) | The provider’s artwork. For a folder, click the icon preview to choose among its feeds. **First available** follows feed order. |
| Custom icon | A recolorable design from the icon picker. |
| Custom image | An image from RSSrch’s **Images** folder. |
| No icon | The name appears without an icon. |

To show a provider logo on one folder, open **Color and icon…** for that folder and choose **Use provider icon**. Click the icon preview, choose a feed in the folder that has a logo, then click **Save**. To use provider icons as the folder default, enable **Settings → RSSrch → Feed View → Use provider icons for folders**. A provider icon starts with its original colors. Applying an icon color adds a small underline beneath a provider logo or custom image.

## Set or share colors

Choose an icon color, paste a hex code, or pick a swatch from **Colors in use**. Enable the name color to choose it independently. Choose **Match icon color** to have the name follow changes to the icon color. Choose **Match text color** to have the icon follow the name color instead. To give them independent colors again, edit the color that was following the other. **Copy hex** copies the displayed color for reuse.

Enable **Use this theme for child feeds** on a folder for its direct child feeds to follow later theme changes. A feed that already has an individual customization keeps it. To make that feed follow its parent again, open its appearance, choose **Reset**, then **Save**. On a folder, **Reset** restores the current folder default, clears its color choices and turns off theme sharing with child feeds. Click **Save** to apply the reset or **Cancel** to discard it.

![Folder appearance with Use this theme for child feeds selected.](<assets/images/RSSrch 1.2.2 - Folder theme sharing.png>)

## Import artwork

In the icon or image picker, browse for a file and click **Save** to apply it. A browsed SVG goes into **Icons** and can be recolored. A browsed PNG, JPEG, GIF, WebP, AVIF, BMP or ICO goes into **Images**. For your own designs, **Copy icon specification** gives the drawing dimensions and stroke guidance. Use a transparent background and fit the drawing to its edges so it stays recognizable at sidebar size. A 64 × 64 RGBA PNG works well for original-color artwork.

Under **Settings → RSSrch → Feed View → Open custom folder**, the **Images** and **Icons** directories hold selectable artwork. You can import through the appearance editor or place supported files in the appropriate directory. To delete a library file, choose **Custom icon** or **Custom image**, select its thumbnail, click **Delete…**, and confirm the filename. Feeds and folders that already use the artwork keep their saved copy. Missing bundled artwork returns on update or reinstall. To bring it back sooner, use **Restore default images** or **Restore default icons**.
