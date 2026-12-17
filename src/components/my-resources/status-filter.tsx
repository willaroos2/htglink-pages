import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { SavedRow } from '@/domain/selectors'
import { STATUSES, STATUS_LABELS } from '@/domain/types'
import { cn } from '@/lib/utils'
import { StatusMark, type StatusFilterValue } from './status-mark'

export const STATUS_FILTERS: StatusFilterValue[] = ['all', ...STATUSES]

export const rowsWithStatus = (rows: SavedRow[], value: StatusFilterValue) =>
  value === 'all' ? rows : rows.filter((r) => r.item.status === value)

const filterLabel = (value: StatusFilterValue) => (value === 'all' ? 'All resources' : STATUS_LABELS[value])

interface StatusFilterProps {
  /** Names what is being filtered, for screen readers. */
  label: string
  rows: SavedRow[]
  value: StatusFilterValue
  onChange: (value: StatusFilterValue) => void
  className?: string
}

/** A list's resources by status, as a dropdown: View list on phones, where its tabs don't fit. */
export function StatusFilterPicker({ label, rows, value, onChange, className }: StatusFilterProps) {
  return (
    <Select value={value} onValueChange={(v) => onChange(v as StatusFilterValue)}>
      <SelectTrigger aria-label={label} className={cn('w-full bg-card', className)}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {STATUS_FILTERS.map((v) => (
          <SelectItem key={v} value={v}>
            <StatusMark status={v} />
            {filterLabel(v)} ({rowsWithStatus(rows, v).length})
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
