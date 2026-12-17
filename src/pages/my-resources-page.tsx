import { PackageOpen, Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { myResourcesPaths } from '@/app/paths'
import { screenCrumbs } from '@/app/screen-crumbs'
import { BackLink } from '@/components/layout/back-link'
import { PageHeader } from '@/components/layout/page-header'
import { InUsePanel } from '@/components/my-resources/in-use-panel'
import { ListCard } from '@/components/my-resources/list-card'
import { NewListDialog } from '@/components/my-resources/list-dialogs'
import { ReviewQueue } from '@/components/my-resources/review-queue'
import { ReviewsLeft } from '@/components/my-resources/reviews-left'
import { SavedResourcesTable } from '@/components/my-resources/saved-resources-table'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { myReviews, savedRows } from '@/domain/selectors'
import { STATUS_LABELS, type Status } from '@/domain/types'
import { plural } from '@/lib/format'
import { useDemoStore } from '@/store/demo-store'
import { NotFoundPage } from './placeholder-page'
import type { ScreenPageProps } from './screen-page'

function useSaved() {
  const data = useDemoStore((s) => s.data)
  const session = useDemoStore(useShallow((s) => s.session))
  return { data, session, rows: savedRows(data, session.communityPartnerId) }
}

/**
 * My Resources, in two tabs (user decision, December 2026). Resources: what's in use, then every list.
 * Reviews: reviews still to write, then reviews left. The tab, and a review to open, live in the
 * URL (?view=reviews&review=).
 */
export function MyResourcesPage() {
  const { data, session, rows } = useSaved()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const view = params.get('view') === 'reviews' ? 'reviews' : 'resources'
  const reviewId = params.get('review') ?? undefined
  const organization = data.communityPartners.find((o) => o.id === session.communityPartnerId)
  const lists = data.lists.filter((l) => l.community_partner_id === session.communityPartnerId)
  const inUse = rows.filter((r) => r.item.status === 'currently_using')
  const reviews = myReviews(data, session.communityPartnerId)

  return (
    <>
      <PageHeader title="My Resources" description={organization?.name} />
      <Tabs value={view} onValueChange={(v) => navigate({ search: v === 'reviews' ? '?view=reviews' : '' })} className="gap-6">
        <TabsList variant="line" className="w-full justify-start gap-6 border-b px-0 group-data-horizontal/tabs:h-11">
          <TabsTrigger value="resources" className="flex-none px-0 text-base">
            Resources
          </TabsTrigger>
          <TabsTrigger value="reviews" className="flex-none px-0 text-base">
            Reviews
          </TabsTrigger>
        </TabsList>

        <TabsContent value="resources" className="flex flex-col gap-10">
          <InUsePanel rows={inUse} />
          <Section id="my-lists" title="My lists" count={`${plural(lists.length, 'list')}, ${plural(rows.length, 'resource')}`}>
            {lists.map((list) => (
              <ListCard key={list.id} list={list} rows={rows.filter((r) => r.list.id === list.id)} />
            ))}
            <div className="flex flex-col items-start gap-x-5 gap-y-3 rounded-3xl border border-dashed border-muted-foreground px-6 py-4 sm:flex-row sm:items-center">
              <NewListDialog>
                <Button variant="outline">
                  <Plus data-icon="inline-start" />
                  New list
                </Button>
              </NewListDialog>
              <p className="text-muted-foreground">
                {lists.length ? 'Group resources by project, season or need.' : 'You don’t have any lists yet. Create one to start saving resources.'}
              </p>
            </div>
          </Section>
        </TabsContent>

        <TabsContent value="reviews" className="flex flex-col gap-10">
          <ReviewQueue rows={rows} />
          <Section id="reviews-left" title="Reviews you’ve left" count={plural(reviews.length, 'review')}>
            {/* Starts again for each linked review, so it opens and scrolls into view. */}
            <ReviewsLeft key={reviewId} rows={reviews} openId={reviewId} />
          </Section>
        </TabsContent>
      </Tabs>
    </>
  )
}

/** A section of a tab: its heading with a count beside it, then its content. */
function Section({ id, title, count, children }: { id: string; title: string; count: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4">
      <div className="flex flex-wrap items-baseline gap-x-3">
        <h2 id={id} className="font-heading text-xl font-semibold tracking-tight">
          {title}
        </h2>
        <p className="text-muted-foreground">{count}</p>
      </div>
      {children}
    </section>
  )
}

/** "All lists" and "Resources by status" have no page of their own: both are on My Resources. */
export function MyResourcesRedirect() {
  return <Navigate to={myResourcesPaths.home} replace />
}

/** "Resources pending feedback" is Reviews still to write, at the top of the Reviews tab (user decision). */
export function ReviewsRedirect() {
  return <Navigate to={myResourcesPaths.reviews} replace />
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
