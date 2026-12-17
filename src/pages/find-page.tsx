import { ArrowRight, Check, ChevronDown, CircleCheck, LoaderCircle, MessageSquarePlus, Pencil, RotateCcw, X } from 'lucide-react'
import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { explorePaths } from '@/app/paths'
import { useOriginVisit } from '@/app/visit-history'
import { AnswerOption, OtherOption } from '@/components/find/answer-option'
import { RequestDialog } from '@/components/find/find-dialogs'
import { FlowQuestion } from '@/components/flow/flow-question'
import { FlowProgress } from '@/components/flow/flow-progress'
import { MatchCard } from '@/components/find/match-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { categoryOf, exploreSearch, subcategoriesOf } from '@/domain/explore'
import {
  autosaveName,
  EMPTY_ANSWERS,
  FIND_QUESTIONS,
  findExploreFilters,
  findResults,
  findSearch,
  isAnswered,
  nextStep,
  readFind,
  type FindAnswers,
  type FindQuestion,
  type FindResults,
  type FindStep,
} from '@/domain/guided-search'
import { AUDIENCES, BARRIERS, CATEGORIES, COMMUNITY_GOALS, type Category, type DemoData } from '@/domain/types'
import { plural } from '@/lib/format'
import { toggle } from '@/lib/toggle'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'

const STEP_LABELS: Record<FindQuestion, string> = {
  for: 'Who it’s for',
  goal: 'Goal',
  barrier: 'What’s in the way',
  type: 'Formats',
  sub: 'What’s worked',
}

const QUESTIONS: Record<FindQuestion, { title: string; intro: string }> = {
  for: {
    title: 'Who is this for?',
    intro: 'We’ve started with the communities in your profile. Change them if this is for someone else.',
  },
  goal: {
    title: 'What goal are you hoping to achieve?',
    intro: 'We’ll narrow resources down to the ones that help with what you’re working toward.',
  },
  barrier: {
    title: 'What’s getting in the way?',
    intro: 'Knowing what’s holding things back helps us find resources that tackle it.',
  },
  type: {
    title: 'Which formats have worked for you before?',
    intro: 'Pick the kinds of resources your team has had success with.',
  },
  sub: {
    title: 'Which of these have worked well?',
    intro: 'Narrow it down within the formats you picked.',
  },
}

/** Under every "I don't know": it moves on without narrowing anything (user decision). */
const UNKNOWN_HINT = 'Recommendations will fit your answers so far'

/**
 * Community Partner: Help me find a resource (user story, flow and wireframes in Figma).
 * One question at a time, from set lists ("Other" opens a text box). The matches below
 * refine as the partner answers. The step and answers live in the URL; "saved" names the
 * saved search being worked on. The search saves itself from the second question on, and
 * again on every new page (user decision); the partner can rename it.
 */
