import { useNavigate, useParams, useSearchParams } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { explorePaths, myResourcesPaths } from '@/app/paths'
import { screenCrumbs } from '@/app/screen-crumbs'
import { BackLink } from '@/components/layout/back-link'
import { PageHeader } from '@/components/layout/page-header'
import { DeleteListDialog, RenameListDialog } from '@/components/my-resources/list-dialogs'
import { ListRow } from '@/components/my-resources/list-row'
import { STATUS_FILTERS, StatusFilterPicker, rowsWithStatus } from '@/components/my-resources/status-filter'
import { STATUS_ICONS, type StatusFilterValue } from '@/components/my-resources/status-mark'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { savedRows } from '@/domain/selectors'
import { STATUS_LABELS, type Status } from '@/domain/types'
import { plural } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'
import { NotFoundPage } from './placeholder-page'
import type { ScreenPageProps } from './screen-page'

const EMPTY_TEXT: Record<Status, string> = {
  want_to_use: 'Resources you save or move to this list start here.',
  currently_using: 'When you start using something on this list, change its status and it will appear here.',
  completed_use: 'Mark a resource as completed when you have finished with it. You can then give feedback.',
  did_not_finish: 'Nothing on this list was stopped early. If you stop using a resource, change its status to Did not finish.',
}

/** View list: one list's resources with their progress and next step, in tabs by status. The tab lives in the URL (?status=). */
export function ListPage({ accountType, trail }: ScreenPageProps) {
  const params = useParams()
  const [search, setSearch] = useSearchParams()
  const navigate = useNavigate()
  const data = useDemoStore((s) => s.data)
  const session = useDemoStore(useShallow((s) => s.session))
  const resolved = screenCrumbs(accountType, trail, params, data, session)
  const list = data.lists.find((l) => l.id === params.listId && l.community_partner_id === session.communityPartnerId)
  if ('notFound' in resolved || !list) {
    return <NotFoundPage back={{ label: 'My Resources', to: myResourcesPaths.home }} />
  }

  const rows = savedRows(data, session.communityPartnerId).filter((r) => r.list.id === list.id)
  const status = STATUS_FILTERS.find((s) => s === search.get('status')) ?? 'all'
  const shown = rowsWithStatus(rows, status)
  const pick = (next: StatusFilterValue) => setSearch(next === 'all' ? {} : { status: next }, { replace: true, preventScrollReset: true })

  return (
    <>
      <div className="flex flex-col gap-3">
        {/* "All lists" has no page of its own, so the fallback is My Resources. */}
        <BackLink items={[{ label: 'My Resources', to: myResourcesPaths.home }, ...resolved.crumbs.slice(-1)]} />
        <PageHeader
          title={list.name}
          description={plural(rows.length, 'resource')}
          actions={
            <>
              <RenameListDialog list={list}>
                <Button variant="outline">Rename</Button>
              </RenameListDialog>
              <DeleteListDialog list={list} count={rows.length} onDelete={() => navigate(myResourcesPaths.home, { replace: true })}>
                <Button variant="outline">Delete list</Button>
              </DeleteListDialog>
            </>
          }
        />
      </div>

      <Card className="gap-0 py-0">
        <Tabs value={status} onValueChange={(v) => pick(v as StatusFilterValue)} className="gap-0">
          <TabsList
            aria-label={`${list.name} by status`}
            className="hidden w-full rounded-none bg-border p-0 group-data-horizontal/tabs:h-15 md:flex"
          >
            {STATUS_FILTERS.map((s) => {
              const count = rowsWithStatus(rows, s).length
              return (
                <TabsTrigger
                  key={s}
                  value={s}
                  className={cn(
                    'h-full gap-2.5 overflow-hidden rounded-none rounded-t-2xl border-0 font-heading font-semibold text-foreground shadow-none! group-data-horizontal/tabs:after:top-0 group-data-horizontal/tabs:after:bottom-auto group-data-horizontal/tabs:after:h-1 data-active:bg-card data-active:after:opacity-100 lg:text-base',
                    !count && 'text-foreground/70',
                  )}
                >
                  <span className="text-xl font-bold tabular-nums">{count}</span>
                  {s === 'all' ? 'All' : STATUS_LABELS[s]}
                </TabsTrigger>
              )
            })}
          </TabsList>
          <div className="border-b bg-muted p-3 md:hidden">
            <StatusFilterPicker label={`Filter ${list.name} by status`} rows={rows} value={status} onChange={pick} />
          </div>

          <TabsContent value={status}>
            {shown.length ? (
              <ul className="divide-y">
                {shown.map((row) => (
                  <ListRow key={row.item.id} row={row} />
                ))}
              </ul>
            ) : (
              <NothingHere status={status} total={rows.length} onShowAll={() => pick('all')} onExplore={() => navigate(explorePaths.home)} />
            )}
          </TabsContent>
        </Tabs>
      </Card>
    </>
  )
}

interface NothingHereProps {
  status: StatusFilterValue
  total: number
  onShowAll: () => void
  onExplore: () => void
}

/** A tab with nothing in it, or a list with nothing on it. */
function NothingHere({ status, total, onShowAll, onExplore }: NothingHereProps) {
  const Icon = STATUS_ICONS[status]
  const emptyList = status === 'all' || !total
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Icon />
        </EmptyMedia>
        <EmptyTitle>{emptyList ? 'This list is empty' : `Nothing marked “${STATUS_LABELS[status]}”`}</EmptyTitle>
        <EmptyDescription>
          {emptyList ? 'Save resources to it from Explore or a resource page, or move them here from another list.' : EMPTY_TEXT[status]}
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" onClick={emptyList ? onExplore : onShowAll}>
          {emptyList ? 'Go to Explore' : `Show all ${plural(total, 'resource')}`}
        </Button>
      </EmptyContent>
    </Empty>
  )
}
