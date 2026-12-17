import { StarRating } from '@/components/resource/star-rating'

interface RatingSummaryProps {
  rating: { average: number | null; count: number }
  ownRating: number | null
}

/** The average rating from all partners, with this organization's own rating under it. */
export function RatingSummary({ rating, ownRating }: RatingSummaryProps) {
  return (
    <div className="flex flex-col gap-1 text-xs text-muted-foreground">
      <span className="flex items-center gap-1.5">
        {rating.average === null ? (
          'No ratings yet'
        ) : (
          <>
            <StarRating value={rating.average} size="sm" />
            <span className="whitespace-nowrap">
              {rating.average.toFixed(1)} ({rating.count})<span className="sr-only"> average from {rating.count} ratings</span>
            </span>
          </>
        )}
      </span>
      <span className="whitespace-nowrap">You: {ownRating === null ? 'not rated' : `${ownRating} out of 5`}</span>
    </div>
  )
}
