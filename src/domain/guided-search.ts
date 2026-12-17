// Help me find a resource (Community Partner): a guided search, one question at a time.
// From the user story and flow (Figma). Pure functions over DemoData; the answers and the
// step live in the URL, so Back works and a saved search reopens where it was saved.
import { categoryOf, completedCount, DEFAULT_SORT, noFilters, similarPartnerIds, type ExploreFilters } from './explore'
import { resourceRating } from './selectors'
import {
  AUDIENCES,
  BARRIERS,
  CATEGORIES,
  COMMUNITY_GOALS,
  type Audience,
  type Barrier,
  type Category,
  type CommunityGoal,
  type CommunityPartnerId,
  type DemoData,
  type GuidedSearch,
  type Resource,
} from './types'

/** The five questions, in order. After the last (or "I don't know"), the results open in Explore. */
export const FIND_QUESTIONS = ['for', 'goal', 'barrier', 'type', 'sub'] as const
export type FindQuestion = (typeof FIND_QUESTIONS)[number]
export type FindStep = FindQuestion

export interface FindAnswers {
  /** 1. Who is this for? Starts as the partner's profile audiences (user decision). */
  audiences: Audience[]
  /** "Other": free text, matched against resource tags (user decision). */
  otherAudience: string
  /** 2. What goal are you hoping to achieve? */
  goals: CommunityGoal[]
  otherGoal: string
  goalUnknown: boolean
  /** 3. What's stopping you from achieving this goal? */
  barriers: Barrier[]
  otherBarrier: string
  barrierUnknown: boolean
  /** 4. Which formats have worked for you before? */
  categories: Category[]
  /** "None of these have worked". */
  categoriesNone: boolean
  typeUnknown: boolean
  /** 5. Which of these have worked well? Subcategories of the picked formats. */
  subcategories: string[]
  subcategoriesNone: boolean
  subUnknown: boolean
}

export const EMPTY_ANSWERS: FindAnswers = {
  audiences: [],
  otherAudience: '',
  goals: [],
  otherGoal: '',
  goalUnknown: false,
  barriers: [],
  otherBarrier: '',
  barrierUnknown: false,
  categories: [],
  categoriesNone: false,
  typeUnknown: false,
  subcategories: [],
  subcategoriesNone: false,
  subUnknown: false,
}

const isStep = (v: string | null): v is FindStep => FIND_QUESTIONS.includes(v as FindQuestion)
const pick = <T extends string>(values: string[], allowed: readonly T[]) =>
  [...new Set(values)].filter((v): v is T => allowed.includes(v as T))

export interface FindState {
  step: FindStep
  answers: FindAnswers
  /** The URL has answers (false only on a fresh start, before the profile audiences are filled in). */
  started: boolean
}

/** Reads the step and answers from the URL, ignoring anything unknown. */
export function readFind(params: URLSearchParams): FindState {
  const step = params.get('step')
  const unknown = params.getAll('unknown')
  const none = params.getAll('none')
  const categories = pick(params.getAll('type'), Object.keys(CATEGORIES) as Category[])
  const answers: FindAnswers = {
    audiences: pick(params.getAll('for'), AUDIENCES),
    otherAudience: params.get('for_other')?.trim() ?? '',
    goals: pick(params.getAll('goal'), COMMUNITY_GOALS),
    otherGoal: params.get('goal_other')?.trim() ?? '',
    goalUnknown: unknown.includes('goal'),
    barriers: pick(params.getAll('barrier'), BARRIERS),
    otherBarrier: params.get('barrier_other')?.trim() ?? '',
    barrierUnknown: unknown.includes('barrier'),
    categories,
    categoriesNone: none.includes('type'),
    typeUnknown: unknown.includes('type'),
    // Only subcategories of a picked format count (any format, when the formats were "I don't know").
    subcategories: [...new Set(params.getAll('sub'))].filter((s) => {
      const c = categoryOf(s)
      return c !== undefined && (categories.includes(c) || unknown.includes('type'))
    }),
    subcategoriesNone: none.includes('sub'),
    subUnknown: unknown.includes('sub'),
  }
  return {
    // A search saved at the old matches screen reopens at its last answered question.
    step: isStep(step) ? step : step === 'matches' ? lastAnswered(answers) : 'for',
    started: [...params.keys()].some((k) => k !== 'step' && k !== 'saved'),
    answers,
  }
}

/** The last question with an answer (the first question if none). */
export const lastAnswered = (a: FindAnswers): FindQuestion =>
  [...FIND_QUESTIONS].reverse().find((q) => isAnswered(q, a)) ?? 'for'

