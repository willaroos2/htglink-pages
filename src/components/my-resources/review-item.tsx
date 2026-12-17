import { Lock } from 'lucide-react'
import type { ReactNode, Ref } from 'react'
import { Link } from 'react-router'
import { explorePaths, myResourcesPaths } from '@/app/paths'
import { OrgAvatar } from '@/components/layout/org-avatar'
import { StarRating } from '@/components/resource/star-rating'
import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { FEEDBACK_STEP_LABELS, feedbackStoppedAt } from '@/domain/feedback-flow'
import type { ReviewRow } from '@/domain/selectors'
import type { Feedback } from '@/domain/types'
import { formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'

const quote = (text: string) => `“${text}”`

interface ReviewItemProps {
  row: ReviewRow
  /** Opened from "Read your review": outlined so it's easy to spot. */
  linked: boolean
  ref?: Ref<HTMLLIElement>
}

/** One review the partner left: what they said and their rating, with every answer folded below. Goes inside an Accordion. */
export function ReviewItem({ row, linked, ref }: ReviewItemProps) {
  const { feedback: f, resource, providerName, complete, providerChange } = row
  const logoUrl = useDemoStore((s) => s.data.providers.find((p) => p.id === resource.provider_id)?.logo_url)
  const used = f.used === 'Yes'
  const said = f.goal_helpfulness_comment ?? f.recommend_reason ?? f.community_fit_comment
  const stopped = complete ? null : feedbackStoppedAt(f)

  return (
    <AccordionItem value={f.id} asChild>
      <li ref={ref} className={cn('flex gap-4 px-5 pt-5 pb-3 md:px-6', linked && 'rounded-3xl ring-2 ring-primary ring-inset')}>
        <OrgAvatar name={providerName} logoUrl={logoUrl} className="size-12 max-sm:hidden" />
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-col-reverse gap-x-6 gap-y-1 sm:flex-row sm:justify-between">
            <div className="flex flex-col gap-0.5">
              <h3 className="font-heading text-base leading-snug font-semibold">
                <Link to={explorePaths.resource(resource.id)} className="underline-offset-3 hover:underline">
                  {resource.name}
                </Link>
              </h3>
              <p className="text-muted-foreground">{providerName}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2 self-start">
              {!complete && <Badge variant="secondary">In progress</Badge>}
              <time dateTime={f.submitted_on} className="text-muted-foreground">
                <span className="sr-only">Reviewed </span>
                {formatDate(f.submitted_on)}
              </time>
            </div>
          </div>

          {used ? (
            said && <blockquote className="mt-3 font-heading text-xl leading-snug font-semibold text-balance">{quote(said)}</blockquote>
          ) : (
            <p className="mt-3 font-heading text-xl leading-snug font-semibold">{f.used === 'No' ? 'Not used' : 'Not used yet'}</p>
          )}

          <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
            {used ? (
              <span className="flex items-center gap-2 font-semibold">
                Experience <Score value={f.experience_rating} />
              </span>
            ) : (
              <span>{f.not_used_reason && `${f.not_used_reason}. `}No ratings given.</span>
            )}
            {providerChange && <span className="text-muted-foreground">Provider made a change</span>}
            {stopped && <span className="text-muted-foreground">Next: {FEEDBACK_STEP_LABELS[stopped]}</span>}
          </div>

          <div className="mt-1 flex min-h-11 flex-wrap items-center justify-between gap-x-4">
            <AccordionTrigger className="flex-none flex-row-reverse font-semibold underline underline-offset-3">
              <span>
                <span className="group-aria-expanded/accordion-trigger:hidden">Read full review</span>
                <span className="hidden group-aria-expanded/accordion-trigger:inline">Hide full review</span>
                <span className="sr-only"> of {resource.name}</span>
              </span>
            </AccordionTrigger>
            <Button asChild variant={complete ? 'ghost' : 'default'} size="sm" className={cn(complete && '-mr-3.5')}>
              <Link to={myResourcesPaths.review(resource.id)}>
                {complete ? 'Edit review' : 'Finish review'}
                <span className="sr-only"> of {resource.name}</span>
              </Link>
            </Button>
          </div>
          {/* h-auto: shadcn fixes the open height, which clips answers when the page gets narrower. */}
          <AccordionContent className="h-auto pb-3">
            <FullReview feedback={f} change={providerChange?.summary} />
          </AccordionContent>
        </div>
      </li>
    </AccordionItem>
  )
}

/** Stars with the score in words. */
function Score({ value }: { value: number | null }) {
  if (value === null) return <span className="font-normal text-muted-foreground">Not rated</span>
  return (
    <span className="flex items-center gap-2 font-semibold">
      <span aria-hidden>
        <StarRating value={value} size="sm" />
      </span>
      {value} out of 5
    </span>
  )
}

/** Every answer given. Unanswered questions are left out. */
function FullReview({ feedback: f, change }: { feedback: Feedback; change?: string }) {
  return (
    <div className="overflow-hidden rounded-xl bg-muted">
      <dl className="grid gap-x-10 gap-y-4.5 p-5 sm:grid-cols-2">
        {f.used === 'Yes' ? (
          <>
            <Answer label="Overall experience">
              <Score value={f.experience_rating} />
            </Answer>
            {f.would_recommend && <Answer label="Would recommend" main={f.would_recommend} comment={f.recommend_reason} />}
            {(f.goal || f.goal_helpfulness !== null) && (
              <Answer label="Goal, and how much it helped" main={f.goal} comment={f.goal_helpfulness_comment}>
                {f.goal_helpfulness !== null && <Score value={f.goal_helpfulness} />}
              </Answer>
            )}
            {(f.community_fit !== null || f.community_fit_comment) && (
              <Answer label="Fit with our community" comment={f.community_fit_comment}>
                {f.community_fit !== null && <Score value={f.community_fit} />}
              </Answer>
            )}
            {(f.suggested_change || f.suggested_change_comment) && (
              <Answer label="Suggested change" main={f.suggested_change} comment={f.suggested_change_comment} />
            )}
          </>
        ) : (
          <>
            <Answer label="Did you use it?" main={f.used} />
            {f.not_used_reason && <Answer label="Reason" main={f.not_used_reason} />}
          </>
        )}
        {f.private_note && (
          <Answer
            label={
              <span className="flex items-center gap-1.5 font-semibold text-foreground">
                <Lock className="size-4" aria-hidden />
                Private
              </span>
            }
            comment={f.private_note}
          >
            <span className="order-last text-xs text-muted-foreground">Only your organization can see this.</span>
          </Answer>
        )}
      </dl>
      {change && (
        <dl className="bg-primary px-5 py-3.5 text-primary-foreground">
          <dt className="font-semibold">Provider made a change</dt>
          <dd>{change}</dd>
        </dl>
      )}
    </div>
  )
}

interface AnswerProps {
  label: ReactNode
  main?: string | null
  comment?: string | null
  children?: ReactNode
}

function Answer({ label, main, comment, children }: AnswerProps) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="flex flex-col gap-1">
        {main && <span className="font-semibold">{main}</span>}
        {children}
        {comment && <span>{quote(comment)}</span>}
      </dd>
    </div>
  )
}
