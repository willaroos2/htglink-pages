# To do

Open items that need a decision or an action from the team. Claude adds to this list; tick items off or delete them when they are done.

## Decisions needed before building features

- [x] **HT style guide.** Received (11/17/26) and recorded in `PRODUCT.md` under Brand Commitments.
- [ ] **HT logo files.** Add the logo (SVG preferred) from HT's Logos & Maps folder to the repo.
- [ ] **Apply the HT brand to the app.** Not started. Decide when to map the brand colors and fonts onto the theme tokens. Mapping them means adding Poppins and Inter (and Futura Condensed Extra, if it's licensed for web) and changing `src/index.css`, which needs approval under the token rules.
- [ ] **AP Style vs. current copy.** The HT guide asks for AP Style. Check whether existing interface copy and seed data need changes, for example in date, number and abbreviation formats.
- [ ] **Status tokens.** Approve the proposed tokens: `--status-want`, `--status-using`, `--status-completed`, `--status-not-used` (each with a `-foreground` pair), plus `--rating`. They are not added yet.


## Resource page (built from the wireframe)

- [ ] **Resource-category fields.** The wireframe says "Description and details, resource category specific fields". The categories and subcategories are set (from the example rows), but no file says which *extra fields* each category has, for example session length for Training or Coaching, or turnaround time for Expert Help. Is that what the wireframe means, and if so which fields? Until then the page shows category and subcategory only.

- [ ] **Next step for "Want to use".** The page leads with Save to list for a new resource and with Review resource once it's Currently using, Completed use or Did not finish. For Want to use (saved, not used yet) it shows the list and status with the rating stars below, and View resource is in the fit card. Should it lead with the review instead?
- [ ] **Audiences and barriers on the page.** "Is it a fit for your community?" now shows who a resource is for and what it helps with, and marks the audiences the partner serves. These weren't in the wireframe. Is that wanted?

## Organization profile


## Help me find a resource

- [ ] **Provider forms.** Resources now have `audiences` and `barriers`, which Providers fill in. Post a resource and Edit details (still placeholders) must ask for both, and Community Partner Edit details must ask for the partner's audiences.
- [ ] **"Other" in Explore.** In the flow, "Other" text matches resource tags and widens its question. Explore has one search box, so "Go to all results" carries only the first "Other" text, as a search across names, descriptions and tags. Counts can differ from the flow's when "Other" is used. Is that acceptable, or should Explore get a tag filter?
- [ ] **Audience lists for real data.** The 12 audiences and the seeded values for each resource and partner are a first pass. Check them with the team.


## Explore and Resources (split December 2026)

- [ ] **"Resources" next to "My Resources".** The nav now has both, and Explore still has a "Resources" tab beside "Organizations". Check in testing whether people mix them up; options are renaming the page (for example "All resources" or "Library") or the Explore tab.
- [ ] **Picks sit low on Explore.** Picked for you is below three tile blocks, so on phones it's a long scroll from a tile to its results. Should the tile blocks fold away, or a "See matches" bar follow the user?
- [ ] **Few matches when blocks combine.** Different blocks narrow (AND), so for example Health outcomes + Farmworkers gives 1 resource in the seed. Is that the intent, or should more seed resources cover common combinations?
- [ ] **Provider Resources.** Only Community Partners have the Resources page. Do Providers need it?

## My Network

- [ ] **How linking works.** Link and Unlink are immediate and mutual, with no request or approval step. Should a link need the other organization to accept it, and should they be told?
- [ ] **Provider My Network.** Providers get the same page and filters for now, including the Provider-only ones (what they offer). What should a Provider be looking for when it browses organizations?

## My Resources (redesigned December 2026)

- [ ] **"Provider made a change".** Updates don't say which review prompted them, so a review shows this when a feedback-prompted update came out after it. Should Providers link an update to the feedback it answers?
- [ ] **Search within a list.** The redesign drops list search and the tag filter. Check in testing whether long lists need them back.
