# Brief 10: Your Resource Journey

Build a standalone HTML and CSS page for the Community Partner Home feed, following the direction below and the shared rules after it. Do not look at any existing app code.

## Direction: Your Resource Journey

**Hero:** A status pipeline that shows where every one of the user's resources stands.

**Arrival attention:** A board of four columns in order: Want to use (3), Currently using (4), Completed use (4), and Did not use (1), set apart at the end with a lighter treatment. Each column header links to "See resources by status". Each column lists its resources compactly (name and Provider). The Completed use column is the bottleneck, and it is highlighted: the three pending resources have an accent border and a "Give feedback" button each, and a flag in the column header reads "3 need feedback". The one with feedback already shared shows "Feedback shared" with a tick and a text label.

**Layout and hierarchy:**
1. The pipeline board.
2. Below it, the feed titled "What changed on your journey". Each feed item has a small chip showing which status column the affected resource is in, so the user sees where it matters (for example, items 1 and 2 are in Currently using; item 4 is in Completed use).
3. At the top of the Want to use column, a dashed "+ Find something new" card leading to Help me find a resource, with one recommendation (Save, Not interested) beneath it.
4. The Currently using column doubles as the quick access required by rule C, so no separate "Using now" strip is needed.

**Layout by size:** four columns on desktop; two by two on tablet; on phone a vertical stepper of accordions (`details`), with Completed use open by default and a summary chip, "3 waiting for feedback", above the stepper so rule A is met.

**Navigation:** top bar with grouped dropdowns on desktop and tablet; on phone a bottom sheet menu opened from a "Menu" button in the bottom bar.

**To keep it distinct:** it should read as a board or map of progress. The user sees the whole core loop at a glance.

## What you are making

One standalone HTML page: the **Home feed** for a **Community Partner** on "The Link", a platform where Providers publish resources and Community Partners find, use and give feedback on them. This is one of ten independent design directions for the same screen. Commit fully to the direction above. Do not drift toward a generic dashboard, and do not hedge between layouts.

The point of the screen: when a Community Partner logs in they immediately see which resources are waiting for their feedback, what has changed across their network, and a fast way into their current resources and the rest of the app. It is a departure point.

## Hard rules

1. **Start from scratch.** Do not read, open, search or copy anything from the existing app code: no files under `src/`, no components, stories, routes, stores, hooks, Tailwind or shadcn config, or package files. Do not run the app or Storybook.
2. **Brand reference: `design.md`, and only the part from the heading `## HT Brand (pending)` to the end of the file.** Ignore everything above that heading in `design.md`, and do not read any of the app's CSS, theme, token or Tailwind files. That section gives direction on **colour options and fonts only**. Use its fonts as specified, with a generic system fallback stack (no network fonts). Use any, all or only some of its colours, and invent lighter and darker shades of them as needed for surfaces, borders, text and states. Spacing, radii, shadows, iconography and tone are your own design decisions. Put the colours and fonts in CSS custom properties at the top of your file. In your final message, say if you used any colour that is not a brand colour or a lighter or darker shade of one.
3. **Plain HTML and CSS only.** No React, JSX, TypeScript, Tailwind, shadcn, Vite, npm packages, CDN links, network fonts or JavaScript. For interaction use CSS-only techniques (`:target`, `:has()`, checkbox or radio inputs, `details`/`summary`, scroll-snap). If something cannot be done that way, draw it as a static state.
4. **One self-contained file** with a `<style>` block, at `design-explorations/home/10-resource-journey.html`. Create the folder if needed. Do not link to, import from or edit any other file in the repo. Do not commit or push.
5. **No image files.** Use inline SVG and CSS. Organisation logos are initials in a circle. Resource images are simple tinted blocks with an icon.
6. **All content comes from "Prototype data" below.** Do not read the project CSVs. Usage data is not defined yet, so do not invent visit counts, hours used, completion percentages or similar. Counts derived from the data below are fine.
7. **Navigation must match the sitemap below.** Links are `href="#"`, but their text uses the exact sitemap names. Do not add pages. Do not add log in, account or settings UI.
8. **Interface text:** "Community Partner" and "Provider". British spelling ("organisation"). Plain, warm, direct language. The four statuses are exactly: Want to use, Currently using, Completed use, Did not use. Connected organisations are "linked" (My Links). Do not say "follow".

## Every direction must contain these five things

The direction above decides which one is the hero, how the page grabs attention on arrival, the layout, the hierarchy and the navigation. The rest are demoted, not removed.

