import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface ListNameDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** The button that opens it. Focus returns there when it closes. */
  trigger?: ReactNode
  /** Without a trigger: runs after it closes, to put focus back where it was. */
  onClosed?: () => void
  title: string
  description?: string
  /** The name to start from, when renaming. */
  initialName?: string
  submitLabel: string
  onSubmit: (name: string) => void
}

/** Ask for a list name: creating a list, or renaming one. */
export function ListNameDialog({ open, onOpenChange, trigger, onClosed, ...form }: ListNameDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="sm:max-w-md" onCloseAutoFocus={onClosed}>
        {/* Remounts each time the dialog opens, so the field starts fresh. */}
        {open && <NameForm {...form} onCancel={() => onOpenChange(false)} />}
      </DialogContent>
    </Dialog>
  )
}

function NameForm({
  title,
  description,
  initialName = '',
  submitLabel,
  onSubmit,
  onCancel,
}: Omit<ListNameDialogProps, 'open' | 'onOpenChange' | 'trigger' | 'onClosed'> & { onCancel: () => void }) {
  const [name, setName] = useState(initialName)
  const id = useId()
  const trimmed = name.trim()
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!trimmed) return
    onSubmit(trimmed)
    onCancel()
  }
  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
        {description && <DialogDescription>{description}</DialogDescription>}
      </DialogHeader>
      <div className="flex flex-col gap-2">
        <Label htmlFor={id}>List name</Label>
        <Input
          id={id}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="For example, Fall outreach"
          autoComplete="off"
        />
      </div>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={!trimmed || trimmed === initialName}>
          {submitLabel}
        </Button>
      </DialogFooter>
    </form>
  )
}
