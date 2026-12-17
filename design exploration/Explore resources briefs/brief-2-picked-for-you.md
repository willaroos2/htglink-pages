# Brief 2: Picked for You

Build a static design exploration of a page called **Explore Resources**, where organizations find resources.

## Ground rules
- Work from a clean slate. Do not read, reuse or modify any existing code, styles, docs or project context.
- Create everything in a new folder, `explore-variations/2-picked-for-you/`, as `index.html` and `styles.css`.
- HTML and CSS only. No JavaScript, frameworks, build step or external libraries.
- Result cards are empty placeholder boxes. Do not design what is inside them. The work is structure, layout and flow.
- Desktop first (1440px), and usable at 390px.

## The story of this variation
"We know who you are, and we've done some looking for you." An edited front page for your organization. The visitor can find something worthwhile without touching a control, then move gradually from curated to open browsing.

## Layout and flow
The page is one long scroll in chapters, with no sidebar.
1. Greeting by organization name with a one-line summary of what recommendations are based on ("youth and families"), and a modest search field.
2. Chapter "Made for your audience": one large lead card with several smaller ones.
3. Chapter "Organizations like yours are using": a horizontal row, with a short line on what "like yours" means.
4. Guided-search call to action as a full-width band between chapters, at the point where the recommendations haven't hit the mark.
5. Chapter "Highest rated": a numbered ranking, visibly different from the rows above.
6. Chapter "Just added": a dated timeline grouped by week.
7. Chapter "Browse everything": opens with five large type tiles, each listing its subcategories as direct links, followed by the full results grid.

A slim sticky bar holds chapter links, "Filters", "Saved searches" and, inside Browse everything, "Sort". "Filters" opens a wide panel over the page with all four filters as columns, available from any chapter. Each recommendation chapter has a "See all" that jumps to Browse everything.

Give each chapter its own composition and rhythm. It should not look like four identical carousels stacked up.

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
