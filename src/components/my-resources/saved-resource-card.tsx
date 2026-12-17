import { MessageSquarePlus } from 'lucide-react'
import { Link } from 'react-router'
import { explorePaths, myResourcesPaths } from '@/app/paths'
import { ResourceCard } from '@/components/resource/resource-card'
import { Button } from '@/components/ui/button'
import type { SavedRow } from '@/domain/selectors'

/** A saved resource on My Resources: a small card with its list, its status and a Review link. */
export function SavedResourceCard({ row }: { row: SavedRow }) {
  const { resource } = row
  return (
    <ResourceCard
      size="sm"
      resource={resource}
      to={explorePaths.resource(resource.id)}
      provider={{ id: resource.provider_id, name: row.providerName }}
      tags
      save="icon"
      status
      tray={
        <>
          <Button asChild variant="outline" size="sm" className="shrink-0">
            <Link to={row.pendingFeedback ? myResourcesPaths.pendingReview(resource.id) : myResourcesPaths.review(resource.id)}>
              <MessageSquarePlus data-icon="inline-start" />
              Review
            </Link>
          </Button>
        </>
      }
    />
  )
}
