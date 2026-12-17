import { Link } from 'react-router'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { cn } from '@/lib/utils'

export interface SideMenuItem {
  id: string
  label: string
  count: number
  /** A link (My Lists) or, without one, a button that calls `onSelect` (My reviews). */
  to?: string
}

interface SideMenuProps {
  label: string
  items: SideMenuItem[]
  selectedId?: string
  onSelect?: (id: string) => void
  className?: string
}

/** A menu of views, each with its count, as on My Lists and My reviews. The selected one is highlighted. */
export function SideMenu({ label, items, selectedId, onSelect, className }: SideMenuProps) {
  return (
    <nav aria-label={label}>
      <ul className={cn('flex flex-col', className)}>
        {items.map((item) => {
          const selected = item.id === selectedId
          const classes = cn(
            'flex w-full items-center justify-between gap-3 rounded-md px-2 py-2 text-left text-sm outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50',
            selected && 'bg-muted font-semibold',
          )
          const content = (
            <>
              <span className="min-w-0 truncate">{item.label}</span>
              <span className="text-muted-foreground tabular-nums">{item.count}</span>
            </>
          )
          return (
            <li key={item.id}>
              {item.to ? (
                <Link to={item.to} aria-current={selected ? 'page' : undefined} className={classes}>
                  {content}
                </Link>
              ) : (
                <button type="button" onClick={() => onSelect?.(item.id)} aria-current={selected ? 'true' : undefined} className={classes}>
                  {content}
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/** The same menu as a dropdown, for phones and tablets. */
export function SideMenuPicker({
  label,
  items,
  selectedId,
  onSelect,
  className,
}: Omit<SideMenuProps, 'onSelect'> & { onSelect: (id: string) => void }) {
  return (
    <Select value={selectedId} onValueChange={onSelect}>
      <SelectTrigger className={cn('w-full', className)} aria-label={label}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {items.map((item) => (
          <SelectItem key={item.id} value={item.id}>
            {item.label} ({item.count})
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
