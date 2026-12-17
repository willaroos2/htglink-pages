# My Resources brief 01. Status Board

Output file: `01-status-board.html`

**Idea:** A task-management board. Status is the column, resources are cards you drag between columns.

**Layout:**
- A list switcher above the board: "All lists" (default) plus one chip per list, and "New list".
- Four columns in order: Want to use, Currently using, Completed use, Did not finish. Each has a count.
- Each card shows name, Provider, list name and a drag handle. Completed use cards without a review carry a "Feedback pending" flag and "Give feedback".
- Pending feedback cards sit at the top of Completed use, and a count above the board jumps to them.
- "My reviews" is a second tab beside "Board".

**Dragging:** Real drag and drop needs JavaScript, which is not allowed. Show it like this: (1) a clearly drawn mid-drag state in a labelled "Design review" panel below the page, with a lifted, tilted card and a highlighted drop zone; (2) working moves on the board itself: each card has a "Move to" menu of radios, the card is pre-rendered in all four columns, and `:has()` shows only the copy that matches the chosen status.

**Phone:** columns become a sideways scroll-snap row with a status jump bar on top.

**Distinct because:** progress is spatial. No list views or tables.

---

## What you are making

One standalone HTML page: **My Resources** for a **Community Partner** on "The Link", a platform where Providers publish resources and Community Partners find, use and give feedback on them. This is one of ten independent design directions for the same screen. Commit fully to the direction above. Do not drift toward a generic dashboard or borrow other layouts.

My Resources holds everything the organisation has added to its lists. The user's jobs:
1. See their lists and what is in them.
2. See and change each resource's status.
3. Open the things they are currently using.
4. See what is waiting for their feedback.
5. Reread every review they have left.

## Hard rules

1. **Start from scratch.** Do not read, open, search or copy any existing app code, components, styles, theme files, config, docs or earlier design explorations. Ignore any project instructions about React, Tailwind or the app's conventions.
2. **The only file you may read besides this brief is `design.md`, and only its HT Brand section** (the heading `## HT Brand (pending)` to the end of the file). Find that heading by searching within `design.md`, then read from there; do not read what is above it. Use its fonts, with a system fallback stack (no network fonts). Use its colours, with lighter and darker shades as needed. Spacing, radii, shadows and icons are your own decisions.
3. **Plain HTML and CSS only.** No React, JavaScript, TypeScript, Tailwind, frameworks, build step, CDN links or network requests. Use CSS-only interaction (`:target`, `:has()`, radio and checkbox inputs, `details`, `popover`). Where something cannot work that way, draw it as a static state.
4. **One self-contained file**, with all CSS in a `<style>` block inside `<head>`. Save it in `htglink-pages/design exploration/` under the file name given above. Do not edit other files. Do not commit or push.
5. **No image files.** Use inline SVG and CSS.
6. **Use only the data below.** Do not invent usage numbers, completion percentages or extra resources.

## Lists and status rules

- Lists are created and named by the user. They can be renamed and deleted. Show "New list", "Rename" and "Delete list".
- Deleting a list asks for confirmation and warns that its resources leave My Resources. Show this confirmation.
- A resource is on exactly one list, and has exactly one status: Want to use, Currently using, Completed use, Did not finish. Users cannot create statuses.
- Actions on a resource: View, change status, Move to another list, Remove from list, Give feedback.
- Moving a resource to another list resets its status to Want to use. Say so where the user moves it.
- Removing a resource or deleting a list never deletes reviews.
- **Pending feedback** means status Completed use with no review yet.

## Every page must include

- **A.** The named lists and their resources.
- **B.** Each resource's status, with a way to change it.
- **C.** Pending feedback: visible without scrolling at 1440×900 and 390×844, at least as a count, with a route to each "Give feedback".
- **D.** A fast route to the detail page of everything Currently using.
- **E.** All reviews the organisation has left, where the direction above puts them.
- **F.** A "Design review" panel at the bottom showing the empty state for a user with no lists (they must create a list before saving anything).
- **G.** Navigation: Home feed; Resources (My Resources, current; Help me find a resource; All resources); Organisations (All organisations, My Links); My Organisation's Profile. Links are `href="#"`.

Interface text uses "Community Partner", "Provider" and British spelling. No log in or account settings.

## Responsive and quality

Phone under 768px, tablet 768 to 1023px, desktop 1024px and up; reorganise for each rather than shrinking. Touch targets 44px on phone. Semantic HTML, visible focus, AA contrast, reduced motion respected, status never shown by colour alone. If you have a browser tool, check 390, 820 and 1440px and fix overflow.

