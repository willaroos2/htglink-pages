import { CircleCheck, Lock, Star, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router'
import { explorePaths } from '@/app/paths'
import { useOriginVisit } from '@/app/visit-history'
import { AnswerOption } from '@/components/find/answer-option'
import { FlowQuestion } from '@/components/flow/flow-question'
import { FlowProgress } from '@/components/flow/flow-progress'
import { FlowTextarea } from '@/components/flow/flow-textarea'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import {
  FEEDBACK_STEP_LABELS,
  feedbackSearch,
  fromFeedback,
  hasAnswers,
  isAnswered,
  nextFeedbackStep,
  NOT_USED_REASONS,
  NOT_YET,
  readFeedback,
  resumeStep,
  stepsFor,
  SUGGESTED_CHANGES,
  toFeedbackFields,
  type FeedbackAnswers,
  type FeedbackStep,
} from '@/domain/feedback-flow'
import { resourceRating, savedPlacement } from '@/domain/selectors'
import { STATUS_LABELS, type Resource, type ResourceId } from '@/domain/types'
import { plural } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'


const RATING_WORDS = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent']

/**
 * Community Partner: Give feedback (user story "Provide feedback on the resource", flow in
 * Figma). Full screen and one question at a time, like Help me find a resource (user
 * decision). Stars elsewhere open it with their rating filled in and "Did you use it?" as
 * Yes; Review buttons open it empty. Earlier feedback opens to be edited (one per resource,
 * user decision). Exit saves what has been answered (user decision).
 */
export function FeedbackPage() {
  const resourceId = (useParams().resourceId ?? '') as ResourceId
  const location = useLocation()
  const navigate = useNavigate()
  const data = useDemoStore((s) => s.data)
  const cpId = useDemoStore((s) => s.session.communityPartnerId)
  const saveFeedback = useDemoStore((s) => s.saveFeedback)
  const resource = data.resources.find((r) => r.id === resourceId)
  const existing = data.feedback.find((f) => f.resource_id === resourceId && f.community_partner_id === cpId)
  // A resource already marked Completed use skips "Did you use it?" (claude/lists.md).
  const completed = useDemoStore((s) => savedPlacement(s.data, s.session.communityPartnerId, resourceId)?.item.status === 'completed_use')
  const origin = useOriginVisit()
  const exit = origin ?? { label: 'the resource', to: explorePaths.resource(resourceId) }

  const params = useMemo(() => new URLSearchParams(location.search), [location.search])
  const done = params.get('step') === 'done'
  const { step, answers, started } = readFeedback(params)
  const [savedOnExit, setSavedOnExit] = useState(false)

  const go = (to: FeedbackStep | 'done', next: FeedbackAnswers, replace = false) =>
    navigate(
      { search: to === 'done' ? '?step=done' : feedbackSearch(to, next) },
      // Answer changes replace the entry, so Back moves between questions.
      { replace, preventScrollReset: replace },
    )
  const answer = (next: FeedbackAnswers) => go(step, next, true)

  // Opening: earlier feedback comes back to edit, where it was left; a star's rating is filled in.
  useEffect(() => {
    if (started || done) return
    const fromStars = answers.rating > 0
    const base = existing ? { ...fromFeedback(existing), ...(fromStars ? { used: 'Yes' as const, rating: answers.rating } : {}) } : answers
    const start = completed && base.used === '' ? { ...base, used: 'Yes' as const } : base
    go((existing && !fromStars) || completed ? resumeStep(start) : 'used', start, true)
  }, [started, done])

  // A new question starts at the top, with its heading focused.
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    window.scrollTo({ top: 0 })
    heading.current?.focus({ preventScroll: true })
  }, [step, done])

  if (!resource || (!started && !done)) return null
  const provider = data.providers.find((p) => p.id === resource.provider_id)

  const path = stepsFor(answers).filter((s) => !(completed && s === 'used' && answers.used === 'Yes'))
  const following = nextFeedbackStep(step, answers)
  const next = () => {
    if (following !== 'done') return go(following, answers)
    saveFeedback(resource.id, toFeedbackFields(answers))
    go('done', answers)
  }
  const back = () => {
    const i = path.indexOf(step)
    if (i > 0) go(path[i - 1], answers)
  }
  // Exit offers to publish what's been answered (user decision), or to carry on.
  const leave = () => {
    const fields = toFeedbackFields(answers)
    const unchanged = existing && JSON.stringify({ ...existing, ...fields }) === JSON.stringify(existing)
    if (done || !hasAnswers(answers) || unchanged) return navigate(exit.to)
    setSavedOnExit(true)
  }
  const publishAndLeave = () => {
    saveFeedback(resource.id, toFeedbackFields(answers))
    navigate(exit.to)
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        {done ? (
          <div aria-hidden className="h-1.5 rounded-full bg-primary motion-safe:animate-in motion-safe:fade-in" />
        ) : (
          <FlowProgress
            labels={path.map((s) => FEEDBACK_STEP_LABELS[s])}
            current={path.indexOf(step)}
            canJump={(i) => isAnswered(path[i], answers)}
            onJump={(i) => go(path[i], answers)}
          />
        )}
        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 truncate text-sm text-muted-foreground">
            Feedback on <span className="font-medium text-foreground">{resource.name}</span>
          </p>
          <Button variant="ghost" size="sm" onClick={leave}>
            <X data-icon="inline-start" />
            Exit
            <span className="sr-only">, back to {exit.label}</span>
          </Button>
        </div>
      </div>

      {done ? (
        <Done resource={resource} providerName={provider?.name ?? 'the Provider'} exit={exit} heading={heading} />
      ) : (
        <FlowQuestion
          id="feedback-question"
          headingRef={heading}
          title={questionTitle(step, resource)}
          intro={INTROS[step]}
          onBack={step === 'used' ? undefined : back}
          onNext={next}
          nextLabel={following === 'done' ? 'Send feedback' : 'Next'}
          nextDisabled={!isAnswered(step, answers)}
        >
          <Question step={step} answers={answers} onAnswer={answer} />
        </FlowQuestion>
      )}

      <AlertDialog open={savedOnExit} onOpenChange={setSavedOnExit}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Thanks for what you’ve shared so far</AlertDialogTitle>
            <AlertDialogDescription>
              Your feedback will be published. Your answers count toward the resource’s rating and the Provider can see them. The more detail you can provide, the better this resource can be improved for other organizations.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            {/* Stays in the flow, saving nothing yet. */}
            <AlertDialogCancel onClick={() => setSavedOnExit(false)}>Complete my review</AlertDialogCancel>
            <AlertDialogAction onClick={publishAndLeave}>Publish feedback</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

function questionTitle(step: FeedbackStep, resource: Resource): string {
  switch (step) {
    case 'used':
      return `Did you use ${resource.name}?`
    case 'reason':
      return 'What got in the way?'
    case 'rating':
      return 'Overall, how would you rate your experience?'
    case 'goal':
      return 'What was your goal in using it?'
    case 'helped':
      return 'How well did it help you reach that goal?'
    case 'fit':
      return 'How appropriate was it for the community you work with?'
    case 'change':
      return 'What would make it a better fit?'
    case 'recommend':
      return 'Would you recommend it to others?'
    case 'note':
      return 'Anything else you’d like us to know?'
  }
}

/** The line under each question. */
const INTROS: Record<FeedbackStep, ReactNode> = {
  used: 'Your answers help Providers shape resources around communities like yours.',
  reason: 'Pick the closest reason.',
  rating: 'Think about the whole experience, from finding it to using it.',
  goal: 'A sentence or two is plenty.',
  helped: 'Be honest: low scores help Providers just as much as high ones.',
  fit: 'Think about language, culture and how people in your community live.',
  change: 'Pick the change that would matter most.',
  recommend: 'To another organization like yours.',
  note: (
    <span className="inline-flex items-center gap-1.5">
      <Lock aria-hidden className="size-4 shrink-0" />
      This stays private. It won’t be shared with the Provider.
    </span>
  ),
}

interface QuestionProps {
  step: FeedbackStep
  answers: FeedbackAnswers
  onAnswer: (next: FeedbackAnswers) => void
}

/** The answers to the current question. Single choices replace each other. */
function Question({ step, answers: a, onAnswer }: QuestionProps) {
  const set = (patch: Partial<FeedbackAnswers>) => onAnswer({ ...a, ...patch })
  const grid = 'grid gap-3 sm:grid-cols-2'

  switch (step) {
    case 'used':
      return (
        <div className={grid}>
          {(['Yes', 'No'] as const).map((v) => (
            <AnswerOption key={v} selected={a.used === v} onToggle={() => set({ used: a.used === v ? '' : v })}>
              {v}
            </AnswerOption>
          ))}
        </div>
      )
    case 'reason':
      return (
        <div className={grid}>
          {NOT_USED_REASONS.map((r) => (
            <AnswerOption
              key={r}
              selected={a.reason === r}
              onToggle={() => set({ reason: a.reason === r ? '' : r })}
              hint={r === NOT_YET ? 'You can rate it once you have' : undefined}
            >
              {r}
            </AnswerOption>
          ))}
        </div>
      )
    case 'rating':
      return <StarAnswer value={a.rating} onChange={(rating) => set({ rating })} />
    case 'goal':
      return (
        <FlowTextarea
          label="Your goal"
          hideLabel
          value={a.goal}
          onChange={(goal) => set({ goal })}
          placeholder="For example, help families understand the new clinic hours"
          autoFocus
        />
      )
    case 'helped':
      return (
        <div className="flex flex-col gap-6">
          <ScaleAnswer value={a.helped} onChange={(helped) => set({ helped })} low="Not at all" high="Completely" />
          <FlowTextarea label="Tell us more (optional)" value={a.helpedComment} onChange={(helpedComment) => set({ helpedComment })} />
        </div>
      )
    case 'fit':
      return (
        <div className="flex flex-col gap-6">
          <ScaleAnswer value={a.fit} onChange={(fit) => set({ fit })} low="Not at all" high="Very appropriate" />
          <FlowTextarea label="Tell us more (optional)" value={a.fitComment} onChange={(fitComment) => set({ fitComment })} />
        </div>
      )
    case 'change':
      return (
        <div className="flex flex-col gap-6">
          <div className={grid}>
            {SUGGESTED_CHANGES.map((c) => (
              <AnswerOption key={c} selected={a.change === c} onToggle={() => set({ change: a.change === c ? '' : c })}>
                {c}
              </AnswerOption>
            ))}
          </div>
          <FlowTextarea
            label="Anything specific? (optional)"
            value={a.changeComment}
            onChange={(changeComment) => set({ changeComment })}
          />
        </div>
      )
    case 'recommend':
      return (
        <div className="flex flex-col gap-6">
          <div className={grid}>
            {(['Yes', 'No'] as const).map((v) => (
              <AnswerOption key={v} selected={a.recommend === v} onToggle={() => set({ recommend: a.recommend === v ? '' : v })}>
                {v}
              </AnswerOption>
            ))}
          </div>
          <FlowTextarea label="Why? (optional)" value={a.recommendReason} onChange={(recommendReason) => set({ recommendReason })} />
        </div>
      )
    case 'note':
      return (
        <FlowTextarea
          label="Anything else (optional)"
          hideLabel
          value={a.note}
          onChange={(note) => set({ note })}
          placeholder="Optional"
          rows={4}
          autoFocus
        />
      )
  }
}

/** Five large stars; the chosen rating also shows in words. */
function StarAnswer({ value, onChange }: { value: number; onChange: (rating: number) => void }) {
  const [hovered, setHovered] = useState(0)
  const shown = hovered || value
  return (
    <div className="flex flex-col items-center gap-3">
      <div role="radiogroup" aria-label="Overall rating" className="flex items-center gap-1 sm:gap-2" onMouseLeave={() => setHovered(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={`${n} out of 5, ${RATING_WORDS[n]}`}
            onClick={() => onChange(n)}
            onMouseEnter={() => setHovered(n)}
            className="rounded-lg p-1 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Star
              aria-hidden
              className={cn(
                'size-10 transition duration-150 ease-out sm:size-12',
                n <= shown ? 'fill-foreground text-foreground' : 'text-muted-foreground/40',
                n <= shown && 'motion-safe:scale-105',
              )}
            />
          </button>
        ))}
      </div>
      <p className="h-6 text-base font-medium" aria-live="polite">
        {shown ? `${RATING_WORDS[shown]} · ${shown} out of 5` : ''}
      </p>
    </div>
  )
}

