import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StarRatingProps {
  /** 0 to 5. Shown to the nearest whole star. Null shows five empty stars. */
  value: number | null
  size?: 'default' | 'sm' | 'lg'
  className?: string
}

/** A read-only star rating. */
export function StarRating({ value, size = 'default', className }: StarRatingProps) {
  const filled = value === null ? 0 : Math.round(value)
  return (
    <span
      role="img"
      aria-label={value === null ? 'Not rated' : `${Number(value.toFixed(1))} out of 5 stars`}
      className={cn('flex items-center gap-0.5', className)}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden
          className={cn(
            size === 'sm' ? 'size-3.5' : size === 'lg' ? 'size-7' : 'size-5',
            i < filled ? 'fill-foreground text-foreground' : 'text-muted-foreground/40',
          )}
        />
      ))}
    </span>
  )
}
