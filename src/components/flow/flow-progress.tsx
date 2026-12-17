import { cn } from '@/lib/utils'

interface FlowProgressProps {
  /** One label per segment, for screen readers (no visible step names, user decision). */
  labels: string[]
  /** The segment for the current question. */
  current: number
  /** Whether an earlier question can be revisited. */
  canJump: (index: number) => boolean
  onJump: (index: number) => void
}

/**
 * The segmented progress bar at the top of the full-screen flows (Help me find a resource,
 * Give feedback). Answered questions can be revisited.
 */
export function FlowProgress({ labels, current, canJump, onJump }: FlowProgressProps) {
  return (
    <nav aria-label="Questions">
      <ol className="flex gap-1.5 md:gap-2">
        {labels.map((label, i) => {
          const done = i < current
          const here = i === current
          const reachable = done && canJump(i)
          const bar = (
            <span
              aria-hidden
              className={cn('block h-1.5 rounded-full bg-border transition-colors duration-300', (done || here) && 'bg-primary')}
            />
          )
          const name = `Question ${i + 1} of ${labels.length}: ${label}`
          return (
            <li key={label} aria-current={here ? 'step' : undefined} className="min-w-0 flex-1">
              {reachable ? (
                <button
                  type="button"
                  onClick={() => onJump(i)}
                  className="block w-full rounded-sm py-1.5 outline-none hover:opacity-70 focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {bar}
                  <span className="sr-only">{name} (answered, go back)</span>
                </button>
              ) : (
                <div className="py-1.5">
                  {bar}
                  <span className="sr-only">{name}</span>
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
