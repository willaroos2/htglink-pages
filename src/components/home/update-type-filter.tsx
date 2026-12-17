import { Button } from '@/components/ui/button'
import { HOME_UPDATE_KINDS, type HomeUpdateKind } from '@/domain/home'

export const FILTER_LABELS: Record<HomeUpdateKind, string> = {
  feedback_impact: 'Your feedback made a difference',
  new_resource: 'New resources',
  resource_update: 'Updates to your resources',
  feedback: 'Feedback from your network',
  completed: 'Completed by your network',
}

interface UpdateTypeFilterProps {
  /** Picked kinds; none picked shows every update. */
  picked: HomeUpdateKind[]
  counts: Record<HomeUpdateKind, number>
  total: number
  onToggle: (kind: HomeUpdateKind) => void
  onClear: () => void
}

/**
 * Filter Home's updates by type: a row of pills above the feed (home feed mockup).
 * Multi-select, like Explore's filters (user decision): each pick adds a type, and "All"
 * (or no pick) shows every update.
 */
export function UpdateTypeFilter({ picked, counts, total, onToggle, onClear }: UpdateTypeFilterProps) {
  const kinds = HOME_UPDATE_KINDS.filter((k) => counts[k] > 0 || picked.includes(k))
  const pill = (label: string, count: number, on: boolean, onClick: () => void) => (
    <Button key={label} variant={on ? 'default' : 'outline'} aria-pressed={on} onClick={onClick} className="shrink-0">
      {label}
      <span className={on ? 'font-semibold opacity-70' : 'font-semibold text-muted-foreground'}>{count}</span>
    </Button>
  )
  return (
    <div role="group" aria-label="Show updates by type" className="-mx-1 flex gap-2 overflow-x-auto px-1 py-1 md:flex-wrap md:overflow-visible">
      {pill('All', total, picked.length === 0, onClear)}
      {kinds.map((kind) => pill(FILTER_LABELS[kind], counts[kind], picked.includes(kind), () => onToggle(kind)))}
    </div>
  )
}
