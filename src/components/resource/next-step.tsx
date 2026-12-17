import { useState } from 'react'
import { Link } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { isFeedbackComplete } from '@/domain/feedback-flow'
import { savedPlacement } from '@/domain/selectors'
import type { Feedback, Resource } from '@/domain/types'
import { formatDate, plural } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'
import { RateResource } from './rate-resource'
import { SaveToList } from './save-to-list'
import { StarRating } from './star-rating'

/**
 * new: not saved. saved: on a list, not used yet. review: used (or being used), no feedback.
 * reviewed: feedback given, finished or not.
 */
type Stage = 'new' | 'saved' | 'review' | 'reviewed'

interface NextStepProps {
  resource: Resource
  ownFeedback?: Feedback
  savedBy: number
  giveFeedbackPath: string
}

/**
 * The one thing to do next with a resource (user decision): save it when it's new to the
 * partner, review it once they've used it. The other actions stay below, quieter.
 */
export function NextStep({ resource, ownFeedback, savedBy, giveFeedbackPath }: NextStepProps) {
  const placement = useDemoStore(useShallow((s) => savedPlacement(s.data, s.session.communityPartnerId, resource.id)))
  const status = placement?.item.status
  const stage: Stage = ownFeedback ? 'reviewed' : !status ? 'new' : status === 'want_to_use' ? 'saved' : 'review'

  // Only a change made here animates; the page opens still.
  const [openedAt] = useState(stage)
  const arrive = stage !== openedAt && 'animate-in fade-in slide-in-from-bottom-2 duration-300 motion-reduce:animate-none'

  return (
    <div className="grid items-start gap-4 md:max-lg:grid-cols-2 lg:gap-6">
      {stage === 'review' && (
        <Card className={cn('dark', arrive)}>
          <CardContent className="flex flex-col items-center gap-6 py-3 text-center">
            <div className="flex flex-col gap-2">
              <h2 className="font-heading text-lg font-semibold">
                {status === 'currently_using' ? 'How is it working for you?' : 'How did it work for you?'}
              </h2>
              <p className="text-sm text-pretty">
                Feedback like yours is how Providers change what they offer.
              </p>
            </div>
            <RateResource giveFeedbackPath={giveFeedbackPath} size="lg" caption={false} strong />
          </CardContent>
        </Card>
      )}

      {stage === 'reviewed' && ownFeedback && (
        <Card className={cn(arrive)}>
          <CardContent>
            <OwnFeedback feedback={ownFeedback} giveFeedbackPath={giveFeedbackPath} />
          </CardContent>
        </Card>
      )}

      <Card className={cn((stage === 'new' || stage === 'saved') && 'md:max-lg:col-span-2')}>
        <CardContent className="flex flex-col gap-3">
          {stage === 'new' && <h2 className="text-center font-heading text-lg font-semibold">Want to use this?</h2>}
          {stage === 'saved' && (
            <h2 className={cn('text-center font-heading text-lg font-semibold', arrive)}>It’s on your list</h2>
          )}
          {/* Always in the same place in the tree, so saving never drops keyboard focus. */}
          <SaveToList resourceId={resource.id} resourceName={resource.name} prominent={stage === 'new'} />
          <p className="text-center text-sm text-muted-foreground">{plural(savedBy, 'organization')} saved this</p>
          {(stage === 'new' || stage === 'saved') && (
            <div className="mt-2 flex flex-col items-center gap-2 border-t pt-5">
              <p className="text-sm font-medium">Already used it?</p>
              <RateResource giveFeedbackPath={giveFeedbackPath} />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

/** What this organization said. One feedback per resource, editable (user decision). */
function OwnFeedback({ feedback: f, giveFeedbackPath }: { feedback: Feedback; giveFeedbackPath: string }) {
  const complete = isFeedbackComplete(f)
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <h2 className="font-heading text-lg font-semibold">Your feedback</h2>
      {/* Not used: the reason takes the stars' place (user decision). */}
      {f.used === 'Yes' ? (
        f.experience_rating !== null && <StarRating value={f.experience_rating} size="lg" />
      ) : (
        <p className="text-sm text-pretty">
          {f.used === 'Not yet' ? (
            'We haven’t used it yet'
          ) : (
            <>
              Didn’t use it
              {f.not_used_reason && <>: {f.not_used_reason}</>}
            </>
          )}
        </p>
      )}
      <p className="text-sm text-muted-foreground">
        {complete ? 'Shared' : 'Started'} {formatDate(f.submitted_on)}
      </p>
      {/* Feedback saved part-way on Exit is still the next step. */}
      <Button asChild variant={complete ? 'outline' : 'default'} size={complete ? 'default' : 'lg'} className="mt-2 w-full">
        <Link to={giveFeedbackPath}>{complete ? 'Edit feedback' : 'Finish your feedback'}</Link>
      </Button>
    </div>
  )
}
