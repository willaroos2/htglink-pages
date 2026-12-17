# Brief 1: The Catalog

Build a static design exploration of a page called **Explore Resources**, where organizations find resources.

## Ground rules
- Work from a clean slate. Do not read, reuse or modify any existing code, styles, docs or project context.
- Create everything in a new folder, `explore-variations/1-catalog/`, as `index.html` and `styles.css`.
- HTML and CSS only. No JavaScript, frameworks, build step or external libraries.
- Result cards are empty placeholder boxes. Do not design what is inside them. The work is structure, layout and flow.
- Desktop first (1440px), and usable at 390px.

## The story of this variation
"Everything is here, and you're in control." A well-run library catalog for someone who likes to see the whole collection and narrow it down fast. Results and filters are the heart of the page; recommendations are a helpful first shelf, not a detour.

## Layout and flow
1. Compact header: title, a wide keyword search, and a "Saved searches" menu beside it.
2. A persistent left filter rail, open from the start. Type comes first as an expandable tree; Community goals, Intended audience and Community problem follow as collapsible groups. Each group shows its number of selections.
3. Top of the main column: one recommendation shelf with tabs for "For your audience", "Used by organizations like yours", "Highest rated" and "New". One row of cards, collapsible.
4. Directly below: "All resources", with result count, applied-filter chips, sort control, and a grid/list toggle. This should be visible without scrolling on a desktop screen.
5. The guided-search call to action sits pinned at the bottom of the filter rail and repeats as a card-sized tile within the results grid, where someone who is scrolling and stuck will meet it.

On mobile, the rail becomes a full-height filter drawer opened by a button.

## Content (use exactly this, so variations compare fairly)
The viewing organization is fictional: "Riverside Community Alliance", which serves youth and families.

**Type** (two levels):
- Tools and materials: Guides, Tools, Data, Curricula, Templates, Evidence summaries
- Training and learning: Courses, Workshops, Webinars, Coaching
- Funding: Grants, Sponsorships, In-kind support
- People and networks: Experts, Peer groups, Coalitions, Mentors
- Services: Technical assistance, Evaluation support, Translation, Facilitation

**Community goals:** Healthy eating, Active living, Mental wellbeing, Safe neighborhoods, Stable housing, Access to care, Economic opportunity, Early childhood development, Social connection, Clean environment

**Intended audience:** Youth, Families, Older adults, Immigrants and refugees, People with disabilities, Rural residents, Frontline staff

**Community problem:** Food insecurity, Social isolation, Chronic disease, Substance use, Housing instability, Transportation barriers, Unemployment, Youth disengagement

**Sort:** Recommended, Highest rated, Newest, Most used, A to Z

**Saved searches:** "Youth mental health guides", "Food access grants", "Rural family programs"

## Required on the page
- Recommendations visible before any search: fits our audience, used by similar organizations, highest rated.
- A way to see what's newly added, and a way to browse everything.
- All four filters, a way to load a saved search, and sorting.
- A prominent "Not sure what you're looking for? Get help finding it" call to action linking to `guided-search.html`. Do not build that page.

## Filter behavior
- A whole type can be selected ("All tools and materials"), or any mix of its subcategories, including across types.
- A type with only some subcategories selected must look partly selected. Use CSS `:has()`.
- Selecting a whole type makes its subcategories read as included.
- Options within a filter widen results; different filters narrow them. Make this understandable without explaining it at length.
- Applied filters appear as removable chips with a "Clear all". A chip can be a `<label>` for its checkbox.

Use native inputs, `<details>`, the `popover` attribute and `:has()` for interaction. Controls should open, close and show selected states. Results do not need to actually filter or sort.

## Before you finish
Open the page in a browser if you can, check both widths, and try selecting a whole type, then a partial one. Then tell me in a few lines what this layout does well and where it is weak.
