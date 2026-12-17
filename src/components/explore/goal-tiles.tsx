import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { explorePaths } from '@/app/paths'
import { ChoiceTiles } from '@/components/explore/choice-tiles'
import { COMMUNITY_GOALS, type CommunityGoal } from '@/domain/types'

interface GoalTilesProps {
  picked: readonly CommunityGoal[]
  onToggle: (goal: CommunityGoal) => void
}

/**
 * Community goals as tiles (user decision): picking one narrows Picked for you on Explore.
 * The last tile leads to Help me find a resource.
 */
export function GoalTiles({ picked, onToggle }: GoalTilesProps) {
  return (
    <ChoiceTiles
      title="What do you want to achieve?"
      description="Choose one or more community goals."
      values={COMMUNITY_GOALS}
      picked={picked}
      onToggle={onToggle}
    >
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
    </ChoiceTiles>
  )
}
