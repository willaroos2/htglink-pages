# HTG The Link: App fundamentals

Read this before planning or building any part of the app. It covers structure and ground rules only. Feature details are specified separately.

## What the app is

The Link is a platform that connects organisations with resources. One type of organisation publishes resources, and the other finds and uses them. Feedback from use helps publishers improve what they offer.

The core loop:

1. A Provider posts a resource.
2. A Community Partner finds it, by browsing or through "Help me find a resource".
3. The Community Partner uses it, and its status is tracked.
4. The Community Partner gives feedback.
5. The Provider reviews feedback and usage, then publishes updates.
6. Community Partners see what changed in the resource's changelog.

## User types

| User type | Role | Seed data |
|---|---|---|
| Community Partner | Finds, uses and gives feedback on resources | `community-partners.csv` |
| Provider | Publishes and manages resources | `providers.csv` |

- Use "Community Partner" and "Provider" in all interface text.
- Accounts represent organisations.
- The two user types are siloed. Each can only do what is listed in its own sitemap below. Do not copy a page or action from one type to the other.

## Sitemap: Community Partner

- Home feed
- Resources
  - My Resources
    - See all lists → View a list (resources grouped by status)
    - See resources by status (Want to use, Currently using, Completed use, Did not finish)
    - Resources pending feedback → Feedback flow
  - Help me find a resource (dedicated search screen)
  - All resources
    - View a resource
      - All feedback
      - Give feedback
      - Changelog
- Organisations
  - All organisations
    - Community Partners → View an organisation
    - Providers → View an organisation
  - My Links
- My Organisation's Profile
  - Details → Edit
  - Resources used

## Sitemap: Provider

- Home feed
- Resources
  - Published resources
    - View a resource
      - Details → Edit details
      - All feedback → Feedback page
      - Usage and stats
      - Updates (from feedback received, plus the Provider's own updates)
  - Post a resource → Resource details
  - My lists → View a list (behaviour not yet specified)
- Organisations
  - All organisations
    - Community Partners → View an organisation
    - Providers → View an organisation
  - My Links
- My Organisation's Profile
  - Details → Edit
  - Resources posted

## Definitions

- **My Links:** organisations the user has connected ("linked") with on the platform. List and status behaviour is in `lists.md`. 
- **Lists:** user-created groups of resources, never organisations. For Community Partners, a resource is on exactly one list.
- **Community goal:** what a resource helps an organisation achieve, from a set list. Each resource has one or two. Explore can filter by them.
- **Status:** one of four built-in values showing a Community Partner's progress with a resource: Want to use, Currently using, Completed use, Did not finish.

