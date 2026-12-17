import { Bookmark, Check, List, Minus, Play, type LucideIcon } from 'lucide-react'
import type { Status } from '@/domain/types'
import { cn } from '@/lib/utils'

/** A status, or every status together. */
export type StatusFilterValue = Status | 'all'

export const STATUS_ICONS: Record<StatusFilterValue, LucideIcon> = {
  all: List,
  want_to_use: Bookmark,
  currently_using: Play,
  completed_use: Check,
  did_not_finish: Minus,
}

const FILL: Record<StatusFilterValue, string> = {
  all: 'bg-transparent',
  want_to_use: 'bg-card text-foreground ring-1 ring-foreground ring-inset',
  currently_using: 'bg-chart-1 text-foreground',
  completed_use: 'bg-primary text-primary-foreground ring-1 ring-primary-foreground',
  did_not_finish: 'bg-chart-2 text-primary-foreground ring-1 ring-primary-foreground',
}

/** A status as an icon in a circle. Decorative: the status is always named beside it. */
export function StatusMark({ status, className }: { status: StatusFilterValue; className?: string }) {
  const Icon = STATUS_ICONS[status]
  return (
    <span aria-hidden className={cn('grid size-5 shrink-0 place-items-center rounded-full', FILL[status], className)}>
      <Icon className={status === 'all' ? 'size-4' : 'size-3'} strokeWidth={2.5} />
    </span>
  )
}