/** The URL search for a step and answers. */
export function findSearch(step: FindStep, a: FindAnswers): string {
  const p = new URLSearchParams()
  p.set('step', step)
  for (const v of a.audiences) p.append('for', v)
  if (a.otherAudience) p.set('for_other', a.otherAudience)
  for (const v of a.goals) p.append('goal', v)
  if (a.otherGoal) p.set('goal_other', a.otherGoal)
  if (a.goalUnknown) p.append('unknown', 'goal')
  for (const v of a.barriers) p.append('barrier', v)
  if (a.otherBarrier) p.set('barrier_other', a.otherBarrier)
  if (a.barrierUnknown) p.append('unknown', 'barrier')
  for (const v of a.categories) p.append('type', v)
  if (a.categoriesNone) p.append('none', 'type')
  if (a.typeUnknown) p.append('unknown', 'type')
  for (const v of a.subcategories) p.append('sub', v)
  if (a.subcategoriesNone) p.append('none', 'sub')
  if (a.subUnknown) p.append('unknown', 'sub')
  return `?${p.toString()}`
}

/** Whether a question has an answer, so Next can be pressed. */
export function isAnswered(step: FindQuestion, a: FindAnswers): boolean {
  switch (step) {
    case 'for':
      return a.audiences.length > 0 || a.otherAudience !== ''
    case 'goal':
      return a.goalUnknown || a.goals.length > 0 || a.otherGoal !== ''
    case 'barrier':
      return a.barrierUnknown || a.barriers.length > 0 || a.otherBarrier !== ''
    case 'type':
      return a.categoriesNone || a.typeUnknown || a.categories.length > 0
    case 'sub':
      return a.subcategoriesNone || a.subUnknown || a.subcategories.length > 0
  }
}

/**
 * Where Next goes: the next question, or 'results' (Explore with the answers as filters,
 * user decision) after the last question, or after "None of these have worked" for formats
 * (there are no subcategories to ask about). "I don't know" moves on to the next question
 * (user decision); it just doesn't narrow anything.
 */
export function nextStep(step: FindQuestion, a: FindAnswers): FindQuestion | 'results' {
  if (step === 'type' && a.categoriesNone) return 'results'
  const i = FIND_QUESTIONS.indexOf(step)
  return FIND_QUESTIONS[i + 1] ?? 'results'
}

/**
 * Answers that belong to questions after this one are dropped when an earlier answer
 * ends the flow, so a later answer never narrows results the person can't see.
 */
export function answersUpTo(step: FindStep, a: FindAnswers): FindAnswers {
  const keep = FIND_QUESTIONS.slice(0, FIND_QUESTIONS.indexOf(step) + 1)
  return {
    ...EMPTY_ANSWERS,
    ...(keep.includes('for') && { audiences: a.audiences, otherAudience: a.otherAudience }),
    ...(keep.includes('goal') && { goals: a.goals, otherGoal: a.otherGoal, goalUnknown: a.goalUnknown }),
    ...(keep.includes('barrier') && { barriers: a.barriers, otherBarrier: a.otherBarrier, barrierUnknown: a.barrierUnknown }),
    ...(keep.includes('type') && { categories: a.categories, categoriesNone: a.categoriesNone, typeUnknown: a.typeUnknown }),
    ...(keep.includes('sub') && {
      subcategories: a.subcategories,
      subcategoriesNone: a.subcategoriesNone,
      subUnknown: a.subUnknown,
    }),
  }
}

/** "Other" text matches a tag when either contains the other, ignoring case. */
function matchesTags(r: Resource, text: string): boolean {
  const t = text.toLowerCase()
  return r.tags.some((tag) => {
    const g = tag.toLowerCase()
    return g.includes(t) || t.includes(g)
  })
}

/** Picked options in a question widen it; "Other" text adds a tag match. Nothing picked matches all. */
function matchesQuestion<T>(picked: T[], other: string, has: (v: T) => boolean, r: Resource): boolean | null {
  if (!picked.length && !other) return null
  return picked.some(has) || (other !== '' && matchesTags(r, other))
}

/**
 * The formats and subcategories that narrow results. When the formats were "I don't know",
 * the picked subcategories bring their own formats (as in Explore).
 */
function pickedTypes(a: FindAnswers): { categories: Category[]; subcategories: string[] } {
  const subcategories = a.subcategoriesNone || a.subUnknown ? [] : a.subcategories
  const categories =
    a.categoriesNone || a.typeUnknown
      ? [...new Set(subcategories.map((s) => categoryOf(s)).filter((c): c is Category => c !== undefined))]
      : a.categories
  return { categories, subcategories }
}

