import { ArrowUpRight, History, MessageSquare, type LucideIcon } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { explorePaths, organizationPath } from '@/app/paths'
import { screenCrumbs } from '@/app/screen-crumbs'
import { BackLink } from '@/components/layout/back-link'
import { OrgAvatar } from '@/components/layout/org-avatar'
import { AboutProvider } from '@/components/resource/about-provider'
import { CategoryIcon } from '@/components/resource/category-icon'
import { CommunityFeedback } from '@/components/resource/community-feedback'
import { NextStep } from '@/components/resource/next-step'
import { OrgStack } from '@/components/resource/org-stack'
import { ResourceCard } from '@/components/resource/resource-card'
import { ResourceFit } from '@/components/resource/resource-fit'
import { ResourceImage } from '@/components/resource/resource-image'
import { StarRating } from '@/components/resource/star-rating'
import { UpdateEntry } from '@/components/resource/update-entry'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  feedbackSummary,
  partnersWithStatus,
  resourceFeedback,
  resourceRating,
  resourceUpdates,
  savedByCount,
} from '@/domain/selectors'
import type { CommunityPartner, DemoData, Provider, Resource, ResourceUpdate } from '@/domain/types'
import { formatDate, plural } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'
import { NotFoundPage } from './placeholder-page'
import type { ScreenPageProps } from './screen-page'

/** How many resources each "More by" / "More in" row shows. */
const MORE_COUNT = 4

/**
 * Community Partner: View a resource. What it is, the one next step for this partner (save it, or
 * review it once used), then whether it fits, what others said, what changed and who made it.
 */
export function ResourcePage({ accountType, trail }: ScreenPageProps) {
  const params = useParams()
  const data = useDemoStore((s) => s.data)
  const session = useDemoStore(useShallow((s) => s.session))
  const resource = data.resources.find((r) => r.id === params.resourceId)
  const resolved = screenCrumbs(accountType, trail, params, data, session)
  const recordView = useDemoStore((s) => s.recordView)
  const resourceId = resource?.id
  // Opening a resource puts it in Pick up where you left off on Home.
  useEffect(() => {
    if (accountType === 'community-partner' && resourceId) recordView(resourceId)
  }, [accountType, resourceId, recordView])

  if ('notFound' in resolved || !resource) {
    return <NotFoundPage back={'notFound' in resolved ? resolved.notFound : { label: 'Explore', to: explorePaths.home }} />
  }

  return <ResourceDetail key={resource.id} resource={resource} data={data} communityPartnerId={session.communityPartnerId} crumbs={resolved.crumbs} url={resolved.url} />
}

interface ResourceDetailProps {
  resource: Resource
  data: DemoData
  communityPartnerId: CommunityPartner['id']
  crumbs: { label: string; to: string }[]
  url: string
}

