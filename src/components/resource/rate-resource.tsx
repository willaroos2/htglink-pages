import { Star } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { cn } from '@/lib/utils'

interface RateResourceProps {
  /** The Give feedback screen. Each star links there with its rating. */
  giveFeedbackPath: string
  /** `sm` for result cards, `lg` for the feature card. */
  size?: 'default' | 'xs' | 'sm' | 'lg'
  /** A label in line with the stars, on their left, such as "Your rating". Without it the stars are centered over "Share your feedback". */
  label?: string
  /** "Share your feedback" under the stars. Turn off where a heading already asks. */
  caption?: boolean
  /** Unfilled stars in the full text color, not muted: for the dark card, where muted reads as gray. */
  strong?: boolean
}

/**
 * "Share your feedback": five stars that start the feedback flow.
 * Hovering or focusing a star fills the stars up to it.
 */
export function RateResource({ giveFeedbackPath, size = 'default', label, caption = true, strong = false }: RateResourceProps) {
  const [hovered, setHovered] = useState(0)
  return (
    <div className={cn('flex gap-1', label ? 'flex-row flex-wrap items-center gap-x-4 gap-y-1' : 'flex-col items-center')}>
      {label && <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</span>}
      <div className="flex items-center gap-1" onMouseLeave={() => setHovered(0)}>
        {Array.from({ length: 5 }, (_, i) => {
          const rating = i + 1
          return (
            <Link
              key={rating}
              to={`${giveFeedbackPath}?rating=${rating}`}
              aria-label={`Rate ${rating} out of 5`}
              onMouseEnter={() => setHovered(rating)}
              onFocus={() => setHovered(rating)}
              onBlur={() => setHovered(0)}
              className="rounded-sm p-0.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <Star
                aria-hidden
                className={cn(
                  size === 'xs'
                    ? 'size-3.5 transition-colors'
                    : size === 'sm'
                      ? 'size-5 transition-colors'
                      : size === 'lg'
                        ? 'size-9 transition-colors'
                        : 'size-7 transition-colors',
                  rating <= hovered ? 'fill-foreground text-foreground' : strong ? 'text-foreground' : 'text-muted-foreground',
                )}
              />
            </Link>
          )
        })}
      </div>
      {!label && caption && <span className={cn('text-muted-foreground', size === 'sm' ? 'text-xs' : 'text-sm')}>Share your feedback</span>}
    </div>
  )
}
