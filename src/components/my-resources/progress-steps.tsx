import { Bookmark, CircleCheck, CircleMinus, CirclePlay, MessageSquare, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import type { SavedRow } from '@/domain/selectors'
import { STATUS_LABELS, type Status } from '@/domain/types'
import { formatShortDate } from '@/lib/format'
import { cn } from '@/lib/utils'

const STEPS: { status: Status; icon: LucideIcon }[] = [
  { status: 'want_to_use', icon: Bookmark },
  { status: 'currently_using', icon: CirclePlay },
  { status: 'completed_use', icon: CircleCheck },
]

type StepState = 'past' | 'now' | 'ahead'

const NODE: Record<StepState, string> = {
  past: 'border-primary bg-primary text-primary-foreground',
  now: 'border-primary bg-chart-1 text-foreground ring-2 ring-primary ring-offset-4 ring-offset-card',
  ahead: 'border-input bg-card text-muted-foreground',
}

/** A part of the line between two steps. The step it leads to draws it. */
const line = 'absolute top-3.5 h-2'

/**
 * How far a saved resource has got: Want to use, Currently using, Completed use, then Reviewed.
 * Reviewed is square and on a dashed line because it isn't a status: a review can be left at any time.
 * Did not finish stops halfway between Currently using and Completed use.
 */
export function ProgressSteps({ row, className }: { row: SavedRow; className?: string }) {
  const { item, review } = row
  const stopped = item.status === 'did_not_finish'
  const at = stopped ? 1 : STEPS.findIndex((s) => s.status === item.status)
  const since = `Since ${formatShortDate(item.status_changed_on)}`

  return (
    <ol aria-label={`Progress of ${row.resource.name}`} className={cn('grid grid-cols-4', stopped && 'pt-11', className)}>
      {STEPS.map(({ status, icon: Icon }, i) => {
        const state: StepState = i < at || (stopped && i === at) ? 'past' : i === at ? 'now' : 'ahead'
        const stopsHere = stopped && i === 2
        return (
          <li key={status} className="relative flex flex-col items-center gap-2 text-center">
            {i > 0 && <span aria-hidden className={cn(line, 'right-1/2 w-full', i <= at ? 'bg-primary' : 'bg-border')} />}
            {stopsHere && (
              <>
                <span aria-hidden className={cn(line, 'right-full w-1/2 bg-chart-2')} />
                <div className="absolute top-0 left-0 z-10 -translate-x-1/2">
                  <Node className="border-chart-2 bg-chart-2 text-primary-foreground">
                    <CircleMinus className="size-4.5" />
                  </Node>
                  <StepLabel strong note={since} className="absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 whitespace-nowrap">
                    <span className="sr-only">Status now: </span>
                    {STATUS_LABELS.did_not_finish}
                  </StepLabel>
                </div>
              </>
            )}
            <Node className={NODE[state]}>
              <Icon className="size-4.5" />
            </Node>
            <StepLabel strong={state === 'now'} note={state === 'now' ? since : undefined}>
              {state === 'now' && <span className="sr-only">Status now: </span>}
              {STATUS_LABELS[status]}
            </StepLabel>
          </li>
        )
      })}
      <li className="relative flex flex-col items-center gap-2 text-center">
        <span aria-hidden className="absolute top-4 right-1/2 w-full border-t-4 border-dashed border-border" />
        <Node className={cn('rounded-lg', review ? 'border-primary bg-chart-1 text-foreground' : 'border-dashed border-input bg-card text-muted-foreground')}>
          <MessageSquare className="size-4.5" />
        </Node>
        <StepLabel strong={!!review} note={review ? formatShortDate(review.submitted_on) : 'Not yet'}>
          Reviewed
        </StepLabel>
      </li>
    </ol>
  )
}

function Node({ className, children }: { className: string; children: ReactNode }) {
  return (
    <span aria-hidden className={cn('relative z-10 grid size-9 place-items-center rounded-full border-2', className)}>
      {children}
    </span>
  )
}

function StepLabel({ strong, note, className, children }: { strong: boolean; note?: string; className?: string; children: ReactNode }) {
  return (
    <span className={cn('flex flex-col text-xs leading-tight xl:text-sm xl:leading-tight', strong ? 'font-semibold' : 'text-muted-foreground', className)}>
      <span>{children}</span>
      {note && <span className="text-xs font-normal">{note}</span>}
    </span>
  )
}
