import { ChevronDown } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { Feedback } from '@/domain/types'
import { formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'
import { DetailList, type Detail } from './detail-list'
import { StarRating } from './star-rating'

interface FeedbackEntryProps {
  feedback: Feedback
  /** Who or what the entry is headed by: the partner on a resource page, the resource on a profile. */
  title: string
  /** Where the title links to. Without it the title is plain text. */
  to?: string
  /** Shown before the title, for example the partner's avatar. */
  media?: ReactNode
  /** Show their goal and one comment, with every answer behind "See full feedback". */
  condensed?: boolean
}

const withComment = (main: string | number | null, comment: string | null) =>
  main === null ? comment : comment ? `${main}. ${comment}` : String(main)

const outOfFive = (score: number | null, comment: string | null) =>
  score === null ? comment : withComment(`${score} out of 5`, comment)

/** One Community Partner's feedback on a resource. The private note is never shown. */
export function FeedbackEntry({ feedback: f, title, to, media, condensed = false }: FeedbackEntryProps) {
  const details: Detail[] =
    f.used === 'Yes'
      ? [
          { label: 'Their goal', value: f.goal },
          { label: 'Helped with the goal', value: outOfFive(f.goal_helpfulness, f.goal_helpfulness_comment) },
          { label: 'Fit for their community', value: outOfFive(f.community_fit, f.community_fit_comment) },
          { label: 'Suggested change', value: withComment(f.suggested_change, f.suggested_change_comment) },
          { label: 'Would recommend', value: withComment(f.would_recommend, f.recommend_reason) },
        ]
      : [{ label: f.used === 'No' ? "Why they didn't use it" : 'Not used yet', value: f.not_used_reason }]

  const [open, setOpen] = useState(false)
  const answersId = useId()
  const comment = f.recommend_reason ?? f.goal_helpfulness_comment ?? f.community_fit_comment
  // Nothing to fold away when there's no comment to lead with, or only a reason for not using it.
  const folds = condensed && f.used === 'Yes' && !!comment

  return (
    <article className="flex flex-col gap-3">
      <header className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {media}
        <div className="grid min-w-0 flex-1 leading-tight">
          {to ? (
            <Link to={to} className="truncate text-sm font-medium hover:underline">
              {title}
            </Link>
          ) : (
            <span className="truncate text-sm font-medium">{title}</span>
          )}
          <span className="text-xs text-muted-foreground">{formatDate(f.submitted_on)}</span>
        </div>
        {f.experience_rating !== null ? (
          <StarRating value={f.experience_rating} size="sm" />
        ) : (
          <Badge variant="outline">{f.used === 'No' ? "Didn't use it" : 'Not used yet'}</Badge>
        )}
      </header>
      {folds && !open && (
        <div className="flex flex-col gap-1">
          <p className="max-w-prose text-base leading-relaxed">“{comment}”</p>
          {f.goal && <p className="text-sm text-muted-foreground">Their goal: {f.goal}</p>}
        </div>
      )}
      <div id={answersId} hidden={folds && !open}>
        <DetailList items={details} />
      </div>
      {folds && (
        <Button
          variant="ghost"
          size="sm"
          className="-mt-1 -ml-4 w-fit"
          aria-expanded={open}
          aria-controls={answersId}
          onClick={() => setOpen(!open)}
        >
          {open ? 'Show less' : 'See full feedback'}
          <span className="sr-only"> from {title}</span>
          <ChevronDown className={cn('transition-transform motion-reduce:transition-none', open && 'rotate-180')} />
        </Button>
      )}
    </article>
  )
}
