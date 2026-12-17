import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { explorePaths } from '@/app/paths'
import { NotInterestedMenu } from '@/components/explore/not-interested-menu'
import { ResourceCard } from '@/components/resource/resource-card'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { hiddenIds, newPicks, recommendations } from '@/domain/explore'
import { resourceRating } from '@/domain/selectors'
import type { CommunityPartnerId, DemoData, Resource } from '@/domain/types'
import { plural } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'

/** The shelf's tabs: the three recommendation rows, then the newest resources. */
const TABS = [
  { id: 'audience', label: 'For your audience' },
  { id: 'used', label: 'Used by organizations like yours' },
  { id: 'rated', label: 'Highest rated' },
  { id: 'new', label: 'New' },
] as const

/**
 * "Picked for you": a first shelf of resources chosen before anyone searches, folded away with
 * Hide. The same picks as the old Recommended for you tab, plus the newest resources.
 */
export function ExplorePicks({ data, cpId }: { data: DemoData; cpId: CommunityPartnerId }) {
  const clearNotInterested = useDemoStore((s) => s.clearNotInterested)
  const [open, setOpen] = useState(true)
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('audience')
  const rows = recommendations(data, cpId)
  const hidden = hiddenIds(data, cpId).size

  const renderCard = (r: Resource, size: 'sm' | 'md') => (
    <ResourceCard
      size={size}
      resource={r}
      provider={data.providers.find((p) => p.id === r.provider_id)}
      rating={resourceRating(data, r.id)}
      to={explorePaths.resource(r.id)}
      tags={size === 'sm' ? true : undefined}
      save={size === 'sm' ? 'icon' : undefined}
      {...(size === 'md' ? { save: 'compact' as const, status: true, menu: <NotInterestedMenu resource={r} labelled /> } : {})}
    />
  )

  const panel = (reason: string, resources: Resource[]) => (
    <>
      <p className="text-sm text-muted-foreground">{reason}</p>
      {resources.length === 0 ? (
        <p className="text-sm text-muted-foreground">Nothing new to suggest here right now.</p>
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
          <Button variant="ghost" size="sm" aria-expanded={open} aria-controls="explore-picks" onClick={() => setOpen(!open)}>
            {open ? 'Hide' : 'Show'}
            <ChevronDown data-icon="inline-end" className={cn('transition-transform', open && 'rotate-180')} />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent id="explore-picks" hidden={!open}>
        <div className="flex flex-col gap-4">
          <div
            role="group"
            aria-label="Show picks by type"
            className="-mx-1 flex gap-2 overflow-x-auto px-1 py-1 md:flex-wrap md:overflow-visible"
          >
            {TABS.map((t) => (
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
          <div className="flex flex-col gap-4">
            {tab === 'new'
              ? panel('The latest resources on The Link, newest first.', newPicks(data, cpId))
              : rows.filter((row) => row.id === tab).map((row) => panel(row.reason, row.resources))}
          </div>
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
