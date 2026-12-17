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
