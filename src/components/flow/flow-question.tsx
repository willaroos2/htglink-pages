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
  intro?: ReactNode
  /** A small heading, for a question that sits above a larger one. */
  small?: boolean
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
  /** Centers Next, for a first question with no Back. */
  centered?: boolean
}

/**
 * One question of a full-screen flow (Help me find a resource, Give feedback): a large centered
 * question and intro, the answers, then Back and Next.
 */
export function FlowQuestion({ id, headingRef, title, intro, small, children, wide, onBack, onNext, nextLabel, nextDisabled, actions, centered }: FlowQuestionProps) {
  return (
    <section aria-labelledby={id} className={cn('mx-auto flex w-full flex-col gap-8 py-2 md:py-6', wide ? 'max-w-3xl' : 'max-w-2xl')}>
      <div className="flex flex-col gap-3 text-center">
        <h1
          id={id}
          ref={headingRef}
          tabIndex={-1}
          className={cn(
            'font-heading font-semibold tracking-tight text-balance outline-none',
            small ? 'text-lg' : 'text-3xl md:text-4xl',
          )}
        >
          {title}
        </h1>
        {intro && <p className="mx-auto max-w-xl text-base text-pretty">{intro}</p>}
      </div>

      {children}

      <div className="flex items-center justify-between gap-3">
        {!centered && (
          <Button variant="ghost" onClick={onBack} disabled={!onBack} className={cn(!onBack && 'invisible')}>
            <ArrowLeft data-icon="inline-start" />
            Back
          </Button>
        )}
        <div className={cn('flex flex-wrap items-center gap-2', centered ? 'w-full justify-center' : 'justify-end')}>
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
