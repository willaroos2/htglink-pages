import { FilterGroup, FilterLink } from '@/components/filters/filter-group'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  ORG_KIND_LABELS,
  networkSearch,
  toggleNetworkFilter,
  type NetworkFilterKey,
  type NetworkFilters,
  type NetworkOrg,
  type OrgKind,
} from '@/domain/network'
import { AUDIENCES, BARRIERS, CATEGORIES, COMMUNITY_GOALS, type Category } from '@/domain/types'

interface NetworkSidebarProps {
  /** Explore's view name when the filters are on Explore's Organizations tab. */
  view?: string
  filters: NetworkFilters
  /** The organizations on this tab, for the counts. */
  orgs: NetworkOrg[]
  states: string[]
  /** Inside the phone and tablet sheet: no cards, and picking something closes the sheet. */
  bare?: boolean
  onNavigate?: () => void
}

/**
 * My Network's filters, styled like Explore's (user decision): organization type first, then what
 * a Provider offers, who they serve and where they are. Every choice is a link, so it goes into history.
 */
export function NetworkSidebar({ view, filters, orgs, states, bare = false, onNavigate }: NetworkSidebarProps) {
  // On the page the groups are sections of one card, split by lines; in the sheet they are plain sections.
  const section = bare ? undefined : 'border-t pt-5 first:border-t-0 first:pt-0'
  const providers = orgs.filter((o) => o.kind === 'provider')

  const group = <V extends string>(
    title: string,
    key: NetworkFilterKey,
    values: readonly V[],
    count: (v: V) => number,
    label: (v: V) => string = (v) => v,
  ) => (
    <FilterGroup title={title} bare className={section}>
      {values.map((value) => (
        <li key={value}>
          <FilterLink
            to={{ search: networkSearch('all', { ...filters, ...toggleNetworkFilter(filters, key, value) }, view) }}
            selected={(filters[key] as string[]).includes(value)}
            check
            count={count(value)}
            onNavigate={onNavigate}
          >
            {label(value)}
          </FilterLink>
        </li>
      ))}
    </FilterGroup>
  )

  const groups = (
    <>
      {group<OrgKind>(
        'Organization type',
        'kinds',
        ['provider', 'community-partner'],
        (k) => orgs.filter((o) => o.kind === k).length,
        (k) => ORG_KIND_LABELS[k],
      )}
      {group<Category>('Resources they offer', 'categories', Object.keys(CATEGORIES) as Category[], (c) =>
        providers.filter((o) => o.categories.includes(c)).length,
      )}
      {group('Community goals they support', 'goals', COMMUNITY_GOALS, (g) => providers.filter((o) => o.goals.includes(g)).length)}
      {group('Who they serve', 'audiences', AUDIENCES, (a) => orgs.filter((o) => o.audiences.includes(a)).length)}
      {group('What they help with', 'barriers', BARRIERS, (b) => providers.filter((o) => o.barriers.includes(b)).length)}
      {group('State', 'states', states, (s) => orgs.filter((o) => o.state === s).length)}
    </>
  )

  if (bare) return <div className="flex flex-col gap-8">{groups}</div>
  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-lg font-semibold">Filters</h2>
        </CardTitle>
        <CardDescription>Choices in one group widen results. Different groups narrow them.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">{groups}</CardContent>
    </Card>
  )
}
