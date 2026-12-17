import { ChoiceTiles } from '@/components/explore/choice-tiles'
import { AUDIENCES, type Audience } from '@/domain/types'

interface AudienceTilesProps {
  picked: readonly Audience[]
  onToggle: (audience: Audience) => void
  /** The audiences on the partner's profile, tagged so the likely picks stand out (not picked for them). */
  yours: readonly Audience[]
}

/** Who it's for, as tiles (user decision, December 2026): picking one narrows Picked for you on Explore. */
export function AudienceTiles({ picked, onToggle, yours }: AudienceTilesProps) {
  return (
    <ChoiceTiles
      title="Who is it for?"
      description="Choose the communities you want to reach."
      values={AUDIENCES}
      picked={picked}
      onToggle={onToggle}
      marked={yours}
      markLabel="You serve"
    />
  )
}
