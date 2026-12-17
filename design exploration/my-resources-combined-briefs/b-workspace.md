# Combined brief B. Workspace

Folder: `b-workspace`

**Idea:** Compact and columnar. Controls sit beside content.

- **Currently using:** one slim bar divided into equal cells, each a text link with Provider and date. No images.
- **List container:** two columns inside the row. Left: name, actions, and the four status counts stacked vertically; choosing a count filters that list's resources. Right: resources as compact stacked lines.
- **Reviews still to write:** a numbered queue in one panel. The next one is expanded with its details and button; the others are single lines.
- **Review item:** a ledger entry in two columns. Left: resource, date, rating. Right: quote and answers, aligned as label and value.
- **List page tabs:** a vertical tab rail on the left, in progress order.
- **Resource row:** name with a small stepper directly beneath it, list actions in a menu on the right.

---

## What you are making

A combined **My Resources** screen for a **Community Partner** on "The Link", a platform where Providers publish resources and Community Partners find, use and give feedback on them. This is one of three variations. They share a page structure but lay out and design their components differently. Follow the component layouts above exactly. Changing only colour or corner radius is not enough.

## What you may read

In `htglink-pages/design exploration/`: `02-list-shelves.html`, `06-folders.html`, `07-action-desk.html`, `08-status-tabs.html`, `10-progress-tracks.html`. Also the HT Brand section of `design.md` (from `## HT Brand (pending)` to the end).

Read nothing else: no existing app code, no other briefs, no other variations. Ignore project instructions about React or the app's conventions. The five pages show which ideas were liked. Take the ideas, not their code, and where their layout differs from your variation, follow your variation.

## Files

Save two files in `htglink-pages/design exploration/combined/<your folder>/`: `my-resources.html` and `list.html`. Plain HTML and CSS only, all CSS in a `<style>` block in `<head>`. No JavaScript, frameworks, libraries or network requests. Each file is self-contained. Do not edit other files. Do not commit or push.

## my-resources.html

1. Navigation and page title.
2. Two tabs: **Resources** (default) and **Reviews**.

**Resources tab:**
- **Currently using** (idea from 02), linking to each detail page.
- **My lists** (from 02): one full-width container per list, stacked in rows. Never a grid of lists. Each shows its name, number of resources, all four status counts including zeros (from 06), "View list", Rename and Delete list, and its resources.
- **New list** at the end.

**Reviews tab:**
- **Reviews still to write** (from the "next to review" block in 07), at the top of this tab only, with the total count and "Give feedback". Do not show it on the Resources tab or above the tabs.
- Below it, all reviews left, newest first (from the review items in 07), none hidden.

## list.html

- One file for all three lists, using `:target`, with the first list as default. "View list" links open the right one.
- Back link, list name, count, Rename, Delete list with its confirmation.
- Tabs with counts, in this order: All (default), Want to use, Currently using, Completed use, Did not finish (idea from 08).
- Every tab lists resources as rows with a progress stepper (from 10): Want to use, Currently using, Completed use, Reviewed. "Reviewed" shows that feedback was left and is not a status. Did not finish stops partway, with a text label.
- Each row offers its next action, View, change status, Move to another list and Remove from list.
- Design the empty state for a tab with nothing in it.

CSS cannot save changes, so status, move and delete controls only need to open and show their selected state. Tabs and links must work.

## Lists and status rules

- Lists are created and named by the user. They can be renamed and deleted. Show "New list", "Rename" and "Delete list".
- Deleting a list asks for confirmation and warns that its resources leave My Resources. Show this confirmation.
- A resource is on exactly one list, and has exactly one status: Want to use, Currently using, Completed use, Did not finish. Users cannot create statuses.
- Actions on a resource: View, change status, Move to another list, Remove from list, Give feedback.
- Moving a resource to another list resets its status to Want to use. Say so where the user moves it.
- Removing a resource or deleting a list never deletes reviews.
- **Pending feedback** means status Completed use with no review yet.

## Responsive and quality

Phone under 768px, tablet 768 to 1023px, desktop 1024px and up; reorganise for each rather than shrinking. Touch targets 44px on phone. Semantic HTML, visible focus, AA contrast, reduced motion respected, status never shown by colour alone. If you have a browser tool, check 390, 820 and 1440px and fix overflow.

## Final message

At most 100 words: what this layout does well, where it is weak, and what you assumed.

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