export function FindPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const data = useDemoStore((s) => s.data)
  const cpId = useDemoStore((s) => s.session.communityPartnerId)
  const saveGuidedSearch = useDemoStore((s) => s.saveGuidedSearch)
  const partner = data.communityPartners.find((c) => c.id === cpId)
  const origin = useOriginVisit()

  const params = useMemo(() => new URLSearchParams(location.search), [location.search])
  const { step, answers, started } = readFind(params)
  const savedId = params.get('saved') ?? undefined
  const saved = data.guidedSearches.find((g) => g.id === savedId && g.community_partner_id === cpId)
  const results = useMemo(() => findResults(data, cpId, answers), [data, cpId, answers])

  const [requestOpen, setRequestOpen] = useState(false)
  const [saving, setSaving] = useState<SaveState>({ status: 'idle', count: 0 })
  const savingTimer = useRef<number>(undefined)
  useEffect(() => () => window.clearTimeout(savingTimer.current), [])

  /** Saves the search as it will be on the page shown next, with the saving animation. */
  const store = (to: FindStep, next: FindAnswers, name = autosaveName(saved, next)) => {
    const id = saveGuidedSearch({ id: saved?.id, name, search: findSearch(to, next) })
    // Saving is instant in the prototype; a short "Saving" beat makes the save visible.
    setSaving((s) => ({ status: 'saving', count: s.count + 1 }))
    window.clearTimeout(savingTimer.current)
    savingTimer.current = window.setTimeout(() => setSaving((s) => ({ ...s, status: 'saved' })), 700)
    return id
  }

  const go = (to: FindStep, next: FindAnswers, how: { replace?: boolean; animate?: boolean } = {}) => {
    // Answer changes stay on the page; a new page saves, from the second question on.
    const id = how.replace || (to === 'for' && !saved) ? saved?.id : store(to, next)
    navigate(
      { search: findSearch(to, next) + (id ? `&saved=${id}` : '') },
      // Answer changes replace the entry (Back moves between questions, not clicks) and animate the matches.
      { replace: how.replace, viewTransition: how.animate, preventScrollReset: how.replace },
    )
  }
  const answer = (next: FindAnswers) => go(step, next, { replace: true, animate: true })

  // A fresh start begins with the partner's profile audiences picked (user decision).
  const profileAudiences = useMemo(() => partner?.audiences ?? [], [partner])
  useEffect(() => {
    if (!started) go('for', { ...EMPTY_ANSWERS, audiences: profileAudiences }, { replace: true })
  }, [started, profileAudiences])

  // A new question starts at the top of the page.
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    window.scrollTo({ top: 0 })
    heading.current?.focus({ preventScroll: true })
  }, [step])

  /**
   * Resources with the answers as filters (user decision). The search saves first, so the results'
   * banner can lead back to it.
   */
  const toResources = () => {
    const id = store(step, answers)
    navigate({ pathname: explorePaths.resources, search: exploreSearch('browse', { ...findExploreFilters(step, answers), fromFind: id }) })
  }
  const next = () => {
    const to = nextStep(step, answers)
    // The end of the flow (the last question, "I don't know" or "None of these").
    if (to === 'results') toResources()
    else go(to, answers)
  }
  // A fresh search (not the saved one being worked on), so saving later doesn't overwrite it.
  const startOver = () => navigate({ search: findSearch('for', { ...EMPTY_ANSWERS, audiences: profileAudiences }) })
  const back = () => {
    if (step !== 'for') go(FIND_QUESTIONS[FIND_QUESTIONS.indexOf(step) - 1], answers)
  }

  const rename = (name: string) => {
    store(step, answers, name)
  }

  const exit = origin ?? { label: 'Explore', to: explorePaths.home }

  if (!partner || !started) return null

  return (
    <div className="flex flex-col gap-8 pb-20 md:pb-0">
      <div className="flex flex-col gap-3">
        <Progress step={step} answers={answers} onJump={(q) => go(q, answers)} />
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <p className="flex min-h-8 items-center text-sm text-muted-foreground">Help me find a resource</p>
          {/* On the right, together (user decision): the name and rename, the save status, Exit. */}
          <div className="ml-auto flex min-w-0 flex-wrap items-center justify-end gap-x-3 gap-y-1">
            {/* The name shows once the search has saved, after the saving animation. */}
            {saved && saving.status !== 'saving' && <SearchName key={saved.id} name={saved.name} onRename={rename} />}
            <SaveStatus saving={saving} saved={Boolean(saved)} />
            <Button asChild variant="ghost" size="sm">
              <Link to={exit.to}>
                <X data-icon="inline-start" />
                Exit
                <span className="sr-only">, back to {exit.label}</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <FlowQuestion
        id="find-question"
        headingRef={heading}
        title={QUESTIONS[step].title}
        intro={step === 'sub' && answers.typeUnknown ? 'Pick any that have worked well for your team.' : QUESTIONS[step].intro}
        wide
        onBack={step === 'for' ? undefined : back}
        onNext={next}
        nextLabel={nextStep(step, answers) === 'results' ? 'See all results' : 'Next'}
        nextDisabled={!isAnswered(step, answers)}
        actions={
          // The last screen: start over from the profile's audiences, as a new search.
          nextStep(step, answers) === 'results' && (
            <Button size="lg" variant="outline" onClick={startOver}>
              <RotateCcw data-icon="inline-start" />
              Start over
            </Button>
          )
        }
      >
        <Options step={step} answers={answers} onAnswer={answer} onRequest={() => setRequestOpen(true)} />
      </FlowQuestion>

      <LiveResults data={data} answers={answers} results={results} onAllResults={toResources} />

      <RequestDialog open={requestOpen} onOpenChange={setRequestOpen} answers={answers} />
    </div>
  )
}

