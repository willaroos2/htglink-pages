import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { explorePaths, myResourcesPaths } from '@/app/paths'
import { TileHeading } from '@/components/home/tile-heading'
import { ResourceCard } from '@/components/resource/resource-card'
import { Card } from '@/components/ui/card'
import type { SavedRow } from '@/domain/selectors'
import { STATUSES, STATUS_LABELS, type CommunityPartnerId, type DemoData } from '@/domain/types'
import { plural } from '@/lib/format'

/** How many resources in use Home shows; the rest are in My Resources. */
const SHOWN = 4

/** How many viewed resources Pick up where you left off shows. */
const PICK_UP = 3

/** Currently using: resources in use, then My Resources by status (home feed mockup). */
export function CurrentlyUsing({ rows, className }: { rows: SavedRow[]; className?: string }) {
  const inUse = rows.filter((r) => r.item.status === 'currently_using')

  return (
    <Card role="region" aria-labelledby="quick-title" className={className}>
      <div className="flex flex-col gap-1 px-(--card-spacing)">
        <TileHeading id="quick-title" title="Currently using" />
        <p className="text-muted-foreground">{plural(inUse.length, 'resource')} from your lists</p>
      </div>
      <div className="flex flex-col gap-5 px-(--card-spacing)">
        {inUse.length ? (
          <ul className="grid gap-3 md:grid-cols-2">
            {inUse.slice(0, SHOWN).map((row) => {
              return (
                <li key={row.item.id}>
                  <ResourceCard size="sm" resource={row.resource} provider={{ id: row.resource.provider_id, name: row.providerName }} to={explorePaths.resource(row.resource.id)} />
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="text-muted-foreground">Set a saved resource to “Currently using” and it will show here.</p>
        )}
        <div className="border-t pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <p className="text-sm font-semibold text-muted-foreground">My Resources by status</p>
            <Link to={myResourcesPaths.home} className="inline-flex items-center gap-1.5 text-sm font-semibold hover:underline">
              My Resources
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <ul className="mt-2 flex flex-wrap gap-2">
            {STATUSES.map((status) => (
              <li key={status}>
                <Link
                  to={myResourcesPaths.status(status)}
                  className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-muted px-3.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-border hover:text-foreground"
                >
                  {STATUS_LABELS[status]}
                  <b className="font-semibold text-foreground">{rows.filter((r) => r.item.status === status).length}</b>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  )
}

/** Pick up where you left off: the resources you opened last, as the same tiles as Currently using. */
export function PickUp({ data, cpId, className }: { data: DemoData; cpId: CommunityPartnerId; className?: string }) {
  const viewed = data.recentViews
    .filter((v) => v.community_partner_id === cpId)
    .reverse()
    .flatMap((v) => data.resources.find((r) => r.id === v.resource_id) ?? [])
    .slice(0, PICK_UP)
  return (
    <Card role="region" aria-labelledby="pickup-title" className={className}>
      <div className="flex flex-col gap-1 px-(--card-spacing)">
        <TileHeading id="pickup-title" title="Pick up where you left off" />
        <p className="text-muted-foreground">Last three resources viewed</p>
      </div>
      {viewed.length ? (
        <ul aria-label="Resources you viewed last" className="flex flex-col gap-2.5 px-(--card-spacing)">
          {viewed.map((resource) => (
            <li key={resource.id}>
              <ResourceCard size="sm" resource={resource} provider={data.providers.find((p) => p.id === resource.provider_id)} to={explorePaths.resource(resource.id)} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="px-(--card-spacing) text-muted-foreground">Resources you open will show here.</p>
      )}
    </Card>
  )
}
