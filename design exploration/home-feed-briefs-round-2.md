# Home feed: round 2, five combination briefs

Five briefs that combine the elements the product owner liked from the first ten pages. Each is run in a fresh Claude Code session together with the shared rules (the shared block in `claude/home-feed-briefs.md`, with the output path taken from the brief). Each brief allows Claude Code to open pages 02 to 07 and 09 from round 1 and nothing else beyond the brand section of `design.md`.

## Elements liked

- All pages: dark header; updates in their own card; bold, large type; rounded buttons; yellow accents on blue.
- Option 2: update filter buttons.
- Option 3: "You asked, they changed it" box; dark waiting-for-feedback banner; layout of update content; Quick access card.
- Option 4: next resource to review visually distinct; Find something new banner.
- Option 5: large search; Picked for you cards; saved and previous search buttons; layout of update content.
- Option 7: resource cards; Discover section.
- Option 9: "Show activity from" section.

## Layouts

| # | Name | Structure | Priority order |
|---|---|---|---|
| 11 | Search-Led Stack | Single column | Search in header, waiting banner, change box and quick access, updates, discover, find-new banner |
| 12 | Action Strip | Three-card strip, then a two-pane updates card | Waiting, change box, quick access, updates with activity-from, discover |
| 13 | Loop First (Bento) | Bento | Change box hero, waiting card, search and banner band, picked for you, updates and quick access |
| 14 | Split Screen | Sticky dark left panel, scrolling right | Waiting and quick access fixed left; search, change box, updates, discover scroll right |
| 15 | Network Columns | Three columns under a full-width search | Activity-from and quick access left; change box and updates centre; waiting and find-new right |

---

# Brief 11: Search-Led Stack

Build one standalone HTML and CSS page for the Community Partner Home feed. It combines elements the product owner liked across the first ten explorations into a new layout.

**Rules, prototype data, the five required things (A to E), responsive sizes, quality bar and final message:** follow `00-shared-rules.md`, supplied with this brief. Output file: `design-explorations/home/11-search-led-stack.html`.

## Exception to rules 1 and 4

You may open the earlier explorations `design-explorations/home/02-*.html` to `07-*.html`, and `09-*.html`, to see the elements listed below. Nothing else in the repo may be opened except the brand section of `design.md`, as before. The option numbers come from the product owner. If an element is not on the option named, look for it on the other pages by what it is.

## Harmonise, do not paste

Take each element as an idea and a character, not as markup. Redraw it with this page's one set of radii, button shapes, type scale, spacing and colour roles, so nothing looks borrowed. Where two elements do the same job, merge them or give them clearly different roles. Do not copy blocks of markup or CSS from the earlier pages.

## Visual language (this whole set)

Dark header at the top of the page. Updates inside their own card. Bold, large type. Rounded buttons. Yellow accents on blue, if the brand colours allow it. Use yellow sparingly so it marks what matters (for example the next resource to review and "New").

## Elements this page uses

- **Large search** (option 5): The big goal-led search field.
- **Saved and previous search buttons** (option 5): The buttons under the search for saved and previous searches or goals. Judge their design from the page.
- **Dark "resources waiting for feedback" banner** (option 3): The dark banner with the pending count and names.
- **Next resource to review, visually distinct** (option 4): The first pending resource looks clearly different from the rest.
- **"You asked, they changed it" box** (option 3): The box that sets the user's own suggestion beside the Provider's change.
- **Quick access card** (option 3): The card of resources the user is Currently using.
- **Updates in their own card** (options 3 and 5): Feed items sit inside a raised card, never flat on the page background.
- **Update filter buttons** (option 2): The row of buttons that filters the feed by type.
- **Layout of the update content** (options 3 and 5): How each update item is arranged inside the card: where the organisation, headline, detail and action sit.
- **"Picked for you" cards** (option 5): Recommendation cards with the reason line.
- **Resource cards** (option 7): The resource card design.
- **Discover section** (option 7): The section that presents things to find.
- **"Find something new" banner** (option 4): The banner that leads to Help me find a resource.

## Left out or demoted on this page

**Show activity from** is left out. **Saved and previous search buttons** are kept but small. Nothing else is left out, but the order below sets the priority.

