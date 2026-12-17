// Derived values. Computed from state, never stored (see CLAUDE.md).
import type {
  CommunityPartner,
  CommunityPartnerId,
  DemoData,
  Feedback,
  List,
  ListItem,
  OrganizationId,
  RecentSearch,
  Resource,
  ResourceId,
  ResourceUpdate,
  Status,
} from './types'
import { isFeedbackComplete } from './feedback-flow'

/** Saved resources with status Completed use that the partner has not given feedback on. */
export function pendingFeedback(data: DemoData, communityPartnerId: CommunityPartnerId): ListItem[] {
  const reviewed = new Set(
    data.feedback.filter((f) => f.community_partner_id === communityPartnerId).map((f) => f.resource_id),
  )
  return data.listItems.filter(
    (i) =>
      i.community_partner_id === communityPartnerId && i.status === 'completed_use' && !reviewed.has(i.resource_id),
  )
}

/** The list a partner has saved a resource to, with its status there. */
export function savedPlacement(
  data: DemoData,
  communityPartnerId: CommunityPartnerId,
  resourceId: ResourceId,
): { item: ListItem; list: List } | null {
  const item = data.listItems.find(
    (i) => i.community_partner_id === communityPartnerId && i.resource_id === resourceId,
  )
  const list = item && data.lists.find((l) => l.id === item.list_id)
  return item && list ? { item, list } : null
}

/** How many Community Partners have the resource on one of their lists. */
export function savedByCount(data: DemoData, resourceId: ResourceId): number {
  return new Set(data.listItems.filter((i) => i.resource_id === resourceId).map((i) => i.community_partner_id)).size
}

/** Community Partners whose saved copy of the resource currently has this status. */
export function partnersWithStatus(data: DemoData, resourceId: ResourceId, status: Status): CommunityPartner[] {
  const ids = new Set(
    data.listItems.filter((i) => i.resource_id === resourceId && i.status === status).map((i) => i.community_partner_id),
  )
  return data.communityPartners.filter((o) => ids.has(o.id))
}

/** All feedback on a resource, newest first. */
export function resourceFeedback(data: DemoData, resourceId: ResourceId): Feedback[] {
  return data.feedback
    .filter((f) => f.resource_id === resourceId)
    .sort((a, b) => b.submitted_on.localeCompare(a.submitted_on))
}

/** The average experience rating and how many ratings it is based on. Average is null with no ratings. */
export function resourceRating(data: DemoData, resourceId: ResourceId): { average: number | null; count: number } {
  const ratings = data.feedback
    .filter((f) => f.resource_id === resourceId && f.experience_rating !== null)
    .map((f) => f.experience_rating as number)
  if (!ratings.length) return { average: null, count: 0 }
  return { average: ratings.reduce((a, b) => a + b, 0) / ratings.length, count: ratings.length }
}

export interface FeedbackSummary {
  /** Average "helped with the goal" and "fit for their community" scores, out of 5. Null with no answers. */
  helped: number | null
  fit: number | null
  recommendYes: number
  recommendAnswers: number
}

/** The scores in a resource's feedback, averaged over the partners who answered each question. */
export function feedbackSummary(feedback: Feedback[]): FeedbackSummary {
  const average = (scores: (number | null)[]) => {
    const given = scores.filter((n) => n !== null)
    return given.length ? given.reduce((a, b) => a + b, 0) / given.length : null
  }
  return {
    helped: average(feedback.map((f) => f.goal_helpfulness)),
    fit: average(feedback.map((f) => f.community_fit)),
    recommendYes: feedback.filter((f) => f.would_recommend === 'Yes').length,
    recommendAnswers: feedback.filter((f) => f.would_recommend !== null).length,
  }
}

/** A resource's updates (changelog), newest first. */
export function resourceUpdates(data: DemoData, resourceId: ResourceId): ResourceUpdate[] {
  return data.resourceUpdates
    .filter((u) => u.resource_id === resourceId)
    .sort((a, b) => b.published_on.localeCompare(a.published_on))
}

/** Ids of every organization linked with this one. */
export function linkedOrganizationIds(data: DemoData, organizationId: OrganizationId): Set<OrganizationId> {
  const ids = new Set<OrganizationId>()
  for (const l of data.links) {
    if (l.organization_a_id === organizationId) ids.add(l.organization_b_id)
    else if (l.organization_b_id === organizationId) ids.add(l.organization_a_id)
  }
  return ids
}

export type ActivityKind = 'saved' | 'started' | 'completed' | 'stopped' | 'reviewed'

export interface Activity {
  id: string
  kind: ActivityKind
  on: string // ISO date
  resourceId: ResourceId
  /** For saves: the list, if the resource is still on the list it was saved to that day. */
  listName?: string
}

const ACTIVITY_BY_STATUS: Record<Status, ActivityKind> = {
  want_to_use: 'saved',
  currently_using: 'started',
  completed_use: 'completed',
  did_not_finish: 'stopped',
}

