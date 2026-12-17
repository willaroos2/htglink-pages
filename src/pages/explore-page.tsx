import { ArrowLeft, Bookmark, ChevronDown, Compass, RotateCcw, SlidersHorizontal, X } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { explorePaths, myResourcesPaths } from '@/app/paths'
import { ExplorePicks } from '@/components/explore/explore-picks'
import { GoalTiles } from '@/components/explore/goal-tiles'
import { TypeTiles } from '@/components/explore/type-tiles'
import type { ScreenPageProps } from '@/pages/screen-page'
import { ExploreSidebar } from '@/components/explore/explore-sidebar'
import { FilterChips } from '@/components/filters/filter-chips'
import { FiltersLayout } from '@/components/filters/filters-layout'
import { ResourceCard } from '@/components/resource/resource-card'
import { PageHeader } from '@/components/layout/page-header'
import { OrganizationsView } from '@/components/network/organizations-view'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  exploreSearch,
  filterResources,
  hasFilters,
  pickedSubs,
  readExploreView,
  readFilters,
  sameFilters,
  sortResources,
  toggleCategory,
  toggleFilter,
  toggleSubcategory,
  type ExploreFilters,
  type ExploreNavState,
} from '@/domain/explore'
import { guidedSearchFilters } from '@/domain/guided-search'
import { resourceRating, savedByCount } from '@/domain/selectors'
import { EXPLORE_SORTS, type DemoData, type ExploreSort, type GuidedSearch, type Resource } from '@/domain/types'
import { plural } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'

/**
 * Explore for Community Partners, with two views (user decision, December 2026): Resources, and
 * Organizations to link with. Switching views starts a fresh set of filters.
 */
export function ExplorePage({ accountType }: ScreenPageProps) {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const view = readExploreView(params)
  return (
    <>
      <PageHeader title="Explore" />

      <Tabs value={view} onValueChange={(v) => navigate({ search: v === 'organizations' ? '?view=organizations' : '' })}>
        <TabsList variant="line">
          <TabsTrigger value="resources">Resources</TabsTrigger>
          <TabsTrigger value="organizations">Organizations</TabsTrigger>
        </TabsList>
      </Tabs>

      {view === 'resources' ? <ResourcesView /> : <OrganizationsView mode="all" accountType={accountType} view="organizations" />}
    </>
  )
}

/**
 * Explore for Community Partners, from the wireframes:
 * The Resources view: community goal tiles, a shelf of picks, then All resources with its
 * filters (type, community goal, audience, what it helps with, saved searches). Filters live in the URL.
 */
function ResourcesView() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const data = useDemoStore((s) => s.data)
  const cpId = useDemoStore((s) => s.session.communityPartnerId)
  const guidedSearches = useDemoStore(
    useShallow((s) => s.data.guidedSearches.filter((x) => x.community_partner_id === s.session.communityPartnerId)),
  )
  const recordSearch = useDemoStore((s) => s.recordSearch)

  const filters = readFilters(params)
  const go = (next: Partial<ExploreFilters> = {}, state?: ExploreNavState) =>
    navigate({ search: exploreSearch('browse', { ...filters, ...next }) }, { state })

  const pick = (next: Partial<ExploreFilters>, scroll: boolean) => {
    go({ ...next, fromFind: '' }, filters.fromFind ? { findMoved: true } : undefined)
    if (scroll) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      document.getElementById('all-resources')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    }
  }

  const sidebar = (bare: boolean, onNavigate?: () => void) => (
    <ExploreSidebar data={data} filters={filters} guidedSearches={guidedSearches} bare={bare} onNavigate={onNavigate} />
  )
  // Remember the last filtered search, for "Continue your last search" on Home.
  const search = hasFilters(filters) ? exploreSearch('browse', filters).slice(1) : null
  useEffect(() => {
    if (search) recordSearch(search)
  }, [search, recordSearch])

  const activeCount =
    (filters.query ? 1 : 0) + filters.categories.length + filters.goals.length + filters.audiences.length + filters.barriers.length

  return (
    <>
      {/* The tiles are shortcuts to the filters below. Like the sidebar, picking one ends results from Help me find a resource,
          and picking (not unpicking) takes you to the results (user decision). */}
      <GoalTiles picked={filters.goals} onToggle={(goal) => pick(toggleFilter(filters, 'goals', goal), !filters.goals.includes(goal))} />

      <TypeTiles
        filters={filters}
        onToggleCategory={(category) => pick(toggleCategory(filters, category), !filters.categories.includes(category))}
        onToggleSub={(sub) => pick(toggleSubcategory(filters, sub), !filters.subcategories.includes(sub))}
      />

      <ExplorePicks data={data} cpId={cpId} />

      <FiltersLayout
        header={(filtersButton) => (
          <ResultsHeader data={data} filters={filters} guidedSearches={guidedSearches} go={go} filtersButton={filtersButton} />
        )}
        sidebar={sidebar} description="Filter by type, community goal, audience or a saved search." activeCount={activeCount}>
        {() => <Browse data={data} filters={filters} guidedSearches={guidedSearches} go={go} />}
      </FiltersLayout>
    </>
  )
}

