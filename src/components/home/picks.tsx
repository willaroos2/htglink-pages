import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { explorePaths } from '@/app/paths'
import { NotInterestedMenu } from '@/components/explore/not-interested-menu'
import { TileHeading } from '@/components/home/tile-heading'
import { ResourceCard } from '@/components/resource/resource-card'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { exploreSearch, hiddenIds, recommendations } from '@/domain/explore'
import { resourceRating } from '@/domain/selectors'
import { COMMUNITY_GOALS, type CommunityPartnerId, type DemoData, type Resource } from '@/domain/types'

interface Pick {
  resource: Resource
  why: string
}

/** One pick from each recommendation row, topped up from the rest, with why it was picked. */
function picksFor(data: DemoData, cpId: CommunityPartnerId): Pick[] {
  const me = data.communityPartners.find((c) => c.id === cpId)
  const mine = new Set((me?.populations_served ?? []).map((p) => p.toLowerCase()))
  const rows = recommendations(data, cpId)
  const why = (rowId: string, resource: Resource): string => {
    if (rowId === 'audience') {
      const provider = data.providers.find((p) => p.id === resource.provider_id)
      const shared = (provider?.populations_served ?? []).filter((p) => mine.has(p.toLowerCase())).slice(0, 2)
      if (shared.length) return `Serves communities you serve: ${shared.join(' and ')}.`
    }
    return rowId === 'used' ? 'Used by organizations like yours.' : rowId === 'rated' ? 'Rated 4 or more by organizations like yours.' : 'Fits your target audience.'
  }
  const chosen: Pick[] = []
  const seen = new Set<string>()
  const add = (rowId: string, resource: Resource) => {
    if (chosen.length >= 3 || seen.has(resource.id)) return
    seen.add(resource.id)
    chosen.push({ resource, why: why(rowId, resource) })
  }
  rows.forEach((row) => row.resources[0] && add(row.id, row.resources[0]))
  rows.forEach((row) => row.resources.forEach((r) => add(row.id, r)))
  return chosen
}

/** Find something new (goal chips and Help me find a resource) beside Picked for you (home feed mockup). */
export function Picks({ data, cpId, className }: { data: DemoData; cpId: CommunityPartnerId; className?: string }) {
  // Fixed when the page opens, so saving a pick doesn't make its card vanish.
  const [picks] = useState(() => picksFor(data, cpId))
  const hidden = hiddenIds(data, cpId)
  const shown = picks.filter((p) => !hidden.has(p.resource.id))
  // Goals the picks support first, then the rest of the set list.
  const goals = [...new Set([...picks.flatMap((p) => p.resource.community_goals), ...COMMUNITY_GOALS])].slice(0, 3)

  return (
    <div className={className}>
      <div className="grid grid-cols-1 items-start gap-4 md:gap-5 lg:grid-cols-4 lg:gap-6">
        <Card role="region" aria-labelledby="find-title" className="bg-muted">
          <div className="flex flex-col gap-1 px-(--card-spacing)">
            <TileHeading id="find-title" title="Find something new" />
            <p className="text-muted-foreground">Start with what you want to get done.</p>
          </div>
          <ul className="flex flex-wrap gap-2 px-(--card-spacing)">
            {goals.map((goal) => (
              <li key={goal}>
                <Button asChild variant="outline" size="sm" className="h-auto min-h-8 py-1.5 text-left whitespace-normal">
                  <Link to={{ pathname: explorePaths.home, search: exploreSearch('browse', { goals: [goal] }) }}>{goal}</Link>
                </Button>
              </li>
            ))}
          </ul>
          <div className="px-(--card-spacing)">
            <Button asChild className="w-full">
              <Link to={explorePaths.find}>
                Help me find a resource
                <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
          </div>
        </Card>

        <section aria-labelledby="picks-title" className="flex min-w-0 flex-col gap-3 lg:col-span-3">
          <TileHeading id="picks-title" title="Picked for you" to={explorePaths.resources} linkLabel="All resources" className="px-1">
            <p className="text-sm text-muted-foreground md:hidden">Swipe for all</p>
          </TileHeading>
          <ul className="-mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-3 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:gap-6">
            {shown.map(({ resource, why }) => (
              <li key={resource.id} className="flex w-5/6 shrink-0 snap-start md:w-auto">
                <ResourceCard
                  resource={resource}
                  provider={data.providers.find((p) => p.id === resource.provider_id)}
                  rating={resourceRating(data, resource.id)}
                  to={explorePaths.resource(resource.id)}
                  reason={why}
                  save="compact"
                  status
                  menu={<NotInterestedMenu resource={resource} labelled />}
                />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
