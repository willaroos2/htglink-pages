import { MessageSquareText } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'
import { explorePaths, myResourcesPaths } from '@/app/paths'
import { StarRating } from '@/components/resource/star-rating'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { FEEDBACK_STEP_LABELS, feedbackStoppedAt } from '@/domain/feedback-flow'
import type { ReviewRow } from '@/domain/selectors'
import type { Feedback } from '@/domain/types'
import { formatDate } from '@/lib/format'
import { SideMenu, SideMenuPicker } from './side-menu'

/** What the partner said about using it: their stars, or why they didn't use it. */
function Outcome({ feedback: f }: { feedback: Feedback }) {
  if (f.used === 'Not yet') return <span className="text-muted-foreground">Haven’t used it yet</span>
  if (f.used === 'No') return <span>Didn’t use it{f.not_used_reason && `: ${f.not_used_reason}`}</span>
  return f.experience_rating !== null ? (
    <StarRating value={f.experience_rating} size="sm" />
  ) : (
    <span className="text-muted-foreground">Not rated yet</span>
  )
}

type ReviewView = 'completed' | 'in-progress' | 'top' | 'low'

const VIEWS: {
  id: ReviewView
  label: string
  description: string
  empty: string
  match: (r: ReviewRow) => boolean
}[] = [
  {
    id: 'in-progress',
    label: 'In progress',
    description: 'Reviews you left part-way. They’re published as they are; finish them any time.',
    empty: 'Nothing in progress. Reviews you leave part-way show here.',
    match: (r) => !r.complete,
  },
  {
    id: 'completed',
    label: 'Completed',
    description: 'Reviews you finished.',
    empty: 'Reviews you finish will show here.',
    match: (r) => r.complete,
  },
  {
    id: 'top',
    label: 'Top rated',
    description: 'Resources you gave 4 or 5 stars.',
    empty: 'No 4 or 5 star reviews yet.',
    match: (r) => (r.feedback.experience_rating ?? 0) >= 4,
  },
  {
    id: 'low',
    label: 'Bottom rated',
    description: 'Resources you gave 1 or 2 stars.',
    empty: 'No 1 or 2 star reviews.',
    match: (r) => r.feedback.experience_rating !== null && r.feedback.experience_rating <= 2,
  },
]

/**
 * My reviews (user decision): every review the partner has given, laid out like My Lists: a
 * menu of views on the left (a dropdown on phones and tablets) beside a table. Views: In progress
 * (published part-way from the flow's Exit), Completed, Top rated (4–5 stars) and Bottom rated
 * (1–2 stars). The view lives in the URL (?reviews=). Each row opens the flow to edit or finish.
 */
export function MyReviews({ rows }: { rows: ReviewRow[] }) {
  const [params, setParams] = useSearchParams()
  const fallback: ReviewView = rows.some((r) => !r.complete) ? 'in-progress' : 'completed'
  const view = VIEWS.find((v) => v.id === params.get('reviews')) ?? VIEWS.find((v) => v.id === fallback)!
  const items = VIEWS.map((v) => ({ id: v.id, label: v.label, count: rows.filter(v.match).length }))
  const pick = (id: string) =>
    setParams(
      (p) => {
        p.set('reviews', id)
        return p
      },
      { replace: true, preventScrollReset: true },
    )
  const shown = rows.filter(view.match)

  return (
    <section aria-labelledby="my-reviews" className="grid items-start gap-6 lg:grid-cols-12">
      <Card size="sm" className="hidden lg:col-span-3 lg:flex">
        <CardContent>
          <SideMenu label="My reviews" items={items} selectedId={view.id} onSelect={pick} />
        </CardContent>
      </Card>

      <div className="flex min-w-0 flex-col gap-4 lg:col-span-9">
        {/* Phones and tablets: the same views as a dropdown, as My Lists does. */}
        <SideMenuPicker label="Choose a view" items={items} selectedId={view.id} onSelect={pick} className="lg:hidden" />
        {/* The view's name sits inside its card, styled like the selected list's (user decision). */}
        <Card className="min-w-0">
          <CardContent className="flex flex-col gap-4">
            <h3 id="my-reviews-view" className="truncate font-heading text-xl font-semibold tracking-tight">
              {view.label}
            </h3>
            <p className="text-sm text-muted-foreground">{view.description}</p>
            <ReviewsTable
              rows={shown}
              empty={view.empty}
              dateLabel={view.id === 'completed' ? 'Shared' : view.id === 'in-progress' ? 'Last saved' : 'Date'}
            />
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

function ReviewsTable({ rows, empty, dateLabel }: { rows: ReviewRow[]; empty: string; dateLabel: string }) {
  if (!rows.length) {
    return (
      <Empty className="border border-dashed">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <MessageSquareText />
          </EmptyMedia>
          <EmptyTitle>No reviews here</EmptyTitle>
          <EmptyDescription>{empty}</EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  }
  const progress = (r: ReviewRow) => {
    const stopped = feedbackStoppedAt(r.feedback)
    return stopped ? `Next: ${FEEDBACK_STEP_LABELS[stopped]}` : undefined
  }
  const action = (r: ReviewRow) => (
    <Button asChild variant="outline" size="sm">
      <Link to={myResourcesPaths.review(r.resource.id)}>
        {r.complete ? 'Edit' : 'Finish review'}
        <span className="sr-only">, {r.resource.name}</span>
      </Link>
    </Button>
  )
  return (
    <>
      <Table className="hidden md:table">
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Provider</TableHead>
            <TableHead>Your review</TableHead>
            <TableHead>{dateLabel}</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.feedback.id}>
              <TableCell className="max-w-56 font-medium whitespace-normal">
                <Link to={explorePaths.resource(r.resource.id)} className="hover:underline">
                  {r.resource.name}
                </Link>
              </TableCell>
              <TableCell className="max-w-40 whitespace-normal text-muted-foreground">{r.providerName}</TableCell>
              <TableCell className="max-w-64 whitespace-normal">
                <Outcome feedback={r.feedback} />
                {progress(r) && <span className="block text-xs text-muted-foreground">{progress(r)}</span>}
              </TableCell>
              <TableCell className="whitespace-nowrap text-muted-foreground">{formatDate(r.feedback.submitted_on)}</TableCell>
              <TableCell className="text-right">{action(r)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <ul className="flex flex-col divide-y md:hidden">
        {rows.map((r) => (
          <li key={r.feedback.id} className="flex flex-col gap-2 py-3 first:pt-0">
            <div className="flex min-w-0 flex-col gap-0.5">
              <Link to={explorePaths.resource(r.resource.id)} className="text-sm font-medium hover:underline">
                {r.resource.name}
              </Link>
              <span className="text-xs text-muted-foreground">
                {r.providerName} · {formatDate(r.feedback.submitted_on)}
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <div className="flex flex-col gap-0.5">
                <Outcome feedback={r.feedback} />
                {progress(r) && <span className="text-xs text-muted-foreground">{progress(r)}</span>}
              </div>
              {action(r)}
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
