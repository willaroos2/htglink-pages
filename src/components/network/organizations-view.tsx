import { Network, Search, SlidersHorizontal } from 'lucide-react'
import { useMemo } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { toast } from 'sonner'
import { networkPath } from '@/app/paths'
import { FilterChips } from '@/components/filters/filter-chips'
import { FiltersLayout } from '@/components/filters/filters-layout'
import { NetworkSidebar } from '@/components/network/network-sidebar'
import { OrgResult } from '@/components/network/org-result'
import { RecommendedOrgs } from '@/components/network/recommended-orgs'
import { Button } from '@/components/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  NETWORK_SORTS,
  ORG_KIND_LABELS,
  activeNetworkFilters,
  matchesNetwork,
  networkOrgs,
  networkSearch,
  networkStates,
  noNetworkFilters,
  readNetworkFilters,
  recommendedOrgs,
  sortNetwork,
  tabOrgs,
  toggleNetworkFilter,
  type NetworkFilterKey,
  type NetworkFilters,
  type NetworkOrg,
  type NetworkSort,
  type NetworkTab,
  type OrgKind,
} from '@/domain/network'
import type { AccountType } from '@/domain/types'
import { plural } from '@/lib/format'
import { signedInOrganization, useDemoStore } from '@/store/demo-store'

interface OrganizationsViewProps {
  /** All organizations (on Explore) lists those you're not linked to; My Links (on My Network) lists those you are. */
  mode: NetworkTab
  accountType: AccountType
  /** The view name Explore gives the URL, so filters stay on its Organizations tab. */
  view?: string
}

/**
 * Organizations as a list with Explore-style filters on the left: Explore's Organizations tab
 * (user decision, December 2026) and My Network's My Links. The filters live in the URL.
 */
export function OrganizationsView({ mode, accountType, view }: OrganizationsViewProps) {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const data = useDemoStore((s) => s.data)
  const viewerId = useDemoStore((s) => signedInOrganization(s.session))

  const filters = readNetworkFilters(params)
  const all = useMemo(() => networkOrgs(data, viewerId), [data, viewerId])
  const pool = tabOrgs(all, mode)
  const results = sortNetwork(pool.filter((o) => matchesNetwork(o, filters)), filters.sort)

  const go = (next: Partial<NetworkFilters> = {}, replace = false) =>
    navigate({ search: networkSearch('all', { ...filters, ...next }, view) }, { replace, preventScrollReset: true })
  const findOrganizations = () => navigate({ pathname: `/${accountType}/explore`, search: networkSearch('all', {}, 'organizations') })

  const onLinkChange = (org: NetworkOrg, linked: boolean) => {
    if (linked && mode === 'all') {
      toast(`Linked with ${org.name}`, { action: { label: 'View in My Links', onClick: () => navigate(networkPath(accountType)) } })
    } else if (!linked && mode === 'links') {
      toast(`Unlinked from ${org.name}`)
    }
  }

  // States in this list, plus any picked, so none shows a count of 0.
  const states = [...new Set([...networkStates(pool), ...filters.states])].sort()

  const sidebar = (bare: boolean, onNavigate?: () => void) => (
    <NetworkSidebar view={view} filters={filters} orgs={pool} states={states} bare={bare} onNavigate={onNavigate} />
  )

  const chipLabel = (key: NetworkFilterKey, value: string) =>
    key === 'kinds' ? ORG_KIND_LABELS[value as OrgKind] : value
  const keys: NetworkFilterKey[] = ['kinds', 'categories', 'goals', 'audiences', 'barriers', 'states']
  const chips = keys.flatMap((key) =>
    (filters[key] as string[]).map((value) => ({
      id: `${key}:${value}`,
      label: chipLabel(key, value),
      onRemove: () => go(toggleNetworkFilter(filters, key, value)),
    })),
  )
  const active = activeNetworkFilters(filters)

  const recommendations = mode === 'all' ? recommendedOrgs(data, viewerId, all) : []

  return (
    <>
      <RecommendedOrgs recommendations={recommendations} accountType={accountType} onLinkChange={onLinkChange} />

      <FiltersLayout
        header={(filtersButton) => (
          <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex flex-col gap-1">
              <h2 className="font-heading text-xl font-semibold tracking-tight">{mode === 'all' ? 'All organizations' : 'My Links'}</h2>
              {/* Not shown (user decision), but still announced to screen readers as filters change. */}
              <p className="sr-only" aria-live="polite">
                {plural(results.length, 'organization')}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {filtersButton}
              <InputGroup className="w-full sm:w-72">
                <InputGroupAddon>
                  <Search />
                </InputGroupAddon>
                <InputGroupInput
                  type="search"
                  aria-label="Search organizations"
                  placeholder="Search by name, place or who they serve"
                  value={filters.query}
                  onChange={(e) => go({ query: e.target.value }, true)}
                />
              </InputGroup>
              <Select value={filters.sort} onValueChange={(v) => go({ sort: v as NetworkSort })}>
                <SelectTrigger className="w-60" aria-label="Sort by">
                  <span className="text-muted-foreground">Sort:</span>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(NETWORK_SORTS) as NetworkSort[]).map((s) => (
                    <SelectItem key={s} value={s}>
                      {NETWORK_SORTS[s]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}
        sidebar={sidebar}
        description="Narrow by organization type, what they offer, who they serve or where they are."
        activeCount={active}
      >
        {() => (
          <>
            <FilterChips chips={chips} onClearAll={() => go(noNetworkFilters)} />

            {results.length === 0 ? (
              <NoResults mode={mode} filtered={active > 0} onClear={() => go(noNetworkFilters)} onFind={findOrganizations} />
            ) : (
              <ul className="flex flex-col gap-4">
                {results.map((org) => (
                  <li key={org.id}>
                    <OrgResult org={org} accountType={accountType} onLinkChange={onLinkChange} />
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </FiltersLayout>
    </>
  )
}

interface NoResultsProps {
  mode: NetworkTab
  filtered: boolean
  onClear: () => void
  onFind: () => void
}

function NoResults({ mode, filtered, onClear, onFind }: NoResultsProps) {
  if (filtered) {
    return (
      <Empty className="border border-dashed">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <SlidersHorizontal />
          </EmptyMedia>
          <EmptyTitle>No organizations match</EmptyTitle>
          <EmptyDescription>Try removing a filter or searching for something broader.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="outline" onClick={onClear}>
            Clear filters
          </Button>
        </EmptyContent>
      </Empty>
    )
  }
  return (
    <Empty className="border border-dashed">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Network />
        </EmptyMedia>
        <EmptyTitle>{mode === 'links' ? 'No links yet' : 'You’re linked with everyone'}</EmptyTitle>
        <EmptyDescription>
          {mode === 'links' ? 'Link with organizations to see them here.' : 'Every organization on The Link is in My Links.'}
        </EmptyDescription>
      </EmptyHeader>
      {mode === 'links' && (
        <EmptyContent>
          <Button variant="outline" onClick={onFind}>
            Find organizations
          </Button>
        </EmptyContent>
      )}
    </Empty>
  )
}
