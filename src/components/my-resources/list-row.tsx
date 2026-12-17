import { Link } from 'react-router'
import { explorePaths, myResourcesPaths } from '@/app/paths'
import { ResourceImage } from '@/components/resource/resource-image'
import { Button } from '@/components/ui/button'
import type { SavedRow } from '@/domain/selectors'
import { ChangeStatusDialog } from './change-status-dialog'
import { MoveRemoveDialog } from './move-remove-dialog'
import { ProgressSteps } from './progress-steps'

/** A saved resource on View list: its details, its progress, then the next step. */
export function ListRow({ row }: { row: SavedRow }) {
  const { resource } = row
  const path = explorePaths.resource(resource.id)
  const ofName = <span className="sr-only"> {resource.name}</span>
  return (
    // Phone: stacked. Tablet: details and next step, with the progress below. Desktop: one row.
    <li className="flex flex-col gap-6 p-5 md:flex-row md:flex-wrap md:items-center md:px-7 md:py-6 lg:flex-nowrap lg:gap-8">
      <div className="flex min-w-0 gap-4 md:flex-1 lg:w-60 lg:flex-none xl:w-80">
        <ResourceImage src={resource.image_url} size="sm" className="size-18 shrink-0 lg:max-xl:size-12" />
        <div className="flex min-w-0 flex-col gap-0.5">
          <h2 className="font-heading text-base leading-snug font-semibold text-balance">
            <Link to={path} className="underline decoration-1 underline-offset-3 hover:decoration-2">
              {resource.name}
            </Link>
          </h2>
          <p className="text-muted-foreground">{row.providerName}</p>
          <p className="text-muted-foreground">
            {resource.category} › {resource.subcategory}
          </p>
        </div>
      </div>

      <ProgressSteps row={row} className="md:max-lg:order-last md:max-lg:basis-full lg:min-w-0 lg:flex-1" />

      <div className="flex flex-col gap-1 md:w-66 md:shrink-0">
        <NextStep row={row} />
        <div className="flex justify-between gap-2">
          <Button asChild variant="link" size="sm" className="px-0 font-medium underline">
            <Link to={path}>View{ofName}</Link>
          </Button>
          <ChangeStatusDialog row={row}>
            <Button variant="link" size="sm" className="px-0 font-medium underline">
              Change status<span className="sr-only"> of {resource.name}</span>
            </Button>
          </ChangeStatusDialog>
          <MoveRemoveDialog row={row}>
            <Button variant="link" size="sm" className="px-0 font-medium underline">
              Move or remove{ofName}
            </Button>
          </MoveRemoveDialog>
        </div>
      </div>
    </li>
  )
}

/** The one thing to do next: start it, finish it, review it, or read the review already left. */
function NextStep({ row }: { row: SavedRow }) {
  const { item, resource, review } = row
  if (item.status === 'want_to_use' || item.status === 'currently_using') {
    const starting = item.status === 'want_to_use'
    return (
      <ChangeStatusDialog row={row} suggested={starting ? 'currently_using' : 'completed_use'}>
        <Button>
          {starting ? 'Start using' : 'Mark as completed'}
          <span className="sr-only"> {resource.name}</span>
        </Button>
      </ChangeStatusDialog>
    )
  }
  if (review) {
    return (
      <Button asChild variant="outline">
        <Link to={myResourcesPaths.readReview(review.id)}>
          Read your review<span className="sr-only"> of {resource.name}</span>
        </Link>
      </Button>
    )
  }
  return (
    <Button asChild variant={row.pendingFeedback ? 'default' : 'outline'}>
      <Link to={row.pendingFeedback ? myResourcesPaths.pendingReview(resource.id) : myResourcesPaths.review(resource.id)}>
        Give feedback<span className="sr-only"> on {resource.name}</span>
      </Link>
    </Button>
  )
}
