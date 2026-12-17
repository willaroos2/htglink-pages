import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { myResourcesPaths } from '@/app/paths'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { List } from '@/domain/types'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'
import { ListNameDialog } from './list-name-dialog'
import { SideMenu, SideMenuPicker, type SideMenuItem } from './side-menu'

interface MyListsProps {
  lists: List[]
  counts: Map<string, number>
  selectedId?: string
}

export function useNewList() {
  const createList = useDemoStore((s) => s.createList)
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const dialog = (
    <ListNameDialog
      open={open}
      onOpenChange={setOpen}
      title="New list"
      description="Save resources to it from Explore or a resource page, or move them here from another list."
      submitLabel="Create list"
      onSubmit={(name) => navigate(myResourcesPaths.list(createList(name)))}
    />
  )
  return { open: () => setOpen(true), dialog }
}

/**
 * "My Lists": every list with its count, and New list. On Home it is a titled card with New list
 * in its header; beside the selected list (My Resources, desktop) the section heading names it,
 * so it drops its title and New list sits at the foot of the menu (user decision).
 */
export function MyLists({ lists, counts, selectedId, inSection = false, className }: MyListsProps & { inSection?: boolean; className?: string }) {
  const newList = useNewList()
  const newListButton = (
    <Button variant="outline" size="sm" onClick={newList.open} className={cn(inSection && 'mt-2 w-full')}>
      <Plus data-icon="inline-start" />
      New list
    </Button>
  )
  return (
    <Card size={inSection ? 'sm' : 'default'} className={className}>
      {!inSection && (
        <CardHeader>
          <CardTitle>
            <h2 className="font-heading text-lg font-semibold">My Lists</h2>
          </CardTitle>
          <CardAction>{newListButton}</CardAction>
        </CardHeader>
      )}
      <CardContent>
        <SideMenu label="My Lists" items={menuItems(lists, counts)} selectedId={selectedId} className={cn(!inSection && '-mx-2')} />
        {inSection && newListButton}
      </CardContent>
      {newList.dialog}
    </Card>
  )
}

/** The same lists as a dropdown, for phones and tablets. */
export function MyListsPicker({ lists, counts, selectedId, className }: MyListsProps & { className?: string }) {
  const navigate = useNavigate()
  return (
    <SideMenuPicker
      label="Choose a list"
      items={menuItems(lists, counts)}
      selectedId={selectedId}
      onSelect={(id) => navigate(myResourcesPaths.list(id))}
      className={className}
    />
  )
}

const menuItems = (lists: List[], counts: Map<string, number>): SideMenuItem[] =>
  lists.map((l) => ({ id: l.id, label: l.name, count: counts.get(l.id) ?? 0, to: myResourcesPaths.list(l.id) }))
