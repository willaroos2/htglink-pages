import { ImageOff } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ResourceImageProps {
  /** Set the size and aspect ratio here, for example `aspect-video`. */
  className?: string
  /** `sm` drops the caption, for cards. */
  size?: 'default' | 'sm'
}

/**
 * Stand-in for a resource's image. The seed data names images but none exist yet,
 * so every resource shows this.
 */
export function ResourceImage({ className, size = 'default' }: ResourceImageProps) {
  return (
    <div
      role="img"
      aria-label="No image yet"
      className={cn(
        'flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed bg-muted text-muted-foreground',
        className,
      )}
    >
      <ImageOff className={size === 'sm' ? 'size-6' : 'size-8'} aria-hidden />
      {size === 'default' && <span className="text-sm">No image yet</span>}
    </div>
  )
}
