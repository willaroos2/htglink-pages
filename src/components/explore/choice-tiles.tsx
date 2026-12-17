import { Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface ChoiceTilesProps<T extends string> {
  title: string
  description?: string
  values: readonly T[]
  picked: readonly T[]
  onToggle: (value: T) => void
  /** Values to tag, for example the audiences the partner serves. */
  marked?: readonly T[]
  markLabel?: string
  /** Extra tiles after the choices, as `li` elements. */
  children?: ReactNode
}

/**
 * Explore's multi-select tiles (community goals, who it's for): each tile picks or unpicks one
 * value, which narrows Picked for you below.
 */
export function ChoiceTiles<T extends string>({
  title,
  description,
  values,
  picked,
  onToggle,
  marked = [],
  markLabel,
  children,
}: ChoiceTilesProps<T>) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-xl font-semibold tracking-tight">{title}</h2>
        </CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {values.map((value) => {
            const on = picked.includes(value)
            const mark = markLabel && marked.includes(value)
            return (
              <li key={value} className="flex">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => onToggle(value)}
                  className={cn(
                    'relative flex min-h-24 w-full flex-col items-start justify-end gap-2 rounded-xl border bg-surface p-3 pr-9 text-left font-heading text-sm font-semibold transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
                    on && 'border-primary bg-muted',
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      'absolute top-3 right-3 flex size-5 items-center justify-center rounded-full border-2 border-muted-foreground/60 bg-card',
                      on && 'border-primary bg-primary text-primary-foreground',
                    )}
                  >
                    {on && <Check className="size-3" />}
                  </span>
                  {mark && (
                    <Badge variant="secondary" className="h-auto max-w-full font-sans font-medium whitespace-normal">
                      {markLabel}
                    </Badge>
                  )}
                  {value}
                </button>
              </li>
            )
          })}
          {children}
        </ul>
      </CardContent>
    </Card>
  )
}
