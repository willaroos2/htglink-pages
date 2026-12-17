import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { ReactNode, RefObject } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface FlowQuestionProps {
  /** Id for the heading, which labels the section. */
  id: string
  /** Focused when a new question opens (the flows do this themselves). */
  headingRef: RefObject<HTMLHeadingElement | null>
  title: ReactNode
  intro: ReactNode
  /** The answers. */
  children: ReactNode
  /** Help me find a resource is wider, for its answer cards. */
  wide?: boolean
  /** Hidden on the first question. */
  onBack?: () => void
  onNext: () => void
  nextLabel: string
  nextDisabled: boolean
  /** Shown before Next, such as Start over. */
  actions?: ReactNode
}

/**
 * One question of a full-screen flow (Help me find a resource, Give feedback): a large centered
 * question and intro, the answers, then Back and Next.
 */
export function FlowQuestion({ id, headingRef, title, intro, children, wide, onBack, onNext, nextLabel, nextDisabled, actions }: FlowQuestionProps) {
  return (
    <section aria-labelledby={id} className={cn('mx-auto flex w-full flex-col gap-8 py-2 md:py-6', wide ? 'max-w-3xl' : 'max-w-2xl')}>
      <div className="flex flex-col gap-3 text-center">
        <h1
          id={id}
          ref={headingRef}
          tabIndex={-1}
          className="font-heading text-3xl font-semibold tracking-tight text-balance outline-none md:text-4xl"
        >
          {title}
        </h1>
        <p className="mx-auto max-w-xl text-base text-pretty">{intro}</p>
      </div>

      {children}

      <div className="flex items-center justify-between gap-3">
        <Button variant="ghost" onClick={onBack} disabled={!onBack} className={cn(!onBack && 'invisible')}>
          <ArrowLeft data-icon="inline-start" />
          Back
        </Button>
        <div className="flex flex-wrap items-center justify-end gap-2">
          {actions}
          <Button size="lg" onClick={onNext} disabled={nextDisabled} className="min-w-32">
            {nextLabel}
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </section>
  )
}
