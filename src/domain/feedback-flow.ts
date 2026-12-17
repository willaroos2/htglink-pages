// Give feedback (Community Partner): the question-by-question flow from the user story
// "Provide feedback on the resource". The step and answers live in the URL, so Back and a
// refresh work. Pure functions; saving goes through workflow.saveFeedback.
import type { Feedback, FeedbackUsed } from './types'

/** Every question, in order. "reason" is only on the "No" path; the rest only on "Yes". */
export const FEEDBACK_STEPS = ['used', 'reason', 'rating', 'goal', 'helped', 'fit', 'change', 'recommend', 'note'] as const
export type FeedbackStep = (typeof FEEDBACK_STEPS)[number]

/** Each question in a few words: for the progress bar and for where unfinished feedback stopped. */
export const FEEDBACK_STEP_LABELS: Record<FeedbackStep, string> = {
  used: 'Did you use it',
  reason: 'Why not',
  rating: 'Overall rating',
  goal: 'Your goal',
  helped: 'How well it helped',
  fit: 'Fit for your community',
  change: 'What you’d change',
  recommend: 'Would you recommend it',
  note: 'Anything else',
}

const YES_PATH: FeedbackStep[] = ['used', 'rating', 'goal', 'helped', 'fit', 'change', 'recommend', 'note']
const NO_PATH: FeedbackStep[] = ['used', 'reason']

/** "No" covers "not yet" too, as one of its reasons (user decision: no separate "Not yet" answer). */
export const NOT_YET = 'We haven’t used it yet'

/** Why a resource wasn't used: a fixed list (user story), from the reasons in the seed data. */
export const NOT_USED_REASONS = [
  NOT_YET,
  'Not available in our language',
  'Not relevant to our community',
  'Not accessible for our members',
  'Not available in our area',
  'Not enough time',
  'Cost was too high',
  'Found another resource',
] as const

/** What would make it a better fit: options (user story), from the seed data, then a comment. */
export const SUGGESTED_CHANGES = [
  'No changes needed',
  'More local examples',
  'Translate into another language',
  'Shorter or more flexible format',
  'Accessibility improvements',
] as const

export interface FeedbackAnswers {
  used: 'Yes' | 'No' | ''
  reason: string
  /** 1–5; 0 is unanswered. */
  rating: number
  goal: string
  /** 1–5 scales; 0 is unanswered. */
  helped: number
  helpedComment: string
  fit: number
  fitComment: string
  change: string
  changeComment: string
  recommend: 'Yes' | 'No' | ''
  recommendReason: string
  note: string
}

const PARAMS: Record<keyof FeedbackAnswers, string> = {
  used: 'used',
  reason: 'reason',
  rating: 'rating',
  goal: 'goal',
  helped: 'helped',
  helpedComment: 'helped_note',
  fit: 'fit',
  fitComment: 'fit_note',
  change: 'change',
  changeComment: 'change_note',
  recommend: 'recommend',
  recommendReason: 'recommend_note',
  note: 'note',
}

const scale = (v: string | null) => {
  const n = Number(v)
  return Number.isInteger(n) && n >= 1 && n <= 5 ? n : 0
}
const oneOf = <T extends string>(v: string | null, options: readonly T[]): T | '' => (options.includes(v as T) ? (v as T) : '')

/**
 * The flow's state from the URL. A star clicked elsewhere arrives as ?rating=n alone: that
 * rating is filled in and "Did you use it?" starts as Yes (user decision).
 */
export function readFeedback(params: URLSearchParams): { step: FeedbackStep; answers: FeedbackAnswers; started: boolean } {
  const get = (k: keyof FeedbackAnswers) => params.get(PARAMS[k]) ?? ''
  const rating = scale(params.get('rating'))
  const answers: FeedbackAnswers = {
    used: oneOf(params.get('used'), ['Yes', 'No'] as const) || (rating ? 'Yes' : ''),
    reason: oneOf(params.get('reason'), NOT_USED_REASONS),
    rating,
    goal: get('goal'),
    helped: scale(params.get('helped')),
    helpedComment: get('helpedComment'),
    fit: scale(params.get('fit')),
    fitComment: get('fitComment'),
    change: oneOf(params.get('change'), SUGGESTED_CHANGES),
    changeComment: get('changeComment'),
    recommend: oneOf(params.get('recommend'), ['Yes', 'No'] as const),
    recommendReason: get('recommendReason'),
    note: get('note'),
  }
  const step = oneOf(params.get('step'), FEEDBACK_STEPS) || 'used'
  return { step: stepsFor(answers).includes(step) ? step : 'used', answers, started: params.has('step') }
}

