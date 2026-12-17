import { useState, type ReactNode } from 'react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import type { List } from '@/domain/types'
import { plural } from '@/lib/format'
import { useDemoStore } from '@/store/demo-store'
import { ListNameDialog } from './list-name-dialog'

/** New list. `children` is the button that opens it. */
export function NewListDialog({ children }: { children: ReactNode }) {
  const createList = useDemoStore((s) => s.createList)
  const [open, setOpen] = useState(false)
  return (
    <ListNameDialog
      open={open}
      onOpenChange={setOpen}
      trigger={children}
      title="New list"
      description="Save resources to it from Explore or a resource page, or move them here from another list."
      submitLabel="Create list"
      onSubmit={createList}
    />
  )
}

/** Either `children`, the button that opens the dialog, or `open` and `onOpenChange` to open it from a menu. */
interface OpenProps {
  children?: ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** Opened from a menu: puts focus back on the menu's button when the dialog closes. */
  onClosed?: () => void
}

/** Rename a list. */
export function RenameListDialog({ list, children, open: openProp, onOpenChange, onClosed }: { list: List } & OpenProps) {
  const renameList = useDemoStore((s) => s.renameList)
  const [openState, setOpenState] = useState(false)
  return (
    <ListNameDialog
      open={openProp ?? openState}
      onOpenChange={onOpenChange ?? setOpenState}
      onClosed={onClosed}
      trigger={children}
      title="Rename list"
      initialName={list.name}
      submitLabel="Save name"
      onSubmit={(name) => renameList(list.id, name)}
    />
  )
}

interface DeleteListDialogProps extends OpenProps {
  list: List
  count: number
  /** Runs just before the list goes, for example to leave its page. */
  onDelete?: () => void
}

/** Delete a list. Asks first and says what happens to its resources and reviews (claude/lists.md). */
export function DeleteListDialog({ list, count, onDelete, children, open, onOpenChange, onClosed }: DeleteListDialogProps) {
  const deleteList = useDemoStore((s) => s.deleteList)
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      {children && <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>}
      <AlertDialogContent onCloseAutoFocus={onClosed}>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete “{list.name}”?</AlertDialogTitle>
          <AlertDialogDescription>
            {count
              ? `Its ${plural(count, 'resource')} will leave My Resources. Move any you want to keep to another list first. Reviews you’ve left are not deleted.`
              : 'The list is empty.'}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep list</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={() => {
              onDelete?.()
              deleteList(list.id)
            }}
          >
            Delete list
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
