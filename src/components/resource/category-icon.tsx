import type { Category } from '@/domain/types'
import { cn } from '@/lib/utils'

const urls = import.meta.glob('../../../data/resource icons/*.svg', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>

/** The file name stem each resource category's icons use in `data/resource icons`. */
const FILE: Record<Category, string> = {
  'Tools & Materials': 'materials',
  'Expert Help': 'expert-help',
  'Training or Coaching': 'training',
  'Connections & Networks': 'networks',
}

interface CategoryIconProps {
  /** A main resource category. A subcategory takes its category's icon. Anything else shows nothing. */
  category: string
  /** `sm` is drawn for tags and chips, `lg` for headers and tiles. Size it with `className`. */
  size?: 'sm' | 'lg'
  className?: string
}

/** A resource category's icon. Decorative: the category's name is always beside it. */
export function CategoryIcon({ category, size = 'sm', className }: CategoryIconProps) {
  const stem = FILE[category as Category]
  const src = stem && urls[`../../../data/resource icons/${stem}-${size === 'sm' ? 'small' : 'large'}.svg`]
  if (!src) return null
  return (
    <img
      src={src}
      alt=""
      // Badges leave room for a leading icon when they find this.
      data-icon={size === 'sm' ? 'inline-start' : undefined}
      className={cn('shrink-0', size === 'sm' ? 'size-4' : 'size-12', className)}
    />
  )
}
