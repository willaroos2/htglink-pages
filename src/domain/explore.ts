// Explore: filtering, sorting and recommendations. Pure functions over DemoData.
import { toggle } from '@/lib/toggle'
import { resourceRating, savedByCount } from './selectors'
import {
  AUDIENCES,
  BARRIERS,
  CATEGORIES,
  COMMUNITY_GOALS,
  type Audience,
  type Barrier,
  EXPLORE_SORTS,
  type Category,
  type CommunityGoal,
  type CommunityPartnerId,
  type DemoData,
  type ExploreSort,
  type Resource,
} from './types'

export type ExploreTab = 'recommended' | 'new' | 'browse'

/** Explore's state. It lives in the URL, so history, the back link and saved searches all work. */
export interface ExploreFilters {
  query: string
  /** Picked types (multi-select, user decision). */
  categories: Category[]
  /**
   * Picked subcategories (multi-select), each within a picked type. A type with
   * subcategories picked filters by just those; otherwise by the whole type.
   */
  subcategories: string[]
  /** Picked community goals (multi-select, user decision): a resource with any of them matches. */
  goals: CommunityGoal[]
  /** Who it's for (multi-select): a resource for any of them matches. */
  audiences: Audience[]
  /** What it helps with (multi-select): a resource helping with any of them matches. */
  barriers: Barrier[]
  sort: ExploreSort
  /**
   * The guided search ("Help me find a resource") these results came from, by id, for the
   * banner back to it. Not a filter: it stays as filters change.
   */
  fromFind: string
}

/** History state on Explore links. findMoved: results from Help me find a resource just ended, so point to Saved searches. */
export interface ExploreNavState {
  findMoved?: boolean
}

/** No filters at all, keeping a sort. */
export const noFilters = (sort: ExploreSort = DEFAULT_SORT): ExploreFilters => ({
  query: '',
  categories: [],
  subcategories: [],
  goals: [],
  audiences: [],
  barriers: [],
  sort,
  fromFind: '',
})

export const DEFAULT_SORT: ExploreSort = 'completed'

const isCategory = (v: string | null): v is Category => v !== null && v in CATEGORIES
const isGoal = (v: string | null): v is CommunityGoal => COMMUNITY_GOALS.includes(v as CommunityGoal)
const isAudience = (v: string | null): v is Audience => AUDIENCES.includes(v as Audience)
const isBarrier = (v: string | null): v is Barrier => BARRIERS.includes(v as Barrier)
const isSort = (v: string | null): v is ExploreSort => v !== null && v in EXPLORE_SORTS

/** Explore's two views: Resources (the default) and Organizations. */
export type ExploreView = 'resources' | 'organizations'

export const readExploreView = (params: URLSearchParams): ExploreView =>
  params.get('view') === 'organizations' ? 'organizations' : 'resources'

export function readTab(params: URLSearchParams): ExploreTab {
  const tab = params.get('tab')
  return tab === 'new' || tab === 'browse' ? tab : 'recommended'
}

/** The subcategories of a type. */
export const subcategoriesOf = (category: Category): readonly string[] => CATEGORIES[category]

/** The type a subcategory belongs to. */
export function categoryOf(subcategory: string): Category | undefined {
  return (Object.keys(CATEGORIES) as Category[]).find((c) => subcategoriesOf(c).includes(subcategory))
}

/** Keeps only known types, and subcategories whose type is picked; no repeats. */
function cleanTypes(categories: (string | null)[], subcategories: string[]) {
  const cats = [...new Set(categories.filter(isCategory))]
  const subs = [...new Set(subcategories)].filter((s) => {
    const c = categoryOf(s)
    return c !== undefined && cats.includes(c)
  })
  return { categories: cats, subcategories: subs }
}

/** Reads filters from the URL, ignoring anything unknown. */
export function readFilters(params: URLSearchParams): ExploreFilters {
  const sort = params.get('sort')
  return {
    query: params.get('q')?.trim() ?? '',
    ...cleanTypes(params.getAll('type'), params.getAll('sub')),
    goals: [...new Set(params.getAll('goal').filter(isGoal))],
    audiences: [...new Set(params.getAll('for').filter(isAudience))],
    barriers: [...new Set(params.getAll('barrier').filter(isBarrier))],
    sort: isSort(sort) ? sort : DEFAULT_SORT,
    fromFind: params.get('from_find') ?? '',
  }
}