- **A. Resources pending feedback.** Resources with status Completed use and no feedback given yet. At 390×844 and 1440×900, without scrolling, the user can see the total count and the names of at least the first one or two, each with a "Give feedback" link into the feedback flow.
- **B. Activity feed** with all four item types: updates from linked organisations; new resources and resource updates (changelog); feedback received; and Provider responses to the user's own feedback (a Provider changed a resource after something the user suggested).
- **C. Quick access** to the resources the user is Currently using.
- **D. A "find something new" prompt** leading to "Help me find a resource", plus at least one recommended resource with Save and Not interested controls. Not interested opens a reason picker that is not yet specified: show the control only, with no list of reasons.
- **E. A visible route to every top-level destination:** Resources (My Resources, Help me find a resource, All resources), Organisations (All organisations, My Links), My Organisation's Profile. Resource and organisation names in the feed link to their View pages.

## Responsive

Phone under 768px, tablet 768 to 1023px, desktop 1024px and up. Design each properly instead of shrinking: navigation, feed and cards are reorganised per breakpoint. Touch targets are at least 44px on phone. Check the page at 390, 820 and 1280px wide (screenshots if you have a browser tool) and fix overflow and clipping.

## Quality bar

Semantic landmarks. Visible focus states. AA contrast. Respect `prefers-reduced-motion`. "New" is marked with text or an icon, not colour alone. Realistic content, no lorem ipsum. Keep the CSS readable, with a short comment above each major section.

## Final message

At most 150 words: what the hero is, how it grabs attention on arrival, what you assumed, and which brand colours and fonts you used. Do not recap your steps.

---

## Prototype data

### Account

Promotoras Unidas of Merced, a Community Partner in Merced, CA. Serves farmworkers, immigrants, Spanish speakers, seniors, people with disabilities and geographically isolated households. The account is an organisation, so greet the organisation, not a person.

Today is Tuesday 15 December 2026. Last visit was Wednesday 9 December 2026. Anything dated after that is "new".

### My Links (4 linked organisations)

| Organisation | Type | New since last visit |
|---|---|---|
| Plain Words Health Studio (Sacramento, CA) | Provider | 3 |
| Community Care Learning Institute (Tulsa, OK) | Provider | 1 |
| Highlands Faith and Wellness Network (Elkins, WV) | Community Partner | 1 |
| Rural Health Message Center (Morgantown, WV) | Provider | 0 |

### My Resources (12 resources on 3 lists, one list each)

| Resource | Provider | Category › Subcategory | Rating | List | Status |
|---|---|---|---|---|---|
| Spanish Health Materials Translation | Plain Words Health Studio | Expert Help › Translation | 5 | Language access | Currently using |
| Spanish Interpretation for Health Events | Plain Words Health Studio | Expert Help › Interpretation | 5 | Language access | Currently using |
| Language Access Community of Practice | Plain Words Health Studio | Connections & Networks › Communities of practice | 4 | Language access | Currently using |
| Plain Language Checker | Plain Words Health Studio | Tools & Materials › Tools | 3 | Language access | Completed use |
| Health Materials Cultural Adaptation | Plain Words Health Studio | Expert Help › Adaptation | 2 | Language access | Want to use |
| Bilingual Event Flyer Templates | Plain Words Health Studio | Tools & Materials › Templates | 5 | Health fair season | Currently using |
| Health Message Consultation | Rural Health Message Center | Expert Help › Consultation | 4 | Health fair season | Want to use |
| Rural Health Information Needs Dataset | Rural Health Message Center | Tools & Materials › Data | none | Health fair season | Did not use |
| Healthy Aging Group Curriculum | Community Care Learning Institute | Tools & Materials › Curricula | 5 | Home visits and training | Completed use |
| Community Health Worker Program Support | Community Care Learning Institute | Expert Help › Technical assistance | 4 | Home visits and training | Completed use |
| Motivational Conversations Skills Lab | Community Care Learning Institute | Training or Coaching › Skill-building | 4 | Home visits and training | Completed use |
| New Community Health Worker Mentoring | Community Care Learning Institute | Training or Coaching › Mentoring | none | Home visits and training | Want to use |

Status counts: Want to use 3, Currently using 4, Completed use 4, Did not use 1.

### Resources pending feedback (3, oldest first)

1. **Community Health Worker Program Support**, Community Care Learning Institute. Marked Completed use 20 Nov, 25 days ago.
2. **Healthy Aging Group Curriculum**, Community Care Learning Institute. Marked Completed use 2 Dec, 13 days ago.
3. **Plain Language Checker**, Plain Words Health Studio. Marked Completed use 9 Dec, 6 days ago.

