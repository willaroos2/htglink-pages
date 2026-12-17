# Home feed: 10 design direction briefs (Community Partner)

Ten briefs for Claude Code, each producing one standalone HTML/CSS variation of the Community Partner Home feed, built from scratch with no reference to the existing React code. Each brief is directions block + shared block. Run each in a fresh Claude Code session so the variations stay independent. Replace `{{FILE}}` in the shared block (the file name is `NN-slug.html`, shown with each direction).

## Directions

### 01. The To-Do Queue

Output file: `design-explorations/home/01-todo-queue.html`

**Hero:** Resources pending feedback, treated as a task queue.

**Arrival attention:** A full-width band in the brand palette's strongest accent colour says "3 resources are waiting for your feedback" and names the oldest ("Community Health Worker Program Support, waiting 25 days"). The same count appears as a badge on the Resources nav item and in the page title area. Nothing else on the screen competes with the band.

**Layout and hierarchy:**
1. The queue: three rows, oldest first. Each row is a `details` element. Collapsed it shows resource name, Provider, list name and "Marked Completed use 20 Nov". Expanded it adds the resource's goal and two actions: "Give feedback" (primary) and "Change status" (secondary). The first row is open by default.
2. Activity feed, single column, below the queue.
3. Quick access ("Currently using", four compact rows) as a narrow right column on desktop, below the feed on tablet and phone.
4. Find something new: one quiet card at the end of the queue ("Nothing else waiting? Find something new") plus one recommendation.

**Navigation:** top bar on desktop and tablet; bottom tab bar with four items on phone.

**Also draw** a second static panel at the bottom of the page, labelled "Design review: empty state", showing the queue when nothing is pending ("You're all caught up") so the reward state can be judged.

**To keep it distinct:** it should feel like a focused checklist, not a dashboard. No tiles, no card grids.

### 02. Since You Were Last Here

Output file: `design-explorations/home/02-since-last-visit.html`

**Hero:** The activity feed, organised around the moment the user last visited.

**Arrival attention:** A sticky summary strip at the top of the feed reads "5 new since Wed 9 Dec" with four type chips and counts (2 Provider responses, 1 feedback received, 1 resource update, 1 from linked organisations). The chips work as CSS-only radio filters. New items carry a "New" label and a thick accent rule on the left edge. A divider line labelled "You were last here on 9 Dec" separates new from read items.

**Layout and hierarchy:**
1. Feed, centre column, new items first, then the divider, then read items.
2. A sticky right rail: "Waiting for your feedback" (3 items, with Give feedback) at the top, then "Using now", then a small "Find something new" card.
3. The rail is calm and secondary on desktop but must still satisfy rule A.

**Navigation:** persistent left sidebar on desktop, icon-only rail on tablet, bottom tab bar on phone.

**To keep it distinct:** the feed is the star and the page should read like a well-made timeline. Do not build a hero banner.

### 03. You Made a Difference

Output file: `design-explorations/home/03-you-made-a-difference.html`

**Hero:** Closing the loop. A Provider changed a resource because of this user's feedback.

**Arrival attention:** An editorial card at the very top, in a warm, positive tone. Left side: "You suggested" with the user's own words from feedback item 1 ("Add photos of orchard and field work", 27 Oct). Right side: "Plain Words Health Studio changed it", with the changelog entry (Bilingual Event Flyer Templates, v2.0 → v2.1). A small arrow or connector joins them. Actions: "See the changelog" (primary), "Open resource". Use one gentle, one-time CSS highlight animation on the card, disabled under reduced motion. Two more responses (Spanish Interpretation for Health Events, Language Access Community of Practice) sit beside or below as a compact "Also responded to you" list, with Motivational Conversations Skills Lab behind a "See all 4 responses" link.

**Layout and hierarchy:**
1. The story card.
2. Directly under it, a reciprocal band: "Your feedback is what makes changes like this happen. 3 resources are waiting for yours", with the three resource names as chips, each linking to the feedback flow.
3. Two columns: the rest of the feed (about 60%), then Quick access (Currently using) and Find something new (about 40%).


**Navigation:** centred top bar with text links on desktop and tablet; hamburger opening a full-screen menu sheet on phone.

**To keep it distinct:** big type, generous space, editorial feel. The page celebrates an outcome before it asks for anything.

### 04. Launchpad

Output file: `design-explorations/home/04-launchpad.html`

**Hero:** A grid of large destination tiles. The home screen is a hub, not a feed.

**Arrival attention:** Each tile has a big number, a label and a one-line preview. The tile with the most urgency, "3 waiting for feedback", is the largest and uses the strongest accent, and its preview names the oldest item. Other tiles use quiet surfaces. Tiles: Resources pending feedback (3); Currently using (4); Updates since 9 Dec (5); Responses to your feedback (4, 2 new); My Links (4 organisations, 3 with new activity); Help me find a resource (a wide tile containing the prompt and a goal chip or two); All resources; All organisations; My Organisation's Profile.

