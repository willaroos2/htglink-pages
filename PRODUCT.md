# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The Link connects two kinds of organization. Accounts represent organizations, not people.

- **Community Partners**: staff at community health organizations, such as promotoras, community health workers, program directors and outreach leads. They find, use and give feedback on resources for the communities they serve. Many serve farmworkers, immigrants, older adults, rural households, Pacific Islanders and people with limited English.
- **Providers**: staff at organizations that publish resources (tools and materials, expert help, training or coaching). They manage what they post and read usage and feedback.

The prototype has three audiences:

1. **Test participants**: real staff from community health and provider organizations, who complete realistic tasks in user testing.
2. **Funders and financial partners**: they see demos and need to understand the value quickly and trust it.
3. **The HTG team**: the client. They see demos and make product decisions.

## Product Purpose

HTG The Link is a platform that connects organizations with resources. Providers publish resources, Community Partners find and use them, and feedback from use helps Providers improve what they offer.

This repository is a clickable prototype for client demos, funder demos and user testing. It will not become a production product. It succeeds when testers can complete the core loop without help, and when funders see how the platform matches organizations to what they need.

## Positioning

The distinctive mechanism is **guided matching**. "Help me find a resource" matches a Community Partner to resources by community goals, audiences and barriers. Providers fill in those fields; they are never derived from tags. A plain resource directory can be browsed or searched, but it can't match this way.

The feedback loop supports matching: use, feedback and the resource changelog keep resources accurate and improving.

## Operating Context

Core loop:

1. A Provider posts a resource.
2. A Community Partner finds it, by browsing Explore or through Help me find a resource.
3. The Community Partner saves it to a list and tracks its status: Want to use, Currently using, Completed use, Did not finish.
4. The Community Partner gives feedback.
5. The Provider reviews feedback and usage, then publishes updates.
6. Community Partners see the changes in the resource's changelog.

Demos and test sessions run on phone, tablet and desktop. A presenter switches between the Community Partner and Provider views and resets the data with the demo controls in the Profile dropdown.

## Capabilities and Constraints

- Full product rules: `claude/app-fundamentals.md` (sitemaps and definitions) and `claude/lists.md` (lists, status and feedback). Where these mark behavior as not yet specified, ask before building it.
- Interface terms: "Community Partner" and "Provider". The two account types are siloed, and each sees only its own sitemap.
- US-only content and US English spelling.
- Community goals, audiences, barriers and resource categories are fixed sets. Don't invent new values.
- Open product decisions are tracked in `TODO.md`.
- Stack and engineering rules are in `CLAUDE.md`.

## Brand Commitments

- Name: **HTG The Link** ("The Link" in running text). HT is **Healthier Together**, the organization behind the product.
- **The Healthier Together brand applies**, from the HT Style Guide (11/17/26). Its logo, typefaces, colors and asset rules are recorded in `DESIGN.md` under "HT Brand (pending)". The brand isn't applied to the app yet; applying it is a separate, approved task (see `TODO.md`).
- **Writing style:** AP Style (the HT guide links to the Purdue OWL reference).
- Other HT assets the guide lists, none of them in this repo: one-pagers (including a Spanish version, partner reach and NAC intro), Canva "HT characters" people graphics, the HT logo files, and the HT plain PowerPoint deck and theme.

## Evidence on Hand

- Seed data in `data/*.csv`: fictional US organizations, resources, feedback, usage, lists, links and guided searches. All of it is illustrative, not real.
- Placeholder organization logos in `data/logos/`.
- There are no real testimonials, outcome metrics, partner names or funding figures. Never present seed data as real-world results to funders.

## Product Principles

1. **Matching first.** Getting a Community Partner to the right resource for their goals, audiences and barriers is the center of the product.
2. **Keep the demo reliable.** Every built path works end to end and the reset is clean. Keep it simple rather than complete.
3. **Respect the silo.** Community Partners and Providers do different jobs. Never give one the other's actions.
4. **Feedback is never lost.** Removing a resource or deleting a list never deletes usage or feedback. Derived values are computed, never stored.
5. **Don't invent behavior.** Ask before building anything the specs mark as not yet specified.

## Accessibility & Inclusion

- **WCAG 2.2 AA** is required.
- Users include people with limited English proficiency and older adults. Use plain language in interface copy.
- Brand color contrast against AA is recorded in `DESIGN.md`.
