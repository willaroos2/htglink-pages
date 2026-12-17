import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface Detail {
  label: string
  value: ReactNode
}

interface DetailListProps {
  items: Detail[]
  /** `columns`: label beside value from 640px up. `stacked`: label above value always, for narrow columns. */
  layout?: 'columns' | 'stacked'
  className?: string
}

/** Label and value pairs. Empty values are skipped. */
export function DetailList({ items, layout = 'columns', className }: DetailListProps) {
  const shown = items.filter((d) => d.value !== null && d.value !== undefined && d.value !== '')
  if (layout === 'stacked') {
    return (
      <dl className={cn('flex flex-col gap-4', className)}>
        {shown.map((d) => (
          <div key={d.label} className="flex flex-col gap-1">
            <dt className="text-xs font-medium text-muted-foreground">{d.label}</dt>
            <dd className="text-sm">{d.value}</dd>
          </div>
        ))}
      </dl>
    )
  }
  return (
    <dl className={cn('grid gap-x-6 gap-y-3 sm:grid-cols-3', className)}>
      {shown.map((d) => (
        <div key={d.label} className="contents">
          <dt className="text-sm text-muted-foreground">{d.label}</dt>
          <dd className="text-sm sm:col-span-2">{d.value}</dd>
        </div>
      ))}
    </dl>
  )
}