/** Picks or unpicks a type. Unpicking it also drops its subcategories. */
export function toggleCategory(f: ExploreFilters, category: Category): Pick<ExploreFilters, 'categories' | 'subcategories'> {
  if (!f.categories.includes(category)) return { categories: [...f.categories, category], subcategories: f.subcategories }
  return {
    categories: f.categories.filter((c) => c !== category),
    subcategories: f.subcategories.filter((s) => categoryOf(s) !== category),
  }
}

/** Picks or unpicks a subcategory (its type is picked too). */
export function toggleSubcategory(f: ExploreFilters, sub: string): Pick<ExploreFilters, 'categories' | 'subcategories'> {
  const category = categoryOf(sub)!
  const categories = f.categories.includes(category) ? f.categories : [...f.categories, category]
  return { categories, subcategories: toggle(f.subcategories, sub) }
}

/** The multi-select groups that are plain lists: community goals, who it's for and what it helps with. */
export type ExploreListKey = 'goals' | 'audiences' | 'barriers'

/** Picks or unpicks a community goal, audience or barrier. */
export function toggleFilter<K extends ExploreListKey>(f: ExploreFilters, key: K, value: ExploreFilters[K][number]): Partial<ExploreFilters> {
  return { [key]: toggle(f[key] as string[], value) }
}

/**
 * The filters that are on, as removable tags (Resources and Explore's picks): each with the change
 * that removes it. A type with subcategories picked shows only those; removing the last one removes the type too.
 */
export function filterTags(f: ExploreFilters): { label: string; clear: Partial<ExploreFilters> }[] {
  const tags: { label: string; clear: Partial<ExploreFilters> }[] = []
  if (f.query) tags.push({ label: `“${f.query}”`, clear: { query: '' } })
  for (const category of f.categories) {
    const subs = pickedSubs(f, category)
    if (!subs.length) tags.push({ label: category, clear: toggleCategory(f, category) })
    for (const sub of subs) {
      tags.push({ label: sub, clear: subs.length === 1 ? toggleCategory(f, category) : toggleSubcategory(f, sub) })
    }
  }
  for (const key of ['goals', 'audiences', 'barriers'] as const) {
    for (const value of f[key]) tags.push({ label: value, clear: toggleFilter(f, key, value) })
  }
  return tags
}

/** Picked subcategories within one type. */
export const pickedSubs = (f: ExploreFilters, category: Category) =>
  f.subcategories.filter((s) => categoryOf(s) === category)

/** The URL search for a tab and filters. Defaults are left out to keep links short. */
export function exploreSearch(tab: ExploreTab, filters: Partial<ExploreFilters> = {}): string {
  const p = new URLSearchParams()
  if (tab !== 'recommended') p.set('tab', tab)
  if (filters.query) p.set('q', filters.query)
  for (const c of filters.categories ?? []) p.append('type', c)
  for (const s of filters.subcategories ?? []) p.append('sub', s)
  for (const g of filters.goals ?? []) p.append('goal', g)
  for (const a of filters.audiences ?? []) p.append('for', a)
  for (const b of filters.barriers ?? []) p.append('barrier', b)
  if (filters.sort && filters.sort !== DEFAULT_SORT) p.set('sort', filters.sort)
  if (filters.fromFind) p.set('from_find', filters.fromFind)
  const s = p.toString()
  return s ? `?${s}` : ''
}

/** Whether a saved search is exactly what's on screen (Browse tab). */
export function sameFilters(a: ExploreFilters, b: ExploreFilters): boolean {
  return (
    a.query.toLowerCase() === b.query.toLowerCase() &&
    sameSet(a.categories, b.categories) &&
    sameSet(a.subcategories, b.subcategories) &&
    sameSet(a.goals, b.goals) &&
    sameSet(a.audiences, b.audiences) &&
    sameSet(a.barriers, b.barriers) &&
    a.sort === b.sort
  )
}

const sameSet = (a: string[], b: string[]) => a.length === b.length && a.every((x) => b.includes(x))

export const hasFilters = (f: ExploreFilters) =>
  Boolean(f.query || f.categories.length || f.goals.length || f.audiences.length || f.barriers.length)

/** Types: any picked type matches; a type with picked subcategories matches only those. */
function matchesTypes(r: Resource, f: ExploreFilters): boolean {
  if (!f.categories.length) return true
  if (!f.categories.includes(r.category as Category)) return false
  const subs = pickedSubs(f, r.category as Category)
  return subs.length === 0 || subs.includes(r.subcategory)
}

