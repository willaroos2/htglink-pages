import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router'
import { explorePaths } from '@/app/paths'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { COMMUNITY_GOALS, type CommunityGoal } from '@/domain/types'
import { cn } from '@/lib/utils'

interface GoalTilesProps {
  picked: readonly CommunityGoal[]
  onToggle: (goal: CommunityGoal) => void
}

/**
 * Community goals as tiles, a shortcut to the community goal filter in All resources
 * (user decision): picking one only sets that filter, which the filter panel shows too.
 * The last tile leads to Help me find a resource.
 */
export function GoalTiles({ picked, onToggle }: GoalTilesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-xl font-semibold tracking-tight">What are you working on?</h2>
        </CardTitle>
        <CardDescription>Choose one or more community goals to narrow the resources in All resources.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {COMMUNITY_GOALS.map((goal) => {
            const on = picked.includes(goal)
            return (
              <li key={goal} className="flex">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => onToggle(goal)}
                  className={cn(
                    'relative flex min-h-24 w-full flex-col justify-end rounded-xl border bg-surface p-3 pr-9 text-left font-heading text-sm font-semibold transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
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
                  {goal}
                </button>
              </li>
            )
          })}
          <li className="col-span-2 flex">
            <Link
              to={explorePaths.find}
              className="flex min-h-24 w-full flex-col justify-end gap-1 rounded-xl bg-primary p-4 text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <span className="font-heading text-sm font-semibold">Not sure what you’re looking for?</span>
              <span className="flex items-center gap-1 text-sm font-semibold">
                Get help finding it
                <ArrowRight aria-hidden className="size-4" />
              </span>
            </Link>
          </li>
        </ul>
      </CardContent>
    </Card>
  )
}
