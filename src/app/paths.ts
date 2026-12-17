// URLs to records, for the signed-in account type. The two account types are
// siloed, so some records have no page for one of them (undefined).
import type { AccountType, OrganizationId, Resource, ResourceId, Status } from '@/domain/types'
import type { Session } from '@/store/demo-store'

/** An organization's profile page. */
export function organizationPath(accountType: AccountType, organizationId: OrganizationId): string {
  const kind = organizationId.startsWith('cp-') ? 'community-partners' : 'providers'
  return `/${accountType}/my-network/all/${kind}/${organizationId}`
}

/**
 * A resource's page. Community Partners can open any resource; Providers only
 * their own published ones.
 */
export function resourcePagePath(session: Session, resource: Pick<Resource, 'id' | 'provider_id'>): string | undefined {
  if (session.accountType === 'community-partner') return `/community-partner/explore/${resource.id}`
  return resource.provider_id === session.providerId ? `/provider/my-resources/published/${resource.id}` : undefined
}

/** Community Partner My Resources screens. */
export const myResourcesPaths = {
  home: '/community-partner/my-resources',
  list: (listId: string) => `/community-partner/my-resources/lists/${listId}`,
  /** View list, open on the tab for one status. */
  listStatus: (listId: string, status: Status) => `/community-partner/my-resources/lists/${listId}?status=${status}`,
  status: (status: Status) => `/community-partner/my-resources/status/${status}`,
  /** The Reviews tab: reviews still to write, then reviews left. */
  reviews: '/community-partner/my-resources?view=reviews',
  /** The Reviews tab with one review open. */
  readReview: (feedbackId: string) => `/community-partner/my-resources?view=reviews&review=${feedbackId}`,
  /** The feedback flow for a resource pending feedback (placeholder until the flow is built). */
  pendingReview: (resourceId: ResourceId) => `/community-partner/my-resources/pending-feedback/${resourceId}`,
  /** Give feedback on any resource (placeholder until the flow is built). */
  review: (resourceId: ResourceId) => `/community-partner/explore/${resourceId}/give-feedback`,
}

/** My Network, a top-level page with All organizations and My Links tabs (src/domain/network.ts). */
export const networkPath = (accountType: AccountType) => `/${accountType}/my-network`

/**
 * Community Partner Explore and Resources screens. Their filters are in the URL search (src/domain/explore.ts).
 * Explore is quick discovery (tiles and picks); Resources is every resource with the full filters (user decision, December 2026).
 */
export const explorePaths = {
  home: '/community-partner/explore',
  resources: '/community-partner/resources',
  find: '/community-partner/explore/find',
  resource: (resourceId: ResourceId) => `/community-partner/explore/${resourceId}`,
}

/**
 * Full-screen flows, shown without the top navigation (user decision): Help me find a
 * resource and Give feedback.
 */
export function isFocusedFlow(pathname: string): boolean {
  return (
    pathname === explorePaths.find ||
    /^\/community-partner\/explore\/[^/]+\/give-feedback$/.test(pathname) ||
    /^\/community-partner\/my-resources\/pending-feedback\/[^/]+$/.test(pathname)
  )
}
