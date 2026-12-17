import { useId, type ReactNode } from 'react'
import { Label } from '@/components/ui/label'
import { RadioGroupItem } from '@/components/ui/radio-group'
import { cn } from '@/lib/utils'

interface OptionRowProps {
  value: string
  selected: boolean
  icon?: ReactNode
  /** A second line, such as "Status now". */
  note?: string
  children: ReactNode
}

/** One choice in a radio group, as a bordered row that is all clickable. */
export function OptionRow({ value, selected, icon, note, children }: OptionRowProps) {
  const id = useId()
  return (
    <Label
      htmlFor={id}
      className={cn(
        'min-h-12 cursor-pointer gap-3 rounded-lg border px-3.5 py-2 font-normal hover:border-primary',
        selected && 'border-primary bg-muted font-semibold',
      )}
    >
      <RadioGroupItem id={id} value={value} />
      {icon}
      <span className="flex flex-col gap-0.5">
        {children}
        {note && <span className="text-xs font-normal text-muted-foreground">{note}</span>}
      </span>
    </Label>
  )
}
