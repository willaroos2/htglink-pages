# Brief 7: Goals, Picks and a Filter Rail

Build a static design exploration of a page called **Explore Resources**, where organizations find resources. This page combines the strongest ideas from three earlier explorations (variations 1, 2 and 4) into one page.

## Ground rules
- Create everything in a new folder, `explore-variations/7-goals-picks-side-filters/`, as `index.html` and `styles.css`.
- You may open three earlier explorations to see the elements named below: `explore-variations/1-catalog/`, `explore-variations/2-picked-for-you/` and `explore-variations/4-start-from-the-goal/`. Do not open, reuse or modify anything else in the repo, including its code, styles, docs and project context.
- Take each element as an idea, not as markup. Redraw it so the whole page shares one set of tile shapes, card radii, button styles, type scale, spacing and colour roles. Do not copy blocks of HTML or CSS from the earlier pages. Nothing should look borrowed.
- HTML and CSS only. No JavaScript, frameworks, build step or external libraries.
- Result and recommendation cards are empty placeholder boxes. Do not design what is inside them. The work is structure, layout and flow. The goal tiles, tabs, filters and call to action are designed.
- Desktop first (1440px), and usable at 390px.
- Every filter has exactly one set of inputs on the page. Do not duplicate a filter's controls in two places, because without JavaScript the copies cannot stay in sync. Show a summary or a link instead.

## The story of this variation
"Say what you're trying to change, see what we picked, then browse everything with a full set of filters always open beside the results." Goals are the front door, the picks are a curated first shelf, and All resources is a catalog with a filter rail at its side.

## Layout and flow
The page is one scroll, in this order. Sections 1 to 3 are the same in both versions of this page.
1. **Header:** title, a wide keyword search, and a "Saved searches" menu (a `popover`) beside it.
2. **Goal tiles** (from variation 4). The ten community goals as large, multi-select tiles, filling the first screen under the header. The goals this organization works on (Healthy eating, Mental wellbeing) are marked "Your focus". The eleventh and twelfth tile spaces hold one double-width tile: "Not sure what you're looking for? Get help finding it", linking to `guided-search.html`. It is an equal choice among the goals: same height and weight as the others, set apart by treatment, not tucked away. When any goal is checked (`:has(:checked)`), the tiles compress into a slim goal strip that stays pinned under the header as the page scrolls, each chosen goal removable, with the "Not sure" option kept as a compact button. These checkboxes are the Community goals filter for everything below.
3. **Recommendations shelf** (tabs from variation 1, grid from variation 2). One shelf with CSS-only tabs: "For your audience", "Used by organizations like yours", "Highest rated" and "New". Under the tabs, one line says what the tab means (for "like yours": serving youth and families). Each tab's panel is a grid composition, not a row of equal cards: one large lead card (two columns by two rows) beside four smaller cards, on a four-column grid. The composition may vary a little from tab to tab (for example the lead on the right in one), but keep one grid system. Each panel ends with a "See all" link that jumps to All resources. The whole shelf can be collapsed (`<details>`) and is open by default. The "New" tab is the way to see what has been newly added.
4. **All resources, filters in a left rail** (from variation 1). A section heading with the result count, and at its right the sort control and a grid/list toggle. Beneath it, two columns:
   - **A left rail about 300px wide, open from the start and sticky within this section only.** The goal tiles and the recommendations shelf above stay full width. The rail has four groups. **Type** comes first, as an expandable tree: five types, each with an "All" checkbox and its subcategories, including the partly selected state. **Community goals** is not a control: it summarises the goals chosen in the tiles with a "Change goals" link that jumps up to the tiles. **Who is it for?** and **Which problem?** are collapsible groups. Each group shows its number of selections. The "Not sure what you're looking for? Get help finding it" call to action is pinned at the bottom of the rail.
   - **The main column:** the removable chips with "Clear all", then the results grid of placeholder cards, with a card-sized "Not sure what you're looking for? Get help finding it" tile after the eighth card.
5. The rail starts where All resources starts, not at the top of the page, so the goals and the picks get the full page width.
6. On mobile: the goal tiles form two columns; the tab row scrolls sideways; in each tab panel the lead card is full width with the four smaller cards in two columns below it. On mobile the rail becomes a full-height filter drawer (a `popover`) opened by a "Filters" button that shows the number of selections.

## Content (use exactly this, so variations compare fairly)
The viewing organization is fictional: "Riverside Community Alliance", which serves youth and families and works on Healthy eating and Mental wellbeing.

**Type** (two levels):
- Tools and materials: Guides, Tools, Data, Curricula, Templates, Evidence summaries
- Training and learning: Courses, Workshops, Webinars, Coaching
- Funding: Grants, Sponsorships, In-kind support
- People and networks: Experts, Peer groups, Coalitions, Mentors
- Services: Technical assistance, Evaluation support, Translation, Facilitation

**Community goals:** Healthy eating, Active living, Mental wellbeing, Safe neighborhoods, Stable housing, Access to care, Economic opportunity, Early childhood development, Social connection, Clean environment

**Intended audience** (label it "Who is it for?"): Youth, Families, Older adults, Immigrants and refugees, People with disabilities, Rural residents, Frontline staff

**Community problem** (label it "Which problem?"): Food insecurity, Social isolation, Chronic disease, Substance use, Housing instability, Transportation barriers, Unemployment, Youth disengagement

**Sort:** Recommended, Highest rated, Newest, Most used, A to Z

**Saved searches:** "Youth mental health guides", "Food access grants", "Rural family programs"

## Required on the page
- Recommendations visible before any search: fits our audience, used by similar organizations, highest rated.
- A way to see what's newly added, and a way to browse everything, including without choosing a goal.
- All four filters, a way to load a saved search, and sorting.
- A prominent "Not sure what you're looking for? Get help finding it" call to action linking to `guided-search.html`. Do not build that page.

## Filter behavior
- A whole type can be selected ("All tools and materials"), or any mix of its subcategories, including across types.
- A type with only some subcategories selected must look partly selected. Use CSS `:has()`.
- Selecting a whole type makes its subcategories read as included.
- Options within a filter widen results; different filters narrow them. Make this understandable without explaining it at length.
- Applied filters, goals included, appear as removable chips with a "Clear all". A chip can be a `<label>` for its checkbox.
- All four filters must be reachable from All resources when no goal is chosen.

Use native inputs, `<details>`, the `popover` attribute and `:has()` for interaction. Controls should open, close and show selected states. Results do not need to actually filter or sort.

## Before you finish
Open the page in a browser if you can, check both widths, and check both states (no goal, goal chosen). Select a whole type, then a partial one. Then tell me in a few lines what this layout does well and where it is weak.
