import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { explorePaths } from '@/app/paths'
import { NotInterestedMenu } from '@/components/explore/not-interested-menu'
import { FilterChips } from '@/components/filters/filter-chips'
import { ResourceCard } from '@/components/resource/resource-card'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  exploreSearch,
  filterTags,
  hasFilters,
  hiddenIds,
  newPicks,
  noFilters,
  recommendations,
  topMatches,
  type ExploreFilters,
} from '@/domain/explore'
import { resourceRating } from '@/domain/selectors'
import type { CommunityPartnerId, DemoData, Resource } from '@/domain/types'
import { plural } from '@/lib/format'
import { useDemoStore } from '@/store/demo-store'

type TabId = 'first' | 'used' | 'rated' | 'new'

interface ExplorePicksProps {
  data: DemoData
  cpId: CommunityPartnerId
  /** The tiles picked above on Explore. */
  filters: ExploreFilters
  /** Changes the picks, for example when a tag is removed. */
  onChange: (next: Partial<ExploreFilters>) => void
}

/**
 * "Picked for you", below Explore's tiles (user decision, December 2026). With no tiles picked,
 * its tabs are the recommendation rows and the newest resources. Once tiles are picked, the
 * first tab becomes Top matches for them, and the other tabs are narrowed to them too. All
 * resources, top right, opens Resources with the same filters.
 */
export function ExplorePicks({ data, cpId, filters, onChange }: ExplorePicksProps) {
  const clearNotInterested = useDemoStore((s) => s.clearNotInterested)
  const [tab, setTab] = useState<TabId>('first')
  const filtered = hasFilters(filters)
  const rows = recommendations(data, cpId, filters)
  const hidden = hiddenIds(data, cpId).size
  const tabs: { id: TabId; label: string }[] = [
    { id: 'first', label: filtered ? 'Top matches' : 'For your audience' },
    { id: 'used', label: 'Used by organizations like yours' },
    { id: 'rated', label: 'Highest rated' },
    { id: 'new', label: 'New' },
  ]
  const shown = (): { reason?: string; resources: Resource[] } => {
    const row = (id: 'audience' | 'used' | 'rated') => rows.find((r) => r.id === id)!
    switch (tab) {
      case 'first':
        return filtered ? { resources: topMatches(data, cpId, filters) } : row('audience')
      case 'used':
      case 'rated':
        return row(tab)
      case 'new':
        return {
          reason: 'The latest resources on The Link, newest first.',
          resources: newPicks(data, cpId, filters),
        }
    }
  }

  const renderCard = (r: Resource, size: 'sm' | 'md') => (
    <ResourceCard
      size={size}
      resource={r}
      provider={data.providers.find((p) => p.id === r.provider_id)}
      rating={resourceRating(data, r.id)}
      to={explorePaths.resource(r.id)}
      tags={size === 'sm' ? true : undefined}
      save={size === 'sm' ? 'icon' : undefined}
      {...(size === 'md'
        ? {
            save: 'compact' as const,
            status: true,
            menu: <NotInterestedMenu resource={r} labelled />,
          }
        : {})}
    />
  )

  const panel = ({ reason, resources }: { reason?: string; resources: Resource[] }) => (
    <>
      {reason && <p className="text-sm text-muted-foreground">{reason}</p>}
      {resources.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          {filtered
            ? 'Nothing here matches what you picked. Try another tab or fewer choices.'
            : 'Nothing new to suggest here right now.'}
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
          {/* The first pick leads, as the full card. The rest follow as compact cards. */}
          <div className="xl:col-span-1">{renderCard(resources[0], 'md')}</div>
          {resources.length > 1 && (
            <ul className="grid grid-cols-1 content-start gap-3 sm:grid-cols-2 xl:col-span-2">
              {resources.slice(1).map((r) => (
                <li key={r.id}>{renderCard(r, 'sm')}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </>
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-xl font-semibold tracking-tight">Picked for you</h2>
        </CardTitle>
        <CardAction>
          {/* Every result for the picks, with all the filters. */}
          <Button asChild variant="ghost" size="sm">
            <Link to={{ pathname: explorePaths.resources, search: exploreSearch('browse', filters) }}>
              All resources
              <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <div
            role="group"
            aria-label="Show picks by type"
            className="-mx-1 flex gap-2 overflow-x-auto px-1 py-1 md:flex-wrap md:overflow-visible"
          >
            {tabs.map((t) => (
              <Button
                key={t.id}
                variant={tab === t.id ? 'default' : 'outline'}
                aria-pressed={tab === t.id}
                onClick={() => setTab(t.id)}
                className="shrink-0"
              >
                {t.label}
              </Button>
            ))}
          </div>
          {/* The tiles picked above, as on Resources: they narrow every tab. */}
          <FilterChips
            chips={filterTags(filters).map((c) => ({
              id: c.label,
              label: c.label,
              onRemove: () => onChange(c.clear),
            }))}
            onClearAll={() => onChange(noFilters())}
          />
          <div className="flex flex-col gap-4">{panel(shown())}</div>
        </div>
        {hidden > 0 && (
          <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            You've hidden {plural(hidden, 'recommendation')}.
            <Button variant="link" size="sm" className="h-auto p-0" onClick={() => clearNotInterested()}>
              Show {hidden === 1 ? 'it' : 'them'} again
            </Button>
          </p>
        )}
      </CardContent>
    </Card>
  )
}