/** A 1–5 scale as five numbered buttons with words at the ends (user decision). */
function ScaleAnswer({ value, onChange, low, high }: { value: number; onChange: (n: number) => void; low: string; high: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div role="radiogroup" aria-label={`1 is ${low}, 5 is ${high}`} className="grid grid-cols-5 gap-2 sm:gap-3">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={n === 1 ? `1, ${low}` : n === 5 ? `5, ${high}` : String(n)}
            onClick={() => onChange(n)}
            className={cn(
              'flex h-14 items-center justify-center rounded-xl border bg-background text-lg font-semibold outline-none',
              'transition duration-200 ease-out hover:border-foreground/30 focus-visible:ring-3 focus-visible:ring-ring/50',
              value === n && 'border-primary bg-primary text-primary-foreground hover:border-primary',
            )}
          >
            {n}
          </button>
        ))}
      </div>
      <div aria-hidden className="flex justify-between gap-4 text-sm text-muted-foreground">
        <span>{low}</span>
        <span className="text-right">{high}</span>
      </div>
    </div>
  )
}

interface DoneProps {
  resource: Resource
  providerName: string
  exit: { label: string; to: string }
  heading: RefObject<HTMLHeadingElement | null>
}

/** After sending: thanks, what happened (the rating, who was told) and the way out. Nothing is sent in the prototype. */
function Done({ resource, providerName, exit, heading }: DoneProps) {
  const data = useDemoStore((s) => s.data)
  const cpId = useDemoStore((s) => s.session.communityPartnerId)
  const own = data.feedback.find((f) => f.resource_id === resource.id && f.community_partner_id === cpId)
  const rating = resourceRating(data, resource.id)
  const item = data.listItems.find((i) => i.resource_id === resource.id && i.community_partner_id === cpId)
  const message =
    own?.used === 'Yes' && rating.average !== null
      ? `${resource.name} is now rated ${rating.average.toFixed(1)} from ${plural(rating.count, 'review')}. We’ve let ${providerName} and the HTG team know.`
      : own?.used === 'Not yet'
        ? 'Come back and rate it once you’ve used it.'
        : `${providerName} and the HTG team will see why it didn’t work for you.`
  return (
    <section aria-labelledby="feedback-done" className="mx-auto flex w-full max-w-xl flex-col items-center gap-6 py-6 text-center md:py-12">
      <CircleCheck
        aria-hidden
        className="size-14 text-primary motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:duration-500 motion-safe:ease-out"
      />
      <div className="flex flex-col gap-3">
        <h1
          id="feedback-done"
          ref={heading}
          tabIndex={-1}
          className="font-heading text-3xl font-semibold tracking-tight text-balance outline-none md:text-4xl"
        >
          Thanks for your feedback
        </h1>
        <p className="text-base text-pretty">{message}</p>
        {/* The first answer sets the list status (user decision). */}
        {item && (
          <p className="text-base text-pretty">
            It’s now marked <span className="font-medium">{STATUS_LABELS[item.status]}</span> on your list.
          </p>
        )}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Button asChild size="lg">
          <Link to={exit.to}>Back to {exit.label}</Link>
        </Button>
        {exit.to !== explorePaths.resource(resource.id) && (
          <Button asChild size="lg" variant="outline">
            <Link to={explorePaths.resource(resource.id)}>View resource</Link>
          </Button>
        )}
      </div>
    </section>
  )
}