/** A Community Partner's resource activity (usage history and reviews), newest first. */
export function partnerActivity(data: DemoData, communityPartnerId: CommunityPartnerId): Activity[] {
  const items = data.listItems.filter((i) => i.community_partner_id === communityPartnerId)
  const listName = (id: string) => data.lists.find((l) => l.id === id)?.name
  const usage: Activity[] = data.usageEvents
    .filter((u) => u.community_partner_id === communityPartnerId)
    .map((u) => {
      const item = u.status === 'want_to_use' ? items.find((i) => i.resource_id === u.resource_id && i.added_on === u.on) : undefined
      return {
        id: u.id,
        kind: ACTIVITY_BY_STATUS[u.status],
        on: u.on,
        resourceId: u.resource_id,
        listName: item && listName(item.list_id),
      }
    })
  const reviews: Activity[] = data.feedback
    .filter((f) => f.community_partner_id === communityPartnerId)
    .map((f) => ({ id: f.id, kind: 'reviewed', on: f.submitted_on, resourceId: f.resource_id }))
  return [...usage, ...reviews].sort((a, b) => b.on.localeCompare(a.on) || b.id.localeCompare(a.id))
}

/**
 * An organization's links, split by type, with how many of each the viewer
 * is also linked with (`inCommon` is omitted when viewing your own profile).
 */
export function organizationLinks(data: DemoData, organizationId: OrganizationId, viewerId: OrganizationId) {
  const linked = linkedOrganizationIds(data, organizationId)
  const viewerLinks = linkedOrganizationIds(data, viewerId)
  const isOwn = organizationId === viewerId
  const partners = data.communityPartners.filter((o) => linked.has(o.id))
  const providers = data.providers.filter((o) => linked.has(o.id))
  const inCommon = (orgs: { id: OrganizationId }[]) => (isOwn ? undefined : orgs.filter((o) => viewerLinks.has(o.id)).length)
  return {
    all: [...partners, ...providers],
    groups: [
      { label: 'Community Partners', linked: partners, inCommon: inCommon(partners) },
      { label: 'Providers', linked: providers, inCommon: inCommon(providers) },
    ],
  }
}

/** One saved resource in My Resources, with what the tables and cards show. */
export interface SavedRow {
  item: ListItem
  list: List
  resource: Resource
  providerName: string
  rating: { average: number | null; count: number }
  /** This partner's own experience rating, if its feedback has one. */
  ownRating: number | null
  /** This partner's own feedback, finished or not. */
  review: Feedback | null
  /** Completed use, with no feedback from this partner yet. */
  pendingFeedback: boolean
}

/** Everything on a partner's lists, newest addition first. */
export function savedRows(data: DemoData, communityPartnerId: CommunityPartnerId): SavedRow[] {
  const own = new Map(
    data.feedback.filter((f) => f.community_partner_id === communityPartnerId).map((f) => [f.resource_id, f]),
  )
  return data.listItems
    .filter((i) => i.community_partner_id === communityPartnerId)
    .flatMap((item) => {
      const list = data.lists.find((l) => l.id === item.list_id)
      const resource = data.resources.find((r) => r.id === item.resource_id)
      if (!list || !resource) return []
      return [
        {
          item,
          list,
          resource,
          providerName: data.providers.find((p) => p.id === resource.provider_id)?.name ?? '',
          rating: resourceRating(data, resource.id),
          ownRating: own.get(resource.id)?.experience_rating ?? null,
          review: own.get(resource.id) ?? null,
          pendingFeedback: item.status === 'completed_use' && !own.has(resource.id),
        },
      ]
    })
    .sort((a, b) => b.item.added_on.localeCompare(a.item.added_on))
}

export interface ReviewRow {
  feedback: Feedback
  resource: Resource
  providerName: string
  complete: boolean
  /** The Provider's first feedback-prompted update after this review ("Provider made a change"). */
  providerChange: ResourceUpdate | null
}

/**
 * The first update prompted by feedback that the Provider published after a review (user decision).
 * Updates don't record which review prompted them, so this goes by date.
 */
export function providerChangeAfter(data: DemoData, feedback: Feedback): ResourceUpdate | null {
  return (
    resourceUpdates(data, feedback.resource_id)
      .filter((u) => u.prompted_by_feedback && u.published_on > feedback.submitted_on)
      .at(-1) ?? null
  )
}

/** A partner's feedback (My reviews on My Resources), newest first, split by whether it was finished. */
export function myReviews(data: DemoData, communityPartnerId: CommunityPartnerId): ReviewRow[] {
  return data.feedback
    .filter((f) => f.community_partner_id === communityPartnerId)
    .flatMap((feedback) => {
      const resource = data.resources.find((r) => r.id === feedback.resource_id)
      if (!resource) return []
      const providerName = data.providers.find((p) => p.id === resource.provider_id)?.name ?? ''
      return [{ feedback, resource, providerName, complete: isFeedbackComplete(feedback), providerChange: providerChangeAfter(data, feedback) }]
    })
    .sort((a, b) => b.feedback.submitted_on.localeCompare(a.feedback.submitted_on))
}

/** A partner's recent searches on Resources, newest first (latest date, then latest recorded). */
export function recentSearchesFor(data: DemoData, communityPartnerId: CommunityPartnerId): RecentSearch[] {
  return data.recentSearches
    .map((r, i) => ({ r, i }))
    .filter(({ r }) => r.community_partner_id === communityPartnerId)
    .sort((a, b) => b.r.searched_on.localeCompare(a.r.searched_on) || b.i - a.i)
    .map(({ r }) => r)
}
