import { useId, useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { FindAnswers } from '@/domain/guided-search'

/** The answers so far, one line per question, for the request. */
export function answerLines(a: FindAnswers): { label: string; value: string }[] {
  const join = (items: string[], other: string, unknown = false) =>
    unknown ? 'I don’t know' : [...items, ...(other ? [`Other: ${other}`] : [])].join(', ')
  return [
    { label: 'Who it’s for', value: join(a.audiences, a.otherAudience) },
    { label: 'Goal', value: join(a.goals, a.otherGoal, a.goalUnknown) },
    { label: 'What’s in the way', value: join(a.barriers, a.otherBarrier, a.barrierUnknown) },
    { label: 'Formats that worked', value: a.categoriesNone ? 'None of these' : a.typeUnknown ? 'I don’t know' : a.categories.join(', ') },
    { label: 'What worked well', value: a.subcategoriesNone ? 'None of these' : a.subUnknown ? 'I don’t know' : a.subcategories.join(', ') },
  ].filter((l) => l.value)
}

interface RequestDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  answers: FindAnswers
}

/**
 * "Request something" / email support (flow chart, design notes). A prototype: nothing is
 * sent, a toast confirms.
 */
export function RequestDialog({ open, onOpenChange, answers }: RequestDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        {open && <RequestForm answers={answers} onClose={() => onOpenChange(false)} />}
      </DialogContent>
    </Dialog>
  )
}

function RequestForm({ answers, onClose }: { answers: FindAnswers; onClose: () => void }) {
  const [note, setNote] = useState('')
  const id = useId()
  const lines = answerLines(answers)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    toast.success('Request sent', { description: 'The Link’s support team will email you about it.' })
    onClose()
  }
  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <DialogHeader>
        <DialogTitle>Request something</DialogTitle>
        <DialogDescription>
          Tell The Link’s support team what you couldn’t find. We’ll send your answers too, so they know what you need.
        </DialogDescription>
      </DialogHeader>
      {lines.length > 0 && (
        <dl className="grid gap-2 rounded-lg bg-muted p-3 text-sm sm:grid-cols-3">
          {lines.map((l) => (
            <div key={l.label} className="contents">
              <dt className="text-muted-foreground">{l.label}</dt>
              <dd className="sm:col-span-2">{l.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="flex flex-col gap-2">
        <Label htmlFor={id}>What are you looking for? (optional)</Label>
        <Textarea
          id={id}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="For example, a short video in Mixteco about heat safety"
          rows={3}
        />
      </div>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit">Send request</Button>
      </DialogFooter>
    </form>
  )
}
