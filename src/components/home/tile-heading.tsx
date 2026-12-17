import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '@/lib/utils'

/** A Home tile's title, with an optional "see all" link on the right. */
export function TileHeading({
  id,
  title,
  to,
  linkLabel,
  className,
  children,
}: {
  id: string
  title: string
  to?: string
  linkLabel?: string
  className?: string
  children?: ReactNode
}) {
  return (
    <div className={cn('flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1', className)}>
      <h2 id={id} className="font-heading text-xl font-bold tracking-tight lg:text-2xl">
        {title}
      </h2>
      {children}
      {to && linkLabel && (
        <Link to={to} className="inline-flex items-center gap-1.5 text-sm font-semibold hover:underline">
          {linkLabel}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      )}
    </div>
  )
}
