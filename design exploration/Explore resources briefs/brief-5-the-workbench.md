# Brief 5: The Workbench

Build a static design exploration of a page called **Explore Resources**, where organizations find resources.

## Ground rules
- Work from a clean slate. Do not read, reuse or modify any existing code, styles, docs or project context.
- Create everything in a new folder, `explore-variations/5-workbench/`, as `index.html` and `styles.css`.
- HTML and CSS only. No JavaScript, frameworks, build step or external libraries.
- Result cards are empty placeholder boxes. Do not design what is inside them. The work is structure, layout and flow.
- Desktop first (1440px), and usable at 390px.

## The story of this variation
"Finding resources is ongoing work, not a one-off search." Built for the person who comes back every few weeks to see what changed. It feels like an inbox or a research workspace: dense, quick and persistent.

## Layout and flow
A full-height, three-pane application layout. Panes scroll independently.
1. **Left, views:** one list that treats recommendations and searches as the same kind of thing.
   - Suggested: "For you" (default), "Fits your audience", "Used by organizations like yours", "Highest rated", "Newly added" (with an unread count), "Everything"
   - Saved searches, each with a "new matches" count
   - The guided-search call to action anchored at the bottom
2. **Center, results:** a dense list of empty rows, with view name, count and sort at the top. The "For you" view is a short digest grouped into the three recommendation reasons plus new items. A filter toolbar sits above the list with four dropdown buttons (Type, Goals, Audience, Problem). Type opens a two-column menu: types on the left, the chosen type's subcategories on the right.
3. **Right, preview:** an empty preview panel for the selected row, so people can check a result without losing their place.

Changing filters on a view reveals "Save this search" and "Update saved search". Switching views uses radios and `:has()`.

On mobile, views become a top selector, the preview opens over the list, and filters sit in one sheet.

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
- A prominent "Not sure what you're looking for? Get help finding it" call to action linking to `guided-search.html`. Do not build that page. It must stand out despite the dense layout, and also appear in the empty-results state.

## Filter behavior
- A whole type can be selected ("All tools and materials"), or any mix of its subcategories, including across types.
- A type with only some subcategories selected must look partly selected. Use CSS `:has()`.
- Selecting a whole type makes its subcategories read as included.
- Options within a filter widen results; different filters narrow them. Make this understandable without explaining it at length.
- Applied filters appear as removable chips with a "Clear all". A chip can be a `<label>` for its checkbox.

Use native inputs, `<details>`, the `popover` attribute and `:has()` for interaction. Controls should open, close and show selected states. Results do not need to actually filter or sort.

## Before you finish
Open the page in a browser if you can, check both widths, switch between views, and try selecting a whole type, then a partial one. Then tell me in a few lines what this layout does well and where it is weak.
