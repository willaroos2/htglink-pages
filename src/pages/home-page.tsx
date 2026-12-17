import { useState } from 'react'
import { networkPath } from '@/app/paths'
import { CurrentlyUsing, PickUp } from '@/components/home/currently-using'
import { FeedbackHighlight } from '@/components/home/feedback-highlight'
import { HomeHero } from '@/components/home/home-hero'
import { PendingBanner } from '@/components/home/pending-banner'
import { Picks } from '@/components/home/picks'
import { TileHeading } from '@/components/home/tile-heading'
import { UpdateTypeFilter } from '@/components/home/update-type-filter'
import { UpdatesFeed } from '@/components/home/updates-feed'
import { Card } from '@/components/ui/card'
import { HOME_UPDATE_KINDS, feedbackImpact, homeUpdates, type HomeUpdateKind } from '@/domain/home'
import { linkedOrganizationIds, savedRows } from '@/domain/selectors'
import type { CommunityPartnerId, DemoData } from '@/domain/types'
import { plural } from '@/lib/format'
import { toggle } from '@/lib/toggle'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'

/**
 * Community Partner Home, from the home feed mockup (htlink/design exploration/16-combined.html):
 * a greeting and search; feedback waiting; Currently using beside Pick up where you left
 * off; the network's updates beside what the partner's feedback changed; then Find
 * something new and Picked for you. On phones everything stacks, with the highlight above the feed.
 */
export function HomePage() {
  const data = useDemoStore((s) => s.data)
  const cpId = useDemoStore((s) => s.session.communityPartnerId)
  const partner = data.communityPartners.find((c) => c.id === cpId)
  const rows = savedRows(data, cpId)
  const hasHighlight = feedbackImpact(data, cpId).length > 0

  return (
    <>
      <HomeHero data={data} partner={partner} />
      <PendingBanner rows={rows} />
      <div className="grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-3 lg:gap-6">
        <CurrentlyUsing rows={rows} className="order-1 lg:col-span-2" />
        <PickUp data={data} cpId={cpId} className="order-2" />
        <FeedbackHighlight data={data} cpId={cpId} className="order-3 lg:order-4 lg:self-start" />
        <NetworkUpdates data={data} cpId={cpId} className={cn('order-4 lg:order-3', hasHighlight ? 'lg:col-span-2' : 'lg:col-span-3')} />
        <Picks data={data} cpId={cpId} className="order-5 lg:col-span-3" />
      </div>
    </>
  )
}

/** Updates from the network, filtered by type with pills (multi-select, user decision). */
function NetworkUpdates({ data, cpId, className }: { data: DemoData; cpId: CommunityPartnerId; className?: string }) {
  const updates = homeUpdates(data, cpId)
  const [picked, setPicked] = useState<HomeUpdateKind[]>([])
  const counts = Object.fromEntries(HOME_UPDATE_KINDS.map((k) => [k, updates.filter((u) => u.kind === k).length])) as Record<HomeUpdateKind, number>
  const visible = picked.length ? updates.filter((u) => picked.includes(u.kind)) : updates
  const linked = linkedOrganizationIds(data, cpId).size

  return (
    <Card role="region" aria-labelledby="network-updates" className={className}>
      <div className="flex flex-col gap-1 px-(--card-spacing)">
        <TileHeading id="network-updates" title="Updates from your network" to={networkPath('community-partner')} linkLabel="My Links" />
        <p className="text-muted-foreground">
          {plural(updates.length, 'update')} from your {plural(linked, 'linked organization')}
        </p>
      </div>
      <div className="px-(--card-spacing)">
        <UpdateTypeFilter
          picked={picked}
          counts={counts}
          total={updates.length}
          onToggle={(kind) => setPicked((p) => toggle(p, kind))}
          onClear={() => setPicked([])}
        />
      </div>
      <div className="px-(--card-spacing)">
        {/* Keyed by the filter, so "Show more" starts again for each one. */}
        <UpdatesFeed key={picked.join()} data={data} cpId={cpId} updates={visible} filtered={picked.length > 0} />
      </div>
    </Card>
  )
}