interface SaveState {
  status: 'idle' | 'saving' | 'saved'
  /** Bumps on every save, to replay the animation. */
  count: number
}

/** The autosave, beside Exit: "Saving…", then a check that pops in with "Search saved". */
function SaveStatus({ saving, saved }: { saving: SaveState; saved: boolean }) {
  return (
    <p role="status" className="flex items-center gap-1.5 text-sm text-muted-foreground">
      {saving.status === 'saving' ? (
        <>
          <LoaderCircle aria-hidden className="size-4 motion-safe:animate-spin" />
          Saving…
        </>
      ) : saved ? (
        <span key={saving.count} className="flex items-center gap-1.5 motion-safe:animate-in motion-safe:fade-in">
          <CircleCheck
            aria-hidden
            className="size-4 text-primary motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:duration-500 motion-safe:ease-out"
          />
          Search saved
        </span>
      ) : null}
    </p>
  )
}

/** The saved search's name, which the partner can change in place. */
function SearchName({ name, onRename }: { name: string; onRename: (name: string) => void }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(name)
  const id = useId()
  const edit = useRef<HTMLButtonElement>(null)
  const trimmed = draft.trim()
  const close = () => {
    setEditing(false)
    requestAnimationFrame(() => edit.current?.focus())
  }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!trimmed) return
    if (trimmed !== name) onRename(trimmed)
    close()
  }

  if (editing) {
    return (
      <form onSubmit={submit} className="flex items-center gap-1">
        <label htmlFor={id} className="sr-only">
          Search name
        </label>
        <Input
          id={id}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Escape' && close()}
          autoFocus
          autoComplete="off"
          className="h-8 w-56 sm:w-72"
        />
        <Button type="submit" size="icon-sm" disabled={!trimmed} aria-label="Save name">
          <Check />
        </Button>
        <Button type="button" variant="ghost" size="icon-sm" onClick={close} aria-label="Cancel">
          <X />
        </Button>
      </form>
    )
  }
  return (
    <span className="flex min-w-0 items-center gap-1 text-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-2 motion-safe:duration-300">
      <span className="truncate font-medium">{name}</span>
      <Button
        ref={edit}
        variant="ghost"
        size="icon-sm"
        onClick={() => {
          setDraft(name)
          setEditing(true)
        }}
        aria-label={`Rename search, ${name}`}
      >
        <Pencil />
      </Button>
    </span>
  )
}

/**
 * Five segments, one per question (no visible step names, user decision; screen readers
 * still hear them). Answered questions can be revisited.
 */
function Progress({ step, answers, onJump }: { step: FindStep; answers: FindAnswers; onJump: (q: FindQuestion) => void }) {
  return (
    <FlowProgress
      labels={FIND_QUESTIONS.map((q) => STEP_LABELS[q])}
      current={FIND_QUESTIONS.indexOf(step)}
      canJump={(i) => isAnswered(FIND_QUESTIONS[i], answers)}
      onJump={(i) => onJump(FIND_QUESTIONS[i])}
    />
  )
}

interface OptionsProps {
  step: FindQuestion
  answers: FindAnswers
  onAnswer: (next: FindAnswers) => void
  onRequest: () => void
}

