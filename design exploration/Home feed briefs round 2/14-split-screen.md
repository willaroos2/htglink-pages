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
