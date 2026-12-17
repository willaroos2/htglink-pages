import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export interface FilterChip {
  id: string
  label: string
  onRemove: () => void
}

interface FilterChipsProps {
  chips: FilterChip[]
  /** Shown from two chips up. */
  onClearAll: () => void
  /** Outline chips on a white fill, for a tinted panel (Explore's Help me find a resource banner). */
  onMuted?: boolean
}

/** The filters that are on, each removable, with Clear all. Shared by Resources, Explore's picks and My Network. */
export function FilterChips({ chips, onClearAll, onMuted = false }: FilterChipsProps) {
  if (!chips.length) return null
  return (
    <ul className="flex flex-wrap items-center gap-2" aria-label="Active filters">
      {chips.map((c) => (
        <li key={c.id}>
          <Button
            variant={onMuted ? 'outline' : 'secondary'}
            size="sm"
            className={cn(onMuted && 'bg-background')}
            onClick={c.onRemove}
            aria-label={`Remove filter ${c.label}`}
          >
            {c.label}
            <X data-icon="inline-end" />
          </Button>
        </li>
      ))}
      {chips.length > 1 && (
        <li>
          <Button variant="ghost" size="sm" onClick={onClearAll}>
            Clear all
          </Button>
        </li>
      )}
    </ul>
  )
}
