import { BookmarkX, ExternalLink, FolderInput, MessageSquarePlus, MoreHorizontal, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { explorePaths, myResourcesPaths } from '@/app/paths'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { SavedRow } from '@/domain/selectors'
import { useDemoStore } from '@/store/demo-store'
import { ListNameDialog } from './list-name-dialog'

/** View, review, move to another list, or remove a saved resource (claude/lists.md, My Resources). */
export function SavedResourceActions({ row }: { row: SavedRow }) {
  const { resource, list } = row
  const communityPartnerId = useDemoStore((s) => s.session.communityPartnerId)
  const lists = useDemoStore(useShallow((s) => s.data.lists.filter((l) => l.community_partner_id === communityPartnerId)))
  const { saveToList, saveToNewList, removeFromList } = useDemoStore(
    useShallow((s) => ({ saveToList: s.saveToList, saveToNewList: s.saveToNewList, removeFromList: s.removeFromList })),
  )
  const [newListOpen, setNewListOpen] = useState(false)
  const reviewPath = row.pendingFeedback ? myResourcesPaths.pendingReview(resource.id) : myResourcesPaths.review(resource.id)

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon-sm" aria-label={`More actions for ${resource.name}`}>
            <MoreHorizontal />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-60">
          <DropdownMenuItem asChild>
            <Link to={explorePaths.resource(resource.id)}>
              <ExternalLink />
              View resource
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to={reviewPath}>
              <MessageSquarePlus />
              {row.pendingFeedback ? 'Give feedback (pending)' : 'Review'}
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <FolderInput />
              Move to another list
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent className="w-60">
              <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
                Moving resets the status to Want to use.
              </DropdownMenuLabel>
              <DropdownMenuRadioGroup value={list.id} onValueChange={(listId) => listId !== list.id && saveToList(resource.id, listId)}>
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
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onSelect={() => removeFromList(resource.id)}>
            <BookmarkX />
            Remove from My Resources
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <ListNameDialog
        open={newListOpen}
        onOpenChange={setNewListOpen}
        title="New list"
        description={`${resource.name} will move from ${list.name} to the new list, with the status Want to use.`}
        submitLabel="Create and move"
        onSubmit={(name) => saveToNewList(resource.id, name)}
      />
    </>
  )
}
