import { ArrowRight, Bookmark, Clock, Search } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { explorePaths } from '@/app/paths'
import { Button } from '@/components/ui/button'
import { describeFilters, describeFiltersShort, exploreSearch, readFilters } from '@/domain/explore'
import { guidedSearchFilters } from '@/domain/guided-search'
import { recentSearchesFor } from '@/domain/selectors'
import type { CommunityPartner, DemoData } from '@/domain/types'

/**
 * The greeting, the big search, and the partner's saved and recent searches (home feed
 * mockup). Search opens Resources, like the search in the top navigation. A saved search opens its
 * results on Resources, as its Saved searches dropdown does, not Help me find a resource (user decision, December 2026).
 */
export function HomeHero({ data, partner }: { data: DemoData; partner?: CommunityPartner }) {
  const navigate = useNavigate()
  const recent = partner ? recentSearchesFor(data, partner.id)[0] : undefined
  const recentFilters = recent ? readFilters(new URLSearchParams(recent.search)) : undefined
  const guided = data.guidedSearches.filter((g) => g.community_partner_id === partner?.id)

  return (
    <section aria-labelledby="ask-title" className="flex flex-col gap-3 py-2 md:py-4">
      <p className="text-muted-foreground">
        Welcome back, <strong className="font-semibold text-foreground">{partner?.name}</strong>
      </p>
      <h1 id="ask-title" className="max-w-4xl font-heading text-2xl font-bold tracking-tight md:text-4xl lg:text-5xl">
        What do you want to get done next?
      </h1>
      <form
        role="search"
        aria-labelledby="ask-title"
        className="mt-2 flex items-center gap-2 rounded-full border-2 bg-card p-1.5 pl-4 shadow-tile focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 md:p-2 md:pl-6"
        onSubmit={(event) => {
          event.preventDefault()
          const query = String(new FormData(event.currentTarget).get('q') ?? '').trim()
          navigate({ pathname: explorePaths.resources, search: exploreSearch('browse', { query }) })
        }}
      >
        <Search className="size-5 shrink-0 text-muted-foreground md:size-6" aria-hidden />
        <label htmlFor="goal" className="sr-only">
          Describe a goal or search for a resource
        </label>
        <input
          id="goal"
          name="q"
          type="search"
          autoComplete="off"
          placeholder="Describe a goal, e.g. reach more seniors"
          className="h-11 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground md:h-12 md:text-lg"
        />
        <Button type="submit" size="lg" className="shrink-0">
          Search
          <ArrowRight data-icon="inline-end" className="max-md:hidden" />
        </Button>
      </form>
      {(guided.length > 0 || recent) && (
        <div className="flex flex-col gap-2 md:flex-row md:items-center">
          <p id="recent-label" className="shrink-0 text-sm font-semibold text-muted-foreground">
            Saved and recent
          </p>
          <ul aria-labelledby="recent-label" className="flex flex-wrap gap-2">
            {guided.map((g) => (
              <li key={g.id} className="min-w-0">
                <Button asChild variant="outline" size="sm" className="max-w-full">
                  <Link to={{ pathname: explorePaths.resources, search: exploreSearch('browse', guidedSearchFilters(g)) }}>
                    <Bookmark data-icon="inline-start" />
                    <span className="sr-only">Saved: </span>
                    <span className="truncate">{g.name}</span>
                  </Link>
                </Button>
              </li>
            ))}
            {recent && recentFilters && (
              <li className="min-w-0">
                <Button asChild variant="outline" size="sm" className="max-w-full">
                  <Link to={{ pathname: explorePaths.resources, search: `?${recent.search}` }} title={describeFilters(recentFilters)}>
                    <Clock data-icon="inline-start" />
                    <span className="sr-only">Recent: </span>
                    <span className="truncate">{describeFiltersShort(recentFilters)}</span>
                  </Link>
                </Button>
              </li>
            )}
          </ul>
        </div>
      )}
    </section>
  )
}