## Final message

At most 100 words: what the layout does well, where it is weak, and what you assumed.

---

## Data

**Organisation:** Promotoras Unidas of Merced, a Community Partner in Merced, CA. Today is 17 December 2026.

### Lists and resources (12 resources, 3 lists)

| Resource | Provider | Type | List | Status | Status since |
|---|---|---|---|---|---|
| Spanish Health Materials Translation | Plain Words Health Studio | Expert Help › Translation | Language access | Currently using | 5 Oct |
| Spanish Interpretation for Health Events | Plain Words Health Studio | Expert Help › Interpretation | Language access | Currently using | 28 Oct |
| Language Access Community of Practice | Plain Words Health Studio | Connections & Networks › Communities of practice | Language access | Currently using | 16 Nov |
| Plain Language Checker | Plain Words Health Studio | Tools & Materials › Tools | Language access | Completed use | 9 Dec |
| Health Materials Cultural Adaptation | Plain Words Health Studio | Expert Help › Adaptation | Language access | Want to use | 1 Dec |
| Bilingual Event Flyer Templates | Plain Words Health Studio | Tools & Materials › Templates | Health fair season | Currently using | 12 Oct |
| Health Message Consultation | Rural Health Message Center | Expert Help › Consultation | Health fair season | Want to use | 7 Dec |
| Rural Health Information Needs Dataset | Rural Health Message Center | Tools & Materials › Data | Health fair season | Did not finish | 21 Oct |
| Healthy Aging Group Curriculum | Community Care Learning Institute | Tools & Materials › Curricula | Home visits and training | Completed use | 2 Dec |
| Community Health Worker Program Support | Community Care Learning Institute | Expert Help › Technical assistance | Home visits and training | Completed use | 20 Nov |
| Motivational Conversations Skills Lab | Community Care Learning Institute | Training or Coaching › Skill-building | Home visits and training | Completed use | 10 Nov |
| New Community Health Worker Mentoring | Community Care Learning Institute | Training or Coaching › Mentoring | Home visits and training | Want to use | 11 Dec |

Counts: Want to use 3, Currently using 4, Completed use 4, Did not finish 1.

**Pending feedback (3, oldest first):** Community Health Worker Program Support (27 days), Healthy Aging Group Curriculum (15 days), Plain Language Checker (8 days).

### Reviews left (6)

Ratings are out of 5. The private note is visible only to this organisation; label it "Private".

**1. Language Access Community of Practice**, 24 Nov. Experience 4. Goal: "Learn how others handle translation requests" (helpfulness 3: "Mostly discussion, with a few tools to try."). Community fit 4: "Language access is central to our work." Suggested change (Shorter or more flexible format): "Share a short summary after each meeting." Would recommend: yes, "Good place to ask questions." Private: "Meeting times clash with home visits." Provider changed it: "A short summary is now shared after every meeting."

**2. Motivational Conversations Skills Lab**, 12 Nov. Experience 4. Goal: "Improve one-to-one conversations during home visits" (4: "Promotoras are asking better questions."). Fit 4: "Practice scenarios felt realistic." Change (Translate into another language): "Offer the sessions in Spanish." Recommend: yes, "Useful practice with good coaching." Private: "Two promotoras struggled with English." Provider changed it: "Spanish-language cohort opens in February 2027."

**3. Spanish Interpretation for Health Events**, 6 Nov. Experience 5. Goal: "Run a bilingual community meeting" (5: "Everyone could take part."). Fit 4: "Some residents also needed Mixteco." Change (Translate into another language): "Offer Indigenous languages from Mexico." Recommend: yes, "The interpreter was excellent." Private: "Please keep booking details between us." Provider changed it: "Mixteco interpretation now available on request."

**4. Bilingual Event Flyer Templates**, 27 Oct. Experience 5. Goal: "Promote a farmworker health fair" (4: "Turnout was higher than last year."). Fit 4: "Images could show more field workers." Change (More local examples): "Add photos of orchard and field work." Recommend: yes, "Easy to edit on short notice." Private: "Printing cost is a strain for us." Provider changed it: "Added a photo set of orchard and field work."

**5. Rural Health Information Needs Dataset**, 21 Oct. Not used. Reason: "Not relevant to our community". No ratings.

**6. Spanish Health Materials Translation**, 9 Oct. Experience 5. Goal: "Get our clinic day flyers into clear Spanish" (5: "Families understood the details right away."). Fit 5: "It sounded the way people here speak." Change: none needed. Recommend: yes, "Fast and accurate." Private: "We may need Hmong or Punjabi help too."
