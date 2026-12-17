---
name: HTG The Link
description: Clickable prototype connecting community health organizations with resources
---

# Design System: HTG The Link

## Overview

The app currently uses the neutral shadcn theme. It isn't repeated here; these files are the source of truth:

- [src/index.css](src/index.css): theme colors, radius, font and page width.
- [src/components/ui/](src/components/ui/): the shadcn components the app uses.
- The style guide page (`npm run dev`, then `/htlink/style-guide.html`): renders the live colors, type styles, spacing and components from the code.
- [CLAUDE.md](CLAUDE.md): the layout, breakpoint and token rules.

The Healthier Together brand below is recorded but not applied yet.

## HT Brand (pending)

**Not applied.** This records the Healthier Together brand from the HT Style Guide (11/17/26, supplied as a PDF). The app keeps the neutral theme in `src/index.css` until the team approves applying it (see `TODO.md`). Once the brand is in the stylesheet, the stylesheet becomes the source of truth and this section can shrink to whatever the code can't hold, such as the logo placement and asset rules.

### Logo
The Healthier Together mark sits beside the stacked "HEALTHIER TOGETHER" wordmark. The logo files are in HT's Logos & Maps folder and aren't in this repo yet. Don't redraw or approximate the mark.

### Typefaces
- **Titles:** Futura Condensed Extra, or Poppins. Check that Futura Condensed Extra is licensed for web use before using it.
- **Subheadings:** Poppins.
- **Body:** Inter (11pt in documents).

### Colors
The style guide's listed hex values are authoritative; the PowerPoint theme's accents only approximate them.

| Color | Guide role | Normal text on #FCF2E9 | On white | Use |
|---|---|---|---|---|
| #2272A5 | Brand blue | 4.7:1 | 5.2:1 | Text and fills |
| #61AED8 | Light blue | 2.2:1 | 2.5:1 | Fills and decoration only |
| #FFB16D | Light orange | 1.6:1 | 1.8:1 | Fills and decoration only |
| #BD4143 | Brick red | 4.8:1 | 5.3:1 | Text and fills |
| #FD7764 | Coral | 2.4:1 | 2.6:1 | Fills and decoration only |
| #111111 | Near-black | 17.1:1 | 18.9:1 | Text |
| #FCF2E9 | Background (light orange) | n/a | n/a | Page background |
| #014C83 | Dark blue background | 8.1:1 | 8.9:1 | Dark sections; white text on it is 8.9:1 |

### Asset rules from the guide
- **Internal assets:** may use a white background, but use Poppins and Inter.
- **External assets:** use a #FCF2E9 background. The HT logo goes at the top left of the first page, then at the bottom right next to the page number on later pages.
