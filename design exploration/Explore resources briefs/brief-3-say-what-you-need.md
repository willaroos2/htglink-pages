# Brief 3: Say What You Need

Build a static design exploration of a page called **Explore Resources**, where organizations find resources.

## Ground rules
- Work from a clean slate. Do not read, reuse or modify any existing code, styles, docs or project context.
- Create everything in a new folder, `explore-variations/3-say-what-you-need/`, as `index.html` and `styles.css`.
- HTML and CSS only. No JavaScript, frameworks, build step or external libraries.
- Result cards are empty placeholder boxes. Do not design what is inside them. The work is structure, layout and flow.
- Desktop first (1440px), and usable at 390px.

## The story of this variation
"Tell us what you need in your own terms." Filtering becomes completing a sentence, so people never have to learn a filter system. The page is calm, centered and typographic.

## Layout and flow
1. The hero is a large fill-in-the-blank sentence: "We're looking for **[any type]** for **[anyone]** to address **[any problem]** and advance **[any goal]**." Each blank is a button that opens a picker (`popover`). The type picker shows types with their subcategories; the others are simple multi-select lists. Filled blanks summarize their selections ("Guides, Templates +2").
2. Under the sentence: "Search by keyword instead", saved searches shown as ready-made sentences that can be loaded, and the guided-search call to action worded as the natural fallback ("Not sure how to finish the sentence? We'll help.").
3. Before anything is filled in: three starting points side by side, "Fits your audience", "Used by organizations like yours" and "Highest rated", each a short stack of cards. Each column is headed by the sentence it represents, pre-filled for this organization.
4. Then a "New this week" strip.
5. Then "Or browse everything": the full results grid with count and sort.

As soon as any blank is filled (`:has(:checked)`), the sentence shrinks into a sticky bar, the starting points step aside and results move up.

No sidebar and no conventional filter bar. On mobile, the sentence stacks as four clearly labeled lines and pickers become bottom sheets.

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
- Every selection can be removed easily, and there is a "Clear all".

Use native inputs, `<details>`, the `popover` attribute and `:has()` for interaction. Controls should open, close and show selected states. Results do not need to actually filter or sort. Without JavaScript, blank summaries can be shown by revealing a text span per checked option.

## Before you finish
Open the page in a browser if you can, check both widths, and fill in the sentence with a whole type and then a partial one. Then tell me in a few lines what this layout does well and where it is weak.