## Direction: Search-Led Stack

**Layout:** a single wide column, stacked, with the content in this order. The order is the point of this page.

1. **Dark header with the search inside it.** The header band holds the wordmark and navigation, and directly beneath them, still on dark, the large search with its saved and previous search buttons. The search is the first thing the eye lands on.
2. **Dark waiting-for-feedback banner**, joined to the header band so the two read as one dark mass, separated by a thin yellow rule or a change of tone. Inside: the count, then the three resources. The oldest (Community Health Worker Program Support) is the distinct "next to review" card, bigger and edged in yellow. The other two are compact rows. Each has "Give feedback".
3. **A two-up row:** the "You asked, they changed it" box (about two thirds) and the Quick access card (about one third).
4. **Updates card** with the filter buttons across the top and the updates laid out as in options 3 and 5.
5. **Discover:** resource cards for the three recommended resources, with the reason line, Save and Not interested.
6. **Find something new banner** as the closing band of the page, leading to Help me find a resource.

**Arrival attention:** a continuous dark band at the top, with the search and the pending banner as one unit. Yellow appears only on the next review and on "New".

**By size:** on phone the search becomes one row with its buttons scrolling sideways, and the count and the next-to-review card must still show without scrolling. The two-up row stacks (change box, then quick access). Navigation is a compact dark header with a menu button, plus a bottom tab bar.


---

# Brief 12: Action Strip

Build one standalone HTML and CSS page for the Community Partner Home feed. It combines elements the product owner liked across the first ten explorations into a new layout.

**Rules, prototype data, the five required things (A to E), responsive sizes, quality bar and final message:** follow `00-shared-rules.md`, supplied with this brief. Output file: `design-explorations/home/12-action-strip.html`.

## Exception to rules 1 and 4

You may open the earlier explorations `design-explorations/home/02-*.html` to `07-*.html`, and `09-*.html`, to see the elements listed below. Nothing else in the repo may be opened except the brand section of `design.md`, as before. The option numbers come from the product owner. If an element is not on the option named, look for it on the other pages by what it is.

## Harmonise, do not paste

Take each element as an idea and a character, not as markup. Redraw it with this page's one set of radii, button shapes, type scale, spacing and colour roles, so nothing looks borrowed. Where two elements do the same job, merge them or give them clearly different roles. Do not copy blocks of markup or CSS from the earlier pages.

## Visual language (this whole set)

Dark header at the top of the page. Updates inside their own card. Bold, large type. Rounded buttons. Yellow accents on blue, if the brand colours allow it. Use yellow sparingly so it marks what matters (for example the next resource to review and "New").

## Elements this page uses

- **Dark "resources waiting for feedback" banner** (option 3): The dark banner with the pending count and names.
- **Next resource to review, visually distinct** (option 4): The first pending resource looks clearly different from the rest.
- **"You asked, they changed it" box** (option 3): The box that sets the user's own suggestion beside the Provider's change.
- **Quick access card** (option 3): The card of resources the user is Currently using.
- **Updates in their own card** (options 3 and 5): Feed items sit inside a raised card, never flat on the page background.
- **Update filter buttons** (option 2): The row of buttons that filters the feed by type.
- **"Show activity from" section** (option 9): The control that narrows the feed to one linked organisation.
- **Layout of the update content** (options 3 and 5): How each update item is arranged inside the card: where the organisation, headline, detail and action sit.
- **Resource cards** (option 7): The resource card design.
- **"Picked for you" cards** (option 5): Recommendation cards with the reason line.
- **Discover section** (option 7): The section that presents things to find.
- **"Find something new" banner** (option 4): The banner that leads to Help me find a resource.

## Left out or demoted on this page

**Large search** and **saved and previous search buttons** are left out. Finding something new is carried by the Find something new banner and the Discover section instead.

## Direction: Action Strip

**Layout:** the page opens with a strip of three equal-height cards, then one large updates card, then discovery.