/** Which answered questions a resource fits: null where the question narrows nothing. */
function fit(r: Resource, a: FindAnswers): (boolean | null)[] {
  const types = pickedTypes(a)
  const subs = types.subcategories.filter((s) => categoryOf(s) === r.category)
  return [
    matchesQuestion(a.audiences, a.otherAudience, (v) => r.audiences.includes(v), r),
    a.goalUnknown ? null : matchesQuestion(a.goals, a.otherGoal, (v) => r.community_goals.includes(v), r),
    a.barrierUnknown ? null : matchesQuestion(a.barriers, a.otherBarrier, (v) => r.barriers.includes(v), r),
    types.categories.length ? types.categories.includes(r.category as Category) : null,
    // A format with subcategories picked only matches those (as in Explore).
    subs.length ? subs.includes(r.subcategory) : null,
  ]
}

export interface FindResults {
  /** Resources that fit every answered question, best first. */
  matches: Resource[]
  /** With no exact matches: the resources that fit the most questions, best first. */
  closest: Resource[]
  /** The three to show: the best exact matches, or the closest. */
  top: Resource[]
}

/**
 * Ranks by fit, then by how many similar partners are using or finished it, then rating,
 * then completions (simple rules, like Explore's recommendations).
 */
export function findResults(data: DemoData, cpId: CommunityPartnerId, answers: FindAnswers): FindResults {
  const similar = similarPartnerIds(data, cpId)
  const scored = data.resources.map((r) => {
    const f = fit(r, answers)
    const asked = f.filter((x) => x !== null).length
    const met = f.filter((x) => x === true).length
    const usedBySimilar = new Set(
      data.listItems
        .filter((i) => i.resource_id === r.id && similar.has(i.community_partner_id) && i.status !== 'want_to_use')
        .map((i) => i.community_partner_id),
    ).size
    return { r, exact: met === asked, score: [met, usedBySimilar, resourceRating(data, r.id).average ?? 0, completedCount(data, r.id)] }
  })
  const rank = (xs: typeof scored) =>
    [...xs]
      .sort((a, b) => {
        for (let i = 0; i < a.score.length; i++) if (b.score[i] !== a.score[i]) return b.score[i] - a.score[i]
        return a.r.name.localeCompare(b.r.name)
      })
      .map((x) => x.r)
  const matches = rank(scored.filter((x) => x.exact))
  const closest = matches.length ? [] : rank(scored.filter((x) => x.score[0] > 0))
  return { matches, closest, top: (matches.length ? matches : closest).slice(0, 3) }
}

/**
 * "Go to all results": the same answers as Explore filters (user decision). Explore has one
 * search box, so it gets the first "Other" text.
 */
export function toExploreFilters(a: FindAnswers): ExploreFilters {
  return {
    ...noFilters(DEFAULT_SORT),
    query: [a.otherAudience, a.goalUnknown ? '' : a.otherGoal, a.barrierUnknown ? '' : a.otherBarrier].find(Boolean) ?? '',
    audiences: a.audiences,
    goals: a.goalUnknown ? [] : a.goals,
    barriers: a.barrierUnknown ? [] : a.barriers,
    ...pickedTypes(a),
  }
}

/** A short name for a saved search, which the partner can change: "Farmworkers +2 · Language access". */
export function suggestName(a: FindAnswers): string {
  const first = (items: string[], other: string) => {
    const all = [...items, ...(other ? [other] : [])]
    return all.length ? all[0] + (all.length > 1 ? ` +${all.length - 1}` : '') : ''
  }
  const parts = [first(a.audiences, a.otherAudience), first(a.goals, a.otherGoal), first(a.barriers, a.otherBarrier)].filter(Boolean)
  return parts.slice(0, 2).join(' · ') || 'My search'
}

/** The question a saved search stopped at, in words, for Home. */
export function stepLabel(step: FindStep): string {
  return `Question ${FIND_QUESTIONS.indexOf(step) + 1} of ${FIND_QUESTIONS.length}`
}

/**
 * The name to autosave under. A new search, or one still under the name we suggested, takes
 * the suggestion for the latest answers; a name the partner gave it is kept.
 */
export function autosaveName(saved: GuidedSearch | undefined, answers: FindAnswers): string {
  if (!saved) return suggestName(answers)
  const before = readFind(new URLSearchParams(saved.search)).answers
  return saved.name === suggestName(before) ? suggestName(answers) : saved.name
}

/**
 * Explore's filters for a search at a question: the answers so far, but at the end of the flow
 * ("I don't know", "None of these" or the last question) only up to that question.
 */
export function findExploreFilters(step: FindStep, answers: FindAnswers): ExploreFilters {
  return toExploreFilters(nextStep(step, answers) === 'results' ? answersUpTo(step, answers) : answers)
}

/** Explore's filters for a saved guided search, marked as coming from it (for Explore's banner). */
export function guidedSearchFilters(search: GuidedSearch): ExploreFilters {
  const { step, answers } = readFind(new URLSearchParams(search.search))
  return { ...findExploreFilters(step, answers), fromFind: search.id }
}
