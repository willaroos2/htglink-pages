import { ArrowRight, PackageOpen } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { myResourcesPaths } from '@/app/paths'
import { Button } from '@/components/ui/button'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import type { SavedRow } from '@/domain/selectors'
import { STATUSES, STATUS_LABELS, type Status } from '@/domain/types'
import { cn } from '@/lib/utils'
import { SavedResourceCard } from './saved-resource-card'

type View = Status | 'pending'
const LATEST = 3

const label = (v: View) => (v === 'pending' ? 'Feedback pending' : STATUS_LABELS[v])

/**
 * The status totals across all lists, as cards. Choosing a card shows its most
 * recent resources below, with "View all" to the full status page.
 */
export function StatusOverview({ rows }: { rows: SavedRow[] }) {
  const [view, setView] = useState<View>('want_to_use')
  const inView = (v: View) => rows.filter((r) => (v === 'pending' ? r.pendingFeedback : r.item.status === v))
  const shown = inView(view)
    .slice()
    .sort((a, b) => b.item.status_changed_on.localeCompare(a.item.status_changed_on))
  const views: View[] = [...STATUSES, 'pending']

  return (
    <div className="flex flex-col gap-8">
      {/* The number leads each tile; on phones the fifth tile takes the full row instead of sitting alone. */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {views.map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={view === v}
            onClick={() => setView(v)}
            className={cn(
              'flex flex-col-reverse gap-1 rounded-xl bg-card p-4 text-left ring-1 ring-foreground/10 transition-colors outline-none hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50',
              'last:col-span-2 md:last:col-span-1',
              view === v && 'ring-2 ring-foreground hover:bg-card',
            )}
          >
            <span className="text-sm font-medium">{label(v)}</span>
            <span className="font-heading text-3xl font-semibold tabular-nums">{inView(v).length}</span>
          </button>
        ))}
      </div>

      {/* The chosen status's latest resources, straight on the page: no card around the cards. */}
      <div className="flex flex-col gap-4">
        <div className="flex min-h-8 items-center justify-between gap-3">
          <h3 className="truncate font-heading text-xl font-semibold tracking-tight">{label(view)}</h3>
          {shown.length > 0 && (
            <Button asChild variant="outline" size="sm">
              <Link to={view === 'pending' ? myResourcesPaths.pending : myResourcesPaths.status(view)}>
                View all {shown.length}
                <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
          )}
        </div>
        {shown.length ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shown.slice(0, LATEST).map((row) => (
              <li key={row.item.id}>
                <SavedResourceCard row={row} />
              </li>
            ))}
          </ul>
        ) : (
          <Empty className="border border-dashed">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <PackageOpen />
              </EmptyMedia>
              <EmptyTitle>Nothing here</EmptyTitle>
              <EmptyDescription>
                {view === 'pending'
                  ? 'You’ve given feedback on everything you’ve completed.'
                  : `None of your saved resources are “${label(view)}”.`}
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </div>
    </div>
  )
}
