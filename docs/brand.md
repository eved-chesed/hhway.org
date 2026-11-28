# Humble Heart — Parchment Reading Room

Master site: hhway.org (title: Humble Heart).  
This series lives at `hhway.org/humbleheartway/`.  
Account name: Humble Heart. Handle: `@humbleheartway`.

This is the production palette and type system used on the 36 Humble Heart Way graphics (the “Bent Knee / Parchment Reading Room” look). Colors and roles are taken from `/workspace/designs/humble-heart/_lib/render.py` and `_lib/README.md`. Do not invent additional brand colors.

## Palette

| Token | Hex | Role |
| --- | --- | --- |
| Parchment | `#F6EFE0` | Page and typographic-card background |
| Paper | `#FFF9F0` | Lighter paper field |
| Ink | `#2A241C` | Primary text on light grounds |
| Terracotta | `#9F5434` | Accent on light grounds (script, references). 2.77:1 on Ink — do not use this terracotta for small text on dark grounds |
| Clay (lifted) | `#C98458` | Accent on dark grounds only (5.06:1 on Ink). Use for references, the wordmark script, and similar accents on ink cards |
| Olive | `#4F5330` | Handle and supporting marks on light grounds |

## Type

| Family | Role on the graphics | Files in this bundle | Google Fonts |
| --- | --- | --- | --- |
| Spectral | Headlines, body, and verse text. “HUMBLE” in the wordmark (tracked capitals). NASB supplied words are set in upright Spectral, never italic | `brand/fonts/spectral-v15-latin-*.ttf` (300, regular, 500, 600, 700, italic, 500 italic) | [Spectral](https://fonts.google.com/specimen/Spectral) |
| Tangerine | Script accent (“Heart” in the wordmark; occasional accent word in a headline) | `brand/fonts/tangerine-v18-latin-regular.ttf`, `tangerine-v18-latin-700.ttf` | [Tangerine](https://fonts.google.com/specimen/Tangerine) |
| Outfit | Handle `@humbleheartway` and small UI labels | `brand/fonts/outfit-v15-latin-*.ttf` (300, regular, 500, 600, 700) | [Outfit](https://fonts.google.com/specimen/Outfit) |

A site can either self-host the TTFs in `brand/fonts/` or link Google Fonts:

```
https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Spectral:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500&family=Tangerine:wght@400;700&display=swap
```

### Font licenses

No license files were present in `/workspace/designs/humble-heart/_lib` (only the `.ttf` files). All three families are Google Fonts, licensed under the SIL Open Font License 1.1. Official OFL text, fetched from the upstream/Google Fonts repositories on Nov 28, 2026, is in `brand/licenses/`:

- `OFL-Spectral.txt` — Copyright 2017 The Spectral Project Authors (https://github.com/productiontype/Spectral). Source: https://github.com/google/fonts/blob/main/ofl/spectral/OFL.txt
- `OFL-Tangerine.txt` — Copyright (c) 2010, Toshi Omagari (tosche@mac.com). Source: https://github.com/google/fonts/blob/main/ofl/tangerine/OFL.txt
- `OFL-Outfit.txt` — Copyright 2021 The Outfit Project Authors (https://github.com/Outfitio/Outfit-Fonts). Source: https://github.com/Outfitio/Outfit-Fonts/blob/main/OFL.txt

The OFL allows use, study, modification, and redistribution (including on a website) provided the fonts are not sold by themselves and the reserved font names are not used for derivatives without permission. Keep these license files with the fonts if you self-host.

## Logo / wordmark

The mark used on the graphics is a wordmark, not a separate symbol: tracked Spectral “HUMBLE” plus Tangerine “Heart”, with the Outfit handle `@humbleheartway` under it. Source files (from `/workspace/designs/2026-11-16-humility-week1/brand/`):

- `brand/logo/wordmark-transparent.png` (and `.webp`) — transparent background, preferred on the site
- `brand/logo/wordmark-on-parchment.png` (and `.webp`) — on parchment
- `brand/logo/wordmark-on-ink.png` (and `.webp`) — on ink

No SVG master was in the design folders. Other exploratory wordmarks exist under `/workspace/designs/2026-11-16-humility-brand/` (four unused brand directions); they are not this production mark and were not packaged.

## Scripture notice (Lockman / NASB 2020)

Required on the site (bio or a link/resources page; not baked into the graphics or Instagram/TikTok captions). Quoted from the series outline / captions notes:

> Scripture quotations taken from the (NASB®) New American Standard Bible®, Copyright © 1960, 1971, 1977, 1995, 2020 by The Lockman Foundation. Used by permission. All rights reserved. www.Lockman.org

Source: https://www.lockman.org/permission-to-quote-copyright-trademark-information/

## Public-facing wording

Do not show series markers on the site in titles, captions, alt text, or URLs that a visitor would read as numbering of a 36-part series: no “Week N”, “Post N”, “N/36”, or “slide N of 6”. Internal `order` (1–36) is in front matter only, for previous/next navigation. The public title of the last post is “The way up is down” (the captions heading “Series finale: …” was treated as a series marker and stripped).
