import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup } from '@/components/ui/radio-group'
import type { SavedRow } from '@/domain/selectors'
import { useDemoStore } from '@/store/demo-store'
import { OptionRow } from './option-row'

/** The choice that makes a list for the move. List ids never look like this. */
const NEW_LIST = 'new'

/** Move a saved resource to another list, or take it off its list (claude/lists.md). `children` is the button that opens it. */
export function MoveRemoveDialog({ row, children }: { row: SavedRow; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-dvh overflow-y-auto sm:max-w-md">
        <MoveForm row={row} onDone={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  )
}

function MoveForm({ row, onDone }: { row: SavedRow; onDone: () => void }) {
  const { resource, list } = row
  const cpId = useDemoStore((s) => s.session.communityPartnerId)
  const lists = useDemoStore(useShallow((s) => s.data.lists.filter((l) => l.community_partner_id === cpId)))
  const { saveToList, saveToNewList, removeFromList } = useDemoStore(
    useShallow((s) => ({ saveToList: s.saveToList, saveToNewList: s.saveToNewList, removeFromList: s.removeFromList })),
  )
  const [target, setTarget] = useState(list.id)
  const [name, setName] = useState('')
  const headingId = useId()
  const nameId = useId()
  const ready = target === NEW_LIST ? name.trim() !== '' : target !== list.id

  const move = (event: FormEvent) => {
    event.preventDefault()
    if (!ready) return
    onDone()
    if (target === NEW_LIST) saveToNewList(resource.id, name.trim())
    else saveToList(resource.id, target)
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>Move or remove</DialogTitle>
        <DialogDescription>{resource.name}</DialogDescription>
      </DialogHeader>

      <form onSubmit={move} className="flex flex-col gap-3">
        <h3 id={headingId} className="text-sm font-semibold">
          Move to another list
        </h3>
        <RadioGroup value={target} onValueChange={setTarget} aria-labelledby={headingId}>
          {lists.map((l) => (
            <OptionRow key={l.id} value={l.id} selected={l.id === target} note={l.id === list.id ? 'On this list now' : undefined}>
              {l.name}
            </OptionRow>
          ))}
          <OptionRow value={NEW_LIST} selected={target === NEW_LIST}>
            A new list
          </OptionRow>
        </RadioGroup>
        {target === NEW_LIST && (
          <div className="flex flex-col gap-2">
            <Label htmlFor={nameId}>List name</Label>
            <Input
              id={nameId}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="For example, Fall outreach"
              autoComplete="off"
            />
          </div>
        )}
        <p className="rounded-lg bg-muted px-3 py-2.5">
          Moving resets the status to <b className="font-semibold">Want to use</b>.
        </p>
        <Button type="submit" disabled={!ready}>
          Move resource
        </Button>
      </form>

      <section className="flex flex-col gap-3 border-t pt-4">
        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-semibold">Remove from list</h3>
          <p className="text-muted-foreground">
            It leaves My Resources.{row.review && ' Your review stays in Reviews.'}
          </p>
        </div>
        <Button
          variant="destructive"
          onClick={() => {
            onDone()
            removeFromList(resource.id)
          }}
        >
          Remove from list
        </Button>
      </section>
    </>
  )
}