1. **Slim dark header** (wordmark and navigation only), then a one-line greeting in bold, large type for the organisation.
2. **Action strip, three cards in a row:**
   - the dark waiting-for-feedback card, the heaviest of the three, with the next resource to review distinct and the other two as compact rows;
   - the "You asked, they changed it" box;
   - the Quick access card.
   Equal height and equal width keep the three on the same level, so the dark card wins by colour alone.
3. **Updates card, full width, with two panes inside it.** The narrow left pane is the "Show activity from" list (All, then the four linked organisations with new-count badges), which narrows the stream. At the top of the wide right pane sit the filter buttons, then the stream, laid out as in options 3 and 5.
4. **Discover:** a row of resource cards with the reason line, Save and Not interested.
5. **Find something new banner** as the last band of the page.

**Arrival attention:** the three-card strip is a single glance of "what needs me, what I gained, what I'm using". Only the dark card is dark.

**By size:** on desktop the strip is three across. On tablet the dark card spans the full width and the other two sit side by side beneath it. On phone it is a stack with the dark card first. The "Show activity from" pane becomes a row of sideways-scrolling buttons above the stream on tablet and phone.

**Navigation:** dark top bar with text links on desktop and tablet; dark header with a menu button on phone, plus a bottom tab bar.


---

# Brief 13: Loop First (Bento)

Build one standalone HTML and CSS page for the Community Partner Home feed. It combines elements the product owner liked across the first ten explorations into a new layout.

**Rules, prototype data, the five required things (A to E), responsive sizes, quality bar and final message:** follow `00-shared-rules.md`, supplied with this brief. Output file: `design-explorations/home/13-loop-first-bento.html`.

## Exception to rules 1 and 4

You may open the earlier explorations `design-explorations/home/02-*.html` to `07-*.html`, and `09-*.html`, to see the elements listed below. Nothing else in the repo may be opened except the brand section of `design.md`, as before. The option numbers come from the product owner. If an element is not on the option named, look for it on the other pages by what it is.

## Harmonise, do not paste

Take each element as an idea and a character, not as markup. Redraw it with this page's one set of radii, button shapes, type scale, spacing and colour roles, so nothing looks borrowed. Where two elements do the same job, merge them or give them clearly different roles. Do not copy blocks of markup or CSS from the earlier pages.

## Visual language (this whole set)

Dark header at the top of the page. Updates inside their own card. Bold, large type. Rounded buttons. Yellow accents on blue, if the brand colours allow it. Use yellow sparingly so it marks what matters (for example the next resource to review and "New").

## Elements this page uses

- **"You asked, they changed it" box** (option 3): The box that sets the user's own suggestion beside the Provider's change.
- **Dark "resources waiting for feedback" banner** (option 3): The dark banner with the pending count and names.
- **Next resource to review, visually distinct** (option 4): The first pending resource looks clearly different from the rest.
- **"Find something new" banner** (option 4): The banner that leads to Help me find a resource.
- **Large search** (option 5): The big goal-led search field.
- **Saved and previous search buttons** (option 5): The buttons under the search for saved and previous searches or goals. Judge their design from the page.
- **"Picked for you" cards** (option 5): Recommendation cards with the reason line.
- **Resource cards** (option 7): The resource card design.
- **Updates in their own card** (options 3 and 5): Feed items sit inside a raised card, never flat on the page background.
- **Update filter buttons** (option 2): The row of buttons that filters the feed by type.
- **Layout of the update content** (options 3 and 5): How each update item is arranged inside the card: where the organisation, headline, detail and action sit.
- **Quick access card** (option 3): The card of resources the user is Currently using.

## Left out or demoted on this page

**Show activity from** and a separate **Discover section** are left out. Discovery is carried by the combined search-and-banner band and the Picked for you cards.

## Direction: Loop First (Bento)

**Layout:** a bento composition that puts the reward before the ask, with the biggest type on the page in the first block.

1. **Dark header.**
2. **Hero row:** on the left, about two thirds wide, the "You asked, they changed it" box scaled up as the hero of the page, with the largest type in the set, the user's quote on one side and the changelog entry on the other, in yellow on blue. On the right, about one third wide, the dark waiting-for-feedback card with the next resource to review distinct and the other two beneath it as compact rows.
3. **One full-width band that does two jobs:** the Find something new banner and the large search, with the saved and previous search buttons. They are one object, not a banner stacked on a search field.
4. **Picked for you:** three resource cards in a row, with the reason line, Save and Not interested.
5. **Lower row:** the updates card with filter buttons at about two thirds, and beside it a sticky Quick access card at about one third.

