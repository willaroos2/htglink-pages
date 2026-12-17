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
