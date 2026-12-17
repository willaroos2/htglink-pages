import { Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

/**
 * The pieces of a filter sidebar, shared by Explore and My Network: a titled group (a card, or
 * a plain section inside the phone and tablet sheet) of links that each turn a filter on or off.
 */
export function FilterGroup({ title, bare, className, children }: { title: string; bare: boolean; className?: string; children: ReactNode }) {
  const list = (
    <nav aria-label={title}>
      <ul className="-mx-2 flex flex-col">{children}</ul>
    </nav>
  )
  if (bare) {
    return (
      <section className={cn('flex flex-col gap-2', className)}>
        <h2 className="text-sm font-semibold">{title}</h2>
        {list}
      </section>
    )
  }
  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-base font-semibold">{title}</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>{list}</CardContent>
    </Card>
  )
}

interface FilterLinkProps {
  to: { search: string }
  /** This exact filter is on. */
  selected: boolean
  /** Bold without the highlight: a type whose subcategory is picked. */
  emphasis?: boolean
  /** Multi-select: a tick shows when picked. */
  check?: boolean
  count?: number
  onNavigate?: () => void
  /** History state for the link, such as Explore pointing to Saved searches. */
  state?: unknown
  children: ReactNode
}

export function FilterLink({ to, selected, emphasis, check, count, onNavigate, state, children }: FilterLinkProps) {
  return (
    <Link
      to={to}
      state={state}
      onClick={onNavigate}
      aria-current={selected ? 'true' : undefined}
      className={cn(
        'flex items-center justify-between gap-3 rounded-md px-2 py-1.5 text-sm hover:bg-muted',
        selected && 'bg-muted font-semibold',
        emphasis && 'font-semibold',
      )}
    >
      <span className="flex min-w-0 items-center gap-2">
        {check && (
          <span
            aria-hidden
            className={cn(
              'flex size-4 shrink-0 items-center justify-center rounded-sm border',
              selected && 'border-primary bg-primary text-primary-foreground',
            )}
          >
            {selected && <Check className="size-3" />}
          </span>
        )}
        {children}
      </span>
      {count !== undefined && <span className="text-xs text-muted-foreground tabular-nums">{count}</span>}
    </Link>
  )
}
