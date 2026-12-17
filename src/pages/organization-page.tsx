import { Pencil } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useParams } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { ACCOUNT_TYPE_LABELS } from '@/app/navigation'
import { myResourcesPaths, organizationPath, resourcePagePath } from '@/app/paths'
import { screenCrumbs } from '@/app/screen-crumbs'
import { BackLink, type Crumb } from '@/components/layout/back-link'
import { ActivityFeed } from '@/components/organization/activity-feed'
import { LinkButton } from '@/components/organization/link-button'
import { LinksCard } from '@/components/organization/links-card'
import { OrgDetailsCard } from '@/components/organization/org-details-card'
import { OrgProfileHeader } from '@/components/organization/org-profile-header'
import { OrgResourcesCard, type ResourceRow } from '@/components/organization/org-resources-card'
import { FeedbackEntry } from '@/components/resource/feedback-entry'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { organizationLinks, partnerActivity } from '@/domain/selectors'
import { STATUSES, STATUS_LABELS, type CommunityPartnerId } from '@/domain/types'
import { signedInOrganization, useDemoStore } from '@/store/demo-store'
import { NotFoundPage } from './placeholder-page'
import type { ScreenPageProps } from './screen-page'

/** "View an organization" for a Community Partner, from either account type. */
export function OrganizationPage({ accountType, trail }: ScreenPageProps) {
  const params = useParams()
  const data = useDemoStore((s) => s.data)
  const session = useDemoStore(useShallow((s) => s.session))
  const resolved = screenCrumbs(accountType, trail, params, data, session)
  if ('notFound' in resolved) return <NotFoundPage back={resolved.notFound} />
  return <CommunityPartnerProfile organizationId={params.organizationId as CommunityPartnerId} crumbs={resolved.crumbs} />
}

/** The signed-in Community Partner's own Profile: the same public page, with Edit details. */
export function OwnProfilePage() {
  const id = useDemoStore((s) => s.session.communityPartnerId)
  return <CommunityPartnerProfile organizationId={id} crumbs={[]} />
}

/**
 * A Community Partner's public profile. Content from the low-fi wireframe; layout is default shadcn.
 * Desktop: details | links and activity | resources. Tablet: two columns. Phone: stacked.
 */
function CommunityPartnerProfile({ organizationId, crumbs }: { organizationId: CommunityPartnerId; crumbs: Crumb[] }) {
  const data = useDemoStore((s) => s.data)
  const session = useDemoStore(useShallow((s) => s.session))
  const org = data.communityPartners.find((o) => o.id === organizationId)

  const view = useMemo(() => {
    if (!org) return null
    const accountType = session.accountType
    const isOwn = accountType === 'community-partner' && org.id === session.communityPartnerId
    const links = organizationLinks(data, org.id, signedInOrganization(session))

    const items = data.listItems.filter((i) => i.community_partner_id === org.id)
    const base = organizationPath(accountType, org.id)
    const byStatus: ResourceRow[] = STATUSES.map((s) => ({
      label: STATUS_LABELS[s],
      count: items.filter((i) => i.status === s).length,
      to: isOwn ? myResourcesPaths.status(s) : `${base}/status/${s}`,
    }))
    const lists: ResourceRow[] = data.lists
      .filter((l) => l.community_partner_id === org.id)
      .map((l) => ({
        label: l.name,
        count: items.filter((i) => i.list_id === l.id).length,
        to: isOwn ? myResourcesPaths.list(l.id) : `${base}/lists/${l.id}`,
      }))

    const resource = (id: string) => data.resources.find((r) => r.id === id)
    const activity = partnerActivity(data, org.id).flatMap((a) => {
      const r = resource(a.resourceId)
      return r ? [{ activity: a, resourceName: r.name, to: resourcePagePath(session, r) }] : []
    })
    const feedback = data.feedback
      .filter((f) => f.community_partner_id === org.id)
      .sort((a, b) => b.submitted_on.localeCompare(a.submitted_on))
      .flatMap((f) => {
        const r = resource(f.resource_id)
        return r ? [{ feedback: f, resourceName: r.name, to: resourcePagePath(session, r) }] : []
      })

    return {
      isOwn,
      allLinks: links.all,
      linkGroups: links.groups,
      byStatus,
      lists,
      activity,
      feedback,
    }
  }, [data, org, session])

  if (!org || !view) return <NotFoundPage back={{ label: 'Home', to: `/${session.accountType}/home` }} />

  const resourcesCard = (className: string) => (
    <OrgResourcesCard byStatus={view.byStatus} lists={view.lists} className={className} />
  )

  return (
    <>
      <BackLink items={crumbs} />
      <OrgProfileHeader
        organization={org}
        typeLabel={ACCOUNT_TYPE_LABELS['community-partner']}
        links={view.allLinks}
        statement={{ label: 'Vision', text: org.vision_statement }}
        action={
          view.isOwn ? (
            <Button asChild variant="outline">
              <Link to="/community-partner/profile/edit">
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
          <OrgDetailsCard organization={org} />
          {resourcesCard('lg:hidden')}
        </div>

        <div className="flex min-w-0 flex-col gap-6 md:col-span-7 lg:col-span-6">
          <LinksCard groups={view.linkGroups} />
          <Card>
            <CardContent>
              <Tabs defaultValue="activity" className="gap-6">
                <TabsList variant="line">
                  <TabsTrigger value="activity">Resource use</TabsTrigger>
                  <TabsTrigger value="feedback">Feedback and reviews</TabsTrigger>
                </TabsList>
                <TabsContent value="activity">
                  <h2 className="sr-only">Resource use</h2>
                  <ActivityFeed rows={view.activity} />
                </TabsContent>
                <TabsContent value="feedback" className="flex flex-col gap-6">
                  <h2 className="sr-only">Feedback and reviews</h2>
                  {view.feedback.length ? (
                    view.feedback.map(({ feedback, resourceName, to }, i) => (
                      <div key={feedback.id} className="flex flex-col gap-6">
                        {i > 0 && <Separator />}
                        <FeedbackEntry feedback={feedback} title={resourceName} to={to} />
                      </div>
                    ))
                  ) : (
                    <Empty className="border border-dashed">
                      <EmptyHeader>
                        <EmptyTitle>No feedback yet</EmptyTitle>
                        <EmptyDescription>Reviews this organization writes will show here.</EmptyDescription>
                      </EmptyHeader>
                    </Empty>
                  )}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        <div className="hidden lg:col-span-3 lg:block">{resourcesCard('')}</div>
      </div>
    </>
  )
}
