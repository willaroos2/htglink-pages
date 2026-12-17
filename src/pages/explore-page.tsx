import { useNavigate, useSearchParams } from 'react-router'
import { AudienceTiles } from '@/components/explore/audience-tiles'
import { ExplorePicks } from '@/components/explore/explore-picks'
import { GoalTiles } from '@/components/explore/goal-tiles'
import { TypeTiles } from '@/components/explore/type-tiles'
import { PageHeader } from '@/components/layout/page-header'
import { OrganizationsView } from '@/components/network/organizations-view'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  exploreSearch,
  noFilters,
  readExploreView,
  readFilters,
  toggleCategory,
  toggleFilter,
  toggleSubcategory,
  type ExploreFilters,
} from '@/domain/explore'
import type { ScreenPageProps } from '@/pages/screen-page'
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
 * Explore's Resources view, for quick discovery (user decision, December 2026): tiles for
 * community goals, types and who it's for, then Picked for you, narrowed by the tiles picked,
 * with a link to Resources for every result and all the filters. The picks live in the URL.
 */
function ResourcesView() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const data = useDemoStore((s) => s.data)
  const cpId = useDemoStore((s) => s.session.communityPartnerId)
  const yours = data.communityPartners.find((c) => c.id === cpId)?.audiences ?? []

  // Only the groups Explore has tiles for; the rest of the filters are on Resources.
  const read = readFilters(params)
  const filters: ExploreFilters = {
    ...noFilters(),
    categories: read.categories,
    subcategories: read.subcategories,
    goals: read.goals,
    audiences: read.audiences,
  }
  const go = (next: Partial<ExploreFilters>) => navigate({ search: exploreSearch('browse', { ...filters, ...next }) }, { replace: true })

  return (
    <>
      <GoalTiles picked={filters.goals} onToggle={(goal) => go(toggleFilter(filters, 'goals', goal))} />

      <TypeTiles
        filters={filters}
        onToggleCategory={(category) => go(toggleCategory(filters, category))}
        onToggleSub={(sub) => go(toggleSubcategory(filters, sub))}
      />

      <AudienceTiles yours={yours} picked={filters.audiences} onToggle={(audience) => go(toggleFilter(filters, 'audiences', audience))} />

      <ExplorePicks data={data} cpId={cpId} filters={filters} onChange={go} />
    </>
  )
}
