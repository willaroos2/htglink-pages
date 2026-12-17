import { MoreVertical, Pencil, Trash2 } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { explorePaths, myResourcesPaths } from '@/app/paths'
import { ResourceCard } from '@/components/resource/resource-card'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty'
import type { SavedRow } from '@/domain/selectors'
import { STATUSES, STATUS_LABELS, type List } from '@/domain/types'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'
import { DeleteListDialog, RenameListDialog } from './list-dialogs'

/** How many resources a list shows: one row of three on wide screens, two otherwise. The rest are on View list. */
const SHOWN = 3
const SHOWN_NARROW = 2

/**
 * One list on My Resources: its name, menu and View all, above a row with its status counts and
 * first resources (user's sketch). The name and View all open View list; a status opens its tab there.
 */
export function ListCard({ list, rows }: { list: List; rows: SavedRow[] }) {
  const providers = useDemoStore((s) => s.data.providers)
  const headingId = `list-${list.id}`
  return (
    <Card role="article" aria-labelledby={headingId} className="gap-4 p-5 md:p-8">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-1">
          <h3 id={headingId} className="min-w-0 font-heading text-xl font-semibold tracking-tight text-balance">
            <Link to={myResourcesPaths.list(list.id)} className="hover:underline">
              {list.name}
            </Link>
          </h3>
          <ListMenu list={list} count={rows.length} />
        </div>
        {rows.length > 0 && (
          <Link to={myResourcesPaths.list(list.id)} className="shrink-0 py-0.5 font-semibold hover:underline">
            View all<span className="sr-only"> on {list.name}</span>
          </Link>
        )}
      </div>

      {/* Four equal columns on wide screens: the statuses, then three cards. On tablets and phones the statuses go above the cards. */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <ul
          aria-label={`${list.name} by status`}
          className="grid content-start gap-x-4 gap-y-1 rounded-2xl bg-muted p-3 sm:col-span-2 sm:grid-cols-2 lg:col-span-1 lg:grid-cols-1"
        >
          {STATUSES.map((status) => (
            <li key={status}>
              <Link
                to={myResourcesPaths.listStatus(list.id, status)}
                className="flex justify-between gap-3 rounded-lg px-2 py-1.5 outline-none hover:bg-border focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {STATUS_LABELS[status]}
                <span className="font-semibold tabular-nums">{rows.filter((r) => r.item.status === status).length}</span>
              </Link>
            </li>
          ))}
        </ul>
        {rows.length ? (
          <ul className="grid gap-4 sm:col-span-2 sm:grid-cols-subgrid xl:col-span-3">
            {rows.slice(0, SHOWN).map((row, i) => (
              <li key={row.item.id} className={cn('min-w-0', i >= SHOWN_NARROW && 'max-xl:hidden')}>
                <ResourceCard
                  resource={row.resource}
                  to={explorePaths.resource(row.resource.id)}
                  provider={
                    providers.find((p) => p.id === row.resource.provider_id) ?? { id: row.resource.provider_id, name: row.providerName }
                  }
                  save="icon"
                  status
                />
              </li>
            ))}
          </ul>
        ) : (
          <Empty className="sm:col-span-2 xl:col-span-3">
            <EmptyHeader>
              <EmptyTitle>This list is empty</EmptyTitle>
              <EmptyDescription>
                Save resources to it from <Link to={explorePaths.home}>Explore</Link> or a resource page.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </div>
    </Card>
  )
}

/** Rename or delete the list, from a menu beside its name. */
function ListMenu({ list, count }: { list: List; count: number }) {
  const [dialog, setDialog] = useState<'rename' | 'delete' | null>(null)
  const button = useRef<HTMLButtonElement>(null)
  const dialogProps = (name: 'rename' | 'delete') => ({
    open: dialog === name,
    onOpenChange: (open: boolean) => setDialog(open ? name : null),
    onClosed: () => button.current?.focus(),
  })
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button ref={button} variant="ghost" size="icon-sm" aria-label={`Actions for ${list.name}`}>
            <MoreVertical />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuItem onSelect={() => setDialog('rename')}>
            <Pencil />
            Rename
          </DropdownMenuItem>
          <DropdownMenuItem variant="destructive" onSelect={() => setDialog('delete')}>
            <Trash2 />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <RenameListDialog list={list} {...dialogProps('rename')} />
      <DeleteListDialog list={list} count={count} {...dialogProps('delete')} />
    </>
  )
}