/** The answers to the current question. "I don't know" and "None of these" clear the rest, and the reverse. */
function Options({ step, answers: a, onAnswer, onRequest }: OptionsProps) {
  const grid = 'grid gap-3 sm:grid-cols-2'
  const set = (patch: Partial<FindAnswers>) => onAnswer({ ...a, ...patch })

  if (step === 'for') return <AudienceOptions answers={a} onAnswer={onAnswer} />

  if (step === 'goal') {
    return (
      <div className="flex flex-col gap-3">
        <div className={grid}>
          {COMMUNITY_GOALS.map((g) => (
            <AnswerOption key={g} selected={a.goals.includes(g)} onToggle={() => set({ goals: toggle(a.goals, g), goalUnknown: false })}>
              {g}
            </AnswerOption>
          ))}
        </div>
        <div className={grid}>
          <OtherOption
            value={a.otherGoal}
            onChange={(v) => set({ otherGoal: v, goalUnknown: v ? false : a.goalUnknown })}
            about="Goal"
            placeholder="For example, heat safety"
          />
          <AnswerOption
            selected={a.goalUnknown}
            onToggle={() => set({ goalUnknown: !a.goalUnknown, goals: [], otherGoal: '' })}
            hint={UNKNOWN_HINT}
            className="self-start"
          >
            I don’t know
          </AnswerOption>
        </div>
      </div>
    )
  }

  if (step === 'barrier') {
    return (
      <div className="flex flex-col gap-3">
        <div className={grid}>
          {BARRIERS.map((b) => (
            <AnswerOption
              key={b}
              selected={a.barriers.includes(b)}
              onToggle={() => set({ barriers: toggle(a.barriers, b), barrierUnknown: false })}
            >
              {b}
            </AnswerOption>
          ))}
        </div>
        <div className={grid}>
          <OtherOption
            value={a.otherBarrier}
            onChange={(v) => set({ otherBarrier: v, barrierUnknown: v ? false : a.barrierUnknown })}
            about="What’s in the way"
            placeholder="For example, transportation"
          />
          <AnswerOption
            selected={a.barrierUnknown}
            onToggle={() => set({ barrierUnknown: !a.barrierUnknown, barriers: [], otherBarrier: '' })}
            hint={UNKNOWN_HINT}
            className="self-start"
          >
            I don’t know
          </AnswerOption>
        </div>
      </div>
    )
  }

  if (step === 'type') {
    const cats = Object.keys(CATEGORIES) as Category[]
    return (
      <div className="flex flex-col gap-3">
        <div className={grid}>
          {cats.map((c) => (
            <AnswerOption
              key={c}
              selected={a.categories.includes(c)}
              onToggle={() =>
                set({
                  categories: toggle(a.categories, c),
                  // Unpicking a format drops its subcategories.
                  subcategories: a.subcategories.filter((s) => categoryOf(s) !== c || !a.categories.includes(c)),
                  categoriesNone: false,
                  typeUnknown: false,
                })
              }
              hint={subcategoriesOf(c).slice(0, 3).join(', ') + (subcategoriesOf(c).length > 3 ? ' and more' : '')}
            >
              {c}
            </AnswerOption>
          ))}
        </div>
        <NoneOption
          none={a.categoriesNone}
          unknown={a.typeUnknown}
          onToggleNone={() =>
            set({ categoriesNone: !a.categoriesNone, typeUnknown: false, categories: [], subcategories: [], subcategoriesNone: false })
          }
          onToggleUnknown={() => set({ typeUnknown: !a.typeUnknown, categoriesNone: false, categories: [], subcategories: [] })}
          onRequest={onRequest}
        />
      </div>
    )
  }

  // Formats were "I don't know": show every format's subcategories.
  const formats = a.typeUnknown ? (Object.keys(CATEGORIES) as Category[]) : a.categories
  return (
    <div className="flex flex-col gap-6">
      {formats.map((c) => (
        <fieldset key={c} className="flex flex-col gap-3">
          <legend className="mb-3 text-sm font-semibold">{c}</legend>
          <div className={grid}>
            {subcategoriesOf(c).map((s) => (
              <AnswerOption
                key={s}
                selected={a.subcategories.includes(s)}
                onToggle={() => set({ subcategories: toggle(a.subcategories, s), subcategoriesNone: false, subUnknown: false })}
              >
                {s}
              </AnswerOption>
            ))}
          </div>
        </fieldset>
      ))}
      <NoneOption
        none={a.subcategoriesNone}
        unknown={a.subUnknown}
        onToggleNone={() => set({ subcategoriesNone: !a.subcategoriesNone, subUnknown: false, subcategories: [] })}
        onToggleUnknown={() => set({ subUnknown: !a.subUnknown, subcategoriesNone: false, subcategories: [] })}
        onRequest={onRequest}
      />
    </div>
  )
}

