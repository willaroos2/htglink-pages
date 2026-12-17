// Home (Community Partner): updates from the partner's network, and what its feedback changed.
import { linkedOrganizationIds } from './selectors'
import type { CommunityPartnerId, DemoData, OrganizationId, ResourceId, ResourceUpdate } from './types'

export type HomeUpdateKind = 'feedback_impact' | 'new_resource' | 'resource_update' | 'feedback' | 'completed'

/** Every kind, in the order the type filter lists them. */
export const HOME_UPDATE_KINDS: HomeUpdateKind[] = ['feedback_impact', 'new_resource', 'resource_update', 'feedback', 'completed']

export interface HomeUpdate {
  id: string
  kind: HomeUpdateKind
  on: string
  /** Who did it: the provider, or the linked community partner. */
  organizationId: OrganizationId
  resourceId: ResourceId
  /** For resource updates (and feedback impact): the update's title and summary. */
  update?: Pick<ResourceUpdate, 'title' | 'summary'>
  /** For feedback: the experience rating, if given. */
  rating?: number | null
}

/**
 * "Updates" on Home, newest first (user request):
 * - a Provider the partner is linked with posted a new resource;
 * - a Provider updated a resource because of this partner's feedback ("Your feedback made a
 *   difference", user decision: part of the feed, not a panel of its own);
 * - a resource the partner saved or reviewed got an update (from any Provider);
 * - an organization the partner is linked with posted feedback;
 * - an organization the partner is linked with completed a resource.
 */
export function homeUpdates(data: DemoData, cpId: CommunityPartnerId): HomeUpdate[] {
  const linked = linkedOrganizationIds(data, cpId)
  const engaged = new Set<string>([
    ...data.listItems.filter((i) => i.community_partner_id === cpId).map((i) => i.resource_id),
    ...data.feedback.filter((f) => f.community_partner_id === cpId).map((f) => f.resource_id),
  ])
  const impact = new Set(feedbackImpact(data, cpId).map((u) => u.id))
  const rows: HomeUpdate[] = [
    ...data.resources
      .filter((r) => linked.has(r.provider_id))
      .map((r): HomeUpdate => ({
        id: `new-${r.id}`,
        kind: 'new_resource',
        on: r.published_on,
        organizationId: r.provider_id,
        resourceId: r.id,
      })),
    ...data.resourceUpdates
      .filter((u) => engaged.has(u.resource_id) || impact.has(u.id))
      .map((u): HomeUpdate => ({
        id: `upd-${u.id}`,
        kind: impact.has(u.id) ? 'feedback_impact' : 'resource_update',
        on: u.published_on,
        organizationId: u.provider_id,
        resourceId: u.resource_id,
        update: { title: u.title, summary: u.summary },
      })),
    ...data.feedback
      .filter((f) => linked.has(f.community_partner_id))
      .map((f): HomeUpdate => ({
        id: `fb-${f.id}`,
        kind: 'feedback',
        on: f.submitted_on,
        organizationId: f.community_partner_id,
        resourceId: f.resource_id,
        rating: f.experience_rating,
      })),
    ...data.usageEvents
      .filter((e) => linked.has(e.community_partner_id) && e.status === 'completed_use')
      .map((e): HomeUpdate => ({
        id: `use-${e.id}`,
        kind: 'completed',
        on: e.on,
        organizationId: e.community_partner_id,
        resourceId: e.resource_id,
      })),
  ]
  return rows.sort((a, b) => b.on.localeCompare(a.on) || a.id.localeCompare(b.id))
}

/**
 * "Your feedback made a difference": Provider updates prompted by feedback, on resources
 * this partner gave feedback on before the update was published. Newest first.
 */
export function feedbackImpact(data: DemoData, cpId: CommunityPartnerId): ResourceUpdate[] {
  const mine = data.feedback.filter((f) => f.community_partner_id === cpId)
  return data.resourceUpdates
    .filter((u) => u.prompted_by_feedback && mine.some((f) => f.resource_id === u.resource_id && f.submitted_on <= u.published_on))
    .sort((a, b) => b.published_on.localeCompare(a.published_on))
}