**Layout and hierarchy:**
1. Bento grid with tiles of different sizes. Pending feedback is largest, then Currently using, then Help me find.
2. The feed is deliberately small: a "Latest" panel showing five one-line items, with the rest behind a "Show all activity" `details`. All four feed item types appear in those five lines.
3. Recommendations appear inside the Help me find tile, one at a time, with Save and Not interested.


**Navigation:** a narrow icon rail on the left on desktop and tablet, with labels revealed on hover or focus (CSS only). On phone, a top app bar with a Menu button opening a full-screen list of all destinations. Given the tiles do most of the navigating, the rail is minimal.

**To keep it distinct:** no long scrolling feed. The page works like a phone home screen for the platform.

### 05. Start With a Goal

Output file: `design-explorations/home/05-start-with-a-goal.html`

**Hero:** A goal-led prompt for finding something new ("Help me find a resource").

**Arrival attention:** A large, friendly question in the centre of the first screen: "What would you like to get done next?" with a big text field (non-functional) and a Search button. Beneath it, six tappable goal chips taken from the goal phrases in the data. The page feels like a search home page. Directly beneath the field sits a slim but unmissable bar: "3 resources are waiting for your feedback: Community Health Worker Program Support, Healthy Aging Group Curriculum, Plain Language Checker", each name linking to the feedback flow.

**Layout and hierarchy:**
1. Prompt and goal chips.
2. Pending-feedback bar.
3. "Picked for you": the three recommended resources as cards with the reason line, Save, and Not interested.
4. "Pick up where you left off": the four Currently using resources as a single compact row of chips.
5. "What's new": a calm single-column feed, narrow, centred.


**Navigation:** minimal top bar with just the wordmark and one "Menu" button. Menu opens a full-screen directory of every destination at all breakpoints (CSS only).

**To keep it distinct:** airy and calm, with one big question as the focal point.

### 06. Welcome-Back Overlay

Output file: `design-explorations/home/06-welcome-back-overlay.html`

**Hero:** A summary dialog shown the moment the user arrives.

**Arrival attention:** On load, a modal dialog is open over the page (CSS only; it is visible by default and dismissed with a link or button that targets the underlying page). Title: "Welcome back, Promotoras Unidas of Merced". Under it, three numbered priorities, each a link:
1. "Give feedback on 3 resources" with the three names listed.
2. "2 Providers changed resources after your feedback", naming Bilingual Event Flyer Templates and Spanish Interpretation for Health Events.
3. "3 other updates from your network".
A secondary line offers "Find something new". Primary button: "Start with feedback". Secondary button: "Take me to my home". Show a "Replay welcome" link in the page footer that brings the dialog back.

**Underneath (the dismissed state):** a deliberately calm home. A slim, persistent pending-feedback card (rule A applies to this page too, not only to the dialog), a single-column feed, a "Using now" chip row, and a small find-something-new card with one recommendation.

**Navigation:** top bar with grouped dropdowns (Resources, Organisations) built with `details`/`summary` on desktop and tablet; hamburger with accordion groups on phone.

**To keep it distinct:** the arrival moment is an interruption with a clear priority order. The page behind it stays quiet.

### 07. Pick Up Where You Left Off

Output file: `design-explorations/home/07-pick-up-where-you-left-off.html`

**Hero:** Quick access to Currently using resources, presented like a streaming service's "Continue" shelf.

**Arrival attention:** The first shelf, "Continue", shows the four Currently using resources as large cards (tinted image block, name, Provider, rating). A corner ribbon reading "Updated" marks the two changed since last visit (Bilingual Event Flyer Templates and Spanish Interpretation for Health Events), with the latest changelog line under the title. Just under the greeting, a pill reads "3 waiting for your feedback" and links to the Finish up shelf. The pill is visible on phone without scrolling.

**Shelves, in order:**
1. **Continue:** the four Currently using resources.
2. **Finish up:** the three pending-feedback resources as equally large cards, each with a "Give feedback" button and "Marked Completed use 25 days ago" style text.
3. **From your network:** the feed as a vertical list, with the four item types labelled and new items flagged.
4. **Discover:** the three recommendations as cards with Save and Not interested, and a leading "Help me find a resource" card.

**Navigation:** top bar with underlined tab-style links on desktop and tablet; bottom tab bar on phone.

**To keep it distinct:** it should feel visual and browsable, with cards bigger than anywhere else in the set.

### 08. One Smart Queue

Output file: `design-explorations/home/08-smart-queue.html`

**Hero:** A single ranked stream that mixes tasks and updates, with a reading pane.

**Arrival attention:** A header summary: "3 things need you · 5 new". The first item in the stream is pre-selected and its detail is open beside the list. Ranking: to-dos first (the three pending-feedback items, oldest first), then new items by date, then read items. Each row has a type chip (To do, Response, Update, Feedback, Linked), an unread dot with a text label for "New", a one-line summary and one primary action shown inline (Give feedback, See changelog, View resource, View organisation). A "+ Find something new" button sits in the header beside the summary.

