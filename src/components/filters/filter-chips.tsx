import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export interface FilterChip {
  id: string
  label: string
  onRemove: () => void
}

interface FilterChipsProps {
  chips: FilterChip[]
  /** Shown from two chips up. */
  onClearAll: () => void
}

/** The filters that are on, each removable, with Clear all. Shared by Resources, Explore's picks and My Network. */
export function FilterChips({ chips, onClearAll }: FilterChipsProps) {
  if (!chips.length) return null
  return (
    <ul className="flex flex-wrap items-center gap-2" aria-label="Active filters">
      {chips.map((c) => (
        <li key={c.id}>
          <Button
            variant="secondary"
            size="sm"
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