(Motivational Conversations Skills Lab is also Completed use but feedback was already given, so it is not pending. Feedback already given by this account: Spanish Health Materials Translation, Bilingual Event Flyer Templates, Spanish Interpretation for Health Events, Motivational Conversations Skills Lab, Language Access Community of Practice, and a "Did not use" note on Rural Health Information Needs Dataset.)

### Activity feed (newest first, 8 items, 5 new)

| # | Date | New | Type | Content |
|---|---|---|---|---|
| 1 | Tue 15 Dec | Yes | Provider responded to your feedback | Plain Words Health Studio changed **Bilingual Event Flyer Templates** (v2.0 → v2.1): "Added a photo set of orchard and field work." Your feedback on 27 Oct, suggested change "More local examples": "Add photos of orchard and field work." You are Currently using this. |
| 2 | Mon 14 Dec | Yes | Provider responded to your feedback | Plain Words Health Studio changed **Spanish Interpretation for Health Events** (v1.2 → v1.3): "Mixteco interpretation now available on request." Your feedback on 6 Nov, suggested change "Translate into another language": "Offer Indigenous languages from Mexico." You are Currently using this. |
| 3 | Sun 13 Dec | Yes | Feedback received | Highlands Faith and Wellness Network (linked Community Partner) shared feedback on **Bilingual Event Flyer Templates**: experience 5 out of 5, would recommend, "Easy to adapt for our church bulletin." |
| 4 | Fri 11 Dec | Yes | Resource update | Community Care Learning Institute updated **Healthy Aging Group Curriculum** (v1.3 → v1.4): "Large-print handouts added for every session." You completed this resource and feedback is still pending. |
| 5 | Thu 10 Dec | Yes | Linked organisation | Plain Words Health Studio posted a new resource, **Heat Safety for Field Workers** (Tools & Materials › Guides): "A bilingual fotonovela about spotting heat illness and staying safe in orchard and field work." |
| 6 | Tue 8 Dec | No | Provider responded to your feedback | Plain Words Health Studio changed **Language Access Community of Practice**: "A short summary is now shared after every meeting." Your feedback on 24 Nov, suggested change "Shorter or more flexible format": "Share a short summary after each meeting." |
| 7 | Mon 7 Dec | No | Linked organisation | Rural Health Message Center posted a new resource, **Winter Respiratory Season Message Pack** (Tools & Materials › Guides): "Ready-to-adapt messages and radio scripts for flu, COVID-19 and RSV season." |
| 8 | Mon 30 Nov | No | Provider responded to your feedback | Community Care Learning Institute changed **Motivational Conversations Skills Lab** (v2.0 → v2.1): "Spanish-language cohort opens in February 2027." Your feedback on 12 Nov, suggested change "Translate into another language": "Offer the sessions in Spanish." |

New items by type: 2 Provider responses, 1 feedback received, 1 resource update, 1 linked organisation. Provider responses in total: 4.

### Recommended resources (not on any list)

- **Chronic Condition Expert Referrals**, Community Care Learning Institute. Connections & Networks › Expert referrals. Goal: "Get expert answers on long-term conditions". Why: you serve seniors and people with disabilities.
- **Trusted Messenger Introductions**, Rural Health Message Center. Connections & Networks › Introductions. Goal: "Connect with trusted local leaders". Why: helps reach geographically isolated households.
- **Living Well with Diabetes Facilitator Workshop**, Community Care Learning Institute. Training or Coaching › Workshops. Rating 4. Goal: "Help people manage diabetes day to day". Why: fits your community health worker training.

### Goal phrases for the find prompt

"Make health information available in Spanish", "Increase turnout at community health events", "Support and retain new community health workers", "Connect with trusted local leaders", "Get expert answers on long-term conditions", "Learn from other community groups' outreach". Resource categories: Tools & Materials, Expert Help, Training or Coaching, Connections & Networks.

## Sitemap (Community Partner only)

- Home feed (this page)
- Resources
  - My Resources: See all lists (View a list); See resources by status (Want to use, Currently using, Completed use, Did not use); Resources pending feedback (opens the Feedback flow)
  - Help me find a resource
  - All resources: View a resource (All feedback, Give feedback, Changelog)
- Organisations
  - All organisations (Community Partners, Providers: View an organisation)
  - My Links
- My Organisation's Profile (Details, Resources used)
