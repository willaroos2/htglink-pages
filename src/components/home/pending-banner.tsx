import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { explorePaths, myResourcesPaths } from '@/app/paths'
import { RateResource } from '@/components/resource/rate-resource'
import { ResourceCard } from '@/components/resource/resource-card'
import { Button } from '@/components/ui/button'
import type { SavedRow } from '@/domain/selectors'
import { formatDate } from '@/lib/format'
import { useDemoStore } from '@/store/demo-store'

/**
 * Feedback waiting: the full-width dark banner from the home feed mockup. The oldest is
 * "Next to review"; the rest are listed beside it. Shown only when something is pending.
 */
export function PendingBanner({ rows }: { rows: SavedRow[] }) {
  const pending = rows.filter((r) => r.pendingFeedback).sort((a, b) => a.item.status_changed_on.localeCompare(b.item.status_changed_on))
  if (!pending.length) return null
  const [next, ...later] = pending

  return (
    <section
      aria-labelledby="waiting-title"
      className="flex flex-col gap-6 rounded-3xl bg-primary p-5 text-primary-foreground shadow-tile md:p-8 lg:p-10"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="flex items-center gap-4">
          <span aria-hidden className="font-heading text-5xl leading-none font-bold md:text-6xl">
            {pending.length}
          </span>
          <h2 id="waiting-title" className="font-heading text-lg leading-snug font-bold md:text-2xl">
            <span className="sr-only">{pending.length} </span>
            {pending.length === 1 ? 'resource is' : 'resources are'} waiting for your feedback
            <span className="mt-1 hidden font-sans text-sm font-normal opacity-80 md:block">
              Feedback like yours is how Providers change what they offer.
            </span>
          </h2>
        </div>
        <Link to={myResourcesPaths.reviews} className="hidden items-center gap-1.5 font-semibold hover:underline md:inline-flex">
          See Resources pending feedback
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>

      <div className="grid gap-3 md:gap-4 lg:grid-cols-5">
        <NextToReview row={next} />

        {later.length > 0 && (
          <ol aria-label="Also waiting" className="flex flex-col gap-3 lg:col-span-2">
            {later.map((row) => (
              <li key={row.item.id}>
                <AlsoWaitingRow row={row} />
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  )
}

/** The oldest resource waiting for feedback, as the feature card on the banner. */
export function NextToReview({ row: next }: { row: SavedRow }) {
  const provider = useDemoStore((s) => s.data.providers.find((p) => p.id === next.resource.provider_id))
  return (
    <ResourceCard
      size="feature"
      className="lg:col-span-3"
      resource={next.resource}
      to={explorePaths.resource(next.resource.id)}
      provider={provider ?? { id: next.resource.provider_id, name: next.providerName }}
      label="Next to review"
      meta={`Completed use ${formatDate(next.item.status_changed_on)}`}
      action={<RateResource giveFeedbackPath={myResourcesPaths.pendingReview(next.resource.id)} size="lg" label="Your rating" />}
    />
  )
}

/** One of the other resources waiting for feedback: a small card with Give feedback. */
export function AlsoWaitingRow({ row }: { row: SavedRow }) {
  return (
    <ResourceCard
      size="sm"
      className="bg-card/95"
      resource={row.resource}
      to={explorePaths.resource(row.resource.id)}
      meta={`Completed use ${formatDate(row.item.status_changed_on)}`}
      action={
        <Button asChild variant="outline" size="sm" className="relative z-10 shrink-0">
          <Link to={myResourcesPaths.pendingReview(row.resource.id)}>
            Give feedback<span className="sr-only"> on {row.resource.name}</span>
          </Link>
        </Button>
      }
    />
  )
}
