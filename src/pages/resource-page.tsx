import { ArrowUpRight, MessageSquare, History } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { explorePaths, organizationPath } from '@/app/paths'
import { screenCrumbs } from '@/app/screen-crumbs'
import { OrgAvatar } from '@/components/layout/org-avatar'
import { BackLink } from '@/components/layout/back-link'
import { DetailList } from '@/components/resource/detail-list'
import { FeedbackEntry } from '@/components/resource/feedback-entry'
import { OrgStack } from '@/components/resource/org-stack'
import { OrgAvatarLink } from '@/components/organization/org-avatar-link'
import { RateResource } from '@/components/resource/rate-resource'
import { isFeedbackComplete } from '@/domain/feedback-flow'
import { ResourceCard } from '@/components/resource/resource-card'
import { ResourceImage } from '@/components/resource/resource-image'
import { SaveToList } from '@/components/resource/save-to-list'
import { StarRating } from '@/components/resource/star-rating'
import { UpdateEntry } from '@/components/resource/update-entry'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  partnersWithStatus,
  resourceFeedback,
  resourceRating,
  resourceUpdates,
  savedByCount,
} from '@/domain/selectors'
import type { CommunityPartner, DemoData, Provider, Resource } from '@/domain/types'
import { formatDate, plural } from '@/lib/format'
import { useDemoStore } from '@/store/demo-store'
import { NotFoundPage } from './placeholder-page'
import type { ScreenPageProps } from './screen-page'

/** How many resources each "More by" / "More in" row shows. */
const MORE_COUNT = 4


