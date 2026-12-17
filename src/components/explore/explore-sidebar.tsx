import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FilterGroup, FilterLink } from '@/components/filters/filter-group'
import {
  exploreSearch,
  pickedSubs,
  toggleCategory,
  toggleFilter,
  toggleSubcategory,
  type ExploreFilters,
  type ExploreListKey,
  type ExploreNavState,
} from '@/domain/explore'
import { AUDIENCES, BARRIERS, CATEGORIES, COMMUNITY_GOALS, type Category, type DemoData, type Resource } from '@/domain/types'

interface ExploreSidebarProps {
  data: DemoData
  filters: ExploreFilters
  /** Inside the phone and tablet sheet: no cards, and picking something closes the sheet. */
  bare?: boolean
  onNavigate?: () => void
}

/**
 * The filters on Resources (from the wireframe for Explore, before the split): resources by type
 * (a picked type lists its subcategories), by community goal, who it's for and what it helps
 * with (user decision). All are multi-select (user decision): picking one adds to the filters. Saved searches
 * are in the dropdown above the results, not here (user decision, December 2026).
 * Every choice is a link to the Browse tab, so it goes into history.
 */
export function ExploreSidebar({ data, filters, bare = false, onNavigate }: ExploreSidebarProps) {
  const base = filters
  // A filter picked here ends results from Help me find a resource: the banner goes, and Explore
  // points to Saved searches, where the search still is (user decision).
  const to = (next: Partial<ExploreFilters>) => ({ search: exploreSearch('browse', { ...base, ...next, fromFind: '' }) })
  const leaving: ExploreNavState | undefined = base.fromFind ? { findMoved: true } : undefined
  // On the page the groups are sections of one card, split by lines; in the sheet they are plain sections.
  const section = bare ? undefined : 'border-t pt-5 first:border-t-0 first:pt-0'
  const count = (match: (r: Resource) => boolean) => data.resources.filter(match).length
  /** A multi-select group whose values each resource lists (goals, audiences, barriers). */
  const checkGroup = <K extends ExploreListKey>(
    title: string,
    key: K,
    values: readonly ExploreFilters[K][number][],
    of: (r: Resource) => readonly string[],
  ) => (
    <FilterGroup title={title} bare className={section}>
      {values.map((value) => (
        <li key={value}>
          <FilterLink
            to={to(toggleFilter(base, key, value))}
            selected={(filters[key] as string[]).includes(value)}
            check
            count={count((r) => of(r).includes(value))}
            onNavigate={onNavigate}
            state={leaving}
          >
            {value}
          </FilterLink>
        </li>
      ))}
    </FilterGroup>
  )

  const groups = (
    <>
      <FilterGroup title="Resources by type" bare className={section}>
        {(Object.keys(CATEGORIES) as Category[]).map((category) => {
          const picked = filters.categories.includes(category)
          const subs = pickedSubs(filters, category)
          return (
            <li key={category}>
              <FilterLink
                to={to(toggleCategory(base, category))}
                selected={picked && subs.length === 0}
                emphasis={picked}
                count={count((r) => r.category === category)}
                onNavigate={onNavigate}
                state={leaving}
              >
                {category}
              </FilterLink>
              {picked && (
                <ul className="mt-1 mb-2 ml-3 flex flex-col border-l pl-2">
                  {CATEGORIES[category].map((sub) => (
                    <li key={sub}>
                      <FilterLink
                        to={to(toggleSubcategory(base, sub))}
                        selected={subs.includes(sub)}
                        check
                        count={count((r) => r.subcategory === sub)}
                        onNavigate={onNavigate}
                        state={leaving}
                      >
                        {sub}
                      </FilterLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </FilterGroup>

      {checkGroup('Resources by community goal', 'goals', COMMUNITY_GOALS, (r) => r.community_goals)}
      {checkGroup('Who it’s for', 'audiences', AUDIENCES, (r) => r.audiences)}
      {checkGroup('What it helps with', 'barriers', BARRIERS, (r) => r.barriers)}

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
