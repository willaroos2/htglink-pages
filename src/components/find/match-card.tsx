import { Link } from 'react-router'
import { explorePaths } from '@/app/paths'
import { StarRating } from '@/components/resource/star-rating'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import type { FindAnswers } from '@/domain/guided-search'
import { resourceRating } from '@/domain/selectors'
import type { DemoData, Resource } from '@/domain/types'

/** The answers a resource fits, as short labels: why it's a match. */
function reasons(r: Resource, a: FindAnswers): string[] {
  return [
    ...a.audiences.filter((x) => r.audiences.includes(x)),
    ...a.goals.filter((x) => r.community_goals.includes(x)),
    ...a.barriers.filter((x) => r.barriers.includes(x)),
    ...[a.otherAudience, a.otherGoal, a.otherBarrier].filter(
      (t) => t && r.tags.some((g) => g.toLowerCase().includes(t.toLowerCase()) || t.toLowerCase().includes(g.toLowerCase())),
    ),
  ]
}

/**
 * A match in Help me find a resource. `find-match` gives each card its own view transition,
 * so when the top three change, cards that stay slide to their new place (src/index.css).
 */
export function MatchCard({ data, resource, answers, rank }: { data: DemoData; resource: Resource; answers: FindAnswers; rank: number }) {
  const provider = data.providers.find((p) => p.id === resource.provider_id)
  const rating = resourceRating(data, resource.id)
  const why = reasons(resource, answers)
  return (
    <Card
      size="sm"
      className="find-match relative h-full transition-shadow hover:shadow-md has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
    >
      <CardHeader>
        <CardTitle className="flex items-start gap-2">
          <span aria-hidden className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold tabular-nums">
            {rank}
          </span>
          <h3 className="line-clamp-2 text-base leading-snug">
            <Link to={explorePaths.resource(resource.id)} className="outline-none after:absolute after:inset-0 hover:underline">
              {resource.name}
            </Link>
          </h3>
        </CardTitle>
        <CardDescription className="flex flex-col gap-0.5 pl-8">
          <span className="line-clamp-1">{provider?.name}</span>
          <span>
            {resource.category} / {resource.subcategory}
          </span>
        </CardDescription>
      </CardHeader>
      <CardContent className="mt-auto flex flex-col gap-3 pl-11">
        {why.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            <span className="sr-only">Matches:</span>
            {why.slice(0, 3).map((w) => (
              <Badge key={w} variant="secondary">
                {w}
              </Badge>
            ))}
            {why.length > 3 && <Badge variant="outline">+{why.length - 3}</Badge>}
          </div>
        )}
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          {rating.average === null ? (
            'No ratings yet'
          ) : (
            <>
              <StarRating value={rating.average} size="sm" />
              <span className="tabular-nums">
                {rating.average.toFixed(1)} ({rating.count}
                <span className="sr-only"> {rating.count === 1 ? 'rating' : 'ratings'}</span>)
              </span>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
