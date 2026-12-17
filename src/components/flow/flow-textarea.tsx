import { useEffect, useId, useRef, useState } from 'react'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

interface FlowTextareaProps {
  label: string
  /** Visually hidden label, when the question itself says what to write. */
  hideLabel?: boolean
  value: string
  /** Called as the person types (debounced, since answers live in the URL) and on blur. */
  onChange: (value: string) => void
  placeholder?: string
  hint?: string
  rows?: number
  autoFocus?: boolean
  className?: string
}

/** A free-text answer in a full-screen flow. */
export function FlowTextarea({ label, hideLabel, value, onChange, placeholder, hint, rows = 3, autoFocus, className }: FlowTextareaProps) {
  const [text, setText] = useState(value)
  const id = useId()
  const changed = useRef(onChange)
  changed.current = onChange

  // Pick up the URL's value when it changes from outside (Back, reopened feedback).
  useEffect(() => setText(value), [value])
  useEffect(() => {
    if (text === value) return
    const t = setTimeout(() => changed.current(text), 350)
    return () => clearTimeout(t)
  }, [text, value])

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <Label htmlFor={id} className={cn(hideLabel && 'sr-only')}>
        {label}
      </Label>
      <Textarea
        id={id}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onBlur={() => text !== value && onChange(text)}
        placeholder={placeholder}
        rows={rows}
        autoFocus={autoFocus}
        className="bg-background text-base"
      />
      {hint && <p className="text-sm text-muted-foreground">{hint}</p>}
    </div>
  )
}
