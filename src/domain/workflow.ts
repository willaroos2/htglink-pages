// Every state change in the demo. Pure functions: they take DemoData and
// return new DemoData, never mutating it. Rules are from claude/lists.md.
import type {
  CommunityPartnerId,
  DemoData,
  Feedback,
  FeedbackUsed,
  List,
  ListItem,
  NotInterestedReason,
  OrganizationId,
  ResourceId,
  Status,
  UsageEvent,
} from './types'

/** Today's date in the browser's time zone, as an ISO date (YYYY-MM-DD). */
export function today(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const newId = (prefix: string) => `${prefix}-${crypto.randomUUID().slice(0, 8)}`

function usageEvent(
  communityPartnerId: CommunityPartnerId,
  resourceId: ResourceId,
  status: Status,
  source: UsageEvent['source'],
): UsageEvent {
  return {
    id: newId('ue'),
    community_partner_id: communityPartnerId,
    resource_id: resourceId,
    status,
    on: today(),
    source,
  }
}

/** Create an empty list for a Community Partner. */
export function createList(
  data: DemoData,
  communityPartnerId: CommunityPartnerId,
  name: string,
): { data: DemoData; list: List } {
  const list: List = { id: newId('lst'), community_partner_id: communityPartnerId, name: name.trim(), created_on: today() }
  return { data: { ...data, lists: [...data.lists, list] }, list }
}

/**
 * Save a resource to a list. Its status becomes "Want to use".
 * A resource is on exactly one list, so if it is already on another list it moves.
 */
export function saveToList(
  data: DemoData,
  communityPartnerId: CommunityPartnerId,
  resourceId: ResourceId,
  listId: string,
): DemoData {
  const existing = data.listItems.find(
    (i) => i.community_partner_id === communityPartnerId && i.resource_id === resourceId,
  )
  if (existing?.list_id === listId) return data

  const on = today()
  const listItems: ListItem[] = existing
    ? data.listItems.map((i) =>
        i === existing ? { ...i, list_id: listId, status: 'want_to_use', status_changed_on: on } : i,
      )
    : [
        ...data.listItems,
        {
          id: newId('li'),
          community_partner_id: communityPartnerId,
          list_id: listId,
          resource_id: resourceId,
          status: 'want_to_use',
          added_on: on,
          status_changed_on: on,
        },
      ]
  return {
    ...data,
    listItems,
    usageEvents: [...data.usageEvents, usageEvent(communityPartnerId, resourceId, 'want_to_use', 'save')],
  }
}

/** Change a saved resource's status. Does nothing if the resource is on no list. */
export function setStatus(
  data: DemoData,
  communityPartnerId: CommunityPartnerId,
  resourceId: ResourceId,
  status: Status,
  source: Exclude<UsageEvent['source'], 'save'> = 'user',
): DemoData {
  const item = data.listItems.find(
    (i) => i.community_partner_id === communityPartnerId && i.resource_id === resourceId,
  )
  if (!item || item.status === status) return data
  return {
    ...data,
    listItems: data.listItems.map((i) => (i === item ? { ...i, status, status_changed_on: today() } : i)),
    usageEvents: [...data.usageEvents, usageEvent(communityPartnerId, resourceId, status, source)],
  }
}

/** Rename one of a partner's lists. Blank names are ignored. */
export function renameList(data: DemoData, communityPartnerId: CommunityPartnerId, listId: string, name: string): DemoData {
  const trimmed = name.trim()
  if (!trimmed) return data
  return {
    ...data,
    lists: data.lists.map((l) =>
      l.id === listId && l.community_partner_id === communityPartnerId ? { ...l, name: trimmed } : l,
    ),
  }
}

/**
 * Delete a list. Its resources leave My Resources with it; their usage data and
 * feedback are kept (claude/lists.md).
 */
export function deleteList(data: DemoData, communityPartnerId: CommunityPartnerId, listId: string): DemoData {
  const list = data.lists.find((l) => l.id === listId && l.community_partner_id === communityPartnerId)
  if (!list) return data
  return {
    ...data,
    lists: data.lists.filter((l) => l !== list),
    listItems: data.listItems.filter((i) => i.list_id !== listId),
  }
}

/**
 * Undo a save (the toast after Save to list): put the resource back as it was before, on its
 * old list with its old status, or off My Resources if it wasn't saved. A list made for the save
 * (`createdListId`) is deleted too.
 */
export function undoSave(
  data: DemoData,
  communityPartnerId: CommunityPartnerId,
  resourceId: ResourceId,
  previous: ListItem | undefined,
  createdListId?: string,
): DemoData {
  const others = data.listItems.filter((i) => !(i.community_partner_id === communityPartnerId && i.resource_id === resourceId))
  const restored = { ...data, listItems: previous ? [...others, previous] : others }
  return createdListId ? deleteList(restored, communityPartnerId, createdListId) : restored
}

/** Remove a resource from its list, and so from My Resources. Usage and feedback are kept. */
export function removeFromList(
  data: DemoData,
  communityPartnerId: CommunityPartnerId,
  resourceId: ResourceId,
): DemoData {
  return {
    ...data,
    listItems: data.listItems.filter(
      (i) => !(i.community_partner_id === communityPartnerId && i.resource_id === resourceId),
    ),
  }
}

const linkPair = (a: OrganizationId, b: OrganizationId): [OrganizationId, OrganizationId] => (a < b ? [a, b] : [b, a])

/**
 * Link two organizations. Links are mutual and immediate (there is no request step).
 * How linking works is not yet specified; this is the simplest version.
 */
export function link(data: DemoData, from: OrganizationId, to: OrganizationId): DemoData {
  if (from === to) return data
  const [a, b] = linkPair(from, to)
  if (data.links.some((l) => l.organization_a_id === a && l.organization_b_id === b)) return data
  return { ...data, links: [...data.links, { id: newId('lnk'), organization_a_id: a, organization_b_id: b, linked_on: today() }] }
}

/** Remove the link between two organizations. */
export function unlink(data: DemoData, from: OrganizationId, to: OrganizationId): DemoData {
  const [a, b] = linkPair(from, to)
  return { ...data, links: data.links.filter((l) => !(l.organization_a_id === a && l.organization_b_id === b)) }
}

/** "Not interested" on a recommendation: hides it for this partner, with a reason (claude/lists.md). */
export function markNotInterested(
  data: DemoData,
  communityPartnerId: CommunityPartnerId,
  resourceId: ResourceId,
  reason: NotInterestedReason,
): DemoData {
  const others = data.notInterested.filter(
    (n) => !(n.community_partner_id === communityPartnerId && n.resource_id === resourceId),
  )
  return {
    ...data,
    notInterested: [...others, { community_partner_id: communityPartnerId, resource_id: resourceId, reason, on: today() }],
  }
}

/** Shows hidden recommendations again: one resource, or all of this partner's. */
export function clearNotInterested(data: DemoData, communityPartnerId: CommunityPartnerId, resourceId?: ResourceId): DemoData {
  return {
    ...data,
    notInterested: data.notInterested.filter(
      (n) => !(n.community_partner_id === communityPartnerId && (!resourceId || n.resource_id === resourceId)),
    ),
  }
}

/** How many recent searches are kept for each partner. */
const MAX_SEARCHES = 5

/**
 * Remembers a partner's search on Resources, for Home and the top navigation's search panel.
 * Keeps the last five (newest last); repeating one moves it to the end.
 */
export function recordSearch(data: DemoData, communityPartnerId: CommunityPartnerId, search: string): DemoData {
  const mine = data.recentSearches.filter((r) => r.community_partner_id === communityPartnerId)
  if (mine[mine.length - 1]?.search === search) return data
  const repeat = mine.find((r) => r.search === search)
  const kept = mine.filter((r) => r !== repeat).slice(-(MAX_SEARCHES - 1))
  const others = data.recentSearches.filter((r) => r.community_partner_id !== communityPartnerId)
  return {
    ...data,
    recentSearches: [
      ...others,
      ...kept,
      { id: repeat?.id ?? newId('rs'), community_partner_id: communityPartnerId, search, searched_on: today() },
    ],
  }
}

/** How many views are kept for each partner. */
const MAX_VIEWS = 10

/** Remembers that a partner opened a resource, for Pick up where you left off on Home. */
export function recordView(data: DemoData, communityPartnerId: CommunityPartnerId, resourceId: ResourceId): DemoData {
  const mine = data.recentViews.filter((v) => v.community_partner_id === communityPartnerId)
  if (mine[mine.length - 1]?.resource_id === resourceId) return data
  const kept = mine.filter((v) => v.resource_id !== resourceId).slice(-(MAX_VIEWS - 1))
  const others = data.recentViews.filter((v) => v.community_partner_id !== communityPartnerId)
  return {
    ...data,
    recentViews: [...others, ...kept, { id: newId('rv'), community_partner_id: communityPartnerId, resource_id: resourceId, viewed_on: today() }],
  }
}

/**
 * Saves a Help me find a resource search (its URL query) under a name. With an id it updates
 * that saved search (saving again from a reopened one), otherwise it adds one.
 */
export function saveGuidedSearch(
  data: DemoData,
  communityPartnerId: CommunityPartnerId,
  search: { id?: string; name: string; search: string },
): { data: DemoData; id: string } {
  const existing = search.id
    ? data.guidedSearches.find((g) => g.id === search.id && g.community_partner_id === communityPartnerId)
    : undefined
  const saved = {
    id: existing?.id ?? newId('gs'),
    community_partner_id: communityPartnerId,
    name: search.name.trim(),
    search: search.search.replace(/^\?/, ''),
    saved_on: today(),
  }
  return {
    id: saved.id,
    data: {
      ...data,
      guidedSearches: existing
        ? data.guidedSearches.map((g) => (g === existing ? saved : g))
        : [...data.guidedSearches, saved],
    },
  }
}

/** The list status that follows "Did you use it?" (user decision). */
export const STATUS_AFTER_FEEDBACK: Record<FeedbackUsed, Status> = {
  Yes: 'completed_use',
  'Not yet': 'want_to_use',
  No: 'did_not_finish',
}

/**
 * Saves a partner's feedback on a resource: one per partner per resource (user decision), so
 * giving it again replaces the earlier one. Also used for answers saved on Exit, which are
 * published too (user decision). The resource's rating follows, since it is worked out from
 * feedback, and its status on the partner's lists follows "Did you use it?" (user decision).
 */
export function saveFeedback(
  data: DemoData,
  communityPartnerId: CommunityPartnerId,
  resourceId: ResourceId,
  fields: Omit<Feedback, 'id' | 'resource_id' | 'community_partner_id' | 'submitted_on'>,
): DemoData {
  const existing = data.feedback.find((f) => f.community_partner_id === communityPartnerId && f.resource_id === resourceId)
  const saved: Feedback = {
    ...fields,
    id: existing?.id ?? newId('fb'),
    resource_id: resourceId,
    community_partner_id: communityPartnerId,
    submitted_on: today(),
  }
  const next = {
    ...data,
    feedback: existing ? data.feedback.map((f) => (f === existing ? saved : f)) : [...data.feedback, saved],
  }
  return setStatus(next, communityPartnerId, resourceId, STATUS_AFTER_FEEDBACK[fields.used], 'feedback-prompt')
}
