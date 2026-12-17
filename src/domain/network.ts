// My Network: finding organizations and listing your links. Pure functions over DemoData.
import { plural } from '@/lib/format'
import { toggle } from '@/lib/toggle'
import { linkedOrganizationIds, resourceRating } from './selectors'
import {
  AUDIENCES,
  BARRIERS,
  CATEGORIES,
  COMMUNITY_GOALS,
  type Audience,
  type Barrier,
  type Category,
  type CommunityGoal,
  type CommunityPartner,
  type DemoData,
  type OrganizationId,
  type Provider,
  type Resource,
} from './types'

export type NetworkTab = 'all' | 'links'
export type OrgKind = 'provider' | 'community-partner'

export const ORG_KIND_LABELS: Record<OrgKind, string> = {
  provider: 'Providers',
  'community-partner': 'Community Partners',
}

export const NETWORK_SORTS = {
  common: 'Most links in common',
  name: 'Name A–Z',
  resources: 'Most resources',
} as const
export type NetworkSort = keyof typeof NETWORK_SORTS
const DEFAULT_SORT: NetworkSort = 'common'

/**
 * My Network's filters. They live in the URL, as on Explore. Multi-select: within a group any
 * pick matches, and groups add to each other. Every group but type, audiences and state is
 * about what a Provider offers, so picking one shows only Providers.
 */
export interface NetworkFilters {
  query: string
  kinds: OrgKind[]
  categories: Category[]
  goals: CommunityGoal[]
  audiences: Audience[]
  barriers: Barrier[]
  states: string[]
  sort: NetworkSort
}

/** One organization as My Network shows it. */
export interface NetworkOrg {
  id: OrganizationId
  kind: OrgKind
  name: string
  logoUrl: string
  city: string
  state: string
  summary: string
  audiences: Audience[]
  /** Provider only. */
  provider?: Provider
  resources: Resource[]
  categories: Category[]
  goals: CommunityGoal[]
  barriers: Barrier[]
  rating: { average: number | null; count: number }
  /** Community Partner only. */
  partner?: CommunityPartner
  inCommon: number
  linked: boolean
}

const unique = <T>(items: T[]) => [...new Set(items)]

/** Every organization other than the viewer, with what the cards and filters need. */
export function networkOrgs(data: DemoData, viewerId: OrganizationId): NetworkOrg[] {
  const viewerLinks = linkedOrganizationIds(data, viewerId)
  const inCommon = (id: OrganizationId) => {
    const theirs = linkedOrganizationIds(data, id)
    return [...theirs].filter((x) => x !== viewerId && viewerLinks.has(x)).length
  }
  const providers: NetworkOrg[] = data.providers.map((p) => {
    const resources = data.resources.filter((r) => r.provider_id === p.id)
    const ratings = resources.map((r) => resourceRating(data, r.id)).filter((r) => r.average !== null)
    const count = ratings.reduce((n, r) => n + r.count, 0)
    const average = count ? ratings.reduce((sum, r) => sum + (r.average as number) * r.count, 0) / count : null
    return {
      id: p.id,
      kind: 'provider',
      name: p.name,
      logoUrl: p.logo_url,
      city: p.city,
      state: p.state,
      summary: p.description,
      audiences: byFrequency(resources.flatMap((r) => r.audiences)),
      provider: p,
      resources,
      categories: byFrequency(resources.map((r) => r.category as Category)),
      goals: unique(resources.flatMap((r) => r.community_goals)),
      barriers: unique(resources.flatMap((r) => r.barriers)),
      rating: { average, count },
      inCommon: inCommon(p.id),
      linked: viewerLinks.has(p.id),
    }
  })
  const partners: NetworkOrg[] = data.communityPartners.map((c) => ({
    id: c.id,
    kind: 'community-partner',
    name: c.name,
    logoUrl: c.logo_url,
    city: c.city,
    state: c.state,
    summary: c.mission_statement,
    audiences: c.audiences,
    partner: c,
    resources: [],
    categories: [],
    goals: [],
    barriers: [],
    rating: { average: null, count: 0 },
    inCommon: inCommon(c.id),
    linked: viewerLinks.has(c.id),
  }))
  return [...providers, ...partners].filter((o) => o.id !== viewerId)
}

/** Distinct values, most common first. */
function byFrequency<T extends string>(items: T[]): T[] {
  const counts = new Map<T, number>()
  for (const i of items) counts.set(i, (counts.get(i) ?? 0) + 1)
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([v]) => v)
}

/** The organizations on a tab: All organizations lists those you're not linked to (user decision). */
export const tabOrgs = (orgs: NetworkOrg[], tab: NetworkTab) => orgs.filter((o) => o.linked === (tab === 'links'))

export function readNetworkTab(params: URLSearchParams): NetworkTab {
  return params.get('tab') === 'links' ? 'links' : 'all'
}

const pick = <T extends string>(params: URLSearchParams, key: string, valid: (v: string) => boolean) =>
  unique(params.getAll(key).filter(valid)) as T[]

export function readNetworkFilters(params: URLSearchParams): NetworkFilters {
  const sort = params.get('sort')
  return {
    query: params.get('q')?.trim() ?? '',
    kinds: pick(params, 'kind', (v) => v in ORG_KIND_LABELS),
    categories: pick(params, 'type', (v) => v in CATEGORIES),
    goals: pick(params, 'goal', (v) => COMMUNITY_GOALS.includes(v as CommunityGoal)),
    audiences: pick(params, 'for', (v) => AUDIENCES.includes(v as Audience)),
    barriers: pick(params, 'barrier', (v) => BARRIERS.includes(v as Barrier)),
    states: pick(params, 'state', Boolean),
    sort: sort !== null && sort in NETWORK_SORTS ? (sort as NetworkSort) : DEFAULT_SORT,
  }
}