/** Search covers the name, description, tags, type, goals and provider. Every word must match. */
function matchesQuery(data: DemoData, r: Resource, query: string): boolean {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return true
  const provider = data.providers.find((p) => p.id === r.provider_id)?.name ?? ''
  const text = [r.name, r.description, r.tags.join(' '), r.category, r.subcategory, r.community_goals.join(' '), provider]
    .join(' ')
    .toLowerCase()
  return words.every((w) => text.includes(w))
}

/** Partners whose list status for this resource is "Completed use". */
export function completedCount(data: DemoData, resourceId: Resource['id']): number {
  return data.listItems.filter((i) => i.resource_id === resourceId && i.status === 'completed_use').length
}

export function filterResources(data: DemoData, f: ExploreFilters): Resource[] {
  return data.resources.filter(
    (r) =>
      matchesTypes(r, f) &&
      (!f.goals.length || f.goals.some((g) => r.community_goals.includes(g))) &&
      (!f.audiences.length || f.audiences.some((a) => r.audiences.includes(a))) &&
      (!f.barriers.length || f.barriers.some((b) => r.barriers.includes(b))) &&
      matchesQuery(data, r, f.query),
  )
}

export function sortResources(data: DemoData, resources: Resource[], sort: ExploreSort): Resource[] {
  const score = (r: Resource): number[] => {
    switch (sort) {
      case 'completed':
        return [completedCount(data, r.id), savedByCount(data, r.id)]
      case 'rated': {
        const { average, count } = resourceRating(data, r.id)
        return [average ?? -1, count]
      }
      case 'saved':
        return [savedByCount(data, r.id), completedCount(data, r.id)]
      case 'newest':
        return [Date.parse(r.published_on)]
    }
  }
  const scored = resources.map((r) => ({ r, s: score(r) }))
  scored.sort((a, b) => {
    for (let i = 0; i < a.s.length; i++) if (b.s[i] !== a.s[i]) return b.s[i] - a.s[i]
    return a.r.name.localeCompare(b.r.name)
  })
  return scored.map((x) => x.r)
}

/** Resources this partner has hidden with "Not interested". */
export function hiddenIds(data: DemoData, cpId: CommunityPartnerId): Set<string> {
  return new Set(data.notInterested.filter((n) => n.community_partner_id === cpId).map((n) => n.resource_id))
}

/**
 * Partners like this one: they serve at least one of the same populations,
 * or are the same size. Used by two of the recommendation rows.
 */
export function similarPartnerIds(data: DemoData, cpId: CommunityPartnerId): Set<string> {
  const me = data.communityPartners.find((c) => c.id === cpId)
  if (!me) return new Set()
  const pops = new Set(me.populations_served.map((p) => p.toLowerCase()))
  return new Set(
    data.communityPartners
      .filter(
        (c) =>
          c.id !== cpId &&
          (c.organization_size === me.organization_size || c.populations_served.some((p) => pops.has(p.toLowerCase()))),
      )
      .map((c) => c.id),
  )
}

export interface RecommendationRow {
  id: 'audience' | 'used' | 'rated'
  title: string
  /** Why these were picked, in plain words. */
  reason: string
  resources: Resource[]
}

const ROW_SIZE = 5

/**
 * "Recommended for you": three rows of up to five resources (user decision: simple rules).
 * Leaves out anything on the partner's lists or marked "Not interested", and never repeats a resource across rows.
 */
