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
