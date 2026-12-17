import { Check } from 'lucide-react'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface AnswerOptionProps {
  selected: boolean
  onToggle: () => void
  children: ReactNode
  /** A second line, such as a format's subcategories. */
  hint?: ReactNode
  className?: string
}

/** One answer in Help me find a resource: a large card that toggles (every question is multi-select). */
export function AnswerOption({ selected, onToggle, children, hint, className }: AnswerOptionProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onToggle}
      className={cn(
        'group flex min-h-14 w-full items-center gap-3 rounded-xl border bg-background px-4 py-3 text-left outline-none',
        'transition duration-200 ease-out hover:border-foreground/30 focus-visible:ring-3 focus-visible:ring-ring/50',
        selected && 'border-primary shadow-sm ring-1 ring-primary hover:border-primary',
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          'flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-200',
          selected ? 'border-primary bg-primary text-primary-foreground' : 'group-hover:border-foreground/40',
        )}
      >
        <Check className={cn('size-3.5 transition-transform duration-200 ease-out', selected ? 'scale-100' : 'scale-0')} />
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="font-medium">{children}</span>
        {hint && <span className="text-sm text-muted-foreground">{hint}</span>}
      </span>
    </button>
  )
}

interface OtherOptionProps {
  value: string
  /** Called as the person types (debounced) and when they clear it. */
  onChange: (value: string) => void
  /** What the text is about, for the field's label: "Who this is for". */
  about: string
  placeholder: string
}

/**
 * "Other": opens a text box (user decision). The text is matched against resource tags,
 * so the hint says so.
 */
export function OtherOption({ value, onChange, about, placeholder }: OtherOptionProps) {
  const [open, setOpen] = useState(value !== '')
  const [text, setText] = useState(value)
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const changed = useRef(onChange)
  changed.current = onChange

  // Pick up the URL's value when it changes from outside (Back, a reopened search).
  useEffect(() => {
    setText(value)
    if (value) setOpen(true)
  }, [value])

  useEffect(() => {
    if (text.trim() === value) return
    const t = setTimeout(() => changed.current(text.trim()), 350)
    return () => clearTimeout(t)
  }, [text, value])

  const toggle = () => {
    if (open) {
      setOpen(false)
      setText('')
      onChange('')
    } else {
      setOpen(true)
      requestAnimationFrame(() => input.current?.focus())
    }
  }

  return (
    // Stays in its own grid cell when opened, so the card doesn't move (user decision), and
    // sits at the top of it, so the text box doesn't stretch the card.
    <div className="flex flex-col gap-2 self-start">
      <AnswerOption selected={open} onToggle={toggle}>
        Other
      </AnswerOption>
      {open && (
        <div className="flex flex-col gap-1.5 pl-1">
          <label htmlFor={id} className="sr-only">
            {about}: other
          </label>
          <Input
            ref={input}
            id={id}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={placeholder}
            autoComplete="off"
            className="h-11 bg-background"
          />
          <p className="text-xs text-muted-foreground">We’ll look for resources tagged with this.</p>
        </div>
      )}
    </div>
  )
}
