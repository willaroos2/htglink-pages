# HTG The Link: Lists and status

Basic principles and functionality for lists and status. Read with `app-fundamentals.md`. This covers Community Partners. Provider lists are not yet specified.

## Principles

- **Lists** organise resources. **Status** tracks progress with a resource. They are separate things.
- Lists contain resources only, never organisations.
- A resource is on exactly one list at a time.
- A resource cannot exist in My Resources outside a list. My Resources is everything on the organisation's lists.
- Every resource on a list has exactly one status.
- There are no user-created tags. The `tags` column in `resources.csv` describes the resource itself and is used in search filters.

## Lists

- Users create their own lists, for example when saving or moving a resource. There is no default list, so a user with no lists must create one to save anything.
- Users can rename and delete their lists.
- Removing a resource from a list removes it from My Resources.
- Moving a resource to another list resets its status to "Want to use".
- Removing a resource or deleting a list never deletes usage data or feedback (see below).

## Status

| Status | Meaning |
|---|---|
| Want to use | Saved to use later |
| Currently using | Use is in progress |
| Completed use | Use has finished |
| Did not finish | The organisation started using it but stopped before finishing |

- The four statuses are built in. Users cannot create, rename or delete them.
- Whenever a resource is added to a list, by saving or by moving, its status is set to "Want to use".
- Status changes only when the user makes it, or through the prompt in the feedback flow (see Feedback).


## My Resources

My Resources has two tabs (user decision, December 2026):

- **Resources:** everything in use, in a grid, then every list as its own card. "View all" opens a list's page, with tabs by status and each resource's progress.
- **Reviews:** Reviews still to write, then Reviews you've left. Reviews left part-way are included, marked "In progress".

"Provider made a change" shows on a review when the Provider published an update prompted by feedback after the review's date. Updates don't record which review prompted them.

**Reviews still to write** (Resources pending feedback) lists every resource with the status "Completed use" that the organisation has not yet given feedback on. Each one opens the feedback flow. Moving a resource resets its status, so it leaves this list.

## Feedback

- A user can review any resource at any time, whether or not it is on a list. Do not block reviews.
- The feedback flow asks whether the user has used the resource, unless its status is already "Completed use". This is the "used" column in `feedback.csv`.


## "Not interested"

"Not interested" on a recommendation is not a list or status action. The user selects a reason and the recommendation is removed, which helps tune future ones. It does not add the resource to a list or set any status.

## Providers

The Provider sitemap includes "My lists" and "View a list", but their behaviour is not yet specified. Do not apply anything in this file to Providers. Ask before inventing it.

## Not yet specified

Ask before inventing behaviour for:

- The list of "Not interested" reasons
