import { SlidersHorizontal } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'

interface FiltersLayoutProps {
  /** The filters: in cards beside the content from `lg`, bare in a sheet below it. `onNavigate` closes the sheet. */
  sidebar: (bare: boolean, onNavigate?: () => void) => ReactNode
  /** Says what the sheet's filters cover. */
  description: string
  /** How many filters are on, shown on the Filters button. */
  activeCount: number
  /** The page content. Place `filtersButton` (shown below `lg` only) where it belongs, usually beside the tabs. */
  children: (filtersButton: ReactNode) => ReactNode
  /** Optional: a heading row across the top, above the filters and the content. */
  header?: (filtersButton: ReactNode) => ReactNode
}

/**
 * A filter sidebar beside the page content, shared by Explore and My Network: a column on the
 * left from `lg`, and a Filters button that opens the same filters in a sheet below it.
 */
export function FiltersLayout({ sidebar, description, activeCount, children, header }: FiltersLayoutProps) {
  const [open, setOpen] = useState(false)
  const filtersButton = (
    <Button variant="outline" className="lg:hidden" onClick={() => setOpen(true)}>
      <SlidersHorizontal data-icon="inline-start" />
      Filters
      {activeCount > 0 && <span className="text-muted-foreground">({activeCount})</span>}
    </Button>
  )
  return (
    <>
      {header?.(filtersButton)}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block" aria-label="Filters">
          {sidebar(false)}
        </aside>
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-9">{children(filtersButton)}</div>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="overflow-y-auto lg:hidden">
          <SheetHeader>
            <SheetTitle>Filters</SheetTitle>
            <SheetDescription>{description}</SheetDescription>
          </SheetHeader>
          <div className="px-4 pb-6">{sidebar(true, () => setOpen(false))}</div>
        </SheetContent>
      </Sheet>
    </>
  )
}