**Layout and hierarchy:**
1. Filter chips above the list (All, To do, Responses, Updates, Linked) as CSS-only radios.
2. The list.
3. The detail pane for the selected item: full context, the user's own earlier feedback where relevant, and the same actions as the row.
4. A thin strip above the list, "Using now", with four chips for Currently using resources.
5. Recommendations appear as a pinned last row of the list ("Suggested for you") with Save and Not interested.

**Navigation:** slim left sidebar on desktop; top bar on tablet; bottom tab bar on phone.

**To keep it distinct:** it should feel like a productivity tool or email client. Dense, quick, keyboard-friendly, with no cards.

### 09. Network First

Output file: `design-explorations/home/09-network-first.html`

**Hero:** Linked organisations as a "stories" row, with the feed organised around them.

**Arrival attention:** At the top, a row of four circular organisation avatars (initials) from My Links, each with an activity ring and a small count badge (3, 1, 1, 0 new). Rings for organisations with new activity use the accent colour, and the count badge makes it legible without colour. Selecting one (CSS-only radio or `:target`) filters the feed to that organisation. "All" is the default. A final "See all in My Links" chip links to My Links.

**Layout and hierarchy:**
1. The stories row.
2. Feed, grouped by organisation when one is selected and chronological under "All". Provider responses are shown as threaded replies ("Plain Words Health Studio replied to your feedback") that quote the user's own words.
3. A sticky right card on desktop: "Waiting for your feedback" (3, with Give feedback), then "Using now" (4).
4. A "Find something new" card with one recommendation (Save, Not interested) sits at the bottom of the right column.

**Navigation:** top bar on desktop and tablet in which "My Links" is its own prominent item with a count badge; bottom tab bar on phone.

**To keep it distinct:** the relationship is the organising idea, not the resource. It should feel social and human.

### 10. Your Resource Journey

Output file: `design-explorations/home/10-resource-journey.html`

**Hero:** A status pipeline that shows where every one of the user's resources stands.

**Arrival attention:** A board of four columns in order: Want to use (3), Currently using (4), Completed use (4), and Did not use (1), set apart at the end with a lighter treatment. Each column header links to "See resources by status". Each column lists its resources compactly (name and Provider). The Completed use column is the bottleneck, and it is highlighted: the three pending resources have an accent border and a "Give feedback" button each, and a flag in the column header reads "3 need feedback". The one with feedback already shared shows "Feedback shared" with a tick and a text label.

**Layout and hierarchy:**
1. The pipeline board.
2. Below it, the feed titled "What changed on your journey". Each feed item has a small chip showing which status column the affected resource is in, so the user sees where it matters (for example, items 1 and 2 are in Currently using; item 4 is in Completed use).
3. At the top of the Want to use column, a dashed "+ Find something new" card leading to Help me find a resource, with one recommendation (Save, Not interested) beneath it.
4. The Currently using column doubles as the quick access required by rule C, so no separate "Using now" strip is needed.

**Navigation:** top bar with grouped dropdowns on desktop and tablet; on phone a bottom sheet menu opened from a "Menu" button in the bottom bar.

**To keep it distinct:** it should read as a board or map of progress. The user sees the whole core loop at a glance.

---

# Shared block (appended to every direction)

## What you are making

One standalone HTML page: the **Home feed** for a **Community Partner** on "The Link", a platform where Providers publish resources and Community Partners find, use and give feedback on them. This is one of ten independent design directions for the same screen. Commit fully to the direction above. Do not drift toward a generic dashboard, and do not hedge between layouts.

The point of the screen: when a Community Partner logs in they immediately see which resources are waiting for their feedback, what has changed across their network, and a fast way into their current resources and the rest of the app. It is a departure point.

## Hard rules

1. **Start from scratch.** Do not read, open, search or copy anything from the existing app code: no files under `src/`, no components, stories, routes, stores, hooks, Tailwind or shadcn config, or package files. Do not run the app or Storybook.
2. **Brand reference: `design.md`, and only the part from the heading `## HT Brand (pending)` to the end of the file.** Ignore everything above that heading in `design.md`, and do not read any of the app's CSS, theme, token or Tailwind files. That section gives direction on **colour options and fonts only**. Use its fonts as specified, with a generic system fallback stack (no network fonts). Use any, all or only some of its colours, and invent lighter and darker shades of them as needed for surfaces, borders, text and states. Spacing, radii, shadows, iconography and tone are your own design decisions. Put the colours and fonts in CSS custom properties at the top of your file. In your final message, say if you used any colour that is not a brand colour or a lighter or darker shade of one.
3. **Plain HTML and CSS only.** No React, JSX, TypeScript, Tailwind, shadcn, Vite, npm packages, CDN links, network fonts or JavaScript. For interaction use CSS-only techniques (`:target`, `:has()`, checkbox or radio inputs, `details`/`summary`, scroll-snap). If something cannot be done that way, draw it as a static state.
4. **One self-contained file** with a `<style>` block, at `design-explorations/home/{{FILE}}`. Create the folder if needed. Do not link to, import from or edit any other file in the repo. Do not commit or push.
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

The ideation only needs to work on desktop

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