export function recommendations(data: DemoData, cpId: CommunityPartnerId, filters?: ExploreFilters): RecommendationRow[] {
  const me = data.communityPartners.find((c) => c.id === cpId)
  if (!me) return []
  const shown = new Set<string>()
  const pool = picksPool(data, cpId, filters)
  const take = (ranked: { r: Resource; score: number[] }[]) => {
    const picked = ranked
      .filter((x) => !shown.has(x.r.id) && x.score[0] > 0)
      .sort((a, b) => {
        for (let i = 0; i < a.score.length; i++) if (b.score[i] !== a.score[i]) return b.score[i] - a.score[i]
        return a.r.name.localeCompare(b.r.name)
      })
      .slice(0, ROW_SIZE)
      .map((x) => x.r)
    picked.forEach((r) => shown.add(r.id))
    return picked
  }

  // Fits your target audience: the provider serves populations this partner serves.
  const myPops = new Set(me.populations_served.map((p) => p.toLowerCase()))
  const audience = take(
    pool.map((r) => {
      const provider = data.providers.find((p) => p.id === r.provider_id)
      const overlap = provider?.populations_served.filter((p) => myPops.has(p.toLowerCase())).length ?? 0
      return { r, score: [overlap, resourceRating(data, r.id).average ?? 0] }
    }),
  )

  // Used by organizations like yours: saved by similar partners.
  const similar = similarPartnerIds(data, cpId)
  const used = take(
    pool.map((r) => {
      const by = new Set(
        data.listItems.filter((i) => i.resource_id === r.id && similar.has(i.community_partner_id)).map((i) => i.community_partner_id),
      )
      return { r, score: [by.size, completedCount(data, r.id)] }
    }),
  )

  // Highly rated by similar organizations: their average experience rating is 4 or more.
  const rated = take(
    pool.map((r) => {
      const ratings = data.feedback
        .filter((f) => f.resource_id === r.id && similar.has(f.community_partner_id) && f.experience_rating !== null)
        .map((f) => f.experience_rating as number)
      const avg = ratings.length ? ratings.reduce((a, b) => a + b, 0) / ratings.length : 0
      return { r, score: [avg >= 4 ? avg : 0, ratings.length] }
    }),
  )

  return [
    {
      id: 'audience',
      title: 'Fits your target audience',
      reason: 'From providers who serve the same communities you do.',
      resources: audience,
    },
    {
      id: 'used',
      title: 'Used by organizations like yours',
      reason: 'Saved by organizations that serve similar communities or are your size.',
      resources: used,
    },
    {
      id: 'rated',
      title: 'Highly rated by similar organizations',
      reason: 'Rated 4 or more by organizations like yours.',
      resources: rated,
    },
  ]
}

/**
 * "New" picks: the latest resources, newest first, leaving out anything on the partner's lists
 * or marked "Not interested" (the same rule as the other picks).
 */
export function newPicks(data: DemoData, cpId: CommunityPartnerId, filters?: ExploreFilters, size = ROW_SIZE): Resource[] {
  return sortResources(data, picksPool(data, cpId, filters), 'newest').slice(0, size)
}

/**
 * "Top matches" on Explore: the best matches for the tiles picked (most completed first, as
 * Resources sorts by default), leaving out the partner's saved and hidden resources like the other picks.
 */
export function topMatches(data: DemoData, cpId: CommunityPartnerId, filters: ExploreFilters, size = ROW_SIZE): Resource[] {
  return sortResources(data, picksPool(data, cpId, filters), DEFAULT_SORT).slice(0, size)
}

/**
 * What picks are chosen from: resources not on the partner's lists or marked "Not interested",
 * narrowed by Explore's tiles when any are picked.
 */
function picksPool(data: DemoData, cpId: CommunityPartnerId, filters?: ExploreFilters): Resource[] {
  const saved = new Set(data.listItems.filter((i) => i.community_partner_id === cpId).map((i) => i.resource_id))
  const hidden = hiddenIds(data, cpId)
  const pool = filters && hasFilters(filters) ? filterResources(data, filters) : data.resources
  return pool.filter((r) => !saved.has(r.id) && !hidden.has(r.id))
}

const orList = (items: string[]) =>
  items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} or ${items[items.length - 1]}`

/**
 * A search in a few words, for chips, named like a saved search ("Farmworkers +2 · Language
 * access"): the keyword when there is one, otherwise the first of each group picked with how
 * many more there are, for at most two groups. The full sentence is `describeFilters`.
 */
export function describeFiltersShort(f: ExploreFilters): string {
  if (f.query) return `“${f.query}”`
  const types = f.categories.flatMap((c) => {
    const subs = pickedSubs(f, c)
    return subs.length ? subs : [c]
  })
  const first = (items: string[]) => (items.length ? items[0] + (items.length > 1 ? ` +${items.length - 1}` : '') : '')
  const parts = [types, f.goals, f.audiences, f.barriers].map(first).filter(Boolean)
  return parts.slice(0, 2).join(' · ') || 'All resources'
}

/**
 * A search in words, as on Home's "Continue your last search":
 * "Resources matching “spanish” in Guides or Templates with goal Education and awareness".
 */
export function describeFilters(f: ExploreFilters): string {
  const types = f.categories.flatMap((c) => {
    const subs = pickedSubs(f, c)
    return subs.length ? subs : [c]
  })
  let text = 'Resources'
  if (f.query) text += ` matching “${f.query}”`
  if (types.length) text += ` in ${orList(types)}`
  if (f.audiences.length) text += ` for ${orList(f.audiences)}`
  if (f.goals.length) text += ` with goal ${orList(f.goals)}`
  if (f.barriers.length) text += ` that help with ${orList(f.barriers.map((b) => b.toLowerCase()))}`
  return text
}
