import { ArrowRight, ListFilter, MessageSquareWarning, MoreHorizontal, Pencil, Search, Trash2, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { explorePaths, myResourcesPaths } from '@/app/paths'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import type { SavedRow } from '@/domain/selectors'
import { STATUSES, STATUS_LABELS, type List } from '@/domain/types'
import { plural } from '@/lib/format'
import { useDemoStore } from '@/store/demo-store'
import { ListNameDialog } from './list-name-dialog'
import { SavedResourcesTable } from './saved-resources-table'

/** The selected list: rename/delete and filters, pending feedback, and resources grouped by status. */
export function ListPanel({ list, rows }: { list: List; rows: SavedRow[] }) {
  const [tags, setTags] = useState<string[]>([])
  const [query, setQuery] = useState('')
  const allTags = useMemo(() => [...new Set(rows.flatMap((r) => r.resource.tags))].sort(), [rows])
  const q = query.trim().toLowerCase()
  const filtering = tags.length > 0 || q.length > 0
  const filtered = rows.filter(
    (r) =>
      (!tags.length || r.resource.tags.some((t) => tags.includes(t))) &&
      (!q || `${r.resource.name} ${r.providerName}`.toLowerCase().includes(q)),
  )
  const pending = rows.filter((r) => r.pendingFeedback)
  const groups = STATUSES.map((status) => ({ status, rows: filtered.filter((r) => r.item.status === status) }))
  const firstOpen = groups.find((g) => g.rows.length)?.status
  const clear = () => {
    setTags([])
    setQuery('')
  }

  return (
    <section className="min-w-0" aria-labelledby="list-name">
      <Card className="min-w-0">
        {/* pb-4: shadcn Card drops its bottom padding when any card inside has a footer. */}
        <CardContent className="flex flex-col gap-8 pb-4">
          {/* The list's name, filter and search sit inside its card (user decision). */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 items-center gap-1">
              <h2 id="list-name" className="truncate font-heading text-xl font-semibold tracking-tight">
                {list.name}
              </h2>
              <ListActions list={list} count={rows.length} />
            </div>
            <div className="flex flex-wrap gap-2">
              <TagFilter allTags={allTags} selected={tags} onChange={setTags} />
              <InputGroup className="w-full sm:w-56">
                <InputGroupAddon>
                  <Search aria-hidden />
                </InputGroupAddon>
                <InputGroupInput
                  type="search"
                  placeholder="Search this list"
                  aria-label={`Search ${list.name}`}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </InputGroup>
            </div>
          </div>
          {pending.length > 0 && (
            <div className="flex flex-col gap-3 rounded-lg bg-muted p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2 text-sm font-medium">
                <MessageSquareWarning className="size-4 shrink-0" aria-hidden />
                {pending.length === 1
                  ? '1 resource on this list is waiting for your feedback'
                  : `${pending.length} resources on this list are waiting for your feedback`}
              </p>
              <Button asChild size="sm" className="w-fit">
                <Link to={myResourcesPaths.pendingReview(pending[0].resource.id)}>
                  Review {pending.length > 1 && `(1 of ${pending.length})`}
                  <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
            </div>
          )}

          {rows.length === 0 ? (
            <Empty className="border border-dashed">
              <EmptyHeader>
                <EmptyTitle>This list is empty</EmptyTitle>
                <EmptyDescription>
                  Save resources to it from <Link to={explorePaths.home}>Explore</Link> or a resource page.
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            <>
              {filtering && (
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  Showing {plural(filtered.length, 'resource')} of {rows.length}
                  {tags.map((t) => (
                    <Badge key={t} variant="secondary">
                      {t}
                    </Badge>
                  ))}
                  <Button variant="ghost" size="sm" onClick={clear}>
                    <X data-icon="inline-start" />
                    Clear filters
                  </Button>
                </div>
              )}

              <Accordion key={`${list.id}-${firstOpen}`} type="multiple" defaultValue={firstOpen ? [firstOpen] : []}>
                {groups.map((g) => (
                  <AccordionItem key={g.status} value={g.status}>
                    <AccordionTrigger className="text-base" disabled={!g.rows.length}>
                      {STATUS_LABELS[g.status]} ({g.rows.length})
                    </AccordionTrigger>
                    {/* h-auto: shadcn fixes the open height, which clips rows when a status or filter changes the group. */}
                    <AccordionContent className="h-auto pb-10">
                      <SavedResourcesTable rows={g.rows} />
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

function TagFilter({ allTags, selected, onChange }: { allTags: string[]; selected: string[]; onChange: (tags: string[]) => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" disabled={!allTags.length}>
          <ListFilter data-icon="inline-start" />
          Filter by tags{selected.length > 0 && ` (${selected.length})`}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="max-h-80 w-60 overflow-y-auto">
        <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">Show resources with any of these tags</DropdownMenuLabel>
        {allTags.map((t) => (
          <DropdownMenuCheckboxItem
            key={t}
            checked={selected.includes(t)}
            onSelect={(e) => e.preventDefault()}
            onCheckedChange={(on) => onChange(on ? [...selected, t] : selected.filter((x) => x !== t))}
          >
            {t}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** Rename or delete the list. Deleting asks first and says what happens (claude/lists.md). */
function ListActions({ list, count }: { list: List; count: number }) {
  const { renameList, deleteList } = useDemoStore(useShallow((s) => ({ renameList: s.renameList, deleteList: s.deleteList })))
  const navigate = useNavigate()
  const [renaming, setRenaming] = useState(false)
  const [deleting, setDeleting] = useState(false)
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${list.name}`}>
            <MoreHorizontal />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuItem onSelect={() => setRenaming(true)}>
            <Pencil />
            Rename list
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onSelect={() => setDeleting(true)}>
            <Trash2 />
            Delete list
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ListNameDialog
        open={renaming}
        onOpenChange={setRenaming}
        title="Rename list"
        initialName={list.name}
        submitLabel="Rename"
        onSubmit={(name) => renameList(list.id, name)}
      />

      <AlertDialog open={deleting} onOpenChange={setDeleting}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete “{list.name}”?</AlertDialogTitle>
            <AlertDialogDescription>
              {count
                ? `Its ${plural(count, 'resource')} will be removed from My Resources. Your usage history and feedback are kept.`
                : 'The list is empty.'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                deleteList(list.id)
                navigate(myResourcesPaths.home, { replace: true })
              }}
            >
              Delete list
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
