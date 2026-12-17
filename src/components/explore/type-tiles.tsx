import { Check } from 'lucide-react'
import { CategoryIcon } from '@/components/resource/category-icon'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { pickedSubs, type ExploreFilters } from '@/domain/explore'
import { CATEGORIES, type Category } from '@/domain/types'
import { cn } from '@/lib/utils'

interface TypeTilesProps {
  filters: ExploreFilters
  onToggleCategory: (category: Category) => void
  onToggleSub: (sub: string) => void
}

/**
 * Resource types as tiles, each listing its subcategories. Like the goal tiles, picking a type
 * or one of its subcategories narrows Picked for you on Explore.
 */
export function TypeTiles({ filters, onToggleCategory, onToggleSub }: TypeTilesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-xl font-semibold tracking-tight">Browse by type</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {(Object.keys(CATEGORIES) as Category[]).map((category) => {
            const picked = filters.categories.includes(category)
            const subs = pickedSubs(filters, category)
            return (
              <li key={category} className="flex">
                <div className={cn('flex w-full flex-col gap-3 rounded-xl border bg-surface p-4', picked && 'border-primary')}>
                  <CategoryIcon category={category} size="lg" className="size-14" />
                  <button
                    type="button"
                    aria-pressed={picked && subs.length === 0}
                    onClick={() => onToggleCategory(category)}
                    className="flex items-center justify-between gap-2 rounded-md text-left font-heading text-lg font-semibold hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                  >
                    {category}
                    {picked && subs.length === 0 && <Check aria-hidden className="size-4 shrink-0" />}
                  </button>
                  <ul className="flex flex-col">
                    {CATEGORIES[category].map((sub) => {
                      const on = subs.includes(sub)
                      return (
                        <li key={sub} className="border-t">
                          <button
                            type="button"
                            aria-pressed={on}
                            onClick={() => onToggleSub(sub)}
                            className={cn(
                              'flex w-full items-center justify-between gap-2 py-2 text-left text-sm hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
                              on && 'font-semibold',
                            )}
                          >
                            {sub}
                            {on && <Check aria-hidden className="size-4 shrink-0" />}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  )
}
