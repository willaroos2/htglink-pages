import { History, PackageOpen, Pencil } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useParams } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { ACCOUNT_TYPE_LABELS } from '@/app/navigation'
import { resourcePagePath } from '@/app/paths'
import { screenCrumbs } from '@/app/screen-crumbs'
import { BackLink, type Crumb } from '@/components/layout/back-link'
import { LinkButton } from '@/components/organization/link-button'
import { LinksCard } from '@/components/organization/links-card'
import { OrgProfileHeader } from '@/components/organization/org-profile-header'
import { ProviderDetailsCard } from '@/components/organization/provider-details-card'
import { ProviderStatsCard } from '@/components/organization/provider-stats-card'
import { ResourceCard } from '@/components/resource/resource-card'
import { UpdateEntry } from '@/components/resource/update-entry'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { organizationLinks, resourceRating } from '@/domain/selectors'
import type { ProviderId } from '@/domain/types'
import { plural } from '@/lib/format'
import { signedInOrganization, useDemoStore } from '@/store/demo-store'
import { NotFoundPage } from './placeholder-page'
import type { ScreenPageProps } from './screen-page'

/** "View an organization" for a Provider, from either account type. */
export function ProviderOrganizationPage({ accountType, trail }: ScreenPageProps) {
  const params = useParams()
  const data = useDemoStore((s) => s.data)
  const session = useDemoStore(useShallow((s) => s.session))
  const resolved = screenCrumbs(accountType, trail, params, data, session)
  if ('notFound' in resolved) return <NotFoundPage back={resolved.notFound} />
  return <ProviderProfile organizationId={params.organizationId as ProviderId} crumbs={resolved.crumbs} />
}

/** The signed-in Provider's own Profile: the same public page, with Edit details. */
export function OwnProviderProfilePage() {
  const id = useDemoStore((s) => s.session.providerId)
  return <ProviderProfile organizationId={id} crumbs={[]} />
}

/**
 * A Provider's public profile. Same frame as a Community Partner's profile, but about what they publish and maintain, not what they use.
 * Desktop: details | links, resources and updates | summary. Tablet: two columns. Phone: stacked.
 */
function ProviderProfile({ organizationId, crumbs }: { organizationId: ProviderId; crumbs: Crumb[] }) {
  const data = useDemoStore((s) => s.data)
  const session = useDemoStore(useShallow((s) => s.session))
  const org = data.providers.find((o) => o.id === organizationId)

  const view = useMemo(() => {
    if (!org) return null
    const isOwn = session.accountType === 'provider' && org.id === session.providerId
    const resources = data.resources.filter((r) => r.provider_id === org.id)
    const ids = new Set(resources.map((r) => r.id))
    const ratings = data.feedback.filter((f) => ids.has(f.resource_id) && f.experience_rating !== null)
    const partnersAt = (status: string) =>
      new Set(data.listItems.filter((i) => ids.has(i.resource_id) && i.status === status).map((i) => i.community_partner_id)).size
    const resourceById = new Map(resources.map((r) => [r.id, r]))
    return {
      isOwn,
      links: organizationLinks(data, org.id, signedInOrganization(session)),
      resources: resources.map((r) => ({ resource: r, rating: resourceRating(data, r.id), to: resourcePagePath(session, r) })),
      updates: data.resourceUpdates
        .filter((u) => u.provider_id === org.id)
        .sort((a, b) => b.published_on.localeCompare(a.published_on))
        .map((u) => {
          const r = resourceById.get(u.resource_id)
          return { update: u, resource: r && { name: r.name, to: resourcePagePath(session, r) } }
        }),
      stats: {
        published: resources.length,
        rating: {
          average: ratings.length ? ratings.reduce((n, f) => n + (f.experience_rating ?? 0), 0) / ratings.length : null,
          count: ratings.length,
        },
        feedback: data.feedback.filter((f) => ids.has(f.resource_id)).length,
        partnersUsing: partnersAt('currently_using'),
        partnersCompleted: partnersAt('completed_use'),
      },
    }
  }, [data, org, session])

  if (!org || !view) return <NotFoundPage back={{ label: 'Home', to: `/${session.accountType}/home` }} />

  const statsCard = (className: string) => <ProviderStatsCard stats={view.stats} className={className} />

  return (
    <>
      <BackLink items={crumbs} />
      <OrgProfileHeader
        organization={org}
        typeLabel={ACCOUNT_TYPE_LABELS.provider}
        links={view.links.all}
        statement={{ label: 'About', text: org.description }}
        action={
          view.isOwn ? (
            <Button asChild variant="outline">
              <Link to="/provider/profile/edit">
                <Pencil />
                Edit details
              </Link>
            </Button>
          ) : (
            <LinkButton organizationId={org.id} organizationName={org.name} />
          )
        }
      />

      <div className="grid gap-6 md:grid-cols-12">
        <div className="flex flex-col gap-6 md:col-span-5 lg:col-span-3">
          <ProviderDetailsCard organization={org} />
          {statsCard('lg:hidden')}
        </div>

        <div className="flex min-w-0 flex-col gap-6 md:col-span-7 lg:col-span-6">
          <LinksCard groups={view.links.groups} />
          <Card>
            <CardContent>
              <Tabs defaultValue="resources" className="gap-6">
                <TabsList variant="line">
                  <TabsTrigger value="resources">Published resources</TabsTrigger>
                  <TabsTrigger value="updates">Updates</TabsTrigger>
                </TabsList>
                <TabsContent value="resources" className="flex flex-col gap-4">
                  <h2 className="sr-only">Published resources</h2>
                  <p className="text-sm text-muted-foreground">{plural(view.resources.length, 'resource')}</p>
                  {view.resources.length ? (
                    <ul className="grid grid-cols-2 gap-4">
                      {view.resources.map(({ resource, rating, to }) => (
                        <li key={resource.id}>
                          <ResourceCard resource={resource} rating={rating} to={to} />
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <Empty className="border border-dashed">
                      <EmptyHeader>
                        <EmptyMedia variant="icon">
                          <PackageOpen />
                        </EmptyMedia>
                        <EmptyTitle>No resources yet</EmptyTitle>
                        <EmptyDescription>Resources this provider publishes will show here.</EmptyDescription>
                      </EmptyHeader>
                    </Empty>
                  )}
                </TabsContent>
                <TabsContent value="updates" className="flex flex-col gap-4">
                  <h2 className="sr-only">Updates</h2>
                  {view.updates.length ? (
                    view.updates.map(({ update, resource }, i) => (
                      <div key={update.id} className="flex flex-col gap-4">
                        {i > 0 && <Separator />}
                        <UpdateEntry update={update} resource={resource} />
                      </div>
                    ))
                  ) : (
                    <Empty className="border border-dashed">
                      <EmptyHeader>
                        <EmptyMedia variant="icon">
                          <History />
                        </EmptyMedia>
                        <EmptyTitle>No updates yet</EmptyTitle>
                        <EmptyDescription>Changes this provider makes to its resources will show here.</EmptyDescription>
                      </EmptyHeader>
                    </Empty>
                  )}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        <div className="hidden lg:col-span-3 lg:block">{statsCard('')}</div>
      </div>
    </>
  )
}
