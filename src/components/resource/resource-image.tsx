import { ImageOff } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ResourceImageProps {
  /** The resource's `image_url`. Without it, a "No image yet" stand-in shows. */
  src?: string
  /** Set the size and aspect ratio here, for example `aspect-video`. */
  className?: string
  /** `sm` drops the caption, for cards. */
  size?: 'default' | 'sm'
}

/** A resource's image, cropped to fill its box. Decorative: the resource's name is always beside it. */
export function ResourceImage({ src, className, size = 'default' }: ResourceImageProps) {
  if (src) {
    return (
      <div className={cn('relative overflow-hidden rounded-lg bg-muted', className)}>
        <img src={src} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
      </div>
    )
  }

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