/**
 * Community Partner: View a resource.
 * Content from the low-fi wireframe; layout is default shadcn.
 * The left column (image, Save to list, rating) stays in view while scrolling
 * from tablet up; on phones everything stacks.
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

  return <ResourceDetail resource={resource} data={data} communityPartnerId={session.communityPartnerId} crumbs={resolved.crumbs} url={resolved.url} />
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

  return (
    <>
      <BackLink items={crumbs} />

      <div className="grid gap-6 md:grid-cols-12 lg:gap-8">
        {/* Left column: stays in view from tablet up. */}
        <aside
          aria-label="Save and rate"
          className="flex flex-col gap-4 md:sticky md:top-20 md:col-span-4 md:self-start lg:col-span-3"
        >
          <ResourceImage src={resource.image_url} className="aspect-video md:aspect-square" />
          <div className="flex flex-col gap-2">
            <SaveToList resourceId={resource.id} />
            <p className="text-center text-sm text-muted-foreground">
              {plural(view.savedBy, 'organization')} saved this
            </p>
          </div>
          <Separator />
          {view.ownFeedback ? (
            <div className="flex flex-col items-center gap-1 text-center">
              <span className="text-sm font-medium">Your feedback</span>
              {/* Not used: the reason takes the stars' place (user decision). */}
              {view.ownFeedback.used === 'Yes' ? (
                view.ownFeedback.experience_rating !== null && <StarRating value={view.ownFeedback.experience_rating} />
              ) : (
                <p className="text-sm text-pretty">
                  {view.ownFeedback.used === 'Not yet' ? (
                    'We haven’t used it yet'
                  ) : (
                    <>
                      Didn’t use it
                      {view.ownFeedback.not_used_reason && <>: {view.ownFeedback.not_used_reason}</>}
                    </>
                  )}
                </p>
              )}
              <span className="text-sm text-muted-foreground">
                {isFeedbackComplete(view.ownFeedback) ? 'Shared' : 'Started'} {formatDate(view.ownFeedback.submitted_on)}
              </span>
              {/* One feedback per resource, editable (user decision); saved part-way on Exit. */}
              <Button asChild variant="outline" size="sm" className="mt-2">
                <Link to={`${url}/give-feedback`}>{isFeedbackComplete(view.ownFeedback) ? 'Edit feedback' : 'Finish your feedback'}</Link>
              </Button>
            </div>
          ) : (
            <RateResource giveFeedbackPath={`${url}/give-feedback`} />
          )}
        </aside>

        {/* Main column */}
        <div className="flex min-w-0 flex-col gap-6 md:col-span-8 lg:col-span-9">
          <Card>
            <CardHeader className="flex flex-col gap-3">
              <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <h1 className="font-heading text-2xl font-semibold tracking-tight lg:text-3xl">{resource.name}</h1>
                <Button asChild variant="outline" className="w-fit shrink-0">
                  <a href={resource.link} target="_blank" rel="noreferrer">
                    View resource
                    <ArrowUpRight />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </Button>
              </div>
              {provider && (
                <Link to={organizationPath('community-partner', provider.id)} className="flex w-fit items-center gap-2 text-sm hover:underline">
                  <OrgAvatar name={provider.name} logoUrl={provider.logo_url} className="size-8" />
                  <span>
                    By <span className="font-medium">{provider.name}</span>
                  </span>
                </Link>
              )}
            </CardHeader>
            <CardContent>
              <dl className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <dt className="text-sm text-muted-foreground">Category</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    <Badge variant="secondary">{resource.category}</Badge>
                    <Badge variant="secondary">{resource.subcategory}</Badge>
                  </dd>
                </div>
                <div className="flex flex-col gap-2">
                  <dt className="text-sm text-muted-foreground">Tagged with</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {resource.tags.map((t) => (
                      <Badge key={t} variant="outline">
                        {t}
                      </Badge>
                    ))}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="grid gap-6 lg:grid-cols-3">
              <UsageStat orgs={view.using} label="currently using this" />
              <UsageStat orgs={view.completed} label="completed use" />
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <StarRating value={view.rating.average} />
                  {view.rating.average !== null && (
                    <span className="font-semibold">{view.rating.average.toFixed(1)}</span>
                  )}
                </div>
                <span className="text-sm text-muted-foreground">
                  {view.rating.count ? plural(view.rating.count, 'rating') : 'No ratings yet'}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Tabs defaultValue="about" className="gap-6">
                <TabsList variant="line">
                  <TabsTrigger value="about">About this resource</TabsTrigger>
                  <TabsTrigger value="feedback">
                    Feedback and updates
                    <Badge variant="secondary">{view.feedback.length + view.updates.length}</Badge>
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="about" className="flex flex-col gap-6">
                  <section className="flex flex-col gap-4" aria-labelledby="about-resource">
                    <h2 id="about-resource" className="font-heading text-lg font-semibold">
                      About this resource
                    </h2>
                    <p className="text-sm leading-relaxed">{resource.description}</p>
                    <DetailList
                      items={[
                        {
                          label: resource.community_goals.length > 1 ? 'Community goals' : 'Community goal',
                          value: (
                            <span className="flex flex-wrap gap-1.5">
                              {resource.community_goals.map((g) => (
                                <Badge key={g} variant="secondary">
                                  {g}
                                </Badge>
                              ))}
                            </span>
                          ),
                        },
                        { label: 'Category', value: resource.category },
                        { label: 'Type', value: resource.subcategory },
                        {
                          label: 'Link',
                          value: (
                            <a href={resource.link} target="_blank" rel="noreferrer" className="break-all underline underline-offset-4">
                              {resource.link}
                            </a>
                          ),
                        },
                      ]}
                    />
                  </section>

                  {provider && (
                    <>
                      <Separator />
                      <section className="flex flex-col gap-4" aria-labelledby="about-provider">
                        <h2 id="about-provider" className="font-heading text-lg font-semibold">
                          About {provider.name}
                        </h2>
                        <p className="text-sm leading-relaxed">{provider.description}</p>
                        <DetailList
                          items={[
                            { label: 'Populations served', value: provider.populations_served.join(', ') },
                            { label: 'Resources and expertise', value: provider.resources_and_expertise.join(', ') },
                            { label: 'Cost', value: provider.cost_range },
                            {
                              label: 'Adaptable',
                              value: provider.adaptation_notes
                                ? `${provider.adaptable}. ${provider.adaptation_notes}`
                                : provider.adaptable,
                            },
                            { label: 'Location', value: `${provider.city}, ${provider.state}` },
                            {
                              label: 'Website',
                              value: (
                                <a href={provider.website} target="_blank" rel="noreferrer" className="break-all underline underline-offset-4">
                                  {provider.website.replace(/^https?:\/\//, '')}
                                </a>
                              ),
                            },
                          ]}
                        />
                        <Button asChild variant="outline" className="w-fit">
                          <Link to={organizationPath('community-partner', provider.id)}>View {provider.name}</Link>
                        </Button>
                      </section>
                    </>
                  )}
                </TabsContent>

                <TabsContent value="feedback" className="flex flex-col gap-6">
                  <section className="flex flex-col gap-4" aria-labelledby="feedback-heading">
                    <h2 id="feedback-heading" className="font-heading text-lg font-semibold">
                      Feedback from Community Partners
                    </h2>
                    {view.feedback.length ? (
                      <div className="flex flex-col gap-6">
                        {view.feedback.map((f, i) => {
                          const partner = partnerById(f.community_partner_id)
                          if (!partner) return null
                          return (
                            <div key={f.id} className="flex flex-col gap-6">
                              {i > 0 && <Separator />}
                              <FeedbackEntry
                                feedback={f}
                                title={partner.name}
                                to={organizationPath('community-partner', partner.id)}
                                media={<OrgAvatarLink organization={partner} className="size-8" />}
                              />
                            </div>
                          )
                        })}
                      </div>
                    ) : (
                      <Empty className="border border-dashed">
                        <EmptyHeader>
                          <EmptyMedia variant="icon">
                            <MessageSquare />
                          </EmptyMedia>
                          <EmptyTitle>No feedback yet</EmptyTitle>
                          <EmptyDescription>Be the first to share how this resource worked for you.</EmptyDescription>
                        </EmptyHeader>
                      </Empty>
                    )}
                  </section>

                  <Separator />

                  <section className="flex flex-col gap-4" aria-labelledby="updates-heading">
                    <h2 id="updates-heading" className="font-heading text-lg font-semibold">
                      Updates from {providerName}
                    </h2>
                    {view.updates.length ? (
                      <div className="flex flex-col gap-4">
                        {view.updates.map((u, i) => (
                          <div key={u.id} className="flex flex-col gap-4">
                            {i > 0 && <Separator />}
                            <UpdateEntry update={u} />
                          </div>
                        ))}
                      </div>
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
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <MoreResources
            title={`More by ${providerName}`}
            resources={view.moreByProvider}
            providerOf={providerOf}
            ratingOf={view.ratingOf}
          />
          <MoreResources
            title={`More in ${resource.category}`}
            resources={view.moreInCategory}
            providerOf={providerOf}
            ratingOf={view.ratingOf}
          />
        </div>
      </div>
    </>
  )
}

function UsageStat({ orgs, label }: { orgs: CommunityPartner[]; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <OrgStack orgs={orgs} />
      <p className="text-sm">
        <span className="font-semibold">{plural(orgs.length, 'organization')}</span> {label}
      </p>
    </div>
  )
}

interface MoreResourcesProps {
  title: string
  resources: Resource[]
  providerOf: (r: Resource) => Provider | undefined
  ratingOf: (id: Resource['id']) => { average: number | null; count: number }
}

function MoreResources({ title, resources, providerOf, ratingOf }: MoreResourcesProps) {
  if (!resources.length) return null
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-lg font-semibold">{title}</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {resources.map((r) => (
            <li key={r.id}>
              <ResourceCard resource={r} provider={providerOf(r)} rating={ratingOf(r.id)} to={explorePaths.resource(r.id)} />
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