interface NoneOptionProps {
  none: boolean
  unknown: boolean
  onToggleNone: () => void
  onToggleUnknown: () => void
  onRequest: () => void
}

/**
 * "None of these have worked" (with Request something once picked, flow chart) and
 * "I don't know" (user decision), side by side under the formats or subcategories.
 */
function NoneOption({ none, unknown, onToggleNone, onToggleUnknown, onRequest }: NoneOptionProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <AnswerOption selected={none} onToggle={onToggleNone}>
          None of these have worked
        </AnswerOption>
        <AnswerOption selected={unknown} onToggle={onToggleUnknown} hint={UNKNOWN_HINT}>
          I don’t know
        </AnswerOption>
      </div>
      {none && (
        <div className="flex flex-col gap-3 rounded-xl bg-muted p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">Can’t see what you need? Tell our support team and they’ll help you find it.</p>
          <Button variant="outline" size="sm" className="w-fit shrink-0 bg-background" onClick={onRequest}>
            <MessageSquarePlus data-icon="inline-start" />
            Request something
          </Button>
        </div>
      )}
    </div>
  )
}

/** Question 1: every audience, plus "Other". The profile's audiences start picked (user decision). */
function AudienceOptions({ answers: a, onAnswer }: { answers: FindAnswers; onAnswer: (next: FindAnswers) => void }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {AUDIENCES.map((x) => (
        <AnswerOption key={x} selected={a.audiences.includes(x)} onToggle={() => onAnswer({ ...a, audiences: toggle(a.audiences, x) })}>
          {x}
        </AnswerOption>
      ))}
      <OtherOption
        value={a.otherAudience}
        onChange={(v) => onAnswer({ ...a, otherAudience: v })}
        about="Who this is for"
        placeholder="For example, Mixteco speakers"
      />
    </div>
  )
}

interface LiveResultsProps {
  data: DemoData
  answers: FindAnswers
  results: FindResults
  onAllResults: () => void
}

/** Under the question: how many resources fit so far, and the top three, refining as the partner answers. */
function LiveResults({ data, answers, results, onAllResults }: LiveResultsProps) {
  const section = useRef<HTMLElement>(null)
  const exact = results.matches.length
  // The phone bar hides once the matches themselves are on screen.
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = section.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return (
    <>
      <section ref={section} aria-labelledby="find-results" className="flex scroll-mt-20 flex-col gap-4 rounded-2xl bg-muted p-4 md:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-1">
            <h2 id="find-results" className="font-heading text-lg font-semibold">
              Best matches for you
            </h2>
            <p className="text-sm text-muted-foreground" aria-live="polite">
              {exact
                ? `${plural(exact, 'resource')} ${exact === 1 ? 'fits' : 'fit'} your answers`
                : 'Nothing fits every answer yet. These come closest.'}
            </p>
          </div>
          {/* Always there, however few match (user decision). */}
          <Button variant="outline" size="sm" className="w-fit bg-background" onClick={onAllResults}>
            Go to all results
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
        <ol className="grid gap-4 md:grid-cols-3">
          {results.top.map((r, i) => (
            <li key={r.id} className="min-w-0">
              <MatchCard data={data} resource={r} answers={answers} rank={i + 1} />
            </li>
          ))}
        </ol>
      </section>
      {/* Phones: the matches sit below a long question, so a bar keeps the count in view. */}
      <div
        className={cn(
          'fixed inset-x-4 bottom-4 z-20 transition duration-300 ease-out md:hidden',
          inView && 'pointer-events-none translate-y-4 opacity-0',
        )}
        aria-hidden={inView}
      >
        <button
          type="button"
          tabIndex={inView ? -1 : undefined}
          onClick={() => section.current?.scrollIntoView({ behavior: 'smooth' })}
          className="flex w-full items-center justify-between gap-3 rounded-full bg-primary px-5 py-3 text-sm text-primary-foreground shadow-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span className="font-medium tabular-nums">{exact ? `${plural(exact, 'match', 'matches')} so far` : 'No exact matches yet'}</span>
          <span className="flex items-center gap-1 opacity-80">
            See top 3
            <ChevronDown className="size-4" aria-hidden />
          </span>
        </button>
      </div>
    </>
  )
}
