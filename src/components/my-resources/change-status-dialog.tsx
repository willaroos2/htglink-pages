import { useState, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { RadioGroup } from '@/components/ui/radio-group'
import type { SavedRow } from '@/domain/selectors'
import { STATUSES, STATUS_LABELS, type Status } from '@/domain/types'
import { formatShortDate } from '@/lib/format'
import { useDemoStore } from '@/store/demo-store'
import { OptionRow } from './option-row'
import { StatusMark } from './status-mark'

interface ChangeStatusDialogProps {
  row: SavedRow
  /** The status picked when it opens, for a next step such as Mark as completed. The current status by default. */
  suggested?: Status
  /** The button that opens it. */
  children: ReactNode
}

/** Change a saved resource's status. Any status can be chosen at any time (claude/lists.md). */
export function ChangeStatusDialog({ row, suggested, children }: ChangeStatusDialogProps) {
  const [open, setOpen] = useState(false)
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <StatusForm row={row} initial={suggested ?? row.item.status} onDone={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  )
}

function StatusForm({ row, initial, onDone }: { row: SavedRow; initial: Status; onDone: () => void }) {
  const setStatus = useDemoStore((s) => s.setStatus)
  const [status, setPicked] = useState<Status>(initial)
  return (
    <>
      <DialogHeader>
        <DialogTitle>Change status</DialogTitle>
        <DialogDescription>{row.resource.name}</DialogDescription>
      </DialogHeader>
      <RadioGroup value={status} onValueChange={(v) => setPicked(v as Status)} aria-label="Status">
        {STATUSES.map((s) => (
          <OptionRow
            key={s}
            value={s}
            selected={s === status}
            icon={<StatusMark status={s} />}
            note={s === row.item.status ? `Status now, since ${formatShortDate(row.item.status_changed_on)}` : undefined}
          >
            {STATUS_LABELS[s]}
          </OptionRow>
        ))}
      </RadioGroup>
      <DialogFooter>
        <DialogClose asChild>
          <Button variant="outline">Cancel</Button>
        </DialogClose>
        <Button
          disabled={status === row.item.status}
          onClick={() => {
            onDone()
            setStatus(row.resource.id, status)
          }}
        >
          Save status
        </Button>
      </DialogFooter>
    </>
  )
}
