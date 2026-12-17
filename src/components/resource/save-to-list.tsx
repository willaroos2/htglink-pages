import { Bookmark, BookmarkCheck, BookmarkX, ChevronDown, Plus } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { useShallow } from 'zustand/react/shallow'
import { myResourcesPaths } from '@/app/paths'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { savedPlacement } from '@/domain/selectors'
import { StatusSelect } from '@/components/my-resources/status-select'
import type { ResourceId } from '@/domain/types'
import { useDemoStore } from '@/store/demo-store'

/**
 * Save a resource to one of the partner's lists, following claude/lists.md:
 * choose a list or create one; it's added as "Want to use" (or moved, if it was
 * on another list). Once saved, the status dropdown below changes its status.
 * The user chose this over the spec's "Have you already used this?" prompt.
 * Every save shows a success toast with Undo and View list (user decision, December 2026).
 */
interface SaveToListProps {
  resourceId: ResourceId
  /** Names the controls for screen readers when several share a page. */
  resourceName?: string
  /**
   * full: "Saved to <list>" and the status picker (resource page).
   * compact: just the list's name, no status picker (cards that place it themselves).
   * icon: an icon button only, for cards already shown inside their list.
   */
  display?: 'full' | 'compact' | 'icon'
  /** full only: shown between the list button and the status picker. */
  between?: ReactNode
  /** full only: show the status picker before the resource is saved too, disabled. */
  alwaysShowStatus?: boolean
  /** full only: a large filled button, where saving is the page's main action. */
  prominent?: boolean
}

export function SaveToList({
  resourceId,
  resourceName,
  display = 'full',
  between,
  alwaysShowStatus = false,
  prominent = false,
}: SaveToListProps) {
  const compact = display !== 'full'
  const communityPartnerId = useDemoStore((s) => s.session.communityPartnerId)
  const lists = useDemoStore(useShallow((s) => s.data.lists.filter((l) => l.community_partner_id === s.session.communityPartnerId)))
  const placement = useDemoStore(useShallow((s) => savedPlacement(s.data, communityPartnerId, resourceId)))
  const { saveToList, saveToNewList, removeFromList, undoSave } = useDemoStore(
    useShallow((s) => ({
      saveToList: s.saveToList,
      saveToNewList: s.saveToNewList,
      removeFromList: s.removeFromList,
      undoSave: s.undoSave,
    })),
  )
  const navigate = useNavigate()

  /** The toast after a save. Undo puts the resource back as it was (and deletes a list made for it). */
  const confirmSave = (listId: string, listName: string, createdListId?: string) => {
    const previous = placement?.item
    toast.success(`${previous ? 'Moved' : 'Saved'} to ${listName}`, {
      description: resourceName,
      cancel: { label: 'Undo', onClick: () => undoSave(resourceId, previous, createdListId) },
      action: { label: 'View list', onClick: () => navigate(myResourcesPaths.list(listId)) },
    })
  }

  const [newListOpen, setNewListOpen] = useState(false)
  const [newListName, setNewListName] = useState('')
  const choose = (listId: string) => {
    if (listId === placement?.list.id) return
    saveToList(resourceId, listId)
    confirmSave(listId, lists.find((l) => l.id === listId)?.name ?? 'your list')
  }

  const createAndSave = (event: FormEvent) => {
    event.preventDefault()
    const name = newListName.trim()
    if (!name) return
    const listId = saveToNewList(resourceId, name)
    confirmSave(listId, name, listId)
    setNewListOpen(false)
    setNewListName('')
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          {display === 'icon' ? (
            <Button
              variant="ghost"
              size="sm"
              className="gap-0.5 px-1.5"
              aria-label={
                placement
                  ? `Change list for ${resourceName ?? 'this resource'}, now ${placement.list.name}`
                  : `Save ${resourceName ?? 'this resource'} to a list`
              }
            >
              {placement ? <BookmarkCheck /> : <Bookmark />}
              <ChevronDown className="size-3.5! text-muted-foreground" />
            </Button>
          ) : (
            <Button
              variant={placement ? 'secondary' : prominent ? 'default' : 'outline'}
              size={compact ? 'sm' : prominent ? 'lg' : 'default'}
              className="w-full"
              aria-label={compact && placement ? `List for ${resourceName ?? 'this resource'}: ${placement.list.name}` : undefined}
            >
              {placement ? <BookmarkCheck /> : <Bookmark />}
              <span className="truncate">
                {placement ? (compact ? placement.list.name : `Saved to ${placement.list.name}`) : 'Save to list'}
              </span>
              <ChevronDown className="ml-auto" />
            </Button>
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent align={display === 'icon' ? 'end' : 'start'} className="w-64">
          <DropdownMenuLabel className="text-xs text-muted-foreground">
            {placement ? 'Move to another list' : 'Save to a list'}
          </DropdownMenuLabel>
          {lists.length === 0 && <p className="px-2 py-1.5 text-sm text-muted-foreground">You don't have any lists yet.</p>}
          <DropdownMenuRadioGroup value={placement?.list.id ?? ''} onValueChange={choose}>
            {lists.map((l) => (
              <DropdownMenuRadioItem key={l.id} value={l.id}>
                {l.name}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={() => setNewListOpen(true)}>
            <Plus />
            New list…
          </DropdownMenuItem>
          {placement && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onSelect={() => removeFromList(resourceId)}>
                <BookmarkX />
                Remove from My Resources
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      {display === 'full' && between}
      {(placement || alwaysShowStatus) && !compact && (
        <StatusSelect resourceId={resourceId} status={placement?.item.status} resourceName={resourceName} className="w-full" />
      )}

      <Dialog open={newListOpen} onOpenChange={setNewListOpen}>
        <DialogContent className="sm:max-w-md">
          <form onSubmit={createAndSave} className="flex flex-col gap-4">
            <DialogHeader>
              <DialogTitle>New list</DialogTitle>
              <DialogDescription>
                {placement
                  ? `This resource will move from ${placement.list.name} to the new list.`
                  : 'This resource will be saved to the new list.'}
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-2">
              <Label htmlFor="new-list-name">List name</Label>
              <Input
                id="new-list-name"
                value={newListName}
                onChange={(e) => setNewListName(e.target.value)}
                placeholder="For example, Fall outreach"
                autoComplete="off"
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setNewListOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={!newListName.trim()}>
                Create and save
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
