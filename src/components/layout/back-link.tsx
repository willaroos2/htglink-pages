import { ArrowLeft } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { usePreviousVisit } from '@/app/visit-history'

export interface Crumb {
  label: string
  to: string
}

interface BackLinkProps {
  /** Ancestors then the current screen, as `screenCrumbs` returns them. The parent is the fallback target. */
  items: Crumb[]
}

/**
 * An arrow and a link back to the page the user was on, named after it (user decision: no breadcrumbs).
 * With no earlier page in this tab (a shared link, a new tab), it goes to the parent screen instead.
 */
export function BackLink({ items }: BackLinkProps) {
  const navigate = useNavigate()
  const previous = usePreviousVisit()
  const target = previous ?? items.at(-2)
  if (!target) return null
  return (
    <Link
      to={target.to}
      onClick={(e) => {
        // A real history step when it is the previous entry, so the browser's back and forward stay in step.
        if (!previous?.direct || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        navigate(-1)
      }}
      className="-ml-1 flex w-fit items-center gap-1.5 rounded-md px-1 text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <ArrowLeft className="size-4" aria-hidden />
      <span>
        <span className="sr-only">Back to </span>
        {target.label}
      </span>
    </Link>
  )
}