**Arrival attention:** the user sees a result of their own feedback first, then the dark card asking for more of it. The scale difference between the hero box and everything else does the work.

**By size:** on tablet the hero row stays two columns and the lower row stacks. On phone the order is: change box, dark card, Quick access card, search band, Picked for you (swipeable), updates card.

**Navigation:** dark top bar with text links on desktop and tablet; dark header with a menu button on phone, plus a bottom tab bar.


---

# Brief 14: Split Screen

Build one standalone HTML and CSS page for the Community Partner Home feed. It combines elements the product owner liked across the first ten explorations into a new layout.

**Rules, prototype data, the five required things (A to E), responsive sizes, quality bar and final message:** follow `00-shared-rules.md`, supplied with this brief. Output file: `design-explorations/home/14-split-screen.html`.

## Exception to rules 1 and 4

You may open the earlier explorations `design-explorations/home/02-*.html` to `07-*.html`, and `09-*.html`, to see the elements listed below. Nothing else in the repo may be opened except the brand section of `design.md`, as before. The option numbers come from the product owner. If an element is not on the option named, look for it on the other pages by what it is.

## Harmonise, do not paste

Take each element as an idea and a character, not as markup. Redraw it with this page's one set of radii, button shapes, type scale, spacing and colour roles, so nothing looks borrowed. Where two elements do the same job, merge them or give them clearly different roles. Do not copy blocks of markup or CSS from the earlier pages.

## Visual language (this whole set)

Dark header at the top of the page. Updates inside their own card. Bold, large type. Rounded buttons. Yellow accents on blue, if the brand colours allow it. Use yellow sparingly so it marks what matters (for example the next resource to review and "New").

## Elements this page uses

- **Dark "resources waiting for feedback" banner** (option 3): The dark banner with the pending count and names.
- **Next resource to review, visually distinct** (option 4): The first pending resource looks clearly different from the rest.
- **Quick access card** (option 3): The card of resources the user is Currently using.
- **Large search** (option 5): The big goal-led search field.
- **Saved and previous search buttons** (option 5): The buttons under the search for saved and previous searches or goals. Judge their design from the page.
- **"You asked, they changed it" box** (option 3): The box that sets the user's own suggestion beside the Provider's change.
- **Updates in their own card** (options 3 and 5): Feed items sit inside a raised card, never flat on the page background.
- **Update filter buttons** (option 2): The row of buttons that filters the feed by type.
- **Layout of the update content** (options 3 and 5): How each update item is arranged inside the card: where the organisation, headline, detail and action sit.
- **"Show activity from" section** (option 9): The control that narrows the feed to one linked organisation.
- **Discover section** (option 7): The section that presents things to find.
- **Resource cards** (option 7): The resource card design.

## Left out or demoted on this page

The **Find something new banner** and a separate **Picked for you** section are left out. The large search and the Discover section carry finding new things.

## Direction: Split Screen

**Layout (desktop, 1024px and up):** two zones side by side under one dark header. The left zone is always in view while the right zone scrolls.

- **Left zone, a dark panel about 380px wide, sticky and full height,** hanging from the header so the header and panel read as one dark L shape. It holds the waiting-for-feedback content (count, then the resources, with the next one to review large and distinct and the other two compact, each with "Give feedback"), then the Quick access card, drawn as a light card on the dark panel.
- **Right zone, light, scrolling**, in this order:
  1. the large search with its saved and previous search buttons;
  2. the "You asked, they changed it" box;
  3. the updates card, with the filter buttons and, directly under them, "Show activity from" as a row of organisation buttons;
  4. Discover: resource cards for the three recommendations with the reason line, Save and Not interested.

**Arrival attention:** the left panel is the permanent "what needs me" shelf. The user can search, read and discover on the right while the pending list stays in view.

