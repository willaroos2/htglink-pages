import { MessageSquareReply } from 'lucide-react'
import { Link } from 'react-router'
import { Badge } from '@/components/ui/badge'
import type { ResourceUpdate } from '@/domain/types'
import { formatDate } from '@/lib/format'

interface UpdateEntryProps {
  update: ResourceUpdate
  /** Name the resource, for lists that mix resources (a Provider's profile). `to` links it. */
  resource?: { name: string; to?: string }
}

/** One update a Provider published for a resource. */
export function UpdateEntry({ update, resource }: UpdateEntryProps) {
  return (
    <article className="flex flex-col gap-1">
      {resource && (
        <span className="text-xs text-muted-foreground">
          {resource.to ? (
            <Link to={resource.to} className="underline underline-offset-4">
              {resource.name}
            </Link>
          ) : (
            resource.name
          )}
        </span>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-sm font-medium">{update.title}</h3>
        {update.prompted_by_feedback && (
          <Badge variant="secondary">
            <MessageSquareReply aria-hidden />
            In response to feedback
          </Badge>
        )}
      </div>
      <p className="text-sm text-muted-foreground">{update.summary}</p>
      <time dateTime={update.published_on} className="text-xs text-muted-foreground">
        {formatDate(update.published_on)}
      </time>
    </article>
  )
}
