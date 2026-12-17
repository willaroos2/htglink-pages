# Brief 4: Start From the Goal

Build a static design exploration of a page called **Explore Resources**, where organizations find resources.

## Ground rules
- Work from a clean slate. Do not read, reuse or modify any existing code, styles, docs or project context.
- Create everything in a new folder, `explore-variations/4-start-from-the-goal/`, as `index.html` and `styles.css`.
- HTML and CSS only. No JavaScript, frameworks, build step or external libraries.
- Result cards are empty placeholder boxes. Do not design what is inside them. The work is structure, layout and flow.
- Desktop first (1440px), and usable at 390px.

## The story of this variation
"What change are you trying to make?" Organizations think about their mission before they think about resource formats. Community goals are the front door, and everything else follows from them.

## Layout and flow
1. Top: title, keyword search, saved searches.
2. The centerpiece is the ten community goals as large selectable tiles (multi-select). The goals this organization works on are marked. The guided-search call to action is the eleventh and twelfth tile space, so "I'm not sure" sits among the choices as an equal option.
3. Before a goal is chosen, below the tiles: recommendations as a three-column comparison ("Fits your audience", "Used by organizations like yours", "Highest rated"), a "Newly added" row, and "Browse everything".
4. Once a goal is chosen (`:has(:checked)`), the tiles compress into a horizontal goal strip, and the page becomes a focused view:
   - a narrowing row: "Which problem?" and "Who is it for?"
   - results arranged in five lanes, one per resource type, so people see what kinds of help exist for this goal. Each lane header selects the whole type and expands to its subcategories.
   - a toggle from lanes to a single sortable grid
   - recommendation filters ("For your audience", "Peers use", "Top rated", "New") as quick switches above the lanes

On mobile, goal tiles form two columns and lanes stack as expandable sections.

## Content (use exactly this, so variations compare fairly)
The viewing organization is fictional: "Riverside Community Alliance", which serves youth and families and works on Healthy eating and Mental wellbeing.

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
- A way to see what's newly added, and a way to browse everything, including without choosing a goal.
- All four filters, a way to load a saved search, and sorting.
- A prominent "Not sure what you're looking for? Get help finding it" call to action linking to `guided-search.html`. Do not build that page.

## Filter behavior
- A whole type can be selected ("All tools and materials"), or any mix of its subcategories, including across types.
- A type with only some subcategories selected must look partly selected. Use CSS `:has()`.
- Selecting a whole type makes its subcategories read as included.
- Options within a filter widen results; different filters narrow them. Make this understandable without explaining it at length.
- Applied filters appear as removable chips with a "Clear all". A chip can be a `<label>` for its checkbox.
- All four filters must also be reachable from "Browse everything" when no goal is chosen.

Use native inputs, `<details>`, the `popover` attribute and `:has()` for interaction. Controls should open, close and show selected states. Results do not need to actually filter or sort.

## Before you finish
Open the page in a browser if you can, check both widths, and check both states (no goal, goal chosen). Then tell me in a few lines what this layout does well and where it is weak.