**By size:** on tablet the left zone becomes a horizontal dark band at the top (the next resource large, the other two beside it) with the Quick access card as a row beneath it, then the right zone runs full width. On phone the dark band is the first section; Quick access follows as a sideways-scrolling row of compact cards, then the rest in the order above.

**Navigation:** dark top bar with text links on desktop and tablet; dark header with a menu button on phone, plus a bottom tab bar.


---

# Brief 15: Network Columns

Build one standalone HTML and CSS page for the Community Partner Home feed. It combines elements the product owner liked across the first ten explorations into a new layout.

**Rules, prototype data, the five required things (A to E), responsive sizes, quality bar and final message:** follow `00-shared-rules.md`, supplied with this brief. Output file: `design-explorations/home/15-network-columns.html`.

## Exception to rules 1 and 4

You may open the earlier explorations `design-explorations/home/02-*.html` to `07-*.html`, and `09-*.html`, to see the elements listed below. Nothing else in the repo may be opened except the brand section of `design.md`, as before. The option numbers come from the product owner. If an element is not on the option named, look for it on the other pages by what it is.

## Harmonise, do not paste

Take each element as an idea and a character, not as markup. Redraw it with this page's one set of radii, button shapes, type scale, spacing and colour roles, so nothing looks borrowed. Where two elements do the same job, merge them or give them clearly different roles. Do not copy blocks of markup or CSS from the earlier pages.

## Visual language (this whole set)

Dark header at the top of the page. Updates inside their own card. Bold, large type. Rounded buttons. Yellow accents on blue, if the brand colours allow it. Use yellow sparingly so it marks what matters (for example the next resource to review and "New").

## Elements this page uses

- **Large search** (option 5): The big goal-led search field.
- **Saved and previous search buttons** (option 5): The buttons under the search for saved and previous searches or goals. Judge their design from the page.
- **"Show activity from" section** (option 9): The control that narrows the feed to one linked organisation.
- **Quick access card** (option 3): The card of resources the user is Currently using.
- **"You asked, they changed it" box** (option 3): The box that sets the user's own suggestion beside the Provider's change.
- **Updates in their own card** (options 3 and 5): Feed items sit inside a raised card, never flat on the page background.
- **Update filter buttons** (option 2): The row of buttons that filters the feed by type.
- **Layout of the update content** (options 3 and 5): How each update item is arranged inside the card: where the organisation, headline, detail and action sit.
- **Dark "resources waiting for feedback" banner** (option 3): The dark banner with the pending count and names.
- **Next resource to review, visually distinct** (option 4): The first pending resource looks clearly different from the rest.
- **"Find something new" banner** (option 4): The banner that leads to Help me find a resource.
- **Resource cards** (option 7): The resource card design.

## Left out or demoted on this page

A separate **Picked for you** section and **Discover section** are left out. A single recommended resource card inside the Find something new banner carries that job.

## Direction: Network Columns

**Layout (desktop, 1024px and up):** three columns under a dark header, with a full-width search above them.

1. **Dark header**, then the **large search** across the full width with the saved and previous search buttons beneath it.
2. **Left column, about 260px:** "Show activity from" as a vertical list (All, then the four linked organisations with new-count badges and an obvious selected state), and beneath it the Quick access card. This list controls the updates in the centre column.
3. **Centre column, the widest:** the "You asked, they changed it" box as the lead, then the updates card with the filter buttons and the update layout from options 3 and 5.
4. **Right column, about 320px:** the dark waiting-for-feedback card at the top (the next resource to review distinct, the other two compact), then the Find something new banner containing one recommended resource card (Chronic Condition Expert Referrals) with the reason line, Save and Not interested.

**Arrival attention:** an organisation-centred page. The linked organisations and the activity they produced take the middle of the screen, with the user's to-do and discovery framed to the sides.

**By size:** on tablet there are two columns (centre and right) with "Show activity from" turned into a row of buttons above the updates card, and Quick access moved into the right column under the dark card. On phone it is one column in this order: dark card, change box, Quick access, search, "Show activity from" as a sideways-scrolling row, updates card, find something new banner.

**Navigation:** dark top bar with text links on desktop and tablet; dark header with a menu button on phone, plus a bottom tab bar.


---
