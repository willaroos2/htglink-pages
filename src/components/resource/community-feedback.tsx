import { ChevronDown, MessageSquare } from 'lucide-react'
import { useState } from 'react'
import { organizationPath } from '@/app/paths'
import { OrgAvatarLink } from '@/components/organization/org-avatar-link'
import { Button } from '@/components/ui/button'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import type { FeedbackSummary } from '@/domain/selectors'
import type { CommunityPartner, Feedback } from '@/domain/types'
import { plural } from '@/lib/format'
import { FeedbackEntry } from './feedback-entry'
import { StarRating } from './star-rating'

/** How many entries show before "Show all". */
const FIRST = 3

interface CommunityFeedbackProps {
  feedback: Feedback[]
  summary: FeedbackSummary
  rating: { average: number | null; count: number }
  partnerById: (id: string) => CommunityPartner | undefined
}

/** Everyone's feedback on a resource: the scores first, then each partner's words. */
export function CommunityFeedback({ feedback, summary, rating, partnerById }: CommunityFeedbackProps) {
  const [all, setAll] = useState(false)
  const shown = all ? feedback : feedback.slice(0, FIRST)

  return (
    <section className="flex flex-col gap-6">
      <h2 className="font-heading text-lg font-semibold">Feedback from Community Partners</h2>
      {feedback.length === 0 ? (
        <Empty className="border border-dashed">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <MessageSquare />
            </EmptyMedia>
            <EmptyTitle>No feedback yet</EmptyTitle>
            <EmptyDescription>Be the first to share how this resource worked for you.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <>
          {rating.average !== null && (
            <div className="grid items-center gap-6 rounded-2xl bg-muted p-5 sm:grid-cols-3">
              <div className="flex items-center gap-4 sm:flex-col sm:items-start sm:gap-2">
                <span className="font-heading text-5xl leading-none font-semibold">{rating.average.toFixed(1)}</span>
                <div className="flex flex-col gap-1">
                  <StarRating value={rating.average} />
                  <span className="text-sm text-muted-foreground">{plural(rating.count, 'rating')}</span>
                </div>
              </div>
              <dl className="flex flex-col gap-4 sm:col-span-2">
                {summary.helped !== null && (
                  <Score label="Helped with the goal" value={`${summary.helped.toFixed(1)} out of 5`} share={summary.helped / 5} />
                )}
                {summary.fit !== null && (
                  <Score label="Fit for their community" value={`${summary.fit.toFixed(1)} out of 5`} share={summary.fit / 5} />
                )}
                {summary.recommendAnswers > 0 && (
                  <Score
                    label="Would recommend"
                    value={`${summary.recommendYes} of ${summary.recommendAnswers}`}
                    share={summary.recommendYes / summary.recommendAnswers}
                  />
                )}
              </dl>
            </div>
          )}
          <ul className="flex flex-col divide-y">
            {shown.map((f) => {
              const partner = partnerById(f.community_partner_id)
              if (!partner) return null
              return (
                <li key={f.id} className="py-5 first:pt-0 last:pb-0">
                  <FeedbackEntry
                    feedback={f}
                    title={partner.name}
                    to={organizationPath('community-partner', partner.id)}
                    media={<OrgAvatarLink organization={partner} className="size-10" />}
                    condensed
                  />
                </li>
              )
            })}
          </ul>
          {!all && feedback.length > FIRST && (
            <Button variant="outline" className="w-fit" onClick={() => setAll(true)}>
              Show all {feedback.length}
              <ChevronDown />
            </Button>
          )}
        </>
      )}
    </section>
  )
}

/** A labelled score with a bar. The bar repeats the value, so it's hidden from screen readers. */
function Score({ label, value, share }: { label: string; value: string; share: number }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between gap-3 text-sm">
        <dt>{label}</dt>
        <dd className="font-semibold whitespace-nowrap tabular-nums">{value}</dd>
      </div>
      <div aria-hidden className="h-2 overflow-hidden rounded-full bg-border">
        <svg className="block size-full fill-foreground" viewBox="0 0 100 1" preserveAspectRatio="none">
          <rect width={share * 100} height="1" />
        </svg>
      </div>
    </div>
  )
}