interface BrowseProps {
  data: DemoData
  filters: ExploreFilters
  guidedSearches: GuidedSearch[]
  go: (next?: Partial<ExploreFilters>, state?: ExploreNavState) => void
  filtersButton: ReactNode
}

/** The All resources heading, top left, with the count, sort and saved searches. */
function ResultsHeader({ data, filters, guidedSearches, go, filtersButton }: BrowseProps) {
  const location = useLocation()
  const findMoved = Boolean((location.state as ExploreNavState | null)?.findMoved)
  const count = filterResources(data, filters).length
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
      <div className="flex flex-col gap-1">
        <h2 id="all-resources" className="scroll-mt-20 font-heading text-xl font-semibold tracking-tight">All resources</h2>
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {plural(count, 'resource')}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {filtersButton}
        <Select value={filters.sort} onValueChange={(v) => go({ sort: v as ExploreSort })}>
          <SelectTrigger className="w-48" aria-label="Sort by">
            <span className="text-muted-foreground">Sort:</span>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {(Object.keys(EXPLORE_SORTS) as ExploreSort[]).map((s) => (
              <SelectItem key={s} value={s}>
                {EXPLORE_SORTS[s]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            {/* The key replays the nudge each time a search moves here. */}
            <Button key={findMoved ? location.key : 'still'} variant="outline" className={cn(findMoved && 'find-nudge')}>
              <Bookmark data-icon="inline-start" />
              Saved searches
              <ChevronDown data-icon="inline-end" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            {/* Searches are saved only from Help me find a resource (user decision). */}
            {guidedSearches.length === 0 ? (
              <p className="px-2 py-1.5 text-sm text-muted-foreground">
                No saved searches yet. Help me find a resource saves them.
              </p>
            ) : (
              guidedSearches.map((g) => (
                <DropdownMenuItem key={g.id} onSelect={() => go(guidedSearchFilters(g))}>
                  <Compass />
                  {g.name}
                </DropdownMenuItem>
              ))
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}

function Browse({ data, filters, guidedSearches, go }: Omit<BrowseProps, 'filtersButton'>) {
  const location = useLocation()
  // Results from Help me find a resource just ended: point to Saved searches (user decision).
  const findMoved = Boolean((location.state as ExploreNavState | null)?.findMoved)
  const fromFind = guidedSearches.find((g) => g.id === filters.fromFind)
  const results = sortResources(data, filterResources(data, filters), filters.sort)
  const chips: { label: string; clear: Partial<ExploreFilters> }[] = []
  if (filters.query) chips.push({ label: `“${filters.query}”`, clear: { query: '' } })
  // A type with subcategories picked shows only those; removing the last one removes the type too.
  for (const category of filters.categories) {
    const subs = pickedSubs(filters, category)
    if (!subs.length) chips.push({ label: category, clear: toggleCategory(filters, category) })
    for (const sub of subs) {
      chips.push({ label: sub, clear: subs.length === 1 ? toggleCategory(filters, category) : toggleSubcategory(filters, sub) })
    }
  }
  for (const key of ['goals', 'audiences', 'barriers'] as const) {
    for (const value of filters[key]) chips.push({ label: value, clear: toggleFilter(filters, key, value) })
  }
  const clearAll = { query: '', categories: [], subcategories: [], goals: [], audiences: [], barriers: [] }
  /** The removable filter chips: on the page, or inside the Help me find a resource banner. */
  const chipList = (inBanner: boolean) => (
    <FilterChips
      chips={chips.map((c) => ({ id: c.label, label: c.label, onRemove: () => go(c.clear) }))}
      onClearAll={() => go(clearAll)}
      onMuted={inBanner}
    />
  )

  return (
    <>
      {findMoved && (
        <p role="status" className="sr-only">
          Your search from Help me find a resource is under Saved searches.
        </p>
      )}

      {fromFind ? (
        <FromFindBanner
          search={fromFind}
          filters={filters}
          chips={chips.length > 0 && chipList(true)}
          onReset={() => go({ ...guidedSearchFilters(fromFind), sort: filters.sort })}
          onDismiss={() => go({ fromFind: '' }, { findMoved: true })}
        />
      ) : (
        chipList(false)
      )}

      {results.length === 0 ? (
        <Empty className="border border-dashed">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SlidersHorizontal />
            </EmptyMedia>
            <EmptyTitle>No resources match</EmptyTitle>
            <EmptyDescription>Try removing a filter or searching for something broader.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline" onClick={() => go(clearAll)}>
              Clear filters
            </Button>
          </EmptyContent>
        </Empty>
      ) : (
        <ResultList data={data} resources={results} />
      )}
    </>
  )
}

interface FromFindBannerProps {
  search: GuidedSearch
  filters: ExploreFilters
  chips: ReactNode
  onReset: () => void
  onDismiss: () => void
}

/**
 * Results opened from Help me find a resource (user decision): Refine search (back to that search), the
 * filters it set (folded away to start), Reset once they've changed, and Dismiss. It stays
 * while the partner edits those filters; picking one from the sidebar ends it.
 */
function FromFindBanner({ search, filters, chips, onReset, onDismiss }: FromFindBannerProps) {
  const original = guidedSearchFilters(search)
  const changed = !sameFilters(filters, { ...original, sort: filters.sort })
  const [open, setOpen] = useState('')
  return (
    <section aria-label="Your search" className="flex flex-col rounded-lg bg-muted">
      <div className="flex items-start gap-2 p-3 sm:pl-4">
        <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2 text-sm">
            <Compass aria-hidden className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <span>
              Results from your search <span className="font-medium">{search.name}</span>
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Button asChild variant="outline" size="sm" className="bg-background">
              <Link to={`${explorePaths.find}?${search.search}&saved=${search.id}`}>
                <ArrowLeft data-icon="inline-start" />
                Refine search
              </Link>
            </Button>
          </div>
        </div>
        <Button variant="ghost" size="icon-sm" onClick={onDismiss} aria-label="Dismiss, your search stays under Saved searches">
          <X />
        </Button>
      </div>
      {chips && (
        <Accordion type="single" collapsible value={open} onValueChange={setOpen} className="border-t border-background px-3 sm:px-4">
          <AccordionItem value="filters">
            <div className="flex items-center gap-2">
              <AccordionTrigger className="flex-none">{open ? 'Hide filters' : 'Show filters'}
                {changed && <span className="font-normal text-muted-foreground">(changed)</span>}</AccordionTrigger>
              {changed && (
                <Button variant="ghost" size="sm" className="motion-safe:animate-in motion-safe:fade-in" onClick={onReset}>
                  <RotateCcw data-icon="inline-start" />
                  Reset search
                </Button>
              )}
            </div>
            <AccordionContent className="pb-3">{chips}</AccordionContent>
          </AccordionItem>
        </Accordion>
      )}
    </section>
  )
}

function ResultList({ data, resources }: { data: DemoData; resources: Resource[] }) {
  const cpId = useDemoStore((s) => s.session.communityPartnerId)
  return (
    <ul className="flex flex-col gap-4">
      {resources.map((r) => (
        <li key={r.id}>
          <ResourceCard
            size="lg"
            resource={r}
            provider={data.providers.find((p) => p.id === r.provider_id)}
            rating={resourceRating(data, r.id)}
            to={explorePaths.resource(r.id)}
            savedBy={savedByCount(data, r.id)}
            ownRating={data.feedback.find((f) => f.resource_id === r.id && f.community_partner_id === cpId)?.experience_rating ?? null}
            save="full"
            action={
              <Button asChild>
                <Link to={myResourcesPaths.review(r.id)}>
                  Review resource<span className="sr-only"> {r.name}</span>
                </Link>
              </Button>
            }
          />
        </li>
      ))}
    </ul>
  )
}