/** The URL search for a tab and filters. Defaults are left out. */
export function networkSearch(tab: NetworkTab, f: Partial<NetworkFilters> = {}, view?: string): string {
  const p = new URLSearchParams()
  // Explore's Organizations tab shares the URL with the resource filters, so it names its view.
  if (view) p.set('view', view)
  if (tab !== 'all') p.set('tab', tab)
  if (f.query) p.set('q', f.query)
  const many: [string, string[] | undefined][] = [
    ['kind', f.kinds],
    ['type', f.categories],
    ['goal', f.goals],
    ['for', f.audiences],
    ['barrier', f.barriers],
    ['state', f.states],
  ]
  for (const [key, values] of many) for (const v of values ?? []) p.append(key, v)
  if (f.sort && f.sort !== DEFAULT_SORT) p.set('sort', f.sort)
  const s = p.toString()
  return s ? `?${s}` : ''
}

/** The filter groups that are lists of values (everything but query and sort). */
export type NetworkFilterKey = Exclude<keyof NetworkFilters, 'query' | 'sort'>

/** Picks or unpicks one value in a group. */
export function toggleNetworkFilter(f: NetworkFilters, key: NetworkFilterKey, value: string): Partial<NetworkFilters> {
  return { [key]: toggle(f[key] as string[], value) }
}

export const noNetworkFilters: Partial<NetworkFilters> = {
  query: '',
  kinds: [],
  categories: [],
  goals: [],
  audiences: [],
  barriers: [],
  states: [],
}

export const activeNetworkFilters = (f: NetworkFilters) =>
  (f.query ? 1 : 0) +
  f.kinds.length +
  f.categories.length +
  f.goals.length +
  f.audiences.length +
  f.barriers.length +
  f.states.length

/** Whether a Provider-only group is picked, so Community Partners drop out. */
const providerOnly = (f: NetworkFilters) =>
  Boolean(f.categories.length || f.goals.length || f.barriers.length)

const anyOf = <T>(picked: T[], has: (v: T) => boolean) => picked.length === 0 || picked.some(has)

/** Whether an organization matches the filters. */
export function matchesNetwork(o: NetworkOrg, f: NetworkFilters): boolean {
  if (o.kind === 'community-partner' && providerOnly(f)) return false
  const words = f.query.toLowerCase().split(/\s+/).filter(Boolean)
  const text = [o.name, o.city, o.state, o.summary, o.audiences.join(' ')].join(' ').toLowerCase()
  return (
    words.every((w) => text.includes(w)) &&
    anyOf(f.kinds, (k) => o.kind === k) &&
    anyOf(f.categories, (c) => o.categories.includes(c)) &&
    anyOf(f.goals, (x) => o.goals.includes(x)) &&
    anyOf(f.audiences, (a) => o.audiences.includes(a)) &&
    anyOf(f.barriers, (b) => o.barriers.includes(b)) &&
    anyOf(f.states, (s) => o.state === s)
  )
}

export function sortNetwork(orgs: NetworkOrg[], sort: NetworkSort): NetworkOrg[] {
  const byName = (a: NetworkOrg, b: NetworkOrg) => a.name.localeCompare(b.name)
  const compare: Record<NetworkSort, (a: NetworkOrg, b: NetworkOrg) => number> = {
    common: (a, b) => b.inCommon - a.inCommon || byName(a, b),
    name: byName,
    resources: (a, b) => b.resources.length - a.resources.length || byName(a, b),
  }
  return [...orgs].sort(compare[sort])
}

/** Every state an organization is in, A–Z. */
export function networkStates(orgs: NetworkOrg[]): string[] {
  return unique(orgs.map((o) => o.state)).sort()
}

export interface OrgRecommendation {
  org: NetworkOrg
  /** Why it's suggested, in plain words. */
  reason: string
}

const andList = (items: string[]) => (items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`)

/**
 * "Recommended links" on All organizations (simple rules): organizations you're not linked
 * with that share links with you or serve the same people you do. Most links in common first, then most shared
 * audiences.
 */
export function recommendedOrgs(data: DemoData, viewerId: OrganizationId, orgs: NetworkOrg[], size = 3): OrgRecommendation[] {
  const partner = data.communityPartners.find((c) => c.id === viewerId)
  const mine = new Set<string>(
    partner ? partner.audiences : data.resources.filter((r) => r.provider_id === viewerId).flatMap((r) => r.audiences),
  )
  return orgs
    .filter((o) => !o.linked)
    .map((org) => ({ org, shared: org.audiences.filter((a) => mine.has(a)) }))
    .filter((x) => x.org.inCommon > 0 || x.shared.length > 0)
    .sort((a, b) => b.org.inCommon - a.org.inCommon || b.shared.length - a.shared.length || a.org.name.localeCompare(b.org.name))
    .slice(0, size)
    .map(({ org, shared }) => ({
      org,
      reason: [
        org.inCommon > 0 ? `${plural(org.inCommon, 'link')} in common` : '',
        shared.length ? `Serves ${andList(shared.slice(0, 2).map((a) => a.toLowerCase()))}, like you` : '',
      ]
        .filter(Boolean)
        .join('. ') + '.',
    }))
}
