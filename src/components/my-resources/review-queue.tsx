import { AlsoWaitingRow, NextToReview } from '@/components/home/pending-banner'
import { Card } from '@/components/ui/card'
import type { SavedRow } from '@/domain/selectors'

/**
 * Reviews still to write: completed resources with no feedback yet, the longest wait first.
 * Uses the same cards as Home's feedback banner (user decision).
 */
export function ReviewQueue({ rows }: { rows: SavedRow[] }) {
  const [next, ...later] = rows
    .filter((r) => r.pendingFeedback)
    .sort((a, b) => a.item.status_changed_on.localeCompare(b.item.status_changed_on))

  return (
    <Card role="region" aria-labelledby="to-write" className="gap-0 py-0 md:flex-row">
      <div className="flex items-center justify-between gap-4 bg-primary px-6 py-5 text-primary-foreground md:w-56 md:shrink-0 md:flex-col md:items-start md:justify-start lg:w-68">
        <h2 id="to-write" className="font-heading text-xl font-semibold tracking-tight">
          Reviews still to write
        </h2>
        <p className="font-heading text-5xl font-bold tabular-nums">{next ? later.length + 1 : 0}</p>
      </div>
      {next ? (
        <div className="flex min-w-0 flex-1 flex-col gap-3 bg-muted p-4 md:p-6">
          <NextToReview row={next} />
          {later.length > 0 && (
            <ol aria-label="Also waiting" className="grid gap-3 xl:grid-cols-2">
              {later.map((row) => (
                <li key={row.item.id} className="min-w-0">
                  <AlsoWaitingRow row={row} />
                </li>
              ))}
            </ol>
          )}
        </div>
      ) : (
        <p className="flex items-center p-6 text-muted-foreground">You’ve given feedback on everything you’ve completed.</p>
      )}
    </Card>
  )
}