function ResourceDetail({ resource, data, communityPartnerId, crumbs, url }: ResourceDetailProps) {
  const provider = data.providers.find((p) => p.id === resource.provider_id)
  const providerName = provider?.name ?? 'Unknown provider'

  const view = useMemo(() => {
    const ratingOf = (id: Resource['id']) => resourceRating(data, id)
    const others = data.resources.filter((r) => r.id !== resource.id)
    const moreByProvider = others.filter((r) => r.provider_id === resource.provider_id).slice(0, MORE_COUNT)
    return {
      rating: ratingOf(resource.id),
      feedback: resourceFeedback(data, resource.id),
      updates: resourceUpdates(data, resource.id),
      using: partnersWithStatus(data, resource.id, 'currently_using'),
      completed: partnersWithStatus(data, resource.id, 'completed_use'),
      savedBy: savedByCount(data, resource.id),
      ownFeedback: data.feedback.find(
        (f) => f.resource_id === resource.id && f.community_partner_id === communityPartnerId,
      ),
      moreByProvider,
      // Skip anything already shown in "More by", so a resource never appears twice.
      moreInCategory: others
        .filter((r) => r.category === resource.category && !moreByProvider.includes(r))
        .slice(0, MORE_COUNT),
      ratingOf,
    }
  }, [data, resource, communityPartnerId])

  const partnerById = (id: string) => data.communityPartners.find((o) => o.id === id)
  const providerOf = (r: Resource) => data.providers.find((p) => p.id === r.provider_id)

  const me = partnerById(communityPartnerId)
  const titleEnd = resource.name.split(' ').at(-1)
  const titleStart = resource.name.slice(0, resource.name.length - (titleEnd?.length ?? 0)).trimEnd()
  // In the first card, except on phones: there it follows the next step, which must show without scrolling.
  const stats = (
    <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:gap-6">
      <div className="flex shrink-0 flex-col justify-center gap-1">
        <div className="flex items-center gap-2">
          <StarRating value={view.rating.average} />
          {view.rating.average !== null && <span className="font-semibold">{view.rating.average.toFixed(1)}</span>}
        </div>
        <span className="text-sm text-muted-foreground">
          {view.rating.count ? plural(view.rating.count, 'rating') : 'No ratings yet'}
        </span>
      </div>
      <UsageStat orgs={view.completed} label="completed use" />
      <UsageStat orgs={view.using} label="currently using this" />
    </div>
  )

  return (
    <>
      <BackLink items={crumbs} />

      {/* In order: what it is, what to do next, then the detail. From lg up the next step moves beside both and stays in view. */}
      <div className="grid gap-4 lg:grid-cols-4 lg:gap-6">
        <Card className="lg:col-span-3">
          <CardContent className="grid gap-5 sm:grid-cols-5 sm:gap-6">
            <ResourceImage src={resource.image_url} className="aspect-video rounded-2xl sm:col-span-2 sm:aspect-auto sm:min-h-64" />
            <div className="flex min-w-0 flex-col gap-4 sm:col-span-3 sm:py-2">
              {provider && (
                <Link
                  to={organizationPath('community-partner', provider.id)}
                  className="group flex w-fit items-center gap-3 rounded-md text-sm leading-snug outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <OrgAvatar name={provider.name} logoUrl={provider.logo_url} className="size-10 shrink-0" />
                  <span className="flex flex-col">
                    <span>
                      <span className="sr-only">Provider: </span>
                      <span className="font-medium group-hover:underline">{provider.name}</span>
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Published <time dateTime={resource.published_on}>{formatDate(resource.published_on)}</time>
                    </span>
                  </span>
                </Link>
              )}
              <h1 className="font-heading text-2xl leading-tight font-semibold tracking-tight text-balance lg:text-3xl">
                {/* The title opens the resource. The icon shows on hover and focus; the last word keeps it company so it never wraps alone. */}
                <a
                  href={resource.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group/title rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {titleStart && `${titleStart} `}
                  <span className="whitespace-nowrap">
                    {titleEnd}
                    <ArrowUpRight
                      aria-hidden
                      className="ml-1.5 inline size-6 align-text-bottom opacity-0 transition-opacity duration-150 group-hover/title:opacity-100 group-focus-visible/title:opacity-100"
                    />
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </h1>
              <p className="max-w-prose text-base leading-relaxed text-pretty">{resource.description}</p>
              <div className="mt-auto pt-1">
                <div className="flex items-center gap-4">
                  <span aria-hidden className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-muted">
                    <CategoryIcon category={resource.category} size="lg" className="size-12" />
                  </span>
                  <p className="flex flex-col text-sm leading-snug">
                    <span className="font-medium">{resource.subcategory}</span>
                    <span className="text-muted-foreground">{resource.category}</span>
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
          <CardContent className="max-sm:hidden">
            <div className="border-t pt-5">{stats}</div>
          </CardContent>
        </Card>

        <aside aria-label="Save and review" className="lg:row-span-2">
          <div className="lg:sticky lg:top-20">
            <NextStep
              resource={resource}
              ownFeedback={view.ownFeedback}
              savedBy={view.savedBy}
              giveFeedbackPath={`${url}/give-feedback`}
            />
          </div>
        </aside>

        <div className="flex min-w-0 flex-col gap-4 lg:col-span-3 lg:gap-6">
          <Card className="sm:hidden">
            <CardContent>{stats}</CardContent>
          </Card>
          <ResourceFit resource={resource} yours={me?.audiences ?? []} />
          <Card>
            <CardContent>
              <Tabs defaultValue={view.feedback.length ? 'feedback' : 'updates'} className="gap-6">
                <TabsList variant="line" className="w-full justify-start gap-4 border-b group-data-horizontal/tabs:h-11 sm:gap-6">
                  <ResourceTab value="feedback" icon={MessageSquare} label="Feedback" count={view.feedback.length} />
                  <ResourceTab value="updates" icon={History} label="Updates" count={view.updates.length} />
                </TabsList>
                <TabsContent value="feedback">
                  <CommunityFeedback
                    feedback={view.feedback}
                    summary={feedbackSummary(view.feedback)}
                    rating={view.rating}
                    partnerById={partnerById}
                  />
                </TabsContent>
                <TabsContent value="updates">
                  <Updates updates={view.updates} providerName={providerName} />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
          {provider && (
            <Card>
              <CardContent>
                <AboutProvider provider={provider} />
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* The provider is in the heading, so its cards don't repeat it. */}
      <MoreResources title={`More by ${providerName}`} resources={view.moreByProvider} ratingOf={view.ratingOf} />
      <MoreResources
        title={`More in ${resource.category}`}
        resources={view.moreInCategory}
        providerOf={providerOf}
        ratingOf={view.ratingOf}
      />
    </>
  )
}

interface ResourceTabProps {
  value: string
  icon: LucideIcon
  label: string
  count?: number
}

function ResourceTab({ value, icon: Icon, label, count }: ResourceTabProps) {
  return (
    <TabsTrigger value={value} className="flex-none px-0.5">
      <Icon aria-hidden className="max-sm:hidden" />
      {label}
      {count !== undefined && <Badge variant="secondary">{count}</Badge>}
    </TabsTrigger>
  )
}

/** The resource's changelog, newest first, as a line with a dot per update. */
function Updates({ updates, providerName }: { updates: ResourceUpdate[]; providerName: string }) {
  return (
    <section className="flex flex-col gap-5">
      <h2 className="font-heading text-lg font-semibold">Updates from {providerName}</h2>
      {updates.length ? (
        <ol className="flex flex-col">
          {updates.map((u) => (
            <li key={u.id} className="group relative pb-6 pl-8 last:pb-0">
              <span aria-hidden className="absolute top-3 bottom-0 left-1.5 w-px bg-border group-last:hidden" />
              <span
                aria-hidden
                className="absolute top-1 left-0 size-3 rounded-full border-2 border-foreground bg-card group-first:bg-foreground"
              />
              <UpdateEntry update={u} />
            </li>
          ))}
        </ol>
      ) : (
        <Empty className="border border-dashed">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <History />
            </EmptyMedia>
            <EmptyTitle>No updates yet</EmptyTitle>
            <EmptyDescription>Changes the provider makes to this resource will appear here.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </section>
  )
}

/** Which organizations are at a stage of use: their logos, then the count. */
function UsageStat({ orgs, label }: { orgs: CommunityPartner[]; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <OrgStack orgs={orgs} />
      <p className={cn('text-sm', !orgs.length && 'text-muted-foreground')}>
        <span className={cn('whitespace-nowrap', orgs.length > 0 && 'font-semibold')}>{plural(orgs.length, 'organization')}</span> {label}
      </p>
    </div>
  )
}

interface MoreResourcesProps {
  title: string
  resources: Resource[]
  /** Leave out when every resource is from the provider in the title. */
  providerOf?: (r: Resource) => Provider | undefined
  ratingOf: (id: Resource['id']) => { average: number | null; count: number }
}

/** A row of related resources: swiped sideways on phones and tablets, four across from lg up. */
function MoreResources({ title, resources, providerOf, ratingOf }: MoreResourcesProps) {
  if (!resources.length) return null
  return (
    <section className="mt-4 flex min-w-0 flex-col gap-4">
      <h2 className="font-heading text-lg font-semibold">{title}</h2>
      <ul className="-mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-6 md:-mx-6 md:scroll-px-6 md:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
        {resources.map((r) => (
          <li key={r.id} className="w-72 shrink-0 snap-start lg:w-auto">
            <ResourceCard resource={r} provider={providerOf?.(r)} rating={ratingOf(r.id)} to={explorePaths.resource(r.id)} />
          </li>
        ))}
      </ul>
    </section>
  )
}