/** The URL search for a step and answers. Blank answers are left out. */
export function feedbackSearch(step: FeedbackStep, a: FeedbackAnswers): string {
  const p = new URLSearchParams({ step })
  for (const k of Object.keys(PARAMS) as (keyof FeedbackAnswers)[]) {
    const v = a[k]
    if (v) p.set(PARAMS[k], String(v))
  }
  return `?${p}`
}

/** The questions on this person's path: "No" ends after the reason. Before an answer, the longer "Yes" path. */
export const stepsFor = (a: FeedbackAnswers): FeedbackStep[] => (a.used === 'No' ? NO_PATH : YES_PATH)

/** Whether Next can be pressed. Comments, the recommend reason and the private note are optional. */
export function isAnswered(step: FeedbackStep, a: FeedbackAnswers): boolean {
  switch (step) {
    case 'used':
      return a.used !== ''
    case 'reason':
      return a.reason !== ''
    case 'rating':
      return a.rating > 0
    case 'goal':
      return a.goal.trim() !== ''
    case 'helped':
      return a.helped > 0
    case 'fit':
      return a.fit > 0
    case 'change':
      return a.change !== ''
    case 'recommend':
      return a.recommend !== ''
    case 'note':
      return true
  }
}

/** The step after this one, or 'done' at the end of the path. */
export function nextFeedbackStep(step: FeedbackStep, a: FeedbackAnswers): FeedbackStep | 'done' {
  const path = stepsFor(a)
  return path[path.indexOf(step) + 1] ?? 'done'
}

/** Where to pick up saved feedback: the first unanswered question, or the start when it's all answered. */
export function resumeStep(a: FeedbackAnswers): FeedbackStep {
  return stepsFor(a).find((s) => s !== 'note' && !isAnswered(s, a)) ?? 'used'
}

/** Whether every question on the path has been answered (Exit can save it part-way). */
export function isFeedbackComplete(f: Feedback): boolean {
  const a = fromFeedback(f)
  return stepsFor(a).every((s) => isAnswered(s, a))
}

/** Whether anything has been answered, so Exit has something to save. */
export const hasAnswers = (a: FeedbackAnswers) => a.used !== ''

const orNull = (v: string) => v.trim() || null

/** The answers as a feedback record's fields. Answers off the person's path are dropped. */
export function toFeedbackFields(a: FeedbackAnswers): Omit<Feedback, 'id' | 'resource_id' | 'community_partner_id' | 'submitted_on'> {
  const notYet = a.used === 'No' && a.reason === NOT_YET
  const used: FeedbackUsed = notYet ? 'Not yet' : a.used === 'No' ? 'No' : 'Yes'
  const yes = used === 'Yes'
  return {
    used,
    not_used_reason: used === 'No' ? orNull(a.reason) : null,
    experience_rating: yes && a.rating ? a.rating : null,
    goal: yes ? orNull(a.goal) : null,
    goal_helpfulness: yes && a.helped ? a.helped : null,
    goal_helpfulness_comment: yes ? orNull(a.helpedComment) : null,
    community_fit: yes && a.fit ? a.fit : null,
    community_fit_comment: yes ? orNull(a.fitComment) : null,
    suggested_change: yes ? orNull(a.change) : null,
    suggested_change_comment: yes ? orNull(a.changeComment) : null,
    would_recommend: yes && a.recommend ? a.recommend : null,
    recommend_reason: yes ? orNull(a.recommendReason) : null,
    private_note: yes ? orNull(a.note) : null,
  }
}

/** Earlier feedback as answers, to edit it (user decision: one feedback per resource, editable). */
export function fromFeedback(f: Feedback): FeedbackAnswers {
  const known = <T extends string>(v: string | null, options: readonly T[]) => (options.includes(v as T) ? (v as T) : '')
  return {
    used: f.used === 'Yes' ? 'Yes' : 'No',
    reason: f.used === 'Not yet' ? NOT_YET : known(f.not_used_reason, NOT_USED_REASONS),
    rating: f.experience_rating ?? 0,
    goal: f.goal ?? '',
    helped: f.goal_helpfulness ?? 0,
    helpedComment: f.goal_helpfulness_comment ?? '',
    fit: f.community_fit ?? 0,
    fitComment: f.community_fit_comment ?? '',
    change: known(f.suggested_change, SUGGESTED_CHANGES),
    changeComment: f.suggested_change_comment ?? '',
    recommend: f.would_recommend ?? '',
    recommendReason: f.recommend_reason ?? '',
    note: f.private_note ?? '',
  }
}

/** Where unfinished feedback stopped, for My reviews; undefined when it's complete. */
export function feedbackStoppedAt(f: Feedback): FeedbackStep | undefined {
  const a = fromFeedback(f)
  return stepsFor(a).find((s) => !isAnswered(s, a))
}
