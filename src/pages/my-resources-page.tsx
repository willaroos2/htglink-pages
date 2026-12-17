import { FolderPlus, MessageSquarePlus, PackageOpen, Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { explorePaths, myResourcesPaths } from '@/app/paths'
import { screenCrumbs } from '@/app/screen-crumbs'
import { PageHeader } from '@/components/layout/page-header'
import { BackLink } from '@/components/layout/back-link'
import { ListPanel } from '@/components/my-resources/list-panel'
import { MyReviews } from '@/components/my-resources/my-reviews'
import { MyLists, MyListsPicker, useNewList } from '@/components/my-resources/my-lists'
import { SavedResourcesTable } from '@/components/my-resources/saved-resources-table'
import { StatusOverview } from '@/components/my-resources/status-overview'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { myReviews, savedRows } from '@/domain/selectors'
import { STATUS_LABELS, type Status } from '@/domain/types'
import { formatDate, plural } from '@/lib/format'
import { useDemoStore } from '@/store/demo-store'
import { NotFoundPage } from './placeholder-page'
import type { ScreenPageProps } from './screen-page'

function useSaved() {
  const data = useDemoStore((s) => s.data)
  const session = useDemoStore(useShallow((s) => s.session))
  return { data, session, rows: savedRows(data, session.communityPartnerId) }
}

/**
 * My Resources: status totals with the latest of
 * each, then My Lists beside the selected list. Also serves "View a list"
 * (`lists/:listId`), which is the same page with that list selected.
 */
export function MyResourcesPage({ accountType, trail }: ScreenPageProps) {
  const params = useParams()
  const { data, session, rows } = useSaved()
  const resolved = screenCrumbs(accountType, trail, params, data, session)
  const newList = useNewList()
  if ('notFound' in resolved) return <NotFoundPage back={resolved.notFound} />

  const lists = data.lists.filter((l) => l.community_partner_id === session.communityPartnerId)
  const selected = lists.find((l) => l.id === params.listId) ?? lists[0]
  const counts = new Map(lists.map((l) => [l.id, rows.filter((r) => r.list.id === l.id).length]))
  const reviews = myReviews(data, session.communityPartnerId)

  return (
    <>
      <PageHeader title="My Resources" description="Everything on your organization’s lists." />
      {/* Three sections, each with its own heading, divided by a rule and generous space (layout pass). */}
      <div className="flex flex-col gap-10">
        <PageSection id="by-status" title="By status">
          <StatusOverview rows={rows} />
        </PageSection>

        <PageSection id="my-lists" title="My Lists">
          {selected ? (
            <div className="grid items-start gap-6 lg:grid-cols-12">
              <MyLists
                lists={lists}
                counts={counts}
                selectedId={selected.id}
                inSection
                className="hidden lg:col-span-3 lg:flex"
              />
              <div className="flex min-w-0 flex-col gap-4 lg:col-span-9">
                {/* Phones and tablets: the lists as a dropdown, with New list beside it. */}
                <div className="flex gap-2 lg:hidden">
                  <MyListsPicker lists={lists} counts={counts} selectedId={selected.id} className="min-w-0 flex-1" />
                  <Button variant="outline" onClick={newList.open}>
                    <Plus data-icon="inline-start" />
                    New list
                  </Button>
                </div>
                <ListPanel key={selected.id} list={selected} rows={rows.filter((r) => r.list.id === selected.id)} />
              </div>
            </div>
          ) : (
            <Empty className="border border-dashed">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <FolderPlus />
                </EmptyMedia>
                <EmptyTitle>You don’t have any lists yet</EmptyTitle>
                <EmptyDescription>Lists keep your saved resources organized. Create one to start saving.</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button onClick={newList.open}>Create a list</Button>
              </EmptyContent>
            </Empty>
          )}
          {newList.dialog}
        </PageSection>

        {reviews.length > 0 && (
          <PageSection id="my-reviews" title="My reviews">
            <MyReviews rows={reviews} />
          </PageSection>
        )}
      </div>
    </>
  )
}

/**
 * One of My Resources' sections: a heading a step below the page title, an optional action,
 * then its content. A rule and generous space above set each section apart.
 */
function PageSection({ id, title, action, children }: { id: string; title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-6 border-t pt-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id={id} className="font-heading text-2xl font-semibold tracking-tight">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  )
}

/** "My Resources → Resources by status" has no page of its own: the overview is on My Resources. */
export function MyResourcesRedirect() {
  return <Navigate to={myResourcesPaths.home} replace />
}

function Nothing({ text }: { text: string }) {
  return (
    <Empty className="border border-dashed">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <PackageOpen />
        </EmptyMedia>
        <EmptyTitle>Nothing here</EmptyTitle>
        <EmptyDescription>{text}</EmptyDescription>
      </EmptyHeader>
    </Empty>
  )
}

/** Every saved resource with one status, across all lists. */
export function StatusPage({ accountType, trail }: ScreenPageProps) {
  const params = useParams()
  const { data, session, rows } = useSaved()
  const resolved = screenCrumbs(accountType, trail, params, data, session)
  if ('notFound' in resolved) return <NotFoundPage back={resolved.notFound} />
  const status = params.status as Status
  const shown = rows.filter((r) => r.item.status === status)
  return (
    <>
      <div className="flex flex-col gap-3">
        {/* "Resources by status" has no page of its own, so go straight back to My Resources. */}
        <BackLink items={[{ label: 'My Resources', to: myResourcesPaths.home }, ...resolved.crumbs.slice(-1)]} />
        <PageHeader title={STATUS_LABELS[status]} description={`${plural(shown.length, 'resource')} across all your lists`} />
      </div>
      {shown.length ? (
        <Card>
          <CardContent>
            <SavedResourcesTable rows={shown} showList />
          </CardContent>
        </Card>
      ) : (
        <Nothing text={`None of your saved resources are “${STATUS_LABELS[status]}”.`} />
      )}
    </>
  )
}

/** Completed resources this organization hasn't given feedback on. Each opens the feedback flow. */
export function PendingFeedbackPage({ accountType, trail }: ScreenPageProps) {
  const params = useParams()
  const { data, session, rows } = useSaved()
  const resolved = screenCrumbs(accountType, trail, params, data, session)
  if ('notFound' in resolved) return <NotFoundPage back={resolved.notFound} />
  const pending = rows
    .filter((r) => r.pendingFeedback)
    .sort((a, b) => b.item.status_changed_on.localeCompare(a.item.status_changed_on))
  return (
    <>
      <div className="flex flex-col gap-3">
        <BackLink items={resolved.crumbs} />
        <PageHeader
          title="Resources pending feedback"
          description="You’ve completed these. Tell other organizations how they went."
        />
      </div>
      {pending.length ? (
        <Card>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead className="hidden md:table-cell">Provider</TableHead>
                  <TableHead className="hidden sm:table-cell">List</TableHead>
                  <TableHead className="hidden md:table-cell">Completed</TableHead>
                  <TableHead className="text-right">
                    <span className="sr-only">Action</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pending.map((r) => (
                  <TableRow key={r.item.id}>
                    <TableCell className="font-medium whitespace-normal">
                      <Link to={explorePaths.resource(r.resource.id)} className="hover:underline">
                        {r.resource.name}
                      </Link>
                    </TableCell>
                    <TableCell className="hidden whitespace-normal text-muted-foreground md:table-cell">{r.providerName}</TableCell>
                    <TableCell className="hidden whitespace-normal sm:table-cell">{r.list.name}</TableCell>
                    <TableCell className="hidden text-muted-foreground md:table-cell">{formatDate(r.item.status_changed_on)}</TableCell>
                    <TableCell className="text-right">
                      <Button asChild size="sm">
                        <Link to={myResourcesPaths.pendingReview(r.resource.id)}>
                          <MessageSquarePlus data-icon="inline-start" />
                          Give feedback
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ) : (
        <Nothing text="You’ve given feedback on everything you’ve completed." />
      )}
    </>
  )
}
